---
title: From Beez to JavaScript
description: How Beez code maps to JavaScript, so you can move up when you're ready.
sidebar:
  order: 1
---

Beez is a bridge. Every Beez program becomes a JavaScript program, and you can always look at it: in the playground's JavaScript panel, or with `beez run file.bz --show-js`.

This page shows the most important differences, so the step to JavaScript is small.

## Side by side

| Beez | JavaScript |
| --- | --- |
| `age = 17` | `let age = 17;` |
| `age = 18` (again) | `age = 18;` |
| `none` | `null` |
| `a == b`, `a != b` | `a === b`, `a !== b` |
| `a and b`, `a or b`, `not a` | `a && b`, `a \|\| b`, `!a` |
| `if x > 5 { }` | `if (x > 5) { }` |
| `for i in 1..5 { }` | `for (let i = 1; i <= 5; i++) { }` |
| `for x in list { }` | `for (let x of list) { }` |
| `fn add(a, b) { return a + b }` | `function add(a, b) { return a + b; }` |
| `fn(x) { return x * 2 }` | `function (x) { return x * 2; }` |
| `"Hi {name}"` | `` `Hi ${name}` `` |
| `// comment` | `// comment` |

For example, this Beez program:

```beez
fruits = ["apple", "mango"]

for fruit in fruits {
  if fruit != "mango" {
    print("I like {fruit}")
  }
}
```

becomes this JavaScript:

```js
let fruits = ["apple", "mango"];
for (let fruit of fruits) {
  if (fruit !== "mango") {
    $beez.print(`I like ${$beez.str(fruit)}`);
  }
}
```

## What is `$beez`?

Some things work differently in Beez on purpose. For those, the JavaScript calls a small helper from the Beez **runtime**, for example:

- `$beez.print(...)`: prints values in a readable way (`none` instead of `null`, lists as `["a", "b"]`).
- `$beez.add(a, b)`: adds, but gives a clear error when you add text to a number, instead of silently gluing them together like JavaScript does.
- `$beez.index(list, i)`: reads a list item, with a clear error when the position doesn't exist, and support for `-1`.

When Beez knows the types already (for example `2 + 3`), it writes plain JavaScript without a helper. In the playground, tick **runtime** to see all helpers.

## JavaScript habits Beez avoids

| JavaScript | What happens | Beez |
| --- | --- | --- |
| `"5" + 1` | `"51"` | error R001 with a hint |
| `"5" == 5` | `true` | `"5" == 5` is `false` |
| `null` and `undefined` | two kinds of nothing | only `none` |
| `let`, `const`, `var` | three ways to make a variable | only `name = value` |
| `list[10]` on a short list | `undefined` | error R004 that says how long the list is |
| `this` | depends on how a function is called | Beez has no `this` |

## Using JavaScript things from Beez

Beez can use JavaScript directly:

- List and string methods: `list.push(x)`, `text.toUpperCase()`, `list.map(fn(x) { return x * 2 })`.
- Built-in JavaScript objects: `Math.round(2.7)`, `JSON.stringify(data)`, `Date.now()`.
- [npm packages](/docs/guides/npm-packages/) with `import`.

```beez
print(Math.max(3, 9, 4))
print("beez".toUpperCase())
print(JSON.stringify({ ok: true }))
```

```text title="Output"
9
BEEZ
{"ok":true}
```
