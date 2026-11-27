# @beez-lang/compiler

The compiler for [Beez](https://www.npmjs.com/package/beez-lang), a programming language for beginners. It turns Beez code into readable JavaScript (ES modules) and produces friendly, translatable error messages.

It has no dependencies and runs in Node.js, Bun, Deno and the browser. The `beez` CLI and the Beez playground both use it.

```sh
npm install @beez-lang/compiler
```

## Compile

```js
import { compile, formatDiagnostic } from "@beez-lang/compiler";

const source = 'name = "Budi"\nprint("Hello, {name}!")\n';
const result = compile(source, { file: "main.bz" });

if (result.ok) {
  console.log(result.js);        // the JavaScript program (ES module)
  console.log(result.sourceMap); // Source Map v3 (JSON string)
} else {
  for (const d of result.diagnostics) {
    console.error(formatDiagnostic(d, source, { file: "main.bz", locale: "en", color: true }));
  }
}
```

### `compile(source, options?)`

| Option | Default | Meaning |
| --- | --- | --- |
| `file` | `"main.bz"` | File name used in the source map |
| `exportFunctions` | `true` | Add `export` to top-level functions |
| `resolveImport` | `./x.bz` → `./x.js` | Rewrite import paths, e.g. to a CDN |

Returns `{ ok, diagnostics, js?, displayJs?, lineMap?, sourceMap?, imports?, ast? }`.

- `displayJs` is the same code with the runtime helpers folded into one comment line (nice for teaching tools).
- `lineMap[i]` is the Beez `{ line, col }` of generated line `i + 1`.

## Runtime errors

Errors thrown while a compiled program runs can be turned into Beez errors on the right Beez line:

```js
import { runtimeDiagnostic, formatDiagnostic } from "@beez-lang/compiler";

try {
  await import(compiledFileUrl);
} catch (error) {
  const d = runtimeDiagnostic(error, (url) => url === compiledFileUrl, result.lineMap);
  console.error(formatDiagnostic(d, source, { file: "main.bz" }));
}
```

## Translations

```js
import { locales, registerLocale, explain } from "@beez-lang/compiler";

locales;                 // ["en", "id"]
explain("E004", "id");   // long explanation of an error code
registerLocale("xx", catalog); // add your own translation
```

## Lower-level API

`lex`, `parse`, `check` and `generate` are exported for tools such as editors and formatters.

MIT licensed.
