---
title: Scope dan aturan lain
description: Di mana variabel berada, apa yang dihitung benar, dan aturan bahasa lainnya.
sidebar:
  label: Scope dan aturan
---

## Di mana variabel berada (scope)

1. Variabel yang dibuat di bagian paling luar file bisa **dibaca** di mana saja dalam file itu, termasuk di dalam fungsi.
2. Memberi nilai ke sebuah nama **di dalam fungsi** membuat variabel **lokal** yang hanya ada di fungsi itu, meskipun ada variabel dengan nama yang sama di luar.
3. Blok `if` dan `while` tidak membuat variabelnya sendiri: variabel yang dibuat di dalam `if` bisa dipakai setelahnya, di dalam fungsi yang sama.
4. Variabel loop `for` hanya ada di dalam loop itu.
5. Fungsi yang dibuat dengan `fn` bisa dipakai sebelum baris tempat ia ditulis.

```beez
greeting = "Hello"

fn greet(name) {
  message = "{greeting}, {name}!"   // membaca variabel dari luar
  return message
}

print(greet("Ani"))

if true {
  inside = "made inside an if"
}
print(inside)
```

```text title="Output"
Hello, Ani!
made inside an if
```

Karena aturan 2, kode ini error. Fungsinya memberi nilai ke `total`, jadi `total` adalah variabel lokal, dan belum punya nilai saat dibaca:

```beez
total = 0
fn addOne() {
  total = total + 1
}
```

```text
error[E055]: 'total' is used before it gets a value in this function.
 --> main.bz:3:11
  |
3 |   total = total + 1
  |           ^^^^^
  = hint: Because this function gives 'total' a value, 'total' is a new local variable here. Use a different name, or pass the outer value in as a parameter.
  = learn more: beez explain E055
```

:::note
Ini aturan scope yang sama dengan Python. Aturan ini mencegah fungsi mengubah variabel di luar secara tidak sengaja.
:::

## Apa yang dihitung benar

`false`, `none`, `0`, dan `""` dihitung **salah** di `if`, `while`, `and`, `or`, dan `not`. Semua yang lain dihitung **benar**, termasuk list kosong `[]` dan objek kosong `{}`. Untuk mengecek apakah list kosong, pakai `len(list) == 0`.

## Tidak ada perubahan tipe tersembunyi

Beez tidak pernah mengubah tipe nilai diam-diam:

- `"5" + 1` adalah error, bukan `"51"`. Pakai `"{x}"` atau `str(x)` untuk membuat teks, `num(x)` untuk membuat angka.
- `5 == "5"` hasilnya `false`.
- `<` dan `>` hanya membandingkan dua angka atau dua string.

## Nama yang khusus di JavaScript

Kamu boleh memakai nama seperti `class`, `new`, `default`, atau `delete` sebagai nama variabel. Beez mengganti namanya di output JavaScript (`class` menjadi `class$`), supaya tidak bentrok dengan kata kunci JavaScript.

## Perilaku Beez ditentukan Beez sendiri

Beez menentukan perilakunya sendiri, tidak meniru keanehan JavaScript (seperti `this` atau perubahan tipe otomatis). Dengan begitu, di masa depan Beez bisa dikompilasi ke target selain JavaScript tanpa mengubah cara program berperilaku.
