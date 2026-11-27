---
title: Syntax
description: The complete syntax of Beez v0.1 on one page.
sidebar:
  label: Syntax
---

This page lists everything in the Beez v0.1 language. To learn it step by step, follow the [tutorial](/docs/tutorial/01-variables/).

## Statements and lines

- One statement per line. A new line ends a statement.
- No `;` at the end of lines.
- A statement can continue on the next line when:
  - the line ends with an operator (`+`, `and`, `=`, `,`, …),
  - it's inside `( )` or `[ ]`,
  - the next line starts with `.` (method chaining).

```beez
total = 1 +
  2 +
  3

names = ["Ani", "Budi"]
  .map(fn(n) { return n.toUpperCase() })

print(total, names)
```

```text title="Output"
6 ["ANI", "BUDI"]
```

## Comments

```beez
// A comment runs to the end of the line.
x = 1 // also after code
```

## Variables

```beez
name = "Budi"   // first assignment creates the variable
name = "Ani"    // later assignments change it
count = 0
count += 1      // count = count + 1
count -= 1      // count = count - 1
```

Only `=`, `+=` and `-=` exist. There is no `let`, `const`, `var`, `++`, `--`, `*=` or `/=`.

## Values

```beez
n = 42
pi = 3.14
big = 1_000_000          // _ between digits is ignored
text = "Hello"
greeting = "Hi {text}!"  // interpolation
yes = true
no = false
nothing = none
list = [1, 2, 3]
user = { name: "Budi", age: 17 }
double = fn(x) { return x * 2 }
```

Strings use **double quotes** only and must end on the same line. Escapes: `\n`, `\t`, `\"`, `\\`, `\{`, `\}`.

## Conditions

```beez
x = 5
if x > 10 {
  print("big")
} else if x > 0 {
  print("positive")
} else {
  print("zero or negative")
}
```

- No brackets around the condition.
- The `{` must be on the same line as `if`.
- `else` can be on the same line as `}` or on the next line.

## Loops

```beez
for i in 1..5 { print(i) }            // 1, 2, 3, 4, 5 (inclusive)
for i in 5..1 { print(i) }            // counts down
for item in [10, 20] { print(item) }  // each item of a list
for ch in "hey" { print(ch) }         // each character of a string

n = 0
while n < 3 {
  n += 1
  if n == 2 { continue }
  if n > 5 { break }
}
```

## Functions

```beez
fn add(a, b) {
  return a + b
}

fn hello() {
  print("hello")    // returns none
}

square = fn(x) { return x * x }   // a function as a value

print(add(1, 2), square(4))
```

## Lists, objects, properties

```beez
list = [1, 2, 3]
list[0] = 10
last = list[-1]

user = { name: "Budi", "favorite color": "blue" }
user.age = 17
key = "name"
print(user[key], user.age, list, last)
```

## Imports

```beez nocheck
import express from "express"          // default import
import { Pool } from "pg"              // named imports
import React, { useState } from "react" // both
import { square } from "./math.bz"     // another Beez file
```

## Keywords

These words have a special meaning and can't be used as names:

`fn` `return` `if` `else` `for` `in` `while` `break` `continue` `and` `or` `not` `true` `false` `none` `import` `from`

## Not in Beez

These come from other languages. Beez gives a friendly error with a hint when you use them:

| Written | Use instead | Error |
| --- | --- | --- |
| `;` | a new line | [E003](/docs/reference/errors/e003/) |
| `&&`, `\|\|`, `!` | `and`, `or`, `not` | [E004](/docs/reference/errors/e004/), [E005](/docs/reference/errors/e005/), [E006](/docs/reference/errors/e006/) |
| `===`, `!==` | `==`, `!=` | [E007](/docs/reference/errors/e007/), [E008](/docs/reference/errors/e008/) |
| `'text'` | `"text"` | [E009](/docs/reference/errors/e009/) |
| `# comment` | `// comment` | [E013](/docs/reference/errors/e013/) |
| `x++`, `x--` | `x += 1`, `x -= 1` | [E014](/docs/reference/errors/e014/) |
| `if x > 5:` | `if x > 5 {` | [E021](/docs/reference/errors/e021/) |
| `let`, `const`, `var` | nothing | [E025](/docs/reference/errors/e025/) |
| `function`, `def` | `fn` | [E026](/docs/reference/errors/e026/) |
| `elif` | `else if` | [E027](/docs/reference/errors/e027/) |
| `for (i = 0; …)` | `for i in 0..9` | [E037](/docs/reference/errors/e037/) |
| `null`, `undefined`, `None` | `none` | [E051](/docs/reference/errors/e051/) |
| `True`, `False` | `true`, `false` | [E052](/docs/reference/errors/e052/) |
| `this`, `self` | a parameter | [E053](/docs/reference/errors/e053/) |
