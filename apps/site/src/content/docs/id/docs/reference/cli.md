---
title: Command line (CLI)
description: Semua perintah dan opsi dari perintah beez.
sidebar:
  label: Command line
---

## beez run

Mengompilasi sebuah file (dan file `.bz` yang diimpornya) lalu menjalankannya.

```sh
beez run main.bz
beez main.bz              # lebih singkat
beez run main.bz --show-js
```

| Opsi | Artinya |
| --- | --- |
| `--show-js` | Tampilkan JavaScript yang dihasilkan sebelum output |
| `--lang <kode>` | Bahasa pesan error: `en` (default) atau `id` |
| `--no-color` | Tanpa warna di pesan error |

File hasil kompilasi disimpan di folder `.beez/` di proyekmu. Folder ini boleh dihapus kapan saja.

## beez build

Mengompilasi file `.bz` menjadi ES module JavaScript dengan source map.

```sh
beez build                # semua file .bz di folder ini -> dist/
beez build main.bz        # satu file dan file yang diimpornya
beez build --out public   # pilih folder output
```

Folder output mendapat `package.json` dengan `"type": "module"` supaya Node.js bisa langsung menjalankan filenya: `node dist/main.js`.

## beez new

Membuat folder proyek baru berisi `main.bz`, `package.json`, dan `.gitignore`.

```sh
beez new my-app
```

## beez explain

Menampilkan penjelasan sebuah kode error.

```sh
beez explain E004
beez explain R001 --lang id
```

## beez dev

Hadir bersama framework `beez/web` dan `beez/ui`: menjalankan frontend dan backend sekaligus, dan memuat ulang saat ada perubahan.

## Lainnya

| Perintah | Artinya |
| --- | --- |
| `beez --version` | Tampilkan versi |
| `beez --help` | Tampilkan bantuan |

## Environment variable

| Variable | Artinya |
| --- | --- |
| `BEEZ_LANG` | Bahasa default pesan error, contoh `id` |
| `NO_COLOR` | Matikan warna |
| `BEEZ_DEBUG` | Tampilkan juga stack trace JavaScript untuk error saat berjalan |
