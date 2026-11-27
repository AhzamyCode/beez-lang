import { en } from "./en.js";
import { id } from "./id.js";
import type { Catalog, Params, Text } from "./types.js";

export type { Catalog, Params, MessageDef } from "./types.js";

const catalogs: Record<string, Catalog> = { en, id };

/** Locales that have a translation. English is the default. */
export const locales = Object.keys(catalogs);

/** Register (or replace) a translation, e.g. from a community package. */
export function registerLocale(code: string, catalog: Catalog): void {
  catalogs[code] = catalog;
}

export function getCatalog(locale = "en"): Catalog {
  return catalogs[locale] ?? catalogs[locale.split(/[-_]/)[0]] ?? en;
}

function render(text: Text | undefined, params: Params, catalog: Catalog): string | undefined {
  if (text === undefined) return undefined;
  // Parameters written as "@word" are translated words, e.g. "@eol" -> "the end of the line".
  const p: Params = {};
  for (const [k, v] of Object.entries(params)) {
    p[k] = typeof v === "string" && v.startsWith("@") ? catalog.words[v.slice(1)] ?? en.words[v.slice(1)] ?? v : v;
  }
  return typeof text === "function" ? text(p) : text;
}

export interface RenderedMessage {
  title: string;
  hint?: string;
  explain?: string;
}

export function getMessage(code: string, params: Params = {}, locale = "en"): RenderedMessage {
  const catalog = getCatalog(locale);
  const def = catalog.messages[code] ?? en.messages[code];
  if (!def) return { title: `Unknown error ${code}` };
  const englishDef = en.messages[code];
  return {
    title: render(def.title, params, catalog)!,
    hint: render(def.hint ?? englishDef?.hint, params, catalog),
    explain: def.explain ?? englishDef?.explain,
  };
}

export function hasMessage(code: string): boolean {
  return code in en.messages;
}
