---
title: 4. Loops
description: Repeat code with for and while.
sidebar:
  order: 4
---

A **loop** runs the same block of code many times.

## for with a range

`1..5` is a **range**: the numbers from 1 up to and including 5.

```beez
for i in 1..5 {
  print("Round {i}")
}
```

```text title="Output"
Round 1
Round 2
Round 3
Round 4
Round 5
```

Each time the loop runs, `i` gets the next number. Ranges can also count down:

```beez
for n in 3..1 {
  print(n)
}
print("Go!")
```

```text title="Output"
3
2
1
Go!
```

## for with a list

You can loop over every item in a list (more about lists in the [next chapter](/docs/tutorial/05-lists/)):

```beez
colors = ["red", "green", "blue"]

for color in colors {
  print("I like {color}")
}
```

```text title="Output"
I like red
I like green
I like blue
```

You can also loop over the letters of a string:

```beez
for letter in "Beez" {
  print(letter)
}
```

```text title="Output"
B
e
e
z
```

## while

A `while` loop keeps going **as long as** its condition is true:

```beez
money = 10_000
days = 0

while money > 0 {
  money -= 3_000
  days += 1
}

print("The money lasted {days} days.")
```

```text title="Output"
The money lasted 4 days.
```

:::caution[Loops that never end]
If the condition of a `while` loop never becomes false, the loop runs forever. Make sure something inside the loop changes the condition. The playground stops a program after 5 seconds and tells you to check your loop.
:::

## break and continue

- `break` stops the loop right away.
- `continue` skips the rest of this round and goes to the next one.

```beez
for i in 1..10 {
  if i % 2 == 0 {
    continue
  }
  if i > 7 {
    break
  }
  print(i)
}
```

```text title="Output"
1
3
5
7
```

## Adding things up

A very common pattern: start a total at 0 and add to it in a loop.

```beez
total = 0
for i in 1..100 {
  total += i
}
print(total)
```

```text title="Output"
5050
```

## Try it

1. Print the multiplication table of 7: `7 x 1 = 7` up to `7 x 10 = 70`.
2. FizzBuzz: for the numbers 1 to 15, print "Fizz" if the number can be divided by 3, "Buzz" if it can be divided by 5, "FizzBuzz" if both, and the number otherwise.

Next: [lists](/docs/tutorial/05-lists/).
