---
title: "8. Project: shopping cart"
description: Put everything together in a small program.
sidebar:
  order: 8
---

Time to combine everything: variables, lists, objects, loops, conditions and functions. We'll build a small shopping cart, step by step.

## Step 1: the products

Every product is an object with a name and a price. The cart is a list.

```beez
cart = []

fn addItem(name, price, qty) {
  cart.push({ name: name, price: price, qty: qty })
}

addItem("Pencil", 2_000, 3)
addItem("Notebook", 12_500, 2)
addItem("Eraser", 1_500, 1)

print(len(cart))
```

```text title="Output"
3
```

## Step 2: print a receipt

Loop over the cart and add up the total:

```beez
cart = [
  { name: "Pencil", price: 2_000, qty: 3 },
  { name: "Notebook", price: 12_500, qty: 2 },
  { name: "Eraser", price: 1_500, qty: 1 },
]

total = 0
for item in cart {
  subtotal = item.price * item.qty
  print("{item.qty} x {item.name} = {subtotal}")
  total += subtotal
}

print("Total: {total}")
```

```text title="Output"
3 x Pencil = 6000
2 x Notebook = 25000
1 x Eraser = 1500
Total: 32500
```

## Step 3: discounts and free shipping

Move the calculation into functions, and add some rules:

- Orders of 30,000 or more get free shipping. Otherwise shipping costs 5,000.
- A discount code `HEMAT10` gives 10% off.

```beez
cart = [
  { name: "Pencil", price: 2_000, qty: 3 },
  { name: "Notebook", price: 12_500, qty: 2 },
  { name: "Eraser", price: 1_500, qty: 1 },
]

fn cartTotal(items) {
  total = 0
  for item in items {
    total += item.price * item.qty
  }
  return total
}

fn shipping(total) {
  if total >= 30_000 {
    return 0
  }
  return 5_000
}

fn discount(total, code) {
  if code == "HEMAT10" {
    return total / 10
  }
  return 0
}

subtotal = cartTotal(cart)
off = discount(subtotal, "HEMAT10")
ship = shipping(subtotal)
toPay = subtotal - off + ship

print("Subtotal: {subtotal}")
print("Discount: -{off}")
if ship == 0 {
  print("Shipping: free!")
} else {
  print("Shipping: {ship}")
}
print("To pay:   {toPay}")
```

```text title="Output"
Subtotal: 32500
Discount: -3250
Shipping: free!
To pay:   29250
```

## Ideas to continue

- Add a function `removeItem(name)`.
- Give a bigger discount for orders above 100,000.
- Print the most expensive item in the cart.

You've now learned the whole core of Beez. Next, read the [guides](/docs/guides/beez-and-javascript/) or browse the [reference](/docs/reference/syntax/).
