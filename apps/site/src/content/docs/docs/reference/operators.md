---
title: Operators
description: All operators in Beez, what types they accept, and their order.
---

## Arithmetic

| Operator | Meaning | Works on |
| --- | --- | --- |
| `a + b` | add / join | two numbers, two strings, or two lists |
| `a - b` | subtract | two numbers |
| `a * b` | multiply | two numbers |
| `a / b` | divide | two numbers; dividing by 0 is an error ([R003](/docs/reference/errors/r003/)) |
| `a % b` | remainder | two numbers |
| `-a` | negative | a number |

Beez never converts types silently. Using these with the wrong types is an error ([R001](/docs/reference/errors/r001/), [R002](/docs/reference/errors/r002/)):

```beez
print([1, 2] + [3])
print("Bee" + "z")
print(7 % 3)
```

```text title="Output"
[1, 2, 3]
Beez
1
```

## Comparison

| Operator | Meaning | Works on |
| --- | --- | --- |
| `a == b` | equal | any two values |
| `a != b` | not equal | any two values |
| `a < b`, `a <= b`, `a > b`, `a >= b` | order | two numbers, or two strings (alphabetical) |

- `==` never converts types: `5 == "5"` is `false`.
- Lists and objects are equal only when they are **the same** list or object. Two different lists with the same items are not `==`.
- Comparisons can't be chained: write `0 < x and x < 10`, not `0 < x < 10` ([E038](/docs/reference/errors/e038/)).

## Logic

| Operator | Result |
| --- | --- |
| `a and b` | `b` if `a` counts as true, otherwise `a` |
| `a or b` | `a` if `a` counts as true, otherwise `b` |
| `not a` | `true` if `a` counts as false, otherwise `false` |

`false`, `none`, `0` and `""` count as false. Everything else counts as true. `and` and `or` stop early: in `a or b`, `b` is not evaluated when `a` is true.

```beez
nickname = ""
print(nickname or "no nickname")
```

```text title="Output"
no nickname
```

## Other

| Operator | Meaning |
| --- | --- |
| `a..b` | range from `a` to `b`, both included. Both must be whole numbers |
| `x.name` | property |
| `x[i]` | list item or object key |
| `f(a, b)` | function call |
| `=`, `+=`, `-=` | assignment |

## Order (precedence)

From first to last. Use `( )` to change the order.

1. `x.name`, `x[i]`, `f()`
2. `-x`
3. `*`, `/`, `%`
4. `+`, `-`
5. `..`
6. `==`, `!=`, `<`, `<=`, `>`, `>=`
7. `not`
8. `and`
9. `or`

```beez
print(2 + 3 * 4)
print((2 + 3) * 4)
print(not 1 > 2 and true)
```

```text title="Output"
14
20
true
```
