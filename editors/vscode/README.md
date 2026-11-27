# Beez for VS Code

Support for [Beez](https://github.com/AhzamyCode/beez-lang), a friendly programming language for beginners that compiles to JavaScript.

## Features

- **`.bz` file icon** in the Explorer and editor tabs (light and dark themes)
- **Syntax highlighting**, including `{...}` values inside strings
- **Comments** with Ctrl+/ (`//`)
- **Brackets and quotes** close automatically, and code inside `{ }` is indented
- **Snippets**: type `fn`, `if`, `ifelse`, `for`, `forin`, `while`, `print` or `import` and press Tab

```
fn greet(name) {
  print("Hello, {name}!")
}

for i in 1..3 {
  greet("Beez")
}
```

## Running Beez code

Install the Beez command line tool, then run your file from the terminal:

```sh
npm install -g beez-lang
beez run main.bz
```

## About the file icon

VS Code shows the Beez icon when your file icon theme has no icon of its own for `.bz` files. The default theme (Seti) uses it. Themes like Material Icon Theme or vscode-icons replace it with their own icons.

## Coming next

Error messages with hints right in the editor, using the Beez compiler.

## License

MIT
