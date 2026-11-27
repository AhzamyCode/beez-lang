---
title: Apa itu Beez?
description: Beez adalah bahasa pemrograman untuk orang yang baru pertama kali belajar coding.
sidebar:
  label: Pengenalan
---

Beez adalah bahasa pemrograman untuk orang yang **baru pertama kali belajar coding**.

Beez berada di antara bahasa blok seperti Scratch dan bahasa industri seperti JavaScript dan Python: langkah berikutnya setelah blok, sebelum bahasa besar. **Belajar coding dengan Beez, lalu naik kelas ke JavaScript dengan mudah.**

```beez
buah = ["apel", "mangga", "jeruk"]

for b in buah {
  print("Aku suka {b}")
}
```

```text title="Output"
Aku suka apel
Aku suka mangga
Aku suka jeruk
```

:::note
Kata kunci Beez (`for`, `if`, `print`, …) memakai bahasa Inggris, sama seperti hampir semua bahasa pemrograman. Nama variabel dan teks boleh memakai bahasa apa saja.
:::

## Kenapa Beez?

Banyak pemula menyerah di minggu-minggu pertama. Biasanya bukan karena pemrograman terlalu sulit, tetapi karena simbol yang membingungkan dan pesan error yang tidak memberi tahu harus berbuat apa. Beez menghapus hambatan itu:

- **Kata, bukan simbol.** `and`, `or`, `not`, bukan `&&`, `||`, `!`. Tidak ada `;` di akhir baris.
- **Satu cara untuk satu hal.** Membuat variabel selalu `nama = nilai`. Mengecek kesamaan selalu `==`. "Kosong" selalu `none`.
- **Error yang mengajar.** Setiap error menunjuk lokasi persisnya dan memberi tahu cara memperbaikinya, juga dalam Bahasa Indonesia.
- **Blok yang jelas.** Blok kode memakai `{ }`, jadi tidak ada error indentasi yang tidak terlihat.
- **Jembatan, bukan jalan buntu.** Beez diubah menjadi JavaScript, dan JavaScript itu selalu bisa kamu lihat.

## Bisa membuat apa dengan Beez?

Karena Beez menjadi JavaScript, Beez jalan di browser dan di server (dengan Node.js atau Bun), dan bisa memakai paket dari npm.

Versi 0.1 berisi inti bahasa: variabel, angka dan teks, kondisi, loop, fungsi, list, dan objek. Framework untuk membuat website (`beez/web`, `beez/ui`) dan aplikasi HP (`beez/native`) ada di [roadmap](/docs/community/roadmap/).

## Kapan sebaiknya tidak memakai Beez

Beez adalah jalan **belajar**, bukan tujuan akhir. Pilih bahasa lain untuk:

- **Data science dan AI.** Python jauh lebih unggul.
- **Mencari kerja secepatnya.** Lowongan meminta JavaScript atau Python.
- **Proyek besar tim profesional.** TypeScript lebih matang.

Kabar baiknya: semua yang kamu pelajari di Beez terbawa ke bahasa-bahasa itu.

## Langkah berikutnya

- [Pasang Beez](/id/docs/get-started/installation/), atau langsung pakai [playground](/id/docs/get-started/playground/).
- Tulis [program pertamamu](/id/docs/get-started/first-program/).
