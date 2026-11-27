---
title: Reading error messages
description: How to read a Beez error message and fix the problem yourself.
sidebar:
  order: 4
---

Errors are not a sign that you're bad at programming. Every programmer sees errors every day. Beez error messages are written to help you fix the problem yourself.

## The parts of an error

```beez error
fruits = ["apple", "mango"]
if len(fruits) > 1 && fruits[0] == "apple" {
  print("yes")
}
```

```text
error[E004]: Beez doesn't use '&&'.
 --> main.bz:2:20
  |
2 | if len(fruits) > 1 && fruits[0] == "apple" {
  |                    ^^
  = hint: Use the word 'and' instead.
  = learn more: beez explain E004
```

| Part | Meaning |
| --- | --- |
| `error[E004]` | The kind of error, and its code |
| `Beez doesn't use '&&'.` | What went wrong |
| `--> main.bz:2:20` | Where: file `main.bz`, line 2, column 20 |
| `^^` | Points at the exact characters |
| `hint:` | How to fix it |
| `learn more:` | The command that explains this error in more detail |

## Two kinds of errors

**Errors (codes starting with E)** are found **before** your program runs. Beez reads your whole program first. If something is wrong, nothing runs, so you never get half a program.

**Runtime errors (codes starting with R)** happen **while** your program runs, because of the values it works with. For example, dividing by a number that turns out to be zero:

```beez
fn average(total, count) {
  return total / count
}

print(average(10, 0))
```

```text
runtime error[R003]: Can't divide by zero.
 --> main.bz:2:3
  |
2 |   return total / count
  |   ^^^^^^^^^^^^^^^^^^^^
  = hint: Check that the number on the right side is not 0.
  = learn more: beez explain R003
```

The program printed everything up to the error, then stopped.

## Tips

1. **Read the hint first.** It usually tells you exactly what to type.
2. **Fix the first error first.** Later errors are sometimes caused by the first one.
3. **Look at the line before** when the error is at the start of a line. A missing `)` or `"` on the line above is a common cause.
4. **Look up the code** in the [list of errors](/docs/reference/errors/) or run `beez explain E004`.

## Error messages in your language

Beez can show error messages in other languages. Right now: English and Bahasa Indonesia.

```sh
beez run main.bz --lang id
```

You can also set the `BEEZ_LANG` environment variable, or pick the language in the playground. Want to add your language? See [contributing](/docs/community/contributing/).
