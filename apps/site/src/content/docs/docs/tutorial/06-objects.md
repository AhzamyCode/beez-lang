---
title: 6. Objects
description: Group named values together in an object.
sidebar:
  order: 6
---

An **object** groups values that belong together, each with a name (a **key**):

```beez
user = { name: "Budi", age: 17, city: "Bandung" }

print(user.name)
print(user.age)
print(user)
```

```text title="Output"
Budi
17
{ name: "Budi", age: 17, city: "Bandung" }
```

Use a dot to read a value: `user.name`.

## Changing and adding values

```beez
user = { name: "Budi", age: 17 }

user.age = 18
user.hobby = "football"

print(user)
```

```text title="Output"
{ name: "Budi", age: 18, hobby: "football" }
```

## Keys in a variable

When the key is stored in a variable, use square brackets:

```beez
stock = { apple: 12, mango: 4 }
fruit = "mango"

print(stock[fruit])
print(stock["banana"])
```

```text title="Output"
4
none
```

A key that doesn't exist gives `none`.

## Lists of objects

Objects and lists work well together. This is how most real data looks:

```beez
students = [
  { name: "Ani", score: 88 },
  { name: "Budi", score: 72 },
  { name: "Citra", score: 95 },
]

for s in students {
  if s.score >= 80 {
    print("{s.name} passed with {s.score}")
  }
}
```

```text title="Output"
Ani passed with 88
Citra passed with 95
```

## Objects inside objects

```beez
order = {
  id: 1024,
  customer: { name: "Dewi", phone: "0812-0000" },
  items: ["pencil", "eraser"],
}

print(order.customer.name)
print(len(order.items))
```

```text title="Output"
Dewi
2
```

## Reading from none

If a variable is `none`, it has no keys. Beez tells you clearly:

```beez
user = none
print(user.name)
```

```text
runtime error[R008]: Can't read '.name' because the value is none.
 --> main.bz:2:1
  |
2 | print(user.name)
  | ^^^^^^^^^^^^^^^^
  = hint: Check that the variable has a value before using '.'
  = learn more: beez explain R008
```

## Try it

1. Make an object `book` with a `title`, an `author` and a `year`. Print `"<title> by <author> (<year>)"`.
2. Make a list of 3 products (each with a `name` and a `price`) and print the total price.

Next: [functions](/docs/tutorial/07-functions/).
