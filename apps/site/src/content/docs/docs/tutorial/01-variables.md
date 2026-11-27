---
title: 1. Variables
description: Store values with names.
sidebar:
  order: 1
---

A **variable** is a name for a value. Think of it as a labelled box.

```beez
name = "Budi"
age = 17

print(name)
print(age)
```

```text title="Output"
Budi
17
```

The `=` sign means "put this value in the box". It does **not** mean "is equal to" like in math.

## Changing a variable

You can put a new value in the box at any time:

```beez
score = 10
print(score)

score = 25
print(score)

score = score + 5
print(score)
```

```text title="Output"
10
25
30
```

`score = score + 5` means: take the current score, add 5, and put the result back in `score`.

There is a shorter way to write that:

```beez
score = 10
score += 5
score -= 2
print(score)
```

```text title="Output"
13
```

## Naming rules

- Names use letters, digits and `_`, like `total`, `player2`, `first_name` or `firstName`.
- A name can't start with a digit.
- Upper and lower case are different: `name` and `Name` are two different variables.
- Some words are reserved by Beez, like `if` and `for`. See the [list of keywords](/docs/reference/syntax/#keywords).

:::tip[Coming from JavaScript?]
Beez has no `let`, `const` or `var`. Writing `name = value` is the only way to make a variable. If you type `let x = 5`, Beez tells you that you don't need `let`.
:::

## Comments

Text after `//` is a comment. Beez ignores it. Use comments to leave notes for people who read your code:

```beez
// This is a comment
price = 15_000 // the price in rupiah
print(price)
```

```text title="Output"
15000
```

## Try it

1. Make a variable `city` with the name of your city, and print it.
2. Make a variable `year` with the current year. Then make `nextYear` with the value `year + 1`, and print it.

Next: [text and numbers](/docs/tutorial/02-text-and-numbers/).
