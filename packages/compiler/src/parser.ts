import type * as A from "./ast.js";
import { BeezError, type Loc } from "./errors.js";
import type { Params } from "./i18n/index.js";
import { lex } from "./lexer.js";
import type { Token } from "./tokens.js";

const COMPARISON = new Set(["==", "!=", "<", "<=", ">", ">="]);
const CLOSER: Record<string, string> = { "(": ")", "[": "]", "{": "}" };

/** Describes a token for error messages, e.g. "'}'" or "the end of the line". */
function describe(t: Token): string {
  switch (t.type) {
    case "newline": return "@eol";
    case "eof": return "@eof";
    case "string": return "@text";
    default: return `'${t.value}'`;
  }
}

const locOf = (t: Token): Loc => ({ line: t.line, col: t.col, length: t.length });

/** Merge two locations on the same line into one span (used for ^^^ markers). */
function span(a: Loc, b: Loc): Loc {
  if (a.line !== b.line) return a;
  return { line: a.line, col: a.col, length: Math.max(1, b.col + b.length - a.col) };
}

export function parse(tokens: Token[]): A.Program {
  return new Parser(tokens).parseProgram();
}

class Parser {
  private pos = 0;
  private fnDepth = 0;
  private loopDepth = 0;
  private blockDepth = 0;
  /** In `if x {`, the `{` starts the block, not an object literal. */
  private noObject = false;

  constructor(private tokens: Token[]) {}

