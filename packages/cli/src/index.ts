import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import {
  compile,
  explain,
  formatDiagnostic,
  getMessage,
  locales,
  runtimeDiagnostic,
  VERSION,
  type Diagnostic,
  type SourcePos,
} from "@beez-lang/compiler";

// ------------------------------------------------------------------ setup
const argv = process.argv.slice(2);
const flags = new Map<string, string | true>();
const args: string[] = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) {
    const [k, v] = a.slice(2).split("=", 2);
    if (v !== undefined) flags.set(k, v);
    else if ((k === "lang" || k === "out") && argv[i + 1] && !argv[i + 1].startsWith("-")) flags.set(k, argv[++i]);
    else flags.set(k, true);
  } else if (a === "-v") flags.set("version", true);
  else if (a === "-h") flags.set("help", true);
  else args.push(a);
}

const locale = String(flags.get("lang") ?? process.env.BEEZ_LANG ?? "en");
const color = !process.env.NO_COLOR && !flags.has("no-color") && process.stderr.isTTY === true;
const c = {
  bold: (s: string) => (color ? `\x1b[1m${s}\x1b[0m` : s),
  green: (s: string) => (color ? `\x1b[32m${s}\x1b[0m` : s),
  yellow: (s: string) => (color ? `\x1b[33m${s}\x1b[0m` : s),
  dim: (s: string) => (color ? `\x1b[2m${s}\x1b[0m` : s),
};

const HELP = `${c.bold("beez")} ${VERSION} — a friendly programming language that compiles to JavaScript

${c.bold("Usage")}
  beez run <file.bz>         Compile and run a file
  beez build [file|folder]   Compile .bz files to JavaScript (default: current folder -> dist/)
  beez new <name>            Create a new Beez project
  beez explain <code>        Explain an error code, e.g. beez explain E004
  beez dev                   (coming later) Run frontend and backend with auto reload

${c.bold("Options")}
  --lang <code>      Language for error messages: ${locales.join(", ")} (or set BEEZ_LANG)
  --show-js          With run: print the generated JavaScript
  --out <folder>     With build: output folder (default: dist)
  --no-color         Turn off colors
  -v, --version      Show the version
`;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

// ------------------------------------------------------------ compiling
interface Compiled {
  file: string;
  source: string;
  outFile: string;
  lineMap: (SourcePos | null)[];
}

function printDiagnostics(diags: Diagnostic[], source: string, file: string) {
  for (const d of diags) console.error(formatDiagnostic(d, source, { file, locale, color }) + "\n");
}

function displayPath(p: string) {
  const rel = relative(process.cwd(), p);
  return rel && !rel.startsWith("..") ? rel.split(sep).join("/") : p;
}

/**
 * Compiles `entry` and every local .bz file it imports.
 * Returns false (after printing errors) if any file has errors.
 */
function compileGraph(entry: string, root: string, outRoot: string, ext: string): Compiled[] | false {
  const done = new Map<string, Compiled>();
  const queue = [resolve(entry)];
  let ok = true;
  while (queue.length) {
    const file = queue.shift()!;
    if (done.has(file)) continue;
    if (!existsSync(file)) fail(`Can't find the file ${displayPath(file)}`);
    const source = readFileSync(file, "utf8");
    const rel = relative(root, file);
    if (rel.startsWith("..")) fail(`${displayPath(file)} is outside the project folder ${displayPath(root)}`);
    const outFile = join(outRoot, rel.replace(/\.bz$/, ext));
    const result = compile(source, {
      file: basename(file),
      resolveImport: (s) => (s.endsWith(".bz") && s.startsWith(".") ? s.slice(0, -3) + ext : s),
    });
    if (!result.ok) {
      printDiagnostics(result.diagnostics, source, displayPath(file));
      ok = false;
      done.set(file, { file, source, outFile, lineMap: [] });
      continue;
    }
    mkdirSync(dirname(outFile), { recursive: true });
    const mapName = basename(outFile) + ".map";
    writeFileSync(outFile, result.js + `//# sourceMappingURL=${mapName}\n`);
    writeFileSync(outFile + ".map", result.sourceMap!);
    done.set(file, { file, source, outFile, lineMap: result.lineMap! });
    for (const imp of result.imports ?? []) {
      if (imp.startsWith(".") && imp.endsWith(".bz")) queue.push(resolve(dirname(file), imp));
    }
  }
  return ok ? [...done.values()] : false;
}

/** The project root is the nearest folder with a package.json, else the file's folder. */
function findRoot(start: string): string {
  let dir = resolve(start);
  while (true) {
    if (existsSync(join(dir, "package.json"))) return dir;
    const parent = dirname(dir);
    if (parent === dir) return resolve(start);
    dir = parent;
  }
}

