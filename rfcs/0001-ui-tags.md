# RFC 0001: Parsing rules for UI tags

- Status: accepted (design); implementation in phase 4 with `beez/ui`

## Summary

`beez/ui` and `beez/native` will let people write tags like `<div>` inside Beez code. Tags use `<` and `>`, which are also comparison operators. This RFC fixes the parsing rules now, in phase 1, so the core syntax never has to change when tags arrive.

## Design

```
page fn Products() {
  items = state([])

  <div>
    <h1>Products</h1>
    for p in items {
      <p>{p.name} - {p.price}</p>
    }
  </div>
}
```

Rules:

1. A tag can only start **at the beginning of a statement** (or after `return`). In that position `<` can never be a comparison, because a comparison always needs a value on its left.
2. A tag starts with `<` followed directly by a name, with no space: `<div`, `<Button`.
3. Inside a tag body, `for` and `if` work as in normal Beez code. `{...}` inserts a value, the same as in strings.
4. In expression position (`x = <div>`), tags are not allowed in v1. This keeps `a < b` unambiguous everywhere.

## Phase 1 behavior

The v0.1 parser already reserves rule 1: a statement that starts with `<name` gives error **E036** "UI tags like <div> are not available yet". So no v0.1 program can use this syntax for anything else.

## Alternatives

- JSX-style tags anywhere in expressions: harder to parse and gives confusing errors for `a <b`.
- A function call syntax (`div(h1("Products"))`): no ambiguity, but harder for beginners to read than HTML they already know.
