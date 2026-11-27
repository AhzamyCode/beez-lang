// Builds the playground into apps/playground/dist: a static folder that can
// be served by any static host (Vercel, GitHub Pages, ...).
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..", "..");
const dist = join(here, "dist");

rmSync(dist, { recursive: true, force: true });
cpSync(join(here, "src"), dist, { recursive: true });

// The compiler runs directly in the browser as ES modules.
cpSync(join(repo, "packages", "compiler", "dist"), join(dist, "compiler"), {
  recursive: true,
  filter: (src) => !src.endsWith(".d.ts") && !src.endsWith(".map") && !src.endsWith(".tsbuildinfo"),
});

const examplesDir = join(repo, "examples");
mkdirSync(join(dist, "examples"), { recursive: true });
const index = [];
for (const file of readdirSync(examplesDir).filter((f) => f.endsWith(".bz")).sort()) {
  const code = readFileSync(join(examplesDir, file), "utf8");
  cpSync(join(examplesDir, file), join(dist, "examples", file));
  const first = code.split("\n")[0].replace(/^\/\/\s*/, "");
  index.push({ file, title: first || file });
}
writeFileSync(join(dist, "examples", "index.json"), JSON.stringify(index, null, 2));
console.log(`Playground built: ${dist}`);
