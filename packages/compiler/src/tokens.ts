export type TokenType = "number" | "string" | "ident" | "keyword" | "op" | "newline" | "eof";

export type StringPart =
  | { kind: "text"; value: string }
  | { kind: "expr"; source: string; line: number; col: number };

export interface Token {
  type: TokenType;
  value: string;
  line: number;
  col: number;
  length: number;
  /** Only for strings that contain {...} interpolation. */
  parts?: StringPart[];
}

export const KEYWORDS = new Set([
  "fn",
  "return",
  "if",
  "else",
  "for",
  "in",
  "while",
  "break",
  "continue",
  "and",
  "or",
  "not",
  "true",
  "false",
  "none",
  "import",
  "from",
]);
