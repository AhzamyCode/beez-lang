---
title: Your first program
description: Write, run and fix your first Beez program.
---

## 1. Write it

Create a file called `hello.bz` (Beez files end with `.bz`) and type:

```beez
print("Hello, world!")
```

`print` shows something on the screen. The text goes between double quotes `"..."`.

## 2. Run it

In the terminal, in the same folder:

```sh
beez run hello.bz
```

```text title="Output"
Hello, world!
```

:::tip
In the [playground](/play/) you just click **Run** (or press Ctrl+Enter).
:::

## 3. Add a variable

A **variable** is a name for a value. Give it a value with `=`:

```beez
name = "Budi"
print("Hello, {name}!")
```

```text title="Output"
Hello, Budi!
```

`{name}` inside the text is replaced by the value of `name`.

## 4. Make a mistake on purpose

Mistakes are normal. Beez helps you fix them. Change your code to:

```beez error
name = "Budi"
print("Hello, {nmae}!")
```

Run it. Beez answers:

```text
error[E050]: I don't know what 'nmae' is.
 --> hello.bz:2:16
  |
2 | print("Hello, {nmae}!")
  |                ^^^^
  = hint: Did you mean 'name'?
  = learn more: beez explain E050
```

Every error tells you:

1. **What** went wrong: Beez doesn't know the name `nmae`.
2. **Where**: file `hello.bz`, line 2, column 16. The `^^^^` points at the exact spot.
3. **How to fix it**: the hint.
4. **Where to learn more**: run `beez explain E050`, or look it up in the [list of errors](/docs/reference/errors/).

Fix the typo and run it again.

## 5. See the JavaScript

Beez turns your code into JavaScript. To see it:

```sh
beez run hello.bz --show-js
```

The playground always shows the JavaScript next to your code. You don't need to understand it yet. Just notice that you are already learning to read it.

## Next

Start the [tutorial](/docs/tutorial/01-variables/) to learn the whole language step by step.
