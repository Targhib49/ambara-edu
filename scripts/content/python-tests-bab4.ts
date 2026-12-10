/**
 * Basic Python, Bab 4: Input dan Output — Ujian Bab and Ujian Tantangan Bab
 * (format in python-tests.ts). Bab 1–4: input() (always text),
 * int(input()) / float(input()), f-strings with {x:.2f}, sep=, end=, \n.
 * Inside py(`…`) a Python "\n" is written \\n.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB4: PyTestSet = {
  chapterTitle: "Bab 4: Input dan Output",

  // ───────────────────────────────────────────────── Ujian Bab 4
  normal: [
    {
      kind: "output",
      prompt: "Pengguna mengetik `Rudi` lalu Enter. Apa output program ini?",
      code: py(`
nama = input()
print("Hai", nama)
`),
      stdin: "Rudi\n",
      options: ["Hai Rudi", "Hai nama", "Rudi", "Hai, Rudi"],
      explanation: "`input()` menyimpan ketikan pengguna di nama.",
    },
    {
      kind: "output",
      prompt: "Pengguna mengetik `4` lalu Enter. Apa output program ini?",
      code: py(`
x = input()
print(x * 3)
`),
      stdin: "4\n",
      options: ["444", "12", "4 4 4", ERROR],
      explanation: 'Hasil `input()` selalu teks, jadi `"4" * 3` mengulang teksnya.',
    },
    {
      kind: "output",
      prompt: "Pengguna mengetik `4` lalu Enter. Apa output program ini?",
      code: py(`
x = int(input())
print(x * 3)
`),
      stdin: "4\n",
      options: ["12", "444", "4 4 4", ERROR],
      explanation: "`int()` mengubah teksnya menjadi angka 4, lalu 4 × 3 = 12.",
    },
    {
      kind: "output",
      code: py(`
a = 3
b = 5
print(f"{a} + {b} = {a + b}")
`),
      options: ["3 + 5 = 8", "{a} + {b} = {a + b}", "a + b = 8", "3 + 5 = 3 + 5"],
      explanation: "Isi setiap `{ }` diganti dengan nilainya, termasuk hitungan.",
    },
    {
      kind: "output",
      code: py(`
harga = 2500
print("Harga: {harga}")
`),
      options: ["Harga: {harga}", "Harga: 2500", "Harga: harga", ERROR],
      explanation: "Tanpa huruf `f` di depan tanda kutip, kurung kurawal tampil apa adanya.",
    },
    {
      kind: "output",
      code: py(`
print(1, 2, 3, sep="-")
`),
      options: ["1-2-3", "1 2 3", "-1-2-3-", "1-2-3-"],
      explanation: "`sep` mengganti pemisah di antara nilai-nilainya.",
    },
    {
      kind: "output",
      code: py(`
print("A\\nB")
`),
      options: ["A\nB", "A\\nB", "AB", "A B"],
      explanation: "`\\n` di dalam teks artinya baris baru.",
    },
    {
      kind: "output",
      code: py(`
x = 2 / 3
print(f"{x:.2f}")
`),
      options: ["0.67", "0.66", "0.6666666666666666", "0.7"],
      explanation: "`:.2f` menampilkan dua angka di belakang titik, dibulatkan.",
    },
    {
      kind: "typed",
      prompt: "Pengguna mengetik `7` lalu Enter, kemudian `5` lalu Enter. Ketik output program ini persis.",
      code: py(`
a = int(input())
b = int(input())
print(a - b)
`),
      stdin: "7\n5\n",
      explanation: "a = 7 dan b = 5, jadi 7 − 5 = 2.",
    },
    {
      kind: "typed",
      code: py(`
n = 4
print(f"{n} x {n} = {n * n}")
`),
      explanation: "4 x 4 = 16.",
    },
    {
      kind: "typed",
      code: py(`
print("a", "b", "c", sep="")
`),
      explanation: "Pemisahnya teks kosong, jadi semuanya menempel: abc.",
    },
    {
      kind: "error",
      prompt: "Pengguna mengetik `12` lalu Enter. Program berhenti dengan error apa?",
      code: py(`
umur = input()
print(umur + 1)
`),
      stdin: "12\n",
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "umur berisi teks \"12\", dan teks tidak bisa ditambah angka.",
    },
    {
      kind: "error",
      prompt: "Pengguna mengetik `dua` lalu Enter. Program berhenti dengan error apa?",
      code: py(`
n = int(input())
print(n * 2)
`),
      stdin: "dua\n",
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      explanation: '"dua" tidak bisa diubah menjadi angka: `ValueError`.',
    },
    {
      kind: "errorLine",
      prompt: "Pengguna mengetik `Ani` lalu `13`. Di baris berapa program berhenti dengan error?",
      code: py(`
nama = input()
umur = input()
tahun = 2026 - umur
print(nama, tahun)
`),
      stdin: "Ani\n13\n",
      options: [1, 2, 3, 4],
      explanation: "umur masih teks, jadi `2026 - umur` error di baris 3.",
    },
    {
      kind: "output",
      prompt: "Pengguna mengetik `Sari`. Apa output program ini?",
      code: py(`
nama = input("Nama: ")
print(f"Halo, {nama}!")
`),
      stdin: "Sari\n",
      options: ["Nama: Halo, Sari!", "Halo, Sari!", "Nama: Sari\nHalo, Sari!", "Nama:\nHalo, Sari!"],
      explanation: "Pertanyaan `Nama: ` ikut tampil tanpa pindah baris. Ketikan pengguna tidak termasuk output program, jadi Halo, Sari! menyambung tepat di belakangnya.",
    },
    {
      kind: "choice",
      prompt: "Pengguna akan mengetik harga dengan desimal, misalnya `2.5`. Mana cara membacanya supaya bisa dihitung?",
      options: ["`harga = float(input())`", "`harga = int(input())`", "`harga = input()`", "`harga = input(float)`"],
      answer: 0,
      explanation: '`int("2.5")` menghasilkan `ValueError`, dan `input()` saja menghasilkan teks.',
    },
    {
      kind: "multi",
      prompt: "Variabel `n` berisi `5`. Pilih semua baris yang menampilkan `Nilai: 5`.",
      options: ['`print(f"Nilai: {n}")`', '`print("Nilai:", n)`', '`print("Nilai: " + str(n))`', '`print("Nilai: {n}")`'],
      answer: [0, 1, 2],
      explanation: "Tanpa `f`, `{n}` tampil apa adanya.",
    },
    {
      kind: "mistake",
      prompt: "Pengguna mengetik dua angka, `3` dan `4`. Program ini seharusnya menampilkan `7`. Satu baris salah. Baris yang mana?",
      code: py(`
a = input()
b = int(input())
print(a + b)
`),
      stdin: "3\n4\n",
      wrongLine: 1,
      fixed: "a = int(input())",
      explanation: "Setiap input yang akan dihitung harus diubah menjadi angka.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Total: 15000`. Satu baris salah. Baris yang mana?",
      code: py(`
harga = 5000
jumlah = 3
print(f"Total: (harga * jumlah)")
`),
      wrongLine: 3,
      fixed: 'print(f"Total: {harga * jumlah}")',
      explanation: "Isi yang diganti nilainya harus di dalam kurung kurawal `{ }`, bukan kurung biasa.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Rata-rata: 7.33`.",
      code: 'rata = 22 / 3\nprint(f"Rata-rata: {rata[___]}")',
      answers: [[":.2f"]],
      explanation: "`:.2f` di dalam kurung kurawal membulatkan ke dua angka desimal.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `10/12/2026`.",
      code: "print(10, 12, 2026, [___])",
      answers: [['sep="/"', "sep='/'"]],
      explanation: '`sep="/"` mengganti spasi pemisah dengan garis miring.',
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik `8` lalu `2`. Susun barisnya supaya output-nya `8 : 2 = 4`.",
      lines: ["a = int(input())", "b = int(input())", "h = a // b", 'print(f"{a} : {b} = {h}")'],
      distractors: ['print(f"{a} : {b} = {a * b}")'],
      stdin: "8\n2\n",
      explanation: "Baca kedua angka dulu, hitung, lalu tampilkan.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah nama, lalu menampilkan sapaan. Kalau pengguna mengetik `Budi`, output-nya:\n\n```text\nSelamat datang, Budi!\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
nama = input()
print(f"Selamat datang, {nama}!")
`),
      tests: [{ input: "Budi\n" }, { input: "Sari\n" }, { input: "Ahmad\n", hidden: true }],
      explanation: "Sebuah f-string membuat koma dan tanda seru menempel dengan rapi.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca panjang dan lebar (bilangan bulat, satu per baris), lalu menampilkan kelilingnya. Kalau pengguna mengetik `5` dan `3`, output-nya:\n\n```text\nKeliling: 16\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
p = int(input())
l = int(input())
print(f"Keliling: {2 * (p + l)}")
`),
      tests: [{ input: "5\n3\n" }, { input: "10\n10\n" }, { input: "7\n2\n", hidden: true }],
      explanation: "Keliling = 2 × (p + l). Ubah kedua input menjadi angka dulu.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca harga satuan (bilangan bulat) dan banyaknya barang, lalu menampilkan totalnya. Kalau pengguna mengetik `2000` dan `3`, output-nya harus `Total: 6000`. Perbaiki programnya.",
      starter: py(`
harga = input()
jumlah = input()
print("Total:", harga * jumlah)
`) + "\n",
      solution: py(`
harga = int(input())
jumlah = int(input())
print("Total:", harga * jumlah)
`),
      tests: [{ input: "2000\n3\n" }, { input: "1500\n4\n" }, { input: "750\n2\n", hidden: true }],
      explanation: "Kedua input masih teks. Ubah dengan `int()` sebelum dikalikan.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 4
  challenge: [
    {
      kind: "output",
      prompt: "Pengguna mengetik `3` lalu `4`. Apa output program ini?",
      code: py(`
a = input()
b = input()
print(int(a + b) + 1)
`),
      stdin: "3\n4\n",
      options: ["35", "8", "341", ERROR],
      explanation: 'a + b menyambung teks menjadi "34", lalu `int("34") + 1` = 35.',
    },
    {
      kind: "output",
      code: py(`
print("x", "y", sep="\\n", end="!")
print()
`),
      options: ["x\ny!", "x y!", "x\ny\n!", "xy!"],
      explanation: "Pemisahnya baris baru, dan akhirannya tanda seru. `print()` lalu mengakhiri baris itu.",
    },
    {
      kind: "output",
      code: py(`
x = 2.0
print(f"{x:.2f}", x)
`),
      options: ["2.00 2.0", "2.0 2.0", "2.00 2.00", "2 2.0"],
      explanation: "Format `:.2f` hanya berlaku di dalam f-string. x sendiri tetap tampil 2.0.",
    },
    {
      kind: "output",
      code: py(`
a = 5
print(f"{a}{a}", f"{a * 2}" + "0")
`),
      options: ["55 100", "10 100", "55 10 0", "55 20"],
      explanation: '`{a}{a}` menjadi "55". f"{a * 2}" adalah teks "10", disambung "0" menjadi "100".',
    },
    {
      kind: "output",
      prompt: "Pengguna mengetik `2.5`. Apa output program ini?",
      code: py(`
x = float(input())
print(int(x) * 2, x * 2)
`),
      stdin: "2.5\n",
      options: ["4 5.0", "5 5.0", "4 5", "5.0 5.0"],
      explanation: "int(2.5) = 2, jadi 2 × 2 = 4. Sedangkan 2.5 × 2 = 5.0.",
    },
    {
      kind: "output",
      code: py(`
print("A", end="")
print("B", "C", sep="-", end="\\n\\n")
print("D")
`),
      options: ["AB-C\n\nD", "AB-C\nD", "A\nB-C\n\nD", "AB C\n\nD"],
      explanation: "A menempel ke B-C. Akhiran dua `\\n` memberi satu baris kosong sebelum D.",
    },
    {
      kind: "output",
      prompt: "Pengguna mengetik `Ani` lalu `12`. Apa output program ini?",
      code: py(`
nama = input("Nama? ")
umur = int(input("Umur? "))
print(nama, umur + 1)
`),
      stdin: "Ani\n12\n",
      options: ["Nama? Umur? Ani 13", "Ani 13", "Nama? Ani\nUmur? 12\nAni 13", "Nama? Umur? Ani 121"],
      explanation: "Kedua pertanyaan tampil tanpa pindah baris, dan ketikan pengguna tidak termasuk output. Jadi semuanya menyambung di satu baris.",
    },
    {
      kind: "output",
      code: py(`
total = 10 / 4
print(f"Rp{total * 1000:.0f}")
`),
      options: ["Rp2500", "Rp2500.0", "Rp2.5", "Rp{total * 1000:.0f}"],
      explanation: "10 / 4 × 1000 = 2500.0. `:.0f` menampilkannya tanpa angka desimal.",
    },
    {
      kind: "typed",
      prompt: "Pengguna mengetik `9`. Ketik output program ini persis.",
      code: py(`
n = input()
print(n + "0", int(n) * 10)
`),
      stdin: "9\n",
      explanation: 'n + "0" menyambung teks menjadi 90, dan int(n) × 10 juga 90.',
    },
    {
      kind: "typed",
      code: py(`
print(1, 2, 3, sep=", ", end=".\\n")
`),
      explanation: "Pemisahnya koma dan spasi, akhirannya titik: 1, 2, 3.",
    },
    {
      kind: "typed",
      code: py(`
x = 7 / 3
print(f"{x:.3f}")
`),
      explanation: "7 / 3 = 2.3333…, dengan tiga angka desimal: 2.333.",
    },
    {
      kind: "error",
      prompt: "Pengguna mengetik `3.5`. Program berhenti dengan error apa?",
      code: py(`
n = int(input())
print(n)
`),
      stdin: "3.5\n",
      options: ["ValueError", "TypeError", "SyntaxError", "NameError"],
      explanation: '`int()` tidak bisa membaca teks "3.5". Untuk desimal, pakai `float()`.',
    },
    {
      kind: "error",
      code: py(`
nilai = 90
print(f"Nilai: {nilai")
`),
      options: ["SyntaxError", "ValueError", "NameError", "TypeError"],
      explanation: "Kurung kurawal di dalam f-string tidak ditutup, jadi penulisannya salah.",
    },
    {
      kind: "errorLine",
      prompt: "Pengguna mengetik `10`, `4`, lalu `x`. Di baris berapa program berhenti dengan error?",
      code: py(`
a = int(input())
b = int(input())
print(a - b)
c = int(input())
print(c)
`),
      stdin: "10\n4\nx\n",
      options: [1, 2, 4, 5],
      explanation: "Baris 3 sempat menampilkan 6. Ketikan ketiga, x, gagal diubah menjadi angka di baris 4.",
    },
    {
      kind: "vars",
      code: py(`
a = "6"
b = int(a)
c = a * 2
d = b * 2
`),
      vars: ["c", "d"],
      explanation: 'a teks, seperti hasil `input()`, jadi c = "66". b sudah angka, jadi d = 12.',
    },
    {
      kind: "typed",
      code: py(`
x = 1234.5678
print(f"{x:.1f}|{x:.0f}")
`),
      explanation: "Satu angka desimal: 1234.6. Tanpa desimal: 1235 (dibulatkan).",
    },
    {
      kind: "choice",
      prompt: "Variabel `harga` berisi `12500.0`. Baris mana yang menampilkan `Rp12500.00`?",
      options: ['`print(f"Rp{harga:.2f}")`', '`print("Rp", harga)`', '`print(f"Rp {harga:.2f}")`', '`print("Rp" + harga)`'],
      answer: 0,
      explanation: '`"Rp", harga` memberi spasi dan hanya satu angka desimal, dan `"Rp" + harga` error.',
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan dua baris: `Satu` lalu `Dua`.",
      options: ['`print("Satu\\nDua")`', '`print("Satu", "Dua", sep="\\n")`', '`print("Satu\\n" + "Dua")`', '`print("Satu", "Dua", end="\\n")`'],
      answer: [0, 1, 2],
      explanation: '`print("Satu", "Dua", end="\\n")` hanya menampilkan Satu Dua dalam satu baris.',
    },
    {
      kind: "mistake",
      prompt: "Pengguna mengetik suhu dalam Celsius, misalnya `30`. Program ini seharusnya menampilkan `86.0 F`. Satu baris salah. Baris yang mana?",
      code: py(`
c = input()
f = c * 9 / 5 + 32
print(f, "F")
`),
      stdin: "30\n",
      wrongLine: 2,
      fixed: "f = float(c) * 9 / 5 + 32",
      explanation: "c masih teks. Ubah menjadi angka dulu sebelum dihitung.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `3 apel` dan `2 jeruk` di dua baris. Satu baris salah. Baris yang mana?",
      code: py(`
apel = 3
jeruk = 2
print(f"{apel} apel/n{jeruk} jeruk")
`),
      wrongLine: 3,
      fixed: 'print(f"{apel} apel\\n{jeruk} jeruk")',
      explanation: "Baris baru ditulis dengan garis miring terbalik: `\\n`, bukan `/n`.",
    },
    {
      kind: "blanks",
      prompt: "Pengguna mengetik `12.5`. Lengkapi supaya output-nya `Dua kali: 25.0`.",
      code: 'x = [___](input())\nprint("Dua kali:", x [___] 2)',
      stdin: "12.5\n",
      answers: [["float"], ["*"]],
      explanation: "Pakai `float()` untuk angka desimal, lalu kalikan 2.",
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik `Ani` lalu `85`. Susun barisnya supaya output-nya `Ani: 85 (lulus 85-75=10)`.",
      lines: ["nama = input()", "n = int(input())", "lebih = n - 75", 'print(f"{nama}: {n} (lulus {n}-75={lebih})")'],
      distractors: ['print(f"{nama}: {n}")'],
      stdin: "Ani\n85\n",
      explanation: "Baca nama, lalu nilai, hitung selisihnya, lalu tampilkan.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca tiga nilai ulangan (bilangan bulat, satu per baris), lalu menampilkan rata-ratanya dengan dua angka desimal. Kalau pengguna mengetik `80`, `75` dan `90`, output-nya:\n\n```text\nRata-rata: 81.67\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
a = int(input())
b = int(input())
c = int(input())
rata = (a + b + c) / 3
print(f"Rata-rata: {rata:.2f}")
`),
      tests: [{ input: "80\n75\n90\n" }, { input: "70\n70\n70\n" }, { input: "100\n85\n92\n", hidden: true }],
      explanation: "Jumlahkan dalam kurung, bagi 3, lalu tampilkan dengan `:.2f`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca banyaknya menit (bilangan bulat), lalu menampilkannya dalam jam dan menit dengan format `j:mm` (menit selalu dua angka). Kalau pengguna mengetik `125`, output-nya:\n\n```text\n2:05\n```\n\nPetunjuk: `{m:02d}` menampilkan bilangan bulat m dengan dua angka.",
      solution: py(`
total = int(input())
j = total // 60
m = total % 60
print(f"{j}:{m:02d}")
`),
      tests: [{ input: "125\n" }, { input: "60\n" }, { input: "59\n" }, { input: "754\n", hidden: true }],
      explanation: "Jam = total // 60, menit = total % 60, lalu `:02d` menambah nol di depan menit satu angka.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca harga (boleh desimal) dan diskon dalam persen (bilangan bulat), lalu menampilkan harga setelah diskon dengan dua angka desimal. Kalau pengguna mengetik `20000` dan `15`, output-nya harus `Bayar: 17000.00`. Perbaiki programnya.",
      starter: py(`
harga = int(input())
diskon = int(input())
bayar = harga - harga * diskon / 100
print("Bayar: {bayar:.2f}")
`) + "\n",
      solution: py(`
harga = float(input())
diskon = int(input())
bayar = harga - harga * diskon / 100
print(f"Bayar: {bayar:.2f}")
`),
      tests: [{ input: "20000\n15\n" }, { input: "12500.5\n10\n" }, { input: "99.99\n50\n", hidden: true }],
      explanation: "Harga boleh desimal, jadi pakai `float()`. Dan f-string butuh huruf `f` di depan tanda kutip.",
    },
  ],
};
