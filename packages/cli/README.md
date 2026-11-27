# 🐝 Beez

**Beez is a programming language for beginners.** It reads like Python, runs everywhere JavaScript runs, and explains every error in plain words.

```sh
npm install -g beez-lang
```

This installs the `beez` command. You need [Node.js](https://nodejs.org) 20 or newer.

## Your first program

Create `hello.bz`:

```
name = "World"
print("Hello, {name}!")

for i in 1..3 {
  print("Beez is fun x{i}")
}
```

Run it:

```sh
beez run hello.bz
```

## Errors that teach

```
error[E004]: Beez doesn't use '&&'.
 --> hello.bz:3:10
  |
3 | if a > 0 && b > 0 {
  |          ^^
  = hint: Use the word 'and' instead.
  = learn more: beez explain E004
```

Error messages are available in English and Bahasa Indonesia (`--lang id` or `BEEZ_LANG=id`).

## Commands

| Command | What it does |
| --- | --- |
| `beez run file.bz` | Compile and run a file |
| `beez run file.bz --show-js` | Also show the JavaScript it becomes |
| `beez build [file\|folder]` | Compile `.bz` files to JavaScript in `dist/` |
| `beez new my-app` | Create a new project |
| `beez explain E004` | Explain an error code |

## Learn more

- The tutorial, guides and reference are in the Beez docs site.
- Try Beez without installing anything in the online playground.
- The compiler is also available as a library: [`@beez-lang/compiler`](https://www.npmjs.com/package/@beez-lang/compiler).

MIT licensed.
