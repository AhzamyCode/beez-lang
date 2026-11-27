---
title: Memakai paket npm
description: Mengimpor paket JavaScript apa pun dari npm ke program Beez.
sidebar:
  order: 2
---

[npm](https://www.npmjs.com) adalah kumpulan library kode terbesar di dunia. Program Beez bisa memakai paket npm apa pun.

## Mengimpor

Beez memakai gaya `import` yang sama dengan JavaScript:

```beez
// Impor bagian utama sebuah paket
import dayjs from "dayjs"

// Impor beberapa bagian bernama dari sebuah paket
import { nanoid } from "nanoid"

print(dayjs().format("YYYY-MM-DD"))
print(nanoid())
```

Aturannya:

- Baris `import` ada di bagian atas file, tidak di dalam blok.
- Nama paket ditulis sebagai teks: `"dayjs"`.
- Gaya Python (`from x import y`) tidak dipakai. Beez memberi tahu cara yang benar kalau kamu mencobanya.

## Di komputermu

Pasang paketnya dulu, di folder proyekmu:

```sh
npm install dayjs nanoid
```

Lalu jalankan programmu seperti biasa dengan `beez run main.bz`. Kalau kamu lupa memasang paket, Beez memberi tahu:

```text
error saat berjalan[R016]: Paket 'dayjs' belum terpasang.
  = petunjuk: Pasang dengan: npm install dayjs
  = selengkapnya: beez explain R016
```

## Di playground

Di playground tidak ada yang perlu dipasang: paket dimuat dari CDN [esm.sh](https://esm.sh). Paket yang butuh fitur Node.js (seperti membaca file atau menjalankan server) tidak bisa jalan di browser.

## Paket yang memakai callback

Banyak library JavaScript menerima fungsi sebagai argumen. Di Beez, kirim fungsi sebagai nilai dengan `fn(...) { }`:

```beez
import express from "express"

app = express()

app.get("/", fn(req, res) {
  res.send("Halo dari Beez!")
})

app.listen(3000)
print("Buka http://localhost:3000")
```

:::note
Beez akan punya framework web sendiri yang sederhana, `beez/web`, di versi berikutnya. Lihat [roadmap](/id/docs/community/roadmap/).
:::
