# Contributing to Beez

Thanks for helping! Beez is built for beginners, so the most important question for every change is:

> **Can a beginner guess what this means without reading the docs?**

## Getting started

```sh
git clone https://github.com/AhzamyCode/beez-lang.git
cd beez-lang
npm install
npm test
```

Run a program with your local compiler:

```sh
npx beez run examples/tour.bz --show-js
```

Open the playground at http://localhost:5173:

```sh
npm run playground
```

## Kinds of contributions

### Improve an error message

Error messages are the most important feature of Beez. They live in
`packages/compiler/src/i18n/en.ts` (English) and `id.ts` (Indonesian).

A good message:

- says **what** went wrong in one short sentence, without jargon ("token", "AST", "identifier");
- gives a **hint** that tells the person exactly what to write instead;
- can have an `explain` text with a wrong/right example, shown by `beez explain <code>`.

After changing a message, run `UPDATE=1 npm test` and check the snapshot diff in
`packages/compiler/test/fixtures/errors/*.err`.

### Add a translation

Copy `packages/compiler/src/i18n/id.ts`, translate the strings, and register it in
`packages/compiler/src/i18n/index.ts`. A test checks that every English message has a translation.

### Add an error test

Add a small `.bz` file to `packages/compiler/test/fixtures/errors/` and run `npm test`.
The first run writes the `.err` snapshot. Read it as a beginner would.

### Change the language

Changes to syntax or semantics go through an RFC first. See [rfcs/README.md](rfcs/README.md).

## Code style

- TypeScript, strict mode. The compiler package must not depend on Node.js APIs (it runs in the browser).
- The compiler has zero runtime dependencies. Please keep it that way.
- Generated JavaScript should stay readable: learners read it in the playground.
- Beez semantics are defined by Beez, not by JavaScript quirks (no `this`, no automatic type conversion), so other backends stay possible later.
