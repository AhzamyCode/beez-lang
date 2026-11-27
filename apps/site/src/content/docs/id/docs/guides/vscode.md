---
title: Memakai VS Code
description: Menulis Beez di Visual Studio Code dengan ikon file .bz, warna, dan snippet.
sidebar:
  order: 6
---

[Visual Studio Code](https://code.visualstudio.com) adalah editor kode gratis. Extension Beez membuatnya mengerti file `.bz`.

## Yang ditambahkan extension

- **Ikon file Beez** di samping setiap file `.bz` di Explorer dan di tab editor.
- **Warna** untuk kata kunci, teks, angka, dan komentar, termasuk nilai `{...}` di dalam teks.
- **Komentar**: pilih beberapa baris lalu tekan Ctrl+/ (Cmd+/ di Mac) untuk menjadikannya komentar `//`.
- **Kurung dan tanda kutip tertutup otomatis**, dan kode di dalam `{ }` otomatis menjorok.
- **Snippet**: ketik salah satu kata ini lalu tekan Tab.

| Ketik | Hasilnya |
| --- | --- |
| `fn` | sebuah fungsi |
| `if` | blok `if` |
| `ifelse` | blok `if` dengan `else` |
| `for` | loop untuk sebuah range, seperti `1..10` |
| `forin` | loop untuk setiap item list |
| `while` | loop `while` |
| `print` | `print("...")` |
| `import` | baris `import` |

## Memasang

:::note
Extension ini belum ada di VS Code Marketplace. Untuk sementara, pasang dari file `.vsix`.
:::

1. Ambil file `beez-0.1.0.vsix`. Untuk membuatnya sendiri dari repository Beez: `npm run vscode:package`.
2. Di VS Code, buka tampilan **Extensions** (Ctrl+Shift+X).
3. Klik menu **⋯** di bagian atas → **Install from VSIX…** lalu pilih filenya.

Atau dari terminal:

```sh
code --install-extension beez-0.1.0.vsix
```

## Menjalankan kode

Buka terminal di VS Code (Ctrl+`) lalu jalankan:

```sh
beez run main.bz
```

Untuk ini kamu butuh perintah Beez: `npm install -g beez-lang`. Lihat [instalasi](/id/docs/get-started/installation/).

## Ikon file dan tema ikon

VS Code menampilkan ikon Beez kalau **tema ikon file** yang kamu pakai tidak punya ikon sendiri untuk file `.bz`. Tema bawaan (Seti) memakai ikon Beez. Tema populer seperti Material Icon Theme dan vscode-icons menggambar ikonnya sendiri dan belum mengenal Beez, jadi mereka menampilkan ikon file biasa.

## Berikutnya

Pesan error dengan petunjuk yang langsung tampil di editor saat kamu mengetik.