  // ------------------------------------------------------------- helpers
  private peek(offset = 0): Token {
    return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)];
  }
  private next(): Token {
    const t = this.peek();
    if (this.pos < this.tokens.length - 1) this.pos++;
    return t;
  }
  private isOp(value: string, offset = 0): boolean {
    const t = this.peek(offset);
    return t.type === "op" && t.value === value;
  }
  private isKw(value: string, offset = 0): boolean {
    const t = this.peek(offset);
    return t.type === "keyword" && t.value === value;
  }
  private skipNewlines() {
    while (this.peek().type === "newline") this.next();
  }
  private fail(code: string, params: Params, loc: Loc): never {
    throw new BeezError(code, params, loc);
  }
  private expectOp(value: string): Token {
    if (this.isOp(value)) return this.next();
    const t = this.peek();
    this.fail("E020", { expected: `'${value}'`, found: describe(t) }, locOf(t));
  }
  private expectName(): Token {
    const t = this.peek();
    if (t.type === "ident") return this.next();
    this.fail("E020", { expected: "@name", found: describe(t) }, locOf(t));
  }
  private withNoObject<T>(value: boolean, f: () => T): T {
    const saved = this.noObject;
    this.noObject = value;
    try {
      return f();
    } finally {
      this.noObject = saved;
    }
  }

  // ---------------------------------------------------------- statements
  parseProgram(): A.Program {
    const body: A.Stmt[] = [];
    this.skipNewlines();
    while (this.peek().type !== "eof") {
      if (this.isOp("}")) this.fail("E044", {}, locOf(this.peek()));
      body.push(this.parseStatement());
      this.endStatement();
    }
    return { kind: "Program", body };
  }

  /** A statement ends at a new line, a closing '}' or the end of the file. */
  private endStatement() {
    const t = this.peek();
    if (t.type === "newline") {
      this.skipNewlines();
      return;
    }
    if (t.type === "eof" || this.isOp("}")) return;
    if (t.type === "op" && t.value === "=") this.fail("E024", {}, locOf(t));
    this.fail("E033", { found: describe(t) }, locOf(t));
  }

  private parseBlock(what: string, example: string): A.Stmt[] {
    const open = this.peek();
    if (!this.isOp("{")) {
      if (this.isOp(":")) this.fail("E021", { example }, locOf(open));
      if (this.isOp("=")) this.fail("E032", {}, locOf(open));
      this.fail("E022", { what, example, found: describe(open) }, locOf(open));
    }
    this.next();
    this.blockDepth++;
    const body: A.Stmt[] = [];
    this.skipNewlines();
    while (!this.isOp("}")) {
      if (this.peek().type === "eof") this.fail("E023", {}, locOf(open));
      body.push(this.parseStatement());
      this.endStatement();
    }
    this.next();
    this.blockDepth--;
    return body;
  }

  private parseStatement(): A.Stmt {
    const t = this.peek();

    if (t.type === "keyword") {
      switch (t.value) {
        case "fn":
          if (this.peek(1).type === "ident") return this.parseFnDecl();
          break;
        case "return": return this.parseReturn();
        case "if": return this.parseIf();
        case "for": return this.parseFor();
        case "while": return this.parseWhile();
        case "break":
        case "continue": {
          this.next();
          if (this.loopDepth === 0) this.fail("E029", { word: t.value }, locOf(t));
          return { kind: t.value === "break" ? "Break" : "Continue", loc: locOf(t) };
        }
        case "import": return this.parseImport();
        case "from": this.fail("E035", {}, locOf(t));
        case "else": this.fail("E043", {}, locOf(t));
      }
    }

    if (t.type === "ident") {
      const after = this.peek(1);
      if ((t.value === "let" || t.value === "const" || t.value === "var") && after.type === "ident") {
        this.fail("E025", { word: t.value, name: after.value }, locOf(t));
      }
      if ((t.value === "function" || t.value === "def" || t.value === "func") && after.type === "ident") {
        this.fail("E026", { name: after.value }, locOf(t));
      }
      if (t.value === "elif" || t.value === "elsif") this.fail("E027", { word: t.value }, locOf(t));
    }

    if (this.isOp("<") && this.peek(1).type === "ident") {
      this.fail("E036", { tag: this.peek(1).value }, span(locOf(t), locOf(this.peek(1))));
    }

    const expr = this.parseExpr();
    const opTok = this.peek();
    if (opTok.type === "op" && (opTok.value === "=" || opTok.value === "+=" || opTok.value === "-=")) {
      if (expr.kind !== "Ident" && expr.kind !== "Member" && expr.kind !== "Index") {
        this.fail("E024", {}, expr.loc);
      }
      this.next();
      const value = this.parseExpr();
      return { kind: "Assign", op: opTok.value as A.Assign["op"], target: expr, value, loc: expr.loc };
    }
    return { kind: "ExprStmt", expr, loc: expr.loc };
  }

  private parseParams(): A.Param[] {
    this.expectOp("(");
    const params: A.Param[] = [];
    const seen = new Set<string>();
    while (!this.isOp(")")) {
      const name = this.expectName();
      if (seen.has(name.value)) this.fail("E042", { name: name.value }, locOf(name));
      seen.add(name.value);
      params.push({ name: name.value, loc: locOf(name) });
      if (!this.isOp(",")) break;
      this.next();
    }
    this.expectOp(")");
    return params;
  }

  private parseFunctionBody(): A.Stmt[] {
    const savedLoop = this.loopDepth;
    this.loopDepth = 0;
    this.fnDepth++;
    try {
      return this.withNoObject(false, () => this.parseBlock("fn", "fn greet(name) { ... }"));
    } finally {
      this.fnDepth--;
      this.loopDepth = savedLoop;
    }
  }

  private parseFnDecl(): A.FnDecl {
    const fnTok = this.next();
    const name = this.next();
    const params = this.parseParams();
    const body = this.parseFunctionBody();
    return { kind: "FnDecl", name: name.value, nameLoc: locOf(name), params, body, loc: locOf(fnTok) };
  }

  private parseReturn(): A.Return {
    const t = this.next();
    if (this.fnDepth === 0) this.fail("E028", {}, locOf(t));
    const n = this.peek();
    if (n.type === "newline" || n.type === "eof" || this.isOp("}")) return { kind: "Return", loc: locOf(t) };
    return { kind: "Return", value: this.parseExpr(), loc: locOf(t) };
  }

  private parseCondition(): A.Expr {
    return this.withNoObject(true, () => this.parseExpr());
  }

  private parseIf(): A.If {
    const t = this.next();
    const cond = this.parseCondition();
    const then = this.parseBlock("if", "if age >= 17 { ... }");
    const node: A.If = { kind: "If", cond, then, loc: locOf(t) };

    // `else` may follow on the same line as `}` or on the next line.
    const save = this.pos;
    this.skipNewlines();
    if (this.isKw("else")) {
      this.next();
      node.else = this.isKw("if") ? this.parseIf() : this.parseBlock("else", "} else { ... }");
    } else {
      this.pos = save;
    }
    return node;
  }

  private parseFor(): A.For {
    const t = this.next();
    if (this.isOp("(")) this.fail("E037", {}, locOf(this.peek()));
    const name = this.peek();
    if (name.type !== "ident") this.fail("E020", { expected: "@name", found: describe(name) }, locOf(name));
    this.next();
    if (!this.isKw("in")) {
      if (this.isOp("=") || this.isOp(",")) this.fail("E037", {}, locOf(this.peek()));
      this.fail("E041", { name: name.value }, locOf(this.peek()));
    }
    this.next();
    const iterable = this.parseCondition();
    this.loopDepth++;
    try {
      const body = this.parseBlock("for", `for ${name.value} in list { ... }`);
      return { kind: "For", name: name.value, nameLoc: locOf(name), iterable, body, loc: locOf(t) };
    } finally {
      this.loopDepth--;
    }
  }

  private parseWhile(): A.While {
    const t = this.next();
    const cond = this.parseCondition();
    this.loopDepth++;
    try {
      const body = this.parseBlock("while", "while count < 10 { ... }");
      return { kind: "While", cond, body, loc: locOf(t) };
    } finally {
      this.loopDepth--;
    }
  }

  private parseImport(): A.Import {
    const t = this.next();
    if (this.fnDepth > 0 || this.blockDepth > 0) this.fail("E034", {}, locOf(t));
    const node: A.Import = { kind: "Import", names: [], source: "", loc: locOf(t) };
    if (this.peek().type === "ident") {
      const name = this.next();
      node.defaultName = { name: name.value, loc: locOf(name) };
      if (this.isOp(",")) this.next();
    }
    if (this.isOp("{")) {
      this.next();
      this.skipNewlines();
      while (!this.isOp("}")) {
        const name = this.expectName();
        node.names.push({ name: name.value, loc: locOf(name) });
        this.skipNewlines();
        if (!this.isOp(",")) break;
        this.next();
        this.skipNewlines();
      }
      this.expectOp("}");
    }
    if (!node.defaultName && node.names.length === 0) {
      this.fail("E020", { expected: "@name", found: describe(this.peek()) }, locOf(this.peek()));
    }
    if (!this.isKw("from")) this.fail("E020", { expected: "'from'", found: describe(this.peek()) }, locOf(this.peek()));
    this.next();
    const src = this.peek();
    if (src.type !== "string" || src.parts) this.fail("E020", { expected: "@text", found: describe(src) }, locOf(src));
    this.next();
    node.source = src.value;
    return node;
  }

  // --------------------------------------------------------- expressions
  parseExpr(): A.Expr {
    return this.parseOr();
  }

  private parseOr(): A.Expr {
    let left = this.parseAnd();
    while (this.isKw("or")) {
      this.next();
      const right = this.parseAnd();
      left = { kind: "Logical", op: "or", left, right, loc: left.loc };
    }
    return left;
  }

  private parseAnd(): A.Expr {
    let left = this.parseNot();
    while (this.isKw("and")) {
      this.next();
      const right = this.parseNot();
      left = { kind: "Logical", op: "and", left, right, loc: left.loc };
    }
    return left;
  }

  private parseNot(): A.Expr {
    if (this.isKw("not")) {
      const t = this.next();
      return { kind: "Unary", op: "not", arg: this.parseNot(), loc: locOf(t) };
    }
    return this.parseComparison();
  }

  private parseComparison(): A.Expr {
    const left = this.parseRange();
    const t = this.peek();
    if (t.type === "op" && COMPARISON.has(t.value)) {
      this.next();
      const right = this.parseRange();
      const n = this.peek();
      if (n.type === "op" && COMPARISON.has(n.value)) this.fail("E038", {}, locOf(n));
      return { kind: "Binary", op: t.value as A.Binary["op"], left, right, loc: span(left.loc, locOf(t)) };
    }
    return left;
  }

  private parseRange(): A.Expr {
    const start = this.parseAdditive();
    if (this.isOp("..")) {
      this.next();
      const end = this.parseAdditive();
      return { kind: "Range", start, end, loc: start.loc };
    }
    return start;
  }

  private parseAdditive(): A.Expr {
    let left = this.parseMultiplicative();
    while (this.isOp("+") || this.isOp("-")) {
      const t = this.next();
      const right = this.parseMultiplicative();
      left = { kind: "Binary", op: t.value as "+" | "-", left, right, loc: span(left.loc, locOf(t)) };
    }
    return left;
  }

  private parseMultiplicative(): A.Expr {
    let left = this.parseUnary();
    while (this.isOp("*") || this.isOp("/") || this.isOp("%")) {
      const t = this.next();
      const right = this.parseUnary();
      left = { kind: "Binary", op: t.value as "*" | "/" | "%", left, right, loc: span(left.loc, locOf(t)) };
    }
    return left;
  }

  private parseUnary(): A.Expr {
    if (this.isOp("-")) {
      const t = this.next();
      return { kind: "Unary", op: "-", arg: this.parseUnary(), loc: locOf(t) };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): A.Expr {
    let expr = this.parsePrimary();
    while (true) {
      if (this.isOp("(")) {
        const open = this.next();
        const args = this.withNoObject(false, () => this.parseItems(open, ")"));
        expr = { kind: "Call", callee: expr, args, loc: expr.loc };
      } else if (this.isOp(".")) {
        this.next();
        const name = this.peek();
        if (name.type !== "ident" && name.type !== "keyword") {
          this.fail("E020", { expected: "@name", found: describe(name) }, locOf(name));
        }
        this.next();
        expr = { kind: "Member", object: expr, prop: name.value, loc: span(expr.loc, locOf(name)) };
      } else if (this.isOp("[")) {
        const open = this.next();
        const index = this.withNoObject(false, () => this.parseExpr());
        if (!this.isOp("]")) {
          const t = this.peek();
          if (t.line > open.line || t.type === "eof") this.fail("E031", { open: "[", close: "]" }, locOf(open));
          this.expectOp("]");
        }
        this.next();
        expr = { kind: "Index", object: expr, index, loc: expr.loc };
      } else {
        return expr;
      }
    }
  }

  /** Comma separated items until `close`, used for calls and lists. */
  private parseItems(open: Token, close: string): A.Expr[] {
    const items: A.Expr[] = [];
    let prev = open;
    while (!this.isOp(close)) {
      if (this.peek().type === "eof") this.fail("E031", { open: open.value, close }, locOf(open));
      items.push(this.parseExpr());
      prev = this.tokens[this.pos - 1];
      if (this.isOp(",")) {
        this.next();
        continue;
      }
      if (!this.isOp(close)) {
        const t = this.peek();
        if (t.type === "eof" || t.line > prev.line) this.fail("E031", { open: open.value, close }, locOf(open));
        this.fail("E039", {}, locOf(t));
      }
    }
    this.next();
    return items;
  }

  private parsePrimary(): A.Expr {
    const t = this.peek();
    const loc = locOf(t);

    switch (t.type) {
      case "number":
        this.next();
        return { kind: "Number", value: t.value, loc };
      case "string":
        this.next();
        if (!t.parts) return { kind: "String", value: t.value, loc };
        return {
          kind: "Template",
          loc,
          parts: t.parts.map((p) => (p.kind === "text" ? p.value : this.parseInterpolation(p.source, p.line, p.col))),
        };
      case "ident":
        this.next();
        return { kind: "Ident", name: t.value, loc };
      case "keyword":
        if (t.value === "true" || t.value === "false") {
          this.next();
          return { kind: "Bool", value: t.value === "true", loc };
        }
        if (t.value === "none") {
          this.next();
          return { kind: "None", loc };
        }
        if (t.value === "fn") {
          this.next();
          const params = this.parseParams();
          const body = this.parseFunctionBody();
          return { kind: "FnExpr", params, body, loc };
        }
        break;
      case "op":
        if (t.value === "(") {
          this.next();
          const expr = this.withNoObject(false, () => this.parseExpr());
          if (!this.isOp(")")) {
            const n = this.peek();
            if (n.type === "eof" || n.line > t.line) this.fail("E031", { open: "(", close: ")" }, loc);
            this.expectOp(")");
          }
          this.next();
          return expr;
        }
        if (t.value === "[") {
          const open = this.next();
          const items = this.withNoObject(false, () => this.parseItems(open, "]"));
          return { kind: "List", items, loc };
        }
        if (t.value === "{" && !this.noObject) return this.parseObject();
        break;
    }
    this.fail("E030", { found: describe(t) }, loc);
  }

  private parseObject(): A.ObjectLit {
    const open = this.next();
    const props: A.ObjectLit["props"] = [];
    this.skipNewlines();
    while (!this.isOp("}")) {
      const key = this.peek();
      if (key.type === "eof") this.fail("E031", { open: "{", close: "}" }, locOf(open));
      if (key.type !== "ident" && key.type !== "keyword" && !(key.type === "string" && !key.parts)) {
        this.fail("E020", { expected: "@name", found: describe(key) }, locOf(key));
      }
      this.next();
      if (!this.isOp(":")) this.fail("E040", { key: key.value }, locOf(this.peek()));
      this.next();
      this.skipNewlines();
      const value = this.withNoObject(false, () => this.parseExpr());
      props.push({ key: key.value, value, loc: locOf(key) });
      const hadNewline = this.peek().type === "newline";
      this.skipNewlines();
      if (this.isOp(",")) {
        this.next();
        this.skipNewlines();
        continue;
      }
      if (!this.isOp("}")) {
        if (hadNewline || this.peek().type === "eof") {
          if (this.peek().type === "eof") this.fail("E031", { open: "{", close: "}" }, locOf(open));
        }
        this.fail("E039", {}, locOf(this.peek()));
      }
    }
    this.next();
    return { kind: "Object", props, loc: locOf(open) };
  }

  /** Parses the code inside "{...}" in a string. */
  private parseInterpolation(source: string, line: number, col: number): A.Expr {
    const tokens = lex(source, { line, col }).filter((tk) => tk.type !== "newline");
    tokens.splice(tokens.length - 1, 0); // keep eof last
    const sub = new Parser(tokens);
    const expr = sub.parseExpr();
    const rest = sub.peek();
    if (rest.type !== "eof") this.fail("E033", { found: describe(rest) }, locOf(rest));
    return expr;
  }
}
