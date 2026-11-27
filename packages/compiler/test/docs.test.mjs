// Tests every Beez code block in the docs site:
// - Every ```beez block must compile (unless its meta says `nocheck`).
// - A ```beez block directly followed by a ```text block is run, and the
//   text block must match exactly: either the program output
//   (```text title="Output") or the error message Beez prints.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "../dist/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..", "..", "..");
const docsRoot = join(repo, "apps", "site", "src", "content", "docs");
const cli = join(repo, "packages", "cli", "bin", "beez.js");
const work = mkdtempSync(join(tmpdir(), "beez-docs-"));

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "errors") continue; // generated from the compiler itself
      yield* walk(full);
    } else if (/\.mdx?$/.test(name)) yield full;
  }
}

/** Splits Markdown into fenced code blocks, remembering what lies between them. */
function blocks(md) {
  const out = [];
  const lines = md.split(/\r?\n/);
  let gap = [];
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^```(\w*)\s*(.*)$/);
    if (!open) {
      gap.push(lines[i]);
      continue;
    }
    const body = [];
    const start = i + 1;
    for (i++; i < lines.length && !/^```\s*$/.test(lines[i]); i++) body.push(lines[i]);
    out.push({ lang: open[1], meta: open[2], code: body.join("\n"), line: start, gapBefore: gap.join("\n") });
    gap = [];
  }
  return out;
}

function run(code, file) {
  writeFileSync(join(work, file), code + "\n");
  const r = spawnSync(process.execPath, [cli, "run", file], {
    cwd: work,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1", BEEZ_LANG: "en" },
  });
  return (r.stdout + r.stderr).replace(/\r\n/g, "\n").trim();
}

const files = [...walk(docsRoot)];
assert.ok(files.length > 0, "no docs found");

for (const file of files) {
  const name = relative(docsRoot, file).split("\\").join("/");
  const list = blocks(readFileSync(file, "utf8"));
  list.forEach((b, i) => {
    if (b.lang !== "beez" || b.meta.includes("nocheck")) return;
    const next = list[i + 1];
    // ```beez error blocks may have a sentence between the code and the message.
    const adjacent = next && next.lang === "text" && (next.gapBefore.trim() === "" || b.meta.includes("error"));
    const expected = adjacent ? next : undefined;
    if (b.meta.includes("error") && !expected) throw new Error(`${name}:${b.line}: a beez error block needs a text block with the message`);
    test(`${name}:${b.line}`, () => {
      if (!expected) {
        const r = compile(b.code);
        assert.ok(r.ok, `Code block does not compile:\n${b.code}\n\n${JSON.stringify(r.diagnostics)}`);
        return;
      }
      const fileName = expected.code.match(/--> (\S+?\.bz):/)?.[1] ?? "main.bz";
      assert.equal(run(b.code, fileName), expected.code.trim());
    });
  });
}
