---
title: Roadmap
description: Apa yang sudah selesai, apa berikutnya, dan apa yang datang kemudian.
sidebar:
  order: 3
---

Beez dibangun per fase. Sebuah fase dimulai setelah fase sebelumnya memenuhi kriteria "selesai kalau". Belum ada tanggal target.

## Fase 1: inti bahasa (selesai)

- [x] Inti bahasa: variabel, angka, string, boolean, `none`, operator, `if`, `for`, `while`, fungsi, list, objek, `print`
- [x] Compiler: lexer, parser, checker, dan code generator JavaScript dengan source map
- [x] Pesan error dengan lokasi, penanda `^^^`, petunjuk, dan kode error, dalam bahasa Inggris dan Bahasa Indonesia
- [x] CLI: `beez run`, `beez build`, `beez new`, `beez explain`
- [x] Playground online dengan Beez dan JavaScript berdampingan
- [x] Situs dokumentasi (yang ini) dengan contoh yang dites

**Selesai kalau:** seorang pemula bisa menulis dan memperbaiki program pertamanya di playground dalam waktu kurang dari 5 menit.

## Fase 2: membagikan Beez (sekarang)

- [x] Terbit di npm: `npm install -g beez-lang`
- [ ] Situs dokumentasi dan playground online (`/docs` dan `/play` di satu domain)
- [x] Dokumentasi dalam Bahasa Indonesia
- [ ] Ruang komunitas (Discord atau GitHub Discussions)
- [ ] Video pendek: "bikin X dalam 60 detik dengan Beez"

## Fase 3: alat bantu

- [x] Extension VS Code: ikon file `.bz`, syntax highlighting, snippet ([panduan](/id/docs/guides/vscode/))
- [ ] Terbitkan extension di VS Code Marketplace
- [ ] Error langsung di editor
- [x] Desain ikon file `.bz` (SVG, PNG, `.ico`, `.icns`)
- [ ] Ikon Beez di tema ikon populer (Material Icon Theme, vscode-icons)
- [ ] Installer mandiri yang tidak butuh Node.js (`bun build --compile`): `.exe` untuk Windows, `brew` untuk macOS, `install.sh` untuk Linux
- [ ] `beez upgrade` dan `beez add <paket>`

## Fase 4: aplikasi web

- [ ] `beez/web`: framework server sederhana untuk API
- [ ] `beez/ui`: tag seperti `<div>` dengan `for` dan `if` di dalamnya, serta `state` reaktif

## Fase 5: fullstack

- [ ] `beez dev`: frontend dan backend sekaligus, dengan reload otomatis
- [ ] Template `beez new` untuk aplikasi fullstack
- [ ] Aplikasi nyata pertama buatan pengguna Beez (bukan tim inti)

## Fase 6: aplikasi HP

- [ ] `beez/native`: aplikasi Android dan iOS dengan konsep yang sama dengan `beez/ui` (`state`, tag, `for`/`if` di dalam tag), dibangun di atas React Native

## Nanti, mungkin

- Type inference statis yang opsional
- Target compiler selain JavaScript
- Compiler Beez yang ditulis dengan Beez
