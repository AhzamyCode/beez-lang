import type * as A from "./ast.js";
import { collectLocals } from "./checker.js";
import type { Loc } from "./errors.js";
import { runtimeSource } from "./runtime.js";
import type { SourcePos } from "./sourcemap.js";

export interface GenOptions {
  /** Add `export` to top-level functions so other files can import them. Default: true. */
  exportFunctions?: boolean;
  /** Rewrite an import path. Default: "./x.bz" becomes "./x.js". */
  resolveImport?: (source: string) => string;
}

export interface GenResult {
  js: string;
  /** Same code with the runtime helpers folded into one comment line (for the playground). */
  displayJs: string;
  /** lineMap[i] is the Beez position of generated line i + 1 (null for generated-only lines). */
  lineMap: (SourcePos | null)[];
  imports: string[];
}

/** JavaScript reserved words. A Beez variable with one of these names gets a `$` suffix. */
const RESERVED = new Set([
  "break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do",
  "else", "enum", "export", "extends", "false", "finally", "for", "function", "if", "import", "in",
  "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof",
  "var", "void", "while", "with", "yield", "let", "static", "implements", "interface", "package",
  "private", "protected", "public", "await", "async", "arguments", "eval", "undefined",
]);

const MARK = "\u0001";
const marker = (loc: Loc) => `${MARK}${loc.line}:${loc.col}${MARK}`;
const jsName = (name: string) => (RESERVED.has(name) ? name + "$" : name);
const isPlainKey = (k: string) => /^[A-Za-z_$][\w$]*$/.test(k);

type StaticType = "num" | "str" | "bool" | undefined;

// JavaScript precedence levels used to decide where parentheses are needed.
const P = { fn: 0, or: 1, and: 2, eq: 3, rel: 4, add: 5, mul: 6, unary: 7, postfix: 8, primary: 9 };

interface Code {
  code: string;
  prec: number;
}

const HELPER_FOR: Record<string, string> = { "+": "add", "-": "sub", "*": "mul", "/": "div", "%": "mod", "<": "lt", "<=": "le", ">": "gt", ">=": "ge" };

export function generate(program: A.Program, opts: GenOptions = {}): GenResult {
  return new Gen(opts).program(program);
}

class Gen {
  private used = new Set<string>();
  private indent = 0;
  private imports: string[] = [];

  constructor(private opts: GenOptions) {}

  private helper(name: string): string {
    this.used.add(name);
    return `$beez.${name}`;
  }

  program(p: A.Program): GenResult {
    const importLines: string[] = [];
    const rest: A.Stmt[] = [];
    for (const s of p.body) {
      if (s.kind === "Import") importLines.push(marker(s.loc) + this.importStmt(s));
      else rest.push(s);
    }
    const hoisted = this.planDeclarations(p.body, new Set());
    const body = this.block(rest, true);

    const assemble = (runtime: string) => {
      const parts: string[] = [];
      if (importLines.length) parts.push(importLines.join("\n"), "");
      if (this.used.size) parts.push(runtime, "");
      if (hoisted.length) parts.push(`let ${hoisted.map(jsName).join(", ")};`);
      parts.push(...body);
      return parts.join("\n") + "\n";
    };

    const used = [...this.used].sort();
    const raw = assemble(`// Beez runtime (generated)\n${runtimeSource(this.used)}`);
    const rawDisplay = assemble(`// Beez runtime helpers: ${used.map((u) => "$beez." + u).join(", ")}`);

    const { text: js, map: lineMap } = extractMarkers(raw);
    const { text: displayJs } = extractMarkers(rawDisplay);
    return { js, displayJs, lineMap, imports: this.imports };
  }

