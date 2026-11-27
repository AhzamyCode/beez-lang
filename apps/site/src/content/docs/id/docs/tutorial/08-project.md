---
title: "8. Proyek: keranjang belanja"
description: Menggabungkan semuanya dalam satu program kecil.
sidebar:
  order: 8
---

Saatnya menggabungkan semuanya: variabel, list, objek, loop, kondisi, dan fungsi. Kita akan membuat keranjang belanja kecil, langkah demi langkah.

## Langkah 1: produk

Setiap produk adalah objek dengan nama dan harga. Keranjangnya adalah list.

```beez
cart = []

fn addItem(name, price, qty) {
  cart.push({ name: name, price: price, qty: qty })
}

addItem("Pencil", 2_000, 3)
addItem("Notebook", 12_500, 2)
addItem("Eraser", 1_500, 1)

print(len(cart))
```

```text title="Output"
3
```

## Langkah 2: cetak struk

Ulangi isi keranjang dan jumlahkan totalnya:

```beez
cart = [
  { name: "Pencil", price: 2_000, qty: 3 },
  { name: "Notebook", price: 12_500, qty: 2 },
  { name: "Eraser", price: 1_500, qty: 1 },
]

total = 0
for item in cart {
  subtotal = item.price * item.qty
  print("{item.qty} x {item.name} = {subtotal}")
  total += subtotal
}

print("Total: {total}")
```

```text title="Output"
3 x Pencil = 6000
2 x Notebook = 25000
1 x Eraser = 1500
Total: 32500
```

## Langkah 3: diskon dan gratis ongkir

Pindahkan perhitungan ke fungsi, lalu tambahkan beberapa aturan:

- Belanja 30.000 atau lebih mendapat gratis ongkir. Kalau tidak, ongkirnya 5.000.
- Kode diskon `HEMAT10` memberi potongan 10%.

```beez
cart = [
  { name: "Pencil", price: 2_000, qty: 3 },
  { name: "Notebook", price: 12_500, qty: 2 },
  { name: "Eraser", price: 1_500, qty: 1 },
]

fn cartTotal(items) {
  total = 0
  for item in items {
    total += item.price * item.qty
  }
  return total
}

fn shipping(total) {
  if total >= 30_000 {
    return 0
  }
  return 5_000
}

fn discount(total, code) {
  if code == "HEMAT10" {
    return total / 10
  }
  return 0
}

subtotal = cartTotal(cart)
off = discount(subtotal, "HEMAT10")
ship = shipping(subtotal)
toPay = subtotal - off + ship

print("Subtotal: {subtotal}")
print("Discount: -{off}")
if ship == 0 {
  print("Shipping: free!")
} else {
  print("Shipping: {ship}")
}
print("To pay:   {toPay}")
```

```text title="Output"
Subtotal: 32500
Discount: -3250
Shipping: free!
To pay:   29250
```

## Ide untuk dilanjutkan

- Tambahkan fungsi `removeItem(name)`.
- Beri diskon lebih besar untuk belanja di atas 100.000.
- Tampilkan item termahal di keranjang.

Sekarang kamu sudah mempelajari seluruh inti Beez. Selanjutnya, baca [panduan](/id/docs/guides/beez-and-javascript/) atau lihat [referensi](/id/docs/reference/syntax/).
