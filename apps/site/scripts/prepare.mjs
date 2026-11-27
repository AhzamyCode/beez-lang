// Prepares generated docs content before `astro dev` / `astro build`:
//  1. One page per error code (English + Indonesian), straight from the
//     compiler's message catalog, so docs and compiler never disagree.
//  2. Copies the playground into public/play so it is served at /play.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, "..");
const repo = join(site, "..", "..");
const compilerDist = join(repo, "packages", "compiler", "dist");

if (!existsSync(join(compilerDist, "index.js"))) {
  console.error("The compiler is not built yet. Run `npm run build` in the repository root first.");
  process.exit(1);
}

const load = (p) => import(pathToFileURL(join(compilerDist, p)).href);
const { compile, formatDiagnostic, getMessage } = await load("index.js");
const { en } = await load("i18n/en.js");
const { id } = await load("i18n/id.js");
const catalogs = { en, id };

// Example values used when no real example program exists for an error.
const SAMPLES = {
  E001: { char: "@" },
  E014: { op: "++" },
  E015: { op: "*=", short: "*" },
  E016: { char: "&" },
  E017: { char: "q" },
  E020: { expected: "')'", found: "@eol" },
  E021: { example: "if age >= 17 { ... }" },
  E022: { what: "if", example: "if age >= 17 { ... }", found: "@eol" },
  E025: { word: "let", name: "age" },
  E026: { name: "greet" },
  E027: { word: "elif" },
  E029: { word: "break" },
  E030: { found: "')'" },
  E031: { open: "(", close: ")" },
  E033: { found: "'y'" },
  E036: { tag: "div" },
  E040: { key: "name" },
  E041: { name: "fruit" },
  E042: { name: "a" },
  E050: { name: "nmae", suggestion: "name" },
  E051: { word: "null" },
  E052: { word: "True", fix: "true" },
  E053: { word: "this" },
  E054: { name: "total" },
  E055: { name: "total" },
  E056: { name: "greet", expected: 1, got: 2, params: "name" },
  R001: { a: "string", b: "number" },
  R002: { op: "*", a: "string", b: "number" },
  R004: { index: 5, length: 3 },
  R005: { type: "string" },
  R006: { type: "number" },
  R007: { op: "<", a: "number", b: "string" },
  R008: { prop: "name" },
  R009: { name: "total" },
  R010: { name: "total" },
  R014: { value: '"abc"' },
  R015: { type: "number" },
  R016: { name: "express" },
  R999: { message: "Something unexpected went wrong." },
};

const GROUPS = [
  { prefix: /^E0[01]/, en: "Typing mistakes", id: "Salah ketik" },
  { prefix: /^E0[234]/, en: "Structure", id: "Struktur kode" },
  { prefix: /^E05/, en: "Names and functions", id: "Nama dan fungsi" },
  { prefix: /^R/, en: "While the program runs", id: "Saat program berjalan" },
];

const TEXT = {
  en: {
    example: "Example",
    fix: "How to fix it",
    more: "More about this error",
    indexTitle: "Error messages",
    indexDesc: "Every error Beez can show, what it means and how to fix it.",
    indexIntro:
      "Every Beez error has a code like `E004`. The code is shown at the end of the message: `learn more: beez explain E004`. You can also run `beez explain <code>` in the terminal.\n\nCodes that start with **E** are found before your program runs. Codes that start with **R** happen while it runs.",
    code: "Code",
    message: "Message",
    englishOnly: "",
  },
  id: {
    example: "Contoh",
    fix: "Cara memperbaiki",
    more: "Penjelasan",
    indexTitle: "Pesan error",
    indexDesc: "Semua error yang bisa ditampilkan Beez, artinya, dan cara memperbaikinya.",
    indexIntro:
      "Setiap error Beez punya kode seperti `E004`. Kode ini ada di akhir pesan: `selengkapnya: beez explain E004`. Kamu juga bisa menjalankan `beez explain <kode>` di terminal.\n\nKode yang diawali **E** ditemukan sebelum program berjalan. Kode yang diawali **R** terjadi saat program berjalan.",
    code: "Kode",
    message: "Pesan",
    englishOnly: "_(Penjelasan ini belum diterjemahkan.)_\n\n",
  },
};

const escapeMd = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*/g, "\\*").replace(/_/g, "\\_");

