---
title: 6. Objek
description: Mengelompokkan nilai-nilai yang punya nama dalam sebuah objek.
sidebar:
  order: 6
---

**Objek** mengelompokkan nilai-nilai yang saling berhubungan, masing-masing dengan nama (disebut **key**):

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

Pakai titik untuk membaca nilai: `user.name`.

## Mengubah dan menambah nilai

```beez
user = { name: "Budi", age: 17 }

user.age = 18
user.hobby = "football"

print(user)
```

```text title="Output"
{ name: "Budi", age: 18, hobby: "football" }
```

## Key di dalam variabel

Kalau key-nya disimpan di variabel, pakai kurung siku:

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

Key yang tidak ada memberi `none`.

## List berisi objek

Objek dan list cocok dipakai bersama. Beginilah bentuk kebanyakan data sungguhan:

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

## Objek di dalam objek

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

## Membaca dari none

Kalau sebuah variabel bernilai `none`, ia tidak punya key. Beez memberi tahu dengan jelas:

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

## Coba sendiri

1. Buat objek `book` dengan `title`, `author`, dan `year`. Tampilkan `"<judul> oleh <penulis> (<tahun>)"`.
2. Buat list berisi 3 produk (masing-masing dengan `name` dan `price`) dan tampilkan total harganya.

Berikutnya: [fungsi](/id/docs/tutorial/07-functions/).
