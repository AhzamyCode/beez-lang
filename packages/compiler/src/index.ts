import type { Program } from "./ast.js";
import { check } from "./checker.js";
import { generate, type GenOptions } from "./codegen.js";
import { BeezError, type Diagnostic } from "./errors.js";
import { lex } from "./lexer.js";
import { parse } from "./parser.js";
import { buildSourceMap, type SourcePos } from "./sourcemap.js";

export const VERSION = "0.1.0";

export interface CompileOptions extends GenOptions {
  /** File name used in the source map. */
  file?: string;
}

export interface CompileResult {
  ok: boolean;
  diagnostics: Diagnostic[];
  /** The JavaScript program (ES module). Only when ok. */
  js?: string;
  /** Same code with the runtime folded into one comment line. */
  displayJs?: string;
  /** lineMap[i] = Beez position of generated line i + 1. */
  lineMap?: (SourcePos | null)[];
  /** Source Map v3 JSON. */
  sourceMap?: string;
  /** Import paths used by the program, as written in Beez. */
  imports?: string[];
  ast?: Program;
}

/**
 * Compiles Beez source code to JavaScript.
 * Lexer -> Parser -> Checker -> Codegen. Any stage before Codegen can stop
 * with friendly diagnostics; JavaScript is only produced when there are none.
 */
export function compile(source: string, options: CompileOptions = {}): CompileResult {
  let ast: Program;
  try {
    ast = parse(lex(source));
  } catch (e) {
    if (e instanceof BeezError) return { ok: false, diagnostics: [e.diagnostic] };
    throw e;
  }
  const diagnostics = check(ast);
  if (diagnostics.length) return { ok: false, diagnostics, ast };

  const out = generate(ast, options);
  const file = options.file ?? "main.bz";
  const jsFile = file.replace(/\.bz$/, ".js");
  return {
    ok: true,
    diagnostics: [],
    js: out.js,
    displayJs: out.displayJs,
    lineMap: out.lineMap,
    sourceMap: buildSourceMap(out.lineMap, jsFile, file, source),
    imports: out.imports,
    ast,
  };
}

export { lex } from "./lexer.js";
export { parse } from "./parser.js";
export { check } from "./checker.js";
export { generate } from "./codegen.js";
export { BeezError, formatDiagnostic, explain } from "./errors.js";
export type { Diagnostic, Loc, FormatOptions } from "./errors.js";
export { translateRuntimeError, locateInStack, runtimeDiagnostic } from "./runtime-errors.js";
export { locales, registerLocale, getMessage } from "./i18n/index.js";
export type { Catalog } from "./i18n/index.js";
export type { SourcePos } from "./sourcemap.js";
export type { Token } from "./tokens.js";
export type * as AST from "./ast.js";
