/**
 * Basic Python, Bab 1: Mengenal Python — Ujian Bab and Ujian Tantangan Bab
 * (format in python-tests.ts). Bab 1 comes before variables and input, so
 * every program is print() with text, numbers, + - *, commas, print() for a
 * blank line, end="", comments, and the four errors of lesson 3
 * (SyntaxError, IndentationError, NameError, ZeroDivisionError).
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB1: PyTestSet = {
  chapterTitle: "Bab 1: Mengenal Python",

  // ───────────────────────────────────────────────── Ujian Bab 1
  normal: [
    {
      kind: "output",
      code: py(`
print("Halo")
print(3 + 4)
`),
      options: ["Halo\n7", "Halo\n3 + 4", "Halo 7", '"Halo"\n7'],
      explanation: "Teks di dalam tanda kutip tampil apa adanya (tanpa tanda kutipnya). Hitungan tanpa tanda kutip tampil hasilnya.",
    },
    {
      kind: "output",
      code: py(`
print("3 + 4")
`),
      options: ["3 + 4", "7", "3+4", ERROR],
      explanation: "Di dalam tanda kutip, Python tidak menghitung apa pun.",
    },
    {
      kind: "output",
      code: py(`
print("Umur", 12, "tahun")
`),
      options: ["Umur 12 tahun", "Umur12tahun", "Umur, 12, tahun", ERROR],
      explanation: "Nilai-nilai yang dipisah koma ditampilkan dengan satu spasi di antaranya.",
    },
    {
      kind: "output",
      code: py(`
print("A")
print()
print("B")
`),
      options: ["A\n\nB", "A\nB", "A\n()\nB", "AB"],
      explanation: "`print()` tanpa isi menampilkan baris kosong.",
    },
    {
      kind: "output",
      code: py(`
print("Satu")
# print("Dua")
print("Tiga")
`),
      options: ["Satu\nTiga", "Satu\nDua\nTiga", "Satu\n# print(\"Dua\")\nTiga", "Satu"],
      explanation: "Baris yang diawali `#` adalah komentar dan dilewati Python.",
    },
    {
      kind: "output",
      code: py(`
print("Pagi", end="")
print("Siang")
`),
      options: ["PagiSiang", "Pagi\nSiang", "Pagi Siang", "Pagi"],
      explanation: "`end=\"\"` membuat `print` berikutnya menyambung di baris yang sama, tanpa spasi.",
    },
    {
      kind: "output",
      code: py(`
print("Harga:", 5 * 2000)
`),
      options: ["Harga: 10000", "Harga: 5 * 2000", "Harga:10000", "Harga: 52000"],
      explanation: "5 × 2000 = 10000, dan koma memberi satu spasi.",
    },
    {
      kind: "output",
      code: py(`
print("# bukan komentar")
`),
      options: ["# bukan komentar", "bukan komentar", "", ERROR],
      explanation: "`#` di dalam tanda kutip hanyalah teks biasa.",
    },
    {
      kind: "typed",
      code: py(`
print(15 - 6)
`),
      explanation: "15 − 6 = 9.",
    },
    {
      kind: "typed",
      code: py(`
print("Skor", 4 * 25)
`),
      explanation: "4 × 25 = 100, ditampilkan setelah Skor dengan satu spasi: Skor 100.",
    },
    {
      kind: "error",
      code: py(`
print(halo)
`),
      options: ["NameError", "SyntaxError", "IndentationError", "ZeroDivisionError"],
      explanation: "Tanpa tanda kutip, `halo` dianggap nama, dan nama itu tidak dikenal: `NameError`.",
    },
    {
      kind: "error",
      code: py(`
print("Pagi")
print("Selamat siang)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      explanation: "Tanda kutipnya tidak ditutup, jadi penulisannya salah: `SyntaxError`.",
    },
    {
      kind: "error",
      code: py(`
print("Hasil:")
print(10 / 0)
`),
      options: ["ZeroDivisionError", "SyntaxError", "NameError", "ValueError"],
      explanation: "Membagi dengan nol tidak bisa: `ZeroDivisionError`.",
    },
    {
      kind: "errorLine",
      code: py(`
print("Satu")
print("Dua")
Print("Tiga")
print("Empat")
`),
      options: [1, 2, 3, 4],
      explanation: "`Print` dengan P besar tidak dikenal Python. Error-nya di baris 3.",
    },
    {
      kind: "output",
      code: py(`
print("Mulai")
print(nama)
print("Selesai")
`),
      options: ["Mulai\n" + ERROR, ERROR, "Mulai\nnama\nSelesai", "Mulai\nSelesai"],
      explanation: "Baris 1 berjalan dan menampilkan Mulai. Di baris 2 ada `NameError`, jadi program berhenti dan Selesai tidak pernah tampil.",
    },
    {
      kind: "choice",
      prompt: "Apa gunanya tanda `#` di awal sebuah baris?",
      options: [
        "Menjadikan baris itu komentar yang dilewati Python",
        "Menampilkan baris itu dengan huruf tebal",
        "Membuat baris itu berjalan paling dulu",
        "Menghentikan program di baris itu",
      ],
      answer: 0,
      explanation: "Komentar adalah catatan untuk manusia. Python melewatinya.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan `5`.",
      options: ["`print(5)`", "`print(2 + 3)`", '`print("5")`', '`print("2 + 3")`'],
      answer: [0, 1, 2],
      explanation: '`print("5")` menampilkan teks 5, jadi tampilannya sama. `print("2 + 3")` menampilkan 2 + 3.',
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan Selamat pagi, lalu Apa kabar? Satu baris salah. Baris yang mana?",
      code: py(`
print("Selamat pagi")
Print("Apa kabar?")
`),
      wrongLine: 2,
      fixed: 'print("Apa kabar?")',
      explanation: "`print` harus ditulis dengan huruf kecil semua.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan tiga baris: Nama: Ani, Kelas: 7A, Hobi: menggambar. Satu baris salah. Baris yang mana?",
      code: py(`
print("Nama: Ani")
print("Kelas: 7A)
print("Hobi: menggambar")
`),
      wrongLine: 2,
      fixed: 'print("Kelas: 7A")',
      explanation: "Tanda kutip di baris 2 tidak ditutup.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Jumlah: 42`.",
      code: 'print("Jumlah:", 6 [___] 7)',
      answers: [["*"]],
      explanation: "6 × 7 = 42. Tanda kali ditulis `*`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Haha` (dalam satu baris).",
      code: 'print("Ha", end=[___])\nprint("ha")',
      answers: [['""', "''"]],
      explanation: '`end=""` membuat print berikutnya menyambung tanpa spasi.',
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\n1. Bangun\n2. Mandi\n3. Sarapan\n```",
      lines: ['print("1. Bangun")', 'print("2. Mandi")', 'print("3. Sarapan")'],
      distractors: ['print("2. Tidur")'],
      explanation: "Python menjalankan baris dari atas ke bawah, jadi urutan baris sama dengan urutan output.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\nNama: Ani\n\nKelas: 7A\n```",
      lines: ['print("Nama: Ani")', "print()", 'print("Kelas: 7A")'],
      distractors: ["Print()"],
      explanation: "`print()` di tengah memberi baris kosong di antara keduanya.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang menampilkan persis:\n\n```text\nNama: Budi\nUmur: 13\n```",
      solution: py(`
print("Nama: Budi")
print("Umur: 13")
`),
      explanation: "Satu `print` untuk setiap baris.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan:\n\n```text\nToko Ani\nTotal: 12000\n```\n\nPerbaiki programnya.",
      starter: py(`
print("Toko Ani)
Print("Total:", 3 * 4000)
`) + "\n",
      solution: py(`
print("Toko Ani")
print("Total:", 3 * 4000)
`),
      explanation: "Tutup tanda kutip di baris 1, dan tulis `print` dengan huruf kecil di baris 2.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 1
  challenge: [
    {
      kind: "output",
      code: py(`
print("2 + 3 =", 2 + 3)
`),
      options: ["2 + 3 = 5", "5 = 5", "2 + 3 = 2 + 3", "2 + 3 =5"],
      explanation: "Bagian dalam tanda kutip tampil apa adanya, bagian tanpa tanda kutip dihitung.",
    },
    {
      kind: "output",
      code: py(`
print("a", end=" ")
print("b", end="")
print("c")
`),
      options: ["a bc", "abc", "a b c", "a\nb\nc"],
      explanation: "Setelah a ditaruh satu spasi, setelah b tidak ada apa-apa, lalu c.",
    },
    {
      kind: "output",
      code: py(`
print(1, end="")
print()
print(2)
`),
      options: ["1\n2", "1\n\n2", "12", "1 2"],
      explanation: "`print()` di baris 2 tidak menampilkan apa-apa, hanya mengakhiri baris yang dimulai oleh 1. Tidak ada baris kosong.",
    },
    {
      kind: "output",
      code: py(`
print("Total", 3 * 4 - 2)
`),
      options: ["Total 10", "Total 6", "Total 3 * 4 - 2", "Total12-2"],
      explanation: "3 × 4 = 12, lalu 12 − 2 = 10.",
    },
    {
      kind: "output",
      code: py(`
print("x")  # print("y")
# print("z")
print("w", "#y")
`),
      options: ["x\nw #y", "x\ny\nz\nw #y", "x\nw", "x\nz\nw #y"],
      explanation: "Setelah `#` di luar tanda kutip semuanya komentar. Tapi `\"#y\"` ada di dalam tanda kutip, jadi tetap tampil.",
    },
    {
      kind: "output",
      code: py(`
print("A")
print(1 / 0)
print("B")
`),
      options: ["A\n" + ERROR, ERROR, "A\nB", "A\n0\nB"],
      explanation: "Baris 1 sempat berjalan. Baris 2 membagi dengan nol, jadi program berhenti sebelum B.",
    },
    {
      kind: "output",
      code: py(`
print("A")
print("B; print("C")
`),
      options: [ERROR, "A\n" + ERROR, "A\nB; print(C", "A\nB\nC"],
      explanation: "Ini `SyntaxError` (salah tulis tanda kutip). Kesalahan penulisan diperiksa sebelum program berjalan, jadi A pun tidak sempat tampil.",
    },
    {
      kind: "output",
      code: py(`
print("Halo", end="!")
print()
`),
      options: ["Halo!", "Halo\n!", "Halo !", "Halo"],
      explanation: "`end` menentukan apa yang ditulis di akhir. Di sini tanda seru, lalu `print()` mengakhiri barisnya.",
    },
    {
      kind: "typed",
      code: py(`
print(7 * 8 - 6)
`),
      explanation: "7 × 8 = 56, lalu 56 − 6 = 50.",
    },
    {
      kind: "typed",
      code: py(`
print("Tahun", 2026 - 13)
`),
      explanation: "2026 − 13 = 2013: Tahun 2013.",
    },
    {
      kind: "typed",
      code: py(`
print("A", end="")
print("B", end="")
print("C")
`),
      explanation: "Ketiganya menyambung tanpa spasi: ABC.",
    },
    {
      kind: "error",
      code: py(`
print("Halo"
print("Dunia")
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      explanation: "Kurung di baris 1 tidak ditutup: `SyntaxError`.",
    },
    {
      kind: "error",
      code: " print(\"Halo\")",
      options: ["IndentationError", "SyntaxError", "NameError", "ZeroDivisionError"],
      explanation: "Ada spasi di awal baris. Python menganggapnya salah letak: `IndentationError`.",
    },
    {
      kind: "error",
      code: py(`
print(Halo dunia)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      explanation: "Dua kata tanpa tanda kutip dan tanpa koma tidak bisa dibaca Python: `SyntaxError`. (Kalau hanya satu kata, misalnya `print(Halo)`, error-nya `NameError`.)",
    },
    {
      kind: "errorLine",
      code: py(`
print("Satu")
print(2 * 3)
print(5 / 0)
print("Empat")
`),
      options: [1, 2, 3, 4],
      explanation: "Membagi dengan nol di baris 3.",
    },
    {
      kind: "errorLine",
      code: py(`
print("Satu")
print("Dua")
print("Tiga")
print("Empat)
`),
      options: [1, 2, 3, 4],
      explanation: "Tanda kutip di baris 4 tidak ditutup. Karena ini `SyntaxError`, baris 1–3 pun tidak sempat tampil, tapi yang dilaporkan tetap baris 4.",
    },
    {
      kind: "output",
      code: py(`
print("Harga #1")  # mahal
`),
      options: ["Harga #1", "Harga", "Harga #1  # mahal", "Harga #1 mahal"],
      explanation: "`#` pertama ada di dalam tanda kutip (teks). `#` kedua di luar tanda kutip, jadi sisa barisnya komentar.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan persis `Halo Ani` (satu spasi).",
      options: ['`print("Halo Ani")`', '`print("Halo", "Ani")`', '`print("Halo" "Ani")`', '`print("Halo ", "Ani")`'],
      answer: [0, 1],
      explanation: '`"Halo" "Ani"` tanpa koma menempel jadi HaloAni. `"Halo ", "Ani"` memberi dua spasi: spasi di dalam teks ditambah spasi dari koma.',
    },
    {
      kind: "choice",
      prompt: "Sebuah program punya 10 baris `print`. Baris ke-7 berisi tanda kutip yang tidak ditutup. Berapa baris output yang muncul saat program dijalankan?",
      options: ["0", "6", "7", "9"],
      answer: 0,
      explanation: "Tanda kutip yang tidak ditutup adalah `SyntaxError`, yang ditemukan sebelum program mulai berjalan. Jadi tidak ada yang tampil sama sekali.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Total: 15` lalu `Selesai`. Satu baris salah. Baris yang mana?",
      code: py(`
print("Total:" 15)
print("Selesai")
`),
      wrongLine: 1,
      fixed: 'print("Total:", 15)',
      explanation: "Teks dan angka harus dipisah koma.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `AniBudi` dalam satu baris, lalu `Citra` di baris berikutnya. Satu baris salah. Baris yang mana?",
      code: py(`
print("Ani")
print("Budi")
print("Citra")
`),
      wrongLine: 1,
      fixed: 'print("Ani", end="")',
      explanation: 'Supaya Budi menyambung tepat setelah Ani, baris 1 butuh `end=""`.',
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya:\n\n```text\nLuas: 40\nSisa: 12\n```",
      code: 'print("Luas:", 8 [___] 5)\nprint("Sisa:", 20 [___] 8)',
      answers: [["*"], ["-"]],
      explanation: "8 × 5 = 40 dan 20 − 8 = 12.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\nHalo, Ani!\nSelesai\n```",
      lines: ['print("Halo,", end=" ")', 'print("Ani!")', 'print("Selesai")'],
      distractors: ['print("Ani!", end="")'],
      explanation: 'Halo, dengan `end=" "` disambung Ani! di baris yang sama, lalu Selesai di baris baru.',
    },
    {
      kind: "write",
      prompt: "Tulis program yang menampilkan kotak ini persis (tiga spasi di tengah baris kedua):\n\n```text\n*****\n*   *\n*****\n```",
      solution: py(`
print("*****")
print("*   *")
print("*****")
`),
      explanation: "Satu `print` untuk setiap baris, dan spasi di dalam tanda kutip ikut tampil.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan:\n\n```text\nKartu Pelajar\nNama: Sari\nKelas: 7B\n```\n\nAda tiga kesalahan. Perbaiki programnya.",
      starter: py(`
print("Kartu Pelajar)
Print("Nama:", "Sari")
print("Kelas:" "7B")
`) + "\n",
      solution: py(`
print("Kartu Pelajar")
print("Nama:", "Sari")
print("Kelas:", "7B")
`),
      explanation: 'Tutup tanda kutip di baris 1, tulis `print` dengan huruf kecil, dan beri koma di baris 3. Tanpa koma, `"Kelas:" "7B"` menempel menjadi Kelas:7B.',
    },
  ],
};
