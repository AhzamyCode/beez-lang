---
title: Dari Beez ke JavaScript
description: Bagaimana kode Beez dipetakan ke JavaScript, supaya kamu bisa naik kelas saat siap.
sidebar:
  order: 1
---

Beez adalah jembatan. Setiap program Beez menjadi program JavaScript, dan kamu selalu bisa melihatnya: di panel JavaScript playground, atau dengan `beez run file.bz --show-js`.

Halaman ini menunjukkan perbedaan terpenting, supaya langkah ke JavaScript terasa kecil.

## Berdampingan

| Beez | JavaScript |
| --- | --- |
| `age = 17` | `let age = 17;` |
| `age = 18` (lagi) | `age = 18;` |
| `none` | `null` |
| `a == b`, `a != b` | `a === b`, `a !== b` |
| `a and b`, `a or b`, `not a` | `a && b`, `a \|\| b`, `!a` |
| `if x > 5 { }` | `if (x > 5) { }` |
| `for i in 1..5 { }` | `for (let i = 1; i <= 5; i++) { }` |
| `for x in list { }` | `for (let x of list) { }` |
| `fn add(a, b) { return a + b }` | `function add(a, b) { return a + b; }` |
| `fn(x) { return x * 2 }` | `function (x) { return x * 2; }` |
| `"Hi {name}"` | `` `Hi ${name}` `` |
| `// komentar` | `// komentar` |

Contohnya, program Beez ini:

```beez
fruits = ["apple", "mango"]

for fruit in fruits {
  if fruit != "mango" {
    print("I like {fruit}")
  }
}
```

menjadi JavaScript ini:

```js
let fruits = ["apple", "mango"];
for (let fruit of fruits) {
  if (fruit !== "mango") {
    $beez.print(`I like ${$beez.str(fruit)}`);
  }
}
```

## Apa itu `$beez`?

Beberapa hal sengaja dibuat berbeda di Beez. Untuk hal-hal itu, JavaScript-nya memanggil fungsi bantu kecil dari **runtime** Beez, misalnya:

- `$beez.print(...)`: menampilkan nilai dengan mudah dibaca (`none`, bukan `null`; list sebagai `["a", "b"]`).
- `$beez.add(a, b)`: menjumlahkan, tetapi memberi error yang jelas kalau kamu menjumlahkan teks dengan angka, bukan menempelkannya diam-diam seperti JavaScript.
- `$beez.index(list, i)`: membaca item list, dengan error yang jelas kalau posisinya tidak ada, dan mendukung `-1`.

Kalau Beez sudah tahu tipenya (misalnya `2 + 3`), ia menulis JavaScript biasa tanpa fungsi bantu. Di playground, centang **runtime** untuk melihat semua fungsi bantu.

## Kebiasaan JavaScript yang dihindari Beez

| JavaScript | Yang terjadi | Beez |
| --- | --- | --- |
| `"5" + 1` | `"51"` | error R001 dengan petunjuk |
| `"5" == 5` | `true` | `"5" == 5` hasilnya `false` |
| `null` dan `undefined` | dua jenis "kosong" | hanya `none` |
| `let`, `const`, `var` | tiga cara membuat variabel | hanya `nama = nilai` |
| `list[10]` pada list pendek | `undefined` | error R004 yang menyebut panjang list |
| `this` | tergantung cara fungsi dipanggil | Beez tidak punya `this` |

## Memakai hal-hal JavaScript dari Beez

Beez bisa memakai JavaScript secara langsung:

- Method list dan string: `list.push(x)`, `teks.toUpperCase()`, `list.map(fn(x) { return x * 2 })`.
- Objek bawaan JavaScript: `Math.round(2.7)`, `JSON.stringify(data)`, `Date.now()`.
- [Paket npm](/id/docs/guides/npm-packages/) dengan `import`.

```beez
print(Math.max(3, 9, 4))
print("beez".toUpperCase())
print(JSON.stringify({ ok: true }))
```

```text title="Output"
9
BEEZ
{"ok":true}
```
