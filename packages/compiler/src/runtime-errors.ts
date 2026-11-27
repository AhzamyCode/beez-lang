import type { Diagnostic } from "./errors.js";
import type { Params } from "./i18n/index.js";
import type { SourcePos } from "./sourcemap.js";

/**
 * Turns any error thrown while a compiled Beez program runs into a Beez
 * diagnostic, so beginners never see raw JavaScript errors.
 */
export function translateRuntimeError(error: unknown): { code: string; params: Params } {
  const e = error as { beezCode?: string; beezParams?: Params; message?: string; name?: string; code?: string };
  if (e && typeof e === "object" && e.beezCode) return { code: e.beezCode, params: e.beezParams ?? {} };
  const message = String(e?.message ?? error);
  let m: RegExpMatchArray | null;

  if ((m = message.match(/Cannot read propert(?:y|ies) of (?:null|undefined)(?: \(reading '(.+?)'\))?/))) {
    return { code: "R008", params: { prop: m[1] ?? "" } };
  }
  if ((m = message.match(/Cannot set propert(?:y|ies) of (?:null|undefined)(?: \(setting '(.+?)'\))?/))) {
    return { code: "R008", params: { prop: m[1] ?? "" } };
  }
  // JavaScriptCore (Bun, Safari) words it differently.
  if ((m = message.match(/(?:null|undefined) is not an object \(evaluating '(.+?)'\)/))) {
    return { code: "R008", params: { prop: m[1].split(".").pop() ?? "" } };
  }
  if ((m = message.match(/^(?:\$beez\.)?(.+?) is not a function/)))return { code: "R009", params: { name: m[1].replace(/\$$/, "") } };
  if (/is not iterable/.test(message)) return { code: "R012", params: {} };
  if ((m = message.match(/Cannot access '(.+?)' before initialization/))) return { code: "R010", params: { name: m[1].replace(/\$$/, "") } };
  if (/Maximum call stack size exceeded|too much recursion/.test(message)) return { code: "R011", params: {} };
  if ((m = message.match(/Cannot find (?:package|module) '(.+?)'/))) {
    const name = m[1];
    if (!name.startsWith(".") && !name.startsWith("/") && !/^[A-Za-z]:/.test(name)) {
      return { code: "R016", params: { name } };
    }
  }
  return { code: "R999", params: { message: `${e?.name && e.name !== "Error" ? e.name + ": " : ""}${message}` } };
}

/**
 * Finds the Beez position of an error by reading its stack trace.
 * `isOurFile` tells which stack frames belong to the compiled program.
 */
export function locateInStack(
  stack: string | undefined,
  isOurFile: (url: string) => boolean,
  lineMap: (SourcePos | null)[],
): SourcePos | undefined {
  if (!stack) return undefined;
  // Node uses file:// URLs, Bun uses plain paths, browsers use blob: or http(s): URLs.
  const re = /((?:file|blob:https?|blob:null|https?|data):[^\s()]*?|[A-Za-z]:\\[^\s()]*?|\/[^\s()]*?):(\d+):(\d+)/g;
  for (const frame of stack.split("\n")) {
    re.lastIndex = 0;
    const m = re.exec(frame);
    if (!m || !isOurFile(m[1])) continue;
    const pos = lineMap[Number(m[2]) - 1];
    if (pos) return pos;
  }
  return undefined;
}

/** Builds a runtime diagnostic, pointing at the Beez line when it can be found. */
export function runtimeDiagnostic(
  error: unknown,
  isOurFile?: (url: string) => boolean,
  lineMap?: (SourcePos | null)[],
): Diagnostic {
  const { code, params } = translateRuntimeError(error);
  const stack = (error as { stack?: string })?.stack;
  const pos = isOurFile && lineMap ? locateInStack(stack, isOurFile, lineMap) : undefined;
  return { code, params, kind: "runtime", loc: pos ? { line: pos.line, col: pos.col, length: 1 } : undefined };
}
