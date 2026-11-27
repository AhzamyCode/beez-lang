---
title: Perubahan bahasa (RFC)
description: Bagaimana perubahan pada bahasa Beez diusulkan dan diputuskan.
sidebar:
  order: 2
---

**RFC** ("request for comments") adalah usulan tertulis yang singkat untuk mengubah bahasa: sintaks baru, perubahan perilaku, atau fungsi bawaan baru.

## Kapan butuh RFC?

| Perubahan | Butuh RFC? |
| --- | --- |
| Sintaks atau kata kunci baru | Ya |
| Perubahan perilaku kode yang sudah ada | Ya |
| Fungsi bawaan baru | Ya |
| Perbaikan bug | Tidak |
| Pesan error yang lebih baik atau terjemahan baru | Tidak |
| Dokumentasi, contoh, playground | Tidak |

## Prosesnya

1. Salin `rfcs/0000-template.md` ke `rfcs/0000-ide-saya.md`.
2. Tulis usulannya. **Mulai dengan kode pemula**: apa yang akan ditulis seorang pelajar? Error apa yang mereka lihat kalau salah?
3. Buka pull request. Diskusi berlangsung di sana.
4. Kalau diterima, RFC mendapat nomor dan di-merge. Lalu fiturnya bisa dibangun.

## Versi

Beez memakai semantic versioning. Sebelum versi 1.0, versi minor (0.2, 0.3) boleh mengubah bahasa. Setiap perubahan yang merusak kode lama butuh RFC, dan kode yang memakai bentuk lama harus mendapat pesan error yang jelas tentang bentuk barunya.

## RFC yang diterima

- **RFC 0001: tag UI.** Aturan untuk tag seperti `<div>` di `beez/ui`, diputuskan lebih awal supaya sintaks inti tidak perlu berubah saat tag hadir. Perintah yang diawali `<nama` dicadangkan untuk tag, dan sudah menjadi error ([E036](/id/docs/reference/errors/e036/)) di v0.1.

## Pertanyaan terbuka

Hal-hal ini sedang didiskusikan. Ide sangat diterima:

- Tipe dinamis selamanya, atau type inference opsional setelah 1.0?
- Bagaimana `fetch` dan operasi async bekerja tanpa `await` yang membingungkan?
- Apakah `==` sebaiknya membandingkan isi list dan objek?
- Apakah `beez/web` dibangun di atas Express atau Hono? Apakah `beez/ui` di atas Preact atau Solid?
