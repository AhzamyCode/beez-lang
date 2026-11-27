/** Beez built-in functions and how many arguments they take (-1 = any). */
export const BUILTINS: Record<string, number> = {
  print: -1,
  len: 1,
  str: 1,
  num: 1,
  type: 1,
};

/** JavaScript globals that Beez code may use for npm/JS interop. */
export const JS_GLOBALS = new Set([
  "console", "Math", "JSON", "Date", "Object", "Array", "String", "Number", "Boolean",
  "Promise", "Map", "Set", "Error", "RegExp", "Symbol", "BigInt", "Intl",
  "parseInt", "parseFloat", "isNaN", "isFinite", "setTimeout", "setInterval",
  "clearTimeout", "clearInterval", "fetch", "URL", "URLSearchParams", "globalThis",
  "process", "document", "window", "alert", "localStorage", "structuredClone",
  "encodeURIComponent", "decodeURIComponent", "Infinity", "NaN", "crypto",
]);

/** Words from other languages and what Beez says about them. */
export const FOREIGN_WORDS: Record<string, { code: string; params: Record<string, string> }> = {
  null: { code: "E051", params: { word: "null" } },
  undefined: { code: "E051", params: { word: "undefined" } },
  nil: { code: "E051", params: { word: "nil" } },
  None: { code: "E051", params: { word: "None" } },
  NULL: { code: "E051", params: { word: "NULL" } },
  True: { code: "E052", params: { word: "True", fix: "true" } },
  False: { code: "E052", params: { word: "False", fix: "false" } },
  TRUE: { code: "E052", params: { word: "TRUE", fix: "true" } },
  FALSE: { code: "E052", params: { word: "FALSE", fix: "false" } },
  this: { code: "E053", params: { word: "this" } },
  self: { code: "E053", params: { word: "self" } },
};
