/**
 * Basic Python, Bab 6: Perulangan — Ujian Bab and Ujian Tantangan Bab
 * (format in python-tests.ts). Bab 1–6: for + range (start, stop, step),
 * accumulators, loop + if, for over text, while, break / continue, nested
 * loops. No lists yet.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB6: PyTestSet = {
  chapterTitle: "Bab 6: Perulangan",

  // ───────────────────────────────────────────────── Ujian Bab 6
  normal: [
    {
      kind: "output",
      code: py(`
for i in range(3):
    print("Hai")
`),
      options: ["Hai\nHai\nHai", "Hai", "Hai\nHai", "Hai Hai Hai"],
      explanation: "`range(3)` mengulang tiga kali.",
    },
    {
      kind: "output",
      code: py(`
for i in range(4):
    print(i, end=" ")
`),
      options: ["0 1 2 3 ", "1 2 3 4 ", "0 1 2 3 4 ", "4 "],
      explanation: "i berisi 0 sampai 3. Angka berhenti tidak ikut.",
    },
    {
      kind: "output",
      code: py(`
for i in range(2, 11, 3):
    print(i)
`),
      options: ["2\n5\n8", "2\n5\n8\n11", "3\n6\n9", "2\n3\n4"],
      explanation: "Mulai 2, langkah 3: 2, 5, 8. 11 tidak ikut.",
    },
    {
      kind: "output",
      code: py(`
total = 0
for i in range(1, 5):
    total += i
print(total)
`),
      options: ["10", "15", "4", "1\n3\n6\n10"],
      explanation: "1 + 2 + 3 + 4 = 10, dicetak sekali setelah loop.",
    },
    {
      kind: "output",
      code: py(`
for h in "abc":
    print(h.upper(), end="")
`),
      options: ["ABC", "A\nB\nC", "abc", "A B C"],
      explanation: "Setiap huruf diambil satu per satu dan diubah ke huruf besar, tanpa pindah baris.",
    },
    {
      kind: "output",
      code: py(`
n = 1
while n < 20:
    n = n * 3
print(n)
`),
      options: ["27", "9", "20", "18"],
      explanation: "n menjadi 3, 9, 27. Saat n = 27, syaratnya False dan loop berhenti.",
    },
    {
      kind: "output",
      code: py(`
for i in range(1, 10):
    if i == 6:
        break
    print(i)
`),
      options: ["1\n2\n3\n4\n5", "1\n2\n3\n4\n5\n6", "6", "1\n2\n3\n4\n5\n7\n8\n9"],
      explanation: "Saat i = 6, `break` keluar dari loop sebelum print.",
    },
    {
      kind: "output",
      code: py(`
for i in range(5):
    if i % 2 == 0:
        continue
    print(i)
`),
      options: ["1\n3", "0\n2\n4", "0\n1\n2\n3\n4", "1\n3\n5"],
      explanation: "`continue` melewati bilangan genap, jadi hanya 1 dan 3 yang tampil.",
    },
    {
      kind: "typed",
      code: py(`
for i in range(5, 0, -2):
    print(i, end=" ")
print()
`),
      explanation: "Mundur dengan langkah −2: 5 3 1 (lalu spasi).",
    },
    {
      kind: "typed",
      code: py(`
hasil = 1
for i in range(1, 5):
    hasil *= i
print(hasil)
`),
      explanation: "1 × 2 × 3 × 4 = 24. Akumulator perkalian dimulai dari 1.",
    },
    {
      kind: "typed",
      code: py(`
jumlah = 0
for h in "banana":
    if h == "a":
        jumlah += 1
print(jumlah)
`),
      explanation: "Huruf a muncul tiga kali di banana.",
    },
    {
      kind: "error",
      code: py(`
for i in range(1, 10, 0):
    print(i)
`),
      options: ["ValueError", "ZeroDivisionError", "TypeError", "SyntaxError"],
      explanation: "Langkah `range` tidak boleh 0.",
    },
    {
      kind: "error",
      code: py(`
for i in range(3)
    print(i)
`),
      options: ["SyntaxError", "IndentationError", "NameError", "ValueError"],
      explanation: "Baris `for` harus diakhiri titik dua.",
    },
    {
      kind: "errorLine",
      code: py(`
total = 0
for i in range(3):
    total += i
print("Total: " + total)
`),
      options: [1, 2, 3, 4],
      explanation: "total adalah angka, jadi tidak bisa disambung ke teks dengan `+`.",
    },
    {
      kind: "vars",
      code: py(`
a = 0
b = 0
for i in range(1, 6):
    a += i
    if i % 2 == 1:
        b += 1
`),
      vars: ["a", "b"],
      explanation: "a = 1 + 2 + 3 + 4 + 5 = 15. Bilangan ganjilnya 1, 3, 5, jadi b = 3.",
    },
    {
      kind: "choice",
      prompt: "Mana yang mengulang tepat untuk i = 1, 2, …, 10?",
      options: ["`for i in range(1, 11):`", "`for i in range(1, 10):`", "`for i in range(10):`", "`for i in range(0, 10, 1):`"],
      answer: 0,
      explanation: "Angka berhenti tidak ikut, jadi untuk sampai 10 tulis 11.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua loop yang menampilkan tepat 5 baris.",
      options: ["`for i in range(5):`", "`for i in range(1, 6):`", "`for i in range(0, 10, 2):`", "`for i in range(5, 0):`"],
      answer: [0, 1, 2],
      explanation: "`range(5, 0)` kosong, karena langkah bawaannya +1 dan 5 sudah lebih dari 0.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `15` (jumlah 1 sampai 5). Satu baris salah. Baris yang mana?",
      code: py(`
total = 0
for i in range(1, 6):
    total = i
print(total)
`),
      wrongLine: 3,
      fixed: "    total += i",
      explanation: "`total = i` mengganti isi total di setiap putaran, jadi yang tersisa hanya 5. Untuk menambah, pakai `+=`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan 1 sampai 5, satu per baris. Satu baris salah. Baris yang mana?",
      code: py(`
n = 1
while n <= 5:
    print(n)
    n + 1
    if n > 100:
        break
`),
      wrongLine: 4,
      fixed: "    n += 1",
      explanation: "`n + 1` tidak mengubah n. Tanpa `break` darurat di bawahnya, loop ini tidak akan pernah berhenti.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `10 8 6 4 2 ` (dalam satu baris).",
      code: 'for i in range(10, 0, [___]):\n    print(i, end=" ")',
      answers: [["-2"]],
      explanation: "Langkah −2 menghitung mundur dua-dua.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `9`, jumlah semua angka di 234.",
      code: 'jumlah = 0\nfor h in "234":\n    jumlah += [___](h)\nprint(jumlah)',
      answers: [["int"]],
      explanation: "Setiap huruf adalah teks. Ubah dengan `int()` sebelum dijumlah.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `Total: 30` (jumlah bilangan genap 2 sampai 10).",
      lines: ["total = 0", "for i in range(2, 11, 2):", "    total += i", 'print("Total:", total)'],
      distractors: ["    print(i)"],
      explanation: "Siapkan sebelum loop, tambah di dalam, tampilkan sesudah.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca bilangan bulat `n`, lalu menampilkan tabel perkalian n dari 1 sampai 5. Kalau pengguna mengetik `3`, output-nya:\n\n```text\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
n = int(input())
for i in range(1, 6):
    print(f"{n} x {i} = {n * i}")
`),
      tests: [{ input: "3\n" }, { input: "7\n" }, { input: "12\n", hidden: true }],
      explanation: "i dari 1 sampai 5, jadi `range(1, 6)`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kata, lalu menampilkan berapa banyak huruf vokal (a, i, u, e, o) di dalamnya. Kata selalu huruf kecil. Kalau pengguna mengetik `pelajaran`, output-nya `4`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
kata = input()
jumlah = 0
for h in kata:
    if h in "aiueo":
        jumlah += 1
print(jumlah)
`),
      tests: [{ input: "pelajaran\n" }, { input: "python\n" }, { input: "aiueo\n" }, { input: "sekolah\n", hidden: true }],
      explanation: "`h in \"aiueo\"` memeriksa apakah huruf itu vokal.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca `n` dan seharusnya menampilkan bilangan ganjil dari 1 sampai n, satu per baris. Kalau pengguna mengetik `7`, output-nya 1, 3, 5, 7. Perbaiki programnya.",
      starter: py(`
n = int(input())
for i in range(1, n, 2):
    print(i)
`) + "\n",
      solution: py(`
n = int(input())
for i in range(1, n + 1, 2):
    print(i)
`),
      tests: [{ input: "7\n" }, { input: "10\n" }, { input: "1\n" }, { input: "15\n", hidden: true }],
      explanation: "Angka berhenti tidak ikut, jadi untuk sampai n tulis `n + 1`.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 6
  challenge: [
    {
      kind: "output",
      code: py(`
for i in range(3):
    for j in range(2):
        print(i, j)
`),
      options: ["0 0\n0 1\n1 0\n1 1\n2 0\n2 1", "0 0\n1 1\n2 2", "0 0\n1 0\n2 0\n0 1\n1 1\n2 1", "0 1\n1 2\n2 3"],
      explanation: "Untuk setiap i, loop dalam mengulang j = 0 dan 1.",
    },
    {
      kind: "output",
      code: py(`
for i in range(1, 4):
    print("*" * i)
`),
      options: ["*\n**\n***", "***\n**\n*", "*\n*\n*", "******"],
      explanation: "Baris ke-i berisi i bintang.",
    },
    {
      kind: "output",
      code: py(`
balik = ""
for h in "kasur":
    balik = h + balik
print(balik)
`),
      options: ["rusak", "kasur", "r", "kasurrusak"],
      explanation: "Setiap huruf ditaruh di depan, jadi urutannya terbalik.",
    },
    {
      kind: "output",
      code: py(`
n = 10
langkah = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    langkah += 1
print(langkah)
`),
      options: ["6", "5", "7", "10"],
      explanation: "10 → 5 → 16 → 8 → 4 → 2 → 1: enam langkah.",
    },
    {
      kind: "output",
      code: py(`
for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, end="")
print()
`),
      options: ["012", "000111222", "0", "001122"],
      explanation: "`break` hanya keluar dari loop dalam. Setiap i hanya sempat mencetak sekali (saat j = 0).",
    },
    {
      kind: "output",
      code: py(`
x = 0
for i in range(10):
    if i == 3:
        continue
    if i == 6:
        break
    x += i
print(x)
`),
      options: ["12", "15", "9", "45"],
      explanation: "Yang dijumlah: 0 + 1 + 2 + 4 + 5 = 12. Angka 3 dilewati dan loop berhenti di 6.",
    },
    {
      kind: "output",
      code: py(`
for i in range(5, 1, -1):
    print(i, end="")
`),
      options: ["5432", "54321", "4321", "12345"],
      explanation: "Mundur dari 5, berhenti sebelum 1.",
    },
    {
      kind: "output",
      code: py(`
i = 0
while True:
    i += 2
    if i > 7:
        break
print(i)
`),
      options: ["8", "7", "6", "10"],
      explanation: "i menjadi 2, 4, 6, 8. Saat 8 > 7, loop berhenti.",
    },
    {
      kind: "output",
      code: py(`
teks = ""
i = 1
while i < 100:
    teks += str(i) + " "
    i *= 3
print(teks)
`),
      options: ["1 3 9 27 81 ", "1 3 9 27 81 243 ", "3 9 27 81 ", "1 3 9 27 "],
      explanation: "i menjadi 1, 3, 9, 27, 81. Setelah 81 × 3 = 243, syaratnya False dan 243 tidak pernah ditambahkan.",
    },
    {
      kind: "typed",
      code: py(`
s = 0
for i in range(1, 4):
    for j in range(i):
        s += 1
print(s)
`),
      explanation: "Loop dalam berjalan 1, 2, lalu 3 kali: 1 + 2 + 3 = 6.",
    },
    {
      kind: "typed",
      code: py(`
n = 5274
jumlah = 0
while n > 0:
    jumlah += n % 10
    n //= 10
print(jumlah)
`),
      explanation: "Angka-angkanya diambil dari belakang: 4 + 7 + 2 + 5 = 18.",
    },
    {
      kind: "typed",
      code: py(`
hasil = ""
for i in range(1, 6):
    if i % 2 == 0:
        hasil += "-"
    else:
        hasil += str(i)
print(hasil)
`),
      explanation: "Bilangan ganjil ditulis angkanya, bilangan genap diganti tanda minus: 1-3-5.",
    },
    {
      kind: "error",
      code: py(`
for i in range(3):
    print(i)
continue
`),
      options: ["SyntaxError", "IndentationError", "NameError", "ValueError"],
      explanation: "`continue` hanya boleh di dalam loop.",
    },
    {
      kind: "error",
      code: py(`
for i in range("5"):
    print(i)
`),
      options: ["TypeError", "ValueError", "SyntaxError", "NameError"],
      explanation: "`range` butuh angka, bukan teks.",
    },
    {
      kind: "errorLine",
      code: py(`
total = 0
for i in range(4):
    total += i
rata = total / (i - 3)
print(rata)
`),
      options: [1, 2, 3, 4],
      explanation: "Setelah loop selesai, i masih berisi nilai terakhirnya, 3. Jadi `i - 3` = 0 dan baris 4 membagi dengan nol.",
    },
    {
      kind: "vars",
      code: py(`
terbesar = 0
posisi = 0
for i in range(1, 6):
    nilai = (i * 7) % 10
    if nilai > terbesar:
        terbesar = nilai
        posisi = i
`),
      vars: ["terbesar", "posisi"],
      explanation: "Nilainya 7, 4, 1, 8, 5. Yang terbesar 8, pada i = 4.",
    },
    {
      kind: "choice",
      prompt: "Kamu ingin terus membaca angka dari pengguna sampai pengguna mengetik 0. Loop mana yang paling cocok?",
      options: ["`while True:` dengan `break` saat angkanya 0", "`for i in range(0):`", "`for i in range(100):` tanpa `break`", "`if angka != 0:`"],
      answer: 0,
      explanation: "Banyaknya putaran tidak diketahui, jadi pakai while dan berhenti saat syaratnya terpenuhi.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua program yang menampilkan `15` (jumlah 1 sampai 5).",
      options: [
        "`t = 0`, lalu `for i in range(1, 6): t += i`, lalu `print(t)`",
        "`t = 0`, lalu `for i in range(6): t += i`, lalu `print(t)`",
        "`t = 0`, lalu `for i in range(5): t += i + 1`, lalu `print(t)`",
        "`t = 1`, lalu `for i in range(1, 6): t += i`, lalu `print(t)`",
      ],
      answer: [0, 1, 2],
      explanation: "`range(6)` menambah 0 di awal yang tidak mengubah apa pun. Yang terakhir mulai dari 1, jadi hasilnya 16.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan bilangan terbesar dari 3, 9, 4 (yang dibaca dari pengguna), yaitu `9`. Satu baris salah. Baris yang mana?",
      code: py(`
terbesar = 0
for i in range(3):
    x = int(input())
    if x < terbesar:
        terbesar = x
print(terbesar)
`),
      stdin: "3\n9\n4\n",
      wrongLine: 4,
      fixed: "    if x > terbesar:",
      explanation: "Juara sementara diganti kalau ada yang lebih besar, bukan lebih kecil.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan segitiga:\n\n```text\n1\n12\n123\n```\n\nSatu baris salah. Baris yang mana?",
      code: py(`
for i in range(1, 4):
    for j in range(1, i):
        print(j, end="")
    print()
`),
      wrongLine: 2,
      fixed: "    for j in range(1, i + 1):",
      explanation: "Baris ke-i harus berisi angka 1 sampai i, jadi berhenti di `i + 1`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program menampilkan bilangan dari 1 sampai 20 yang habis dibagi 3 dan 4, yaitu `12`.",
      code: "for i in range(1, 21):\n    if i % 3 == 0 [___] i % 4 == 0:\n        print(i)",
      answers: [["and"]],
      explanation: "Habis dibagi 3 dan juga habis dibagi 4.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `aaBBcc`.",
      lines: ['hasil = ""', 'for h in "abc":', '    if h == "b":', "        hasil += h.upper() * 2", "    else:", "        hasil += h * 2", "print(hasil)"],
      distractors: ["        hasil += h"],
      explanation: "Setiap huruf ditulis dua kali, dan b diubah ke huruf besar.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca bilangan bulat `n`, lalu menampilkan segitiga terbalik dari bintang. Kalau pengguna mengetik `4`, output-nya:\n\n```text\n****\n***\n**\n*\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
n = int(input())
for i in range(n, 0, -1):
    print("*" * i)
`),
      tests: [{ input: "4\n" }, { input: "1\n" }, { input: "6\n", hidden: true }],
      explanation: "Hitung mundur dari n sampai 1.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang terus membaca bilangan bulat (satu per baris) sampai pengguna mengetik `0`, lalu menampilkan jumlah semua bilangan sebelum 0. Kalau pengguna mengetik `5`, `3`, `-2`, `0`, output-nya `6`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
total = 0
while True:
    x = int(input())
    if x == 0:
        break
    total += x
print(total)
`),
      tests: [{ input: "5\n3\n-2\n0\n" }, { input: "0\n" }, { input: "10\n20\n0\n" }, { input: "7\n-7\n4\n0\n", hidden: true }],
      explanation: "`while True:` dengan `break` saat 0 dibaca. Angka 0 tidak ikut dijumlah.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca bilangan bulat `n` (minimal 2) dan seharusnya menampilkan `prima` kalau n bilangan prima, atau `bukan` kalau tidak. Perbaiki programnya.",
      starter: py(`
n = int(input())
prima = True
for i in range(1, n):
    if n % i == 0:
        prima = False
if prima:
    print("prima")
else:
    print("bukan")
`) + "\n",
      solution: py(`
n = int(input())
prima = True
for i in range(2, n):
    if n % i == 0:
        prima = False
if prima:
    print("prima")
else:
    print("bukan")
`),
      tests: [{ input: "7\n" }, { input: "9\n" }, { input: "2\n" }, { input: "13\n" }, { input: "21\n", hidden: true }],
      explanation: "Setiap bilangan habis dibagi 1, jadi pemeriksaan harus mulai dari 2.",
    },
  ],
};
