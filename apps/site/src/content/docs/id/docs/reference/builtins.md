---
title: Fungsi bawaan
description: Fungsi-fungsi yang selalu tersedia di Beez.
---

Fungsi-fungsi ini selalu tersedia. Kamu tidak perlu mengimpornya.

## print(nilai...)

Menampilkan nilai di layar, dipisahkan spasi.

```beez
print("Hello")
print("a", 1, true, none)
print()
print([1, 2])
```

```text title="Output"
Hello
a 1 true none

[1, 2]
```

## len(nilai)

Panjang string atau list, atau jumlah key di sebuah objek.

```beez
print(len("Beez"))
print(len([1, 2, 3]))
print(len({ a: 1, b: 2 }))
```

```text title="Output"
4
3
2
```

Tipe lain memberi error [R015](/id/docs/reference/errors/r015/).

## str(nilai)

Mengubah nilai apa pun menjadi string, dengan cara yang sama seperti `print` menampilkannya.

```beez
print(str(42) + "!")
print(str([1, none]))
```

```text title="Output"
42!
[1, none]
```

## num(nilai)

Mengubah string menjadi angka. Spasi di sekitarnya dan `_` di antara digit diperbolehkan.

```beez
print(num("42") + 1)
print(num(" 3.5 "))
print(num("1_000"))
```

```text title="Output"
43
3.5
1000
```

Teks yang bukan angka memberi error [R014](/id/docs/reference/errors/r014/).

## type(nilai)

Tipe sebuah nilai sebagai string: `"number"`, `"string"`, `"bool"`, `"none"`, `"list"`, `"object"`, atau `"function"`.

```beez
print(type(1), type("1"), type([1]))
```

```text title="Output"
number string list
```

## Bawaan JavaScript

Karena Beez jalan di atas JavaScript, ini juga tersedia: `Math`, `JSON`, `Date`, `console`, `setTimeout`, `setInterval`, `fetch`, `parseInt`, `parseFloat`, `Number`, `String`, `Array`, `Object`, `Promise`, `Map`, `Set`, `URL`, dan di browser `document`, `window`, serta `localStorage`.

```beez
print(Math.floor(7.9), Math.max(1, 5, 3))
```

```text title="Output"
7 5
```
