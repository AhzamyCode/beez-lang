---
title: Using VS Code
description: Write Beez in Visual Studio Code with the .bz file icon, colors and snippets.
sidebar:
  order: 6
---

[Visual Studio Code](https://code.visualstudio.com) is a free code editor. The Beez extension makes it understand `.bz` files.

## What the extension adds

- **The Beez file icon** next to every `.bz` file in the Explorer and in editor tabs.
- **Colors** for keywords, text, numbers and comments, including `{...}` values inside text.
- **Comments**: select lines and press Ctrl+/ (Cmd+/ on a Mac) to turn them into `//` comments.
- **Brackets and quotes close automatically**, and code inside `{ }` is indented for you.
- **Snippets**: type one of these words and press Tab.

| Type | You get |
| --- | --- |
| `fn` | a function |
| `if` | an `if` block |
| `ifelse` | an `if` block with `else` |
| `for` | a loop over a range, like `1..10` |
| `forin` | a loop over every item of a list |
| `while` | a `while` loop |
| `print` | `print("...")` |
| `import` | an `import` line |

## Install

:::note
The extension is not on the VS Code Marketplace yet. Until it is, install it from a `.vsix` file.
:::

1. Get the file `beez-0.1.0.vsix`. To build it yourself from the Beez repository: `npm run vscode:package`.
2. In VS Code, open the **Extensions** view (Ctrl+Shift+X).
3. Click the **⋯** menu at the top of the view → **Install from VSIX…** and choose the file.

Or from a terminal:

```sh
code --install-extension beez-0.1.0.vsix
```

## Run your code

Open the terminal in VS Code (Ctrl+`) and run:

```sh
beez run main.bz
```

You need the Beez command line tool for this: `npm install -g beez-lang`. See [installation](/docs/get-started/installation/).

## The file icon and icon themes

VS Code shows the Beez icon when your **file icon theme** doesn't have its own icon for `.bz` files. The default theme (Seti) uses the Beez icon. Popular themes like Material Icon Theme and vscode-icons draw their own icons and don't know Beez yet, so they show a generic file icon.

## Coming next

Error messages with hints shown right in the editor, while you type.
