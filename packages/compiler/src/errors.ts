import { getCatalog, getMessage, type Params } from "./i18n/index.js";

export interface Loc {
  line: number;
  col: number;
  length: number;
}

export interface Diagnostic {
  code: string;
  params: Params;
  /** Missing for runtime errors that could not be mapped to a Beez line. */
  loc?: Loc;
  kind: "compile" | "runtime";
}

/** Thrown by the lexer and parser; collected by the checker. */
export class BeezError extends Error {
  diagnostic: Diagnostic;
  constructor(code: string, params: Params, loc: Loc | undefined, kind: Diagnostic["kind"] = "compile") {
    super(getMessage(code, params).title);
    this.name = "BeezError";
    this.diagnostic = { code, params, loc, kind };
  }
}

export interface FormatOptions {
  file?: string;
  locale?: string;
  color?: boolean;
}

const ansi = {
  red: (s: string) => `\x1b[1;31m${s}\x1b[0m`,
  blue: (s: string) => `\x1b[1;34m${s}\x1b[0m`,
  cyan: (s: string) => `\x1b[36m${s}\x1b[0m`,
  bold: (s: string) => `\x1b[1m${s}\x1b[0m`,
  dim: (s: string) => `\x1b[2m${s}\x1b[0m`,
};
const plain = { red: (s: string) => s, blue: (s: string) => s, cyan: (s: string) => s, bold: (s: string) => s, dim: (s: string) => s };

/**
 * Formats a diagnostic like this:
 *
 *   error[E004]: Beez doesn't use '&&'.
 *    --> main.bz:3:10
 *     |
 *   3 | if a > 1 && b {
 *     |          ^^
 *     = hint: Use the word 'and' instead.
 *     = learn more: beez explain E004
 */
export function formatDiagnostic(d: Diagnostic, source: string, opts: FormatOptions = {}): string {
  const c = opts.color ? ansi : plain;
  const locale = opts.locale ?? "en";
  const labels = getCatalog(locale).labels;
  const msg = getMessage(d.code, d.params, locale);
  const label = d.kind === "runtime" ? labels.runtimeError : labels.error;
  const out: string[] = [];
  out.push(`${c.red(`${label}[${d.code}]`)}${c.bold(": " + msg.title)}`);

  let pad = " ";
  if (d.loc) {
    const lines = source.split(/\r?\n/);
    const lineText = lines[d.loc.line - 1] ?? "";
    const gutter = String(d.loc.line);
    pad = " ".repeat(gutter.length);
    out.push(`${pad}${c.blue("-->")} ${opts.file ?? "main.bz"}:${d.loc.line}:${d.loc.col}`);
    out.push(`${pad} ${c.blue("|")}`);
    // Expand tabs so the ^^^ marker lines up.
    const before = lineText.slice(0, d.loc.col - 1).replace(/\t/g, "  ");
    const shown = lineText.replace(/\t/g, "  ");
    // Runtime errors point at a whole statement: underline the rest of the line.
    const wanted = d.kind === "runtime" ? shown.trimEnd().length - before.length : d.loc.length;
    const markLen = Math.max(1, Math.min(wanted, Math.max(1, shown.length - before.length)));
    out.push(`${c.blue(gutter)} ${c.blue("|")} ${shown}`);
    out.push(`${pad} ${c.blue("|")} ${" ".repeat(before.length)}${c.red("^".repeat(markLen))}`);
  }
  if (msg.hint) out.push(`${pad} ${c.blue("=")} ${c.cyan(labels.hint + ":")} ${msg.hint}`);
  if (d.code !== "R999") out.push(`${pad} ${c.blue("=")} ${c.dim(`${labels.learnMore}: beez explain ${d.code}`)}`);
  return out.join("\n");
}

/** The long explanation used by `beez explain` and the docs. */
export function explain(code: string, locale = "en"): string | undefined {
  const upper = code.toUpperCase();
  const msg = getMessage(upper, {}, locale);
  if (msg.title.startsWith("Unknown error")) return undefined;
  const labels = getCatalog(locale).labels;
  // Titles may contain parameters; show them generically.
  const parts = [`${upper}`, ""];
  parts.push(msg.explain ?? labels.noExplanation);
  return parts.join("\n");
}
