---
title: Membaca pesan error
description: Cara membaca pesan error Beez dan memperbaiki masalahnya sendiri.
sidebar:
  order: 4
---

Error bukan tanda bahwa kamu buruk dalam pemrograman. Setiap programmer melihat error setiap hari. Pesan error Beez ditulis untuk membantumu memperbaiki masalah sendiri.

## Bagian-bagian error

```beez error
fruits = ["apple", "mango"]
if len(fruits) > 1 && fruits[0] == "apple" {
  print("yes")
}
```

```text
error[E004]: Beez doesn't use '&&'.
 --> main.bz:2:20
  |
2 | if len(fruits) > 1 && fruits[0] == "apple" {
  |                    ^^
  = hint: Use the word 'and' instead.
  = learn more: beez explain E004
```

Dengan `--lang id`:

```text
error[E004]: Beez tidak memakai '&&'.
 --> main.bz:2:20
  |
2 | if len(fruits) > 1 && fruits[0] == "apple" {
  |                    ^^
  = petunjuk: Pakai kata 'and'.
  = selengkapnya: beez explain E004
```

| Bagian | Artinya |
| --- | --- |
| `error[E004]` | Jenis error dan kodenya |
| `Beez tidak memakai '&&'.` | Apa yang salah |
| `--> main.bz:2:20` | Di mana: file `main.bz`, baris 2, kolom 20 |
| `^^` | Menunjuk karakter yang tepat |
| `petunjuk:` | Cara memperbaikinya |
| `selengkapnya:` | Perintah untuk penjelasan lebih rinci |

## Dua jenis error

**Error (kode diawali E)** ditemukan **sebelum** programmu berjalan. Beez membaca seluruh program dulu. Kalau ada yang salah, tidak ada yang dijalankan, jadi kamu tidak pernah mendapat setengah program.

**Error saat berjalan (kode diawali R)** terjadi **ketika** program berjalan, karena nilai yang sedang diolah. Contohnya, membagi dengan angka yang ternyata nol:

```beez
fn average(total, count) {
  return total / count
}

print(average(10, 0))
```

```text
runtime error[R003]: Can't divide by zero.
 --> main.bz:2:3
  |
2 |   return total / count
  |   ^^^^^^^^^^^^^^^^^^^^
  = hint: Check that the number on the right side is not 0.
  = learn more: beez explain R003
```

Program menampilkan semua hasil sampai error terjadi, lalu berhenti.

## Tips

1. **Baca petunjuknya dulu.** Biasanya petunjuk memberi tahu persis apa yang harus diketik.
2. **Perbaiki error pertama dulu.** Error berikutnya kadang disebabkan oleh error pertama.
3. **Lihat baris sebelumnya** kalau error ada di awal baris. `)` atau `"` yang hilang di baris atas sering jadi penyebabnya.
4. **Cari kodenya** di [daftar error](/id/docs/reference/errors/) atau jalankan `beez explain E004`.

## Pesan error dalam bahasamu

```sh
beez run main.bz --lang id
```

Kamu juga bisa mengatur environment variable `BEEZ_LANG=id`, atau memilih bahasa di playground. Ingin menambah bahasamu? Lihat [cara kontribusi](/id/docs/community/contributing/).
