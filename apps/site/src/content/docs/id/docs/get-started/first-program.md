---
title: Program pertamamu
description: Tulis, jalankan, dan perbaiki program Beez pertamamu.
---

## 1. Tulis

Buat file bernama `halo.bz` (file Beez berakhiran `.bz`) dan ketik:

```beez
print("Halo, dunia!")
```

`print` menampilkan sesuatu di layar. Teksnya ditulis di antara tanda kutip ganda `"..."`.

## 2. Jalankan

Di terminal, di folder yang sama:

```sh
beez run halo.bz
```

```text title="Output"
Halo, dunia!
```

:::tip
Di [playground](/play/) kamu cukup klik **Run** (atau tekan Ctrl+Enter).
:::

## 3. Tambahkan variabel

**Variabel** adalah nama untuk sebuah nilai. Beri nilai dengan `=`:

```beez
nama = "Budi"
print("Halo, {nama}!")
```

```text title="Output"
Halo, Budi!
```

`{nama}` di dalam teks diganti dengan nilai `nama`.

## 4. Buat kesalahan dengan sengaja

Salah itu wajar. Beez membantumu memperbaikinya. Ubah kodenya menjadi:

```beez error
nama = "Budi"
print("Halo, {nmaa}!")
```

Jalankan dengan `beez run halo.bz --lang id`. Beez menjawab:

```text
error[E050]: I don't know what 'nmaa' is.
 --> halo.bz:2:15
  |
2 | print("Halo, {nmaa}!")
  |               ^^^^
  = hint: Did you mean 'nama'?
  = learn more: beez explain E050
```

Dalam Bahasa Indonesia, pesannya menjadi:

```text
error[E050]: Saya tidak tahu apa itu 'nmaa'.
 --> halo.bz:2:15
  |
2 | print("Halo, {nmaa}!")
  |               ^^^^
  = petunjuk: Maksudnya 'nama'?
  = selengkapnya: beez explain E050
```

Setiap error memberi tahu:

1. **Apa** yang salah: Beez tidak kenal nama `nmaa`.
2. **Di mana**: file `halo.bz`, baris 2, kolom 15. Tanda `^^^^` menunjuk tempat persisnya.
3. **Cara memperbaiki**: petunjuknya.
4. **Tempat belajar lebih lanjut**: jalankan `beez explain E050`, atau cari di [daftar error](/id/docs/reference/errors/).

Perbaiki salah ketiknya dan jalankan lagi.

## 5. Lihat JavaScript-nya

Beez mengubah kodemu menjadi JavaScript. Untuk melihatnya:

```sh
beez run halo.bz --show-js
```

Playground selalu menampilkan JavaScript di samping kodemu. Kamu belum perlu memahaminya. Perhatikan saja bahwa kamu sudah mulai belajar membacanya.

## Berikutnya

Mulai [tutorial](/docs/tutorial/01-variables/) untuk mempelajari seluruh bahasa langkah demi langkah.
