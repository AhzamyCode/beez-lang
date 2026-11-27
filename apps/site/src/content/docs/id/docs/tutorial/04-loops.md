---
title: 4. Loop
description: Mengulang kode dengan for dan while.
sidebar:
  order: 4
---

**Loop** menjalankan blok kode yang sama berkali-kali.

## for dengan range

`1..5` adalah **range**: angka dari 1 sampai 5, termasuk 5.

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

Setiap kali loop berjalan, `i` mendapat angka berikutnya. Range juga bisa menghitung mundur:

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

## for dengan list

Kamu bisa mengulang setiap item di list (lebih lanjut tentang list di [bab berikutnya](/id/docs/tutorial/05-lists/)):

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

Kamu juga bisa mengulang setiap huruf dalam string:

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

Loop `while` terus berjalan **selama** kondisinya benar:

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

:::caution[Loop yang tidak pernah berhenti]
Kalau kondisi loop `while` tidak pernah menjadi salah, loop berjalan selamanya. Pastikan ada sesuatu di dalam loop yang mengubah kondisinya. Playground menghentikan program setelah 5 detik dan menyuruhmu mengecek loop.
:::

## break dan continue

- `break` langsung menghentikan loop.
- `continue` melewati sisa putaran ini dan lanjut ke putaran berikutnya.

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

## Menjumlahkan

Pola yang sangat umum: mulai total dari 0, lalu tambahkan di dalam loop.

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

## Coba sendiri

1. Tampilkan tabel perkalian 7: `7 x 1 = 7` sampai `7 x 10 = 70`.
2. FizzBuzz: untuk angka 1 sampai 15, tampilkan "Fizz" kalau habis dibagi 3, "Buzz" kalau habis dibagi 5, "FizzBuzz" kalau keduanya, dan angkanya sendiri kalau tidak.

Berikutnya: [list](/id/docs/tutorial/05-lists/).
