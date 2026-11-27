import type { Catalog } from "./types.js";

export const id: Catalog = {
  labels: {
    error: "error",
    runtimeError: "error saat berjalan",
    hint: "petunjuk",
    learnMore: "selengkapnya",
    noExplanation: "Belum ada penjelasan panjang untuk error ini.",
  },
  words: {
    eol: "akhir baris",
    eof: "akhir file",
    text: "teks",
    name: "sebuah nama",
    value: "sebuah nilai",
    block: "sebuah blok",
  },
  messages: {
    E001: { title: (p) => `Saya tidak mengerti karakter '${p.char}'.`, hint: "Hapus karakter itu, atau cek apakah salah ketik." },
    E002: {
      title: "Teks ini belum ditutup dengan tanda kutip.",
      hint: 'Tambahkan " di akhir teks. Teks harus dimulai dan diakhiri di baris yang sama.',
    },
    E003: {
      title: "Beez tidak butuh ';' di akhir baris.",
      hint: "Hapus saja. Setiap perintah ditulis di barisnya sendiri.",
    },
    E004: { title: "Beez tidak memakai '&&'.", hint: "Pakai kata 'and'." },
    E005: { title: "Beez tidak memakai '||'.", hint: "Pakai kata 'or'." },
    E006: { title: "Beez tidak memakai '!' untuk 'tidak'.", hint: "Pakai kata 'not', contoh: not ready" },
    E007: { title: "Beez tidak memakai '==='.", hint: "Pakai '=='. Di Beez, '==' sudah membandingkan dengan tepat." },
    E008: { title: "Beez tidak memakai '!=='.", hint: "Pakai '!='. Di Beez, '!=' sudah membandingkan dengan tepat." },
    E009: { title: "Beez memakai tanda kutip ganda untuk teks.", hint: "Tulis \"halo\", bukan 'halo'." },
    E010: { title: "Ada {} kosong di dalam teks ini.", hint: 'Isi dengan nilai, contoh "Halo, {nama}". Untuk kurung kurawal biasa, tulis \\{' },
    E011: { title: "Angka ini ditulis dengan salah.", hint: "Digit boleh dikelompokkan dengan garis bawah, contoh 1_500_000 atau 2.75." },
    E012: { title: "Tanda '{' di dalam teks ini tidak pernah ditutup.", hint: "Tambahkan '}' setelah nilainya, contoh \"Total: {harga}\". Untuk kurung kurawal biasa, tulis \\{" },
    E013: { title: "Komentar di Beez dimulai dengan //, bukan #.", hint: "Tulis: // ini komentar" },
    E014: {
      title: (p) => `Beez tidak punya '${p.op}'.`,
      hint: (p) => (p.op === "++" ? "Tulis x += 1." : "Tulis x -= 1."),
    },
    E015: { title: (p) => `Beez tidak punya '${p.op}'.`, hint: (p) => `Tulis lengkap: x = x ${p.short} nilai` },
    E016: { title: (p) => `Beez tidak memakai '${p.char}'.`, hint: "Untuk menggabungkan kondisi, pakai kata 'and' dan 'or'." },
    E017: { title: (p) => `'\\${p.char}' bukan escape yang dikenal.`, hint: 'Escape yang dikenal: \\n (baris baru), \\t (tab), \\\\, \\", \\{ dan \\}.' },

    E020: { title: (p) => `Seharusnya ${p.expected}, tetapi ditemukan ${p.found}.` },
    E021: { title: "Beez memakai { } untuk blok, bukan ':'.", hint: (p) => `Tulis seperti ini: ${p.example}` },
    E022: {
      title: (p) => `Seharusnya ada '{' untuk memulai blok ${p.what}, tetapi ditemukan ${p.found}.`,
      hint: (p) => `Tulis seperti ini: ${p.example}`,
    },
    E023: { title: "Tanda '{' ini tidak pernah ditutup.", hint: "Tambahkan '}' di akhir blok." },
    E024: {
      title: "Kamu tidak bisa memberi nilai ke sini.",
      hint: "Sisi kiri '=' harus berupa nama (total = 5), properti (user.name = \"Budi\") atau item list (items[0] = 1).",
    },
    E025: { title: (p) => `Beez tidak butuh '${p.word}'.`, hint: (p) => `Cukup tulis: ${p.name} = nilai` },
    E026: { title: "Beez memakai 'fn' untuk membuat fungsi.", hint: (p) => `Tulis: fn ${p.name}(...) { }` },
    E027: { title: (p) => `Beez memakai 'else if', bukan '${p.word}'.`, hint: "Tulis: } else if kondisi {" },
    E028: { title: "'return' hanya bisa dipakai di dalam fungsi.", hint: "Pindahkan kode ini ke dalam fungsi 'fn', atau hapus 'return'." },
    E029: { title: (p) => `'${p.word}' hanya bisa dipakai di dalam loop.`, hint: "Pakai di dalam blok 'for' atau 'while'." },
    E030: {
      title: (p) => `Seharusnya ada nilai di sini, tetapi ditemukan ${p.found}.`,
      hint: "Nilai adalah sesuatu seperti 5, \"teks\", nama variabel, list [1, 2] atau pemanggilan fungsi.",
    },
    E031: { title: (p) => `Tanda '${p.open}' ini tidak pernah ditutup.`, hint: (p) => `Tambahkan '${p.close}'.` },
    E032: {
      title: "Untuk membandingkan nilai, pakai '==' bukan '='.",
      hint: "'=' memberi nilai ke variabel. '==' mengecek apakah dua nilai sama.",
    },
    E033: { title: (p) => `Tidak terduga: ${p.found}.`, hint: "Tulis setiap perintah di barisnya sendiri." },
    E034: { title: "'import' harus ada di bagian paling luar file.", hint: "Pindahkan import ini ke atas file, di luar blok apa pun." },
    E035: { title: "Import di Beez ditulis dengan gaya JavaScript.", hint: 'Tulis: import { nama } from "paket"' },
    E036: { title: (p) => `Tag UI seperti <${p.tag}> belum tersedia.`, hint: "Tag akan hadir bersama beez/ui di versi Beez berikutnya." },
    E037: { title: "Loop 'for' di Beez ditulis berbeda.", hint: "Tulis: for i in 1..10 { }   atau   for item in list { }" },
    E038: { title: "Perbandingan tidak bisa dirangkai seperti ini.", hint: "Tulis dengan 'and': 1 < x and x < 10" },
    E039: { title: "Kurang ',' di antara item.", hint: "Pisahkan item dengan koma, contoh [1, 2, 3] atau print(a, b)." },
    E040: { title: (p) => `Seharusnya ada ':' setelah key '${p.key}'.`, hint: 'Objek ditulis seperti ini: { name: "Budi", age: 17 }' },
    E041: { title: (p) => `Seharusnya ada 'in' setelah '${p.name}'.`, hint: (p) => `Tulis: for ${p.name} in list { }` },
    E042: { title: (p) => `Parameter '${p.name}' muncul dua kali.`, hint: "Beri setiap parameter nama yang berbeda." },
    E043: { title: "'else' harus tepat setelah '}' milik blok if.", hint: "Cek apakah 'else' ini punya 'if'." },
    E044: { title: "Tanda '}' ini tidak punya pasangan '{'.", hint: "Mungkin ada '}' yang berlebih. Hapus saja." },

    E050: {
      title: (p) => `Saya tidak tahu apa itu '${p.name}'.`,
      hint: (p) =>
        p.suggestion
          ? `Maksudnya '${p.suggestion}'?`
          : `Kalau ini variabel baru, beri nilai dulu, contoh: ${p.name} = ...`,
    },
    E051: { title: (p) => `Beez memakai 'none', bukan '${p.word}'.`, hint: "Tulis: result = none" },
    E052: { title: (p) => `Beez menulis '${p.word}' dengan huruf kecil: '${p.fix}'.`, hint: (p) => `Tulis: ready = ${p.fix}` },
    E053: { title: (p) => `Beez tidak punya '${p.word}'.`, hint: "Kirim nilai yang kamu butuhkan ke fungsi sebagai parameter." },
    E054: { title: (p) => `'${p.name}' dipakai sebelum diberi nilai.`, hint: (p) => `Beri '${p.name}' nilai di atas baris ini.` },
    E055: {
      title: (p) => `'${p.name}' dipakai sebelum diberi nilai di fungsi ini.`,
      hint: (p) =>
        `Karena fungsi ini memberi nilai ke '${p.name}', '${p.name}' di sini adalah variabel lokal baru. Pakai nama lain, atau kirim nilai dari luar sebagai parameter.`,
    },
    E056: {
      title: (p) => `'${p.name}' butuh ${p.expected} argumen, tetapi mendapat ${p.got}.`,
      hint: (p) => `Definisinya: fn ${p.name}(${p.params})`,
    },

    R001: {
      title: (p) => `Tidak bisa menjumlahkan ${p.a} dan ${p.b}.`,
      hint: (p) =>
        p.a === "string" || p.b === "string"
          ? 'Untuk memasukkan nilai ke teks, pakai {...}: "Umur: {umur}"'
          : "'+' bekerja untuk dua angka, dua string, atau dua list.",
    },
    R002: {
      title: (p) => `Tidak bisa memakai '${p.op}' dengan ${p.a}${p.b ? ` dan ${p.b}` : ""}.`,
      hint: "Operator matematika butuh angka. Pakai num(...) untuk mengubah teks jadi angka.",
    },
    R003: { title: "Tidak bisa membagi dengan nol.", hint: "Pastikan angka di sebelah kanan bukan 0." },
    R004: {
      title: (p) => `Posisi ${p.index} ada di luar list (list berisi ${p.length} item).`,
      hint: (p) =>
        Number(p.length) === 0 ? "List-nya kosong." : `Posisi dimulai dari 0, jadi item terakhir ada di ${Number(p.length) - 1}.`,
    },
    R005: { title: (p) => `Posisi list harus bilangan bulat, bukan ${p.type}.` },
    R006: { title: (p) => `Tidak bisa memakai [ ] pada ${p.type}.`, hint: "[ ] bekerja pada list, string, dan objek." },
    R007: {
      title: (p) => `Tidak bisa membandingkan ${p.a} dengan ${p.b} memakai '${p.op}'.`,
      hint: "'<' dan '>' bekerja untuk dua angka atau dua string.",
    },
    R008: {
      title: (p) => (p.prop ? `Tidak bisa membaca '.${p.prop}' karena nilainya none.` : "Tidak bisa membaca properti dari none."),
      hint: "Pastikan variabel sudah punya nilai sebelum memakai '.'",
    },
    R009: { title: (p) => `'${p.name}' bukan fungsi, jadi tidak bisa dipanggil dengan ( ).` },
    R010: { title: (p) => `'${p.name}' dipakai sebelum diberi nilai.`, hint: (p) => `Pastikan '${p.name}' diberi nilai sebelum baris ini berjalan.` },
    R011: { title: "Sebuah fungsi memanggil dirinya sendiri terlalu banyak.", hint: "Pastikan fungsi rekursif punya kondisi untuk berhenti." },
    R012: { title: "Loop hanya bisa dipakai pada list, string, atau range.", hint: "Tulis: for item in list { }   atau   for i in 1..10 { }" },
    R013: { title: "Range butuh dua bilangan bulat, contoh 1..10." },
    R014: { title: (p) => `Tidak bisa mengubah ${p.value} menjadi angka.` },
    R015: { title: (p) => `len() tidak bisa dipakai pada ${p.type}.`, hint: "len() bekerja pada list, string, dan objek." },
    R016: { title: (p) => `Paket '${p.name}' belum terpasang.`, hint: (p) => `Pasang dengan: npm install ${p.name}` },
    R017: { title: "Program berjalan terlalu lama dan dihentikan.", hint: "Apakah ada loop yang tidak pernah berhenti? Cek kondisi loop 'while'." },
    R999: { title: (p) => `${p.message}` },
  },
};

