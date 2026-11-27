---
title: Sintaks
description: Seluruh sintaks Beez v0.1 dalam satu halaman.
sidebar:
  label: Sintaks
---

Halaman ini memuat semua yang ada di bahasa Beez v0.1. Untuk belajar langkah demi langkah, ikuti [tutorial](/id/docs/tutorial/01-variables/).

## Perintah dan baris

- Satu perintah per baris. Baris baru mengakhiri perintah.
- Tidak ada `;` di akhir baris.
- Sebuah perintah boleh lanjut ke baris berikutnya kalau:
  - barisnya diakhiri operator (`+`, `and`, `=`, `,`, …),
  - berada di dalam `( )` atau `[ ]`,
  - baris berikutnya diawali `.` (method chaining).

```beez
total = 1 +
  2 +
  3

names = ["Ani", "Budi"]
  .map(fn(n) { return n.toUpperCase() })

print(total, names)
```

```text title="Output"
6 ["ANI", "BUDI"]
```

## Komentar

```beez
// Komentar berlaku sampai akhir baris.
x = 1 // juga boleh setelah kode
```

## Variabel

```beez
name = "Budi"   // pemberian nilai pertama membuat variabel
name = "Ani"    // pemberian nilai berikutnya mengubahnya
count = 0
count += 1      // count = count + 1
count -= 1      // count = count - 1
```

Hanya ada `=`, `+=`, dan `-=`. Tidak ada `let`, `const`, `var`, `++`, `--`, `*=`, atau `/=`.

## Nilai

```beez
n = 42
pi = 3.14
big = 1_000_000          // _ di antara digit diabaikan
text = "Halo"
greeting = "Hai {text}!" // interpolasi
yes = true
no = false
nothing = none
list = [1, 2, 3]
user = { name: "Budi", age: 17 }
double = fn(x) { return x * 2 }
```

String hanya memakai **tanda kutip ganda** dan harus selesai di baris yang sama. Escape: `\n`, `\t`, `\"`, `\\`, `\{`, `\}`.

## Kondisi

```beez
x = 5
if x > 10 {
  print("besar")
} else if x > 0 {
  print("positif")
} else {
  print("nol atau negatif")
}
```

- Tidak ada kurung di sekitar kondisi.
- `{` harus di baris yang sama dengan `if`.
- `else` boleh di baris yang sama dengan `}` atau di baris berikutnya.

## Loop

```beez
for i in 1..5 { print(i) }            // 1, 2, 3, 4, 5 (termasuk 5)
for i in 5..1 { print(i) }            // menghitung mundur
for item in [10, 20] { print(item) }  // setiap item list
for ch in "hey" { print(ch) }         // setiap karakter string

n = 0
while n < 3 {
  n += 1
  if n == 2 { continue }
  if n > 5 { break }
}
```

## Fungsi

```beez
fn add(a, b) {
  return a + b
}

fn hello() {
  print("halo")    // mengembalikan none
}

square = fn(x) { return x * x }   // fungsi sebagai nilai

print(add(1, 2), square(4))
```

## List, objek, properti

```beez
list = [1, 2, 3]
list[0] = 10
last = list[-1]

user = { name: "Budi", "favorite color": "blue" }
user.age = 17
key = "name"
print(user[key], user.age, list, last)
```

## Import

```beez nocheck
import express from "express"          // default import
import { Pool } from "pg"              // named import
import React, { useState } from "react" // keduanya
import { square } from "./math.bz"     // file Beez lain
```

## Kata kunci

Kata-kata ini punya arti khusus dan tidak bisa dipakai sebagai nama:

`fn` `return` `if` `else` `for` `in` `while` `break` `continue` `and` `or` `not` `true` `false` `none` `import` `from`

## Tidak ada di Beez

Hal-hal ini berasal dari bahasa lain. Beez memberi error ramah dengan petunjuk kalau kamu memakainya:

| Ditulis | Pakai | Error |
| --- | --- | --- |
| `;` | baris baru | [E003](/id/docs/reference/errors/e003/) |
| `&&`, `\|\|`, `!` | `and`, `or`, `not` | [E004](/id/docs/reference/errors/e004/), [E005](/id/docs/reference/errors/e005/), [E006](/id/docs/reference/errors/e006/) |
| `===`, `!==` | `==`, `!=` | [E007](/id/docs/reference/errors/e007/), [E008](/id/docs/reference/errors/e008/) |
| `'teks'` | `"teks"` | [E009](/id/docs/reference/errors/e009/) |
| `# komentar` | `// komentar` | [E013](/id/docs/reference/errors/e013/) |
| `x++`, `x--` | `x += 1`, `x -= 1` | [E014](/id/docs/reference/errors/e014/) |
| `if x > 5:` | `if x > 5 {` | [E021](/id/docs/reference/errors/e021/) |
| `let`, `const`, `var` | tidak perlu | [E025](/id/docs/reference/errors/e025/) |
| `function`, `def` | `fn` | [E026](/id/docs/reference/errors/e026/) |
| `elif` | `else if` | [E027](/id/docs/reference/errors/e027/) |
| `for (i = 0; …)` | `for i in 0..9` | [E037](/id/docs/reference/errors/e037/) |
| `null`, `undefined`, `None` | `none` | [E051](/id/docs/reference/errors/e051/) |
| `True`, `False` | `true`, `false` | [E052](/id/docs/reference/errors/e052/) |
| `this`, `self` | sebuah parameter | [E053](/id/docs/reference/errors/e053/) |
