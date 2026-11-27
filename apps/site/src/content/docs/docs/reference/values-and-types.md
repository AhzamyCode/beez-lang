---
title: Values and types
description: The types of values in Beez, and how they are printed and compared.
---

| Type | `type(x)` | Examples | JavaScript |
| --- | --- | --- | --- |
| Number | `"number"` | `42`, `-3`, `2.5`, `1_000` | `number` |
| String | `"string"` | `"hello"`, `"Hi {name}"`, `""` | `string` |
| Boolean | `"bool"` | `true`, `false` | `boolean` |
| None | `"none"` | `none` | `null` (and `undefined` from JS code) |
| List | `"list"` | `[1, 2, 3]`, `[]` | `Array` |
| Object | `"object"` | `{ name: "Budi" }`, `{}` | `Object` |
| Function | `"function"` | `fn(x) { return x }` | `function` |

## Numbers

All numbers are 64-bit floating point numbers, like in JavaScript and Python's `float`. Whole numbers are exact up to 9,007,199,254,740,991. Decimal math can have tiny rounding errors, like in almost every language:

```beez
print(0.1 + 0.2)
print(Math.round(2.567 * 100) / 100)
```

```text title="Output"
0.30000000000000004
2.57
```

## Strings

- Written with double quotes, on one line.
- `{expression}` inside a string inserts the value of the expression.
- Characters can be read by position: `"Beez"[0]` is `"B"`.
- JavaScript string methods work: `.toUpperCase()`, `.toLowerCase()`, `.trim()`, `.includes(x)`, `.split(",")`, `.replace(a, b)`, `.length`.

## Lists

- Positions start at 0. Negative positions count from the end: `-1` is the last item.
- Reading or writing a position that doesn't exist is an error ([R004](/docs/reference/errors/r004/)). Add items with `.push(x)`.
- JavaScript array methods work: `.push`, `.pop`, `.map`, `.filter`, `.includes`, `.indexOf`, `.join`, `.slice`, `.sort`, `.reverse`.

## Objects

- Keys are names (`{ name: "Budi" }`) or strings (`{ "first name": "Budi" }`).
- Read with `obj.key` or `obj["key"]`. A key that doesn't exist gives `none`.
- Add or change with `obj.key = value`.

## How values are printed

`print` and `str` show values in Beez style:

```beez
print(none, true, 3.5, "text")
print([1, "two", none])
print({ name: "Budi", tags: ["a", "b"] })
print(fn(x) { return x })
```

```text title="Output"
none true 3.5 text
[1, "two", none]
{ name: "Budi", tags: ["a", "b"] }
<fn anonymous>
```

Inside lists and objects, strings are shown with quotes, so you can tell `"1"` and `1` apart.
