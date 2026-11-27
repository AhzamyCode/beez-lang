// Snapshot tests: run Beez programs through the real CLI and compare the
// output with saved .out / .err files. Regenerate with: UPDATE=1 npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..", "..", "..");
const cli = join(repo, "packages", "cli", "bin", "beez.js");
const update = !!process.env.UPDATE;

function beez(file, cwd) {
  const r = spawnSync(process.execPath, [cli, "run", basename(file)], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1", BEEZ_LANG: "en" },
  });
  return { code: r.status, out: (r.stdout + r.stderr).replace(/\r\n/g, "\n") };
}

function snapshot(name, actual, file) {
  if (update || !existsSync(file)) {
    writeFileSync(file, actual);
    return;
  }
  assert.equal(actual, readFileSync(file, "utf8").replace(/\r\n/g, "\n"), `${name} output changed`);
}

const groups = [
  { dir: join(here, "fixtures", "run"), snaps: join(here, "fixtures", "run"), ext: ".out", expectOk: true },
  { dir: join(repo, "examples"), snaps: join(here, "fixtures", "examples"), ext: ".out", expectOk: true },
  { dir: join(here, "fixtures", "errors"), snaps: join(here, "fixtures", "errors"), ext: ".err", expectOk: false },
];

for (const g of groups) {
  for (const f of readdirSync(g.dir).filter((n) => n.endsWith(".bz"))) {
    test(`${basename(g.dir)}/${f}`, () => {
      const { code, out } = beez(f, g.dir);
      assert.equal(code === 0, g.expectOk, out);
      snapshot(f, out, join(g.snaps, f.replace(/\.bz$/, g.ext)));
    });
  }
}
