/**
 * Basic Python, Bab 3: Operator dan Ekspresi (Dec 2026 revamp). Five
 * step-by-step lessons, each with its Pemanasan and Uji pemahaman: arithmetic
 * and round(), order of operations and **, // and %, the assignment operators,
 * and + / * on text. Comparisons are left to Percabangan, input() to Bab 4.
 * Built by scripts/setup-python-chapter.ts 3.
 */
import { GUIDED_TAIL, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Operator Aritmetika: + - * /",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Komputer adalah kalkulator yang sangat cepat. Menghitung total belanja, nilai rata-rata, sampai skor game, semuanya memakai **operator**: tanda yang menyuruh Python menghitung.",
      "",
      "**Yang akan kamu pelajari:**",
      "- empat operator dasar: `+`, `-`, `*`, `/`",
      "- kenapa hasil `/` selalu desimal",
      "- menghitung dengan variabel",
      "- membulatkan dengan `round()`"
    ),
    md(
      "## Empat operator dasar",
      "",
      "| Operator | Artinya | Contoh | Hasil |",
      "|---|---|---|---|",
      "| `+` | tambah | `7 + 2` | `9` |",
      "| `-` | kurang | `7 - 2` | `5` |",
      "| `*` | kali | `7 * 2` | `14` |",
      "| `/` | bagi | `7 / 2` | `3.5` |",
      "",
      "Perhatikan: tanda kali adalah **bintang** `*`, bukan `x` atau `×`. Tanda bagi adalah **garis miring** `/`, bukan `:` atau `÷`."
    ),
    { kind: "example", code: py(`
print(7 + 2)
print(7 - 2)
print(7 * 2)
print(7 / 2)
`) },
    md(
      "## Hasil `/` selalu desimal",
      "",
      "Walaupun pembagiannya habis, hasil `/` selalu bertipe `float`, jadi tetap ada `.0` di belakangnya."
    ),
    { kind: "example", code: py(`
print(8 / 2)
print(type(8 / 2))
`) },
    md(
      "## Menghitung dengan variabel",
      "",
      "Operator bekerja pada isi variabel, sama seperti pada angka. Hasilnya bisa disimpan di variabel lain."
    ),
    { kind: "example", code: py(`
harga = 2500
jumlah = 4
total = harga * jumlah
print("Total:", total)
`) },
    md(
      "Kalau ingin mengganti harga atau jumlahnya, cukup ubah satu baris, dan Python menghitung ulang semuanya.",
      "",
      "## Membulatkan dengan `round()`",
      "",
      "Beberapa pembagian menghasilkan desimal yang sangat panjang. `round(angka, n)` membulatkan sampai `n` angka di belakang titik."
    ),
    { kind: "example", code: py(`
print(10 / 3)
print(round(10 / 3, 2))
print(round(10 / 3, 1))
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
harga = 2500
jumlah = 4
total = harga * jumlah
print(total)
print(total / 2)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["10000\n5000.0", "10000\n5000", "25004\n5000.0", "10000\n10000"],
        explanation: "2500 × 4 = 10000. Lalu 10000 / 2 = 5000.0, dengan .0 karena hasil `/` selalu desimal.",
      },
      notes: {
        3: "Python mengambil isi harga dan jumlah, mengalikannya, lalu menyimpan 10000 di total.",
        5: "Hasil / selalu float.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Belanja di kantin",
      intro: GUIDED_TAIL,
      starterCode: py(`
harga_nasi = 8000
harga_teh = 3000
`) + "\n",
      steps: [
        {
          title: "Nasi dan teh",
          instructions: "Tampilkan harga satu nasi ditambah satu teh: `print(\"Nasi + teh:\", harga_nasi + harga_teh)`.",
          codeChecks: [{ pattern: "harga_nasi\\s*\\+\\s*harga_teh", message: "Biarkan Python yang menjumlah: harga_nasi + harga_teh." }],
          solution: py(`
harga_nasi = 8000
harga_teh = 3000
print("Nasi + teh:", harga_nasi + harga_teh)
`),
        },
        {
          title: "Tiga porsi",
          instructions: "Kamu membeli **3** porsi nasi. Simpan harganya di variabel `total_nasi` (pakai `*`), lalu tampilkan: **Nasi: 24000**.",
          codeChecks: [{ pattern: "total_nasi\\s*=\\s*harga_nasi\\s*\\*\\s*3", message: "Hitung dengan total_nasi = harga_nasi * 3." }],
          hints: ["Tanda kali di Python adalah *."],
          solution: py(`
harga_nasi = 8000
harga_teh = 3000
print("Nasi + teh:", harga_nasi + harga_teh)
total_nasi = harga_nasi * 3
print("Nasi:", total_nasi)
`),
        },
        {
          title: "Total belanja",
          instructions: "Simpan `total = total_nasi + harga_teh`, lalu tampilkan: **Total: 27000**.",
          codeChecks: [{ pattern: "total\\s*=\\s*total_nasi\\s*\\+\\s*harga_teh", message: "Hitung total = total_nasi + harga_teh." }],
          solution: py(`
harga_nasi = 8000
harga_teh = 3000
print("Nasi + teh:", harga_nasi + harga_teh)
total_nasi = harga_nasi * 3
print("Nasi:", total_nasi)
total = total_nasi + harga_teh
print("Total:", total)
`),
        },
        {
          title: "Kembalian",
          instructions: "Kamu membayar dengan **50000**. Buat `bayar = 50000`, hitung `kembalian`, lalu tampilkan: **Kembalian: 23000**.",
          codeChecks: [{ pattern: "kembalian\\s*=\\s*bayar\\s*-\\s*total", message: "Hitung kembalian = bayar - total." }],
          solution: py(`
harga_nasi = 8000
harga_teh = 3000
print("Nasi + teh:", harga_nasi + harga_teh)
total_nasi = harga_nasi * 3
print("Nasi:", total_nasi)
total = total_nasi + harga_teh
print("Total:", total)
bayar = 50000
kembalian = bayar - total
print("Kembalian:", kembalian)
`),
        },
        {
          title: "Patungan",
          instructions: "Belanjaan itu dibayar patungan oleh **3** orang. Tampilkan bagian tiap orang: `print(\"Per orang:\", total / 3)`.",
          hints: ["Hasil / selalu desimal, jadi akan tampil 9000.0."],
          solution: py(`
harga_nasi = 8000
harga_teh = 3000
print("Nasi + teh:", harga_nasi + harga_teh)
total_nasi = harga_nasi * 3
print("Nasi:", total_nasi)
total = total_nasi + harga_teh
print("Total:", total)
bayar = 50000
kembalian = bayar - total
print("Kembalian:", kembalian)
print("Per orang:", total / 3)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Memakai `x` sebagai tanda kali",
      code: py(`
print(3 x 4)
`),
      explain: "Bagi Python, `x` adalah huruf (bisa jadi nama variabel), bukan tanda kali. Tanda kali adalah `*`.",
      fix: py(`
print(3 * 4)
`),
    },
    {
      kind: "mistake",
      title: "Memakai `÷` atau `:` untuk membagi",
      code: py(`
print(8 ÷ 2)
`),
      explain: "Simbol `÷` tidak dikenal Python. Tanda bagi adalah garis miring `/`.",
      fix: py(`
print(8 / 2)
`),
    },
    {
      kind: "mistake",
      title: "Operator yang tertukar",
      code: py(`
panjang = 5
lebar = 3
luas = panjang + lebar
print("Luas:", luas)
`),
      explain: "Tidak ada error, tapi hasilnya salah: luas persegi panjang adalah panjang **kali** lebar, bukan ditambah. Python menghitung persis apa yang kamu tulis.",
      fix: py(`
panjang = 5
lebar = 3
luas = panjang * lebar
print("Luas:", luas)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Uang jajan",
      task: "Uang jajanmu 15000 per hari. Simpan di variabel `jajan`, lalu tampilkan berapa uang jajanmu dalam seminggu (7 hari) dan sebulan (30 hari), seperti target.",
      starterCode: "jajan = 15000\n",
      solution: py(`
jajan = 15000
print("Seminggu:", jajan * 7)
print("Sebulan:", jajan * 30)
`),
    },
    {
      kind: "try",
      title: "Kamar baru",
      task: "Sebuah kamar berukuran panjang 4 m dan lebar 3 m. Tampilkan luasnya, dan panjang pita yang dibutuhkan untuk mengelilingi kamar (panjang + lebar + panjang + lebar).",
      starterCode: py(`
panjang = 4
lebar = 3
`) + "\n",
      solution: py(`
panjang = 4
lebar = 3
print("Luas:", panjang * lebar)
print("Keliling:", panjang + lebar + panjang + lebar)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Operator dasar: `+` tambah, `-` kurang, `*` kali, `/` bagi.",
      "- Hasil `/` **selalu desimal** (`8 / 2` → `4.0`).",
      "- Operator bisa dipakai pada isi variabel, dan hasilnya bisa disimpan.",
      "- `round(angka, n)` membulatkan sampai `n` angka di belakang titik.",
      "",
      "Berikutnya: urutan Python mengerjakan operator, dan tanda kurung."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
print(4 * 5)
`),
      options: ["20", "45", "9", "4 * 5"],
      hints: ["`*` adalah tanda kali."],
      explanation: "4 × 5 = 20.",
    },
    {
      kind: "output",
      code: py(`
print(9 / 3)
`),
      options: ["3.0", "3", "3.33", ERROR],
      hints: ["Hasil `/` selalu bertipe float."],
      explanation: "9 / 3 = 3, tapi hasil `/` selalu desimal: 3.0.",
    },
    {
      kind: "output",
      code: py(`
a = 10
b = 4
print(a - b)
`),
      options: ["6", "14", "a - b", "-6"],
      hints: ["Ganti setiap variabel dengan isinya."],
      explanation: "10 - 4 = 6.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `42`.",
      code: "print(6 [___] 7)",
      answers: [["*"]],
      hints: ["6 dan 7 menjadi 42 dengan operasi apa?", "Tanda kali di Python adalah bintang."],
      explanation: "6 × 7 = 42, dan tanda kali di Python adalah `*`.",
    },
    {
      kind: "choice",
      prompt: "Tanda apa yang dipakai Python untuk perkalian?",
      options: ["`*`", "`x`", "`×`", "`.`"],
      answer: 0,
      hints: ["Tandanya ada di keyboard, di atas angka 8."],
      explanation: "Python memakai `*` untuk perkalian.",
    },
    {
      kind: "output",
      code: py(`
print(round(7 / 3, 1))
`),
      options: ["2.3", "2.33", "2", "2.0"],
      hints: ["7 / 3 = 2.333...", "Angka 1 di round() artinya satu angka di belakang titik."],
      explanation: "7 / 3 = 2.333..., dibulatkan ke satu angka di belakang titik: 2.3.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print(15 / 2)
`),
      options: ["7.5", "7", "7.0", "8"],
      explanation: "15 / 2 = 7.5.",
    },
    {
      kind: "typed",
      code: py(`
print(3 * 3 * 3)
`),
      explanation: "3 × 3 × 3 = 27.",
    },
    {
      kind: "output",
      code: py(`
harga = 1500
jumlah = 3
print(harga * jumlah)
`),
      options: ["4500", "1503", "15003", "harga * jumlah"],
      explanation: "1500 × 3 = 4500.",
    },
    {
      kind: "output",
      code: py(`
print(8 / 4)
`),
      options: ["2.0", "2", "0.5", ERROR],
      explanation: "Hasil `/` selalu desimal: 2.0.",
    },
    {
      kind: "error",
      code: py(`
print(5 x 2)
`),
      options: ["SyntaxError", "NameError", "TypeError", "ZeroDivisionError"],
      explanation: "`x` bukan operator di Python, jadi penulisannya tidak bisa dibaca: `SyntaxError`.",
    },
    {
      kind: "vars",
      code: py(`
uang = 20000
harga = 7500
sisa = uang - harga
`),
      vars: ["sisa"],
      explanation: "20000 - 7500 = 12500.",
    },
    {
      kind: "output",
      code: py(`
print(round(22 / 7, 2))
`),
      options: ["3.14", "3.142857142857143", "3.1", "3"],
      explanation: "22 / 7 = 3.142857..., dibulatkan ke dua angka di belakang titik: 3.14.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menghitung luas persegi panjang 5 × 3 dan menampilkan `Luas: 15`. Satu baris salah. Baris yang mana?",
      code: py(`
panjang = 5
lebar = 3
luas = panjang + lebar
print("Luas:", luas)
`),
      wrongLine: 3,
      fixed: "luas = panjang * lebar",
      explanation: "Luas adalah panjang kali lebar, jadi operatornya `*`.",
    },
    {
      kind: "blanks",
      prompt: "Harga 12000 dibagi rata untuk 4 teman. Lengkapi supaya output-nya `Per orang: 3000.0`.",
      code: 'harga = 12000\nteman = 4\nprint("Per orang:", harga [___] teman)',
      answers: [["/"]],
      explanation: "Dibagi rata berarti dibagi: `harga / teman`.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan tepat `12`.",
      options: ["`print(3 * 4)`", "`print(6 + 6)`", "`print(24 / 2)`", "`print(15 - 3)`"],
      answer: [0, 1, 3],
      explanation: "`24 / 2` menampilkan 12.0, bukan 12, karena hasil `/` selalu desimal.",
    },
    {
      kind: "write",
      prompt: "Sebuah kotak berisi 24 pensil, dan ada 5 kotak. Simpan kedua angka itu di variabel, lalu biarkan Python menghitung dan menampilkan:\n\n```text\nJumlah pensil: 120\n```",
      solution: py(`
isi_kotak = 24
jumlah_kotak = 5
print("Jumlah pensil:", isi_kotak * jumlah_kotak)
`),
      explanation: "24 × 5 = 120. Pakai `*` untuk mengalikan isi variabelnya.",
    },
    {
      kind: "fix",
      prompt: "Program ini error. Perbaiki sampai output-nya:\n\n```text\nTotal: 45000\n```",
      starter: py(`
harga_buku = 15000
jumlah = 3
print("Total:" harga_buku x jumlah)
`) + "\n",
      solution: py(`
harga_buku = 15000
jumlah = 3
print("Total:", harga_buku * jumlah)
`),
      explanation: "Koma setelah `\"Total:\"` terlupa, dan tanda kali harus `*`, bukan `x`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Pangkat dan Urutan Operasi",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Berapa hasil `2 + 3 * 4`? Kalau dihitung dari kiri, 20. Kalau perkalian dulu, 14. Python harus punya aturan yang pasti, dan kamu perlu tahu aturan itu supaya hitunganmu tidak salah, misalnya saat menghitung rata-rata.",
      "",
      "**Yang akan kamu pelajari:**",
      "- operator pangkat `**`",
      "- urutan Python mengerjakan operator",
      "- memakai tanda kurung untuk mengatur urutan"
    ),
    md(
      "## Pangkat: `**`",
      "",
      "`a ** b` artinya *a pangkat b*. Dua bintang, tanpa spasi di antaranya."
    ),
    { kind: "example", code: py(`
print(2 ** 3)
print(5 ** 2)
print(10 ** 0)
print(9 ** 0.5)
`) },
    md(
      "`9 ** 0.5` adalah akar kuadrat dari 9, hasilnya desimal: 3.0.",
      "",
      "## Urutan operasi",
      "",
      "Python mengikuti aturan yang sama dengan matematika:",
      "",
      "1. **Tanda kurung** `( )` dulu.",
      "2. Lalu **pangkat** `**`.",
      "3. Lalu **kali dan bagi**: `*`, `/` (dan `//`, `%` yang kamu pelajari di sesi berikutnya).",
      "4. Terakhir **tambah dan kurang**: `+`, `-`.",
      "",
      "Operator yang setingkat dikerjakan **dari kiri ke kanan**."
    ),
    { kind: "example", code: py(`
print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 - 4 - 3)
print(8 / 2 * 4)
`) },
    md(
      "- `2 + 3 * 4`: kali dulu, 3 × 4 = 12, lalu 2 + 12 = 14.",
      "- `(2 + 3) * 4`: kurung dulu, 5, lalu 5 × 4 = 20.",
      "- `10 - 4 - 3`: setingkat, dari kiri: 6, lalu 3.",
      "- `8 / 2 * 4`: setingkat, dari kiri: 4.0, lalu 16.0.",
      "",
      "## Contoh nyata: rata-rata",
      "",
      "Rata-rata tiga nilai adalah jumlahnya dibagi 3. Tanpa kurung, hanya nilai terakhir yang dibagi 3!"
    ),
    { kind: "example", code: py(`
a = 80
b = 90
c = 70
print((a + b + c) / 3)
print(a + b + c / 3)
`) },
    md("Kalau ragu, **pakai tanda kurung**. Tanda kurung yang tidak perlu tidak merusak apa pun, dan membuat maksudmu jelas."),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
a = 2 + 3 * 4
b = (2 + 3) * 4
c = 2 ** 3 + 1
print(a, b, c)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["14 20 9", "20 20 9", "14 14 9", "14 20 16"],
        explanation: "a: kali dulu, 2 + 12 = 14. b: kurung dulu, 5 × 4 = 20. c: pangkat dulu, 8 + 1 = 9.",
      },
      notes: {
        1: "3 * 4 dikerjakan dulu (12), lalu 2 + 12.",
        2: "Tanda kurung dulu: 2 + 3 = 5, lalu 5 * 4.",
        3: "Pangkat dulu: 2 ** 3 = 8, lalu 8 + 1.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rata-rata nilai",
      intro: GUIDED_TAIL,
      starterCode: py(`
nilai1 = 80
nilai2 = 90
nilai3 = 76
`) + "\n",
      steps: [
        {
          title: "Jumlahnya",
          instructions: "Tampilkan jumlah ketiga nilai: **Jumlah: 246**.",
          codeChecks: [{ pattern: "nilai1\\s*\\+\\s*nilai2\\s*\\+\\s*nilai3", message: "Jumlahkan variabelnya: nilai1 + nilai2 + nilai3." }],
          solution: py(`
nilai1 = 80
nilai2 = 90
nilai3 = 76
print("Jumlah:", nilai1 + nilai2 + nilai3)
`),
        },
        {
          title: "Rata-ratanya",
          instructions: "Simpan rata-ratanya di variabel `rata`, lalu tampilkan: **Rata-rata: 82.0**. Ingat tanda kurungnya!",
          codeChecks: [{ pattern: "rata\\s*=\\s*\\(\\s*nilai1\\s*\\+\\s*nilai2\\s*\\+\\s*nilai3\\s*\\)\\s*/\\s*3", message: "rata = (nilai1 + nilai2 + nilai3) / 3" }],
          hints: ["Tanpa kurung, hanya nilai3 yang dibagi 3.", "rata = (nilai1 + nilai2 + nilai3) / 3"],
          solution: py(`
nilai1 = 80
nilai2 = 90
nilai3 = 76
print("Jumlah:", nilai1 + nilai2 + nilai3)
rata = (nilai1 + nilai2 + nilai3) / 3
print("Rata-rata:", rata)
`),
        },
        {
          title: "Nilai keempat",
          instructions: "Ada ulangan keempat dengan nilai **94**. Tambahkan `nilai4 = 94` di bawah `nilai3`, lalu ubah jumlah dan rata-ratanya supaya ikut menghitung `nilai4` (dibagi 4).",
          codeChecks: [{ pattern: "\\)\\s*/\\s*4", message: "Rata-rata empat nilai dibagi 4." }],
          solution: py(`
nilai1 = 80
nilai2 = 90
nilai3 = 76
nilai4 = 94
print("Jumlah:", nilai1 + nilai2 + nilai3 + nilai4)
rata = (nilai1 + nilai2 + nilai3 + nilai4) / 4
print("Rata-rata:", rata)
`),
        },
        {
          title: "Dua nilai pertama",
          instructions: "Tambahkan baris yang menampilkan rata-rata **dua nilai pertama** saja: **Rata-rata 1 dan 2: 85.0**.",
          codeChecks: [{ pattern: "\\(\\s*nilai1\\s*\\+\\s*nilai2\\s*\\)\\s*/\\s*2", message: "(nilai1 + nilai2) / 2" }],
          solution: py(`
nilai1 = 80
nilai2 = 90
nilai3 = 76
nilai4 = 94
print("Jumlah:", nilai1 + nilai2 + nilai3 + nilai4)
rata = (nilai1 + nilai2 + nilai3 + nilai4) / 4
print("Rata-rata:", rata)
print("Rata-rata 1 dan 2:", (nilai1 + nilai2) / 2)
`),
        },
        {
          title: "Skor maksimal",
          instructions: "Skor maksimal ujian ini adalah 10 pangkat 2. Tampilkan dengan operator pangkat: **Skor maksimal: 100**.",
          codeChecks: [{ pattern: "10\\s*\\*\\*\\s*2", message: "Pakai operator pangkat: 10 ** 2." }],
          solution: py(`
nilai1 = 80
nilai2 = 90
nilai3 = 76
nilai4 = 94
print("Jumlah:", nilai1 + nilai2 + nilai3 + nilai4)
rata = (nilai1 + nilai2 + nilai3 + nilai4) / 4
print("Rata-rata:", rata)
print("Rata-rata 1 dan 2:", (nilai1 + nilai2) / 2)
print("Skor maksimal:", 10 ** 2)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Rata-rata tanpa tanda kurung",
      code: py(`
total = 70 + 80 + 90 / 3
print(total)
`),
      explain: "Pembagian dikerjakan sebelum penjumlahan, jadi hanya 90 yang dibagi 3. Hasilnya 180.0, bukan 80.0.",
      fix: py(`
total = (70 + 80 + 90) / 3
print(total)
`),
    },
    {
      kind: "mistake",
      title: "Memakai `^` untuk pangkat",
      code: py(`
print(2 ^ 3)
`),
      explain: "Di Python, `^` bukan pangkat. Ia operator lain (yang jarang dipakai pemula), jadi hasilnya 1, tanpa error. Pangkat ditulis `**`.",
      fix: py(`
print(2 ** 3)
`),
    },
    {
      kind: "mistake",
      title: "Lupa tanda kali sebelum kurung",
      code: py(`
x = 4
print(2(x + 1))
`),
      explain: "Di matematika, `2(x + 1)` artinya 2 kali (x + 1). Python tidak mengerti tulisan itu: tanda kali harus ditulis.",
      fix: py(`
x = 4
print(2 * (x + 1))
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Celsius ke Fahrenheit",
      task: "Rumusnya: F = C × 9 / 5 + 32. Simpan `celsius = 30`, hitung `fahrenheit`, lalu tampilkan seperti target.",
      starterCode: "celsius = 30\n",
      solution: py(`
celsius = 30
fahrenheit = celsius * 9 / 5 + 32
print(celsius, "C =", fahrenheit, "F")
`),
    },
    {
      kind: "try",
      title: "Luas lingkaran",
      task: "Luas lingkaran = 22/7 × r². Hitung luas lingkaran berjari-jari 7 memakai operator pangkat untuk r², lalu tampilkan seperti target.",
      starterCode: "r = 7\n",
      solution: py(`
r = 7
luas = 22 / 7 * r ** 2
print("Luas:", luas)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `**` adalah pangkat: `2 ** 3` → 8.",
      "- Urutan: kurung → pangkat → kali/bagi → tambah/kurang. Setingkat: dari kiri ke kanan.",
      "- Rata-rata butuh kurung: `(a + b + c) / 3`.",
      "- `^` bukan pangkat, dan tanda kali sebelum kurung harus ditulis: `2 * (x + 1)`.",
      "",
      "Berikutnya: pembagian bulat dan sisa bagi."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
print(2 + 3 * 4)
`),
      options: ["14", "20", "24", "9"],
      hints: ["Perkalian dikerjakan sebelum penjumlahan."],
      explanation: "3 × 4 = 12 dulu, lalu 2 + 12 = 14.",
    },
    {
      kind: "output",
      code: py(`
print((2 + 3) * 4)
`),
      options: ["20", "14", "24", "9"],
      hints: ["Tanda kurung dikerjakan paling dulu."],
      explanation: "Kurung dulu: 5, lalu 5 × 4 = 20.",
    },
    {
      kind: "output",
      code: py(`
print(3 ** 2)
`),
      options: ["9", "6", "5", "32"],
      hints: ["`**` artinya pangkat."],
      explanation: "3 pangkat 2 = 3 × 3 = 9.",
    },
    {
      kind: "output",
      code: py(`
print(10 - 4 - 3)
`),
      options: ["3", "9", "17", "-3"],
      hints: ["Operator yang setingkat dikerjakan dari kiri ke kanan."],
      explanation: "Dari kiri: 10 - 4 = 6, lalu 6 - 3 = 3.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi dengan tanda kurung supaya output-nya `9`.",
      code: "print([___]1 + 2[___] * 3)",
      answers: [["("], [")"]],
      hints: ["Tanpa kurung, hasilnya 1 + 6 = 7.", "Penjumlahan harus dikerjakan dulu."],
      explanation: "`(1 + 2) * 3` = 3 × 3 = 9.",
    },
    {
      kind: "choice",
      prompt: "Pada `6 + 4 / 2`, bagian mana yang dihitung pertama?",
      options: ["`4 / 2`", "`6 + 4`", "Dari kiri ke kanan, jadi `6 + 4`", "Semuanya bersamaan"],
      answer: 0,
      hints: ["Bagi lebih tinggi tingkatnya daripada tambah."],
      explanation: "Pembagian dikerjakan dulu: 4 / 2 = 2.0, lalu 6 + 2.0 = 8.0.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print(20 - 3 * 4)
`),
      options: ["8", "68", "13", "-52"],
      explanation: "3 × 4 = 12 dulu, lalu 20 - 12 = 8.",
    },
    {
      kind: "typed",
      code: py(`
print((20 - 3) * 4)
`),
      explanation: "Kurung dulu: 17, lalu 17 × 4 = 68.",
    },
    {
      kind: "output",
      code: py(`
print(2 ** 3 * 2)
`),
      options: ["16", "64", "12", "10"],
      explanation: "Pangkat dulu: 2 ** 3 = 8, lalu 8 × 2 = 16.",
    },
    {
      kind: "output",
      code: py(`
print(8 / 2 * 4)
`),
      options: ["16.0", "1.0", "16", "1"],
      explanation: "Setingkat, dari kiri: 8 / 2 = 4.0, lalu 4.0 × 4 = 16.0.",
    },
    {
      kind: "output",
      code: py(`
print(2 ^ 3)
`),
      options: ["1", "8", "6", ERROR],
      explanation: "`^` bukan pangkat di Python. Ia operator lain, dan untuk 2 dan 3 hasilnya 1. Pangkat ditulis `**`.",
    },
    {
      kind: "vars",
      code: py(`
a = 3
b = a ** 2 + a
c = (b - a) / a
`),
      vars: ["b", "c"],
      explanation: "b = 9 + 3 = 12. c = (12 - 3) / 3 = 3.0.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan rata-rata 70, 80 dan 90, yaitu `80.0`. Satu baris salah. Baris yang mana?",
      code: py(`
a = 70
b = 80
c = 90
rata = a + b + c / 3
print(rata)
`),
      wrongLine: 4,
      fixed: "rata = (a + b + c) / 3",
      explanation: "Tanpa kurung, hanya `c` yang dibagi 3.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua ekspresi yang hasilnya 20.",
      options: ["`(2 + 3) * 4`", "`2 + 3 * 4`", "`4 * 5`", "`2 ** 2 * 5`"],
      answer: [0, 2, 3],
      explanation: "`2 + 3 * 4` = 14. Yang lain: 5 × 4, 4 × 5, dan 4 × 5.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `25`.",
      code: "print(5 [___] 2)",
      answers: [["**"]],
      explanation: "5 pangkat 2 = 25.",
    },
    {
      kind: "fix",
      prompt: "Rumus suhu: F = C × 9 / 5 + 32. Untuk 25 °C, hasilnya harus:\n\n```text\n77.0\n```\n\nPerbaiki rumus di program ini.",
      starter: py(`
celsius = 25
fahrenheit = celsius + 32 * 9 / 5
print(fahrenheit)
`) + "\n",
      solution: py(`
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
print(fahrenheit)
`),
      explanation: "Kalikan celsius dengan 9 / 5 dulu, baru tambah 32.",
    },
    {
      kind: "write",
      prompt: "Simpan `sisi = 12`, lalu hitung luas persegi memakai operator pangkat dan tampilkan:\n\n```text\nLuas: 144\n```",
      solution: py(`
sisi = 12
print("Luas:", sisi ** 2)
`),
      explanation: "Luas persegi = sisi pangkat 2: `sisi ** 2`.",
    },
    {
      kind: "write",
      prompt: "Nilai tiga kuis adalah 85, 90 dan 77. Simpan di variabel, lalu tampilkan rata-ratanya:\n\n```text\nRata-rata: 84.0\n```",
      solution: py(`
kuis1 = 85
kuis2 = 90
kuis3 = 77
print("Rata-rata:", (kuis1 + kuis2 + kuis3) / 3)
`),
      explanation: "Jumlahkan di dalam kurung, baru dibagi 3.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Pembagian Bulat dan Sisa: // dan %",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Ada 17 permen untuk 5 anak. Setiap anak dapat berapa, dan sisa berapa? `17 / 5` memberi 3.4, padahal permen tidak bisa dipotong. Untuk masalah seperti ini, Python punya dua operator khusus.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `//`: pembagian bulat (berapa kali muat)",
      "- `%`: sisa bagi",
      "- memakainya untuk jam dan menit, genap dan ganjil, dan angka terakhir"
    ),
    md(
      "## `//` dan `%`",
      "",
      "- `17 // 5` → **3**: setiap anak dapat 3 permen (bagian desimalnya dibuang).",
      "- `17 % 5` → **2**: sisa 2 permen.",
      "",
      "Ingat cara membagi bersusun di SD: `//` adalah hasil baginya, `%` adalah sisanya."
    ),
    { kind: "example", code: py(`
permen = 17
anak = 5
print("Tiap anak:", permen // anak)
print("Sisa:", permen % anak)
print("Dibagi biasa:", permen / anak)
`) },
    md(
      "Kalau dibagi habis, sisanya 0:"
    ),
    { kind: "example", code: py(`
print(20 // 5)
print(20 % 5)
`) },
    md(
      "## Jam dan menit",
      "",
      "Sebuah film berdurasi 135 menit. Berapa jam dan berapa menit? Satu jam = 60 menit, jadi:"
    ),
    { kind: "example", code: py(`
durasi = 135
print(durasi // 60, "jam", durasi % 60, "menit")
`) },
    md(
      "## Genap atau ganjil",
      "",
      "Bilangan genap habis dibagi 2, jadi **`n % 2` bernilai 0 untuk genap dan 1 untuk ganjil**. Ini akan sangat berguna saat belajar `if`."
    ),
    { kind: "example", code: py(`
print(14 % 2)
print(15 % 2)
`) },
    md(
      "## Angka terakhir",
      "",
      "`% 10` memberi angka paling belakang, dan `// 10` membuang angka paling belakang."
    ),
    { kind: "example", code: py(`
tahun = 2024
print(tahun % 10)
print(tahun // 10)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
detik = 200
menit = detik // 60
sisa = detik % 60
print(menit, "menit", sisa, "detik")
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["3 menit 20 detik", "3.33 menit 20 detik", "3 menit 2 detik", "20 menit 3 detik"],
        explanation: "60 muat 3 kali di 200 (180), sisanya 20.",
      },
      notes: {
        2: "200 // 60 = 3 (3 × 60 = 180, tidak sampai 4 × 60).",
        3: "200 % 60 = 200 - 180 = 20.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Bagi kelereng",
      intro: GUIDED_TAIL,
      starterCode: py(`
kelereng = 23
anak = 4
`) + "\n",
      steps: [
        {
          title: "Bagian tiap anak",
          instructions: "Tampilkan berapa kelereng yang didapat tiap anak (kelereng utuh): **Tiap anak: 5**.",
          codeChecks: [{ pattern: "kelereng\\s*//\\s*anak", message: "Pakai pembagian bulat: kelereng // anak." }],
          hints: ["Pembagian bulat ditulis dengan dua garis miring."],
          solution: py(`
kelereng = 23
anak = 4
print("Tiap anak:", kelereng // anak)
`),
        },
        {
          title: "Sisanya",
          instructions: "Tampilkan sisa kelerengnya: **Sisa: 3**.",
          codeChecks: [{ pattern: "kelereng\\s*%\\s*anak", message: "Pakai sisa bagi: kelereng % anak." }],
          solution: py(`
kelereng = 23
anak = 4
print("Tiap anak:", kelereng // anak)
print("Sisa:", kelereng % anak)
`),
        },
        {
          title: "Kelereng bertambah",
          instructions: "Ternyata ada **30** kelereng. Ubah baris pertama saja.",
          codeChecks: [{ pattern: "^kelereng\\s*=\\s*30", message: "Ubah menjadi kelereng = 30." }],
          solution: py(`
kelereng = 30
anak = 4
print("Tiap anak:", kelereng // anak)
print("Sisa:", kelereng % anak)
`),
        },
        {
          title: "Anak bertambah",
          instructions: "Satu teman lagi ikut, jadi ada **5** anak. Ubah barisnya, lalu lihat: sekarang tidak ada sisa.",
          codeChecks: [{ pattern: "^anak\\s*=\\s*5", message: "Ubah menjadi anak = 5." }],
          solution: py(`
kelereng = 30
anak = 5
print("Tiap anak:", kelereng // anak)
print("Sisa:", kelereng % anak)
`),
        },
        {
          title: "Bandingkan dengan /",
          instructions: "Tambahkan `print(\"Dibagi biasa:\", kelereng / anak)` di paling bawah, untuk melihat beda `/` dan `//`.",
          solution: py(`
kelereng = 30
anak = 5
print("Tiap anak:", kelereng // anak)
print("Sisa:", kelereng % anak)
print("Dibagi biasa:", kelereng / anak)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Memakai `/` untuk barang yang tidak bisa dipotong",
      code: py(`
bola = 23
tim = 4
print("Bola per tim:", bola / tim)
`),
      explain: "Tidak ada error, tapi tidak masuk akal: bola tidak bisa dibagi menjadi 5.75. Untuk jumlah utuh, pakai `//`.",
      fix: py(`
bola = 23
tim = 4
print("Bola per tim:", bola // tim)
`),
    },
    {
      kind: "mistake",
      title: "`//` dan `%` tertukar",
      code: py(`
menit = 75
print(menit % 60, "jam", menit // 60, "menit")
`),
      explain: "Hasilnya *15 jam 1 menit*. `//` memberi berapa jam penuh, `%` memberi sisa menitnya.",
      fix: py(`
menit = 75
print(menit // 60, "jam", menit % 60, "menit")
`),
    },
    {
      kind: "mistake",
      title: "Sisa bagi dengan nol",
      code: py(`
print(10 % 0)
`),
      explain: "Seperti `/`, `//` dan `%` juga tidak bisa membagi dengan nol.",
      fix: py(`
print(10 % 3)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Uang koin",
      task: "Kamu punya 1750 rupiah dalam koin 500. Tampilkan berapa koin 500 yang bisa didapat, dan sisa uangnya, seperti target.",
      starterCode: "uang = 1750\n",
      solution: py(`
uang = 1750
print("Koin 500:", uang // 500)
print("Sisa:", uang % 500)
`),
    },
    {
      kind: "try",
      title: "Hari dan minggu",
      task: "Liburan sekolah berlangsung 45 hari. Tampilkan berapa minggu dan berapa hari itu, seperti target.",
      starterCode: "hari = 45\n",
      solution: py(`
hari = 45
print(hari // 7, "minggu", hari % 7, "hari")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `a // b`: pembagian bulat, bagian desimalnya dibuang (`17 // 5` → 3).",
      "- `a % b`: sisa bagi (`17 % 5` → 2).",
      "- Jam dan menit: `menit // 60` dan `menit % 60`.",
      "- `n % 2` → 0 kalau genap, 1 kalau ganjil. `n % 10` → angka terakhir.",
      "",
      "Berikutnya: cara singkat mengubah isi variabel."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
print(17 // 5)
`),
      options: ["3", "3.4", "2", "4"],
      hints: ["`//` artinya berapa kali 5 muat di 17."],
      explanation: "5 muat 3 kali di 17 (15), jadi 17 // 5 = 3.",
    },
    {
      kind: "output",
      code: py(`
print(17 % 5)
`),
      options: ["2", "3", "3.4", "0"],
      hints: ["`%` adalah sisa bagi.", "17 - 15 = ?"],
      explanation: "17 dibagi 5 adalah 3 sisa 2.",
    },
    {
      kind: "output",
      code: py(`
print(10 % 2)
`),
      options: ["0", "5", "2", "1"],
      hints: ["10 habis dibagi 2."],
      explanation: "10 habis dibagi 2, jadi sisanya 0.",
    },
    {
      kind: "output",
      code: py(`
print(7 / 2, 7 // 2)
`),
      options: ["3.5 3", "3.5 3.5", "3 3", "3.5 4"],
      hints: ["`/` adalah pembagian biasa.", "`//` membuang bagian desimalnya."],
      explanation: "7 / 2 = 3.5, sedangkan 7 // 2 = 3.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `4`.",
      code: "print(25 [___] 7)",
      answers: [["%"]],
      hints: ["25 // 7 = 3. Bukan itu.", "25 dibagi 7 adalah 3 sisa berapa?"],
      explanation: "25 = 3 × 7 + 4, jadi sisanya `25 % 7` = 4.",
    },
    {
      kind: "choice",
      prompt: "Bagaimana cara mengetahui bahwa `n` adalah bilangan genap?",
      options: ["`n % 2` hasilnya 0", "`n // 2` hasilnya 0", "`n / 2` hasilnya 0", "`n % 2` hasilnya 2"],
      answer: 0,
      hints: ["Bilangan genap habis dibagi 2.", "Habis dibagi artinya sisanya 0."],
      explanation: "Bilangan genap habis dibagi 2, jadi sisa baginya `n % 2` adalah 0.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print(100 // 7)
`),
      options: ["14", "14.28", "2", "15"],
      explanation: "7 × 14 = 98, jadi 7 muat 14 kali di 100.",
    },
    {
      kind: "output",
      code: py(`
print(100 % 7)
`),
      options: ["2", "14", "0", "7"],
      explanation: "100 - 98 = 2.",
    },
    {
      kind: "typed",
      code: py(`
print(9 % 4, 9 // 4)
`),
      explanation: "9 = 2 × 4 + 1. Sisanya 1, hasil bagi bulatnya 2.",
    },
    {
      kind: "vars",
      code: py(`
total_menit = 200
jam = total_menit // 60
menit = total_menit % 60
`),
      vars: ["jam", "menit"],
      explanation: "200 menit = 3 jam (180 menit) sisa 20 menit.",
    },
    {
      kind: "output",
      code: py(`
print(7 % 10)
`),
      options: ["7", "0", "3", "0.7"],
      explanation: "10 tidak muat di 7 (0 kali), jadi seluruh 7 adalah sisanya.",
    },
    {
      kind: "output",
      code: py(`
print(2024 % 10)
`),
      options: ["4", "202", "202.4", "24"],
      explanation: "`% 10` memberi angka paling belakang: 4.",
    },
    {
      kind: "error",
      code: py(`
print(5 % 0)
`),
      options: ["ZeroDivisionError", "SyntaxError", "TypeError", "ValueError"],
      explanation: "Sisa bagi dengan nol juga tidak mungkin: `ZeroDivisionError`.",
    },
    {
      kind: "mistake",
      prompt: "Ada 29 permen untuk 6 anak. Program ini seharusnya menampilkan `Tiap anak: 4` dan `Sisa: 5`. Satu baris salah. Baris yang mana?",
      code: py(`
permen = 29
anak = 6
print("Tiap anak:", permen % anak)
print("Sisa:", permen % anak)
`),
      wrongLine: 3,
      fixed: 'print("Tiap anak:", permen // anak)',
      explanation: "Bagian tiap anak adalah hasil bagi bulat, jadi pakai `//`.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua ekspresi yang hasilnya 0.",
      options: ["`12 % 3`", "`12 % 5`", "`10 // 20`", "`0 % 4`"],
      answer: [0, 2, 3],
      explanation: "12 habis dibagi 3, 20 tidak muat di 10, dan 0 dibagi apa pun sisanya 0. `12 % 5` = 2.",
    },
    {
      kind: "blanks",
      prompt: "Satu jam = 3600 detik. Lengkapi supaya program menampilkan berapa jam penuh dalam 3725 detik, yaitu `1`.",
      code: "detik = 3725\njam = detik [___] 3600\nprint(jam)",
      answers: [["//"]],
      explanation: "Jam penuh adalah hasil bagi bulat: `3725 // 3600` = 1.",
    },
    {
      kind: "write",
      prompt: "Ada 50 siswa yang dibagi ke kelompok berisi 6 orang. Simpan angkanya di variabel, lalu tampilkan:\n\n```text\nKelompok penuh: 8\nSisa siswa: 2\n```",
      solution: py(`
siswa = 50
per_kelompok = 6
print("Kelompok penuh:", siswa // per_kelompok)
print("Sisa siswa:", siswa % per_kelompok)
`),
      explanation: "`//` memberi jumlah kelompok penuh, `%` memberi sisanya.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya mengubah 45 hari menjadi minggu dan hari:\n\n```text\n6 minggu 3 hari\n```\n\nPerbaiki operatornya.",
      starter: py(`
hari = 45
minggu = hari / 7
sisa = hari // 7
print(minggu, "minggu", sisa, "hari")
`) + "\n",
      solution: py(`
hari = 45
minggu = hari // 7
sisa = hari % 7
print(minggu, "minggu", sisa, "hari")
`),
      explanation: "Minggu penuh adalah `hari // 7`, dan sisa harinya `hari % 7`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Operator Penugasan: += -= *=",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Kamu sudah sering menulis `skor = skor + 5`. Baris seperti ini sangat sering muncul, sampai Python menyediakan cara singkatnya: `skor += 5`. Kodenya lebih pendek dan lebih jarang salah ketik.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `+=`, `-=`, `*=`, `/=`, `//=`, `%=`",
      "- memakainya untuk skor, nyawa, dan tabungan",
      "- jebakan `=+`"
    ),
    md(
      "## Cara singkat",
      "",
      "| Singkat | Sama dengan |",
      "|---|---|",
      "| `x += 5` | `x = x + 5` |",
      "| `x -= 5` | `x = x - 5` |",
      "| `x *= 5` | `x = x * 5` |",
      "| `x /= 5` | `x = x / 5` |",
      "| `x //= 5` | `x = x // 5` |",
      "| `x %= 5` | `x = x % 5` |",
      "",
      "Tanda operatornya selalu **di depan** `=`, tanpa spasi di antaranya."
    ),
    { kind: "example", code: py(`
skor = 10
skor += 5
print(skor)
skor -= 3
print(skor)
skor *= 2
print(skor)
`) },
    md(
      "Variabelnya harus sudah ada sebelum memakai `+=`, karena Python perlu isi lamanya.",
      "",
      "## Contoh: game sederhana"
    ),
    { kind: "example", code: py(`
nyawa = 3
koin = 0
koin += 10
nyawa -= 1
koin += 10
print("Koin:", koin)
print("Nyawa:", nyawa)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
poin = 10
poin += 5
poin *= 2
poin -= 4
print(poin)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["26", "21", "30", "11"],
        explanation: "10 + 5 = 15, lalu 15 × 2 = 30, lalu 30 - 4 = 26.",
      },
      notes: {
        2: "poin = poin + 5 → 15",
        3: "poin = poin * 2 → 30",
        4: "poin = poin - 4 → 26",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Petualangan kecil",
      intro: GUIDED_TAIL,
      starterCode: py(`
skor = 0
nyawa = 3
print("Skor:", skor, "Nyawa:", nyawa)
`) + "\n",
      steps: [
        {
          title: "Dapat koin",
          instructions: "Pemain mendapat 10 poin. Di bawah program, tambahkan `skor` dengan 10 memakai `+=`, lalu tampilkan lagi dengan baris print yang sama.",
          codeChecks: [{ pattern: "skor\\s*\\+=\\s*10", message: "Pakai cara singkat: skor += 10" }],
          hints: ["skor += 10", "Lalu salin baris print-nya ke bawah."],
          solution: py(`
skor = 0
nyawa = 3
print("Skor:", skor, "Nyawa:", nyawa)
skor += 10
print("Skor:", skor, "Nyawa:", nyawa)
`),
        },
        {
          title: "Kena musuh",
          instructions: "Pemain terkena musuh. Kurangi `nyawa` dengan 1 memakai `-=`, lalu tampilkan lagi.",
          codeChecks: [{ pattern: "nyawa\\s*-=\\s*1", message: "Pakai nyawa -= 1" }],
          solution: py(`
skor = 0
nyawa = 3
print("Skor:", skor, "Nyawa:", nyawa)
skor += 10
print("Skor:", skor, "Nyawa:", nyawa)
nyawa -= 1
print("Skor:", skor, "Nyawa:", nyawa)
`),
        },
        {
          title: "Bonus ganda",
          instructions: "Pemain menemukan bintang: skornya dikali 2. Pakai `*=`, lalu tampilkan lagi.",
          codeChecks: [{ pattern: "skor\\s*\\*=\\s*2", message: "Pakai skor *= 2" }],
          solution: py(`
skor = 0
nyawa = 3
print("Skor:", skor, "Nyawa:", nyawa)
skor += 10
print("Skor:", skor, "Nyawa:", nyawa)
nyawa -= 1
print("Skor:", skor, "Nyawa:", nyawa)
skor *= 2
print("Skor:", skor, "Nyawa:", nyawa)
`),
        },
        {
          title: "Koin terakhir",
          instructions: "Tambahkan 5 poin lagi dengan `+=`, lalu tampilkan lagi.",
          codeChecks: [{ pattern: "skor\\s*\\+=\\s*5", message: "Pakai skor += 5" }],
          solution: py(`
skor = 0
nyawa = 3
print("Skor:", skor, "Nyawa:", nyawa)
skor += 10
print("Skor:", skor, "Nyawa:", nyawa)
nyawa -= 1
print("Skor:", skor, "Nyawa:", nyawa)
skor *= 2
print("Skor:", skor, "Nyawa:", nyawa)
skor += 5
print("Skor:", skor, "Nyawa:", nyawa)
`),
        },
        {
          title: "Skor per nyawa",
          instructions: "Di akhir, tampilkan skor dibagi sisa nyawa: `print(\"Skor per nyawa:\", skor / nyawa)`.",
          solution: py(`
skor = 0
nyawa = 3
print("Skor:", skor, "Nyawa:", nyawa)
skor += 10
print("Skor:", skor, "Nyawa:", nyawa)
nyawa -= 1
print("Skor:", skor, "Nyawa:", nyawa)
skor *= 2
print("Skor:", skor, "Nyawa:", nyawa)
skor += 5
print("Skor:", skor, "Nyawa:", nyawa)
print("Skor per nyawa:", skor / nyawa)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Tertukar: `=+` bukan `+=`",
      code: py(`
skor = 10
skor =+ 5
print(skor)
`),
      explain: "Tidak ada error! `skor =+ 5` dibaca Python sebagai `skor = +5`, yaitu *simpan 5 ke skor*. Isi lamanya hilang. Operatornya harus di depan: `+=`.",
      fix: py(`
skor = 10
skor += 5
print(skor)
`),
    },
    {
      kind: "mistake",
      title: "`+=` pada variabel yang belum ada",
      code: py(`
total += 5
print(total)
`),
      explain: "`total += 5` artinya `total = total + 5`, padahal `total` belum punya isi. Buat dulu, misalnya `total = 0`.",
      fix: py(`
total = 0
total += 5
print(total)
`),
    },
    {
      kind: "mistake",
      title: "Spasi di tengah operator",
      code: py(`
koin = 3
koin + = 2
print(koin)
`),
      explain: "`+=` adalah satu operator, jadi `+` dan `=` harus menempel.",
      fix: py(`
koin = 3
koin += 2
print(koin)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Tabungan mingguan",
      task: "Mulai dari `tabungan = 20000`. Setiap minggu kamu menabung 10000. Pakai `+=` dan tampilkan tabunganmu setelah minggu 1, 2 dan 3, seperti target.",
      starterCode: "tabungan = 20000\n",
      solution: py(`
tabungan = 20000
tabungan += 10000
print("Minggu 1:", tabungan)
tabungan += 10000
print("Minggu 2:", tabungan)
tabungan += 10000
print("Minggu 3:", tabungan)
`),
    },
    {
      kind: "try",
      title: "Bakteri membelah",
      task: "Satu bakteri membelah menjadi dua setiap jam. Mulai dari `bakteri = 1`, pakai `*=` dan tampilkan jumlahnya setelah jam 1, 2, 3 dan 4.",
      starterCode: "bakteri = 1\n",
      solution: py(`
bakteri = 1
bakteri *= 2
print("Jam 1:", bakteri)
bakteri *= 2
print("Jam 2:", bakteri)
bakteri *= 2
print("Jam 3:", bakteri)
bakteri *= 2
print("Jam 4:", bakteri)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `x += 5` sama dengan `x = x + 5`. Begitu juga `-=`, `*=`, `/=`, `//=`, `%=`.",
      "- Variabelnya harus sudah ada sebelum memakai `+=`.",
      "- Awas `=+`: itu bukan `+=`, melainkan menyimpan nilai baru.",
      "",
      "Berikutnya: operator `+` dan `*` pada teks."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
x = 5
x += 3
print(x)
`),
      options: ["8", "3", "5", "53"],
      hints: ["`x += 3` sama dengan `x = x + 3`."],
      explanation: "5 + 3 = 8.",
    },
    {
      kind: "output",
      code: py(`
y = 10
y -= 4
print(y)
`),
      options: ["6", "4", "14", "-4"],
      hints: ["`y -= 4` sama dengan `y = y - 4`."],
      explanation: "10 - 4 = 6.",
    },
    {
      kind: "output",
      code: py(`
z = 3
z *= 3
print(z)
`),
      options: ["9", "6", "3", "27"],
      hints: ["`z *= 3` sama dengan `z = z * 3`."],
      explanation: "3 × 3 = 9.",
    },
    {
      kind: "choice",
      prompt: "`n += 2` sama artinya dengan …",
      options: ["`n = n + 2`", "`n = 2`", "`n = +2`", "`n + 2`"],
      answer: 0,
      hints: ["Isi lama n dipakai, lalu ditambah 2."],
      explanation: "`+=` menambahkan ke isi yang lama dan menyimpannya lagi.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `12`.",
      code: "poin = 4\npoin [___] 3\nprint(poin)",
      answers: [["*="]],
      hints: ["Dari 4 menjadi 12 dengan angka 3.", "4 × 3 = 12, pakai cara singkat."],
      explanation: "`poin *= 3` → 4 × 3 = 12.",
    },
    {
      kind: "output",
      code: py(`
a = 10
a /= 4
print(a)
`),
      options: ["2.5", "2", "6", "40"],
      hints: ["`/=` membagi dengan `/` biasa.", "Hasil `/` selalu desimal."],
      explanation: "10 / 4 = 2.5.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
skor = 0
skor += 10
skor += 10
skor -= 5
print(skor)
`),
      options: ["15", "25", "20", "5"],
      explanation: "0 → 10 → 20 → 15.",
    },
    {
      kind: "vars",
      code: py(`
a = 2
a *= 5
a += 1
b = a
b //= 2
`),
      vars: ["a", "b"],
      explanation: "a: 2 → 10 → 11. b mendapat salinan 11, lalu 11 // 2 = 5.",
    },
    {
      kind: "output",
      code: py(`
x = 5
x =+ 3
print(x)
`),
      options: ["3", "8", ERROR, "5"],
      explanation: "`x =+ 3` dibaca `x = +3`, jadi `x` diganti menjadi 3.",
    },
    {
      kind: "error",
      code: py(`
total += 5
print(total)
`),
      options: ["NameError", "SyntaxError", "TypeError", "ValueError"],
      explanation: "`total` belum dibuat, jadi isi lamanya tidak ada: `NameError`.",
    },
    {
      kind: "typed",
      code: py(`
n = 7
n %= 4
print(n)
`),
      explanation: "`n %= 4` → 7 % 4 = 3.",
    },
    {
      kind: "output",
      code: py(`
harga = 10000
harga -= 2500
harga *= 2
print(harga)
`),
      options: ["15000", "5000", "17500", "20000"],
      explanation: "10000 - 2500 = 7500, lalu × 2 = 15000.",
    },
    {
      kind: "mistake",
      prompt: "Nyawa mula-mula 3, lalu berkurang satu. Program ini seharusnya menampilkan `Nyawa: 2`. Satu baris salah. Baris yang mana?",
      code: py(`
nyawa = 3
nyawa =- 1
print("Nyawa:", nyawa)
`),
      wrongLine: 2,
      fixed: "nyawa -= 1",
      explanation: "`nyawa =- 1` menyimpan -1. Yang benar `nyawa -= 1`.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `3000`.",
      lines: ["uang = 1000", "uang += 500", "uang *= 2", "print(uang)"],
      distractors: ["print(uang + 500)"],
      explanation: "1000 + 500 = 1500, lalu × 2 = 3000. Kalau dikali dulu, hasilnya 2500. `print(uang + 500)` tidak dibutuhkan.",
    },
    {
      kind: "multi",
      prompt: "Mulai dari `x = 10`. Pilih semua baris yang membuat `x` menjadi 20.",
      options: ["`x += 10`", "`x *= 2`", "`x =+ 10`", "`x = x * 2`"],
      answer: [0, 1, 3],
      explanation: "`x =+ 10` menyimpan 10, jadi `x` tetap 10.",
    },
    {
      kind: "fix",
      prompt: "Bakteri ini membelah tiga kali, jadi jumlahnya harus:\n\n```text\nBakteri: 8\n```\n\nPerbaiki programnya.",
      starter: py(`
bakteri = 1
bakteri * 2
bakteri * 2
bakteri * 2
print("Bakteri:", bakteri)
`) + "\n",
      solution: py(`
bakteri = 1
bakteri *= 2
bakteri *= 2
bakteri *= 2
print("Bakteri:", bakteri)
`),
      explanation: "`bakteri * 2` tidak menyimpan hasilnya. Pakai `bakteri *= 2`.",
    },
    {
      kind: "write",
      prompt: "Mulai dari `tabungan = 50000`. Setiap minggu ditambah 15000. Pakai `+=` dan tampilkan:\n\n```text\nMinggu 1: 65000\nMinggu 2: 80000\nMinggu 3: 95000\n```",
      solution: py(`
tabungan = 50000
tabungan += 15000
print("Minggu 1:", tabungan)
tabungan += 15000
print("Minggu 2:", tabungan)
tabungan += 15000
print("Minggu 3:", tabungan)
`),
      explanation: "Polanya `tabungan += 15000` lalu `print()`, tiga kali.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `Level 2`.",
      code: 'level = 1\nlevel [___] 1\nprint("Level", level)',
      answers: [["+="]],
      explanation: "`level += 1` menaikkan level dari 1 menjadi 2.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Operator pada Teks: + dan *",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Operator tidak hanya untuk angka. Dengan `+` dan `*`, kamu bisa menyusun kalimat dari beberapa potongan teks, atau membuat garis dan pola untuk mempercantik tampilan program.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `+` menyambung teks",
      "- `*` mengulang teks",
      "- `+=` pada teks",
      "- operator yang tidak bisa dipakai pada teks"
    ),
    md(
      "## `+` menyambung",
      "",
      "Kamu sudah melihatnya di Bab 2: `+` di antara dua teks **menyambungnya**. Spasi tidak ditambahkan otomatis, jadi tulis sendiri di dalam tanda kutip."
    ),
    { kind: "example", code: py(`
nama = "Sari"
print("Halo" + nama)
print("Halo, " + nama + "!")
`) },
    md(
      "Angka harus diubah dulu dengan `str()` sebelum disambung:"
    ),
    { kind: "example", code: py(`
umur = 13
print("Umurku " + str(umur) + " tahun")
`) },
    md(
      "## `*` mengulang",
      "",
      "`teks * n` mengulang teks sebanyak `n` kali. Ini cara cepat membuat garis:"
    ),
    { kind: "example", code: py(`
print("ha" * 3)
print("=" * 20)
print("-" * 5 + " MENU " + "-" * 5)
`) },
    md(
      "Perhatikan bedanya angka dan teks:"
    ),
    { kind: "example", code: py(`
print(5 * 3)
print("5" * 3)
`) },
    md(
      "## `+=` pada teks",
      "",
      "`+=` juga bisa menyambung teks ke variabel yang sudah ada:"
    ),
    { kind: "example", code: py(`
kalimat = "Aku"
kalimat += " suka"
kalimat += " Python"
print(kalimat)
`) },
    md(
      "## Yang tidak bisa",
      "",
      "Teks tidak bisa dikurangi atau dibagi, dan teks hanya bisa dikali dengan **bilangan bulat**:"
    ),
    { kind: "crash", code: py(`
print("ha" * 2)
print("ha" * "2")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
garis = "=" * 8
judul = "MENU"
print(garis)
print("  " + judul)
print(garis)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["========\n  MENU\n========", "=8\n  MENU\n=8", "========\nMENU\n========", "= = = = = = = =\n  MENU\n= = = = = = = ="],
        explanation: "`\"=\" * 8` adalah delapan tanda sama dengan berderet. `\"  \" + judul` menaruh dua spasi di depan MENU.",
      },
      notes: {
        1: "garis berisi teks ========",
        4: "Dua spasi disambung dengan MENU.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kartu ucapan",
      intro: GUIDED_TAIL,
      starterCode: py(`
nama = "Sari"
umur = 13
`) + "\n",
      steps: [
        {
          title: "Garis atas",
          instructions: "Tampilkan garis berisi **20** bintang memakai `*`: `print(\"*\" * 20)`.",
          codeChecks: [{ pattern: "[\"']\\*[\"']\\s*\\*\\s*20", message: "Pakai \"*\" * 20, jangan diketik satu per satu." }],
          solution: py(`
nama = "Sari"
umur = 13
print("*" * 20)
`),
        },
        {
          title: "Ucapan",
          instructions: "Di bawahnya, tampilkan **Selamat ulang tahun, Sari!** memakai `+` dan variabel `nama`.",
          codeChecks: [{ pattern: "\\+\\s*nama\\s*\\+", message: "Sambung dengan + nama +." }],
          hints: ["\"Selamat ulang tahun, \" + nama + \"!\"", "Perhatikan spasi setelah koma."],
          solution: py(`
nama = "Sari"
umur = 13
print("*" * 20)
print("Selamat ulang tahun, " + nama + "!")
`),
        },
        {
          title: "Umur",
          instructions: "Tampilkan **Umurmu sekarang 13 tahun** memakai `+` dan `str(umur)`.",
          codeChecks: [{ pattern: "str\\(\\s*umur\\s*\\)", message: "Ubah umur menjadi teks dengan str(umur)." }],
          solution: py(`
nama = "Sari"
umur = 13
print("*" * 20)
print("Selamat ulang tahun, " + nama + "!")
print("Umurmu sekarang " + str(umur) + " tahun")
`),
        },
        {
          title: "Hore!",
          instructions: "Tampilkan **Hore! Hore! Hore!** memakai `\"Hore! \" * 3`.",
          codeChecks: [{ pattern: "\\*\\s*3", message: "Ulangi dengan * 3." }],
          solution: py(`
nama = "Sari"
umur = 13
print("*" * 20)
print("Selamat ulang tahun, " + nama + "!")
print("Umurmu sekarang " + str(umur) + " tahun")
print("Hore! " * 3)
`),
        },
        {
          title: "Garis bawah",
          instructions: "Tutup kartunya dengan garis 20 bintang lagi.",
          solution: py(`
nama = "Sari"
umur = 13
print("*" * 20)
print("Selamat ulang tahun, " + nama + "!")
print("Umurmu sekarang " + str(umur) + " tahun")
print("Hore! " * 3)
print("*" * 20)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa spasi saat menyambung",
      code: py(`
nama = "Budi"
print("Halo," + nama + "!")
`),
      explain: "Tidak ada error, tapi hasilnya *Halo,Budi!* tanpa spasi. `+` tidak menambahkan spasi, jadi tulis spasinya di dalam tanda kutip.",
      fix: py(`
nama = "Budi"
print("Halo, " + nama + "!")
`),
    },
    {
      kind: "mistake",
      title: "Mengulang dengan teks angka",
      code: py(`
print("-" * "10")
`),
      explain: "Jumlah ulangan harus berupa angka, bukan teks `\"10\"`.",
      fix: py(`
print("-" * 10)
`),
    },
    {
      kind: "mistake",
      title: "Mengurangi teks",
      code: py(`
print("bola" - "a")
`),
      explain: "Teks tidak bisa dikurangi. Python hanya mengenal `+` dan `*` untuk teks.",
      fix: py(`
print("bol" + "a")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Tangga bintang",
      task: "Pakai `*` untuk membuat tangga bintang seperti target, satu `print()` per baris.",
      starterCode: "# Tangga bintang\n",
      solution: py(`
print("*" * 1)
print("*" * 2)
print("*" * 3)
print("*" * 4)
`),
    },
    {
      kind: "try",
      title: "Papan skor",
      task: "Buat papan skor seperti target. Garisnya dibuat dengan `\"-\" * 16`, dan baris skor disambung dengan `+` dan `str()`.",
      starterCode: py(`
tim = "Garuda"
skor = 3
`) + "\n",
      solution: py(`
tim = "Garuda"
skor = 3
print("-" * 16)
print("Tim " + tim + ": " + str(skor))
print("-" * 16)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `+` menyambung teks. Spasi harus ditulis sendiri.",
      "- `*` mengulang teks: `\"ha\" * 3` → `hahaha`.",
      "- `+=` menyambung teks ke isi variabel.",
      "- Teks tidak bisa dikurangi atau dibagi, dan hanya bisa dikali bilangan bulat. Angka perlu `str()` untuk disambung.",
      "",
      "Selamat, Bab 3 selesai! Di Bab 4 kamu belajar menerima input dari pengguna dan menampilkan output dengan rapi."
    ),
  ],
};

const L5_PAIR: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "output",
      code: py(`
print("ha" * 3)
`),
      options: ["hahaha", "ha ha ha", "ha3", ERROR],
      hints: ["`*` pada teks artinya mengulang."],
      explanation: "\"ha\" diulang 3 kali tanpa spasi: hahaha.",
    },
    {
      kind: "output",
      code: py(`
print("5" * 3)
`),
      options: ["555", "15", "5 5 5", ERROR],
      hints: ["\"5\" bertanda kutip, jadi itu teks."],
      explanation: "Teks \"5\" diulang 3 kali: 555.",
    },
    {
      kind: "output",
      code: py(`
print("Halo" + "Sari")
`),
      options: ["HaloSari", "Halo Sari", "Halo+Sari", ERROR],
      hints: ["`+` menyambung teks apa adanya.", "Apakah ada spasi di dalam tanda kutip?"],
      explanation: "`+` tidak menambahkan spasi: HaloSari.",
    },
    {
      kind: "error",
      code: py(`
print("Nilai" * "2")
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      hints: ["Teks hanya bisa dikali dengan bilangan bulat.", "\"2\" adalah teks."],
      explanation: "Teks dikali teks tidak bisa: `TypeError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `-----`.",
      code: 'print("-" [___] 5)',
      answers: [["*"]],
      hints: ["Satu tanda - diulang 5 kali."],
      explanation: "`\"-\" * 5` mengulang tanda hubung 5 kali.",
    },
    {
      kind: "choice",
      prompt: "Apa hasil `3 * \"ab\"`?",
      options: ["`ababab`", "`ab3`", "`3ab`", "Error"],
      answer: 0,
      hints: ["Urutan angka dan teks pada `*` boleh dibalik."],
      explanation: "`3 * \"ab\"` sama dengan `\"ab\" * 3`: ababab.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print("ab" * 2 + "c")
`),
      options: ["ababc", "abcabc", "ab2c", ERROR],
      explanation: "`*` dikerjakan dulu: abab, lalu disambung c.",
    },
    {
      kind: "typed",
      code: py(`
print("=" * 8)
`),
      explanation: "Delapan tanda sama dengan berderet.",
    },
    {
      kind: "output",
      code: py(`
print("1" + "2" * 3)
`),
      options: ["1222", "121212", "7", ERROR],
      explanation: "`*` dikerjakan dulu: \"222\", lalu disambung di belakang \"1\": 1222.",
    },
    {
      kind: "error",
      code: py(`
print("abc" - "c")
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "Teks tidak bisa dikurangi: `TypeError`.",
    },
    {
      kind: "output",
      code: py(`
kata = "ya"
kata += "!"
kata *= 2
print(kata)
`),
      options: ["ya!ya!", "ya!", "yaya!", "ya!2"],
      explanation: "ya → ya! → ya!ya!",
    },
    {
      kind: "output",
      code: py(`
print(3 * "4")
`),
      options: ["444", "12", "34", ERROR],
      explanation: "\"4\" adalah teks, jadi diulang 3 kali: 444.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Halo, Sari!`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = "Sari"
print("Halo," + nama + "!")
`),
      wrongLine: 2,
      fixed: 'print("Halo, " + nama + "!")',
      explanation: "Spasi setelah koma terlupa, jadi yang tampil Halo,Sari!.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\n***\n##\n```",
      lines: ['simbol = "*"', "print(simbol * 3)", 'simbol = "#"', "print(simbol * 2)"],
      explanation: "Isi `simbol` dengan bintang dan cetak tiga, lalu ganti isinya dan cetak dua.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan `HaHaHa`.",
      options: ['`print("Ha" * 3)`', '`print("Ha" + "Ha" + "Ha")`', '`print("Ha" * "3")`', '`print(3 * "Ha")`'],
      answer: [0, 1, 3],
      explanation: "`\"Ha\" * \"3\"` menghasilkan `TypeError` karena jumlah ulangannya teks.",
    },
    {
      kind: "fix",
      prompt: "Program ini error. Perbaiki supaya output-nya:\n\n```text\nNilaiku: 90\n```",
      starter: py(`
nilai = 90
print("Nilaiku: " + nilai)
`) + "\n",
      solution: py(`
nilai = 90
print("Nilaiku: " + str(nilai))
`),
      explanation: "Angka harus diubah menjadi teks dengan `str()` sebelum disambung.",
    },
    {
      kind: "write",
      prompt: "Pakai `*` dan `+` untuk menampilkan kotak ini (baris tengah: satu #, tiga spasi, satu #):\n\n```text\n#####\n#   #\n#####\n```",
      solution: py(`
print("#" * 5)
print("#" + " " * 3 + "#")
print("#" * 5)
`),
      explanation: "Baris tengah: `\"#\" + \" \" * 3 + \"#\"`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya output-nya `Halo, Budi`.",
      code: 'nama = "Budi"\nprint("Halo, " [___] nama)',
      answers: [["+"]],
      explanation: "`+` menyambung \"Halo, \" dengan isi `nama`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB3: PyChapter = {
  chapterTitle: "Bab 3: Operator dan Ekspresi",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR, L5_PAIR],
};
