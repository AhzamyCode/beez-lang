---
title: Built-in functions
description: The functions that are always available in Beez.
---

These functions are always available. You don't need to import them.

## print(values...)

Shows values on the screen, separated by spaces.

```beez
print("Hello")
print("a", 1, true, none)
print()
print([1, 2])
```

```text title="Output"
Hello
a 1 true none

[1, 2]
```

## len(value)

The length of a string or list, or the number of keys in an object.

```beez
print(len("Beez"))
print(len([1, 2, 3]))
print(len({ a: 1, b: 2 }))
```

```text title="Output"
4
3
2
```

Other types give error [R015](/docs/reference/errors/r015/).

## str(value)

Turns any value into a string, the same way `print` shows it.

```beez
print(str(42) + "!")
print(str([1, none]))
```

```text title="Output"
42!
[1, none]
```

## num(value)

Turns a string into a number. Spaces around it and `_` between digits are allowed.

```beez
print(num("42") + 1)
print(num(" 3.5 "))
print(num("1_000"))
```

```text title="Output"
43
3.5
1000
```

Text that isn't a number gives error [R014](/docs/reference/errors/r014/).

## type(value)

The type of a value as a string: `"number"`, `"string"`, `"bool"`, `"none"`, `"list"`, `"object"` or `"function"`.

```beez
print(type(1), type("1"), type([1]))
```

```text title="Output"
number string list
```

## JavaScript built-ins

Because Beez runs on JavaScript, these are available too: `Math`, `JSON`, `Date`, `console`, `setTimeout`, `setInterval`, `fetch`, `parseInt`, `parseFloat`, `Number`, `String`, `Array`, `Object`, `Promise`, `Map`, `Set`, `URL`, and in the browser `document`, `window` and `localStorage`.

```beez
print(Math.floor(7.9), Math.max(1, 5, 3))
```

```text title="Output"
7 5
```
