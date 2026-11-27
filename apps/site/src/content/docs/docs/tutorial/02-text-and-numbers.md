---
title: 2. Text and numbers
description: Work with numbers, text, true/false and none.
sidebar:
  order: 2
---

Every value in Beez has a **type**. The most common ones:

| Type | Examples | What it is |
| --- | --- | --- |
| `number` | `17`, `3.14`, `1_500_000` | Whole numbers and decimals |
| `string` | `"hello"`, `""` | Text |
| `bool` | `true`, `false` | Yes or no |
| `none` | `none` | "No value" |

You can ask Beez for the type of a value with `type(...)`:

```beez
print(type(17))
print(type("hi"))
print(type(true))
print(type(none))
```

```text title="Output"
number
string
bool
none
```

## Numbers

```beez
print(7 + 2)
print(7 - 2)
print(7 * 2)
print(7 / 2)
print(7 % 2)
```

```text title="Output"
9
5
14
3.5
1
```

`%` gives the remainder of a division: 7 divided by 2 is 3, remainder **1**.

Big numbers are easier to read with `_` between the digits. Beez ignores the underscores:

```beez
salary = 4_500_000
print(salary)
```

```text title="Output"
4500000
```

## Text (strings)

Text goes between double quotes. To put a value **inside** text, use `{...}`:

```beez
name = "Ani"
age = 16
print("{name} is {age} years old.")
print("Next year {name} will be {age + 1}.")
```

```text title="Output"
Ani is 16 years old.
Next year Ani will be 17.
```

You can also join two strings with `+`:

```beez
first = "Beez"
print(first + " is fun")
```

```text title="Output"
Beez is fun
```

:::caution[Beez does not mix types by accident]
`"Age: " + 17` is an **error** in Beez, not `"Age: 17"`. JavaScript would silently glue them together, and that hides bugs. In Beez you write `"Age: {age}"` instead.
:::

Special characters inside text:

| Write | To get |
| --- | --- |
| `\n` | a new line |
| `\t` | a tab |
| `\"` | a double quote |
| `\{` and `\}` | a real `{` or `}` |
| `\\` | a backslash |

## Converting between types

- `str(value)` turns any value into text.
- `num(text)` turns text into a number.

```beez
input = "42"
answer = num(input) + 8
print(answer)
print(str(answer) + "!")
```

```text title="Output"
50
50!
```

## true, false and none

`true` and `false` are answers to yes/no questions. You'll use them a lot in the next chapter.

`none` means "there is no value here (yet)":

```beez
winner = none
print(winner)
```

```text title="Output"
none
```

## Try it

1. Make variables `price` and `qty`, and print `"Total: {price * qty}"`.
2. What does `print(10 % 3)` show? Guess first, then run it.

Next: [making decisions](/docs/tutorial/03-decisions/).
