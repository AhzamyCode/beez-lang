---
title: Command line (CLI)
description: All commands and options of the beez command.
sidebar:
  label: Command line
---

## beez run

Compiles a file (and the `.bz` files it imports) and runs it.

```sh
beez run main.bz
beez main.bz              # shorter
beez run main.bz --show-js
```

| Option | Meaning |
| --- | --- |
| `--show-js` | Print the generated JavaScript before the output |
| `--lang <code>` | Language of error messages: `en` (default) or `id` |
| `--no-color` | No colors in error messages |

Compiled files are stored in a `.beez/` folder in your project. You can delete it at any time.

## beez build

Compiles `.bz` files to JavaScript ES modules with source maps.

```sh
beez build                # all .bz files in this folder -> dist/
beez build main.bz        # one file and the files it imports
beez build --out public   # choose the output folder
```

The output folder gets a `package.json` with `"type": "module"` so Node.js can run the files directly: `node dist/main.js`.

## beez new

Creates a new project folder with a `main.bz`, a `package.json` and a `.gitignore`.

```sh
beez new my-app
```

## beez explain

Shows the explanation of an error code.

```sh
beez explain E004
beez explain R001 --lang id
```

## beez dev

Coming with the `beez/web` and `beez/ui` frameworks: runs frontend and backend together and reloads on changes.

## Other

| Command | Meaning |
| --- | --- |
| `beez --version` | Show the version |
| `beez --help` | Show help |

## Environment variables

| Variable | Meaning |
| --- | --- |
| `BEEZ_LANG` | Default language for error messages, e.g. `id` |
| `NO_COLOR` | Turn off colors |
| `BEEZ_DEBUG` | Also print the JavaScript stack trace for runtime errors |
