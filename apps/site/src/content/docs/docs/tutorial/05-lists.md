---
title: 5. Lists
description: Keep many values together in a list.
sidebar:
  order: 5
---

A **list** holds many values in order. Write it with square brackets:

```beez
fruits = ["apple", "mango", "orange"]
scores = [80, 95, 72]
empty = []

print(fruits)
print(len(fruits))
```

```text title="Output"
["apple", "mango", "orange"]
3
```

`len(list)` tells you how many items a list has.

## Getting an item

Each item has a **position**. Positions start at **0**:

```beez
fruits = ["apple", "mango", "orange"]

print(fruits[0])
print(fruits[1])
print(fruits[-1])
```

```text title="Output"
apple
mango
orange
```

`-1` means the last item, `-2` the one before it, and so on.

If you ask for a position that doesn't exist, Beez tells you how many items the list has:

```beez
fruits = ["apple", "mango", "orange"]
print(fruits[3])
```

```text
runtime error[R004]: Position 3 is outside the list (it has 3 items).
 --> main.bz:2:1
  |
2 | print(fruits[3])
  | ^^^^^^^^^^^^^^^^
  = hint: Positions start at 0, so the last item is at 2.
  = learn more: beez explain R004
```

## Changing a list

```beez
todo = ["wake up", "eat"]

todo[1] = "eat breakfast"
todo.push("go to school")

print(todo)
```

```text title="Output"
["wake up", "eat breakfast", "go to school"]
```

`list.push(item)` adds an item at the end.

## Useful list methods

Lists in Beez are JavaScript arrays, so JavaScript's list methods work too. A few useful ones:

| Method | What it does |
| --- | --- |
| `list.push(x)` | Add `x` at the end |
| `list.pop()` | Remove and return the last item |
| `list.includes(x)` | `true` if `x` is in the list |
| `list.indexOf(x)` | The position of `x`, or `-1` |
| `list.join(", ")` | Join all items into one string |
| `list.reverse()` | Reverse the list |

```beez
names = ["Ani", "Budi", "Citra"]

print(names.includes("Budi"))
print(names.join(" & "))
```

```text title="Output"
true
Ani & Budi & Citra
```

## Looping over a list

```beez
prices = [12_000, 5_500, 8_000]
total = 0

for price in prices {
  total += price
}

print("Total: {total}")
```

```text title="Output"
Total: 25500
```

## Long lists

A long list can be spread over several lines. A comma after the last item is allowed:

```beez
planets = [
  "Mercury",
  "Venus",
  "Earth",
]
print(len(planets))
```

```text title="Output"
3
```

## Try it

1. Make a list of 5 numbers and print the biggest one. Hint: start with `biggest = list[0]` and loop.
2. Make an empty list `even`, then fill it with the even numbers from 1 to 20.

Next: [objects](/docs/tutorial/06-objects/).
