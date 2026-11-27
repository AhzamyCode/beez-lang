import type * as A from "./ast.js";
import { BUILTINS, FOREIGN_WORDS, JS_GLOBALS } from "./builtins.js";
import type { Diagnostic, Loc } from "./errors.js";
import type { Params } from "./i18n/index.js";
import { suggest } from "./suggest.js";

/**
 * Scope rules (the same as Python):
 * - Giving a name a value inside a function makes it local to that function.
 * - Blocks (if, while) do not make new scopes; a `for` variable lives in its loop.
 * - Functions can read names from the functions around them and from the top level.
 * - Functions declared with `fn` can be used anywhere in their scope.
 */
interface Scope {
  locals: Set<string>;
  /** Names that already have a value at this point of the code. */
  declared: Set<string>;
  loops: Set<string>[];
  parent?: Scope;
  isGlobal: boolean;
}

type Resolution = "loop" | "local" | "outer" | "global" | "builtin" | "js";

const MAX_ERRORS = 10;

export function check(program: A.Program): Diagnostic[] {
  return new Checker(program).run();
}

/** All names given a value directly in `body` (not inside nested functions). */
export function collectLocals(body: A.Stmt[], into = new Set<string>()): Set<string> {
  for (const s of body) {
    switch (s.kind) {
      case "Assign":
        if (s.target.kind === "Ident") into.add(s.target.name);
        break;
      case "FnDecl":
        into.add(s.name);
        break;
      case "Import":
        if (s.defaultName) into.add(s.defaultName.name);
        for (const n of s.names) into.add(n.name);
        break;
      case "If":
        collectLocals(s.then, into);
        if (s.else) collectLocals(Array.isArray(s.else) ? s.else : [s.else], into);
        break;
      case "For":
      case "While":
        collectLocals(s.body, into);
        break;
    }
  }
  return into;
}

/** Names that exist from the start of the scope: `fn` declarations and imports. */
function collectHoisted(body: A.Stmt[], into = new Set<string>()): Set<string> {
  for (const s of body) {
    if (s.kind === "FnDecl") into.add(s.name);
    else if (s.kind === "Import") {
      if (s.defaultName) into.add(s.defaultName.name);
      for (const n of s.names) into.add(n.name);
    } else if (s.kind === "If") {
      collectHoisted(s.then, into);
      if (s.else) collectHoisted(Array.isArray(s.else) ? s.else : [s.else], into);
    } else if (s.kind === "For" || s.kind === "While") collectHoisted(s.body, into);
  }
  return into;
}

class Checker {
  private errors: Diagnostic[] = [];
  private reported = new Set<string>();
  private scope!: Scope;
  private globals!: Set<string>;
  /** Top-level functions that are never reassigned: name -> parameter names. */
  private arity = new Map<string, string[]>();

  constructor(private program: A.Program) {}

  run(): Diagnostic[] {
    const body = this.program.body;
    this.globals = collectLocals(body);
    const reassigned = new Set<string>();
    for (const s of body) if (s.kind === "Assign" && s.target.kind === "Ident") reassigned.add(s.target.name);
    for (const s of body) {
      if (s.kind === "FnDecl" && !reassigned.has(s.name)) this.arity.set(s.name, s.params.map((p) => p.name));
    }
    this.scope = { locals: this.globals, declared: collectHoisted(body), loops: [], isGlobal: true };
    this.block(body);
    return this.errors;
  }

  private report(code: string, params: Params, loc: Loc) {
    if (this.errors.length >= MAX_ERRORS) return;
    const key = `${code}:${JSON.stringify(params)}`;
    if (this.reported.has(key)) return;
    this.reported.add(key);
    this.errors.push({ code, params, loc, kind: "compile" });
  }

  // ----------------------------------------------------------- scopes
  private withFunction(params: A.Param[], body: A.Stmt[], f: () => void) {
    const locals = collectLocals(body);
    const declared = collectHoisted(body);
    for (const p of params) {
      locals.add(p.name);
      declared.add(p.name);
    }
    const saved = this.scope;
    this.scope = { locals, declared, loops: [], parent: saved, isGlobal: false };
    try {
      f();
    } finally {
      this.scope = saved;
    }
  }

