# 🐝 Beez

**Beez is a programming language for beginners.** It reads like Python, reaches as far as JavaScript, and explains every error in plain words.

Beez compiles to readable JavaScript, so it runs in the browser and on the server. Learn to code with Beez, then move up to JavaScript with ease.

```
name = "Budi"
age = 17

fn greet(n) {
  print("Hello, {n}!")
}

if age >= 17 and name != "" {
  greet(name)
}

for i in 1..3 {
  print(i)
}
```

When something is wrong, Beez tells you where, what it means, and how to fix it:

```
error[E004]: Beez doesn't use '&&'.
 --> main.bz:3:10
  |
3 | if a > 0 && b > 0 {
  |          ^^
  = hint: Use the word 'and' instead.
  = learn more: beez explain E004
```

## Status

Beez is at **v0.1**: the core language, the compiler, the `beez` CLI, an online playground and a docs site. Phase 2 (sharing Beez: npm, hosting, community) is being prepared. See the [roadmap](#roadmap).

## Install

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
npm install -g beez-lang
beez run hello.bz
```

## Work on Beez itself

```sh
git clone https://github.com/AhzamyCode/beez-lang.git
cd beez-lang
npm install
npm run build

# run a program
npx beez run examples/hello.bz

# see the JavaScript it becomes
npx beez run examples/tour.bz --show-js

# error messages in Indonesian
npx beez run examples/tour.bz --lang id

# open the playground at http://localhost:5173
npm run playground

# the docs site (landing page, /docs and /play) at http://localhost:4321
npm run site:dev
```

The full documentation (tutorial, guides, reference and every error message) lives in [apps/site](apps/site/src/content/docs). Error pages are generated from the compiler's message catalog, and every code example in the docs is compiled and run by the test suite.

## The language in one page

| You want to… | Beez | Notes |
| --- | --- | --- |
| Make a variable | `age = 17` | No `let`, `const` or `var` |
| Write text | `"Hello, {name}!"` | `{...}` puts a value inside text. `\{` for a real brace |
| Big numbers | `1_500_000.50` | Underscores are ignored |
| Nothing | `none` | The only empty value |
| Compare | `==`, `!=`, `<`, `<=`, `>`, `>=` | `5 == "5"` is `false`: no type conversion |
| Logic | `and`, `or`, `not` | |
| Decide | `if x > 5 { } else if x > 0 { } else { }` | No brackets around the condition |
| Repeat | `for i in 1..5 { }`, `for x in list { }`, `while cond { }` | `1..5` includes 5. `break`, `continue` |
| Functions | `fn add(a, b) { return a + b }` | Also as values: `fn(x) { return x * 2 }` |
| Lists | `fruits = ["apple", "mango"]`, `fruits[0]`, `fruits[-1]` | Positions start at 0; `-1` is the last item |
| Objects | `user = { name: "Budi" }`, `user.name` | |
| Comments | `// like this` | |
| Use npm packages | `import express from "express"`, `import { Pool } from "pg"` | |

**Built-in functions:** `print(...)`, `len(x)`, `str(x)`, `num(x)`, `type(x)`. JavaScript methods also work, like `fruits.push("kiwi")` or `"hi".toUpperCase()`.

**Keywords:** `fn return if else for in while break continue and or not true false none import from`

### Rules Beez keeps on purpose

- **One way to do one thing.** No `let`/`const`/`var`, no `==` vs `===`, no `null` vs `undefined`.
- **No hidden type conversion.** `"Age: " + 17` is an error with a hint to write `"Age: {age}"`. Math needs numbers; `<` and `>` need two numbers or two strings.
- **Scopes are like Python.** Giving a name a value inside a function makes it local to that function. `if` and `while` blocks don't make new scopes; a `for` variable lives inside its loop.
- **Truthiness:** `false`, `none`, `0` and `""` count as false. Everything else (including an empty list) counts as true.
- **Lists and objects compare by identity** with `==` in v0.1 (two different lists with the same items are not `==`). This may change through an RFC.

## How it works

```
 .bz source ─▶ Lexer ─▶ Parser ─▶ Checker ─▶ Codegen ─▶ JavaScript (+ source map)
                 │         │          │                         │
                 └─────────┴──────────┴─▶ friendly errors       ├─▶ browser
                                                                └─▶ Node.js / Bun
```

| Part | File | What it does |
| --- | --- | --- |
| Lexer | `packages/compiler/src/lexer.ts` | Text → tokens with line and column. A line break ends a statement, except inside `( )` / `[ ]` or after an operator. Rejects `;`, `&&`, `\|\|`, `!`, `===` with friendly messages |
| Parser | `packages/compiler/src/parser.ts` | Hand-written recursive descent → AST, so every error message is under our control |
| Checker | `packages/compiler/src/checker.ts` | Unknown names with "did you mean…?", use before a value, wrong number of arguments |
| Codegen | `packages/compiler/src/codegen.ts` | AST → readable JavaScript ES module + line map + Source Map v3 |
| Runtime | `packages/compiler/src/runtime.ts` | Small `$beez` helpers for Beez semantics; only the helpers a program uses are included |
| Errors | `packages/compiler/src/errors.ts`, `i18n/` | `^^^` markers, hints, error codes; English and Indonesian |
| Runtime errors | `packages/compiler/src/runtime-errors.ts` | Turns JavaScript errors into Beez errors on the right Beez line |

The compiler has no dependencies and runs in Node, Bun and the browser. It is a library (`@beez-lang/compiler`) shared by the CLI and the playground.

## Repository

```
beez/
├── packages/
│   ├── compiler/      @beez-lang/compiler — lexer, parser, checker, codegen, errors
│   └── cli/           beez run, build, new, explain
├── apps/
│   ├── site/          docs + landing page (Astro Starlight), playground served at /play
│   └── playground/    online playground (static site)
├── editors/
│   └── vscode/        VS Code extension: .bz icon, highlighting, snippets
├── assets/brand/      logo and .bz file icon (SVG masters + PNG, .ico, .icns)
├── examples/          example .bz programs (tested in CI)
├── rfcs/              proposals for language changes
└── scripts/           dev tools
```

## CLI

| Command | What it does |
| --- | --- |
| `beez run file.bz` | Compile and run one file (and the local `.bz` files it imports) |
| `beez build [file\|folder]` | Compile `.bz` files to JavaScript in `dist/` |
| `beez new my-app` | Create a new project |
| `beez explain E004` | Explain an error code |
| `beez dev` | Coming with `beez/web` and `beez/ui` |

Options: `--lang id`, `--show-js`, `--out <folder>`, `--no-color`. The `BEEZ_LANG` environment variable also sets the error language.

## Development

```sh
npm install
npm test            # build + all tests
UPDATE=1 npm test   # update the error/output snapshots after an intended change
```

Error messages and program outputs are snapshot-tested: each file in `packages/compiler/test/fixtures/errors/` has a `.err` file with the exact message a beginner sees. If you change a message, review the snapshot diff like you would review text.

## Roadmap

1. **Phase 1 (done):** core language, compiler, CLI, playground, docs site, friendly errors (en + id).
2. **Phase 2 (now):** publish on npm (`beez-lang`), host the docs and playground, community, Indonesian docs. See [RELEASING.md](RELEASING.md).
3. **Phase 3:** VS Code extension, standalone installer (`bun build --compile`).
4. **Phase 4:** `beez/web` (backend) and `beez/ui` (frontend tags, `state`).
5. **Phase 5:** fullstack `beez dev`.
6. **Phase 6:** `beez/native` for Android and iOS.

## Community

- [Contributing](CONTRIBUTING.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security](SECURITY.md)
- [Language changes (RFCs)](rfcs/README.md)

## License

[MIT](LICENSE)
