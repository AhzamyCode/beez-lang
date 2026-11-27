---
title: Instalasi
description: Pasang Beez di komputermu, atau pakai playground online tanpa instalasi.
---

:::tip[Tidak perlu instalasi]
Kamu bisa mempelajari seluruh Beez di [playground](/play/), langsung di browser. Pasang Beez kalau kamu ingin bekerja dengan file di komputermu sendiri.
:::

## Yang dibutuhkan

Beez jalan di atas runtime JavaScript. Kamu butuh salah satu:

- [Node.js](https://nodejs.org) versi 20 atau lebih baru, atau
- [Bun](https://bun.sh)

Untuk mengecek Node.js sudah terpasang, buka terminal dan ketik:

```sh
node --version
```

Kalau muncul nomor versi seperti `v24.1.0`, kamu siap.

:::note[Menyusul]
Installer mandiri yang tidak butuh Node.js (`.exe` untuk Windows, `brew` untuk macOS, `install.sh` untuk Linux) direncanakan untuk versi berikutnya. Lihat [roadmap](/docs/community/roadmap/).
:::

## Pasang Beez

```sh
npm install -g beez-lang
```

Perintah ini memasang perintah `beez` di komputermu. Cek apakah sudah jalan:

```sh
beez --version
```

:::note[Kenapa "beez-lang"?]
Nama `beez` di npm sudah dipakai proyek lain, jadi paketnya bernama `beez-lang`. Perintah yang kamu ketik tetap `beez`.
:::

## Memperbarui

```sh
npm install -g beez-lang@latest
```

## Pesan error dalam Bahasa Indonesia

Tambahkan `--lang id`:

```sh
beez run program.bz --lang id
```

Atau atur sekali untuk seterusnya dengan environment variable `BEEZ_LANG=id`.

## Pasang dari source code

Kalau kamu ingin ikut mengembangkan Beez, ambil kodenya dari [GitHub](https://github.com/AhzamyCode/beez-lang):

```sh
git clone https://github.com/AhzamyCode/beez-lang.git
cd beez-lang
npm install
npm run build
npx beez run examples/hello.bz
```

Berikutnya: tulis [program pertamamu](/id/docs/get-started/first-program/).
