---
title: 5. List
description: Menyimpan banyak nilai bersama dalam sebuah list.
sidebar:
  order: 5
---

**List** menyimpan banyak nilai secara berurutan. Tulis dengan kurung siku:

```beez
fruits = ["apple", "mango", "orange"]
scores = [80, 95, 72]
empty = []

print(fruits)
print(len(fruits))
```

```text title="Output"
["apple", "mango", "orange"]
3
```

`len(list)` memberi tahu berapa banyak item di dalam list.

## Mengambil item

Setiap item punya **posisi**. Posisi dimulai dari **0**:

```beez
fruits = ["apple", "mango", "orange"]

print(fruits[0])
print(fruits[1])
print(fruits[-1])
```

```text title="Output"
apple
mango
orange
```

`-1` artinya item terakhir, `-2` item sebelumnya, dan seterusnya.

Kalau kamu meminta posisi yang tidak ada, Beez memberi tahu berapa item yang dimiliki list:

```beez
fruits = ["apple", "mango", "orange"]
print(fruits[3])
```

```text
runtime error[R004]: Position 3 is outside the list (it has 3 items).
 --> main.bz:2:1
  |
2 | print(fruits[3])
  | ^^^^^^^^^^^^^^^^
  = hint: Positions start at 0, so the last item is at 2.
  = learn more: beez explain R004
```

Dengan `--lang id`, pesannya menjadi "Posisi 3 ada di luar list (list berisi 3 item)."

## Mengubah list

```beez
todo = ["wake up", "eat"]

todo[1] = "eat breakfast"
todo.push("go to school")

print(todo)
```

```text title="Output"
["wake up", "eat breakfast", "go to school"]
```

`list.push(item)` menambahkan item di akhir.

## Method list yang berguna

List di Beez adalah array JavaScript, jadi method list JavaScript juga bisa dipakai. Beberapa yang berguna:

| Method | Fungsinya |
| --- | --- |
| `list.push(x)` | Menambah `x` di akhir |
| `list.pop()` | Menghapus dan mengembalikan item terakhir |
| `list.includes(x)` | `true` kalau `x` ada di list |
| `list.indexOf(x)` | Posisi `x`, atau `-1` |
| `list.join(", ")` | Menggabungkan semua item jadi satu string |
| `list.reverse()` | Membalik urutan list |

```beez
names = ["Ani", "Budi", "Citra"]

print(names.includes("Budi"))
print(names.join(" & "))
```

```text title="Output"
true
Ani & Budi & Citra
```

## Mengulang list

```beez
prices = [12_000, 5_500, 8_000]
total = 0

for price in prices {
  total += price
}

print("Total: {total}")
```

```text title="Output"
Total: 25500
```

## List yang panjang

List yang panjang boleh ditulis di beberapa baris. Koma setelah item terakhir juga boleh:

```beez
planets = [
  "Mercury",
  "Venus",
  "Earth",
]
print(len(planets))
```

```text title="Output"
3
```

## Coba sendiri

1. Buat list berisi 5 angka dan tampilkan angka terbesar. Petunjuk: mulai dengan `biggest = list[0]` lalu ulangi.
2. Buat list kosong `even`, lalu isi dengan angka genap dari 1 sampai 20.

Berikutnya: [objek](/id/docs/tutorial/06-objects/).
