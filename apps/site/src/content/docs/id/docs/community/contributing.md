---
title: Cara kontribusi
description: Cara ikut membangun Beez, bahkan kalau kamu belum pernah berkontribusi ke open source.
sidebar:
  order: 1
---

Beez adalah open source (lisensi MIT) dan dibangun secara terbuka. Semua jenis bantuan diterima, dan banyak yang tidak butuh pengetahuan tentang compiler.

## Cara membantu

| Kamu bisa… | Keahlian yang dibutuhkan |
| --- | --- |
| Mencoba Beez bersama pemula dan memberi tahu di mana mereka kesulitan | Tidak ada |
| Memperbaiki pesan error supaya lebih jelas | Menulis dengan baik |
| Menerjemahkan pesan error ke bahasamu | Bahasamu |
| Menerjemahkan dokumentasi ini | Bahasamu |
| Menulis contoh atau latihan tutorial | Beez dasar |
| Memperbaiki bug di compiler atau playground | TypeScript |
| Mengusulkan perubahan bahasa | Sebuah [RFC](/id/docs/community/rfcs/) |

## Aturan emas

Setiap keputusan diuji dengan satu pertanyaan:

> **Apakah pemula bisa menebak artinya tanpa membaca dokumentasi?**

## Mengambil kodenya

```sh
git clone https://github.com/AhzamyCode/beez-lang.git
cd beez-lang
npm install
npm test             # build dan jalankan semua tes
npm run playground   # playground di http://localhost:5173
npm run site:dev     # situs dokumentasi ini
```

Repository-nya berupa satu monorepo:

```
packages/compiler/   @beez-lang/compiler: lexer, parser, checker, code generator, error
packages/cli/        perintah beez (paket npm: beez-lang)
apps/playground/     playground online
apps/site/           situs ini
editors/vscode/      grammar syntax highlighting (extension VS Code menyusul)
examples/            contoh program
rfcs/                usulan perubahan bahasa
```

## Menulis pesan error yang baik

Pesan error ada di `packages/compiler/src/i18n/en.ts` (Inggris) dan `id.ts` (Indonesia). Pesan yang baik:

- menyebut **apa** yang salah dalam satu kalimat pendek, tanpa istilah seperti "token", "identifier", atau "AST";
- punya **petunjuk** yang menyebut persis apa yang harus ditulis;
- boleh punya teks **explain** dengan contoh yang salah dan yang benar. Teks ini ditampilkan oleh `beez explain` dan di [halaman error](/id/docs/reference/errors/).

Halaman error di situs ini dibuat dari file-file itu, jadi pesan yang kamu perbaiki langsung berubah di mana-mana.

Pesan error dites dengan snapshot. Setelah mengubah pesan, jalankan `UPDATE=1 npm test` dan baca file `.err` yang berubah seperti seorang pemula membacanya.

## Menambah bahasa

1. Salin `packages/compiler/src/i18n/id.ts` ke file baru, misalnya `es.ts`.
2. Terjemahkan teksnya. Biarkan placeholder `{...}` dan kode apa adanya.
3. Daftarkan di `packages/compiler/src/i18n/index.ts`.
4. Jalankan `npm test`: sebuah tes mengecek bahwa setiap pesan sudah diterjemahkan.

## Contoh kode di dokumentasi dites

Setiap blok kode `beez` di situs ini dikompilasi oleh test suite. Kalau sebuah blok kode diikuti blok **Output** (atau pesan error), programnya dijalankan dan hasilnya harus sama persis. Jadi dokumentasi tidak bisa menyimpang dari bahasa yang sebenarnya.
