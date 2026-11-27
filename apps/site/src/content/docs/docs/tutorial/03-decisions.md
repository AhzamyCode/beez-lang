---
title: 3. Making decisions
description: Use if, else if and else to choose what happens.
sidebar:
  order: 3
---

Programs often need to choose: *if* something is true, do this, *else* do that.

```beez
age = 15

if age >= 17 {
  print("You can vote.")
} else {
  print("Not yet!")
}
```

```text title="Output"
Not yet!
```

The code between `{` and `}` is a **block**. The block after `if` only runs when the condition is true.

## Comparing values

| Write | Means |
| --- | --- |
| `a == b` | a is equal to b |
| `a != b` | a is not equal to b |
| `a < b` | a is less than b |
| `a <= b` | a is less than or equal to b |
| `a > b` | a is greater than b |
| `a >= b` | a is greater than or equal to b |

:::caution[`=` is not `==`]
`=` gives a variable a value. `==` asks a question: are these two equal? If you write `if age = 17`, Beez reminds you to use `==`.
:::

## More choices: else if

```beez
score = 75

if score >= 90 {
  print("A")
} else if score >= 80 {
  print("B")
} else if score >= 70 {
  print("C")
} else {
  print("Keep practicing!")
}
```

```text title="Output"
C
```

Beez checks the conditions from top to bottom and runs the **first** block whose condition is true.

## Combining conditions: and, or, not

```beez
age = 20
hasTicket = true

if age >= 18 and hasTicket {
  print("Welcome to the concert!")
}

day = "sunday"
if day == "saturday" or day == "sunday" {
  print("Weekend!")
}

raining = false
if not raining {
  print("Let's go outside.")
}
```

```text title="Output"
Welcome to the concert!
Weekend!
Let's go outside.
```

| Word | True when |
| --- | --- |
| `a and b` | both are true |
| `a or b` | at least one is true |
| `not a` | a is false |

Beez uses words instead of the symbols `&&`, `||` and `!`. If you type those symbols, Beez tells you which word to use.

## What counts as true?

A condition doesn't have to be `true` or `false`. These values count as **false**: `false`, `none`, `0` and `""` (empty text). Everything else counts as true.

```beez
nickname = ""
if nickname {
  print("Hi {nickname}")
} else {
  print("You don't have a nickname yet.")
}
```

```text title="Output"
You don't have a nickname yet.
```

## Try it

1. Make a variable `temperature`. Print "Hot" if it is above 30, "Nice" if it is between 20 and 30, and "Cold" otherwise.
2. Print "Even" or "Odd" for a number. Hint: use `%`.

Next: [loops](/docs/tutorial/04-loops/).
