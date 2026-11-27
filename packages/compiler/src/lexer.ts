import { BeezError } from "./errors.js";
import type { Params } from "./i18n/index.js";
import { KEYWORDS, type StringPart, type Token } from "./tokens.js";

/** A line ending after one of these tokens continues on the next line. */
const CONTINUES_LINE = new Set([
  "+", "-", "*", "/", "%", "=", "+=", "-=", "==", "!=", "<", "<=", ">", ">=",
  "..", ",", ".", "(", "[", "{", "and", "or", "not", "in",
]);

/** Operators Beez understands, longest first. */
const OPERATORS = ["..", "==", "!=", "<=", ">=", "+=", "-=", "+", "-", "*", "/", "%", "=", "<", ">", ".", ",", ":", "(", ")", "[", "]", "{", "}"];

/** Operators from other languages that Beez rejects with a friendly message. */
const REJECTED: Record<string, [string, Params]> = {
  "===": ["E007", {}],
  "!==": ["E008", {}],
  "&&": ["E004", {}],
  "||": ["E005", {}],
  "++": ["E014", { op: "++" }],
  "--": ["E014", { op: "--" }],
  "*=": ["E015", { op: "*=", short: "*" }],
  "/=": ["E015", { op: "/=", short: "/" }],
  "%=": ["E015", { op: "%=", short: "%" }],
  ";": ["E003", {}],
  "&": ["E016", { char: "&" }],
  "|": ["E016", { char: "|" }],
};

const ESCAPES: Record<string, string> = { n: "\n", t: "\t", r: "\r", "\\": "\\", '"': '"', "{": "{", "}": "}", "0": "\0" };

const isDigit = (c: string | undefined) => c !== undefined && c >= "0" && c <= "9";
const isIdentStart = (c: string | undefined) => c !== undefined && /[\p{L}_]/u.test(c);
const isIdentChar = (c: string | undefined) => c !== undefined && /[\p{L}\p{N}_]/u.test(c);

/**
 * Turns source text into tokens. A line break becomes a "newline" token
 * (the end of a statement), except inside ( ) and [ ], after an operator
 * that needs a right-hand side, or before a line that starts with ".".
 */
