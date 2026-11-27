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

## Install Beez

```sh
npm install -g beez-lang
```

This installs the `beez` command on your computer. Check that it works:

```sh
beez --version
```

:::note[Why "beez-lang"?]
The name `beez` on npm was already taken by another project, so the package is called `beez-lang`. The command you type is still `beez`.
:::

## Update

```sh
npm install -g beez-lang@latest
```

## Install from the source code

If you want to work on Beez itself, get the code from [GitHub](https://github.com/AhzamyCode/beez-lang):

```sh
git clone https://github.com/AhzamyCode/beez-lang.git
cd beez-lang
npm install
npm run build
npx beez run examples/hello.bz
```

Next: write your [first program](/docs/get-started/first-program/).
