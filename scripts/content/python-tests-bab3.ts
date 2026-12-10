/**
 * Basic Python, Bab 3: Operator dan Ekspresi — Ujian Bab and Ujian Tantangan
 * Bab (format in python-tests.ts). Bab 1–3 only: + - * / ** // %, order of
 * operations, round(), += and friends, + and * on text. No input() yet.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB3: PyTestSet = {
  chapterTitle: "Bab 3: Operator dan Ekspresi",

  // ───────────────────────────────────────────────── Ujian Bab 3
  normal: [
    {
      kind: "output",
      code: py(`
print(9 / 3)
`),
      options: ["3.0", "3", "3.3", ERROR],
      explanation: "Hasil `/` selalu desimal, walaupun pembagiannya pas.",
    },
    {
      kind: "output",
      code: py(`
print(5 + 2 * 6)
`),
      options: ["17", "42", "60", "13"],
      explanation: "Kali dikerjakan sebelum tambah: 2 × 6 = 12, lalu 5 + 12 = 17.",
    },
    {
      kind: "output",
      code: py(`
print((5 + 2) * 6)
`),
      options: ["42", "17", "60", "13"],
      explanation: "Kurung dikerjakan dulu: 7 × 6 = 42.",
    },
    {
      kind: "output",
      code: py(`
print(4 ** 3)
`),
      options: ["64", "12", "7", "43"],
      explanation: "`**` adalah pangkat: 4 × 4 × 4 = 64.",
    },
    {
      kind: "output",
      code: py(`
print(23 // 5, 23 % 5)
`),
      options: ["4 3", "4.6 3", "3 4", "4 0"],
      explanation: "23 dibagi 5 = 4 sisa 3.",
    },
    {
      kind: "output",
      code: py(`
x = 10
x -= 4
x *= 2
print(x)
`),
      options: ["12", "16", "6", "2"],
      explanation: "10 − 4 = 6, lalu 6 × 2 = 12.",
    },
    {
      kind: "output",
      code: py(`
print("ab" * 3)
`),
      options: ["ababab", "ab3", "ab ab ab", ERROR],
      explanation: "`*` pada teks mengulang teksnya.",
    },
    {
      kind: "output",
      code: py(`
print(round(7.456, 1))
`),
      options: ["7.5", "7.4", "7.46", "7"],
      explanation: "Dibulatkan ke satu angka di belakang titik: 7.456 → 7.5.",
    },
    {
      kind: "typed",
      code: py(`
menit = 135
print(menit // 60, "jam", menit % 60, "menit")
`),
      explanation: "135 menit = 2 jam (120 menit) sisa 15 menit.",
    },
    {
      kind: "typed",
      code: py(`
print(10 - 4 - 3)
`),
      explanation: "Tingkat yang sama dikerjakan dari kiri: 10 − 4 = 6, lalu 6 − 3 = 3.",
    },
    {
      kind: "typed",
      code: py(`
nilai = 80
nilai += 5
nilai += 5
print(nilai)
`),
      explanation: "80 + 5 + 5 = 90.",
    },
    {
      kind: "error",
      code: py(`
print("Nilai" - "i")
`),
      options: ["TypeError", "ValueError", "SyntaxError", "NameError"],
      explanation: "Teks tidak bisa dikurangi: `TypeError`.",
    },
    {
      kind: "error",
      code: py(`
total += 10
print(total)
`),
      options: ["NameError", "TypeError", "SyntaxError", "ValueError"],
      explanation: "`total += 10` butuh total yang sudah ada. Di sini total belum dibuat.",
    },
    {
      kind: "error",
      code: py(`
print(5 % 0)
`),
      options: ["ZeroDivisionError", "ValueError", "TypeError", "SyntaxError"],
      explanation: "Sisa bagi dengan nol juga tidak bisa dihitung.",
    },
    {
      kind: "errorLine",
      code: py(`
a = 6
b = 2
c = a * b
d = 2(a + b)
print(c, d)
`),
      options: [1, 2, 3, 4],
      explanation: "Tanda kali sebelum kurung harus ditulis: `2 * (a + b)`. Ini error di baris 4.",
    },
    {
      kind: "vars",
      code: py(`
a = 17
b = a // 5
c = a % 5
`),
      vars: ["b", "c"],
      explanation: "17 = 5 × 3 + 2, jadi b = 3 dan c = 2.",
    },
    {
      kind: "choice",
      prompt: "Mana cara yang benar menghitung rata-rata dari a, b dan c?",
      options: ["`(a + b + c) / 3`", "`a + b + c / 3`", "`a + b + c // 3`", "`(a + b + c) % 3`"],
      answer: 0,
      explanation: "Tanpa kurung, hanya c yang dibagi 3.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua ekspresi yang hasilnya `0` (bilangan bulat, bukan desimal).",
      options: ["`8 % 2`", "`3 // 4`", "`4 - 4`", "`0 / 5`"],
      answer: [0, 1, 2],
      explanation: "`0 / 5` hasilnya 0.0, karena `/` selalu menghasilkan desimal.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `16` (2 pangkat 4). Satu baris salah. Baris yang mana?",
      code: py(`
dasar = 2
hasil = dasar ^ 4
print(hasil)
`),
      wrongLine: 2,
      fixed: "hasil = dasar ** 4",
      explanation: "`^` bukan pangkat di Python. Pangkat ditulis `**`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menambah skor 10 menjadi 15. Satu baris salah. Baris yang mana?",
      code: py(`
skor = 10
skor =+ 5
print(skor)
`),
      wrongLine: 2,
      fixed: "skor += 5",
      explanation: "`=+ 5` artinya menyimpan +5 (jadi skor menjadi 5). Tulis `+=`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Genap? 0` (sisa bagi 14 dengan 2).",
      code: 'n = 14\nprint("Genap?", n [___] 2)',
      answers: [["%"]],
      explanation: "Sisa bagi ditulis `%`. Bilangan genap bersisa 0 jika dibagi 2.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Halo Ani`.",
      code: 'nama = "Ani"\nprint("Halo" + [___] + nama)',
      answers: [['" "', "' '"]],
      explanation: 'Spasi harus ditulis sendiri saat menyambung dengan `+`: `"Halo" + " " + nama`.',
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `Rata-rata: 80.0`.",
      lines: ["a = 70", "b = a + 20", "rata = (a + b) / 2", 'print("Rata-rata:", rata)'],
      distractors: ["print(a + b / 2)"],
      explanation: "b = 90, lalu (70 + 90) / 2 = 80.0.",
    },
    {
      kind: "write",
      prompt: "Kode awal sudah punya `detik = 3725`. Lanjutkan supaya program menampilkan berapa jam, menit dan detik itu:\n\n```text\n1 jam 2 menit 5 detik\n```",
      starter: "detik = 3725\n",
      solution: py(`
detik = 3725
jam = detik // 3600
menit = detik % 3600 // 60
sisa = detik % 60
print(jam, "jam", menit, "menit", sisa, "detik")
`),
      explanation: "1 jam = 3600 detik. Sisanya (125 detik) = 2 menit 5 detik.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan luas persegi panjang:\n\n```text\nLuas: 24 cm2\n```\n\nPerbaiki programnya.",
      starter: py(`
p = 6
l = 4
luas = p + l
print("Luas: " + luas + " cm2")
`) + "\n",
      solution: py(`
p = 6
l = 4
luas = p * l
print("Luas: " + str(luas) + " cm2")
`),
      explanation: "Luas = panjang × lebar, dan angka perlu `str()` untuk disambung dengan teks.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 3
  challenge: [
    {
      kind: "output",
      code: py(`
print(2 * 3 ** 2)
`),
      options: ["18", "36", "12", "64"],
      explanation: "Pangkat lebih dulu: 3² = 9, lalu 2 × 9 = 18.",
    },
    {
      kind: "output",
      code: py(`
print(20 / 4 * 2)
`),
      options: ["10.0", "2.5", "10", "2.0"],
      explanation: "Bagi dan kali setingkat, dikerjakan dari kiri: 20 / 4 = 5.0, lalu × 2 = 10.0.",
    },
    {
      kind: "output",
      code: py(`
print(-7 // 2)
`),
      options: ["-4", "-3", "-3.5", "3"],
      explanation: "`//` membulatkan ke bawah: −3.5 ke bawah adalah −4.",
    },
    {
      kind: "output",
      code: py(`
x = 5
x += x * 2
print(x)
`),
      options: ["15", "20", "12", "10"],
      explanation: "Sisi kanan dihitung dulu (5 × 2 = 10), lalu x = 5 + 10 = 15.",
    },
    {
      kind: "output",
      code: py(`
print("=" * 3 + "a" + "=" * 3)
`),
      options: ["===a===", "=a=", "===a", ERROR],
      explanation: "`*` dikerjakan sebelum `+`: tiga = lalu a lalu tiga =.",
    },
    {
      kind: "output",
      code: py(`
print(round(2.5), round(3.5))
`),
      options: ["2 4", "3 4", "2 3", "3 3"],
      explanation: "Python membulatkan .5 ke angka genap terdekat: 2.5 → 2 dan 3.5 → 4.",
    },
    {
      kind: "output",
      code: py(`
n = 4096
print(n % 10, n // 10 % 10)
`),
      options: ["6 9", "6 0", "9 6", "409 6"],
      explanation: "`n % 10` angka terakhir (6). `n // 10` = 409, dan `409 % 10` = 9.",
    },
    {
      kind: "output",
      code: py(`
t = "ha"
t *= 2
t += "!"
print(t)
`),
      options: ["haha!", "ha!ha!", "ha2!", ERROR],
      explanation: '`*=` mengulang teks menjadi "haha", lalu `+=` menyambung "!".',
    },
    {
      kind: "typed",
      code: py(`
print(2 ** 3 ** 2)
`),
      explanation: "Pangkat bertingkat dikerjakan dari kanan: 3² = 9, lalu 2⁹ = 512.",
    },
    {
      kind: "typed",
      code: py(`
print(7 % 3 * 2 + 1)
`),
      explanation: "7 % 3 = 1, lalu 1 × 2 = 2, lalu 2 + 1 = 3.",
    },
    {
      kind: "typed",
      code: py(`
a = 9
a //= 2
a **= 2
print(a)
`),
      explanation: "9 // 2 = 4, lalu 4² = 16.",
    },
    {
      kind: "error",
      code: py(`
print("ha" * 2.0)
`),
      options: ["TypeError", "ValueError", "SyntaxError", "ZeroDivisionError"],
      explanation: "Teks hanya bisa dikali bilangan bulat, bukan desimal.",
    },
    {
      kind: "error",
      code: py(`
x = 10
y = x - 10
print(x // y)
`),
      options: ["ZeroDivisionError", "ValueError", "TypeError", "NameError"],
      explanation: "y = 0, jadi `x // y` membagi dengan nol.",
    },
    {
      kind: "errorLine",
      code: py(`
harga = 12000
diskon = harga // 10
bayar = harga - diskon
print("Bayar: " + bayar)
`),
      options: [1, 2, 3, 4],
      explanation: "bayar adalah angka, jadi tidak bisa disambung ke teks dengan `+` tanpa `str()`.",
    },
    {
      kind: "vars",
      code: py(`
a = 5
b = 3
a += b
b = a - b
a -= b
`),
      vars: ["a", "b"],
      explanation: "a = 8, lalu b = 8 − 3 = 5, lalu a = 8 − 5 = 3. Isi a dan b tertukar tanpa variabel sementara.",
    },
    {
      kind: "vars",
      code: py(`
uang = 50000
lembar = uang // 20000
sisa = uang % 20000
koin = sisa // 5000
`),
      vars: ["lembar", "sisa", "koin"],
      explanation: "50000 = 2 × 20000 sisa 10000, dan 10000 = 2 × 5000.",
    },
    {
      kind: "choice",
      prompt: "Bilangan bulat `n` adalah kelipatan 3. Ekspresi mana yang pasti bernilai `0`?",
      options: ["`n % 3`", "`n // 3`", "`3 % n`", "`n - 3`"],
      answer: 0,
      explanation: "Kelipatan 3 habis dibagi 3, jadi sisa baginya 0.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua ekspresi yang hasilnya `2.5`.",
      options: ["`5 / 2`", "`10 / 2 / 2`", "`5 // 2`", "`(1 + 4) / 2`"],
      answer: [0, 1, 3],
      explanation: "`5 // 2` membuang desimalnya menjadi 2.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan rata-rata 80, 90 dan 70, yaitu `80.0`. Satu baris salah. Baris yang mana?",
      code: py(`
a = 80
b = 90
c = 70
rata = a + b + c / 3
print(rata)
`),
      wrongLine: 4,
      fixed: "rata = (a + b + c) / 3",
      explanation: "Tanpa kurung, hanya c yang dibagi 3.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `1 jam 40 menit` untuk 100 menit. Satu baris salah. Baris yang mana?",
      code: py(`
menit = 100
jam = menit // 60
sisa = menit // 60
print(jam, "jam", sisa, "menit")
`),
      wrongLine: 3,
      fixed: "sisa = menit % 60",
      explanation: "Sisa menit adalah sisa bagi: `menit % 60`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Puluhan: 4 Satuan: 7` untuk angka 47.",
      code: 'n = 47\nprint("Puluhan:", n [___] 10, "Satuan:", n [___] 10)',
      answers: [["//"], ["%"]],
      explanation: "47 // 10 = 4 dan 47 % 10 = 7.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `3.14`.",
      code: "pi = 3.14159\nprint([___](pi, [___]))",
      answers: [["round"], ["2"]],
      explanation: "`round(pi, 2)` membulatkan ke dua angka di belakang titik.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `-*-*-*`.",
      lines: ['pola = "-*"', "pola *= 3", "print(pola)"],
      distractors: ['print(pola + "*")'],
      explanation: '"-*" diulang tiga kali.',
    },
    {
      kind: "write",
      prompt: "Kode awal sudah punya `n = 3847`. Lanjutkan supaya program menampilkan jumlah keempat angkanya (3 + 8 + 4 + 7):\n\n```text\n22\n```\n\nGunakan `//` dan `%`, jangan menulis angka 3, 8, 4, 7 satu per satu.",
      starter: "n = 3847\n",
      solution: py(`
n = 3847
a = n // 1000
b = n // 100 % 10
c = n // 10 % 10
d = n % 10
print(a + b + c + d)
`),
      explanation: "Ambil tiap angka dengan `//` lalu `% 10`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya membuat garis dari 10 tanda `=` dengan judul di tengah:\n\n```text\n==========\n  RAPOR\n==========\n```\n\nPerbaiki programnya.",
      starter: py(`
garis = "=" + 10
judul = " " * 2 + "RAPOR"
print(garis)
print(judul)
print(garis)
`) + "\n",
      solution: py(`
garis = "=" * 10
judul = " " * 2 + "RAPOR"
print(garis)
print(judul)
print(garis)
`),
      explanation: 'Mengulang teks memakai `*`, bukan `+`: `"=" * 10`.',
    },
  ],
};
