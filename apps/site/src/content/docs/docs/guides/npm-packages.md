---
title: Using npm packages
description: Import any JavaScript package from npm into a Beez program.
sidebar:
  order: 2
---

[npm](https://www.npmjs.com) is the largest collection of code libraries in the world. Beez programs can use any npm package.

## Importing

Beez uses the same `import` style as JavaScript:

```beez
// Import the main export of a package
import dayjs from "dayjs"

// Import some named parts of a package
import { nanoid } from "nanoid"

print(dayjs().format("YYYY-MM-DD"))
print(nanoid())
```

Rules:

- `import` lines go at the top of the file, not inside a block.
- The package name is written as text: `"dayjs"`.
- Python-style imports (`from x import y`) are not used. Beez tells you the right way if you try.

## On your computer

Install the package first, in your project folder:

```sh
npm install dayjs nanoid
```

Then run your program as usual with `beez run main.bz`. If you forget to install a package, Beez tells you:

```text
runtime error[R016]: The package 'dayjs' is not installed.
  = hint: Install it with: npm install dayjs
  = learn more: beez explain R016
```

## In the playground

In the playground there's nothing to install: packages are loaded from the [esm.sh](https://esm.sh) CDN. Packages that need Node.js features (like reading files or running a server) don't work in the browser.

## Packages that use callbacks

Many JavaScript libraries take a function as an argument. In Beez, pass a function value with `fn(...) { }`:

```beez
import express from "express"

app = express()

app.get("/", fn(req, res) {
  res.send("Hello from Beez!")
})

app.listen(3000)
print("Open http://localhost:3000")
```

:::note
Beez will get its own simple web framework, `beez/web`, in a later version. See the [roadmap](/docs/community/roadmap/).
:::
