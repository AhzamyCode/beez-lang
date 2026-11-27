---
title: Operator
description: Semua operator di Beez, tipe yang diterima, dan urutannya.
---

## Aritmetika

| Operator | Artinya | Bekerja pada |
| --- | --- | --- |
| `a + b` | tambah / gabung | dua angka, dua string, atau dua list |
| `a - b` | kurang | dua angka |
| `a * b` | kali | dua angka |
| `a / b` | bagi | dua angka; membagi dengan 0 adalah error ([R003](/id/docs/reference/errors/r003/)) |
| `a % b` | sisa bagi | dua angka |
| `-a` | negatif | sebuah angka |

Beez tidak pernah mengubah tipe diam-diam. Memakai operator ini dengan tipe yang salah adalah error ([R001](/id/docs/reference/errors/r001/), [R002](/id/docs/reference/errors/r002/)):

```beez
print([1, 2] + [3])
print("Bee" + "z")
print(7 % 3)
```

```text title="Output"
[1, 2, 3]
Beez
1
```

## Perbandingan

| Operator | Artinya | Bekerja pada |
| --- | --- | --- |
| `a == b` | sama dengan | dua nilai apa pun |
| `a != b` | tidak sama dengan | dua nilai apa pun |
| `a < b`, `a <= b`, `a > b`, `a >= b` | urutan | dua angka, atau dua string (urutan abjad) |

- `==` tidak pernah mengubah tipe: `5 == "5"` hasilnya `false`.
- List dan objek hanya sama kalau keduanya adalah list atau objek **yang sama**. Dua list berbeda dengan isi yang sama tidak `==`.
- Perbandingan tidak bisa dirangkai: tulis `0 < x and x < 10`, bukan `0 < x < 10` ([E038](/id/docs/reference/errors/e038/)).

## Logika

| Operator | Hasil |
| --- | --- |
| `a and b` | `b` kalau `a` dihitung benar, kalau tidak `a` |
| `a or b` | `a` kalau `a` dihitung benar, kalau tidak `b` |
| `not a` | `true` kalau `a` dihitung salah, kalau tidak `false` |

`false`, `none`, `0`, dan `""` dihitung salah. Semua yang lain dihitung benar. `and` dan `or` berhenti lebih awal: pada `a or b`, `b` tidak dihitung kalau `a` benar.

```beez
nickname = ""
print(nickname or "no nickname")
```

```text title="Output"
no nickname
```

## Lainnya

| Operator | Artinya |
| --- | --- |
| `a..b` | range dari `a` sampai `b`, keduanya termasuk. Keduanya harus bilangan bulat |
| `x.nama` | properti |
| `x[i]` | item list atau key objek |
| `f(a, b)` | memanggil fungsi |
| `=`, `+=`, `-=` | pemberian nilai |

## Urutan (prioritas)

Dari yang pertama sampai terakhir. Pakai `( )` untuk mengubah urutan.

1. `x.nama`, `x[i]`, `f()`
2. `-x`
3. `*`, `/`, `%`
4. `+`, `-`
5. `..`
6. `==`, `!=`, `<`, `<=`, `>`, `>=`
7. `not`
8. `and`
9. `or`

```beez
print(2 + 3 * 4)
print((2 + 3) * 4)
print(not 1 > 2 and true)
```

```text title="Output"
14
20
true
```
