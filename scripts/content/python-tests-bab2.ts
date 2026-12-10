/**
 * Basic Python, Bab 2: Variabel dan Tipe Data — Ujian Bab and Ujian
 * Tantangan Bab (format in python-tests.ts). Uses what Bab 1–2 teach:
 * print(), variables and their names, changing a value (skor = skor + 5,
 * copying, swapping with a temporary), int/float/str/bool and type(),
 * + on text, and int()/float()/str() with their errors. No input(), no /.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB2: PyTestSet = {
  chapterTitle: "Bab 2: Variabel dan Tipe Data",

  // ───────────────────────────────────────────────── Ujian Bab 2
  normal: [
    {
      kind: "output",
      code: py(`
nama = "Sari"
print("Halo", nama)
`),
      options: ["Halo Sari", "Halo nama", "Halo, Sari", ERROR],
      explanation: "`nama` tanpa tanda kutip berarti isi variabelnya, yaitu Sari.",
    },
    {
      kind: "output",
      code: py(`
x = 5
print("x")
print(x)
`),
      options: ["x\n5", "5\n5", "x\nx", "5\nx"],
      explanation: '`"x"` adalah teks x, sedangkan `x` tanpa tanda kutip adalah isi variabelnya.',
    },
    {
      kind: "output",
      code: py(`
skor = 10
skor = skor + 5
print(skor)
`),
      options: ["15", "10", "105", "skor + 5"],
      explanation: "Hitung kanan dulu (10 + 5), lalu simpan lagi ke skor.",
    },
    {
      kind: "output",
      code: py(`
a = 3
b = a
a = 7
print(a, b)
`),
      options: ["7 3", "7 7", "3 3", "3 7"],
      explanation: "`b = a` menyalin isi a saat itu (3). Mengganti a sesudahnya tidak mengubah b.",
    },
    {
      kind: "output",
      code: py(`
print(type(3.0))
`),
      options: ["<class 'float'>", "<class 'int'>", "<class 'str'>", "3.0"],
      explanation: "Angka dengan titik desimal adalah float.",
    },
    {
      kind: "output",
      code: py(`
print("4" + "2")
`),
      options: ["42", "6", "4 2", ERROR],
      explanation: "Keduanya teks, jadi `+` menyambungnya.",
    },
    {
      kind: "output",
      code: py(`
n = int("12")
print(n + 3)
`),
      options: ["15", "123", "12 3", ERROR],
      explanation: '`int("12")` mengubah teks menjadi angka 12, lalu 12 + 3 = 15.',
    },
    {
      kind: "output",
      code: py(`
print(int(7.9))
`),
      options: ["7", "8", "7.9", ERROR],
      explanation: "`int()` membuang bagian desimalnya, tidak membulatkan.",
    },
    {
      kind: "typed",
      code: py(`
harga = 5000
jumlah = 3
print(harga * jumlah)
`),
      explanation: "5000 × 3 = 15000.",
    },
    {
      kind: "typed",
      code: py(`
kata = "ha"
kata = kata + "!"
print(kata)
`),
      explanation: "Teks disambung: ha!",
    },
    {
      kind: "typed",
      code: py(`
print(type(False))
`),
      explanation: "True dan False bertipe bool: <class 'bool'>.",
    },
    {
      kind: "error",
      code: py(`
umur = 13
print("Umur: " + umur)
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "Teks dan angka tidak bisa disambung dengan `+`: `TypeError`.",
    },
    {
      kind: "error",
      code: py(`
angka = int("tiga")
`),
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      explanation: '"tiga" tidak bisa diubah menjadi angka: `ValueError`.',
    },
    {
      kind: "error",
      code: py(`
nilai = 80
print(Nilai)
`),
      options: ["NameError", "TypeError", "ValueError", "SyntaxError"],
      explanation: "Huruf besar dan kecil berbeda: `Nilai` belum pernah dibuat.",
    },
    {
      kind: "errorLine",
      code: py(`
a = 1
b = 2
3c = a + b
print(a, b)
`),
      options: [1, 2, 3, 4],
      explanation: "Nama variabel tidak boleh diawali angka. Ini `SyntaxError` di baris 3.",
    },
    {
      kind: "vars",
      code: py(`
a = 4
b = a + 2
a = b + a
`),
      vars: ["a", "b"],
      explanation: "b = 4 + 2 = 6, lalu a = 6 + 4 = 10.",
    },
    {
      kind: "vars",
      code: py(`
x = "kiri"
y = "kanan"
t = x
x = y
y = t
`),
      vars: ["x", "y"],
      explanation: "Dengan variabel sementara t, isi x dan y tertukar.",
    },
    {
      kind: "choice",
      prompt: "Nama variabel mana yang boleh dipakai?",
      options: ["`jumlah_siswa`", "`2siswa`", "`jumlah siswa`", "`for`"],
      answer: 0,
      explanation: "Nama tidak boleh diawali angka, tidak boleh ada spasi, dan tidak boleh kata khusus Python seperti `for`.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua nilai yang bertipe `str`.",
      options: ['`"7"`', "`'7.5'`", "`7`", "`str(7)`"],
      answer: [0, 1, 3],
      explanation: "Apa pun di dalam tanda kutip (tunggal atau ganda) adalah teks, dan `str(7)` mengubah 7 menjadi teks.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Total: 15`. Satu baris salah. Baris yang mana?",
      code: py(`
a = 10
b = "5"
print("Total:", a + b)
`),
      wrongLine: 2,
      fixed: "b = 5",
      explanation: '`"5"` adalah teks, sehingga `a + b` error. Simpan sebagai angka.',
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `10`. Satu baris salah. Baris yang mana?",
      code: py(`
skor = 0
skor + 10
print(skor)
`),
      wrongLine: 2,
      fixed: "skor = skor + 10",
      explanation: "Menghitung tanpa `=` tidak mengubah apa pun. Simpan hasilnya: `skor = skor + 10`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `14`.",
      code: 'umur = [___]("13")\nprint(umur + 1)',
      answers: [["int"]],
      explanation: "`int()` mengubah teks 13 menjadi angka, sehingga bisa ditambah 1.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `6500`.",
      lines: ["harga = 2000", "total = harga * 3", "total = total + 500", "print(total)"],
      distractors: ["print(harga)"],
      explanation: "Setiap baris memakai variabel yang dibuat di baris sebelumnya: 2000 × 3 = 6000, lalu + 500.",
    },
    {
      kind: "write",
      prompt: 'Buat variabel `nama` berisi "Rina" dan variabel `kelas` berisi "7C", lalu tampilkan keduanya memakai variabel itu:\n\n```text\nRina kelas 7C\n```',
      solution: py(`
nama = "Rina"
kelas = "7C"
print(nama, "kelas", kelas)
`),
      explanation: "Simpan dulu di variabel, lalu pakai variabelnya (tanpa tanda kutip) di dalam `print`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan `13` (umur tahun depan). Perbaiki programnya.",
      starter: py(`
umur = "12"
umur = umur + 1
print(umur)
`) + "\n",
      solution: py(`
umur = "12"
umur = int(umur) + 1
print(umur)
`),
      explanation: 'umur berisi teks "12". Ubah menjadi angka dulu dengan `int()` sebelum ditambah 1.',
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 2
  challenge: [
    {
      kind: "output",
      code: py(`
a = 5
a = a + a
a = a - 3
print(a)
`),
      options: ["7", "2", "10", "5"],
      explanation: "a menjadi 5 + 5 = 10, lalu 10 − 3 = 7.",
    },
    {
      kind: "output",
      code: py(`
x = "3"
y = x + x
print(y + "0")
`),
      options: ["330", "60", "6", "33 0"],
      explanation: 'x adalah teks, jadi y = "33", lalu disambung "0" menjadi 330.',
    },
    {
      kind: "output",
      code: py(`
print(type("True"))
`),
      options: ["<class 'str'>", "<class 'bool'>", "True", ERROR],
      explanation: "Karena bertanda kutip, \"True\" adalah teks, bukan bool.",
    },
    {
      kind: "output",
      code: py(`
n = 2.5
print(int(n) + float("1"))
`),
      options: ["3.0", "3", "3.5", ERROR],
      explanation: "int(2.5) = 2 dan float(\"1\") = 1.0. Angka bulat ditambah desimal hasilnya desimal: 3.0.",
    },
    {
      kind: "output",
      code: py(`
a = 1
b = 2
a = b
b = a
print(a, b)
`),
      options: ["2 2", "2 1", "1 1", "1 2"],
      explanation: "Setelah `a = b`, isi a sudah 2. Lalu `b = a` menyalin 2 lagi. Isi lama a (1) sudah hilang, itulah kenapa menukar butuh variabel sementara.",
    },
    {
      kind: "output",
      code: py(`
print(str(4 + 5) + "6")
`),
      options: ["96", "456", "15", ERROR],
      explanation: "4 + 5 dihitung dulu (9), diubah menjadi teks \"9\", lalu disambung \"6\".",
    },
    {
      kind: "output",
      code: py(`
nama = "Ani"
Nama = "Budi"
print(nama, Nama)
`),
      options: ["Ani Budi", "Budi Budi", "Ani Ani", ERROR],
      explanation: "`nama` dan `Nama` adalah dua variabel berbeda.",
    },
    {
      kind: "output",
      code: py(`
x = 10
print(x)
print(x + "5")
print("ok")
`),
      options: ["10\n" + ERROR, ERROR, "10\n105\nok", "10\n15\nok"],
      explanation: "Baris 2 sempat menampilkan 10. Baris 3 mencampur angka dan teks dengan `+`, jadi program berhenti di sana.",
    },
    {
      kind: "typed",
      code: py(`
a = 7
b = a
a = a + 3
print(b)
`),
      explanation: "b menyalin 7 saat itu. Mengubah a sesudahnya tidak mengubah b.",
    },
    {
      kind: "typed",
      code: py(`
print(float(int(9.99)))
`),
      explanation: "int(9.99) = 9, lalu float(9) = 9.0.",
    },
    {
      kind: "typed",
      code: py(`
t = 5
t = str(t) + str(t)
print(t)
`),
      explanation: "Keduanya diubah menjadi teks \"5\", lalu disambung: 55.",
    },
    {
      kind: "error",
      code: py(`
x = int("3.5")
`),
      options: ["ValueError", "TypeError", "SyntaxError", "NameError"],
      explanation: '`int()` tidak bisa membaca teks berisi desimal seperti "3.5": `ValueError`. (Dari angka 3.5, `int(3.5)` justru bisa.)',
    },
    {
      kind: "error",
      code: py(`
class = "7A"
print(class)
`),
      options: ["SyntaxError", "NameError", "TypeError", "ValueError"],
      explanation: "`class` adalah kata khusus Python, jadi tidak boleh dipakai sebagai nama variabel: `SyntaxError`.",
    },
    {
      kind: "error",
      code: py(`
print("Nilai: " + 90 + 5)
`),
      options: ["TypeError", "ValueError", "SyntaxError", "NameError"],
      explanation: '`+` dikerjakan dari kiri: "Nilai: " + 90 sudah mencampur teks dan angka: `TypeError`.',
    },
    {
      kind: "errorLine",
      code: py(`
a = "5"
b = int(a)
c = b + 2
d = c + a
print(d)
`),
      options: [2, 3, 4, 5],
      explanation: "c adalah angka 7, sedangkan a masih teks \"5\". Mencampurnya dengan `+` error di baris 4.",
    },
    {
      kind: "vars",
      code: py(`
a = 3
b = "3"
c = a + int(b)
d = str(a) + b
`),
      vars: ["c", "d"],
      explanation: "c = 3 + 3 = 6. d menyambung teks \"3\" dan \"3\" menjadi 33.",
    },
    {
      kind: "vars",
      code: py(`
a = 2
b = 5
t = a
a = b
b = t
a = a + b
`),
      vars: ["a", "b"],
      explanation: "Setelah ditukar, a = 5 dan b = 2. Lalu a = 5 + 2 = 7.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan `Luas: 40`, tapi hasilnya aneh. Perbaiki programnya tanpa mengubah baris pertama.",
      starter: py(`
panjang = "8"
lebar = 5
luas = panjang * lebar
print("Luas: " + luas)
`) + "\n",
      solution: py(`
panjang = "8"
lebar = 5
luas = int(panjang) * lebar
print("Luas: " + str(luas))
`),
      explanation: 'panjang berisi teks, jadi `"8" * 5` mengulang teksnya menjadi 88888. Ubah ke angka dengan `int()`, lalu ubah hasilnya ke teks dengan `str()` supaya bisa disambung.',
    },
    {
      kind: "choice",
      prompt: 'Variabel `harga` berisi teks `"5000"`. Mana yang menampilkan `6000`?',
      options: ["`print(int(harga) + 1000)`", "`print(harga + 1000)`", '`print(harga + "1000")`', "`print(str(harga) + 1000)`"],
      answer: 0,
      explanation: 'Ubah dulu ke angka. `harga + 1000` dan `str(harga) + 1000` error, dan `harga + "1000"` menghasilkan 50001000.',
    },
    {
      kind: "multi",
      prompt: "Pilih semua yang menghasilkan angka bulat (int) 10.",
      options: ['`int("10")`', "`int(10.9)`", "`5 + 5`", '`"5" + "5"`'],
      answer: [0, 1, 2],
      explanation: '`int(10.9)` membuang desimalnya menjadi 10. `"5" + "5"` adalah teks 55.',
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menukar isi a dan b, jadi output-nya `2 1`. Satu baris salah. Baris yang mana?",
      code: py(`
a = 1
b = 2
t = a
a = b
b = a
print(a, b)
`),
      wrongLine: 5,
      fixed: "b = t",
      explanation: "Isi lama a sudah disimpan di t. Saat baris 5 berjalan, a sudah berisi 2, jadi b harus mengambil dari t.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `30`. Satu baris salah. Baris yang mana?",
      code: py(`
jumlah siswa = 30
print(jumlah_siswa)
`),
      wrongLine: 1,
      fixed: "jumlah_siswa = 30",
      explanation: "Nama variabel tidak boleh berisi spasi. Sambung dengan garis bawah.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `7!`.",
      code: 'teks = "5"\nangka = [___](teks) + 2\nprint([___](angka) + "!")',
      answers: [["int"], ["str"]],
      explanation: "Ubah ke angka untuk menjumlah, lalu ubah kembali ke teks untuk disambung dengan \"!\".",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `10%`.",
      lines: ['a = "4"', "b = int(a)", "b = b + 6", 'print(str(b) + "%")'],
      distractors: ['print(b + "%")'],
      explanation: 'Ubah teks "4" menjadi angka, tambah 6, lalu ubah ke teks untuk disambung dengan "%".',
    },
    {
      kind: "write",
      prompt: 'Kode awal sudah punya `kode = "12"` (teks) dan `bonus = 8` (angka). Lanjutkan supaya program menampilkan jumlah keduanya sebagai angka, lalu gabungan keduanya sebagai teks:\n\n```text\n20\n128\n```',
      starter: py(`
kode = "12"
bonus = 8
`) + "\n",
      solution: py(`
kode = "12"
bonus = 8
print(int(kode) + bonus)
print(kode + str(bonus))
`),
      explanation: "Untuk menjumlah, ubah kode menjadi angka. Untuk menyambung, ubah bonus menjadi teks.",
    },
  ],
};
