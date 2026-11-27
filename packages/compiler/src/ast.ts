import type { Loc } from "./errors.js";

interface Base {
  loc: Loc;
}

// ------------------------------------------------------------ expressions
export interface NumberLit extends Base { kind: "Number"; value: string }
export interface StringLit extends Base { kind: "String"; value: string }
export interface TemplateLit extends Base { kind: "Template"; parts: (string | Expr)[] }
export interface BoolLit extends Base { kind: "Bool"; value: boolean }
export interface NoneLit extends Base { kind: "None" }
export interface Ident extends Base {
  kind: "Ident";
  name: string;
  /** Set by the checker when the name is a Beez built-in like print. */
  builtin?: boolean;
}
export interface ListLit extends Base { kind: "List"; items: Expr[] }
export interface ObjectLit extends Base { kind: "Object"; props: { key: string; value: Expr; loc: Loc }[] }
export interface Binary extends Base {
  kind: "Binary";
  op: "+" | "-" | "*" | "/" | "%" | "==" | "!=" | "<" | "<=" | ">" | ">=";
  left: Expr;
  right: Expr;
}
export interface Logical extends Base { kind: "Logical"; op: "and" | "or"; left: Expr; right: Expr }
export interface Unary extends Base { kind: "Unary"; op: "not" | "-"; arg: Expr }
export interface Call extends Base { kind: "Call"; callee: Expr; args: Expr[] }
export interface Member extends Base { kind: "Member"; object: Expr; prop: string }
export interface Index extends Base { kind: "Index"; object: Expr; index: Expr }
export interface Range extends Base { kind: "Range"; start: Expr; end: Expr }
export interface FnExpr extends Base { kind: "FnExpr"; params: Param[]; body: Stmt[] }

export type Expr =
  | NumberLit | StringLit | TemplateLit | BoolLit | NoneLit | Ident | ListLit | ObjectLit
  | Binary | Logical | Unary | Call | Member | Index | Range | FnExpr;

export interface Param { name: string; loc: Loc }

// ------------------------------------------------------------- statements
export interface Assign extends Base {
  kind: "Assign";
  op: "=" | "+=" | "-=";
  target: Ident | Member | Index;
  value: Expr;
  /** Set by the code generator: first assignment, emitted as `let`. */
  declare?: boolean;
}
export interface ExprStmt extends Base { kind: "ExprStmt"; expr: Expr }
export interface FnDecl extends Base { kind: "FnDecl"; name: string; nameLoc: Loc; params: Param[]; body: Stmt[] }
export interface Return extends Base { kind: "Return"; value?: Expr }
export interface If extends Base { kind: "If"; cond: Expr; then: Stmt[]; else?: Stmt[] | If }
export interface For extends Base { kind: "For"; name: string; nameLoc: Loc; iterable: Expr; body: Stmt[] }
export interface While extends Base { kind: "While"; cond: Expr; body: Stmt[] }
export interface Break extends Base { kind: "Break" }
export interface Continue extends Base { kind: "Continue" }
export interface Import extends Base {
  kind: "Import";
  defaultName?: Param;
  names: Param[];
  source: string;
}

export type Stmt = Assign | ExprStmt | FnDecl | Return | If | For | While | Break | Continue | Import;

export interface Program {
  kind: "Program";
  body: Stmt[];
}
