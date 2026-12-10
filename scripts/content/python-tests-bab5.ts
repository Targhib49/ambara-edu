/**
 * Basic Python, Bab 5: Percabangan — Ujian Bab and Ujian Tantangan Bab
 * (format in python-tests.ts). Bab 1–5: comparisons, if / else / elif,
 * and / or / not, chained ranges, nested if. No loops yet.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB5: PyTestSet = {
  chapterTitle: "Bab 5: Percabangan",

  // ───────────────────────────────────────────────── Ujian Bab 5
  normal: [
    {
      kind: "output",
      code: py(`
print(7 > 3, 7 == 3)
`),
      options: ["True False", "False True", "True True", "7 3"],
      explanation: "7 lebih dari 3 (True), tapi 7 tidak sama dengan 3 (False).",
    },
    {
      kind: "output",
      code: py(`
nilai = 65
if nilai >= 70:
    print("Lulus")
print("Selesai")
`),
      options: ["Selesai", "Lulus\nSelesai", "Lulus", ""],
      explanation: "65 >= 70 False, jadi Lulus dilewati. Selesai rata kiri, jadi selalu dijalankan.",
    },
    {
      kind: "output",
      code: py(`
n = 9
if n % 2 == 0:
    print("genap")
else:
    print("ganjil")
`),
      options: ["ganjil", "genap", "genap\nganjil", "1"],
      explanation: "9 % 2 = 1, jadi syaratnya False dan blok else yang dijalankan.",
    },
    {
      kind: "output",
      code: py(`
skor = 85
if skor >= 90:
    print("A")
elif skor >= 80:
    print("B")
elif skor >= 70:
    print("C")
else:
    print("D")
`),
      options: ["B", "B\nC", "A", "B\nC\nD"],
      explanation: "Syarat pertama yang True adalah `skor >= 80`. Setelah itu sisanya dilewati.",
    },
    {
      kind: "output",
      code: py(`
x = 5
if x > 0:
    print("positif")
if x > 3:
    print("besar")
`),
      options: ["positif\nbesar", "positif", "besar", ""],
      explanation: "Dua `if` terpisah diperiksa sendiri-sendiri, dan keduanya True.",
    },
    {
      kind: "output",
      code: py(`
umur = 19
print(umur >= 13 and umur <= 17)
`),
      options: ["False", "True", "19", ERROR],
      explanation: "19 >= 13 True, tapi 19 <= 17 False. `and` butuh keduanya True.",
    },
    {
      kind: "output",
      code: py(`
hari = "Senin"
if hari == "Sabtu" or hari == "Minggu":
    print("libur")
else:
    print("sekolah")
`),
      options: ["sekolah", "libur", "libur\nsekolah", ERROR],
      explanation: "Senin bukan Sabtu dan bukan Minggu, jadi kedua syarat False.",
    },
    {
      kind: "output",
      code: py(`
print(not 5 > 2)
`),
      options: ["False", "True", "5", ERROR],
      explanation: "5 > 2 True, dan `not` membaliknya menjadi False.",
    },
    {
      kind: "typed",
      prompt: "Pengguna mengetik `40`. Ketik output program ini persis.",
      code: py(`
suhu = int(input())
if suhu > 37:
    print("demam")
else:
    print("normal")
`),
      stdin: "40\n",
      explanation: "40 > 37, jadi demam.",
    },
    {
      kind: "typed",
      code: py(`
a = 4
b = 4
if a != b:
    print("beda")
else:
    print("sama")
`),
      explanation: "a dan b sama, jadi `a != b` False dan else yang jalan.",
    },
    {
      kind: "error",
      code: py(`
x = 3
if x = 3:
    print("tiga")
`),
      options: ["SyntaxError", "NameError", "TypeError", "IndentationError"],
      explanation: "Membandingkan memakai `==`. Satu `=` di dalam `if` adalah salah tulis.",
    },
    {
      kind: "error",
      code: py(`
x = 3
if x == 3:
print("tiga")
`),
      options: ["IndentationError", "SyntaxError", "NameError", "TypeError"],
      explanation: "Blok `if` harus menjorok ke dalam.",
    },
    {
      kind: "errorLine",
      code: py(`
nilai = 80
if nilai >= 75
    print("lulus")
else:
    print("ulang")
`),
      options: [1, 2, 3, 4],
      explanation: "Baris `if` harus diakhiri titik dua.",
    },
    {
      kind: "vars",
      code: py(`
a = 10
b = a > 5
c = a == 5
`),
      vars: ["b", "c"],
      explanation: "Hasil perbandingan bisa disimpan: b = True, c = False.",
    },
    {
      kind: "choice",
      prompt: "Mana syarat yang benar untuk memeriksa apakah `n` bilangan genap?",
      options: ["`n % 2 == 0`", "`n / 2 == 0`", "`n % 2 = 0`", "`n // 2 == 0`"],
      answer: 0,
      explanation: "Bilangan genap bersisa 0 jika dibagi 2, dan membandingkan memakai `==`.",
    },
    {
      kind: "multi",
      prompt: "Variabel `x` berisi `12`. Pilih semua syarat yang bernilai `True`.",
      options: ["`x > 10 and x < 20`", "`x < 5 or x > 10`", "`not x == 12`", "`10 <= x <= 12`"],
      answer: [0, 1, 3],
      explanation: "`not x == 12` membalik True menjadi False.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan hanya `A` untuk nilai 95. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = 95
if nilai >= 90:
    print("A")
if nilai >= 70:
    print("C")
`),
      wrongLine: 4,
      fixed: "elif nilai >= 70:",
      explanation: "Dua `if` terpisah diperiksa sendiri-sendiri, jadi 95 menampilkan A dan C. Dengan `elif`, Python berhenti di syarat pertama yang True.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `libur` hanya untuk Sabtu dan Minggu, jadi untuk Senin tidak menampilkan apa-apa. Satu baris salah. Baris yang mana?",
      code: py(`
hari = "Senin"
if hari == "Sabtu" or "Minggu":
    print("libur")
`),
      wrongLine: 2,
      fixed: 'if hari == "Sabtu" or hari == "Minggu":',
      explanation: "Setiap sisi `or` harus perbandingan lengkap. Sisi kanan `\"Minggu\"` sendirian dianggap True, jadi program ini menampilkan libur untuk hari apa pun.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program menampilkan `remaja` untuk umur 13 sampai 17.",
      code: 'umur = 14\nif umur >= 13 [___] umur <= 17:\n    print("remaja")',
      answers: [["and"]],
      explanation: "Kedua syarat harus True sekaligus, jadi pakai `and`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `tidak sama`.",
      code: 'a = "ani"\nb = "Ani"\nif a [___] b:\n    print("tidak sama")',
      answers: [["!="]],
      explanation: "Huruf besar dan kecil berbeda, jadi a tidak sama dengan b.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `boleh masuk` untuk umur 15.",
      lines: ["umur = 15", "if umur >= 13:", '    print("boleh masuk")', "else:", '    print("belum boleh")'],
      distractors: ['print("boleh")'],
      explanation: "if dengan syarat, blok menjorok, lalu else di sejajar if.",
    },
    {
      kind: "output",
      code: py(`
a = 5
b = 8
if a > b:
    print(a)
else:
    print(b)
print("max")
`),
      options: ["8\nmax", "5\nmax", "8", "max"],
      explanation: "a > b False, jadi blok else menampilkan 8. Lalu max selalu tampil.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah bilangan bulat, lalu menampilkan `positif`, `negatif`, atau `nol`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
n = int(input())
if n > 0:
    print("positif")
elif n < 0:
    print("negatif")
else:
    print("nol")
`),
      tests: [{ input: "5\n" }, { input: "-3\n" }, { input: "0\n" }, { input: "-100\n", hidden: true }],
      explanation: "Tiga kemungkinan: if, elif, else.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca nilai (bilangan bulat) dan seharusnya menampilkan `Lulus` kalau nilainya 75 atau lebih, dan `Remedial` kalau kurang. Perbaiki programnya.",
      starter: py(`
nilai = input()
if nilai > 75:
    print("Lulus")
else:
    print("Remedial")
`) + "\n",
      solution: py(`
nilai = int(input())
if nilai >= 75:
    print("Lulus")
else:
    print("Remedial")
`),
      tests: [{ input: "80\n" }, { input: "75\n" }, { input: "60\n" }, { input: "74\n", hidden: true }],
      explanation: "Ubah input menjadi angka, dan 75 sendiri juga lulus, jadi pakai `>=`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah bilangan bulat, lalu menampilkan `kelipatan 5` kalau bilangan itu habis dibagi 5, dan `bukan` kalau tidak. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
n = int(input())
if n % 5 == 0:
    print("kelipatan 5")
else:
    print("bukan")
`),
      tests: [{ input: "25\n" }, { input: "7\n" }, { input: "0\n" }, { input: "51\n", hidden: true }],
      explanation: "Habis dibagi 5 berarti sisa baginya 0.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 5
  challenge: [
    {
      kind: "output",
      code: py(`
print(5 >= 5, 5 > 5)
`),
      options: ["True False", "True True", "False False", "False True"],
      explanation: "5 sama dengan 5, jadi `>=` True, tapi 5 tidak lebih besar dari 5.",
    },
    {
      kind: "output",
      code: py(`
x = 15
if x > 10:
    print("A")
elif x > 5:
    print("B")
if x > 12:
    print("C")
else:
    print("D")
`),
      options: ["A\nC", "A\nB\nC", "A", "A\nC\nD"],
      explanation: "Rantai pertama berhenti di A. Lalu `if x > 12` adalah rantai baru, dan True: C.",
    },
    {
      kind: "output",
      code: py(`
a = 3
b = 0
if b != 0 and a / b > 1:
    print("besar")
else:
    print("aman")
`),
      options: ["aman", "besar", ERROR, "aman\nbesar"],
      explanation: "`b != 0` sudah False, jadi `and` tidak perlu memeriksa sisi kanan. Pembagian dengan nol tidak pernah dijalankan.",
    },
    {
      kind: "output",
      code: py(`
n = 7
if n > 5:
    if n % 2 == 0:
        print("besar genap")
    else:
        print("besar ganjil")
else:
    print("kecil")
`),
      options: ["besar ganjil", "besar genap", "kecil", "besar ganjil\nkecil"],
      explanation: "7 > 5, lalu di dalamnya 7 ganjil.",
    },
    {
      kind: "output",
      code: py(`
x = -4
if x > 0:
    print("positif")
elif x == 0:
    print("nol")
print("selesai")
`),
      options: ["selesai", "positif\nselesai", "nol\nselesai", ""],
      explanation: "Kedua syarat False dan tidak ada else, jadi tidak ada blok yang jalan. Hanya selesai yang tampil.",
    },
    {
      kind: "output",
      code: py(`
a = True
b = False
print(a and not b, not a or b)
`),
      options: ["True False", "False True", "True True", "False False"],
      explanation: "`not b` True, jadi `a and True` True. `not a` False, dan `False or False` False.",
    },
    {
      kind: "output",
      code: py(`
nilai = 100
if nilai > 100:
    print("error")
elif nilai >= 90:
    print("A")
elif nilai == 100:
    print("sempurna")
`),
      options: ["A", "sempurna", "A\nsempurna", "error"],
      explanation: "100 >= 90 True duluan, jadi sempurna tidak pernah tercapai.",
    },
    {
      kind: "output",
      code: py(`
x = 7
print(3 < x < 5, 1 < x <= 7)
`),
      options: ["False True", "True True", "False False", "True False"],
      explanation: "7 tidak di antara 3 dan 5. 7 lebih dari 1 dan kurang dari atau sama dengan 7.",
    },
    {
      kind: "output",
      code: py(`
x = 5
print(x > 10 or x > 3 and x < 4)
`),
      options: ["False", "True", "5", ERROR],
      explanation: "`and` dikerjakan sebelum `or`: x > 3 and x < 4 = False. Lalu x > 10 or False = False.",
    },
    {
      kind: "typed",
      prompt: "Pengguna mengetik `2024`. Ketik output program ini persis.",
      code: py(`
t = int(input())
if t % 400 == 0 or (t % 4 == 0 and t % 100 != 0):
    print("kabisat")
else:
    print("biasa")
`),
      stdin: "2024\n",
      explanation: "2024 habis dibagi 4 dan tidak habis dibagi 100: kabisat.",
    },
    {
      kind: "typed",
      code: py(`
a = 4
b = 9
c = 6
besar = a
if b > besar:
    besar = b
if c > besar:
    besar = c
print(besar)
`),
      explanation: "besar mulai dari 4, diganti 9, lalu 6 tidak lebih besar dari 9.",
    },
    {
      kind: "typed",
      code: py(`
x = 10
if x > 5:
    x = x - 5
if x > 5:
    x = x * 2
print(x)
`),
      explanation: "x menjadi 5 di if pertama. Di if kedua, 5 > 5 False, jadi tetap 5.",
    },
    {
      kind: "error",
      code: py(`
n = 5
if n > 3:
    print("besar")
  print("cek")
`),
      options: ["IndentationError", "SyntaxError", "NameError", "TypeError"],
      explanation: "Baris 4 menjorok 2 spasi, tidak sejajar dengan baris mana pun.",
    },
    {
      kind: "error",
      code: py(`
n = 5
if n > 3:
    print("besar")
else n < 3:
    print("kecil")
`),
      options: ["SyntaxError", "IndentationError", "NameError", "TypeError"],
      explanation: "`else` tidak punya syarat. Untuk syarat, pakai `elif`.",
    },
    {
      kind: "errorLine",
      prompt: "Pengguna mengetik `abc`. Di baris berapa program berhenti dengan error?",
      code: py(`
teks = input()
if teks == "":
    print("kosong")
angka = int(teks)
print(angka)
`),
      stdin: "abc\n",
      options: [1, 2, 4, 5],
      explanation: "abc bukan angka, jadi `int(teks)` di baris 4 gagal.",
    },
    {
      kind: "vars",
      code: py(`
a = 6
b = 4
if a > b:
    t = a
    a = b
    b = t
c = a < b
`),
      vars: ["a", "b", "c"],
      explanation: "a > b True, jadi isinya ditukar: a = 4, b = 6. Lalu c = 4 < 6 = True.",
    },
    {
      kind: "choice",
      prompt: "Variabel `x` berisi `5`. Program mana yang menampilkan dua baris?",
      options: [
        "`if x > 0:` print A, lalu `if x > 3:` print B",
        "`if x > 0:` print A, lalu `elif x > 3:` print B",
        "`if x > 3:` print A, lalu `else:` print B",
        "`if x > 9:` print A, lalu `elif x > 6:` print B",
      ],
      answer: 0,
      explanation: "Hanya dua `if` terpisah yang bisa sama-sama jalan. Dalam satu rantai if/elif/else paling banyak satu blok yang jalan.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua syarat yang sama artinya dengan `not (x > 5)`.",
      options: ["`x <= 5`", "`not x > 5`", "`x < 5`", "`x >= 5`"],
      answer: [0, 1],
      explanation: "Kebalikan dari `x > 5` adalah `x <= 5`, termasuk 5 itu sendiri.",
    },
    {
      kind: "mistake",
      prompt: "Harga tiket: anak (di bawah 12 tahun) Rp20000, lainnya Rp35000. Program ini seharusnya menampilkan `35000` untuk umur 12. Satu baris salah. Baris yang mana?",
      code: py(`
umur = 12
if umur <= 12:
    harga = 20000
else:
    harga = 35000
print(harga)
`),
      wrongLine: 2,
      fixed: "if umur < 12:",
      explanation: "Di bawah 12 berarti `< 12`. Dengan `<=`, umur 12 ikut harga anak.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `diterima` hanya kalau nilai minimal 80 dan hadir minimal 10 kali. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = 70
hadir = 12
if nilai >= 80 or hadir >= 10:
    print("diterima")
else:
    print("ditolak")
`),
      wrongLine: 3,
      fixed: "if nilai >= 80 and hadir >= 10:",
      explanation: "Kedua syarat harus terpenuhi, jadi `and`, bukan `or`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya nilai 70 menampilkan `C`, nilai 80 menampilkan `B`, dan nilai 95 menampilkan `A`.",
      code: 'n = 80\nif n >= [___]:\n    print("A")\n[___] n >= 80:\n    print("B")\nelse:\n    print("C")',
      answers: [["90"], ["elif"]],
      explanation: "Mulai dari batas tertinggi, lalu `elif` untuk batas berikutnya.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya program menampilkan `genap besar` untuk n = 12.",
      lines: ["n = 12", "if n % 2 == 0:", "    if n > 10:", '        print("genap besar")', "    else:", '        print("genap kecil")'],
      distractors: ["print(n)"],
      explanation: "if di dalam if: blok dalam menjorok dua tingkat, dan else-nya sejajar dengan if yang dalam.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca tiga bilangan bulat (satu per baris), lalu menampilkan yang terkecil. Jangan pakai `min()`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
a = int(input())
b = int(input())
c = int(input())
kecil = a
if b < kecil:
    kecil = b
if c < kecil:
    kecil = c
print(kecil)
`),
      tests: [{ input: "5\n2\n9\n" }, { input: "1\n7\n3\n" }, { input: "8\n6\n4\n" }, { input: "-2\n-2\n0\n", hidden: true }],
      explanation: "Mulai dari a, lalu ganti setiap kali menemukan yang lebih kecil.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah tahun, lalu menampilkan `kabisat` atau `biasa`.\n\nTahun kabisat: habis dibagi 4 tapi tidak habis dibagi 100, kecuali habis dibagi 400 (tetap kabisat). Contoh: 2024 kabisat, 1900 biasa, 2000 kabisat. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
t = int(input())
if t % 400 == 0:
    print("kabisat")
elif t % 100 == 0:
    print("biasa")
elif t % 4 == 0:
    print("kabisat")
else:
    print("biasa")
`),
      tests: [{ input: "2024\n" }, { input: "1900\n" }, { input: "2000\n" }, { input: "2023\n" }, { input: "2100\n", hidden: true }],
      explanation: "Periksa dari yang paling khusus: 400, lalu 100, lalu 4.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca berat (kg) dan seharusnya menampilkan ongkos kirim: sampai 1 kg `10000`, lebih dari 1 sampai 5 kg `25000`, lebih dari 5 kg `50000`. Perbaiki programnya.",
      starter: py(`
berat = float(input())
if berat > 1:
    print(25000)
elif berat > 5:
    print(50000)
else:
    print(10000)
`) + "\n",
      solution: py(`
berat = float(input())
if berat > 5:
    print(50000)
elif berat > 1:
    print(25000)
else:
    print(10000)
`),
      tests: [{ input: "0.5\n" }, { input: "1\n" }, { input: "3\n" }, { input: "8\n" }, { input: "5\n", hidden: true }],
      explanation: "Dengan `>`, mulai dari batas tertinggi. Kalau tidak, 8 kg berhenti di `> 1`.",
    },
  ],
};