// Long explanations shown by `beez explain` and on the docs error pages.
// Lines indented with two spaces are code examples.
const explanations: Record<string, string> = {
  E002:
    'Teks (string) diawali " dan diakhiri ". Kalau tanda kutip penutupnya hilang, Beez tidak tahu di mana teksnya berhenti.\n\n  name = "Budi     // salah\n  name = "Budi"    // benar',
  E003:
    "Di JavaScript dan banyak bahasa lain, ';' mengakhiri perintah. Di Beez, baris baru yang mengakhiri perintah, jadi ';' tidak diperlukan.\n\n  x = 5;   // salah\n  x = 5    // benar",
  E004:
    "Beez memakai kata untuk logika, supaya kode terbaca seperti kalimat.\n\n  if age > 12 && age < 20 { }    // salah\n  if age > 12 and age < 20 { }   // benar\n\nSaat nanti pindah ke JavaScript, 'and' menjadi '&&'.",
  E005:
    "Beez memakai kata untuk logika.\n\n  if day == \"sat\" || day == \"sun\" { }    // salah\n  if day == \"sat\" or day == \"sun\" { }   // benar",
  E006: "  if !ready { }     // salah\n  if not ready { }  // benar\n\nUntuk mengecek dua nilai berbeda, pakai '!='.",
  E007:
    "JavaScript punya '==' dan '===', dan itu membingungkan banyak pemula. Beez hanya punya '==', dan tidak pernah mengubah tipe: 5 == \"5\" hasilnya false.",
  E012:
    "Di dalam teks, {...} memasukkan sebuah nilai:\n\n  print(\"Halo, {name}!\")\n\nKalau kamu ingin karakter kurung kurawal itu sendiri, tulis \\{ dan \\}.",
  E021:
    "Python memakai ':' dan indentasi untuk membuat blok. Beez memakai kurung kurawal, supaya awal dan akhir blok mudah terlihat.\n\n  if x > 5:      // salah\n  if x > 5 {     // benar\n    print(x)\n  }",
  E023:
    "Setiap '{' butuh pasangan '}'. Tips: saat mengetik '{', langsung ketik juga '}', lalu tulis kodenya di antara keduanya.",
  E025:
    "JavaScript punya tiga cara membuat variabel: let, const, dan var. Beez hanya punya satu: tulis nama, '=', lalu nilainya.\n\n  let age = 17   // salah\n  age = 17       // benar",
  E032: "  if age = 17 { }    // salah: ini mencoba memberi nilai baru ke age\n  if age == 17 { }   // benar: ini mengecek nilainya",
  E037:
    "Beez mengulang sebuah range atau list. Tidak ada pengaturan penghitung seperti di JavaScript atau C.\n\n  for i in 1..5 { print(i) }          // 1, 2, 3, 4, 5\n  for fruit in fruits { print(fruit) }",
  E050:
    "Kamu memakai nama yang belum pernah dilihat Beez. Biasanya ini salah ketik, atau variabelnya baru diberi nilai di bagian bawah file.\n\n  print(nmae)    // salah ketik\n  print(name)    // benar",
  E051: "JavaScript punya null dan undefined. Beez hanya punya satu nilai kosong: none.",
  E055:
    "Di dalam fungsi, memberi nilai ke sebuah nama membuat variabel lokal baru. Variabel di luar fungsi tidak berubah.\n\n  total = 0\n  fn addOne() {\n    total = total + 1   // error: total lokal belum punya nilai\n  }\n\nSebaiknya, kembalikan nilai baru:\n\n  fn addOne(n) {\n    return n + 1\n  }\n  total = addOne(total)",
  R001:
    "Beez tidak pernah mengubah tipe diam-diam. \"5\" + 1 adalah error, bukan \"51\".\n\n  print(\"Umur: \" + age)    // error kalau age berupa angka\n  print(\"Umur: {age}\")     // benar",
};
for (const [code, text] of Object.entries(explanations)) id.messages[code].explain = text;
