---
title: Installation
description: Install Beez on your computer, or use the online playground without installing anything.
---

:::tip[No installation needed]
You can learn all of Beez in the [playground](/play/), right in your browser. Install Beez when you want to work with files on your own computer.
:::

## What you need

Beez runs on top of a JavaScript runtime. You need one of these:

- [Node.js](https://nodejs.org) version 20 or newer, or
- [Bun](https://bun.sh)

To check that Node.js is installed, open a terminal and type:

```sh
node --version
```

If you see a version number like `v24.1.0`, you're ready.

:::note[Coming later]
A standalone installer that does not need Node.js (`.exe` for Windows, `brew` for macOS, `install.sh` for Linux) is planned for a later version. See the [roadmap](/docs/community/roadmap/).
:::

## Install from the source code

Beez v0.1 is not published on npm yet. For now, download the Beez repository and run these commands inside its folder:

```sh
npm install
npm run build
```

Now you can run Beez programs with `npx beez`:

```sh
npx beez run examples/hello.bz
```

```text title="Output"
Hello, world!
Nice to meet you, Budi!
```

## Check that it works

```sh
npx beez --version
```

Next: write your [first program](/docs/get-started/first-program/).
