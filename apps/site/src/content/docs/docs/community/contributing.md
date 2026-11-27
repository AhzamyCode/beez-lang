---
title: Contributing
description: How to help build Beez, even if you've never contributed to open source before.
sidebar:
  order: 1
---

Beez is open source (MIT license) and built in the open. Every kind of help is welcome, and many don't need compiler knowledge.

## Ways to help

| You can… | Skills needed |
| --- | --- |
| Try Beez with a beginner and tell us where they got stuck | None |
| Improve an error message so it's clearer | Good writing |
| Translate error messages into your language | Your language |
| Translate these docs | Your language |
| Write examples or tutorial exercises | Basic Beez |
| Fix bugs in the compiler or playground | TypeScript |
| Propose a language change | An [RFC](/docs/community/rfcs/) |

## The golden rule

Every decision is tested with one question:

> **Can a beginner guess what this means without reading the docs?**

## Getting the code

```sh
git clone https://github.com/AhzamyCode/beez-lang.git
cd beez-lang
npm install
npm test             # build and run all tests
npm run playground   # playground at http://localhost:5173
npm run site:dev     # this docs site
```

The repository is one monorepo:

```
packages/compiler/   @beez-lang/compiler: lexer, parser, checker, code generator, errors
packages/cli/        the beez command
apps/playground/     the online playground
apps/site/           this website
editors/vscode/      syntax highlighting grammar (VS Code extension later)
examples/            example programs
rfcs/                language proposals
```

## Writing a good error message

Error messages live in `packages/compiler/src/i18n/en.ts` (English) and `id.ts` (Indonesian). A good message:

- says **what** went wrong in one short sentence, without words like "token", "identifier" or "AST";
- has a **hint** that says exactly what to write instead;
- can have an **explain** text with a wrong and a right example. It is shown by `beez explain` and on the [error pages](/docs/reference/errors/).

The error pages on this site are generated from those files, so a message you improve is updated everywhere.

Error messages are snapshot-tested. After changing one, run `UPDATE=1 npm test` and read the changed `.err` files as a beginner would.

## Adding a language

1. Copy `packages/compiler/src/i18n/id.ts` to a new file, for example `es.ts`.
2. Translate the texts. Keep `{...}` placeholders and code as they are.
3. Register it in `packages/compiler/src/i18n/index.ts`.
4. Run `npm test`: a test checks that every message is translated.

## Code examples in the docs are tested

Every `beez` code block on this site is compiled by the test suite. When a code block is followed by an **Output** block (or an error message), the program is run and the output must match exactly. So the docs can't drift away from the real language.
