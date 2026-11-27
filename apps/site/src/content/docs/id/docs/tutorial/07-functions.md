---
title: 7. Fungsi
description: Memberi nama pada sepotong kode dan memakainya berulang kali.
sidebar:
  order: 7
---

**Fungsi** adalah sepotong kode yang diberi nama. Kamu menulisnya sekali dan memakainya sesering yang kamu mau. Buat fungsi dengan `fn`:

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

Menulis `sayHello()` artinya **memanggil** fungsi: menjalankan kode di dalamnya.

## Parameter

Fungsi bisa menerima masukan. Nama-nama di antara kurung disebut **parameter**:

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

Pisahkan beberapa parameter dengan koma:

```beez
fn introduce(name, age) {
  print("{name} is {age} years old.")
}

introduce("Citra", 16)
```

```text title="Output"
Citra is 16 years old.
```

Kalau kamu memanggil fungsi dengan jumlah nilai yang salah, Beez memberi tahu sebelum program berjalan:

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

## Mengembalikan nilai

`return` mengirim nilai kembali ke tempat fungsi dipanggil:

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

`return` juga langsung menghentikan fungsi:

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

Fungsi tanpa `return` mengembalikan `none`.

## Variabel di dalam fungsi

Variabel yang diberi nilai **di dalam** fungsi hanya ada di dalam fungsi itu. Namanya variabel **lokal**:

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

Fungsi bisa **membaca** variabel dari luar, tetapi memberi nilai ke sebuah nama di dalam fungsi selalu membuat variabel lokal baru. Untuk mengubah nilai dari luar, kembalikan nilai baru:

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

## Fungsi sebagai nilai

Fungsi juga bisa ditulis tanpa nama, sebagai nilai. Ini berguna untuk method list seperti `map` dan `filter`:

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

## Fungsi yang memanggil dirinya sendiri

Fungsi bisa memanggil dirinya sendiri. Ini disebut **rekursi**:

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

Selalu pastikan ada kondisi di mana fungsi berhenti (di sini: `n == 0`).

## Coba sendiri

1. Tulis `fn isEven(n)` yang mengembalikan `true` atau `false`.
2. Tulis `fn biggest(list)` yang mengembalikan angka terbesar di sebuah list.
3. Tulis `fn celsiusToFahrenheit(c)`. Rumusnya `c * 9 / 5 + 32`.

Berikutnya: [proyek pertamamu](/id/docs/tutorial/08-project/).
