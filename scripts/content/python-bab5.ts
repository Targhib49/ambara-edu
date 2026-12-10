/**
 * Basic Python, Bab 5: Percabangan (Dec 2026 revamp). The six lessons already
 * exist and are live (python-if.ts, built by setup-python-stepwise.ts); this
 * file only adds the after-lesson pair for each — a Pemanasan and an Uji
 * pemahaman — and the chapter's new "Bab 5" title. Built by
 * scripts/setup-python-pairs.ts 5, which never touches the lessons.
 */
import { py } from "./python-stepwise";
import { PYTHON_IF } from "./python-if";
import { ERROR, type PyQuestion } from "./python-quiz";

export type LivePairs = {
  /** The chapter's title before the revamp, as setup-python-stepwise.ts made it. */
  currentTitle: string;
  /** The new "Bab N: …" title. */
  chapterTitle: string;
  /** Every lesson title in the unit, in order: the pairs must match them. */
  lessonTitles: string[];
  pairs: { lessonTitle: string; warmup: PyQuestion[]; check: PyQuestion[] }[];
};

const [L1, L2, L3, L4, L5, L6] = PYTHON_IF.lessons.map((l) => l.title);

export const PYTHON_BAB5: LivePairs = {
  currentTitle: PYTHON_IF.chapterTitle,
  chapterTitle: "Bab 5: Percabangan",
  lessonTitles: PYTHON_IF.lessons.map((l) => l.title),
  pairs: [
    // ─────────────────────────────────────────── 1. Membandingkan Nilai
    {
      lessonTitle: L1,
      warmup: [
        {
          kind: "output",
          code: py(`
print(5 > 3)
`),
          options: ["True", "False", "5 > 3", ERROR],
          hints: ["Perbandingan menghasilkan True atau False.", "Apakah 5 lebih dari 3?"],
          explanation: "5 memang lebih dari 3, jadi hasilnya True.",
        },
        {
          kind: "output",
          code: py(`
print(7 != 7)
`),
          options: ["False", "True", "7", ERROR],
          hints: ["`!=` artinya tidak sama dengan."],
          explanation: "7 sama dengan 7, jadi `7 != 7` bernilai False.",
        },
        {
          kind: "output",
          code: py(`
x = 10
print(x >= 10)
`),
          options: ["True", "False", "10", "x >= 10"],
          hints: ["`>=` artinya lebih dari atau sama dengan."],
          explanation: "10 sama dengan 10, jadi `>=` bernilai True.",
        },
        {
          kind: "error",
          code: py(`
print(5 = 5)
`),
          options: ["SyntaxError", "NameError", "TypeError", "ValueError"],
          hints: ["Satu `=` artinya menyimpan, bukan membandingkan."],
          explanation: "Untuk membandingkan, pakai `==`. Satu `=` di sini tidak bisa dibaca Python: `SyntaxError`.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi dengan operator yang memeriksa apakah kedua nilai sama, supaya output-nya `True`.",
          code: 'kata = "ya"\nprint(kata [___] "ya")',
          answers: [["=="]],
          hints: ["Operator sama dengan ditulis dua tanda."],
          explanation: "`==` memeriksa apakah dua nilai sama.",
        },
        {
          kind: "choice",
          prompt: "Apa beda `=` dan `==`?",
          options: ["`=` menyimpan nilai, `==` membandingkan", "Keduanya sama saja", "`=` membandingkan, `==` menyimpan", "`==` hanya untuk angka"],
          answer: 0,
          hints: ["Ingat: satu `=` sudah kamu pakai sejak Bab 2 untuk variabel."],
          explanation: "Satu `=` menyimpan nilai ke variabel, dua `==` bertanya apakah sama.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
a = 3
b = 8
print(a < b, a == b)
`),
          options: ["True False", "False True", "True True", "3 8"],
          explanation: "3 < 8 benar, 3 == 8 salah.",
        },
        {
          kind: "output",
          code: py(`
print("abc" == "ABC")
`),
          options: ["False", "True", ERROR, "abc"],
          explanation: "Huruf besar dan kecil berbeda, jadi kedua teks tidak sama.",
        },
        {
          kind: "typed",
          code: py(`
umur = 13
print(umur >= 13)
`),
          explanation: "13 >= 13 bernilai True.",
        },
        {
          kind: "output",
          code: py(`
n = input()
print(n == 5)
`),
          stdin: "5\n",
          options: ["False", "True", ERROR, "5"],
          explanation: "`n` berisi teks \"5\", sedangkan 5 adalah angka. Teks dan angka tidak pernah sama.",
        },
        {
          kind: "error",
          code: py(`
n = input()
print(n > 5)
`),
          stdin: "7\n",
          options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
          explanation: "Teks tidak bisa dibandingkan lebih besar atau lebih kecil dengan angka: `TypeError`. Ubah dulu dengan `int()`.",
        },
        {
          kind: "output",
          code: py(`
print(type(3 > 2))
`),
          options: ["<class 'bool'>", "<class 'int'>", "<class 'str'>", "True"],
          explanation: "Hasil perbandingan bertipe bool.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua perbandingan yang bernilai `True`.",
          options: ["`10 >= 10`", "`3 != 3`", "`2 < 5`", '`"a" == "a"`'],
          answer: [0, 2, 3],
          explanation: "`3 != 3` salah, karena 3 sama dengan 3.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya menampilkan `True` kalau nilai yang diketik 100. Satu baris salah. Baris yang mana?",
          code: py(`
nilai = int(input())
sempurna = nilai = 100
print(sempurna)
`),
          stdin: "100\n",
          wrongLine: 2,
          fixed: "sempurna = nilai == 100",
          explanation: "Untuk membandingkan, pakai `==`. Dengan `=`, angka 100 hanya disimpan.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi dengan operator lebih dari, supaya output-nya `True`.",
          code: "print(10 [___] 3)",
          answers: [[">"]],
          explanation: "10 > 3 bernilai True.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca sebuah nilai (bilangan bulat), lalu menampilkan apakah nilai itu minimal 75 (`True` atau `False`). Untuk 80:\n\n```text\nTrue\n```",
          solution: py(`
nilai = int(input())
print(nilai >= 75)
`),
          tests: [{ input: "80\n" }, { input: "75\n" }, { input: "60\n", hidden: true }],
          explanation: "`nilai >= 75` menghasilkan True atau False, dan bisa langsung ditampilkan.",
        },
        {
          kind: "fix",
          prompt: "Program ini seharusnya memeriksa apakah dua angka yang diketik sama nilainya. Untuk 5 dan 05, output-nya:\n\n```text\nTrue\n```\n\nPerbaiki programnya.",
          starter: py(`
a = input()
b = input()
print(a == b)
`) + "\n",
          solution: py(`
a = int(input())
b = int(input())
print(a == b)
`),
          tests: [{ input: "5\n05\n" }, { input: "7\n8\n" }, { input: "12\n12\n", hidden: true }],
          explanation: "Sebagai teks, \"5\" dan \"05\" berbeda. Sebagai angka, keduanya 5.",
        },
      ],
    },

    // ─────────────────────────────────────────── 2. if
    {
      lessonTitle: L2,
      warmup: [
        {
          kind: "output",
          code: py(`
x = 7
if x > 5:
    print("besar")
print("selesai")
`),
          options: ["besar\nselesai", "selesai", "besar", "selesai\nbesar"],
          hints: ["Apakah 7 > 5?", "Baris terakhir tidak menjorok, jadi selalu dijalankan."],
          explanation: "Syaratnya True, jadi besar dicetak, lalu selesai.",
        },
        {
          kind: "output",
          code: py(`
x = 3
if x > 5:
    print("besar")
print("selesai")
`),
          options: ["selesai", "besar\nselesai", "besar", "(tidak ada output)"],
          hints: ["Apakah 3 > 5?", "Kalau syaratnya False, blok yang menjorok dilewati."],
          explanation: "Syaratnya False, jadi blok `if` dilewati. Hanya selesai yang dicetak.",
        },
        {
          kind: "error",
          code: py(`
x = 8
if x > 5
    print("ya")
`),
          options: ["SyntaxError", "IndentationError", "NameError", "TypeError"],
          hints: ["Lihat akhir baris `if`."],
          explanation: "Titik dua di akhir baris `if` terlupa: `SyntaxError`.",
        },
        {
          kind: "error",
          code: py(`
x = 8
if x > 5:
print("ya")
`),
          options: ["IndentationError", "SyntaxError", "NameError", "TypeError"],
          hints: ["Isi blok `if` harus menjorok."],
          explanation: "Baris setelah `if ...:` harus menjorok: `IndentationError`.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi tandanya supaya program menampilkan `Demam`.",
          code: 'suhu = 38\nif suhu > 37[___]\n    print("Demam")',
          answers: [[":"]],
          hints: ["Baris `if` selalu diakhiri satu tanda."],
          explanation: "Baris `if` diakhiri titik dua.",
        },
        {
          kind: "choice",
          prompt: "Baris yang ditulis rata kiri setelah blok `if` (tidak menjorok) …",
          options: ["selalu dijalankan", "hanya dijalankan kalau syaratnya True", "hanya dijalankan kalau syaratnya False", "membuat error"],
          answer: 0,
          hints: ["Baris itu sudah di luar `if`."],
          explanation: "Baris yang kembali rata kiri ada di luar `if`, jadi selalu dijalankan.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
n = int(input())
if n > 10:
    print("A")
    print("B")
print("C")
`),
          stdin: "15\n",
          options: ["A\nB\nC", "C", "A\nC", "A\nB"],
          explanation: "15 > 10, jadi kedua baris di dalam blok dijalankan, lalu C.",
        },
        {
          kind: "output",
          code: py(`
n = int(input())
if n > 10:
    print("A")
print("B")
if n > 2:
    print("C")
`),
          stdin: "4\n",
          options: ["B\nC", "A\nB\nC", "B", "C"],
          explanation: "4 > 10 salah (A dilewati), B selalu dicetak, dan 4 > 2 benar (C dicetak).",
        },
        {
          kind: "typed",
          code: py(`
skor = 80
if skor >= 75:
    print("Lulus")
`),
          explanation: "80 >= 75 bernilai True, jadi Lulus dicetak.",
        },
        {
          kind: "errorLine",
          code: py(`
nilai = 90
if nilai > 80
    print("Hebat")
print("Selesai")
`),
          options: [1, 2, 3, 4],
          explanation: "Titik dua di akhir baris 2 terlupa.",
        },
        {
          kind: "output",
          code: py(`
x = 12
if x > 10:
    print("lebih dari 10")
if x > 5:
    print("lebih dari 5")
`),
          options: ["lebih dari 10\nlebih dari 5", "lebih dari 10", "lebih dari 5", "(tidak ada output)"],
          explanation: "Dua `if` terpisah diperiksa sendiri-sendiri, dan keduanya True.",
        },
        {
          kind: "mistake",
          prompt: "Program ini seharusnya menampilkan `Dingin` hanya kalau suhu di bawah 20, dan `Selesai` selalu. Untuk 25, output-nya seharusnya `Selesai`. Satu baris salah. Baris yang mana?",
          code: py(`
suhu = int(input())
if suhu < 20:
    print("Dingin")
    print("Selesai")
`),
          stdin: "25\n",
          wrongLine: 4,
          fixed: 'print("Selesai")',
          explanation: "Baris 4 menjorok, jadi ikut di dalam `if`. Supaya selalu dijalankan, tulis rata kiri.",
        },
        {
          kind: "order",
          prompt: "Pengguna mengetik 8. Susun barisnya supaya output-nya:\n\n```text\ngenap\nselesai\n```",
          lines: ["n = int(input())", "if n % 2 == 0:", '    print("genap")', 'print("selesai")'],
          stdin: "8\n",
          explanation: "Baca angkanya, periksa genap, cetak di dalam blok, lalu selesai di luar blok.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua yang wajib ada pada sebuah `if`.",
          options: ["Titik dua di akhir baris `if`", "Blok yang menjorok di bawahnya", "Tanda kurung di sekitar syarat", "Sebuah `else`"],
          answer: [0, 1],
          explanation: "Kurung di sekitar syarat boleh tapi tidak wajib, dan `else` juga tidak wajib.",
        },
        {
          kind: "blanks",
          prompt: "Orang berumur 17 tahun ke atas boleh membuat KTP. Lengkapi operatornya.",
          code: 'umur = 17\nif umur [___] 17:\n    print("Boleh membuat KTP")',
          answers: [[">="]],
          explanation: "17 tahun ke atas artinya `>= 17`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca sebuah bilangan bulat. Kalau lebih dari 100, tampilkan `Terlalu besar`. Setelah itu, selalu tampilkan `Angka: ` dan angkanya. Untuk 150:\n\n```text\nTerlalu besar\nAngka: 150\n```",
          solution: py(`
n = int(input())
if n > 100:
    print("Terlalu besar")
print("Angka:", n)
`),
          tests: [{ input: "150\n" }, { input: "50\n" }, { input: "100\n", hidden: true }],
          explanation: "`print(\"Angka:\", n)` ditulis rata kiri supaya selalu dijalankan.",
        },
        {
          kind: "fix",
          prompt: "Program ini error. Perbaiki supaya `Lulus` tampil hanya untuk nilai 75 ke atas, dan nilainya selalu ditampilkan. Untuk 80:\n\n```text\nLulus\nNilai: 80\n```",
          starter: py(`
nilai = int(input())
if nilai >= 75
print("Lulus")
print("Nilai:", nilai)
`) + "\n",
          solution: py(`
nilai = int(input())
if nilai >= 75:
    print("Lulus")
print("Nilai:", nilai)
`),
          tests: [{ input: "80\n" }, { input: "60\n" }, { input: "75\n", hidden: true }],
          explanation: "Tambahkan titik dua, dan jorokkan `print(\"Lulus\")` supaya masuk ke blok `if`.",
        },
      ],
    },

    // ─────────────────────────────────────────── 3. if–else
    {
      lessonTitle: L3,
      warmup: [
        {
          kind: "output",
          code: py(`
n = int(input())
if n % 2 == 0:
    print("genap")
else:
    print("ganjil")
`),
          stdin: "4\n",
          options: ["genap", "ganjil", "genap\nganjil", ERROR],
          hints: ["4 % 2 = 0."],
          explanation: "4 % 2 == 0 bernilai True, jadi blok `if` yang dijalankan.",
        },
        {
          kind: "output",
          code: py(`
x = 3
if x > 5:
    print("A")
else:
    print("B")
`),
          options: ["B", "A", "A\nB", "(tidak ada output)"],
          hints: ["Apakah 3 > 5?", "Kalau syarat `if` False, blok `else` yang dijalankan."],
          explanation: "3 > 5 salah, jadi `else` yang dijalankan.",
        },
        {
          kind: "error",
          code: py(`
x = 3
if x > 5:
    print("besar")
else x <= 5:
    print("kecil")
`),
          options: ["SyntaxError", "IndentationError", "NameError", "TypeError"],
          hints: ["`else` tidak pernah punya syarat."],
          explanation: "`else` tidak boleh diberi syarat: `SyntaxError`.",
        },
        {
          kind: "choice",
          prompt: "Kapan blok `else` dijalankan?",
          options: ["Saat syarat `if` bernilai False", "Selalu, setelah blok `if`", "Saat syarat `if` bernilai True", "Saat syarat `else` bernilai True"],
          answer: 0,
          hints: ["`else` artinya kalau tidak."],
          explanation: "`else` dijalankan hanya kalau syarat `if` bernilai False.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi kata kuncinya supaya output-nya `Anak-anak`.",
          code: 'umur = 10\nif umur >= 13:\n    print("Remaja")\n[___]:\n    print("Anak-anak")',
          answers: [["else"]],
          hints: ["Kata kunci untuk kalau tidak."],
          explanation: "`else:` dijalankan saat `umur >= 13` bernilai False.",
        },
        {
          kind: "output",
          code: py(`
nilai = 70
if nilai >= 75:
    print("Lulus")
else:
    print("Remedial")
print("Terima kasih")
`),
          options: ["Remedial\nTerima kasih", "Lulus\nTerima kasih", "Remedial", "Terima kasih"],
          hints: ["Tepat satu dari blok `if` atau `else` yang jalan.", "Baris terakhir ada di luar keduanya."],
          explanation: "70 >= 75 salah, jadi Remedial. Baris terakhir selalu dijalankan.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
n = int(input())
if n > 10:
    print("besar")
else:
    print("kecil")
print("selesai")
`),
          stdin: "15\n",
          options: ["besar\nselesai", "kecil\nselesai", "besar\nkecil\nselesai", "besar"],
          explanation: "15 > 10, jadi besar, lalu selesai.",
        },
        {
          kind: "typed",
          code: py(`
n = int(input())
if n % 2 == 0:
    print("genap")
else:
    print("ganjil")
`),
          stdin: "7\n",
          explanation: "7 % 2 = 1, bukan 0, jadi ganjil.",
        },
        {
          kind: "error",
          code: py(`
x = 5
if x > 3:
    print("ya")
  else:
    print("tidak")
`),
          options: ["IndentationError", "SyntaxError", "NameError", "TypeError"],
          explanation: "`else` harus sejajar dengan `if`. Di sini menjorok dua spasi: `IndentationError`.",
        },
        {
          kind: "output",
          code: py(`
saldo = 5000
harga = 7000
if saldo >= harga:
    print("Beli")
    saldo = saldo - harga
else:
    print("Uang kurang")
print(saldo)
`),
          options: ["Uang kurang\n5000", "Beli\n-2000", "Uang kurang\n-2000", "Beli\n5000"],
          explanation: "5000 >= 7000 salah, jadi saldo tidak dikurangi.",
        },
        {
          kind: "vars",
          code: py(`
a = 8
b = 3
if a > b:
    besar = a
else:
    besar = b
`),
          vars: ["besar"],
          explanation: "8 > 3, jadi `besar` mendapat isi `a`.",
        },
        {
          kind: "mistake",
          prompt: "Nilai 75 ke atas seharusnya `Lulus`. Untuk 75, program ini menampilkan `Belum lulus`. Satu baris salah. Baris yang mana?",
          code: py(`
nilai = int(input())
if nilai > 75:
    print("Lulus")
else:
    print("Belum lulus")
`),
          stdin: "75\n",
          wrongLine: 2,
          fixed: "if nilai >= 75:",
          explanation: "75 ke atas termasuk 75, jadi operatornya `>=`.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua pernyataan yang benar.",
          options: ["Tepat satu dari blok `if` atau `else` yang dijalankan", "`else` boleh punya syarat", "`else` harus sejajar dengan `if`", "Sebuah `if` boleh tanpa `else`"],
          answer: [0, 2, 3],
          explanation: "`else` tidak pernah punya syarat.",
        },
        {
          kind: "order",
          prompt: "Pengguna mengetik 9. Susun barisnya supaya output-nya `ganjil`.",
          lines: ["n = int(input())", "if n % 2 == 0:", '    print("genap")', "else:", '    print("ganjil")'],
          stdin: "9\n",
          explanation: "Baca angka, `if` dengan bloknya, lalu `else` dengan bloknya.",
        },
        {
          kind: "blanks",
          prompt: "Suhu di atas 30 disebut panas. Lengkapi operatornya. (Untuk 30, output-nya `Sejuk`.)",
          code: 'suhu = int(input())\nif suhu [___] 30:\n    print("Panas")\nelse:\n    print("Sejuk")',
          stdin: "30\n",
          answers: [[">"]],
          explanation: "Di atas 30 berarti `> 30`, jadi 30 sendiri masuk `else`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca sebuah nilai. Kalau minimal 70, tampilkan `Lulus`; kalau tidak, tampilkan `Remedial`. Untuk 70:\n\n```text\nLulus\n```",
          solution: py(`
nilai = int(input())
if nilai >= 70:
    print("Lulus")
else:
    print("Remedial")
`),
          tests: [{ input: "70\n" }, { input: "69\n" }, { input: "95\n", hidden: true }],
          explanation: "Minimal 70 artinya `>= 70`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca dua bilangan bulat, lalu menampilkan yang lebih besar (kalau sama, tampilkan salah satunya). Untuk 3 dan 9:\n\n```text\n9\n```",
          solution: py(`
a = int(input())
b = int(input())
if a > b:
    print(a)
else:
    print(b)
`),
          tests: [{ input: "3\n9\n" }, { input: "10\n2\n" }, { input: "5\n5\n", hidden: true }],
          explanation: "Kalau `a > b`, tampilkan `a`; selain itu tampilkan `b`.",
        },
        {
          kind: "fix",
          prompt: "Program ini error. Perbaiki supaya umur 17 ke atas mendapat `Boleh nonton` dan yang lain `Belum boleh`. Untuk 18:\n\n```text\nBoleh nonton\n```",
          starter: py(`
umur = int(input())
if umur >= 17:
    print("Boleh nonton")
else umur < 17:
    print("Belum boleh")
`) + "\n",
          solution: py(`
umur = int(input())
if umur >= 17:
    print("Boleh nonton")
else:
    print("Belum boleh")
`),
          tests: [{ input: "18\n" }, { input: "12\n" }, { input: "17\n", hidden: true }],
          explanation: "`else` tidak punya syarat: cukup `else:`.",
        },
      ],
    },

    // ─────────────────────────────────────────── 4. elif
    {
      lessonTitle: L4,
      warmup: [
        {
          kind: "output",
          code: py(`
nilai = 85
if nilai >= 90:
    print("A")
elif nilai >= 80:
    print("B")
elif nilai >= 70:
    print("C")
else:
    print("D")
`),
          options: ["B", "A", "B\nC", "C"],
          hints: ["Periksa dari atas: 85 >= 90? 85 >= 80?", "Python berhenti di syarat pertama yang True."],
          explanation: "85 >= 90 salah, 85 >= 80 benar: B. Sisanya tidak diperiksa lagi.",
        },
        {
          kind: "output",
          code: py(`
nilai = 95
if nilai >= 70:
    print("C")
elif nilai >= 80:
    print("B")
elif nilai >= 90:
    print("A")
`),
          options: ["C", "A", "C\nB\nA", "B"],
          hints: ["Syarat mana yang diperiksa pertama?", "95 >= 70 sudah True."],
          explanation: "Syarat pertama, 95 >= 70, sudah True, jadi C. Urutan yang salah memberi jawaban yang salah.",
        },
        {
          kind: "choice",
          prompt: "Dalam satu rantai `if`–`elif`–`else`, paling banyak berapa blok yang dijalankan?",
          options: ["Satu", "Dua", "Semua yang syaratnya True", "Tergantung jumlah `elif`"],
          answer: 0,
          hints: ["Python berhenti di syarat pertama yang True."],
          explanation: "Paling banyak satu blok: yang pertama syaratnya True, atau `else`.",
        },
        {
          kind: "output",
          code: py(`
x = 5
if x > 3:
    print("A")
elif x > 1:
    print("B")
else:
    print("C")
`),
          options: ["A", "A\nB", "B", "C"],
          hints: ["5 > 3 dan 5 > 1 sama-sama True.", "Tapi yang dijalankan hanya yang pertama."],
          explanation: "5 > 3 sudah True, jadi hanya A. `elif` tidak diperiksa lagi.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi kata kuncinya supaya output-nya `B`.",
          code: 'nilai = 82\nif nilai >= 90:\n    print("A")\n[___] nilai >= 80:\n    print("B")',
          answers: [["elif"]],
          hints: ["Kata kunci untuk kalau yang sebelumnya tidak, coba syarat ini."],
          explanation: "`elif` menambah pilihan setelah `if`.",
        },
        {
          kind: "error",
          code: py(`
x = 5
if x > 8:
    print("besar")
else if x > 3:
    print("sedang")
`),
          options: ["SyntaxError", "NameError", "IndentationError", "TypeError"],
          hints: ["Di Python, gabungan else dan if ditulis satu kata."],
          explanation: "Python tidak mengenal `else if`. Tulis `elif`.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
nilai = int(input())
if nilai >= 90:
    print("A")
elif nilai >= 80:
    print("B")
elif nilai >= 70:
    print("C")
else:
    print("D")
`),
          stdin: "72\n",
          options: ["C", "D", "B", "C\nD"],
          explanation: "72 tidak >= 90 dan tidak >= 80, tapi >= 70: C.",
        },
        {
          kind: "typed",
          code: py(`
nilai = int(input())
if nilai >= 90:
    print("A")
elif nilai >= 80:
    print("B")
else:
    print("C")
`),
          stdin: "100\n",
          explanation: "100 >= 90: A.",
        },
        {
          kind: "output",
          code: py(`
x = 15
if x > 10:
    print("A")
if x > 5:
    print("B")
elif x > 0:
    print("C")
`),
          options: ["A\nB", "A", "A\nB\nC", "B"],
          explanation: "Ada dua rantai terpisah. Rantai pertama mencetak A. Rantai kedua mencetak B dan berhenti.",
        },
        {
          kind: "output",
          code: py(`
nilai = 95
if nilai >= 60:
    print("Cukup")
elif nilai >= 90:
    print("Istimewa")
`),
          options: ["Cukup", "Istimewa", "Cukup\nIstimewa", "(tidak ada output)"],
          explanation: "95 >= 60 sudah True, jadi Istimewa tidak pernah tercapai. Mulailah dari batas tertinggi.",
        },
        {
          kind: "error",
          code: py(`
x = 3
elif x > 2:
    print("ya")
`),
          options: ["SyntaxError", "NameError", "IndentationError", "TypeError"],
          explanation: "`elif` harus didahului `if`.",
        },
        {
          kind: "mistake",
          prompt: "Nilai 80–89 seharusnya `B`. Untuk 85, program ini menampilkan `C`. Satu baris salah. Baris yang mana?",
          code: py(`
nilai = int(input())
if nilai >= 90:
    print("A")
elif nilai <= 80:
    print("B")
else:
    print("C")
`),
          stdin: "85\n",
          wrongLine: 4,
          fixed: "elif nilai >= 80:",
          explanation: "Operatornya terbalik: yang benar `>= 80`.",
        },
        {
          kind: "vars",
          code: py(`
skor = 65
if skor >= 80:
    bintang = 3
elif skor >= 60:
    bintang = 2
else:
    bintang = 1
`),
          vars: ["bintang"],
          explanation: "65 >= 80 salah, 65 >= 60 benar: 2 bintang.",
        },
        {
          kind: "multi",
          prompt: "Tentang rantai `if`–`elif`–`elif`–`else`, pilih semua yang benar.",
          options: ["Hanya satu blok yang dijalankan", "Semua syarat selalu diperiksa", "Python berhenti di syarat pertama yang True", "`else` boleh di tengah rantai"],
          answer: [0, 2],
          explanation: "Setelah ketemu syarat yang True, sisanya dilewati. `else` selalu di akhir.",
        },
        {
          kind: "blanks",
          prompt: "Lanjutkan rantainya dengan kata kunci yang tepat. Untuk jam 15, output-nya `Siang`.",
          code: 'jam = int(input())\nif jam < 12:\n    print("Pagi")\n[___] jam < 18:\n    print("Siang")\nelse:\n    print("Malam")',
          stdin: "15\n",
          answers: [["elif"]],
          explanation: "Di tengah rantai, pakai `elif`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca suhu badan (bilangan bulat): 38 ke atas tampilkan `Demam`, 37 tampilkan `Hangat`, selain itu `Normal`. Untuk 39:\n\n```text\nDemam\n```",
          solution: py(`
suhu = int(input())
if suhu >= 38:
    print("Demam")
elif suhu >= 37:
    print("Hangat")
else:
    print("Normal")
`),
          tests: [{ input: "39\n" }, { input: "37\n" }, { input: "36\n", hidden: true }],
          explanation: "Mulai dari batas tertinggi: 38, lalu 37.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca sebuah bilangan bulat dan menampilkan `Positif`, `Negatif` atau `Nol`. Untuk -3:\n\n```text\nNegatif\n```",
          solution: py(`
n = int(input())
if n > 0:
    print("Positif")
elif n < 0:
    print("Negatif")
else:
    print("Nol")
`),
          tests: [{ input: "5\n" }, { input: "-3\n" }, { input: "0\n", hidden: true }],
          explanation: "Dua syarat dan satu `else` untuk sisanya (nol).",
        },
        {
          kind: "fix",
          prompt: "Urutan syarat di program ini salah, sehingga nilai 95 mendapat C. Perbaiki supaya 90 ke atas A, 80 ke atas B, 70 ke atas C, selain itu D. Untuk 95:\n\n```text\nA\n```",
          starter: py(`
nilai = int(input())
if nilai >= 70:
    print("C")
elif nilai >= 80:
    print("B")
elif nilai >= 90:
    print("A")
else:
    print("D")
`) + "\n",
          solution: py(`
nilai = int(input())
if nilai >= 90:
    print("A")
elif nilai >= 80:
    print("B")
elif nilai >= 70:
    print("C")
else:
    print("D")
`),
          tests: [{ input: "95\n" }, { input: "85\n" }, { input: "72\n" }, { input: "50\n", hidden: true }],
          explanation: "Dengan `>=`, periksa dari batas tertinggi dulu.",
        },
      ],
    },

    // ─────────────────────────────────────────── 5. and, or, not
    {
      lessonTitle: L5,
      warmup: [
        {
          kind: "output",
          code: py(`
print(True and False)
`),
          options: ["False", "True", "True False", ERROR],
          hints: ["`and` hanya True kalau semuanya True."],
          explanation: "Salah satunya False, jadi `and` menghasilkan False.",
        },
        {
          kind: "output",
          code: py(`
print(True or False)
`),
          options: ["True", "False", "True False", ERROR],
          hints: ["`or` True kalau minimal satu True."],
          explanation: "Ada yang True, jadi `or` menghasilkan True.",
        },
        {
          kind: "output",
          code: py(`
print(not True)
`),
          options: ["False", "True", "not True", ERROR],
          hints: ["`not` membalik nilainya."],
          explanation: "`not` membalik True menjadi False.",
        },
        {
          kind: "output",
          code: py(`
umur = 15
print(umur >= 13 and umur <= 17)
`),
          options: ["True", "False", "15", ERROR],
          hints: ["Periksa kedua syarat satu per satu.", "15 >= 13? 15 <= 17?"],
          explanation: "Kedua syarat True, jadi `and` menghasilkan True.",
        },
        {
          kind: "blanks",
          prompt: "Sabtu atau Minggu adalah hari libur. Lengkapi supaya output-nya `Libur`.",
          code: 'hari = "Minggu"\nif hari == "Sabtu" [___] hari == "Minggu":\n    print("Libur")',
          answers: [["or"]],
          hints: ["Cukup salah satu syarat yang True."],
          explanation: "Salah satu hari saja sudah cukup, jadi pakai `or`.",
        },
        {
          kind: "choice",
          prompt: "`13 <= umur <= 17` sama artinya dengan …",
          options: ["`umur >= 13 and umur <= 17`", "`umur >= 13 or umur <= 17`", "`umur == 13 or umur == 17`", "`not umur > 13`"],
          answer: 0,
          hints: ["Umurnya harus memenuhi kedua batas sekaligus."],
          explanation: "Bentuk singkat rentang sama dengan dua syarat yang digabung `and`.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
a = 5
print(a > 3 and a < 4)
`),
          options: ["False", "True", "5", ERROR],
          explanation: "5 > 3 True, tapi 5 < 4 False. Dengan `and`, hasilnya False.",
        },
        {
          kind: "output",
          code: py(`
print(not (3 > 5))
`),
          options: ["True", "False", "3 > 5", ERROR],
          explanation: "3 > 5 bernilai False, lalu `not` membaliknya menjadi True.",
        },
        {
          kind: "typed",
          code: py(`
hari = input()
print(hari == "Sabtu" or hari == "Minggu")
`),
          stdin: "Sabtu\n",
          explanation: "Syarat pertama True, jadi `or` menghasilkan True.",
        },
        {
          kind: "output",
          code: py(`
hari = "Senin"
if hari == "Sabtu" or "Minggu":
    print("Libur")
else:
    print("Sekolah")
`),
          options: ["Libur", "Sekolah", ERROR, "Libur\nSekolah"],
          explanation: "Jebakan! `or \"Minggu\"` bukan perbandingan. Teks yang tidak kosong dianggap True, jadi syaratnya selalu True. Tulis lengkap: `hari == \"Minggu\"`.",
        },
        {
          kind: "output",
          code: py(`
x = 20
print(10 <= x <= 15)
`),
          options: ["False", "True", "20", ERROR],
          explanation: "20 tidak berada di antara 10 dan 15.",
        },
        {
          kind: "mistake",
          prompt: "Anak di bawah 12 tahun atau lansia 60 tahun ke atas mendapat diskon. Untuk umur 8, program ini menampilkan `Harga normal`. Satu baris salah. Baris yang mana?",
          code: py(`
umur = int(input())
if umur < 12 and umur >= 60:
    print("Diskon")
else:
    print("Harga normal")
`),
          stdin: "8\n",
          wrongLine: 2,
          fixed: "if umur < 12 or umur >= 60:",
          explanation: "Tidak ada umur yang di bawah 12 dan sekaligus 60 ke atas. Pakai `or`.",
        },
        {
          kind: "multi",
          prompt: "`x = 7`. Pilih semua syarat yang bernilai `True`.",
          options: ["`x > 5 and x < 10`", "`x < 5 or x > 6`", "`not x == 7`", "`5 < x <= 7`"],
          answer: [0, 1, 3],
          explanation: "`x == 7` True, jadi `not x == 7` False.",
        },
        {
          kind: "vars",
          code: py(`
a = 3
b = 8
c = a < b and b < 10
d = not c or a == 3
`),
          vars: ["c", "d"],
          explanation: "c: True and True = True. d: not True = False, False or True = True.",
        },
        {
          kind: "blanks",
          prompt: "Nilai 80 sampai 100 disebut sangat baik. Lengkapi operator logikanya.",
          code: 'nilai = 85\nif nilai >= 80 [___] nilai <= 100:\n    print("Sangat baik")',
          answers: [["and"]],
          explanation: "Nilainya harus memenuhi kedua batas, jadi `and`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca umur. Umur 13 sampai 17 tampilkan `Remaja`, selain itu `Bukan remaja`. Untuk 15:\n\n```text\nRemaja\n```",
          solution: py(`
umur = int(input())
if 13 <= umur <= 17:
    print("Remaja")
else:
    print("Bukan remaja")
`),
          tests: [{ input: "15\n" }, { input: "18\n" }, { input: "13\n", hidden: true }],
          explanation: "`13 <= umur <= 17`, atau `umur >= 13 and umur <= 17`.",
        },
        {
          kind: "write",
          prompt: "Tulis program yang membaca nama hari. Sabtu atau Minggu tampilkan `Libur`, hari lain `Sekolah`. Untuk Sabtu:\n\n```text\nLibur\n```",
          solution: py(`
hari = input()
if hari == "Sabtu" or hari == "Minggu":
    print("Libur")
else:
    print("Sekolah")
`),
          tests: [{ input: "Sabtu\n" }, { input: "Rabu\n" }, { input: "Minggu\n", hidden: true }],
          explanation: "Tulis perbandingan lengkap di kedua sisi `or`.",
        },
        {
          kind: "fix",
          prompt: "Program ini menganggap setiap hari libur. Perbaiki supaya hanya Sabtu dan Minggu yang `Libur`. Untuk Senin:\n\n```text\nSekolah\n```",
          starter: py(`
hari = input()
if hari == "Sabtu" or "Minggu":
    print("Libur")
else:
    print("Sekolah")
`) + "\n",
          solution: py(`
hari = input()
if hari == "Sabtu" or hari == "Minggu":
    print("Libur")
else:
    print("Sekolah")
`),
          tests: [{ input: "Senin\n" }, { input: "Minggu\n" }, { input: "Jumat\n", hidden: true }],
          explanation: "Sisi kanan `or` juga harus perbandingan: `hari == \"Minggu\"`.",
        },
      ],
    },

    // ─────────────────────────────────────────── 6. if bersarang
    {
      lessonTitle: L6,
      warmup: [
        {
          kind: "output",
          code: py(`
umur = 15
punya_tiket = True
if punya_tiket:
    if umur >= 13:
        print("Boleh masuk")
    else:
        print("Terlalu muda")
else:
    print("Beli tiket dulu")
`),
          options: ["Boleh masuk", "Terlalu muda", "Beli tiket dulu", "Boleh masuk\nBeli tiket dulu"],
          hints: ["Periksa `if` luar dulu: punya_tiket True.", "Lalu `if` dalam: 15 >= 13?"],
          explanation: "Punya tiket, dan 15 >= 13: Boleh masuk.",
        },
        {
          kind: "output",
          code: py(`
umur = 15
punya_tiket = False
if punya_tiket:
    if umur >= 13:
        print("Boleh masuk")
    else:
        print("Terlalu muda")
else:
    print("Beli tiket dulu")
`),
          options: ["Beli tiket dulu", "Boleh masuk", "Terlalu muda", "Terlalu muda\nBeli tiket dulu"],
          hints: ["`if` luar False, jadi seluruh isinya dilewati."],
          explanation: "Tidak punya tiket, jadi langsung ke `else` luar. `if` dalam tidak pernah diperiksa.",
        },
        {
          kind: "output",
          code: py(`
x = 4
if x > 0:
    print("positif")
    if x % 2 == 0:
        print("genap")
print("selesai")
`),
          options: ["positif\ngenap\nselesai", "positif\nselesai", "genap\nselesai", "selesai"],
          hints: ["4 > 0, jadi masuk blok luar.", "4 % 2 == 0, jadi masuk blok dalam juga."],
          explanation: "Kedua syarat True, lalu selesai yang selalu dicetak.",
        },
        {
          kind: "choice",
          prompt: "`if a > 0:` yang di dalamnya ada `if b > 0:` (tanpa `else`) sama artinya dengan …",
          options: ["`if a > 0 and b > 0:`", "`if a > 0 or b > 0:`", "`if not a > 0:`", "`if a > 0:` lalu `elif b > 0:`"],
          answer: 0,
          hints: ["Blok dalam hanya jalan kalau kedua syarat True."],
          explanation: "Blok terdalam hanya dijalankan kalau kedua syarat True, sama seperti `and`.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi kata kuncinya supaya output-nya `positif ganjil`.",
          code: 'x = 3\nif x > 0:\n    if x % 2 == 0:\n        print("positif genap")\n    [___]:\n        print("positif ganjil")',
          answers: [["else"]],
          hints: ["Kalau tidak genap, …"],
          explanation: "`else` dalam dijalankan saat `x % 2 == 0` bernilai False.",
        },
        {
          kind: "error",
          code: py(`
x = 5
if x > 0:
    if x > 3:
    print("besar")
`),
          options: ["IndentationError", "SyntaxError", "NameError", "TypeError"],
          hints: ["Blok `if` dalam juga harus menjorok, lebih dalam lagi."],
          explanation: "`print` harus menjorok di bawah `if x > 3:`: `IndentationError`.",
        },
      ],
      check: [
        {
          kind: "output",
          code: py(`
umur = int(input())
member = input()
if umur >= 17:
    if member == "ya":
        print("Harga 30000")
    else:
        print("Harga 40000")
else:
    print("Film ini untuk 17+")
`),
          stdin: "20\nya\n",
          options: ["Harga 30000", "Harga 40000", "Film ini untuk 17+", "Harga 30000\nHarga 40000"],
          explanation: "20 >= 17, lalu member ya: 30000.",
        },
        {
          kind: "typed",
          code: py(`
umur = int(input())
member = input()
if umur >= 17:
    if member == "ya":
        print("Harga 30000")
    else:
        print("Harga 40000")
else:
    print("Film ini untuk 17+")
`),
          stdin: "15\nya\n",
          explanation: "15 >= 17 salah, jadi langsung ke `else` luar.",
        },
        {
          kind: "output",
          code: py(`
x = -4
if x > 0:
    if x > 10:
        print("A")
    else:
        print("B")
else:
    if x < -10:
        print("C")
    else:
        print("D")
`),
          options: ["D", "C", "B", "A"],
          explanation: "-4 > 0 salah, masuk `else` luar. -4 < -10 juga salah: D.",
        },
        {
          kind: "vars",
          code: py(`
nilai = 85
hadir = 70
if nilai >= 75:
    if hadir >= 80:
        status = "lulus"
    else:
        status = "remedial"
else:
    status = "ulang"
`),
          vars: ["status"],
          explanation: "Nilai cukup, tapi kehadiran 70 kurang dari 80: remedial.",
        },
        {
          kind: "mistake",
          prompt: "Penonton 13 tahun ke atas yang punya tiket boleh masuk. Untuk umur 13 dengan tiket, program ini menampilkan `Terlalu muda`. Satu baris salah. Baris yang mana?",
          code: py(`
umur = int(input())
punya_tiket = input()
if punya_tiket == "ya":
    if umur > 13:
        print("Boleh masuk")
    else:
        print("Terlalu muda")
else:
    print("Beli tiket dulu")
`),
          stdin: "13\nya\n",
          wrongLine: 4,
          fixed: "    if umur >= 13:",
          explanation: "13 tahun ke atas termasuk 13, jadi `>= 13`.",
        },
        {
          kind: "output",
          code: py(`
a = 5
b = 0
if a > 0:
    if b > 0:
        print("dua positif")
print("cek selesai")
`),
          options: ["cek selesai", "dua positif\ncek selesai", "dua positif", "(tidak ada output)"],
          explanation: "`a > 0` True, tapi `b > 0` False, jadi hanya cek selesai.",
        },
        {
          kind: "blanks",
          prompt: "Lengkapi operatornya. Untuk saldo 50000, output-nya `Tiket dibeli, sisa 15000`.",
          code: 'saldo = int(input())\nharga = 35000\nif saldo >= harga:\n    sisa = saldo [___] harga\n    print(f"Tiket dibeli, sisa {sisa}")\nelse:\n    print("Saldo kurang")',
          stdin: "50000\n",
          answers: [["-"]],
          explanation: "Sisa saldo = saldo dikurangi harga.",
        },
        {
          kind: "multi",
          prompt: "Pilih semua pernyataan yang benar tentang `if` bersarang.",
          options: ["`if` dalam hanya diperiksa kalau `if` luar True", "Blok `if` dalam menjorok lebih dalam", "`if` dalam selalu diperiksa", "Setiap `if` boleh punya `else` sendiri"],
          answer: [0, 1, 3],
          explanation: "Kalau `if` luar False, seluruh isinya, termasuk `if` dalam, dilewati.",
        },
        {
          kind: "write",
          prompt: "Harga tiket bioskop: anak di bawah 12 tahun `Rp20000`. Selain itu, Sabtu atau Minggu `Rp50000`, hari lain `Rp35000`. Baca umur lalu nama hari. Untuk 15 dan Minggu:\n\n```text\nRp50000\n```",
          solution: py(`
umur = int(input())
hari = input()
if umur < 12:
    print("Rp20000")
else:
    if hari == "Sabtu" or hari == "Minggu":
        print("Rp50000")
    else:
        print("Rp35000")
`),
          tests: [{ input: "10\nSabtu\n" }, { input: "15\nMinggu\n" }, { input: "30\nRabu\n" }, { input: "12\nSabtu\n", hidden: true }],
          explanation: "Periksa umur dulu. Hanya untuk yang bukan anak, periksa harinya.",
        },
        {
          kind: "write",
          prompt: "Baca nilai, lalu persentase kehadiran (keduanya bilangan bulat). Kalau nilai minimal 75: kehadiran minimal 80 tampilkan `Lulus`, kalau tidak `Perbaiki kehadiran`. Kalau nilai di bawah 75 tampilkan `Belajar lagi`. Untuk 80 dan 90:\n\n```text\nLulus\n```",
          solution: py(`
nilai = int(input())
hadir = int(input())
if nilai >= 75:
    if hadir >= 80:
        print("Lulus")
    else:
        print("Perbaiki kehadiran")
else:
    print("Belajar lagi")
`),
          tests: [{ input: "80\n90\n" }, { input: "80\n60\n" }, { input: "60\n95\n" }, { input: "75\n80\n", hidden: true }],
          explanation: "`if` luar untuk nilai, `if` dalam untuk kehadiran.",
        },
        {
          kind: "fix",
          prompt: "Program ini error. Perbaiki supaya umur 60 ke atas mendapat `Diskon lansia`, 17–59 `Harga normal`, dan di bawah 17 `Harga anak`. Untuk 65:\n\n```text\nDiskon lansia\n```",
          starter: py(`
umur = int(input())
if umur >= 17:
    if umur >= 60:
    print("Diskon lansia")
    else:
        print("Harga normal")
else:
    print("Harga anak")
`) + "\n",
          solution: py(`
umur = int(input())
if umur >= 17:
    if umur >= 60:
        print("Diskon lansia")
    else:
        print("Harga normal")
else:
    print("Harga anak")
`),
          tests: [{ input: "65\n" }, { input: "30\n" }, { input: "10\n", hidden: true }],
          explanation: "`print(\"Diskon lansia\")` harus menjorok di bawah `if umur >= 60:`.",
        },
      ],
    },
  ],
};
