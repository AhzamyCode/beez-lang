// Checks that every published package has the same version, and that it
// matches the expected version (e.g. from a git tag): node scripts/check-version.mjs 0.2.0
import { readFileSync } from "node:fs";

const files = ["packages/compiler/package.json", "packages/cli/package.json"];
const expected = process.argv[2];
const pkgs = files.map((f) => ({ file: f, ...JSON.parse(readFileSync(f, "utf8")) }));
let ok = true;
for (const p of pkgs) {
  if (expected && p.version !== expected) {
    console.error(`${p.file}: version ${p.version}, expected ${expected}`);
    ok = false;
  }
}
const cli = pkgs[1];
const dep = cli.dependencies?.["@beez-lang/compiler"];
if (dep !== pkgs[0].version) {
  console.error(`beez-lang depends on @beez-lang/compiler ${dep}, but the compiler is ${pkgs[0].version}`);
  ok = false;
}
const src = readFileSync("packages/compiler/src/index.ts", "utf8").match(/VERSION = "(.+?)"/)?.[1];
if (src !== pkgs[0].version) {
  console.error(`packages/compiler/src/index.ts has VERSION ${src}, but the package is ${pkgs[0].version}`);
  ok = false;
}
if (!ok) process.exit(1);
console.log(`All packages are at ${pkgs[0].version}`);
