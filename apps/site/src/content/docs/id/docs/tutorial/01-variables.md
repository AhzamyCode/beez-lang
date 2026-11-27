---
title: 1. Variabel
description: Menyimpan nilai dengan nama.
sidebar:
  order: 1
---

**Variabel** adalah nama untuk sebuah nilai. Bayangkan seperti kotak yang diberi label.

```beez
name = "Budi"
age = 17

print(name)
print(age)
```

```text title="Output"
Budi
17
```

Tanda `=` artinya "masukkan nilai ini ke kotak". **Bukan** "sama dengan" seperti di matematika.

## Mengubah variabel

Kamu bisa memasukkan nilai baru ke kotak kapan saja:

```beez
score = 10
print(score)

score = 25
print(score)

score = score + 5
print(score)
```

```text title="Output"
10
25
30
```

`score = score + 5` artinya: ambil nilai score sekarang, tambah 5, lalu simpan hasilnya kembali di `score`.

Ada cara yang lebih singkat:

```beez
score = 10
score += 5
score -= 2
print(score)
```

```text title="Output"
13
```

## Aturan nama

- Nama memakai huruf, angka, dan `_`, contoh `total`, `player2`, `first_name`, atau `firstName`.
- Nama tidak boleh diawali angka.
- Huruf besar dan kecil dibedakan: `name` dan `Name` adalah dua variabel berbeda.
- Beberapa kata dipakai oleh Beez, seperti `if` dan `for`. Lihat [daftar kata kunci](/id/docs/reference/syntax/#kata-kunci).
- Nama boleh memakai bahasa apa saja, misalnya `nama`, `umur`, atau `harga`.

:::tip[Pernah belajar JavaScript?]
Beez tidak punya `let`, `const`, atau `var`. Menulis `nama = nilai` adalah satu-satunya cara membuat variabel. Kalau kamu menulis `let x = 5`, Beez memberi tahu bahwa `let` tidak diperlukan.
:::

## Komentar

Teks setelah `//` adalah komentar. Beez mengabaikannya. Pakai komentar untuk meninggalkan catatan bagi orang yang membaca kodemu:

```beez
// Ini komentar
price = 15_000 // harga dalam rupiah
print(price)
```

```text title="Output"
15000
```

## Coba sendiri

1. Buat variabel `city` berisi nama kotamu, lalu tampilkan.
2. Buat variabel `year` berisi tahun sekarang. Lalu buat `nextYear` dengan nilai `year + 1`, dan tampilkan.

Berikutnya: [teks dan angka](/id/docs/tutorial/02-text-and-numbers/).
