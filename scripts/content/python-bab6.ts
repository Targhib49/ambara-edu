/**
 * Basic Python, Bab 6: Perulangan (Dec 2026 revamp). The eight lessons already
 * exist and are live (python-loop.ts, built by setup-python-stepwise.ts); this
 * file only adds the after-lesson pair for each and the chapter's new title.
 * Built by scripts/setup-python-pairs.ts 6, which never touches the lessons.
 *
 * No quiz program may loop forever: the builder runs every starter too.
 */
import { py } from "./python-stepwise";
import { PYTHON_LOOP } from "./python-loop";
import { ERROR } from "./python-quiz";
import type { LivePairs } from "./python-bab5";

const [L1, L2, L3, L4, L5, L6, L7, L8] = PYTHON_LOOP.lessons.map((l) => l.title);

export const PYTHON_BAB6: LivePairs = {
  currentTitle: PYTHON_LOOP.chapterTitle,
  chapterTitle: "Bab 6: Perulangan",
  lessonTitles: PYTHON_LOOP.lessons.map((l) => l.title),
  pairs: [
    // ─────────────────────────────────────────── 1. for dan range(n)
    {
      lessonTitle: L1,
      warmup: [
        {
          kind: "output",
          code: py(`
for i in range(3):
    print("Halo")
`),
          options: ["Halo\nHalo\nHalo", "Halo\nHalo", "Halo\nHalo\nHalo\nHalo", "Halo"],
          hints: ["`range(3)` mengulang 3 kali."],
          explanation: "Blok yang menjorok diulang 3 kali.",
        },
        {
          kind: "output",
          code: py(`
for i in range(4):
    print(i)
`),
          options: ["0\n1\n2\n3", "1\n2\n3\n4", "0\n1\n2\n3\n4", "4"],
          hints: ["`i` dimulai dari 0.", "Angka terakhir adalah 4 − 1."],
          explanation: "`range(4)` memberi 0, 1, 2, 3. Angka 4 tidak ikut.",
        },
        {
          kind: "error",
          code: py(`
for i in range(3)
    print("ulang")
`),
          options: ["SyntaxError", "IndentationError", "NameError", "TypeError"],
          hints: ["Lihat akhir baris `for`."],
          explanation: "Baris `for` harus diakhiri titik dua, sama seperti `if`.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi supaya program mencetak `*` sebanyak 5 baris.",
          code: 'for i in range([___]):\n    print("*")',
          answers: [["5"]],
          hints: ["Isi `range` dengan banyaknya pengulangan."],
          explanation: "`range(5)` mengulang 5 kali.",
        },
        {
          kind: "choice",
          prompt: "Angka berapa saja yang diberikan `range(5)`?",
          options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "5"],
          answer: 0,
          hints: ["Mulai dari 0, dan angka 5 tidak ikut."],
          explanation: "`range(n)` memberi 0 sampai n − 1.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
for i in range(2):
    print("A")
print("B")
`),
          options: ["A\nA\nB", "A\nB\nA\nB", "A\nA\nB\nB", "A\nB"],
          explanation: "Hanya baris yang menjorok yang diulang. `print(\"B\")` dijalankan sekali, setelah loop.",
        },
        {
          kind: "output",
          code: py(`
for i in range(3):
    print(i + 1)
`),
          options: ["1\n2\n3", "0\n1\n2", "1\n2\n3\n4", "3"],
          explanation: "`i` berisi 0, 1, 2, jadi `i + 1` berisi 1, 2, 3.",
        },
        {
          kind: "typed",
          code: py(`
for i in range(5):
    x = i
print(x)
`),
          explanation: "Putaran terakhir mengisi `x` dengan 4.",
        },
        {
          kind: "error",
          code: py(`
n = input()
for i in range(n):
    print("ok")
`),
          stdin: "3\n",
          options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
          explanation: "`range` butuh angka, bukan teks: `TypeError`. Pakai `int(input())`.",
        },
        {
          kind: "errorLine",
          code: py(`
print("Mulai")
for i in range(3)
    print(i)
`),
          options: [1, 2, 3],
          explanation: "Titik dua di akhir baris 2 terlupa.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya mencetak 1 sampai 5. Satu baris salah. Baris yang mana?",
          code: py(`
for i in range(5):
    print(i)
`),
          wrongLine: 2,
          fixed: "    print(i + 1)",
          explanation: "`i` dimulai dari 0. Untuk nomor yang dimulai dari 1, cetak `i + 1`.",
        },
        {
          kind: "order",
          prompt: "Pengguna mengetik 2. Susun barisnya supaya output-nya:\n\n```text\nMulai 2\nbaris\nbaris\nSelesai\n```",
          lines: ["n = int(input())", 'print("Mulai", n)', "for i in range(n):", '    print("baris")', 'print("Selesai")'],
          stdin: "2\n",
          explanation: "Baca n, cetak Mulai, ulangi baris n kali, lalu Selesai sekali di luar loop.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua baris `for` yang mengulang tepat 3 kali.",
          options: ["`for i in range(3):`", "`for i in range(4):`", "`for x in range(3):`", "`for i in range(2):`"],
          answer: [0, 2],
          explanation: "Nama variabel loop bebas. Yang menentukan banyaknya putaran adalah angka di `range`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca bilangan bulat n, lalu menampilkan `Halo` sebanyak n baris. Untuk 3:\n\n```text\nHalo\nHalo\nHalo\n```",
          solution: py(`
n = int(input())
for i in range(n):
    print("Halo")
`),
          tests: [{ input: "3\n" }, { input: "1\n" }, { input: "5\n", hidden: true }],
          explanation: "`range(n)` mengulang n kali.",
        },
        {
          kind: "fix",
          prompt: "Program ini error. Perbaiki supaya mencetak nomor 1 sampai n. Untuk 3:\n\n```text\nNomor 1\nNomor 2\nNomor 3\n```",
          starter: py(`
n = input()
for i in range(n):
    print("Nomor", i)
`) + "\n",
          solution: py(`
n = int(input())
for i in range(n):
    print("Nomor", i + 1)
`),
          tests: [{ input: "3\n" }, { input: "1\n" }, { input: "4\n", hidden: true }],
          explanation: "Ubah input menjadi angka dengan `int()`, dan cetak `i + 1` supaya mulai dari 1.",
        },
      ],
    },

    // ─────────────────────────────────────────── 2. range lengkap
    {
      lessonTitle: L2,
      warmup: [
        {
          kind: "output",
          code: py(`
for i in range(2, 5):
    print(i)
`),
          options: ["2\n3\n4", "2\n3\n4\n5", "3\n4\n5", "0\n1\n2\n3\n4"],
          hints: ["Mulai dari 2.", "Angka berhenti (5) tidak ikut."],
          explanation: "`range(2, 5)` memberi 2, 3, 4.",
        },
        {
          kind: "output",
          code: py(`
for i in range(0, 10, 3):
    print(i)
`),
          options: ["0\n3\n6\n9", "0\n3\n6", "3\n6\n9", "0\n3\n6\n9\n12"],
          hints: ["Mulai dari 0, melompat 3.", "Berhenti sebelum 10."],
          explanation: "0, 3, 6, 9. Lompatan berikutnya, 12, sudah lewat 10.",
        },
        {
          kind: "output",
          code: py(`
for i in range(3, 0, -1):
    print(i)
`),
          options: ["3\n2\n1", "3\n2\n1\n0", "1\n2\n3", "2\n1\n0"],
          hints: ["Langkah −1 berarti menghitung mundur.", "Angka berhenti (0) tidak ikut."],
          explanation: "Mundur dari 3, berhenti sebelum 0: 3, 2, 1.",
        },
        {
          kind: "error",
          code: py(`
for i in range(1, 5, 0):
    print(i)
`),
          options: ["ValueError", "TypeError", "SyntaxError", "NameError"],
          hints: ["Melompat 0 berarti tidak pernah bergerak."],
          explanation: "Langkah 0 tidak boleh: `ValueError`.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi supaya program mencetak 1 sampai 10.",
          code: "for i in range(1, [___]):\n    print(i)",
          answers: [["11"]],
          hints: ["Angka berhenti tidak ikut dicetak."],
          explanation: "Untuk sampai 10, angka berhentinya 11.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
for i in range(10, 0, -3):
    print(i)
`),
          options: ["10\n7\n4\n1", "10\n7\n4", "10\n7\n4\n1\n-2", "7\n4\n1"],
          explanation: "Mundur 3-3 dari 10: 10, 7, 4, 1. Berikutnya −2 sudah lewat 0.",
        },
        {
          kind: "output",
          code: py(`
for i in range(5, 1):
    print(i)
print("selesai")
`),
          options: ["selesai", "5\n4\n3\n2\nselesai", "5\n4\n3\n2\n1\nselesai", ERROR],
          explanation: "Tanpa langkah negatif, `range` hanya bisa naik. Dari 5 naik ke 1 tidak mungkin, jadi loop tidak berjalan sama sekali.",
        },
        {
          kind: "typed",
          code: py(`
for i in range(2, 20, 5):
    akhir = i
print(akhir)
`),
          explanation: "2, 7, 12, 17. Yang terakhir 17.",
        },
        {
          kind: "error",
          code: py(`
for i in range(0, 2, 0.5):
    print(i)
`),
          options: ["TypeError", "ValueError", "SyntaxError", "NameError"],
          explanation: "`range` hanya menerima bilangan bulat: `TypeError`.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya menghitung mundur 5, 4, 3, 2, 1 lalu `Meluncur!`. Yang tampil hanya `Meluncur!`. Satu baris salah. Baris yang mana?",
          code: py(`
for i in range(5, 0):
    print(i)
print("Meluncur!")
`),
          wrongLine: 1,
          fixed: "for i in range(5, 0, -1):",
          explanation: "Menghitung mundur butuh langkah negatif: `range(5, 0, -1)`.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua yang mencetak 1, 3, 5, 7, 9.",
          options: ["`range(1, 10, 2)`", "`range(1, 11, 2)`", "`range(1, 9, 2)`", "`range(0, 10, 2)`"],
          answer: [0, 1],
          explanation: "`range(1, 9, 2)` berhenti di 7, dan `range(0, 10, 2)` memberi bilangan genap.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi supaya program mencetak bilangan genap 2 sampai 10.",
          code: "for i in range(2, 11, [___]):\n    print(i)",
          answers: [["2"]],
          explanation: "Melompat 2 dari 2: 2, 4, 6, 8, 10.",
        },
        {
          kind: "vars",
          code: py(`
for i in range(10, 0, -2):
    terakhir = i
`),
          vars: ["terakhir"],
          explanation: "10, 8, 6, 4, 2. Berikutnya 0 tidak ikut, jadi yang terakhir 2.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca bilangan bulat n, lalu menghitung mundur dari n sampai 1, dan diakhiri `Mulai!`. Untuk 3:\n\n```text\n3\n2\n1\nMulai!\n```",
          solution: py(`
n = int(input())
for i in range(n, 0, -1):
    print(i)
print("Mulai!")
`),
          tests: [{ input: "3\n" }, { input: "1\n" }, { input: "6\n", hidden: true }],
          explanation: "`range(n, 0, -1)` memberi n sampai 1.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca bilangan bulat n, lalu mencetak kelipatan 5 dari 5 sampai n (n ikut kalau kelipatan 5). Untuk 20:\n\n```text\n5\n10\n15\n20\n```",
          solution: py(`
n = int(input())
for i in range(5, n + 1, 5):
    print(i)
`),
          tests: [{ input: "20\n" }, { input: "12\n" }, { input: "35\n", hidden: true }],
          explanation: "Supaya n ikut, angka berhentinya `n + 1`.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya mencetak n kelipatan 3 pertama, tapi yang terakhir selalu hilang. Untuk 4:\n\n```text\n3\n6\n9\n12\n```\n\nPerbaiki programnya.",
          starter: py(`
n = int(input())
for i in range(3, 3 * n, 3):
    print(i)
`) + "\n",
          solution: py(`
n = int(input())
for i in range(3, 3 * n + 1, 3):
    print(i)
`),
          tests: [{ input: "4\n" }, { input: "1\n" }, { input: "10\n", hidden: true }],
          explanation: "Angka berhenti tidak ikut. Supaya 3 × n ikut, berhentinya harus lebih dari 3 × n.",
        },
      ],
    },

    // ─────────────────────────────────────────── 3. Akumulator
    {
      lessonTitle: L3,
      warmup: [
        {
          kind: "output",
          code: py(`
total = 0
for i in range(1, 4):
    total = total + i
print(total)
`),
          options: ["6", "3", "1\n3\n6", "0"],
          hints: ["`i` berisi 1, 2, 3.", "0 + 1 + 2 + 3 = ?"],
          explanation: "total menjadi 1, lalu 3, lalu 6. Dicetak sekali setelah loop.",
        },
        {
          kind: "output",
          code: py(`
total = 0
for i in range(1, 4):
    total = total + i
    print(total)
`),
          options: ["1\n3\n6", "6", "1\n2\n3", "0\n1\n3"],
          hints: ["Sekarang `print` ada di dalam loop, jadi ikut diulang."],
          explanation: "Isi total dicetak setiap putaran: 1, 3, 6.",
        },
        {
          kind: "output",
          code: py(`
hitung = 0
for i in range(5):
    hitung += 1
print(hitung)
`),
          options: ["5", "4", "1", "10"],
          hints: ["Setiap putaran, hitung bertambah 1."],
          explanation: "Ada 5 putaran, jadi hitung menjadi 5.",
        },
        {
          kind: "choice",
          prompt: "Akumulator untuk mengalikan (misalnya menghitung faktorial) harus dimulai dari …",
          options: ["1", "0", "kosong (`\"\"`)", "angka terakhir"],
          answer: 0,
          hints: ["Apa hasilnya kalau 0 dikalikan dengan angka apa pun?"],
          explanation: "Kalau dimulai dari 0, hasil perkaliannya selalu 0. Mulai dari 1.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi nilai awal akumulatornya supaya output-nya `15` (1 + 2 + 3 + 4 + 5).",
          code: "total = [___]\nfor i in range(1, 6):\n    total = total + i\nprint(total)",
          answers: [["0"]],
          hints: ["Sebelum menjumlah apa pun, totalnya …"],
          explanation: "Akumulator penjumlahan dimulai dari 0.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
for i in range(1, 4):
    total = 0
    total = total + i
print(total)
`),
          options: ["3", "6", "0", ERROR],
          explanation: "`total = 0` ada di dalam loop, jadi direset setiap putaran. Yang tersisa hanya 0 + 3.",
        },
        {
          kind: "error",
          code: py(`
for i in range(3):
    total = total + i
print(total)
`),
          options: ["NameError", "TypeError", "ValueError", "SyntaxError"],
          explanation: "Saat putaran pertama, `total` belum pernah diberi isi: `NameError`. Siapkan `total = 0` sebelum loop.",
        },
        {
          kind: "typed",
          code: py(`
hasil = 1
for i in range(1, 5):
    hasil = hasil * i
print(hasil)
`),
          explanation: "1 × 1 × 2 × 3 × 4 = 24.",
        },
        {
          kind: "output",
          code: py(`
teks = ""
for i in range(3):
    teks = teks + "ab"
print(teks)
`),
          options: ["ababab", "ab", "ab\nab\nab", "aaabbb"],
          explanation: "Teks juga bisa dikumpulkan: \"ab\" disambung tiga kali.",
        },
        {
          kind: "vars",
          code: py(`
total = 0
hitung = 0
for i in range(2, 11, 2):
    total = total + i
    hitung = hitung + 1
`),
          vars: ["total", "hitung"],
          explanation: "2 + 4 + 6 + 8 + 10 = 30, dalam 5 putaran.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya menjumlahkan n angka yang diketik. Untuk 3 lalu 4, 5, 6, output-nya seharusnya 15. Satu baris salah. Baris yang mana?",
          code: py(`
n = int(input())
total = 0
for i in range(n):
    angka = int(input())
    total = total + i
print(total)
`),
          stdin: "3\n4\n5\n6\n",
          wrongLine: 5,
          fixed: "    total = total + angka",
          explanation: "Yang dijumlahkan seharusnya angka yang diketik, bukan nomor putaran `i`.",
        },
        {
          kind: "order",
          prompt: "Susun barisnya supaya output-nya `6` (1 + 2 + 3).",
          lines: ["total = 0", "for i in range(1, 4):", "    total = total + i", "print(total)"],
          explanation: "Siapkan sebelum loop, tambahkan di dalam loop, cetak setelah loop.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua pernyataan yang benar tentang akumulator.",
          options: ["Disiapkan sebelum loop", "Diubah di dalam loop", "Paling baik disiapkan di dalam loop", "Hasilnya biasanya dicetak setelah loop"],
          answer: [0, 1, 3],
          explanation: "Akumulator di dalam loop direset setiap putaran.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca bilangan bulat n, lalu menampilkan jumlah 1 + 2 + … + n. Untuk 4:\n\n```text\n10\n```",
          solution: py(`
n = int(input())
total = 0
for i in range(1, n + 1):
    total = total + i
print(total)
`),
          tests: [{ input: "4\n" }, { input: "1\n" }, { input: "100\n", hidden: true }],
          explanation: "Akumulator dari 0, tambahkan i untuk i dari 1 sampai n.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca n, lalu membaca n bilangan bulat (satu per baris), dan menampilkan jumlahnya. Untuk 3 lalu 10, 20, 5:\n\n```text\n35\n```",
          solution: py(`
n = int(input())
total = 0
for i in range(n):
    total = total + int(input())
print(total)
`),
          tests: [{ input: "3\n10\n20\n5\n" }, { input: "1\n7\n" }, { input: "4\n-2\n8\n0\n1\n", hidden: true }],
          explanation: "Baca satu angka di setiap putaran dan tambahkan ke total.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya menghitung faktorial n (1 × 2 × … × n), tapi hasilnya selalu 0. Untuk 4:\n\n```text\n24\n```\n\nPerbaiki programnya.",
          starter: py(`
n = int(input())
hasil = 0
for i in range(1, n + 1):
    hasil = hasil * i
print(hasil)
`) + "\n",
          solution: py(`
n = int(input())
hasil = 1
for i in range(1, n + 1):
    hasil = hasil * i
print(hasil)
`),
          tests: [{ input: "4\n" }, { input: "1\n" }, { input: "6\n", hidden: true }],
          explanation: "Akumulator perkalian dimulai dari 1.",
        },
      ],
    },

    // ─────────────────────────────────────────── 4. Loop + if
    {
      lessonTitle: L4,
      warmup: [
        {
          kind: "output",
          code: py(`
for i in range(1, 7):
    if i % 2 == 0:
        print(i)
`),
          options: ["2\n4\n6", "1\n3\n5", "1\n2\n3\n4\n5\n6", "2\n4"],
          hints: ["`if` diperiksa di setiap putaran.", "Yang dicetak hanya yang genap."],
          explanation: "Dari 1 sampai 6, yang genap 2, 4, 6.",
        },
        {
          kind: "output",
          code: py(`
hitung = 0
for i in range(1, 11):
    if i % 3 == 0:
        hitung += 1
print(hitung)
`),
          options: ["3", "10", "4", "18"],
          hints: ["Kelipatan 3 dari 1 sampai 10: 3, 6, …"],
          explanation: "3, 6, 9: ada 3 kelipatan 3.",
        },
        {
          kind: "choice",
          prompt: "`if` yang ada di dalam loop diperiksa …",
          options: ["di setiap putaran", "hanya di putaran pertama", "hanya di putaran terakhir", "sekali, sebelum loop"],
          answer: 0,
          hints: ["`if` itu menjorok di dalam loop, jadi ikut diulang."],
          explanation: "Semua yang ada di dalam loop, termasuk `if`, dijalankan ulang di setiap putaran.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi operatornya supaya program mencetak bilangan ganjil 1, 3, 5.",
          code: "for i in range(1, 6):\n    if i % 2 [___] 0:\n        print(i)",
          answers: [["!="]],
          hints: ["Bilangan ganjil sisa baginya bukan 0."],
          explanation: "Ganjil: `i % 2 != 0`.",
        },
        {
          kind: "output",
          code: py(`
for i in range(1, 7):
    if i % 3 == 0:
        print("Fizz")
    else:
        print(i)
`),
          options: ["1\n2\nFizz\n4\n5\nFizz", "Fizz\nFizz", "1\n2\n4\n5", "1\n2\nFizz\n4\n5\n6"],
          hints: ["Setiap putaran mencetak satu baris: Fizz atau angkanya."],
          explanation: "Kelipatan 3 diganti Fizz, yang lain dicetak angkanya.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
n = int(input())
terbesar = 0
for i in range(n):
    x = int(input())
    if x > terbesar:
        terbesar = x
print(terbesar)
`),
          stdin: "4\n5\n9\n3\n8\n",
          options: ["9", "8", "5", "25"],
          explanation: "Juara sementara berganti menjadi 5, lalu 9, dan tidak ada yang lebih besar setelahnya.",
        },
        {
          kind: "typed",
          code: py(`
n = int(input())
lulus = 0
for i in range(n):
    nilai = int(input())
    if nilai >= 75:
        lulus += 1
print(lulus)
`),
          stdin: "4\n80\n60\n75\n90\n",
          explanation: "80, 75 dan 90 minimal 75: ada 3.",
        },
        {
          kind: "error",
          code: py(`
n = int(input())
for i in range(n):
    x = input()
    if x > 50:
        print(x)
`),
          stdin: "2\n70\n30\n",
          options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
          explanation: "`x` berisi teks, dan teks tidak bisa dibandingkan dengan angka: `TypeError`.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya menampilkan angka terbesar. Untuk 3 lalu 4, 9, 2, output-nya seharusnya 9, tapi yang tampil 0. Satu baris salah. Baris yang mana?",
          code: py(`
n = int(input())
terbesar = 0
for i in range(n):
    x = int(input())
    if x < terbesar:
        terbesar = x
print(terbesar)
`),
          stdin: "3\n4\n9\n2\n",
          wrongLine: 5,
          fixed: "    if x > terbesar:",
          explanation: "Juara sementara diganti kalau ada yang lebih besar: `x > terbesar`.",
        },
        {
          kind: "vars",
          code: py(`
genap = 0
ganjil = 0
for i in range(1, 11):
    if i % 2 == 0:
        genap = genap + i
    else:
        ganjil = ganjil + 1
`),
          vars: ["genap", "ganjil"],
          explanation: "genap menjumlah 2 + 4 + 6 + 8 + 10 = 30. ganjil menghitung 1, 3, 5, 7, 9: ada 5.",
        },
        {
          kind: "output",
          code: py(`
for i in range(1, 6):
    if i == 3:
        print("tiga")
print(i)
`),
          options: ["tiga\n5", "tiga\n3", "1\n2\ntiga\n4\n5", "tiga"],
          explanation: "Hanya `print(\"tiga\")` yang di dalam loop. `print(i)` dijalankan sekali setelah loop, saat `i` sudah 5.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua pernyataan yang benar.",
          options: ["Untuk menghitung yang memenuhi syarat, tambahkan 1 di dalam `if`", "Juara sementara disiapkan sebelum loop", "Untuk membaca banyak angka, baca satu angka di setiap putaran", "`if` di dalam loop hanya diperiksa sekali"],
          answer: [0, 1, 2],
          explanation: "`if` di dalam loop diperiksa di setiap putaran.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi operatornya supaya program menghitung banyaknya bilangan lebih dari 10. Untuk 3 lalu 12, 5, 20, output-nya `2`.",
          code: "n = int(input())\nbanyak = 0\nfor i in range(n):\n    x = int(input())\n    if x > 10:\n        banyak = banyak [___] 1\nprint(banyak)",
          stdin: "3\n12\n5\n20\n",
          answers: [["+"]],
          explanation: "Menghitung = menambah 1 setiap kali syaratnya terpenuhi.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca n, lalu n bilangan bulat, dan menampilkan berapa banyak yang genap. Untuk 4 lalu 3, 8, 10, 7:\n\n```text\n2\n```",
          solution: py(`
n = int(input())
genap = 0
for i in range(n):
    x = int(input())
    if x % 2 == 0:
        genap = genap + 1
print(genap)
`),
          tests: [{ input: "4\n3\n8\n10\n7\n" }, { input: "2\n1\n3\n" }, { input: "5\n2\n4\n6\n8\n0\n", hidden: true }],
          explanation: "Akumulator penghitung yang bertambah di dalam `if`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca n, lalu n nilai (bilangan bulat positif), dan menampilkan nilai tertinggi. Untuk 3 lalu 70, 95, 88:\n\n```text\n95\n```",
          solution: py(`
n = int(input())
tertinggi = 0
for i in range(n):
    nilai = int(input())
    if nilai > tertinggi:
        tertinggi = nilai
print(tertinggi)
`),
          tests: [{ input: "3\n70\n95\n88\n" }, { input: "1\n40\n" }, { input: "4\n10\n20\n30\n25\n", hidden: true }],
          explanation: "Juara sementara disiapkan sebelum loop dan diganti saat ada yang lebih besar.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya menghitung berapa siswa yang lulus (nilai 75 ke atas), tapi hasilnya paling banyak 1. Untuk 4 lalu 80, 90, 60, 75:\n\n```text\n3\n```\n\nPerbaiki programnya.",
          starter: py(`
n = int(input())
for i in range(n):
    lulus = 0
    nilai = int(input())
    if nilai >= 75:
        lulus = lulus + 1
print(lulus)
`) + "\n",
          solution: py(`
n = int(input())
lulus = 0
for i in range(n):
    nilai = int(input())
    if nilai >= 75:
        lulus = lulus + 1
print(lulus)
`),
          tests: [{ input: "4\n80\n90\n60\n75\n" }, { input: "2\n50\n60\n" }, { input: "3\n100\n75\n76\n", hidden: true }],
          explanation: "`lulus = 0` harus sebelum loop. Di dalam loop, ia direset setiap putaran.",
        },
      ],
    },

    // ─────────────────────────────────────────── 5. for pada teks
    {
      lessonTitle: L5,
      warmup: [
        {
          kind: "output",
          code: py(`
for huruf in "abc":
    print(huruf)
`),
          options: ["a\nb\nc", "abc", "a b c", "0\n1\n2"],
          hints: ["Setiap putaran mengambil satu huruf."],
          explanation: "`for` pada teks mengambil satu huruf di setiap putaran.",
        },
        {
          kind: "output",
          code: py(`
hitung = 0
for huruf in "ab c":
    hitung += 1
print(hitung)
`),
          options: ["4", "3", "2", "1"],
          hints: ["Spasi juga sebuah karakter."],
          explanation: "a, b, spasi, c: 4 karakter.",
        },
        {
          kind: "output",
          code: py(`
print("a" in "kata")
`),
          options: ["True", "False", "1", ERROR],
          hints: ["`in` bertanya: apakah ada di dalam?"],
          explanation: "Huruf a ada di dalam \"kata\".",
        },
        {
          kind: "error",
          code: py(`
for angka in 123:
    print(angka)
`),
          options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
          hints: ["`for` bisa mengambil huruf dari teks. Apakah 123 teks?"],
          explanation: "Angka tidak bisa diambil satu per satu seperti teks: `TypeError`.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi kata kuncinya supaya program mencetak huruf P, y, t, h, o, n satu per baris.",
          code: 'for huruf [___] "Python":\n    print(huruf)',
          answers: [["in"]],
          hints: ["Kata yang sama dengan `for i ... range(5)`."],
          explanation: "`for huruf in teks:`.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
vokal = 0
for huruf in "budi":
    if huruf in "aiueo":
        vokal += 1
print(vokal)
`),
          options: ["2", "4", "1", "3"],
          explanation: "u dan i adalah vokal.",
        },
        {
          kind: "output",
          code: py(`
vokal = 0
for huruf in "Andi":
    if huruf in "aiueo":
        vokal += 1
print(vokal)
`),
          options: ["1", "2", "0", "4"],
          explanation: "Hanya i yang terhitung. \"A\" (besar) tidak ada di \"aiueo\" (kecil).",
        },
        {
          kind: "typed",
          code: py(`
balik = ""
for huruf in "abc":
    balik = huruf + balik
print(balik)
`),
          explanation: "Setiap huruf disambung di depan: a, ba, cba.",
        },
        {
          kind: "output",
          code: py(`
salin = ""
for huruf in "k-a-t-a":
    if huruf != "-":
        salin = salin + huruf
print(salin)
`),
          options: ["kata", "k-a-t-a", "----", "atak"],
          explanation: "Semua karakter kecuali `-` disambung di belakang.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya membalik kata. Untuk ruang, output-nya seharusnya `gnaur`. Satu baris salah. Baris yang mana?",
          code: py(`
kata = input()
balik = ""
for huruf in kata:
    balik = balik + huruf
print(balik)
`),
          stdin: "ruang\n",
          wrongLine: 4,
          fixed: "    balik = huruf + balik",
          explanation: "Menyambung di belakang menyalin kata. Untuk membalik, sambung di depan.",
        },
        {
          kind: "vars",
          code: py(`
hitung = 0
for huruf in "banana":
    if huruf == "a":
        hitung = hitung + 1
`),
          vars: ["hitung"],
          explanation: "\"banana\" punya tiga huruf a.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua yang bernilai `True`.",
          options: ['`"a" in "Bandung"`', '`"B" in "bandung"`', '`" " in "ibu kota"`', '`"ku" in "buku"`'],
          answer: [0, 2, 3],
          explanation: "\"bandung\" ditulis huruf kecil semua, jadi \"B\" tidak ada di dalamnya.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi kata kuncinya supaya program menghitung vokal. Untuk sekolah, output-nya `3`.",
          code: 'kata = input()\nvokal = 0\nfor huruf in kata:\n    if huruf [___] "aiueo":\n        vokal += 1\nprint(vokal)',
          stdin: "sekolah\n",
          answers: [["in"]],
          explanation: "`huruf in \"aiueo\"` bertanya apakah huruf itu vokal.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca sebuah teks, lalu menampilkan banyaknya huruf a (besar maupun kecil). Untuk Ada apa:\n\n```text\n4\n```",
          solution: py(`
teks = input()
hitung = 0
for huruf in teks.lower():
    if huruf == "a":
        hitung = hitung + 1
print(hitung)
`),
          tests: [{ input: "Ada apa\n" }, { input: "Kota Lama\n" }, { input: "budi\n", hidden: true }],
          explanation: "`.lower()` menyamakan huruf besar dan kecil sebelum dihitung.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca sebuah teks, lalu menampilkannya tanpa spasi. Untuk ibu kota baru:\n\n```text\nibukotabaru\n```",
          solution: py(`
teks = input()
hasil = ""
for huruf in teks:
    if huruf != " ":
        hasil = hasil + huruf
print(hasil)
`),
          tests: [{ input: "ibu kota baru\n" }, { input: "halo\n" }, { input: "a b c d\n", hidden: true }],
          explanation: "Akumulator teks: sambung setiap karakter yang bukan spasi.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya menghitung vokal, tapi huruf besar tidak terhitung. Untuk IBU, output-nya seharusnya:\n\n```text\n2\n```\n\nPerbaiki programnya.",
          starter: py(`
kata = input()
vokal = 0
for huruf in kata:
    if huruf in "aiueo":
        vokal += 1
print(vokal)
`) + "\n",
          solution: py(`
kata = input()
vokal = 0
for huruf in kata.lower():
    if huruf in "aiueo":
        vokal += 1
print(vokal)
`),
          tests: [{ input: "IBU\n" }, { input: "Andi\n" }, { input: "sekolah\n", hidden: true }],
          explanation: "Ubah dulu katanya menjadi huruf kecil dengan `.lower()`.",
        },
      ],
    },

    // ─────────────────────────────────────────── 6. while
    {
      lessonTitle: L6,
      warmup: [
        {
          kind: "output",
          code: py(`
i = 1
while i <= 3:
    print(i)
    i = i + 1
`),
          options: ["1\n2\n3", "1\n2", "1\n2\n3\n4", "0\n1\n2"],
          hints: ["Periksa syaratnya sebelum setiap putaran.", "Saat i menjadi 4, syaratnya False."],
          explanation: "1, 2, 3 dicetak. Saat i = 4, `4 <= 3` False dan loop berhenti.",
        },
        {
          kind: "output",
          code: py(`
i = 10
while i < 5:
    print(i)
    i = i + 1
print("selesai")
`),
          options: ["selesai", "10\nselesai", "5\n6\n7\n8\n9\nselesai", ERROR],
          hints: ["Apakah `10 < 5`?"],
          explanation: "Syaratnya sudah False sejak awal, jadi loop tidak berjalan sama sekali.",
        },
        {
          kind: "choice",
          prompt: "Apa yang terjadi kalau isi `while` tidak pernah mengubah variabel yang diperiksa syaratnya?",
          options: ["Loop berjalan terus tanpa berhenti", "Loop berjalan sekali", "Loop tidak berjalan", "Python otomatis menambah 1"],
          answer: 0,
          hints: ["Kalau syaratnya True dan tidak ada yang berubah, apakah ia bisa menjadi False?"],
          explanation: "Syaratnya tetap True selamanya: infinite loop.",
        },
        {
          kind: "output",
          code: py(`
i = 1
while i < 20:
    i = i * 2
print(i)
`),
          options: ["32", "16", "20", "64"],
          hints: ["i menjadi 2, 4, 8, 16, …", "Setelah 16, apakah `16 < 20`?"],
          explanation: "16 < 20 masih True, jadi i menjadi 32. Lalu `32 < 20` False.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi operatornya supaya program menghitung mundur 3, 2, 1.",
          code: "n = 3\nwhile n [___] 0:\n    print(n)\n    n = n - 1",
          answers: [[">", "!="]],
          hints: ["Ulangi selama n masih lebih dari 0."],
          explanation: "`while n > 0:` berhenti saat n menjadi 0.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
n = 123
total = 0
while n > 0:
    total = total + n % 10
    n = n // 10
print(total)
`),
          options: ["6", "123", "3", "321"],
          explanation: "Ambil digit terakhir dengan `% 10`, buang dengan `// 10`: 3 + 2 + 1 = 6.",
        },
        {
          kind: "typed",
          code: py(`
tabungan = 0
hari = 0
while tabungan < 100:
    tabungan = tabungan + 30
    hari = hari + 1
print(hari)
`),
          explanation: "30, 60, 90, 120: setelah 4 hari, tabungan tidak lagi kurang dari 100.",
        },
        {
          kind: "output",
          code: py(`
rahasia = 7
tebak = int(input())
while tebak != rahasia:
    print("Salah")
    tebak = int(input())
print("Benar")
`),
          stdin: "3\n5\n7\n",
          options: ["Salah\nSalah\nBenar", "Salah\nSalah\nSalah\nBenar", "Benar", "Salah\nBenar"],
          explanation: "3 dan 5 salah, lalu 7 benar dan loop berhenti.",
        },
        {
          kind: "vars",
          code: py(`
n = 5
langkah = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    langkah = langkah + 1
`),
          vars: ["n", "langkah"],
          explanation: "5 → 16 → 8 → 4 → 2 → 1: lima langkah.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya mencetak 1 sampai 5, tapi yang tampil hanya `Selesai`. Satu baris salah. Baris yang mana?",
          code: py(`
i = 1
while i >= 5:
    print(i)
    i = i + 1
print("Selesai")
`),
          wrongLine: 2,
          fixed: "while i <= 5:",
          explanation: "`1 >= 5` sudah False sejak awal. Syarat yang benar: selama i paling banyak 5.",
        },
        {
          kind: "order",
          prompt: "Pengguna mengetik 3. Susun barisnya supaya output-nya:\n\n```text\n3\n2\n1\nHabis\n```",
          lines: ["n = int(input())", "while n > 0:", "    print(n)", "    n = n - 1", 'print("Habis")'],
          stdin: "3\n",
          explanation: "Siapkan n, periksa di baris while, cetak lalu ubah di dalam loop.",
        },
        {
          kind: "multi",
          prompt: "Kapan `while` lebih cocok daripada `for`?",
          options: ["Mengulang sampai pengguna menebak dengan benar", "Mencetak 1 sampai 10", "Menabung sampai uangnya cukup", "Mengambil setiap huruf dari teks"],
          answer: [0, 2],
          explanation: "`while` untuk mengulang sampai sesuatu terjadi. Kalau banyaknya putaran sudah diketahui, `for` lebih mudah.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi operatornya supaya program menghitung banyak digit. Untuk 4071, output-nya `4`.",
          code: "n = int(input())\ndigit = 0\nwhile n > 0:\n    n = n [___] 10\n    digit = digit + 1\nprint(digit)",
          stdin: "4071\n",
          answers: [["//"]],
          explanation: "`n // 10` membuang digit terakhir.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang terus membaca bilangan bulat sampai pengguna mengetik 0, lalu menampilkan jumlah semua angka sebelum 0. Untuk 5, 3, 0:\n\n```text\n8\n```",
          solution: py(`
total = 0
x = int(input())
while x != 0:
    total = total + x
    x = int(input())
print(total)
`),
          tests: [{ input: "5\n3\n0\n" }, { input: "0\n" }, { input: "10\n-4\n7\n2\n0\n", hidden: true }],
          explanation: "Baca angka pertama sebelum loop, lalu baca angka berikutnya di akhir setiap putaran.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca bilangan bulat positif, lalu menampilkan jumlah digitnya. Untuk 2026:\n\n```text\n10\n```",
          solution: py(`
n = int(input())
total = 0
while n > 0:
    total = total + n % 10
    n = n // 10
print(total)
`),
          tests: [{ input: "2026\n" }, { input: "7\n" }, { input: "99999\n", hidden: true }],
          explanation: "`n % 10` mengambil digit terakhir, `n // 10` membuangnya.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya menghitung mundur dari n, lalu `Meluncur!`, tapi hitungannya tidak tampil. Untuk 3:\n\n```text\n3\n2\n1\nMeluncur!\n```\n\nPerbaiki programnya.",
          starter: py(`
n = int(input())
while n < 0:
    print(n)
    n = n - 1
print("Meluncur!")
`) + "\n",
          solution: py(`
n = int(input())
while n > 0:
    print(n)
    n = n - 1
print("Meluncur!")
`),
          tests: [{ input: "3\n" }, { input: "1\n" }, { input: "5\n", hidden: true }],
          explanation: "Ulangi selama n lebih dari 0: `while n > 0:`.",
        },
      ],
    },

    // ─────────────────────────────────────────── 7. break dan continue
    {
      lessonTitle: L7,
      warmup: [
        {
          kind: "output",
          code: py(`
for i in range(1, 10):
    if i == 4:
        break
    print(i)
`),
          options: ["1\n2\n3", "1\n2\n3\n4", "4", "1\n2\n3\n5\n6\n7\n8\n9"],
          hints: ["`break` keluar dari loop sekarang juga.", "Apakah 4 sempat dicetak?"],
          explanation: "Saat i = 4, loop berhenti sebelum `print`.",
        },
        {
          kind: "output",
          code: py(`
for i in range(1, 6):
    if i == 3:
        continue
    print(i)
`),
          options: ["1\n2\n4\n5", "1\n2", "1\n2\n3\n4\n5", "3"],
          hints: ["`continue` melewati sisa putaran ini saja."],
          explanation: "Putaran i = 3 dilewati. Loop lanjut ke 4 dan 5.",
        },
        {
          kind: "error",
          code: py(`
x = 5
if x > 3:
    break
`),
          options: ["SyntaxError", "NameError", "TypeError", "IndentationError"],
          hints: ["`break` keluar dari apa?"],
          explanation: "`break` hanya boleh di dalam loop: `SyntaxError`.",
        },
        {
          kind: "choice",
          prompt: "Apa yang dilakukan `continue`?",
          options: ["Melewati sisa putaran ini, lalu lanjut ke putaran berikutnya", "Keluar dari loop", "Mengulang putaran yang sama", "Menghentikan program"],
          answer: 0,
          hints: ["Bedakan dengan `break`, yang keluar dari loop."],
          explanation: "`continue` = lewati. `break` = keluar.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi kata kuncinya supaya program hanya mencetak bilangan pertama di atas 20 yang habis dibagi 7, yaitu `21`.",
          code: "for i in range(21, 100):\n    if i % 7 == 0:\n        print(i)\n        [___]",
          answers: [["break"]],
          hints: ["Setelah ketemu, loop harus berhenti."],
          explanation: "`break` menghentikan loop setelah bilangan pertama ditemukan.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
for i in range(1, 6):
    if i == 3:
        break
    print(i)
print("selesai")
`),
          options: ["1\n2\nselesai", "1\n2", "1\n2\n4\n5\nselesai", "1\n2\n3\nselesai"],
          explanation: "`break` keluar dari loop, lalu program lanjut ke baris setelah loop.",
        },
        {
          kind: "typed",
          code: py(`
total = 0
for i in range(1, 8):
    if i % 2 == 0:
        continue
    total = total + i
print(total)
`),
          explanation: "Bilangan genap dilewati: 1 + 3 + 5 + 7 = 16.",
        },
        {
          kind: "output",
          code: py(`
total = 0
while True:
    x = int(input())
    if x == 0:
        break
    total = total + x
print(total)
`),
          stdin: "4\n6\n0\n",
          options: ["10", "4", "0", "6"],
          explanation: "4 dan 6 dijumlahkan. Saat 0 diketik, `break` menghentikan loop.",
        },
        {
          kind: "output",
          code: py(`
for i in range(5):
    print(i)
    if i == 1:
        break
`),
          options: ["0\n1", "0", "0\n1\n2", "1"],
          explanation: "Kali ini `print` sebelum `if`, jadi 1 sempat dicetak sebelum `break`.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya mencetak 1 sampai 6 kecuali 4, tapi yang tampil hanya 1, 2, 3. Satu baris salah. Baris yang mana?",
          code: py(`
for i in range(1, 7):
    if i == 4:
        break
    print(i)
`),
          wrongLine: 3,
          fixed: "        continue",
          explanation: "Untuk melewati satu putaran, pakai `continue`. `break` menghentikan seluruh loop.",
        },
        {
          kind: "vars",
          code: py(`
n = 15
pembagi = 0
for i in range(2, n):
    if n % i == 0:
        pembagi = i
        break
`),
          vars: ["pembagi"],
          explanation: "15 tidak habis dibagi 2, tapi habis dibagi 3. Loop berhenti di situ.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua pernyataan yang benar.",
          options: ["`break` dan `continue` hanya boleh di dalam loop", "`while True:` perlu `break` supaya bisa berhenti", "`continue` keluar dari loop", "Setelah `break`, program lanjut ke baris setelah loop"],
          answer: [0, 1, 3],
          explanation: "`continue` tidak keluar, hanya melewati sisa putaran ini.",
        },
        {
          kind: "order",
          prompt: "Pengguna mengetik apel, jeruk, selesai (satu per baris). Susun barisnya supaya output-nya:\n\n```text\napel\njeruk\n```",
          lines: ["while True:", "    kata = input()", '    if kata == "selesai":', "        break", "    print(kata)"],
          stdin: "apel\njeruk\nselesai\n",
          explanation: "Baca kata, keluar kalau selesai, kalau tidak cetak katanya.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang terus membaca bilangan bulat sampai pengguna mengetik bilangan negatif, lalu menampilkan berapa banyak bilangan (bukan negatif) yang sudah dibaca. Untuk 4, 0, 7, -1:\n\n```text\n3\n```",
          solution: py(`
banyak = 0
while True:
    x = int(input())
    if x < 0:
        break
    banyak = banyak + 1
print(banyak)
`),
          tests: [{ input: "4\n0\n7\n-1\n" }, { input: "-5\n" }, { input: "1\n2\n3\n4\n5\n-2\n", hidden: true }],
          explanation: "`while True:` dengan `break` saat bilangan negatif muncul.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca n, lalu n bilangan bulat, dan menampilkan jumlah bilangan yang positif saja. Untuk 4 lalu 5, -3, 2, -1:\n\n```text\n7\n```",
          solution: py(`
n = int(input())
total = 0
for i in range(n):
    x = int(input())
    if x <= 0:
        continue
    total = total + x
print(total)
`),
          tests: [{ input: "4\n5\n-3\n2\n-1\n" }, { input: "2\n-1\n-2\n" }, { input: "3\n10\n0\n20\n", hidden: true }],
          explanation: "Lewati yang bukan positif dengan `continue` (atau tambahkan hanya di dalam `if x > 0`).",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya mencetak 1 sampai n kecuali kelipatan 3, tapi berhenti terlalu cepat. Untuk 7:\n\n```text\n1\n2\n4\n5\n7\n```\n\nPerbaiki programnya.",
          starter: py(`
n = int(input())
for i in range(1, n + 1):
    if i % 3 == 0:
        break
    print(i)
`) + "\n",
          solution: py(`
n = int(input())
for i in range(1, n + 1):
    if i % 3 == 0:
        continue
    print(i)
`),
          tests: [{ input: "7\n" }, { input: "2\n" }, { input: "10\n", hidden: true }],
          explanation: "Melewati satu putaran: `continue`, bukan `break`.",
        },
      ],
    },

    // ─────────────────────────────────────────── 8. Loop bersarang
    {
      lessonTitle: L8,
      warmup: [
        {
          kind: "output",
          code: py(`
for i in range(2):
    for j in range(3):
        print(i, j)
`),
          options: ["0 0\n0 1\n0 2\n1 0\n1 1\n1 2", "0 0\n1 1", "0 0\n1 0\n0 1\n1 1\n0 2\n1 2", "0 0\n0 1\n0 2"],
          hints: ["Untuk setiap i, loop dalam berjalan penuh: j = 0, 1, 2."],
          explanation: "i = 0 dengan j 0, 1, 2, lalu i = 1 dengan j 0, 1, 2.",
        },
        {
          kind: "output",
          code: py(`
hitung = 0
for i in range(3):
    for j in range(4):
        hitung += 1
print(hitung)
`),
          options: ["12", "7", "4", "3"],
          hints: ["Loop dalam berjalan 4 kali di setiap putaran luar."],
          explanation: "3 putaran luar × 4 putaran dalam = 12.",
        },
        {
          kind: "output",
          code: py(`
for i in range(2):
    for j in range(3):
        print("*", end="")
    print()
`),
          options: ["***\n***", "**\n**\n**", "******", "*\n*\n*\n*\n*\n*"],
          hints: ['`end=""` membuat bintang tercetak bersebelahan.', "`print()` di loop luar pindah baris setelah setiap baris bintang."],
          explanation: "2 baris, masing-masing 3 bintang.",
        },
        {
          kind: "choice",
          prompt: "Dalam loop bersarang, loop dalam …",
          options: ["berjalan penuh di setiap putaran loop luar", "berjalan sekali saja", "berjalan bergantian dengan loop luar", "hanya berjalan di putaran terakhir"],
          answer: 0,
          hints: ["Loop dalam adalah bagian dari isi loop luar."],
          explanation: "Isi loop luar, termasuk loop dalam, dijalankan ulang di setiap putaran luar.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi supaya kelima bintang tercetak dalam satu baris: `*****`.",
          code: 'for i in range(5):\n    print("*", end=[___])',
          answers: [['""', "''"]],
          hints: ["Akhiri setiap `print` dengan teks kosong, bukan pindah baris."],
          explanation: '`end=""` membuat `print` tidak pindah baris.',
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
for i in range(1, 4):
    for j in range(i):
        print("*", end="")
    print()
`),
          options: ["*\n**\n***", "***\n**\n*", "***\n***\n***", "*\n*\n*"],
          explanation: "Baris ke-i punya i bintang: segitiga.",
        },
        {
          kind: "output",
          code: py(`
for i in range(2):
    for j in range(2):
        print("*", end="")
        print()
`),
          options: ["*\n*\n*\n*", "**\n**", "****", "*\n*"],
          explanation: "`print()` ikut di loop dalam, jadi pindah baris setelah setiap bintang.",
        },
        {
          kind: "typed",
          code: py(`
total = 0
for i in range(1, 3):
    for j in range(1, 3):
        total = total + i * j
print(total)
`),
          explanation: "1×1 + 1×2 + 2×1 + 2×2 = 1 + 2 + 2 + 4 = 9.",
        },
        {
          kind: "error",
          code: py(`
for i in range(3):
    for j in range(3):
    print(i, j)
`),
          options: ["IndentationError", "SyntaxError", "NameError", "TypeError"],
          explanation: "Isi loop dalam harus menjorok lebih dalam lagi.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya mencetak persegi 3 baris × 4 bintang, tapi setiap bintang tercetak di baris sendiri. Satu baris salah. Baris yang mana?",
          code: py(`
for i in range(3):
    for j in range(4):
        print("*", end="")
        print()
`),
          wrongLine: 4,
          fixed: "    print()",
          explanation: "`print()` seharusnya di loop luar, setelah loop dalam selesai.",
        },
        {
          kind: "vars",
          code: py(`
pasangan = 0
for i in range(4):
    for j in range(4):
        if i < j:
            pasangan = pasangan + 1
`),
          vars: ["pasangan"],
          explanation: "(0,1) (0,2) (0,3) (1,2) (1,3) (2,3): 6 pasangan.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua pernyataan yang benar.",
          options: ['`print("*", end="")` tidak pindah baris', "`print()` kosong hanya pindah baris", "Loop dalam boleh memakai variabel loop luar", "Loop bersarang 3 × 4 berjalan 7 kali"],
          answer: [0, 1, 2],
          explanation: "3 × 4 berarti 12 putaran dalam, bukan 7.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi supaya program mencetak segitiga. Untuk 3:\n\n```text\n*\n**\n***\n```",
          code: 'n = int(input())\nfor i in range(1, n + 1):\n    for j in range([___]):\n        print("*", end="")\n    print()',
          stdin: "3\n",
          answers: [["i"]],
          explanation: "Baris ke-i punya i bintang, jadi loop dalam berjalan `range(i)`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca n, lalu mencetak persegi n × n dari tanda `#`. Untuk 3:\n\n```text\n###\n###\n###\n```",
          solution: py(`
n = int(input())
for i in range(n):
    for j in range(n):
        print("#", end="")
    print()
`),
          tests: [{ input: "3\n" }, { input: "1\n" }, { input: "5\n", hidden: true }],
          explanation: "Loop luar untuk baris, loop dalam untuk kolom, `print()` setelah setiap baris.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca n, lalu mencetak segitiga angka: baris ke-i berisi angka 1 sampai i tanpa spasi. Untuk 4:\n\n```text\n1\n12\n123\n1234\n```",
          solution: py(`
n = int(input())
for i in range(1, n + 1):
    for j in range(1, i + 1):
        print(j, end="")
    print()
`),
          tests: [{ input: "4\n" }, { input: "1\n" }, { input: "6\n", hidden: true }],
          explanation: "Loop dalam mencetak 1 sampai i dengan `end=\"\"`.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya mencetak segitiga terbalik, tapi semua bintang tercetak dalam satu baris. Untuk 3:\n\n```text\n***\n**\n*\n```\n\nPerbaiki programnya.",
          starter: py(`
n = int(input())
for i in range(n, 0, -1):
    for j in range(i):
        print("*", end="")
print()
`) + "\n",
          solution: py(`
n = int(input())
for i in range(n, 0, -1):
    for j in range(i):
        print("*", end="")
    print()
`),
          tests: [{ input: "3\n" }, { input: "1\n" }, { input: "5\n", hidden: true }],
          explanation: "`print()` harus di dalam loop luar, supaya pindah baris setelah setiap baris bintang.",
        },
      ],
    },
  ],
};
