---
title: 3. Membuat keputusan
description: Memakai if, else if, dan else untuk memilih apa yang terjadi.
sidebar:
  order: 3
---

Program sering harus memilih: *jika* sesuatu benar, lakukan ini, *jika tidak*, lakukan itu.

```beez
age = 15

if age >= 17 {
  print("You can vote.")
} else {
  print("Not yet!")
}
```

```text title="Output"
Not yet!
```

Kode di antara `{` dan `}` disebut **blok**. Blok setelah `if` hanya dijalankan kalau kondisinya benar.

## Membandingkan nilai

| Tulis | Artinya |
| --- | --- |
| `a == b` | a sama dengan b |
| `a != b` | a tidak sama dengan b |
| `a < b` | a lebih kecil dari b |
| `a <= b` | a lebih kecil atau sama dengan b |
| `a > b` | a lebih besar dari b |
| `a >= b` | a lebih besar atau sama dengan b |

:::caution[`=` bukan `==`]
`=` memberi nilai ke variabel. `==` bertanya: apakah dua nilai ini sama? Kalau kamu menulis `if age = 17`, Beez mengingatkan untuk memakai `==`.
:::

## Pilihan lebih banyak: else if

```beez
score = 75

if score >= 90 {
  print("A")
} else if score >= 80 {
  print("B")
} else if score >= 70 {
  print("C")
} else {
  print("Keep practicing!")
}
```

```text title="Output"
C
```

Beez mengecek kondisi dari atas ke bawah, lalu menjalankan blok **pertama** yang kondisinya benar.

## Menggabungkan kondisi: and, or, not

```beez
age = 20
hasTicket = true

if age >= 18 and hasTicket {
  print("Welcome to the concert!")
}

day = "sunday"
if day == "saturday" or day == "sunday" {
  print("Weekend!")
}

raining = false
if not raining {
  print("Let's go outside.")
}
```

```text title="Output"
Welcome to the concert!
Weekend!
Let's go outside.
```

| Kata | Benar kalau |
| --- | --- |
| `a and b` | keduanya benar |
| `a or b` | minimal satu benar |
| `not a` | a salah |

Beez memakai kata, bukan simbol `&&`, `||`, dan `!`. Kalau kamu mengetik simbol itu, Beez memberi tahu kata yang harus dipakai.

## Apa yang dihitung benar?

Kondisi tidak harus `true` atau `false`. Nilai-nilai ini dihitung **salah**: `false`, `none`, `0`, dan `""` (teks kosong). Semua yang lain dihitung benar.

```beez
nickname = ""
if nickname {
  print("Hi {nickname}")
} else {
  print("You don't have a nickname yet.")
}
```

```text title="Output"
You don't have a nickname yet.
```

## Coba sendiri

1. Buat variabel `temperature`. Tampilkan "Panas" kalau di atas 30, "Sejuk" kalau di antara 20 dan 30, dan "Dingin" kalau lainnya.
2. Tampilkan "Genap" atau "Ganjil" untuk sebuah angka. Petunjuk: pakai `%`.

Berikutnya: [loop](/id/docs/tutorial/04-loops/).
