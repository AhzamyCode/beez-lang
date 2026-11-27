---
title: Proyek dengan beberapa file
description: Membagi program ke beberapa file .bz dan membangun proyek.
sidebar:
  order: 3
---

Saat program makin besar, bagi ke beberapa file.

## Memulai proyek

```sh
beez new my-app
cd my-app
beez run main.bz
```

Perintah ini membuat:

```
my-app/
├── main.bz         programmu
├── package.json    pengaturan proyek (paket npm, script)
└── .gitignore
```

## Impor dari file lain

Setiap fungsi yang dibuat dengan `fn` di bagian paling luar sebuah file bisa diimpor oleh file lain.

`math.bz`:

```beez
fn square(n) {
  return n * n
}

fn average(list) {
  total = 0
  for x in list {
    total += x
  }
  return total / len(list)
}
```

`main.bz`:

```beez nocheck
import { square, average } from "./math.bz"

print(square(7))
print(average([70, 80, 90]))
```

```sh
beez run main.bz
```

```text title="Output"
49
80
```

Path ke file milikmu diawali `./` (folder yang sama) atau `../` (satu folder ke atas), dan diakhiri `.bz`.

## Build ke JavaScript

`beez build` mengubah semua file `.bz` di proyekmu menjadi JavaScript di folder `dist`:

```sh
beez build
node dist/main.js
```

Setiap file `.js` disertai source map `.js.map`, yang menunjuk kembali ke kode Beez-mu.