  /**
   * Decides where variables are declared. The first assignment at the top
   * level of a function becomes `let x = ...`; names first assigned inside a
   * nested block are declared at the top of the function instead.
   */
  private planDeclarations(body: A.Stmt[], declared: Set<string>): string[] {
    for (const s of body) {
      if (s.kind === "FnDecl") declared.add(s.name);
      if (s.kind === "Import") {
        if (s.defaultName) declared.add(s.defaultName.name);
        s.names.forEach((n) => declared.add(n.name));
      }
    }
    const hoisted: string[] = [];
    const walk = (stmts: A.Stmt[], depth: number) => {
      for (const s of stmts) {
        if (s.kind === "Assign" && s.target.kind === "Ident" && !declared.has(s.target.name)) {
          declared.add(s.target.name);
          if (depth === 0 && s.op === "=") s.declare = true;
          else hoisted.push(s.target.name);
        } else if (s.kind === "If") {
          walk(s.then, depth + 1);
          if (s.else) walk(Array.isArray(s.else) ? s.else : [s.else], depth + 1);
        } else if (s.kind === "For" || s.kind === "While") {
          walk(s.body, depth + 1);
        }
      }
    };
    walk(body, 0);
    // Sanity: every local must be declared somewhere.
    for (const name of collectLocals(body)) if (!declared.has(name)) hoisted.push(name);
    return hoisted;
  }

  // -------------------------------------------------------- statements
  private pad() {
    return "  ".repeat(this.indent);
  }

  private block(stmts: A.Stmt[], topLevel = false): string[] {
    const out: string[] = [];
    for (const s of stmts) out.push(...this.stmt(s, topLevel));
    return out;
  }

  private nested(stmts: A.Stmt[]): string[] {
    this.indent++;
    try {
      return this.block(stmts);
    } finally {
      this.indent--;
    }
  }

  private line(loc: Loc | null, text: string): string {
    return this.pad() + (loc ? marker(loc) : "") + text;
  }

  private stmt(s: A.Stmt, topLevel = false): string[] {
    switch (s.kind) {
      case "Assign":
        return [this.line(s.loc, this.assign(s))];
      case "ExprStmt": {
        let code = this.expr(s.expr).code;
        if (code.startsWith("{") || code.startsWith("function")) code = `(${code})`;
        return [this.line(s.loc, code + ";")];
      }
      case "FnDecl": {
        const exp = topLevel && this.opts.exportFunctions !== false ? "export " : "";
        return [
          this.line(s.loc, `${exp}function ${jsName(s.name)}(${s.params.map((p) => jsName(p.name)).join(", ")}) {`),
          ...this.functionBody(s.params, s.body),
          this.line(null, "}"),
        ];
      }
      case "Return":
        return [this.line(s.loc, s.value ? `return ${this.expr(s.value).code};` : "return;")];
      case "If":
        return this.ifStmt(s, "");
      case "For":
        return [this.line(s.loc, `${this.forHead(s)} {`), ...this.nested(s.body), this.line(null, "}")];
      case "While":
        return [this.line(s.loc, `while (${this.expr(s.cond).code}) {`), ...this.nested(s.body), this.line(null, "}")];
      case "Break":
        return [this.line(s.loc, "break;")];
      case "Continue":
        return [this.line(s.loc, "continue;")];
      case "Import":
        return [this.line(s.loc, this.importStmt(s))];
    }
  }

  private functionBody(params: A.Param[], body: A.Stmt[]): string[] {
    const hoisted = this.planDeclarations(body, new Set(params.map((p) => p.name)));
    this.indent++;
    try {
      const out: string[] = [];
      if (hoisted.length) out.push(this.line(null, `let ${hoisted.map(jsName).join(", ")};`));
      out.push(...this.block(body));
      return out;
    } finally {
      this.indent--;
    }
  }

  private ifStmt(s: A.If, prefix: string): string[] {
    const out = [this.line(s.loc, `${prefix}if (${this.expr(s.cond).code}) {`), ...this.nested(s.then)];
    if (!s.else) {
      out.push(this.line(null, "}"));
    } else if (Array.isArray(s.else)) {
      out.push(this.line(null, "} else {"), ...this.nested(s.else), this.line(null, "}"));
    } else {
      const chained = this.ifStmt(s.else, "} else ");
      out.push(...chained);
    }
    return out;
  }