  private resolve(name: string): Resolution | "unassigned" | undefined {
    const s = this.scope;
    for (let i = s.loops.length - 1; i >= 0; i--) if (s.loops[i].has(name)) return "loop";
    if (s.locals.has(name)) return s.declared.has(name) ? (s.isGlobal ? "global" : "local") : "unassigned";
    for (let p = s.parent; p; p = p.parent) {
      if (p.loops.some((l) => l.has(name))) return "outer";
      if (p.locals.has(name)) return p.isGlobal ? "global" : "outer";
    }
    if (name in BUILTINS) return "builtin";
    if (JS_GLOBALS.has(name)) return "js";
    return undefined;
  }

  private visibleNames(): Set<string> {
    const names = new Set<string>(Object.keys(BUILTINS));
    for (let s: Scope | undefined = this.scope; s; s = s.parent) {
      for (const l of s.loops) l.forEach((n) => names.add(n));
      s.locals.forEach((n) => names.add(n));
    }
    return names;
  }

  private read(node: A.Ident) {
    const r = this.resolve(node.name);
    if (r === "builtin") {
      node.builtin = true;
      return;
    }
    if (r === "unassigned") {
      const outer = this.scope.parent && (this.globals.has(node.name) || this.scope.parent.locals.has(node.name));
      this.report(outer ? "E055" : "E054", { name: node.name }, node.loc);
      return;
    }
    if (r) return;
    const foreign = FOREIGN_WORDS[node.name];
    if (foreign) {
      this.report(foreign.code, foreign.params, node.loc);
      return;
    }
    const suggestion = suggest(node.name, this.visibleNames());
    this.report("E050", suggestion ? { name: node.name, suggestion } : { name: node.name }, node.loc);
  }

  // ------------------------------------------------------- statements
  private block(body: A.Stmt[]) {
    for (const s of body) this.stmt(s);
  }

  private stmt(s: A.Stmt) {
    switch (s.kind) {
      case "Assign":
        this.expr(s.value);
        if (s.target.kind === "Ident") {
          if (s.op !== "=") this.read(s.target);
          this.scope.declared.add(s.target.name);
        } else {
          this.expr(s.target);
        }
        break;
      case "ExprStmt":
        this.expr(s.expr);
        break;
      case "FnDecl":
        this.withFunction(s.params, s.body, () => this.block(s.body));
        break;
      case "Return":
        if (s.value) this.expr(s.value);
        break;
      case "If":
        this.expr(s.cond);
        this.block(s.then);
        if (s.else) Array.isArray(s.else) ? this.block(s.else) : this.stmt(s.else);
        break;
      case "For":
        this.expr(s.iterable);
        this.scope.loops.push(new Set([s.name]));
        this.block(s.body);
        this.scope.loops.pop();
        break;
      case "While":
        this.expr(s.cond);
        this.block(s.body);
        break;
      case "Break":
      case "Continue":
      case "Import":
        break;
    }
  }

  // ------------------------------------------------------ expressions
  private expr(e: A.Expr) {
    switch (e.kind) {
      case "Number":
      case "String":
      case "Bool":
      case "None":
        break;
      case "Template":
        for (const p of e.parts) if (typeof p !== "string") this.expr(p);
        break;
      case "Ident":
        this.read(e);
        break;
      case "List":
        e.items.forEach((x) => this.expr(x));
        break;
      case "Object":
        e.props.forEach((p) => this.expr(p.value));
        break;
      case "Binary":
      case "Logical":
        this.expr(e.left);
        this.expr(e.right);
        break;
      case "Unary":
        this.expr(e.arg);
        break;
      case "Call":
        this.expr(e.callee);
        e.args.forEach((x) => this.expr(x));
        this.checkArity(e);
        break;
      case "Member":
        this.expr(e.object);
        break;
      case "Index":
        this.expr(e.object);
        this.expr(e.index);
        break;
      case "Range":
        this.expr(e.start);
        this.expr(e.end);
        break;
      case "FnExpr":
        this.withFunction(e.params, e.body, () => this.block(e.body));
        break;
    }
  }

  private checkArity(call: A.Call) {
    if (call.callee.kind !== "Ident") return;
    const name = call.callee.name;
    const r = this.resolve(name);
    let params: string[] | undefined;
    if (r === "builtin") {
      const n = BUILTINS[name];
      if (n < 0) return;
      params = n === 1 ? ["value"] : Array.from({ length: n }, (_, i) => `value${i + 1}`);
    } else if (r === "global") {
      params = this.arity.get(name);
    }
    if (!params || params.length === call.args.length) return;
    this.report(
      "E056",
      { name, expected: params.length, got: call.args.length, params: params.join(", ") },
      call.callee.loc,
    );
  }
}
