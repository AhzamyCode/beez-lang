---
title: Projects with several files
description: Split a program into several .bz files and build a project.
sidebar:
  order: 3
---

When a program grows, split it into several files.

## Start a project

```sh
beez new my-app
cd my-app
beez run main.bz
```

This creates:

```
my-app/
├── main.bz         your program
├── package.json    project settings (npm packages, scripts)
└── .gitignore
```

## Import from another file

Every function made with `fn` at the top level of a file can be imported by other files.

`math.bz`:

```beez
fn square(n) {
  return n * n
}

fn average(list) {
  total = 0
  for x in list {
    total += x
  }
  return total / len(list)
}
```

`main.bz`:

```beez nocheck
import { square, average } from "./math.bz"

print(square(7))
print(average([70, 80, 90]))
```

```sh
beez run main.bz
```

```text title="Output"
49
80
```

Paths to your own files start with `./` (same folder) or `../` (one folder up), and end with `.bz`.

## Build to JavaScript

`beez build` turns all `.bz` files in your project into JavaScript in the `dist` folder:

```sh
beez build
node dist/main.js
```

Each `.js` file comes with a `.js.map` source map, which points back to your Beez code.