// -------------------------------------------------------------- commands
async function run(fileArg: string | undefined) {
  if (!fileArg) fail("Which file should I run? Example: beez run hello.bz");
  if (!fileArg.endsWith(".bz")) fail(`Beez files end with .bz (got ${fileArg})`);
  const entry = resolve(fileArg);
  const root = findRoot(dirname(entry));
  const outRoot = join(root, ".beez", "run");
  const compiled = compileGraph(entry, root, outRoot, ".mjs");
  if (!compiled) process.exit(1);

  if (flags.has("show-js")) {
    console.log(c.dim(`// ${displayPath(compiled[0].outFile)}`));
    console.log(readFileSync(compiled[0].outFile, "utf8"));
    console.log(c.dim("// --- output ---"));
  }

  // Stack frames name files as file:// URLs (Node) or plain paths (Bun).
  const key = (s: string) => (s.startsWith("file:") ? s : pathToFileURL(s).href).toLowerCase();
  const byKey = new Map(compiled.map((f) => [key(f.outFile), f]));
  const report = (error: unknown) => {
    const stack = (error as { stack?: string })?.stack ?? "";
    // Find the first stack frame that belongs to one of our files.
    let target = compiled[0];
    const m = stack.match(/(?:file:\/\/|[A-Za-z]:\\|\/)[^\s()]+?(?=:\d+:\d+)/g) ?? [];
    for (const loc of m) {
      const f = byKey.get(key(loc));
      if (f) {
        target = f;
        break;
      }
    }
    const targetKey = key(target.outFile);
    const d = runtimeDiagnostic(error, (loc) => key(loc) === targetKey, target.lineMap);
    console.error("\n" + formatDiagnostic(d, target.source, { file: displayPath(target.file), locale, color }));
    if (process.env.BEEZ_DEBUG) console.error(stack);
    process.exit(1);
  };
  process.on("uncaughtException", report);
  process.on("unhandledRejection", report);
  Error.stackTraceLimit = 50;
  try {
    await import(pathToFileURL(compiled[0].outFile).href);
  } catch (e) {
    report(e);
  }
}

function findBzFiles(dir: string, skip: Set<string>): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const full = join(dir, name);
    if (skip.has(full)) continue;
    const st = statSync(full);
    if (st.isDirectory()) out.push(...findBzFiles(full, skip));
    else if (name.endsWith(".bz")) out.push(full);
  }
  return out;
}

function build(target: string | undefined) {
  const start = resolve(target ?? ".");
  const isFile = existsSync(start) && statSync(start).isFile();
  const root = isFile ? findRoot(dirname(start)) : start;
  const outRoot = resolve(String(flags.get("out") ?? join(root, "dist")));
  const entries = isFile ? [start] : findBzFiles(root, new Set([outRoot]));
  if (entries.length === 0) fail(`No .bz files found in ${displayPath(root)}`);

  let ok = true;
  const written = new Set<string>();
  for (const entry of entries) {
    const result = compileGraph(entry, root, outRoot, ".js");
    if (!result) ok = false;
    else result.forEach((f) => written.add(f.outFile));
  }
  if (!ok) process.exit(1);
  // Make sure Node treats the output as ES modules.
  const pkg = join(outRoot, "package.json");
  if (!existsSync(pkg)) writeFileSync(pkg, JSON.stringify({ type: "module" }, null, 2) + "\n");
  console.log(c.green(`Compiled ${written.size} file${written.size === 1 ? "" : "s"} to ${displayPath(outRoot)}`));
}

function newProject(name: string | undefined) {
  if (!name) fail("What should the project be called? Example: beez new my-app");
  const dir = resolve(name);
  if (existsSync(dir) && readdirSync(dir).length > 0) fail(`The folder ${name} already exists and is not empty.`);
  mkdirSync(dir, { recursive: true });
  const pkgName = basename(dir).toLowerCase().replace(/[^a-z0-9-_]/g, "-");
  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify({ name: pkgName, version: "0.1.0", private: true, type: "module", scripts: { start: "beez run main.bz", build: "beez build" } }, null, 2) + "\n",
  );
  writeFileSync(
    join(dir, "main.bz"),
    `// Welcome to Beez!\n// Run this file with: beez run main.bz\n\nname = "World"\nprint("Hello, {name}!")\n\nfor i in 1..3 {\n  print("Beez is fun x{i}")\n}\n`,
  );
  writeFileSync(join(dir, ".gitignore"), "node_modules/\ndist/\n.beez/\n");
  console.log(c.green(`Created ${name}/`));
  console.log(`\n  cd ${name}\n  beez run main.bz\n`);
}

function explainCommand(code: string | undefined) {
  if (!code) fail("Which error code? Example: beez explain E004");
  const text = explain(code, locale);
  if (!text) fail(`Unknown error code: ${code}`);
  const msg = getMessage(code.toUpperCase(), {}, locale);
  const [first, , ...rest] = text.split("\n");
  console.log(c.bold(first));
  const title = msg.title.includes("undefined") ? "" : msg.title;
  if (title) console.log(title);
  if (msg.hint && !msg.hint.includes("undefined")) console.log(c.yellow(msg.hint));
  console.log("\n" + rest.join("\n"));
}

// ------------------------------------------------------------------ main
const command = args[0];
if (flags.has("version")) {
  console.log(`beez ${VERSION}`);
} else if (!command || flags.has("help") || command === "help") {
  console.log(HELP);
} else {
  switch (command) {
    case "run":
      await run(args[1]);
      break;
    case "build":
      build(args[1]);
      break;
    case "new":
      newProject(args[1]);
      break;
    case "explain":
      explainCommand(args[1]);
      break;
    case "dev":
      console.log("`beez dev` arrives with the beez/web and beez/ui frameworks in a later phase. For now, use: beez run <file.bz>");
      break;
    default:
      if (command.endsWith(".bz")) await run(command);
      else fail(`Unknown command '${command}'.\n\n${HELP}`);
  }
}
