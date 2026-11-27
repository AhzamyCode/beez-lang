---
title: 7. Functions
description: Give a piece of code a name and reuse it.
sidebar:
  order: 7
---

A **function** is a piece of code with a name. You write it once and use it as often as you like. Make one with `fn`:

```beez
fn sayHello() {
  print("Hello!")
  print("Welcome to Beez.")
}

sayHello()
sayHello()
```

```text title="Output"
Hello!
Welcome to Beez.
Hello!
Welcome to Beez.
```

Writing `sayHello()` **calls** the function: it runs the code inside.

## Parameters

A function can take input. The names between the brackets are **parameters**:

```beez
fn greet(name) {
  print("Hello, {name}!")
}

greet("Ani")
greet("Budi")
```

```text title="Output"
Hello, Ani!
Hello, Budi!
```

Separate several parameters with commas:

```beez
fn introduce(name, age) {
  print("{name} is {age} years old.")
}

introduce("Citra", 16)
```

```text title="Output"
Citra is 16 years old.
```

If you call a function with the wrong number of values, Beez tells you before the program runs:

```beez
fn introduce(name, age) {
  print("{name} is {age} years old.")
}

introduce("Citra")
```

```text
error[E056]: 'introduce' needs 2 arguments, but got 1.
 --> main.bz:5:1
  |
5 | introduce("Citra")
  | ^^^^^^^^^
  = hint: It is defined as: fn introduce(name, age)
  = learn more: beez explain E056
```

## Returning a value

`return` sends a value back to where the function was called:

```beez
fn area(width, height) {
  return width * height
}

room = area(4, 5)
print("The room is {room} square meters.")
print(area(2, 3) + area(1, 1))
```

```text title="Output"
The room is 20 square meters.
7
```

`return` also stops the function right away:

```beez
fn grade(score) {
  if score >= 90 {
    return "A"
  }
  if score >= 75 {
    return "B"
  }
  return "C"
}

print(grade(95))
print(grade(80))
print(grade(40))
```

```text title="Output"
A
B
C
```

A function without `return` gives back `none`.

## Variables inside functions

A variable that gets a value **inside** a function only exists inside that function. It's a **local** variable:

```beez
fn makeTotal() {
  total = 100
  return total
}

print(makeTotal())
```

```text title="Output"
100
```

Functions can **read** variables from outside, but giving a name a value inside a function always makes a new local variable. To change a value from outside, return the new value instead:

```beez
count = 0

fn addOne(n) {
  return n + 1
}

count = addOne(count)
count = addOne(count)
print(count)
```

```text title="Output"
2
```

## Functions as values

A function can also be written without a name, as a value. This is handy for list methods like `map` and `filter`:

```beez
numbers = [1, 2, 3, 4, 5]

doubled = numbers.map(fn(n) { return n * 2 })
even = numbers.filter(fn(n) { return n % 2 == 0 })

print(doubled)
print(even)
```

```text title="Output"
[2, 4, 6, 8, 10]
[2, 4]
```

## A function that calls itself

A function can call itself. This is called **recursion**:

```beez
fn countdown(n) {
  if n == 0 {
    print("Liftoff!")
    return
  }
  print(n)
  countdown(n - 1)
}

countdown(3)
```

```text title="Output"
3
2
1
Liftoff!
```

Always make sure there is a case where the function stops (here: `n == 0`).

## Try it

1. Write `fn isEven(n)` that returns `true` or `false`.
2. Write `fn biggest(list)` that returns the biggest number in a list.
3. Write `fn celsiusToFahrenheit(c)`. The formula is `c * 9 / 5 + 32`.

Next: [your first project](/docs/tutorial/08-project/).
