---
title: Nilai dan tipe
description: Tipe-tipe nilai di Beez, serta cara nilai ditampilkan dan dibandingkan.
---

| Tipe | `type(x)` | Contoh | JavaScript |
| --- | --- | --- | --- |
| Angka | `"number"` | `42`, `-3`, `2.5`, `1_000` | `number` |
| Teks | `"string"` | `"halo"`, `"Hai {nama}"`, `""` | `string` |
| Boolean | `"bool"` | `true`, `false` | `boolean` |
| None | `"none"` | `none` | `null` (dan `undefined` dari kode JS) |
| List | `"list"` | `[1, 2, 3]`, `[]` | `Array` |
| Objek | `"object"` | `{ name: "Budi" }`, `{}` | `Object` |
| Fungsi | `"function"` | `fn(x) { return x }` | `function` |

## Angka

Semua angka adalah bilangan floating point 64-bit, sama seperti di JavaScript dan `float` di Python. Bilangan bulat tepat sampai 9.007.199.254.740.991. Perhitungan desimal bisa punya kesalahan pembulatan kecil, seperti di hampir semua bahasa:

```beez
print(0.1 + 0.2)
print(Math.round(2.567 * 100) / 100)
```

```text title="Output"
0.30000000000000004
2.57
```

## Teks (string)

- Ditulis dengan tanda kutip ganda, dalam satu baris.
- `{ekspresi}` di dalam string memasukkan nilai ekspresi itu.
- Karakter bisa dibaca berdasarkan posisi: `"Beez"[0]` adalah `"B"`.
- Method string JavaScript bisa dipakai: `.toUpperCase()`, `.toLowerCase()`, `.trim()`, `.includes(x)`, `.split(",")`, `.replace(a, b)`, `.length`.

## List

- Posisi dimulai dari 0. Posisi negatif dihitung dari belakang: `-1` adalah item terakhir.
- Membaca atau menulis posisi yang tidak ada adalah error ([R004](/id/docs/reference/errors/r004/)). Tambahkan item dengan `.push(x)`.
- Method array JavaScript bisa dipakai: `.push`, `.pop`, `.map`, `.filter`, `.includes`, `.indexOf`, `.join`, `.slice`, `.sort`, `.reverse`.

## Objek

- Key berupa nama (`{ name: "Budi" }`) atau string (`{ "first name": "Budi" }`).
- Baca dengan `obj.key` atau `obj["key"]`. Key yang tidak ada memberi `none`.
- Tambah atau ubah dengan `obj.key = nilai`.

## Cara nilai ditampilkan

`print` dan `str` menampilkan nilai dengan gaya Beez:

```beez
print(none, true, 3.5, "text")
print([1, "two", none])
print({ name: "Budi", tags: ["a", "b"] })
print(fn(x) { return x })
```

```text title="Output"
none true 3.5 text
[1, "two", none]
{ name: "Budi", tags: ["a", "b"] }
<fn anonymous>
```

Di dalam list dan objek, string ditampilkan dengan tanda kutip, supaya `"1"` dan `1` bisa dibedakan.
