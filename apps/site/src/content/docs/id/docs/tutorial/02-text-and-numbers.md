---
title: 2. Teks dan angka
description: Bekerja dengan angka, teks, true/false, dan none.
sidebar:
  order: 2
---

Setiap nilai di Beez punya **tipe**. Yang paling sering dipakai:

| Tipe | Contoh | Artinya |
| --- | --- | --- |
| `number` | `17`, `3.14`, `1_500_000` | Bilangan bulat dan desimal |
| `string` | `"halo"`, `""` | Teks |
| `bool` | `true`, `false` | Ya atau tidak |
| `none` | `none` | "Tidak ada nilai" |

Kamu bisa menanyakan tipe sebuah nilai dengan `type(...)`:

```beez
print(type(17))
print(type("hi"))
print(type(true))
print(type(none))
```

```text title="Output"
number
string
bool
none
```

## Angka

```beez
print(7 + 2)
print(7 - 2)
print(7 * 2)
print(7 / 2)
print(7 % 2)
```

```text title="Output"
9
5
14
3.5
1
```

`%` memberi sisa pembagian: 7 dibagi 2 hasilnya 3, sisa **1**.

Angka besar lebih mudah dibaca dengan `_` di antara digit. Beez mengabaikan garis bawahnya:

```beez
salary = 4_500_000
print(salary)
```

```text title="Output"
4500000
```

## Teks (string)

Teks ditulis di antara tanda kutip ganda. Untuk memasukkan nilai **ke dalam** teks, pakai `{...}`:

```beez
name = "Ani"
age = 16
print("{name} is {age} years old.")
print("Next year {name} will be {age + 1}.")
```

```text title="Output"
Ani is 16 years old.
Next year Ani will be 17.
```

Kamu juga bisa menggabungkan dua string dengan `+`:

```beez
first = "Beez"
print(first + " is fun")
```

```text title="Output"
Beez is fun
```

:::caution[Beez tidak mencampur tipe secara diam-diam]
`"Umur: " + 17` adalah **error** di Beez, bukan `"Umur: 17"`. JavaScript akan menempelkannya diam-diam, dan itu menyembunyikan bug. Di Beez kamu menulis `"Umur: {umur}"`.
:::

Karakter khusus di dalam teks:

| Tulis | Untuk mendapat |
| --- | --- |
| `\n` | baris baru |
| `\t` | tab |
| `\"` | tanda kutip ganda |
| `\{` dan `\}` | `{` atau `}` biasa |
| `\\` | garis miring terbalik |

## Mengubah tipe

- `str(nilai)` mengubah nilai apa pun menjadi teks.
- `num(teks)` mengubah teks menjadi angka.

```beez
input = "42"
answer = num(input) + 8
print(answer)
print(str(answer) + "!")
```

```text title="Output"
50
50!
```

## true, false, dan none

`true` dan `false` adalah jawaban untuk pertanyaan ya/tidak. Kamu akan sering memakainya di bab berikutnya.

`none` artinya "belum ada nilai di sini":

```beez
winner = none
print(winner)
```

```text title="Output"
none
```

## Coba sendiri

1. Buat variabel `price` dan `qty`, lalu tampilkan `"Total: {price * qty}"`.
2. Apa hasil `print(10 % 3)`? Tebak dulu, lalu jalankan.

Berikutnya: [membuat keputusan](/id/docs/tutorial/03-decisions/).