/** Turns an `explain` text into Markdown: lines indented with two spaces become a Beez code block. */
function explainToMd(text) {
  const out = [];
  let code = [];
  const flush = () => {
    if (code.length) {
      while (code.length && code[code.length - 1].trim() === "") code.pop();
      out.push("```beez", ...code.map((l) => l.replace(/^ {2}/, "")), "```");
      code = [];
    }
  };
  for (const line of text.split("\n")) {
    if (line.startsWith("  ")) code.push(line);
    else if (line.trim() === "" && code.length) code.push("");
    else {
      flush();
      out.push(escapeMd(line));
    }
  }
  flush();
  return out.join("\n");
}

// Real examples from the compiler's error tests.
const fixtures = join(repo, "packages", "compiler", "test", "fixtures", "errors");
const examples = { en: {}, id: {} };
for (const f of readdirSync(fixtures).filter((n) => n.endsWith(".bz"))) {
  const source = readFileSync(join(fixtures, f), "utf8");
  const result = compile(source);
  if (!result.ok) {
    const d = result.diagnostics[0];
    for (const locale of ["en", "id"]) {
      examples[locale][d.code] ??= formatDiagnostic(d, source, { file: "main.bz", locale });
    }
  } else {
    const errFile = join(fixtures, f.replace(/\.bz$/, ".err"));
    if (!existsSync(errFile)) continue;
    const text = readFileSync(errFile, "utf8").replace(/\r\n/g, "\n").trim().replace(/ --> [^\n]*?(:\d+:\d+)/, " --> main.bz$1");
    const code = text.match(/\[(R\d+)\]/)?.[1];
    if (code) examples.en[code] ??= text;
  }
}

function writeErrorPages(locale, dir) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const t = TEXT[locale];
  const rows = {};
  const codes = Object.keys(en.messages).sort();
  for (const code of codes) {
    const params = SAMPLES[code] ?? {};
    const msg = getMessage(code, params, locale);
    const example =
      examples[locale][code] ??
      formatDiagnostic({ code, params, kind: code.startsWith("R") ? "runtime" : "compile" }, "", { locale });
    const parts = [
      "---",
      `title: ${JSON.stringify(`${code}: ${msg.title}`)}`,
      `description: ${JSON.stringify(msg.title)}`,
      // Generated from the compiler's message catalog: edit packages/compiler/src/i18n instead.
      "editUrl: false",
      "---",
      "",
      `## ${t.example}`,
      "",
      "```text",
      example.trim(),
      "```",
      "",
    ];
    if (msg.hint) parts.push(`## ${t.fix}`, "", escapeMd(msg.hint), "");
    if (msg.explain) {
      const translated = locale === "en" || !!catalogs[locale].messages[code]?.explain;
      parts.push(`## ${t.more}`, "", (translated ? "" : t.englishOnly) + explainToMd(msg.explain), "");
    }
    writeFileSync(join(dir, `${code.toLowerCase()}.md`), parts.join("\n"));
    const group = GROUPS.find((g) => g.prefix.test(code));
    (rows[group[locale]] ??= []).push(`| [${code}](./${code.toLowerCase()}/) | ${escapeMd(msg.title).replace(/\|/g, "\\|")} |`);
  }
  const index = [
    "---",
    `title: ${JSON.stringify(t.indexTitle)}`,
    `description: ${JSON.stringify(t.indexDesc)}`,
    "editUrl: false",
    "---",
    "",
    t.indexIntro,
    "",
  ];
  for (const g of GROUPS) {
    index.push(`## ${g[locale]}`, "", `| ${t.code} | ${t.message} |`, "| --- | --- |", ...rows[g[locale]], "");
  }
  writeFileSync(join(dir, "index.md"), index.join("\n"));
  return codes.length;
}

const docs = join(site, "src", "content", "docs");
const count = writeErrorPages("en", join(docs, "docs", "reference", "errors"));
writeErrorPages("id", join(docs, "id", "docs", "reference", "errors"));
console.log(`Generated ${count} error pages (en + id)`);

// Playground at /play
execFileSync(process.execPath, [join(repo, "apps", "playground", "build.mjs")], { stdio: "inherit" });
const play = join(site, "public", "play");
rmSync(play, { recursive: true, force: true });
cpSync(join(repo, "apps", "playground", "dist"), play, { recursive: true });
console.log("Copied the playground to public/play");