export function lex(src: string, base: { line: number; col: number } = { line: 1, col: 1 }): Token[] {
  const tokens: Token[] = [];
  const brackets: string[] = [];
  let i = 0;
  let line = base.line;
  let col = base.col;
  const n = src.length;

  const fail = (code: string, params: Params, l = line, c = col, length = 1): never => {
    throw new BeezError(code, params, { line: l, col: c, length });
  };
  const advance = (k = 1) => {
    for (let j = 0; j < k; j++) {
      if (src[i] === "\n") {
        line++;
        col = 1;
      } else {
        col++;
      }
      i++;
    }
  };
  const push = (type: Token["type"], value: string, l: number, c: number, length: number, parts?: StringPart[]) => {
    tokens.push({ type, value, line: l, col: c, length, ...(parts ? { parts } : {}) });
  };

  const nextLineStartsWithDot = () => {
    let j = i + 1;
    while (j < n && /[ \t\r\n]/.test(src[j])) j++;
    return src[j] === "." && src[j + 1] !== ".";
  };

  while (i < n) {
    const ch = src[i];

    if (ch === " " || ch === "\t" || ch === "\r") {
      advance();
      continue;
    }

    if (ch === "\n") {
      const top = brackets[brackets.length - 1];
      const last = tokens[tokens.length - 1];
      const insideParens = top === "(" || top === "[";
      const continues = last !== undefined && last.type !== "string" && last.type !== "number" && CONTINUES_LINE.has(last.value);
      if (!insideParens && !continues && last && last.type !== "newline" && !nextLineStartsWithDot()) {
        push("newline", "\n", line, col, 1);
      }
      advance();
      continue;
    }

    // Comments
    if (ch === "/" && src[i + 1] === "/") {
      while (i < n && src[i] !== "\n") advance();
      continue;
    }
    if (ch === "#") fail("E013", {});

    // Numbers: 42, 3.14, 1_500_000.50
    if (isDigit(ch)) {
      const startCol = col;
      const start = i;
      while (isDigit(src[i]) || src[i] === "_") advance();
      if (src[i] === "." && isDigit(src[i + 1])) {
        advance();
        while (isDigit(src[i]) || src[i] === "_") advance();
      }
      const raw = src.slice(start, i);
      if (!/^\d+(_\d+)*(\.\d+(_\d+)*)?$/.test(raw) || isIdentStart(src[i])) {
        while (isIdentChar(src[i])) advance();
        fail("E011", {}, line, startCol, i - start);
      }
      push("number", String(Number(raw.replace(/_/g, ""))), line, startCol, raw.length);
      continue;
    }

    // Names and keywords
    if (isIdentStart(ch)) {
      const startCol = col;
      const start = i;
      while (isIdentChar(src[i])) advance();
      const word = src.slice(start, i);
      push(KEYWORDS.has(word) ? "keyword" : "ident", word, line, startCol, word.length);
      continue;
    }

    if (ch === '"') {
      lexString();
      continue;
    }
    if (ch === "'") fail("E009", {});

    // Rejected operators (checked first because they are longer).
    let rejected = false;
    for (const op of ["===", "!==", "&&", "||", "++", "--", "*=", "/=", "%=", ";", "&", "|"]) {
      if (src.startsWith(op, i)) {
        // `for (i = 0; i < 10; i++)` deserves a message about loops, not about ';'.
        const onLine = tokens.filter((t) => t.line === line);
        if (op === ";" && onLine[0]?.value === "for" && onLine[1]?.value === "(") {
          fail("E037", {}, onLine[0].line, onLine[0].col, 3);
        }
        const [code, params] = REJECTED[op];
        fail(code, params, line, col, op.length);
        rejected = true;
      }
    }
    if (rejected) continue;
    if (ch === "!" && src[i + 1] !== "=") fail("E006", {});

    const op = OPERATORS.find((o) => src.startsWith(o, i));
    if (op) {
      const startCol = col;
      advance(op.length);
      if (op === "(" || op === "[" || op === "{") brackets.push(op);
      if (op === ")" || op === "]" || op === "}") brackets.pop();
      push("op", op, line, startCol, op.length);
      continue;
    }

    fail("E001", { char: ch });
  }

  const last = tokens[tokens.length - 1];
  if (last && last.type !== "newline") push("newline", "\n", line, col, 1);
  push("eof", "", line, col, 1);
  return tokens;

  function lexString() {
    const startLine = line;
    const startCol = col;
    const startIndex = i;
    advance(); // opening quote
    const parts: StringPart[] = [];
    let buf = "";
    let interpolated = false;
    const unterminated = () => {
      let end = startIndex;
      while (end < n && src[end] !== "\n") end++;
      fail("E002", {}, startLine, startCol, end - startIndex);
    };

    while (true) {
      if (i >= n || src[i] === "\n") unterminated();
      const c = src[i];
      if (c === '"') {
        advance();
        break;
      }
      if (c === "\\") {
        const e = src[i + 1];
        if (e === undefined || e === "\n") unterminated();
        if (!(e in ESCAPES)) fail("E017", { char: e }, line, col, 2);
        buf += ESCAPES[e];
        advance(2);
        continue;
      }
      if (c === "{") {
        interpolated = true;
        if (buf) parts.push({ kind: "text", value: buf });
        buf = "";
        const braceLine = line;
        const braceCol = col;
        advance();
        const exprStart = i;
        const exprCol = col;
        let depth = 0;
        while (true) {
          if (i >= n || src[i] === "\n") fail("E012", {}, braceLine, braceCol, 1);
          const d = src[i];
          if (d === '"') {
            // A string inside the interpolation, e.g. "{greet("Budi")}"
            advance();
            while (i < n && src[i] !== '"' && src[i] !== "\n") advance(src[i] === "\\" ? 2 : 1);
            if (src[i] !== '"') fail("E012", {}, braceLine, braceCol, 1);
            advance();
            continue;
          }
          if (d === "{") depth++;
          if (d === "}") {
            if (depth === 0) break;
            depth--;
          }
          advance();
        }
        const source = src.slice(exprStart, i);
        advance(); // closing }
        if (!source.trim()) fail("E010", {}, braceLine, braceCol, source.length + 2);
        parts.push({ kind: "expr", source, line: braceLine, col: exprCol });
        continue;
      }
      buf += c;
      advance();
    }

    const length = line === startLine ? col - startCol : 1;
    if (interpolated) {
      if (buf) parts.push({ kind: "text", value: buf });
      push("string", "", startLine, startCol, length, parts);
    } else {
      push("string", buf, startLine, startCol, length);
    }
  }
}
