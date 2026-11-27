---
title: Scope and other rules
description: Where variables live, what counts as true, and other rules of the language.
sidebar:
  label: Scope and rules
---

## Where variables live (scope)

1. A variable made at the top level of a file can be **read** everywhere in that file, including inside functions.
2. Giving a name a value **inside a function** makes a **local** variable that only exists in that function, even if a variable with the same name exists outside.
3. `if` and `while` blocks don't create their own variables: a variable made inside an `if` can be used after it, inside the same function.
4. The variable of a `for` loop only exists inside that loop.
5. A function made with `fn` can be used before the line where it is written.

```beez
greeting = "Hello"

fn greet(name) {
  message = "{greeting}, {name}!"   // reads the top-level variable
  return message
}

print(greet("Ani"))

if true {
  inside = "made inside an if"
}
print(inside)
```

```text title="Output"
Hello, Ani!
made inside an if
```

Because of rule 2, this is an error. The function gives `total` a value, so `total` is local, and it has no value yet when it is read:

```beez
total = 0
fn addOne() {
  total = total + 1
}
```

```text
error[E055]: 'total' is used before it gets a value in this function.
 --> main.bz:3:11
  |
3 |   total = total + 1
  |           ^^^^^
  = hint: Because this function gives 'total' a value, 'total' is a new local variable here. Use a different name, or pass the outer value in as a parameter.
  = learn more: beez explain E055
```

:::note
These are the same scope rules as Python. They keep functions from changing variables outside by accident.
:::

## What counts as true

`false`, `none`, `0` and `""` count as **false** in `if`, `while`, `and`, `or` and `not`. Everything else counts as **true**, including empty lists `[]` and empty objects `{}`. To check if a list is empty, use `len(list) == 0`.

## No hidden type conversion

Beez never changes the type of a value behind your back:

- `"5" + 1` is an error, not `"51"`. Use `"{x}"` or `str(x)` to make text, `num(x)` to make a number.
- `5 == "5"` is `false`.
- `<` and `>` only compare two numbers or two strings.

## Names that are special in JavaScript

You can use names like `class`, `new`, `default` or `delete` as variable names. Beez renames them in the JavaScript output (`class` becomes `class$`), so they don't clash with JavaScript keywords.

## Beez semantics are its own

Beez defines its behavior itself, instead of copying JavaScript quirks (like `this` or automatic type conversion). This keeps the door open for other targets than JavaScript in the future, without changing how programs behave.
