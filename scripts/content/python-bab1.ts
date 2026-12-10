/**
 * Basic Python, Bab 1: Mengenal Python (Dec 2026 revamp). Three step-by-step
 * lessons, each with its Pemanasan and Uji pemahaman. Only print(), text,
 * numbers, comments and reading errors: variables are Bab 2, input() Bab 4.
 * Built by scripts/setup-python-chapter.ts 1.
 */
import { GUIDED_TAIL, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Program Pertama: print()",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Komputer itu sangat patuh, tapi tidak bisa menebak maksudmu. Ia hanya mengerjakan **perintah** yang ditulis dengan tepat. Sekumpulan perintah seperti itu disebut **program**, dan **Python** adalah salah satu bahasa untuk menulisnya.",
      "",
      "Python dipakai untuk membuat game, menganalisis data, sampai kecerdasan buatan. Semuanya dimulai dari perintah yang paling sederhana: **menampilkan sesuatu di layar**.",
      "",
      "**Yang akan kamu pelajari:**",
      "- perintah `print()` untuk menampilkan teks",
      "- beda teks (pakai tanda kutip) dan angka (tanpa tanda kutip)",
      "- menampilkan hasil hitungan dan beberapa nilai sekaligus",
      "- membuat baris kosong"
    ),
    md(
      "## Perintah pertama: `print()`",
      "",
      "`print` artinya *cetak*. Apa pun yang kamu tulis di dalam kurung akan ditampilkan di layar. Yang ditampilkan disebut **output**.",
      "",
      "Untuk menampilkan teks, tulis teksnya di antara **tanda kutip**:"
    ),
    { kind: "example", code: py(`
print("Halo, dunia!")
`) },
    md(
      "Tanda kutipnya tidak ikut tampil. Tanda kutip hanya memberi tahu Python: *ini teks, tampilkan apa adanya*.",
      "",
      "Kamu boleh memakai tanda kutip dua `\"...\"` atau tanda kutip satu `'...'`, asal pembuka dan penutupnya sama. Setiap `print()` menampilkan output di **baris baru**."
    ),
    { kind: "example", code: py(`
print("Selamat pagi!")
print('Aku sedang belajar Python.')
`) },
    md(
      "## Angka dan hitungan",
      "",
      "Angka ditulis **tanpa** tanda kutip. Python juga bisa langsung menghitung: tulis hitungannya di dalam `print()`, dan yang tampil adalah **hasilnya**. Tanda kali ditulis `*`, tanda bagi ditulis `/`."
    ),
    { kind: "example", code: py(`
print(7)
print(2 + 3)
print(4 * 5)
`) },
    md(
      "Sekarang bandingkan dua baris ini. Bedanya hanya tanda kutip:"
    ),
    { kind: "example", code: py(`
print(2 + 3)
print("2 + 3")
`) },
    md(
      "| Ditulis | Python menganggapnya | Yang tampil |",
      "|---|---|---|",
      "| `print(2 + 3)` | hitungan | `5` |",
      "| `print(\"2 + 3\")` | teks | `2 + 3` |",
      "",
      "Aturannya: **di dalam tanda kutip, Python tidak menghitung apa pun.** Ia menampilkan teksnya persis seperti yang kamu tulis."
    ),
    md(
      "## Beberapa nilai sekaligus",
      "",
      "Satu `print()` bisa menampilkan beberapa nilai. Pisahkan dengan **koma**. Python menaruh **satu spasi** di antara nilai-nilainya, jadi kamu tidak perlu menambah spasi sendiri."
    ),
    { kind: "example", code: py(`
print("Umurku", 13, "tahun")
print("Hasil:", 4 * 5)
`) },
    md(
      "## Baris kosong",
      "",
      "`print()` tanpa isi menampilkan **baris kosong**. Berguna untuk memberi jarak supaya output lebih rapi."
    ),
    { kind: "example", code: py(`
print("Baris satu")
print()
print("Baris tiga")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
print("1 + 1")
print(1 + 1)
print("Jawaban:", 10 - 4)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["1 + 1\n2\nJawaban: 6", "2\n2\nJawaban: 6", "1 + 1\n1 + 1\nJawaban: 10 - 4", "2\n1 + 1\nJawaban: 6"],
        explanation: "Baris 1 berisi teks (ada tanda kutip), jadi tampil apa adanya: 1 + 1. Baris 2 tanpa tanda kutip, jadi Python menghitungnya: 2. Baris 3 menampilkan teks \"Jawaban:\" lalu hasil 10 - 4, dipisah satu spasi.",
      },
      notes: {
        1: "Ada tanda kutip: ini teks, ditampilkan apa adanya.",
        2: "Tanpa tanda kutip: Python menghitung 1 + 1 dulu.",
        3: "Dua nilai dipisah koma: teks \"Jawaban:\" lalu hasil 10 - 4.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kartu perkenalan",
      intro: GUIDED_TAIL,
      starterCode: "# Tulis kodemu di bawah ini, satu langkah demi satu langkah.\n",
      steps: [
        {
          title: "Sapa dulu",
          instructions: "Tulis satu baris yang menampilkan teks **Halo! Namaku Rina.**\n\n```python\nprint(\"Halo! Namaku Rina.\")\n```",
          codeChecks: [{ pattern: "print\\(", message: "Pakai print( ... ) untuk menampilkan teks." }],
          hints: ["Teks harus berada di antara tanda kutip, dan tanda kutipnya ada di dalam kurung."],
          solution: py(`
# Tulis kodemu di bawah ini, satu langkah demi satu langkah.
print("Halo! Namaku Rina.")
`),
        },
        {
          title: "Baris kedua",
          instructions: "Di bawahnya, tambahkan baris yang menampilkan **Aku kelas 7.**",
          hints: ["Setiap `print()` baru tampil di baris baru.", "Tulis `print(\"Aku kelas 7.\")`."],
          solution: py(`
# Tulis kodemu di bawah ini, satu langkah demi satu langkah.
print("Halo! Namaku Rina.")
print("Aku kelas 7.")
`),
        },
        {
          title: "Beri jarak",
          instructions: "Tambahkan **baris kosong** di bawahnya dengan `print()` tanpa isi.",
          codeChecks: [{ pattern: "print\\(\\s*\\)", message: "Baris kosong dibuat dengan print() tanpa isi apa pun." }],
          solution: py(`
# Tulis kodemu di bawah ini, satu langkah demi satu langkah.
print("Halo! Namaku Rina.")
print("Aku kelas 7.")
print()
`),
        },
        {
          title: "Teks dan angka bersama",
          instructions: [
            "Sekarang tampilkan umur. Tulis teks dan angka dalam **satu** `print()`, dipisah koma:",
            "",
            "```python",
            "print(\"Umurku\", 12, \"tahun\")",
            "```",
            "",
            "Angka `12` ditulis tanpa tanda kutip. Spasinya ditambahkan Python sendiri.",
          ].join("\n"),
          codeChecks: [{ pattern: "print\\(\\s*[\"']Umurku[\"']\\s*,\\s*12\\s*,", message: "Tulis teks \"Umurku\", lalu koma, lalu angka 12 (tanpa tanda kutip), lalu koma." }],
          hints: ["Ada tiga nilai: teks \"Umurku\", angka 12, dan teks \"tahun\". Pisahkan dengan koma."],
          solution: py(`
# Tulis kodemu di bawah ini, satu langkah demi satu langkah.
print("Halo! Namaku Rina.")
print("Aku kelas 7.")
print()
print("Umurku", 12, "tahun")
`),
        },
        {
          title: "Biar Python yang menghitung",
          instructions: [
            "Tambahkan baris terakhir yang menampilkan umur tahun depan. Jangan tulis 13 langsung: biarkan Python menghitung **`12 + 1`**.",
            "",
            "```python",
            "print(\"Tahun depan umurku\", 12 + 1)",
            "```",
          ].join("\n"),
          codeChecks: [{ pattern: "12\\s*\\+\\s*1", message: "Tulis hitungannya, 12 + 1, tanpa tanda kutip." }],
          hints: ["Kalau `12 + 1` ditaruh di dalam tanda kutip, yang tampil adalah teks \"12 + 1\", bukan 13."],
          solution: py(`
# Tulis kodemu di bawah ini, satu langkah demi satu langkah.
print("Halo! Namaku Rina.")
print("Aku kelas 7.")
print()
print("Umurku", 12, "tahun")
print("Tahun depan umurku", 12 + 1)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa tanda kutip",
      code: py(`
print(Halo)
`),
      explain: "Tanpa tanda kutip, Python mengira `Halo` adalah **nama** sesuatu yang sudah pernah dibuat, bukan teks. Karena tidak ada yang bernama `Halo`, muncul `NameError`. Teks selalu butuh tanda kutip.",
      fix: py(`
print("Halo")
`),
    },
    {
      kind: "mistake",
      title: "Tanda kutip tidak ditutup",
      code: py(`
print("Halo)
`),
      explain: "Tanda kutip pembuka harus punya pasangan penutup. Kalau tidak, Python tidak tahu di mana teksnya berakhir.",
      fix: py(`
print("Halo")
`),
    },
    {
      kind: "mistake",
      title: "Menulis `Print` dengan huruf besar",
      code: py(`
Print("Halo")
`),
      explain: "Python membedakan huruf besar dan kecil. Perintahnya bernama `print`, huruf kecil semua. `Print` dianggap nama lain yang tidak dikenal. Perhatikan: Python bahkan menebak maksudmu (*Did you mean: 'print'?*).",
      fix: py(`
print("Halo")
`),
    },
    {
      kind: "mistake",
      title: "Kurung tidak ditutup",
      code: py(`
print("Halo"
`),
      explain: "Setiap kurung buka `(` butuh kurung tutup `)`. Python memberi tahu bahwa kurungnya *was never closed*, tidak pernah ditutup.",
      fix: py(`
print("Halo")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Keranjang buah",
      task: "Di keranjang ada 15 apel dan 27 jeruk. Tampilkan jumlah semua buah dengan **menghitung** `15 + 27` di dalam `print()`, tidak menulis hasilnya langsung.",
      starterCode: "# Tampilkan: Jumlah buah: (hasil 15 + 27)\n",
      solution: py(`
print("Jumlah buah:", 15 + 27)
`),
    },
    {
      kind: "try",
      title: "Tangga bintang",
      task: "Tampilkan tangga bintang setinggi empat baris seperti target di bawah. Setiap anak tangga adalah satu `print()`.",
      starterCode: "# Satu print() untuk setiap baris\n",
      solution: py(`
print("*")
print("**")
print("***")
print("****")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- **Program** adalah sekumpulan perintah. Perintah pertamamu: `print()`.",
      "- **Teks** ditulis di antara tanda kutip dan ditampilkan apa adanya.",
      "- **Angka** dan **hitungan** ditulis tanpa tanda kutip; yang tampil hasilnya.",
      "- Beberapa nilai dipisah **koma**, dan Python menaruh satu spasi di antaranya.",
      "- `print()` tanpa isi membuat **baris kosong**.",
      "",
      "Berikutnya: urutan baris dan cara menulis catatan di dalam kode."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
print("Halo")
print("Dunia")
`),
      options: ["Halo\nDunia", "Halo Dunia", "HaloDunia", "Dunia\nHalo"],
      hints: ["Setiap `print()` menampilkan output-nya di baris baru.", "Baris pertama dijalankan lebih dulu."],
      explanation: "Ada dua `print()`, jadi ada dua baris output, sesuai urutan kodenya: Halo, lalu Dunia.",
    },
    {
      kind: "output",
      code: py(`
print("3 + 4")
`),
      options: ["3 + 4", "7", "\"3 + 4\"", ERROR],
      hints: ["Lihat apakah ada tanda kutip.", "Di dalam tanda kutip, Python tidak menghitung."],
      explanation: "`3 + 4` ada di dalam tanda kutip, jadi itu teks. Python menampilkannya apa adanya, tanpa tanda kutipnya.",
    },
    {
      kind: "output",
      code: py(`
print(3 + 4)
`),
      options: ["7", "3 + 4", "34", ERROR],
      hints: ["Tidak ada tanda kutip, jadi ini hitungan.", "Yang tampil adalah hasil hitungannya."],
      explanation: "Tanpa tanda kutip, Python menghitung 3 + 4 dulu, lalu menampilkan hasilnya: 7.",
    },
    {
      kind: "choice",
      prompt: "Baris mana yang menampilkan teks Selamat pagi di layar?",
      options: ["`print(\"Selamat pagi\")`", "`print(Selamat pagi)`", "`Print(\"Selamat pagi\")`", "`print \"Selamat pagi\"`"],
      answer: 0,
      hints: ["Teks butuh tanda kutip.", "Perintahnya ditulis huruf kecil dan isinya di dalam kurung."],
      explanation: "Perintahnya `print` (huruf kecil), isinya di dalam kurung, dan teksnya di antara tanda kutip.",
    },
    {
      kind: "mistake",
      code: py(`
print("Aku suka")
print(Python)
print("setiap hari")
`),
      wrongLine: 2,
      fixed: 'print("Python")',
      hints: ["Cari baris yang teksnya tidak diberi tanda kutip."],
      explanation: "Di baris 2, `Python` tidak diberi tanda kutip, jadi Python mengira itu sebuah nama dan berhenti dengan `NameError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi kodenya supaya menampilkan Aku suka Python.",
      code: '[___]("Aku suka Python")',
      answers: [["print"]],
      hints: ["Perintah untuk menampilkan sesuatu di layar.", "Ditulis dengan huruf kecil semua."],
      explanation: "Perintah untuk menampilkan sesuatu adalah `print`.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya outputnya menjadi:\n\n```text\nSatu\nDua\nTiga\n```",
      lines: ['print("Satu")', 'print("Dua")', 'print("Tiga")'],
      hints: ["Python menjalankan baris dari atas ke bawah.", "Baris yang outputnya harus muncul pertama ditaruh paling atas."],
      explanation: "Output muncul sesuai urutan baris, jadi \"Satu\" di atas, lalu \"Dua\", lalu \"Tiga\".",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print("Umurku", 13)
`),
      options: ["Umurku 13", "Umurku13", "Umurku, 13", "\"Umurku\" 13"],
      explanation: "Dua nilai dipisah koma ditampilkan dengan satu spasi di antaranya. Komanya sendiri tidak ikut tampil.",
    },
    {
      kind: "output",
      code: py(`
print("10 - 4 =", 10 - 4)
`),
      options: ["10 - 4 = 6", "6 = 6", "10 - 4 = 10 - 4", "10 - 4 =6"],
      explanation: "Yang di dalam tanda kutip tampil apa adanya (`10 - 4 =`). Yang di luar tanda kutip dihitung (6). Keduanya dipisah satu spasi.",
    },
    {
      kind: "typed",
      code: py(`
print(6 * 7)
`),
      explanation: "`*` artinya kali. Tanpa tanda kutip, Python menghitung 6 × 7 = 42.",
    },
    {
      kind: "typed",
      code: py(`
print("Kelas", 7, "A")
`),
      explanation: "Tiga nilai dipisah koma: Python menaruh satu spasi di antara setiap nilai, jadi `Kelas 7 A`.",
    },
    {
      kind: "output",
      code: py(`
print("Atas")
print()
print("Bawah")
`),
      options: ["Atas\n\nBawah", "Atas\nBawah", "Atas Bawah", "Atas\n()\nBawah"],
      explanation: "`print()` tanpa isi menampilkan satu baris kosong di antara Atas dan Bawah.",
    },
    {
      kind: "output",
      code: py(`
print(Halo)
`),
      options: [ERROR, "Halo", "\"Halo\"", "(tidak ada output)"],
      explanation: "Tanpa tanda kutip, `Halo` dianggap nama, bukan teks. Nama itu belum pernah dibuat, jadi program berhenti dengan `NameError`.",
    },
    {
      kind: "mistake",
      code: py(`
print("Daftar belanja:")
print("- telur")
Print("- roti")
print("- susu")
`),
      wrongLine: 3,
      fixed: 'print("- roti")',
      explanation: "Di baris 3 tertulis `Print` dengan huruf besar. Python membedakan huruf besar dan kecil, jadi perintahnya harus `print`.",
    },
    {
      kind: "mistake",
      code: py(`
print("Resep teh manis")
print("1. Rebus air)
print("2. Masukkan teh")
`),
      wrongLine: 2,
      fixed: 'print("1. Rebus air")',
      explanation: "Di baris 2, teks `1. Rebus air` dibuka dengan tanda kutip tapi tidak ditutup.",
    },
    {
      kind: "multi",
      prompt: "Baris mana saja yang menampilkan Halo persis seperti itu (huruf H besar)? Pilih semua yang benar.",
      options: ["`print(\"Halo\")`", "`print('Halo')`", "`print(Halo)`", "`print(\"halo\")`"],
      answer: [0, 1],
      explanation: "Tanda kutip dua dan tanda kutip satu sama-sama boleh. `print(Halo)` error karena tidak ada tanda kutip, dan `\"halo\"` menampilkan h kecil.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi kodenya supaya menampilkan Hasil: 12, dengan Python yang menghitung 5 + 7.",
      code: 'print("Hasil:", [___])',
      answers: [["5 + 7", "7 + 5"]],
      explanation: "Hitungannya ditulis tanpa tanda kutip, `5 + 7`, supaya Python menghitungnya menjadi 12.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya menampilkan kotak ini:\n\n```text\n+-----+\n| Ayo |\n+-----+\n```",
      lines: ['print("+-----+")', 'print("| Ayo |")', 'print("+-----+")'],
      explanation: "Garis atas, isi, lalu garis bawah. Baris garis atas dan bawah sama persis, jadi keduanya bisa dipakai di mana saja.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan dua baris:\n\n```text\nHalo, semua!\nSelamat belajar\n```\n\nTapi ada dua kesalahan. Perbaiki kodenya.",
      starter: py(`
print("Halo, semua!)
print(Selamat belajar)
`) + "\n",
      solution: py(`
print("Halo, semua!")
print("Selamat belajar")
`),
      explanation: "Baris 1 kurang tanda kutip penutup, dan teks di baris 2 tidak diberi tanda kutip sama sekali.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang menampilkan tiga baris ini, persis sama:\n\n```text\nNama: Budi\nKelas: 7B\nHobi: sepak bola\n```",
      solution: py(`
print("Nama: Budi")
print("Kelas: 7B")
print("Hobi: sepak bola")
`),
      explanation: "Satu `print()` untuk setiap baris, dengan teksnya di antara tanda kutip.",
    },
    {
      kind: "write",
      prompt: "Sebuah kotak berisi 12 pensil. Tulis program yang menampilkan Total pensil: 36 untuk 3 kotak, dengan Python yang menghitung `12 * 3`.",
      solution: py(`
print("Total pensil:", 12 * 3)
`),
      explanation: "Teks di dalam tanda kutip, lalu koma, lalu hitungannya tanpa tanda kutip.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Urutan Baris dan Komentar",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Program yang lebih panjang terdiri dari banyak baris. Supaya hasilnya benar, kamu perlu tahu **urutan** Python menjalankan baris-baris itu. Kamu juga perlu cara menulis **catatan** untuk dirimu sendiri di dalam kode, yang tidak dijalankan Python.",
      "",
      "**Yang akan kamu pelajari:**",
      "- Python menjalankan kode dari atas ke bawah, satu baris demi satu baris",
      "- menulis **komentar** dengan tanda `#`",
      "- menonaktifkan sebuah baris tanpa menghapusnya",
      "- menyambung output di satu baris dengan `end=\"\"`"
    ),
    md(
      "## Dari atas ke bawah",
      "",
      "Python membaca programmu seperti kamu membaca buku: mulai dari baris paling atas, lalu turun satu per satu. Output pun muncul dengan urutan yang sama."
    ),
    { kind: "example", code: py(`
print("Bangun tidur")
print("Mandi")
print("Sarapan")
`) },
    md("Kalau urutan barisnya ditukar, urutan output-nya ikut berubah, padahal isi setiap barisnya sama:"),
    { kind: "example", code: py(`
print("Sarapan")
print("Bangun tidur")
print("Mandi")
`) },
    md(
      "## Komentar: catatan untuk manusia",
      "",
      "Semua yang ditulis **setelah tanda `#`** sampai akhir baris adalah **komentar**. Python melewatinya begitu saja. Komentar dipakai untuk menjelaskan maksud kode, supaya kamu (atau temanmu) cepat paham saat membacanya lagi.",
      "",
      "Komentar boleh menempati satu baris sendiri, atau ditulis di belakang kode."
    ),
    { kind: "example", code: py(`
# Program ini menampilkan salam
print("Selamat pagi!")  # salam untuk pagi hari
print("Selamat siang!")
`) },
    md(
      "### Menonaktifkan baris",
      "",
      "Tanda `#` juga berguna untuk **mematikan** sebuah baris sementara tanpa menghapusnya. Programmer sering melakukan ini saat mencoba-coba."
    ),
    { kind: "example", code: py(`
print("Baris ini jalan")
# print("Baris ini tidak jalan")
print("Baris ini juga jalan")
`) },
    md(
      "### `#` di dalam tanda kutip bukan komentar",
      "",
      "Kalau `#` berada **di dalam tanda kutip**, ia hanyalah bagian dari teks dan ikut ditampilkan."
    ),
    { kind: "example", code: py(`
print("Juara #1")
print("Tagar: #semangat")  # yang ini baru komentar
`) },
    md(
      "## Menyambung output dengan `end=\"\"`",
      "",
      "Normalnya, setiap `print()` pindah ke baris baru setelah selesai. Kalau kamu menambahkan `end=\"\"` di akhir, `print()` **tidak** pindah baris, jadi `print()` berikutnya melanjutkan di baris yang sama. Isi `end` juga bisa diganti, misalnya `end=\" \"` untuk menaruh spasi."
    ),
    { kind: "example", code: py(`
print("Merah", end=" ")
print("Kuning", end=" ")
print("Hijau")
print("Selesai")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
print("A")
# print("B")
print("C")  # print("D")
print("E", end="")
print("F")
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["A\nC\nEF", "A\nB\nC\nD\nE\nF", "A\nC\nE\nF", "A\nC D\nEF"],
        explanation: "Baris 2 seluruhnya komentar, jadi B tidak dicetak. Di baris 3, `# print(\"D\")` adalah komentar di belakang kode, jadi hanya C yang dicetak. Baris 4 memakai `end=\"\"`, jadi F menyambung tepat di belakang E.",
      },
      notes: {
        2: "Baris ini komentar, Python melewatinya.",
        3: "Yang dijalankan hanya print(\"C\"). Sisanya setelah # adalah komentar.",
        4: "end=\"\": setelah E, output tidak pindah baris.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Jadwal pagi",
      intro: GUIDED_TAIL,
      starterCode: py(`
print("06.00 Bangun tidur")
`) + "\n",
      steps: [
        {
          title: "Baris berikutnya",
          instructions: "Tambahkan baris yang menampilkan **06.15 Mandi** di bawah baris yang sudah ada.",
          hints: ["Tulis `print(\"06.15 Mandi\")` di baris baru."],
          solution: py(`
print("06.00 Bangun tidur")
print("06.15 Mandi")
`),
        },
        {
          title: "Berangkat",
          instructions: "Tambahkan **07.00 Berangkat sekolah** di paling bawah.",
          solution: py(`
print("06.00 Bangun tidur")
print("06.15 Mandi")
print("07.00 Berangkat sekolah")
`),
        },
        {
          title: "Sisipkan di tengah",
          instructions: "Ups, sarapannya lupa! Sisipkan **06.30 Sarapan** di antara *Mandi* dan *Berangkat sekolah*, supaya jadwalnya urut.",
          hints: ["Output mengikuti urutan baris. Baris sarapan harus berada di antara baris mandi dan baris berangkat.", "Taruh kursor di akhir baris Mandi, tekan Enter, lalu tulis print-nya."],
          solution: py(`
print("06.00 Bangun tidur")
print("06.15 Mandi")
print("06.30 Sarapan")
print("07.00 Berangkat sekolah")
`),
        },
        {
          title: "Hari libur",
          instructions: "Hari ini libur, jadi tidak berangkat sekolah. **Jangan hapus** barisnya: matikan saja dengan menaruh `#` di depan baris *Berangkat sekolah*.",
          hints: ["Tulis `#` di awal baris, sebelum `print`."],
          solution: py(`
print("06.00 Bangun tidur")
print("06.15 Mandi")
print("06.30 Sarapan")
# print("07.00 Berangkat sekolah")
`),
        },
        {
          title: "Beri judul",
          instructions: [
            "Tambahkan dua baris di **paling atas**: sebuah komentar, lalu judul jadwalnya.",
            "",
            "```python",
            "# Jadwal pagiku",
            "print(\"JADWAL PAGI\")",
            "```",
          ].join("\n"),
          solution: py(`
# Jadwal pagiku
print("JADWAL PAGI")
print("06.00 Bangun tidur")
print("06.15 Mandi")
print("06.30 Sarapan")
# print("07.00 Berangkat sekolah")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Urutan baris terbalik",
      code: py(`
print("1. Basahi tangan")
print("Cara mencuci tangan:")
print("2. Gosok dengan sabun")
`),
      explain: "Tidak ada error, tapi output-nya salah: judulnya muncul setelah langkah pertama. Python tidak tahu mana yang judul. Ia hanya menjalankan baris sesuai urutan yang kamu tulis.",
      fix: py(`
print("Cara mencuci tangan:")
print("1. Basahi tangan")
print("2. Gosok dengan sabun")
`),
    },
    {
      kind: "mistake",
      title: "Lupa tanda `#` pada komentar",
      code: py(`
Program salam pagi
print("Selamat pagi!")
`),
      explain: "Tanpa `#`, Python mencoba menjalankan catatanmu sebagai kode dan bingung membacanya, jadi muncul `SyntaxError`. Catatan untuk manusia harus diawali `#`.",
      fix: py(`
# Program salam pagi
print("Selamat pagi!")
`),
    },
    {
      kind: "mistake",
      title: "Memakai `//` seperti di bahasa lain",
      code: py(`
// tampilkan salam
print("Halo")
`),
      explain: "Di beberapa bahasa pemrograman lain, komentar ditulis dengan `//`. Di Python tidak: komentar Python selalu diawali `#`.",
      fix: py(`
# tampilkan salam
print("Halo")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Resep yang teracak",
      task: "Baris-baris resep mi instan ini teracak. Susun ulang barisnya (tanpa mengubah isinya) supaya output-nya sama dengan target. Tambahkan juga komentar `# Resep mi instan` di paling atas.",
      starterCode: py(`
print("3. Masukkan bumbu")
print("Resep mi instan:")
print("2. Masak mi 3 menit")
print("1. Rebus air")
`) + "\n",
      solution: py(`
# Resep mi instan
print("Resep mi instan:")
print("1. Rebus air")
print("2. Masak mi 3 menit")
print("3. Masukkan bumbu")
`),
    },
    {
      kind: "try",
      title: "Satu baris saja",
      task: "Pakai **tiga** `print()` (satu untuk setiap kata) dan `end=` supaya ketiganya tampil di **satu baris**, dipisah spasi, seperti target.",
      starterCode: "# Tiga print(): Saya, suka, Python\n",
      solution: py(`
print("Saya", end=" ")
print("suka", end=" ")
print("Python")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Python menjalankan program **dari atas ke bawah**; output muncul dengan urutan yang sama.",
      "- Tulisan setelah `#` adalah **komentar**: dilewati Python, berguna untuk manusia.",
      "- Taruh `#` di depan baris untuk **menonaktifkannya** tanpa menghapus.",
      "- `#` di dalam tanda kutip hanyalah teks biasa.",
      "- `end=\"\"` membuat `print()` berikutnya **menyambung** di baris yang sama.",
      "",
      "Berikutnya: cara membaca pesan error, supaya kamu bisa memperbaiki programmu sendiri."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
print("Satu")
print("Dua")
print("Tiga")
`),
      options: ["Satu\nDua\nTiga", "Tiga\nDua\nSatu", "Satu Dua Tiga", "Satu\nTiga\nDua"],
      hints: ["Python menjalankan baris dari atas ke bawah."],
      explanation: "Baris dijalankan dari atas ke bawah, jadi output-nya Satu, Dua, Tiga.",
    },
    {
      kind: "output",
      code: py(`
# print("Halo")
print("Dunia")
`),
      options: ["Dunia", "Halo\nDunia", "# Halo\nDunia", "(tidak ada output)"],
      hints: ["Baris yang diawali `#` adalah komentar.", "Python melewati komentar."],
      explanation: "Baris pertama diawali `#`, jadi seluruhnya komentar dan tidak dijalankan. Hanya Dunia yang tampil.",
    },
    {
      kind: "output",
      code: py(`
print("Juara #1")
`),
      options: ["Juara #1", "Juara", "(tidak ada output)", ERROR],
      hints: ["Perhatikan: tanda `#` itu ada di dalam atau di luar tanda kutip?"],
      explanation: "`#` berada di dalam tanda kutip, jadi itu bagian dari teks dan ikut tampil.",
    },
    {
      kind: "output",
      code: py(`
print("Ha", end="")
print("ha")
`),
      options: ["Haha", "Ha\nha", "Ha ha", "Hahaend"],
      hints: ["`end=\"\"` artinya setelah mencetak, jangan pindah baris.", "Jadi print berikutnya menyambung tepat di belakangnya."],
      explanation: "`end=\"\"` membuat output berikutnya menyambung tanpa spasi dan tanpa pindah baris: Haha.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi baris pertama supaya menjadi komentar.",
      code: '[___] Program pertamaku\nprint("Halo")',
      answers: [["#"]],
      hints: ["Komentar di Python diawali satu tanda khusus.", "Tandanya sama dengan tanda pagar."],
      explanation: "Komentar di Python diawali tanda `#`.",
    },
    {
      kind: "choice",
      prompt: "Apa yang dilakukan Python terhadap tulisan setelah tanda `#` (di luar tanda kutip)?",
      options: ["Melewatinya, tidak dijalankan", "Menampilkannya di layar", "Menjalankannya sebagai perintah", "Menghentikan program"],
      answer: 0,
      hints: ["Komentar adalah catatan untuk manusia, bukan untuk komputer."],
      explanation: "Komentar dilewati Python. Ia hanya ada untuk dibaca manusia.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print("Pertama")
# print("Kedua")
print("Ketiga")
`),
      options: ["Pertama\nKetiga", "Pertama\nKedua\nKetiga", "Pertama\n# Kedua\nKetiga", "Ketiga\nPertama"],
      explanation: "Baris 2 adalah komentar, jadi tidak dijalankan.",
    },
    {
      kind: "output",
      code: py(`
print("Skor:", 90)  # nilai ujian
`),
      options: ["Skor: 90", "Skor: 90  # nilai ujian", "Skor: 90 nilai ujian", "Skor:90"],
      explanation: "Komentar di belakang kode tidak ikut tampil. Yang tampil hanya `Skor: 90`.",
    },
    {
      kind: "typed",
      code: py(`
print("Pagi", end="-")
print("Siang", end="-")
print("Malam")
`),
      explanation: "Setiap `end=\"-\"` menaruh tanda hubung dan tidak pindah baris, jadi semuanya tampil di satu baris: Pagi-Siang-Malam.",
    },
    {
      kind: "output",
      code: py(`
print("A", end=" ")
print("B")
print("C")
`),
      options: ["A B\nC", "A\nB\nC", "A B C", "AB\nC"],
      explanation: "Hanya `print(\"A\", end=\" \")` yang menyambung. `print(\"B\")` memakai akhiran biasa, jadi C tampil di baris baru.",
    },
    {
      kind: "typed",
      code: py(`
print("Kode #rahasia")  # jangan dicetak
`),
      explanation: "`#rahasia` ada di dalam tanda kutip, jadi itu teks dan ikut tampil. `# jangan dicetak` di luar tanda kutip adalah komentar.",
    },
    {
      kind: "output",
      code: py(`
Ini program pertamaku
print("Halo")
`),
      options: [ERROR, "Halo", "Ini program pertamaku\nHalo", "(tidak ada output)"],
      explanation: "Baris 1 bukan kode Python yang sah dan tidak diawali `#`. Python sudah menolaknya sebelum menjalankan apa pun, jadi Halo pun tidak tampil.",
    },
    {
      kind: "mistake",
      code: py(`
print("Menu hari ini:")
// nasi goreng
print("- Nasi goreng")
print("- Es teh")
`),
      wrongLine: 2,
      fixed: "# nasi goreng",
      explanation: "Komentar di Python diawali `#`, bukan `//`.",
    },
    {
      kind: "choice",
      prompt: "Kamu ingin baris `print(\"Coba\")` tidak dijalankan dulu, tapi tidak mau menghapusnya. Apa yang paling tepat?",
      options: ["Menulis `# print(\"Coba\")`", "Menulis `print(\"# Coba\")`", "Menulis `print(Coba)`", "Menulis `//print(\"Coba\")`"],
      answer: 0,
      explanation: "Tanda `#` di depan baris menjadikannya komentar. Kalau `#` ditaruh di dalam tanda kutip, ia hanya ikut tercetak.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya menjadi:\n\n```text\nDAFTAR HADIR\n1. Ani\n2. Bima\n```",
      lines: ['print("DAFTAR HADIR")', 'print("1. Ani")', 'print("2. Bima")'],
      distractors: ['print("Daftar hadir")'],
      explanation: "Judul dulu, lalu nama sesuai nomor. Baris `print(\"Daftar hadir\")` tidak dibutuhkan: judul yang diminta ditulis huruf besar semua.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi kodenya supaya output-nya satu baris: `Halo dunia`.",
      code: 'print("Halo", end=[___])\nprint("dunia")',
      answers: [['" "', "' '"]],
      explanation: "`end=\" \"` menaruh satu spasi dan tidak pindah baris, jadi `dunia` menyambung setelah spasi.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan:\n\n```text\nLangkah menanam:\n1. Gali tanah\n2. Tanam biji\n3. Siram air\n```\n\nPerbaiki urutan barisnya.",
      starter: py(`
print("1. Gali tanah")
print("3. Siram air")
print("Langkah menanam:")
print("2. Tanam biji")
`) + "\n",
      solution: py(`
print("Langkah menanam:")
print("1. Gali tanah")
print("2. Tanam biji")
print("3. Siram air")
`),
      explanation: "Isi setiap baris sudah benar. Yang perlu diubah hanya urutannya, karena output mengikuti urutan baris.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang menampilkan output ini. Pakai satu `print()` untuk setiap angka dan `end=` supaya semuanya di satu baris:\n\n```text\n1 2 3\n```",
      solution: py(`
print(1, end=" ")
print(2, end=" ")
print(3)
`),
      explanation: "Dua `print()` pertama memakai `end=\" \"` supaya angka berikutnya menyambung setelah spasi.",
    },
    {
      kind: "fix",
      prompt: "Program ini error. Catatan-catatannya seharusnya menjadi komentar. Perbaiki supaya output-nya:\n\n```text\nHalo!\n```",
      starter: py(`
catatan: program salam
print("Halo!")
// selesai
`) + "\n",
      solution: py(`
# catatan: program salam
print("Halo!")
# selesai
`),
      explanation: "Kedua catatan harus diawali `#`. `//` bukan tanda komentar di Python.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Membaca Pesan Error",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Semua programmer, bahkan yang sudah sangat berpengalaman, setiap hari melihat **error**. Error bukan tanda kamu gagal. Error adalah cara Python memberi tahu: *aku tidak mengerti bagian ini, dan letaknya di sini.*",
      "",
      "Kalau kamu bisa membaca pesan error, kamu bisa memperbaiki programmu sendiri tanpa menunggu bantuan.",
      "",
      "**Yang akan kamu pelajari:**",
      "- bagian-bagian pesan error: jenis, pesan, dan nomor baris",
      "- empat error yang paling sering dijumpai pemula",
      "- apa yang terjadi pada baris sebelum dan sesudah error",
      "- tiga langkah memperbaiki error"
    ),
    md(
      "## Bagian-bagian pesan error",
      "",
      "Pesan error bisa terlihat panjang dan menakutkan. Tenang. Kamu cukup mencari dua hal:",
      "",
      "1. **Baris paling bawah**: jenis error dan penjelasannya, misalnya `NameError: name 'Halo' is not defined`.",
      "2. **Nomor baris**: kata `line` diikuti angka, misalnya `line 2`. Di situlah Python menemukan masalahnya.",
      "",
      "Di halaman ini, keduanya sudah diringkas untukmu sebagai *Error di baris …* lalu baris terakhirnya."
    ),
    md(
      "## Empat error yang paling sering muncul",
      "",
      "### 1. `SyntaxError`: Python tidak bisa membaca kodemu",
      "",
      "*Syntax* artinya tata bahasa. Error ini muncul kalau ada yang salah tulis, misalnya tanda kutip atau kurung yang tidak ditutup, atau koma yang terlupa. Python bahkan sering memberi saran, seperti *Perhaps you forgot a comma?*"
    ),
    {
      kind: "mistake",
      title: "Koma yang terlupa",
      code: py(`
print("Nilai:" 90)
`),
      explain: "Dua nilai di dalam `print()` harus dipisah koma. Python menebak dengan tepat: *Perhaps you forgot a comma?*",
      fix: py(`
print("Nilai:", 90)
`),
    },
    md(
      "### 2. `NameError`: nama yang tidak dikenal",
      "",
      "Muncul kalau Python menemukan sebuah **nama** yang belum pernah dibuat. Penyebab tersering: teks yang lupa diberi tanda kutip, atau salah ketik nama perintah."
    ),
    {
      kind: "mistake",
      title: "Salah ketik nama perintah",
      code: py(`
prnt("Halo")
`),
      explain: "`prnt` bukan perintah yang dikenal Python. Lihat sarannya: *Did you mean: 'print'?*",
      fix: py(`
print("Halo")
`),
    },
    md(
      "### 3. `IndentationError`: spasi di awal baris",
      "",
      "*Indentation* artinya **spasi di awal baris**. Di Python, spasi di awal baris punya arti khusus (nanti kamu pakai saat belajar `if` dan perulangan). Untuk sekarang, setiap baris harus dimulai **rapat di kiri**."
    ),
    {
      kind: "mistake",
      title: "Baris yang menjorok tanpa alasan",
      code: py(`
print("Satu")
  print("Dua")
`),
      explain: "Baris 2 diawali dua spasi. Python tidak mengharapkan indentasi di sana: *unexpected indent*.",
      fix: py(`
print("Satu")
print("Dua")
`),
    },
    md(
      "### 4. `ZeroDivisionError`: membagi dengan nol",
      "",
      "Tidak ada bilangan yang bisa dibagi nol, termasuk di Python. Error ini berbeda dengan tiga error sebelumnya: kodenya **ditulis dengan benar**, tapi hitungannya mustahil dikerjakan."
    ),
    {
      kind: "mistake",
      title: "Pembagi nol",
      code: py(`
print(10 / 0)
`),
      explain: "Penulisannya benar, tapi 10 tidak bisa dibagi 0.",
      fix: py(`
print(10 / 2)
`),
    },
    md(
      "## Sebelum dan sesudah error",
      "",
      "Ada dua jenis waktu munculnya error, dan akibatnya berbeda:",
      "",
      "- **`SyntaxError`** dan **`IndentationError`** ditemukan Python saat **membaca** seluruh program, sebelum satu baris pun dijalankan. Akibatnya **tidak ada output sama sekali**.",
      "- Error lain, seperti **`NameError`** dan **`ZeroDivisionError`**, baru ketahuan saat baris itu **dijalankan**. Baris-baris sebelumnya sudah sempat jalan dan output-nya tampil. Setelah error, program **berhenti**: baris sesudahnya tidak dijalankan."
    ),
    { kind: "crash", lead: "Perhatikan: `Satu` sempat tampil, tapi `Tiga` tidak pernah dicetak.", code: py(`
print("Satu")
print(10 / 0)
print("Tiga")
`) },
    md(
      "## Tiga langkah memperbaiki error",
      "",
      "1. **Baca baris terakhir** pesan error: jenis errornya apa?",
      "2. **Cari nomor barisnya**, lalu lihat baris itu. Untuk `SyntaxError`, periksa juga baris di atasnya: tanda kutip atau kurung yang belum ditutup kadang baru ketahuan di baris berikutnya.",
      "3. **Perbaiki satu kesalahan**, lalu jalankan lagi. Kalau muncul error baru, ulangi dari langkah 1. Itu tanda kamu maju!"
    ),
    {
      kind: "trace",
      title: "Program yang sudah diperbaiki",
      code: py(`
print("Nilai:", 90)
print("Rata-rata:", 90 / 2)
print("Selesai")
`),
      predict: {
        question: "Semua error di program ini sudah diperbaiki. Apa output-nya?",
        options: ["Nilai: 90\nRata-rata: 45.0\nSelesai", "Nilai: 90\nRata-rata: 90 / 2\nSelesai", "Nilai: 90\nRata-rata: 45\nSelesai", "Nilai:90\nRata-rata:45.0\nSelesai"],
        explanation: "Hasil pembagian `/` di Python selalu ditulis dengan koma desimal (titik), jadi 90 / 2 menjadi 45.0. Kamu akan mempelajarinya lebih jauh di Bab 3.",
      },
      notes: { 2: "Python menghitung 90 / 2. Hasil / selalu berupa angka desimal: 45.0." },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Detektif error",
      intro:
        GUIDED_TAIL +
        "\n\nSetiap baris yang diawali `#` di kode awal punya **satu** kesalahan. Di setiap langkah, hapus tanda `#` (dan spasi sesudahnya) di depan satu baris, perbaiki kesalahannya, lalu cek.",
      starterCode: py(`
# print("Selamat datang)
# Print("di kelas Python")
#    print("Hari ini belajar error")
# print("Skor:", 100 / 0)
# print(Selesai)
`) + "\n",
      steps: [
        {
          title: "Tanda kutip",
          instructions: "Aktifkan baris pertama (hapus `# ` di depannya) dan perbaiki supaya menampilkan **Selamat datang**.",
          hints: ["Kalau dijalankan tanpa diperbaiki, muncul `SyntaxError: unterminated string literal`. Artinya: teksnya tidak ditutup.", "Tambahkan tanda kutip penutup setelah `datang`."],
          solution: py(`
print("Selamat datang")
# Print("di kelas Python")
#    print("Hari ini belajar error")
# print("Skor:", 100 / 0)
# print(Selesai)
`),
        },
        {
          title: "Huruf besar",
          instructions: "Aktifkan baris kedua dan perbaiki supaya menampilkan **di kelas Python**.",
          hints: ["Errornya `NameError: name 'Print' is not defined`.", "Nama perintahnya ditulis huruf kecil semua."],
          solution: py(`
print("Selamat datang")
print("di kelas Python")
#    print("Hari ini belajar error")
# print("Skor:", 100 / 0)
# print(Selesai)
`),
        },
        {
          title: "Spasi di awal baris",
          instructions: "Aktifkan baris ketiga. Setelah tanda `#` dihapus, masih ada spasi di awal barisnya. Perbaiki supaya menampilkan **Hari ini belajar error**.",
          hints: ["Errornya `IndentationError: unexpected indent`.", "Hapus semua spasi sebelum `print`, supaya baris dimulai rapat di kiri."],
          solution: py(`
print("Selamat datang")
print("di kelas Python")
print("Hari ini belajar error")
# print("Skor:", 100 / 0)
# print(Selesai)
`),
        },
        {
          title: "Pembagi nol",
          instructions: "Aktifkan baris keempat. Ganti pembaginya menjadi **4**, supaya menampilkan skor 100 dibagi 4.",
          codeChecks: [{ pattern: "100\\s*/\\s*4", message: "Biarkan Python menghitung 100 / 4." }],
          hints: ["Errornya `ZeroDivisionError: division by zero`.", "Ubah `100 / 0` menjadi `100 / 4`."],
          solution: py(`
print("Selamat datang")
print("di kelas Python")
print("Hari ini belajar error")
print("Skor:", 100 / 4)
# print(Selesai)
`),
        },
        {
          title: "Teks tanpa tanda kutip",
          instructions: "Aktifkan baris terakhir dan perbaiki supaya menampilkan **Selesai**.",
          hints: ["Errornya `NameError: name 'Selesai' is not defined`.", "Teks harus diberi tanda kutip."],
          solution: py(`
print("Selamat datang")
print("di kelas Python")
print("Hari ini belajar error")
print("Skor:", 100 / 4)
print("Selesai")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Mencari kesalahan hanya di baris yang disebut",
      code: py(`
print("Satu"
print("Dua")
`),
      explain: "Python melaporkan baris 1, tempat kurung dibuka, tapi kadang pesan seperti ini menunjuk ke baris lain. Untuk `SyntaxError`, selalu periksa juga baris di sekitarnya.",
      fix: py(`
print("Satu")
print("Dua")
`),
    },
    {
      kind: "mistake",
      title: "Memperbaiki semuanya sekaligus dengan menebak",
      code: py(`
print("Harga:" 5000)
`),
      explain: "Daripada mengubah banyak hal sambil menebak, baca pesannya. Di sini Python sudah memberi tahu persis apa yang kurang: *Perhaps you forgot a comma?*",
      fix: py(`
print("Harga:", 5000)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Kartu ucapan",
      task: "Tulis program yang menampilkan kartu ucapan seperti target. Kalau muncul error, baca pesannya, lalu perbaiki satu per satu.",
      starterCode: "# Kartu ucapan ulang tahun\n",
      solution: py(`
print("*********************")
print("Selamat ulang tahun!")
print("Semoga panjang umur.")
print("*********************")
`),
    },
    {
      kind: "try",
      title: "Sengaja membuat error",
      task: [
        "Program di bawah sudah benar. Sekarang **rusak dengan sengaja**, satu per satu, lalu jalankan dan baca pesan errornya:",
        "",
        "1. hapus tanda kutip penutup di baris 1,",
        "2. tulis `Print` dengan P besar di baris 2,",
        "3. ubah `/ 5` menjadi `/ 0` di baris 3.",
        "",
        "Kembalikan setiap kali selesai, supaya output-nya sama lagi dengan target.",
      ].join("\n"),
      starterCode: py(`
print("Belajar error")
print("itu menyenangkan")
print("Hasil:", 25 / 5)
`) + "\n",
      solution: py(`
print("Belajar error")
print("itu menyenangkan")
print("Hasil:", 25 / 5)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Error adalah petunjuk, bukan kegagalan. Baca **baris terakhir** dan **nomor barisnya**.",
      "- `SyntaxError`: salah tulis (tanda kutip, kurung, koma). `IndentationError`: spasi di awal baris.",
      "- `NameError`: nama yang tidak dikenal (lupa tanda kutip, salah ketik). `ZeroDivisionError`: membagi dengan nol.",
      "- `SyntaxError` dan `IndentationError` menghentikan program **sebelum** apa pun tampil. Error lain menghentikan program **di baris itu**.",
      "- Perbaiki **satu** kesalahan, jalankan lagi, ulangi.",
      "",
      "Selamat, Bab 1 selesai! Di Bab 2 kamu belajar menyimpan data di **variabel**."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "error",
      code: py(`
print(Halo)
`),
      options: ["NameError", "SyntaxError", "IndentationError", "ZeroDivisionError"],
      hints: ["Teksnya tidak diberi tanda kutip.", "Python mengira `Halo` adalah sebuah nama."],
      explanation: "Tanpa tanda kutip, `Halo` dianggap nama yang belum pernah dibuat: `NameError`.",
    },
    {
      kind: "error",
      code: py(`
print("Halo)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      hints: ["Ada tanda kutip yang tidak ditutup.", "Itu kesalahan penulisan (tata bahasa)."],
      explanation: "Tanda kutip yang tidak ditutup adalah kesalahan penulisan: `SyntaxError`.",
    },
    {
      kind: "error",
      code: py(`
print(8 / 0)
`),
      options: ["ZeroDivisionError", "SyntaxError", "NameError", "IndentationError"],
      hints: ["Penulisannya sudah benar.", "Coba lihat angka pembaginya."],
      explanation: "Membagi dengan nol tidak mungkin: `ZeroDivisionError`.",
    },
    {
      kind: "errorLine",
      code: py(`
print("Satu")
print("Dua")
print(Tiga)
print("Empat")
`),
      options: [1, 2, 3, 4],
      hints: ["Cari baris yang teksnya tanpa tanda kutip."],
      explanation: "Di baris 3, `Tiga` tidak diberi tanda kutip, jadi Python berhenti di sana dengan `NameError`.",
    },
    {
      kind: "output",
      code: py(`
print("Mulai")
print(5 / 0)
print("Akhir")
`),
      options: [`Mulai\n${ERROR}`, ERROR, "Mulai\nAkhir", `Mulai\n${ERROR}\nAkhir`],
      hints: ["`ZeroDivisionError` baru ketahuan saat barisnya dijalankan.", "Baris sebelum error sudah sempat jalan, baris sesudahnya tidak."],
      explanation: "Baris 1 sempat jalan dan menampilkan Mulai. Di baris 2 program berhenti, jadi Akhir tidak pernah tampil.",
    },
    {
      kind: "choice",
      prompt: "Saat melihat pesan error, bagian mana yang sebaiknya kamu baca pertama kali?",
      options: ["Baris paling bawah: jenis error dan pesannya", "Baris paling atas", "Tidak perlu dibaca, langsung ubah kodenya", "Hanya kata Traceback"],
      answer: 0,
      hints: ["Jenis errornya ditulis di bagian akhir pesan."],
      explanation: "Baris terakhir memberi tahu jenis error dan penjelasannya. Setelah itu, cari nomor barisnya.",
    },
  ],
  check: [
    {
      kind: "error",
      code: py(`
print("Satu")
    print("Dua")
`),
      options: ["IndentationError", "SyntaxError", "NameError", "ZeroDivisionError"],
      explanation: "Baris 2 diawali spasi tanpa alasan: `IndentationError: unexpected indent`.",
    },
    {
      kind: "error",
      code: py(`
prin("Halo")
`),
      options: ["NameError", "SyntaxError", "IndentationError", "ZeroDivisionError"],
      explanation: "`prin` adalah nama yang tidak dikenal Python. Salah ketik nama perintah menghasilkan `NameError`.",
    },
    {
      kind: "error",
      code: py(`
print("Harga:" 2000)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      explanation: "Koma di antara dua nilai terlupa. Itu kesalahan penulisan: `SyntaxError` (Python bertanya *Perhaps you forgot a comma?*).",
    },
    {
      kind: "errorLine",
      code: py(`
print("A")
print("B")
print("C")
print("D" / 0)
print("E")
`),
      options: [1, 3, 4, 5],
      explanation: "Baris 1 sampai 3 berjalan normal. Masalahnya ada di baris 4.",
    },
    {
      kind: "output",
      code: py(`
print("Halo")
print(Dunia)
print("Selesai")
`),
      options: [`Halo\n${ERROR}`, ERROR, "Halo\nDunia\nSelesai", "Halo\nSelesai"],
      explanation: "`NameError` baru ketahuan saat baris 2 dijalankan. Halo sudah sempat tampil, lalu program berhenti.",
    },
    {
      kind: "output",
      code: py(`
print("Halo")
print("Dunia)
`),
      options: [ERROR, `Halo\n${ERROR}`, "Halo\nDunia", "Halo"],
      explanation: "`SyntaxError` ditemukan saat Python membaca seluruh program, sebelum menjalankan apa pun. Jadi Halo pun tidak tampil.",
    },
    {
      kind: "choice",
      prompt: "Pesan error berbunyi `NameError: name 'Print' is not defined. Did you mean: 'print'?` Apa perbaikan yang paling tepat?",
      options: ["Ganti `Print` menjadi `print`", "Beri tanda kutip pada `Print`", "Tambahkan spasi sebelum `Print`", "Hapus kurungnya"],
      answer: 0,
      explanation: "Python bahkan sudah menyarankan perbaikannya: nama perintahnya `print`, huruf kecil.",
    },
    {
      kind: "mistake",
      code: py(`
print("Laporan nilai")
print("Matematika:", 85)
print("IPA:" 90)
print("IPS:", 88)
`),
      wrongLine: 3,
      fixed: 'print("IPA:", 90)',
      explanation: "Di baris 3, koma di antara `\"IPA:\"` dan `90` terlupa.",
    },
    {
      kind: "fix",
      prompt: "Program ini punya tiga error. Perbaiki satu per satu sampai output-nya:\n\n```text\nToko Buku Ceria\nBuku tulis: 5000\nPensil: 2000\n```",
      starter: py(`
print("Toko Buku Ceria)
Print("Buku tulis:", 5000)
print("Pensil:" 2000)
`) + "\n",
      solution: py(`
print("Toko Buku Ceria")
print("Buku tulis:", 5000)
print("Pensil:", 2000)
`),
      explanation: "Baris 1 kurang tanda kutip penutup, baris 2 memakai `Print` huruf besar, dan baris 3 kurang koma.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan hasil 12 dibagi 4. Perbaiki dua kesalahannya sampai output-nya:\n\n```text\nHasil bagi:\n3.0\n```",
      starter: py(`
print("Hasil bagi:")
  print(12 / 0)
`) + "\n",
      solution: py(`
print("Hasil bagi:")
print(12 / 4)
`),
      explanation: "Baris 2 menjorok (IndentationError) dan pembaginya nol (ZeroDivisionError). Perhatikan: error kedua baru muncul setelah error pertama diperbaiki.",
    },
    {
      kind: "order",
      prompt: "Susun tiga langkah memperbaiki error sesuai urutan yang dipelajari. Program yang tersusun benar mencetak langkah 1, 2, lalu 3.",
      lines: ['print("1. Baca baris terakhir pesan error")', 'print("2. Cari nomor barisnya")', 'print("3. Perbaiki satu kesalahan, jalankan lagi")'],
      explanation: "Baca jenis errornya dulu, lalu temukan barisnya, lalu perbaiki satu hal dan jalankan lagi.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang menampilkan output ini. Hasil baris kedua harus dihitung Python dari `100 / 4`:\n\n```text\nSkor maksimal: 100\nSeperempatnya: 25.0\n```",
      solution: py(`
print("Skor maksimal:", 100)
print("Seperempatnya:", 100 / 4)
`),
      explanation: "Hasil `/` selalu angka desimal, jadi 100 / 4 tampil sebagai 25.0.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB1: PyChapter = {
  chapterTitle: "Bab 1: Mengenal Python",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR],
};