  private forHead(s: A.For): string {
    const v = jsName(s.name);
    const it = s.iterable;
    if (it.kind === "Range") {
      const a = it.start, b = it.end;
      if (
        a.kind === "Number" && b.kind === "Number" &&
        Number.isInteger(Number(a.value)) && Number.isInteger(Number(b.value)) &&
        Number(a.value) <= Number(b.value)
      ) {
        return `for (let ${v} = ${a.value}; ${v} <= ${b.value}; ${v}++)`;
      }
      return `for (let ${v} of ${this.helper("range")}(${this.expr(a).code}, ${this.expr(b).code}))`;
    }
    return `for (let ${v} of ${this.expr(it).code})`;
  }

  private importStmt(s: A.Import): string {
    const source = this.opts.resolveImport
      ? this.opts.resolveImport(s.source)
      : s.source.endsWith(".bz") ? s.source.slice(0, -3) + ".js" : s.source;
    this.imports.push(s.source);
    const parts: string[] = [];
    if (s.defaultName) parts.push(jsName(s.defaultName.name));
    if (s.names.length) parts.push(`{ ${s.names.map((n) => jsName(n.name)).join(", ")} }`);
    return `import ${parts.join(", ")} from ${JSON.stringify(source)};`;
  }

  private assign(s: A.Assign): string {
    const t = s.target;
    const valueCode = (current: () => Code) => {
      if (s.op === "=") return this.expr(s.value).code;
      return this.binary(s.op === "+=" ? "+" : "-", current(), this.expr(s.value), undefined, this.staticType(s.value)).code;
    };
    if (t.kind === "Ident") {
      const name = jsName(t.name);
      const v = valueCode(() => ({ code: name, prec: P.primary }));
      return `${s.declare ? "let " : ""}${name} = ${v};`;
    }
    if (t.kind === "Member") {
      const target = this.expr(t).code;
      return `${target} = ${valueCode(() => ({ code: target, prec: P.postfix }))};`;
    }
    const obj = this.expr(t.object).code;
    const idx = this.expr(t.index).code;
    const v = valueCode(() => ({ code: `${this.helper("index")}(${obj}, ${idx})`, prec: P.postfix }));
    return `${this.helper("setIndex")}(${obj}, ${idx}, ${v});`;
  }

  // ------------------------------------------------------- expressions
  private staticType(e: A.Expr): StaticType {
    switch (e.kind) {
      case "Number": return "num";
      case "String":
      case "Template": return "str";
      case "Bool": return "bool";
      case "Unary": return e.op === "not" ? "bool" : this.staticType(e.arg) === "num" ? "num" : undefined;
      case "Binary": {
        if (["==", "!=", "<", "<=", ">", ">="].includes(e.op)) return "bool";
        const l = this.staticType(e.left), r = this.staticType(e.right);
        if (l === "num" && r === "num") return "num";
        if (e.op === "+" && l === "str" && r === "str") return "str";
        return undefined;
      }
      case "Logical": {
        const l = this.staticType(e.left), r = this.staticType(e.right);
        return l === "bool" && r === "bool" ? "bool" : undefined;
      }
      default: return undefined;
    }
  }

  private wrap(c: Code, min: number): string {
    return c.prec < min ? `(${c.code})` : c.code;
  }

  private binary(op: string, l: Code, r: Code, lt: StaticType, rt: StaticType): Code {
    const bothNum = lt === "num" && rt === "num";
    const bothStr = lt === "str" && rt === "str";
    if (op === "==" || op === "!=") {
      return { code: `${this.wrap(l, P.eq)} ${op}= ${this.wrap(r, P.eq + 1)}`, prec: P.eq };
    }
    const prec = op === "+" || op === "-" ? P.add : op === "*" || op === "/" || op === "%" ? P.mul : P.rel;
    let plain = bothNum || ((op === "+" || prec === P.rel) && bothStr);
    // Division by a literal zero still goes through the helper (friendly error).
    if ((op === "/" || op === "%") && r.code === "0") plain = false;
    if (plain) return { code: `${this.wrap(l, prec)} ${op} ${this.wrap(r, prec + 1)}`, prec };
    return { code: `${this.helper(HELPER_FOR[op])}(${l.code}, ${r.code})`, prec: P.postfix };
  }

  expr(e: A.Expr): Code {
    switch (e.kind) {
      case "Number":
        return { code: e.value, prec: P.primary };
      case "String":
        return { code: JSON.stringify(e.value), prec: P.primary };
      case "Template":
        return { code: this.template(e), prec: P.primary };
      case "Bool":
        return { code: String(e.value), prec: P.primary };
      case "None":
        return { code: "null", prec: P.primary };
      case "Ident":
        if (e.builtin) return { code: this.helper(e.name), prec: P.postfix };
        return { code: jsName(e.name), prec: P.primary };
      case "List":
        return { code: `[${e.items.map((x) => this.expr(x).code).join(", ")}]`, prec: P.primary };
      case "Object":
        if (e.props.length === 0) return { code: "{}", prec: P.primary };
        return {
          code: `{ ${e.props.map((p) => `${isPlainKey(p.key) ? p.key : JSON.stringify(p.key)}: ${this.expr(p.value).code}`).join(", ")} }`,
          prec: P.primary,
        };
      case "Binary":
        return this.binary(e.op, this.expr(e.left), this.expr(e.right), this.staticType(e.left), this.staticType(e.right));
      case "Logical": {
        const prec = e.op === "or" ? P.or : P.and;
        const op = e.op === "or" ? "||" : "&&";
        return { code: `${this.wrap(this.expr(e.left), prec)} ${op} ${this.wrap(this.expr(e.right), prec + 1)}`, prec };
      }
      case "Unary": {
        const arg = this.expr(e.arg);
        if (e.op === "not") return { code: `!${this.wrap(arg, P.unary)}`, prec: P.unary };
        if (this.staticType(e.arg) === "num") return { code: `-${this.wrap(arg, P.unary)}`, prec: P.unary };
        return { code: `${this.helper("neg")}(${arg.code})`, prec: P.postfix };
      }
      case "Call": {
        const callee = this.expr(e.callee);
        return { code: `${this.wrap(callee, P.postfix)}(${e.args.map((a) => this.expr(a).code).join(", ")})`, prec: P.postfix };
      }
      case "Member": {
        const obj = this.expr(e.object);
        const objCode = e.object.kind === "Number" ? `(${obj.code})` : this.wrap(obj, P.postfix);
        return { code: `${objCode}.${e.prop}`, prec: P.postfix };
      }
      case "Index":
        return { code: `${this.helper("index")}(${this.expr(e.object).code}, ${this.expr(e.index).code})`, prec: P.postfix };
      case "Range":
        return { code: `${this.helper("range")}(${this.expr(e.start).code}, ${this.expr(e.end).code})`, prec: P.postfix };
      case "FnExpr": {
        const head = `function (${e.params.map((p) => jsName(p.name)).join(", ")}) {`;
        const body = this.functionBody(e.params, e.body);
        return { code: [head, ...body, this.pad() + "}"].join("\n"), prec: P.fn };
      }
    }
  }

  private template(e: A.TemplateLit): string {
    let out = "`";
    for (const part of e.parts) {
      if (typeof part === "string") {
        out += part
          .replace(/\\/g, "\\\\")
          .replace(/`/g, "\\`")
          .replace(/\$\{/g, "\\${")
          .replace(/[\u0000-\u0008\u000b-\u001f]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"))
          .replace(/\n/g, "\\n");
      } else {
        const code = this.expr(part).code;
        const t = this.staticType(part);
        out += "${" + (t === "str" || t === "num" ? code : `${this.helper("str")}(${code})`) + "}";
      }
    }
    return out + "`";
  }
}

/** Removes the position markers and builds the generated-line -> Beez-line map. */
function extractMarkers(raw: string): { text: string; map: (SourcePos | null)[] } {
  const lines = raw.split("\n");
  const map: (SourcePos | null)[] = [];
  let last: SourcePos | null = null;
  const re = new RegExp(`${MARK}(\\d+):(\\d+)${MARK}`, "g");
  const text = lines
    .map((l) => {
      const m = new RegExp(`${MARK}(\\d+):(\\d+)${MARK}`).exec(l);
      if (m) last = { line: Number(m[1]), col: Number(m[2]) };
      else if (l.trim() === "") last = null; // blank lines separate imports, runtime and code
      map.push(last);
      return l.replace(re, "");
    })
    .join("\n");
  return { text, map };
}
