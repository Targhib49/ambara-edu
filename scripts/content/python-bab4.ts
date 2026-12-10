/**
 * Basic Python, Bab 4: Input dan Output (Dec 2026 revamp). Four step-by-step
 * lessons, each with its Pemanasan and Uji pemahaman: input(), number input,
 * f-strings, and number formatting / sep / \n.
 *
 * input() conventions (see python-build.ts):
 *   - lesson examples and traces echo what was typed, like a terminal, so
 *     they may use input("Nama: ") with a question;
 *   - guided steps and quiz programs do not echo, so they use input() with no
 *     question text (otherwise the question runs into the output);
 *   - try scratchpads have no stdin at all: no input() there.
 * Built by scripts/setup-python-chapter.ts 4.
 */
import { GUIDED_TAIL, INPUT_NOTE, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

const intro = GUIDED_TAIL + "\n\n" + INPUT_NOTE;
const QUIZ_INPUT_NOTE =
  "Di soal-soal kuis, `input()` juga ditulis **tanpa teks pertanyaan**. Isi yang diketik pengguna tertulis di bawah programnya, misalnya *Input: Sari, 12* (baris pertama Sari, baris kedua 12). Saat kamu sendiri menulis program di soal, tulis juga `input()` tanpa teks pertanyaan, karena teks pertanyaan ikut terhitung sebagai output dan membuat jawabanmu dianggap salah.";
const TRY_NOTE =
  "Kotak *Coba sendiri* belum bisa menerima ketikan, jadi di sini nilai yang biasanya datang dari `input()` ditulis langsung di variabel.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. input(): Menerima Masukan",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Sampai sekarang, semua nilai di programmu sudah ditulis dari awal. Program yang sama selalu menghasilkan output yang sama. Program yang lebih berguna bisa **bertanya** kepada penggunanya, lalu bekerja dengan jawabannya.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membaca ketikan pengguna dengan `input()`",
      "- menampilkan pertanyaan di dalam `input()`",
      "- membaca beberapa input secara berurutan",
      "- kenapa hasil `input()` selalu teks"
    ),
    md(
      "## `input()` menunggu ketikan",
      "",
      "Saat Python sampai di `input()`, program **berhenti dan menunggu**. Pengguna mengetik sesuatu lalu menekan **Enter**, dan ketikan itu menjadi hasil `input()`. Biasanya hasilnya langsung disimpan di variabel."
    ),
    { kind: "example", code: py(`
print("Siapa namamu?")
nama = input()
print("Halo,", nama)
`), stdin: "Sari\n" },
    md(
      "Di output di atas, baris *Sari* adalah yang diketik pengguna.",
      "",
      "## Pertanyaan di dalam `input()`",
      "",
      "Teks di dalam kurung `input(...)` ditampilkan sebagai pertanyaan, dan kursornya menunggu **di baris yang sama**. Beri satu spasi di akhir pertanyaan supaya ketikannya tidak menempel."
    ),
    { kind: "example", code: py(`
nama = input("Siapa namamu? ")
print("Halo,", nama)
`), stdin: "Sari\n" },
    md(
      "## Beberapa input",
      "",
      "Setiap `input()` membaca **satu baris** ketikan. Kalau ada dua `input()`, pengguna mengetik dua kali, dan urutannya mengikuti urutan baris programmu."
    ),
    { kind: "example", code: py(`
nama = input("Nama: ")
kota = input("Kota: ")
print(nama, "tinggal di", kota)
`), stdin: "Sari\nBandung\n" },
    md(
      "## Hasil `input()` selalu teks",
      "",
      "Apa pun yang diketik, walaupun berupa angka, hasil `input()` selalu bertipe **`str`**."
    ),
    { kind: "example", code: py(`
umur = input("Umur: ")
print(type(umur))
print(umur + umur)
`), stdin: "12\n" },
    md(
      "`12` + `12` menjadi `1212`, karena keduanya teks. Cara mengubahnya menjadi angka ada di sesi berikutnya.",
      "",
      "## Input di latihan dan kuis",
      "",
      QUIZ_INPUT_NOTE
    ),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nama = input("Nama: ")
kota = input("Kota: ")
print(kota, nama)
`),
      stdin: "Ani\nBogor\n",
      predict: {
        question: "Pengguna mengetik Ani, lalu Bogor. Apa yang tampil di layar?",
        options: ["Nama: Ani\nKota: Bogor\nBogor Ani", "Nama: Ani\nKota: Bogor\nAni Bogor", "Ani\nBogor\nBogor Ani", "Nama: Kota: Bogor Ani"],
        explanation: "Ketikan pertama (Ani) masuk ke `nama`, yang kedua (Bogor) ke `kota`. Baris terakhir menampilkan `kota` dulu, baru `nama`.",
      },
      notes: {
        1: "Program menunggu ketikan. Ani disimpan di nama.",
        2: "Ketikan kedua, Bogor, disimpan di kota.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Buku tamu",
      intro,
      starterCode: py(`
print("Selamat datang di buku tamu")
`) + "\n",
      steps: [
        {
          title: "Nama tamu",
          instructions: "Baca nama tamu dengan `nama = input()`, lalu tampilkan: **Halo, Dewi**. Input langkah ini: Dewi.",
          stdin: "Dewi\n",
          codeChecks: [{ pattern: "nama\\s*=\\s*input\\(\\s*\\)", message: "Baca nama dengan nama = input()." }],
          hints: ["nama = input()", "print(\"Halo,\", nama)"],
          solution: py(`
print("Selamat datang di buku tamu")
nama = input()
print("Halo,", nama)
`),
        },
        {
          title: "Asal kota",
          instructions: "Baca kota asalnya dengan `kota = input()`, lalu tampilkan: **Dari Medan**. Input langkah ini: Dewi, Medan.",
          stdin: "Dewi\nMedan\n",
          codeChecks: [{ pattern: "kota\\s*=\\s*input\\(\\s*\\)", message: "Baca kota dengan kota = input()." }],
          solution: py(`
print("Selamat datang di buku tamu")
nama = input()
print("Halo,", nama)
kota = input()
print("Dari", kota)
`),
        },
        {
          title: "Hobi",
          instructions: "Baca hobinya dengan `hobi = input()`, lalu tampilkan: **Hobi: menari**. Input langkah ini: Dewi, Medan, menari.",
          stdin: "Dewi\nMedan\nmenari\n",
          codeChecks: [{ pattern: "hobi\\s*=\\s*input\\(\\s*\\)", message: "Baca hobi dengan hobi = input()." }],
          solution: py(`
print("Selamat datang di buku tamu")
nama = input()
print("Halo,", nama)
kota = input()
print("Dari", kota)
hobi = input()
print("Hobi:", hobi)
`),
        },
        {
          title: "Ringkasan",
          instructions: "Di paling bawah, tampilkan ringkasannya dalam satu baris: **Dewi dari Medan suka menari**. Input langkah ini sama.",
          stdin: "Dewi\nMedan\nmenari\n",
          codeChecks: [{ pattern: "print\\(\\s*nama\\s*,", message: "Pakai variabelnya: print(nama, \"dari\", kota, \"suka\", hobi)." }],
          solution: py(`
print("Selamat datang di buku tamu")
nama = input()
print("Halo,", nama)
kota = input()
print("Dari", kota)
hobi = input()
print("Hobi:", hobi)
print(nama, "dari", kota, "suka", hobi)
`),
        },
        {
          title: "Tamu lain",
          instructions: "Tamu berikutnya datang! Input langkah ini: Raka, Padang, bersepeda. Programnya tidak perlu diubah, tapi tambahkan satu baris terakhir: **Terima kasih, Raka**.",
          stdin: "Raka\nPadang\nbersepeda\n",
          codeChecks: [{ pattern: "[\"']Terima kasih,[\"']\\s*,\\s*nama", message: "Pakai print(\"Terima kasih,\", nama)." }],
          solution: py(`
print("Selamat datang di buku tamu")
nama = input()
print("Halo,", nama)
kota = input()
print("Dari", kota)
hobi = input()
print("Hobi:", hobi)
print(nama, "dari", kota, "suka", hobi)
print("Terima kasih,", nama)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Hasil `input()` tidak disimpan",
      code: py(`
input()
print("Halo,", nama)
`),
      stdin: "Sari\n",
      explain: "Pengguna sudah mengetik, tapi ketikannya tidak disimpan ke mana pun, jadi hilang. Variabel `nama` tidak pernah dibuat.",
      fix: py(`
nama = input()
print("Halo,", nama)
`),
    },
    {
      kind: "mistake",
      title: "Lupa tanda kurung",
      code: py(`
nama = input
print("Halo,", nama)
`),
      stdin: "Sari\n",
      explain: "Tanpa `()`, `input` tidak dijalankan. Yang tersimpan di `nama` adalah perintahnya sendiri, bukan ketikan pengguna, sehingga output-nya aneh.",
      fix: py(`
nama = input()
print("Halo,", nama)
`),
    },
    md("## Coba sendiri", "", TRY_NOTE),
    {
      kind: "try",
      title: "Kartu perkenalan",
      task: "Bayangkan `nama`, `kelas` dan `cita_cita` berasal dari `input()`. Tampilkan kartu perkenalan seperti target, lalu coba ganti isi variabelnya dengan datamu sendiri.",
      starterCode: py(`
nama = "Sari"
kelas = "7A"
cita_cita = "dokter"
`) + "\n",
      solution: py(`
nama = "Sari"
kelas = "7A"
cita_cita = "dokter"
print("Namaku", nama)
print("Aku kelas", kelas)
print("Cita-citaku menjadi", cita_cita)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `input()` menunggu pengguna mengetik lalu menekan Enter. Simpan hasilnya: `nama = input()`.",
      "- Teks di dalam kurung tampil sebagai pertanyaan: `input(\"Nama: \")`.",
      "- Setiap `input()` membaca satu baris, berurutan dari atas.",
      "- Hasil `input()` **selalu teks**, walaupun yang diketik angka.",
      "",
      "Berikutnya: membaca angka dari `input()`."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
nama = input()
print("Halo,", nama)
`),
      stdin: "Budi\n",
      options: ["Halo, Budi", "Halo, nama", "Halo, input()", ERROR],
      hints: ["Pengguna mengetik Budi.", "Ketikan itu disimpan di variabel `nama`."],
      explanation: "Ketikan Budi disimpan di `nama`, lalu ditampilkan.",
    },
    {
      kind: "output",
      code: py(`
a = input()
b = input()
print(b, a)
`),
      stdin: "pagi\nsiang\n",
      options: ["siang pagi", "pagi siang", "b a", "pagi\nsiang"],
      hints: ["Ketikan pertama masuk ke `a`, yang kedua ke `b`.", "Perhatikan urutan di `print()`."],
      explanation: "`a` berisi pagi, `b` berisi siang, dan `b` ditampilkan dulu.",
    },
    {
      kind: "output",
      code: py(`
x = input()
print(type(x))
`),
      stdin: "25\n",
      options: ["<class 'str'>", "<class 'int'>", "<class 'float'>", "25"],
      hints: ["Hasil `input()` selalu bertipe sama, apa pun yang diketik."],
      explanation: "Hasil `input()` selalu teks, walaupun yang diketik angka 25.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program membaca ketikan pengguna. Output-nya `Hai, Rina`.",
      code: 'nama = [___]()\nprint("Hai,", nama)',
      stdin: "Rina\n",
      answers: [["input"]],
      hints: ["Perintah untuk membaca ketikan pengguna."],
      explanation: "`input()` membaca ketikan Rina dan menyimpannya di `nama`.",
    },
    {
      kind: "choice",
      prompt: "Pengguna mengetik `100`. Apa tipe hasil `input()`?",
      options: ["`str` (teks)", "`int` (bilangan bulat)", "`float` (desimal)", "Tergantung yang diketik"],
      answer: 0,
      hints: ["`input()` tidak memeriksa isi ketikan."],
      explanation: "Hasil `input()` selalu teks.",
    },
    {
      kind: "output",
      code: py(`
kata = input()
print(kata * 2)
`),
      stdin: "ya\n",
      options: ["yaya", "ya ya", "ya2", ERROR],
      hints: ["`kata` berisi teks ya.", "Teks dikali 2 artinya diulang."],
      explanation: "Teks ya diulang dua kali: yaya.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
buah = input()
jumlah = input()
print(jumlah, buah)
`),
      stdin: "apel\n3\n",
      options: ["3 apel", "apel 3", "jumlah buah", ERROR],
      explanation: "`buah` = apel, `jumlah` = 3, dan `jumlah` ditampilkan dulu.",
    },
    {
      kind: "typed",
      code: py(`
kota = input()
print("Aku tinggal di " + kota)
`),
      stdin: "Solo\n",
      explanation: "Ketikan Solo disambung di belakang teksnya.",
    },
    {
      kind: "output",
      code: py(`
angka = input()
print(angka + angka)
`),
      stdin: "5\n",
      options: ["55", "10", "5 5", ERROR],
      explanation: "Hasil `input()` adalah teks \"5\", jadi `+` menyambungnya: 55.",
    },
    {
      kind: "error",
      code: py(`
input()
print(nama)
`),
      stdin: "Sari\n",
      options: ["NameError", "SyntaxError", "TypeError", "ValueError"],
      explanation: "Hasil `input()` tidak disimpan, jadi `nama` tidak pernah dibuat: `NameError`.",
    },
    {
      kind: "output",
      code: py(`
a = input()
b = input()
a = b
print(a, b)
`),
      stdin: "x\ny\n",
      options: ["y y", "x y", "x x", "y x"],
      explanation: "`a = b` menyalin isi `b` (y) ke `a`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menyapa nama yang diketik, misalnya `Halo, Sari`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = input()
print("Halo,", "nama")
`),
      stdin: "Sari\n",
      wrongLine: 2,
      fixed: 'print("Halo,", nama)',
      explanation: "`\"nama\"` bertanda kutip, jadi yang tampil kata nama, bukan ketikannya.",
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik nama, lalu kelasnya. Susun barisnya supaya output-nya `Ani kelas 7`.",
      lines: ["nama = input()", "kelas = input()", 'print(nama, "kelas", kelas)'],
      distractors: ['print(kelas, "kelas", nama)'],
      stdin: "Ani\n7\n",
      explanation: "Ketikan pertama (Ani) harus masuk ke `nama`, jadi `nama = input()` dulu.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua pernyataan yang benar tentang `input()`.",
      options: [
        "Hasilnya selalu teks",
        "Program menunggu sampai pengguna menekan Enter",
        "Hasilnya otomatis menjadi angka kalau yang diketik angka",
        "Teks di dalam kurungnya ditampilkan sebagai pertanyaan",
      ],
      answer: [0, 1, 3],
      explanation: "`input()` tidak pernah mengubah ketikan menjadi angka. Itu harus kamu lakukan sendiri.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi dengan memakai variabelnya supaya output-nya `Hewan favoritku: kucing`.",
      code: 'hewan = input()\nprint("Hewan favoritku:", [___])',
      stdin: "kucing\n",
      answers: [["hewan"]],
      explanation: "Tulis nama variabelnya tanpa tanda kutip.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah nama dengan `input()` (tanpa teks pertanyaan), lalu menampilkan sapaan. Kalau yang diketik Sari, output-nya:\n\n```text\nSelamat pagi, Sari!\n```",
      solution: py(`
nama = input()
print("Selamat pagi, " + nama + "!")
`),
      tests: [{ input: "Sari\n" }, { input: "Budi\n" }, { input: "Aisyah\n", hidden: true }],
      explanation: "Sambung dengan `+` supaya tidak ada spasi sebelum tanda seru.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca dua baris: nama, lalu hobi. Tampilkan dalam satu baris. Kalau yang diketik Dika lalu memasak:\n\n```text\nDika suka memasak\n```",
      solution: py(`
nama = input()
hobi = input()
print(nama, "suka", hobi)
`),
      tests: [{ input: "Dika\nmemasak\n" }, { input: "Lia\nmenggambar\n" }, { input: "Tono\nberenang\n", hidden: true }],
      explanation: "Dua `input()`, berurutan: nama dulu, lalu hobi.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menyapa nama yang diketik. Kalau yang diketik Dina:\n\n```text\nHalo Dina\n```\n\nPerbaiki programnya.",
      starter: py(`
nama = input
print("Halo", nama)
`) + "\n",
      solution: py(`
nama = input()
print("Halo", nama)
`),
      tests: [{ input: "Dina\n" }, { input: "Rafi\n", hidden: true }],
      explanation: "`input` harus dijalankan dengan tanda kurung: `input()`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Input Angka: int(input()) dan float(input())",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Program kalkulator, kasir, atau konversi suhu perlu **menghitung** dengan angka yang diketik pengguna. Tapi hasil `input()` selalu teks, dan teks tidak bisa dihitung.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membaca bilangan bulat dengan `int(input())`",
      "- membaca bilangan desimal dengan `float(input())`",
      "- apa yang terjadi kalau ketikannya bukan angka"
    ),
    md(
      "## Masalahnya",
      "",
      "Kalau hasil `input()` langsung dihitung, Python menolak, karena teks tidak bisa ditambah dengan angka:"
    ),
    { kind: "crash", code: py(`
umur = input()
print(umur + 1)
`), stdin: "12\n" },
    md(
      "## Solusinya: ubah dulu menjadi angka",
      "",
      "Kamu sudah mengenal `int()` di Bab 2. Bungkus `input()` dengan `int()`, maka ketikannya langsung diubah menjadi bilangan bulat:",
      "",
      "```python",
      "umur = int(input(\"Umur: \"))",
      "```",
      "",
      "Python mengerjakannya dari dalam ke luar: `input()` dulu (hasilnya teks), lalu `int()` mengubahnya menjadi angka."
    ),
    { kind: "example", code: py(`
umur = int(input("Umur: "))
print("Tahun depan:", umur + 1)
`), stdin: "12\n" },
    { kind: "example", lead: "Dua angka sekaligus:", code: py(`
harga = int(input("Harga: "))
jumlah = int(input("Jumlah: "))
print("Total:", harga * jumlah)
`), stdin: "8000\n3\n" },
    md(
      "## Angka desimal: `float(input())`",
      "",
      "Kalau pengguna mungkin mengetik angka desimal (berat, tinggi, suhu), pakai `float()`."
    ),
    { kind: "example", code: py(`
berat = float(input("Berat (kg): "))
print("Dalam gram:", berat * 1000)
`), stdin: "2.5\n" },
    md(
      "## Kalau ketikannya bukan angka",
      "",
      "`int(input())` hanya berhasil kalau yang diketik memang bilangan bulat. Kalau pengguna mengetik *dua* atau *3.5*, muncul `ValueError`. (Cara menangani ketikan yang salah kamu pelajari di bab-bab lanjutan.)"
    ),
    { kind: "crash", lead: "Misalnya pengguna mengetik 3.5:", code: py(`
jumlah = int(input())
print(jumlah)
`), stdin: "3.5\n" },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
a = int(input("a = "))
b = int(input("b = "))
print(a + b)
print(a // b, a % b)
`),
      stdin: "15\n4\n",
      predict: {
        question: "Pengguna mengetik 15, lalu 4. Apa yang tampil?",
        options: ["a = 15\nb = 4\n19\n3 3", "a = 15\nb = 4\n154\n3 3", "a = 15\nb = 4\n19\n3.75 3", "a = 15\nb = 4\n19\n3 1"],
        explanation: "Karena diubah dengan `int()`, `a` dan `b` adalah angka: 15 + 4 = 19. Lalu 15 // 4 = 3 dan 15 % 4 = 3.",
      },
      notes: {
        1: "input() memberi teks \"15\", int() mengubahnya menjadi 15.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kalkulator persegi panjang",
      intro,
      starterCode: "# Kalkulator persegi panjang\n",
      steps: [
        {
          title: "Baca panjang",
          instructions: "Baca panjangnya sebagai bilangan bulat: `panjang = int(input())`. Lalu tampilkan: **Panjang: 8**. Input langkah ini: 8.",
          stdin: "8\n",
          codeChecks: [{ pattern: "panjang\\s*=\\s*int\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca dengan panjang = int(input())." }],
          solution: py(`
# Kalkulator persegi panjang
panjang = int(input())
print("Panjang:", panjang)
`),
        },
        {
          title: "Baca lebar, hitung luas",
          instructions: "Baca `lebar` dengan cara yang sama, lalu tampilkan: **Luas: 40**. Input langkah ini: 8, 5.",
          stdin: "8\n5\n",
          codeChecks: [{ pattern: "lebar\\s*=\\s*int\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca dengan lebar = int(input())." }],
          solution: py(`
# Kalkulator persegi panjang
panjang = int(input())
print("Panjang:", panjang)
lebar = int(input())
print("Luas:", panjang * lebar)
`),
        },
        {
          title: "Keliling",
          instructions: "Tampilkan juga kelilingnya: **Keliling: 26**. Rumusnya 2 × (panjang + lebar).",
          stdin: "8\n5\n",
          hints: ["Jangan lupa tanda kali sebelum kurung: 2 * (panjang + lebar)."],
          solution: py(`
# Kalkulator persegi panjang
panjang = int(input())
print("Panjang:", panjang)
lebar = int(input())
print("Luas:", panjang * lebar)
print("Keliling:", 2 * (panjang + lebar))
`),
        },
        {
          title: "Ukuran desimal",
          instructions: "Sekarang pengguna mengetik **2.5** dan **4**. Dengan `int()`, programnya error. Ganti kedua `int` menjadi `float`.",
          stdin: "2.5\n4\n",
          codeChecks: [
            { pattern: "panjang\\s*=\\s*float\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca panjang dengan float(input())." },
            { pattern: "lebar\\s*=\\s*float\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca lebar dengan float(input())." },
          ],
          hints: ["int(\"2.5\") menghasilkan ValueError, float(\"2.5\") tidak."],
          solution: py(`
# Kalkulator persegi panjang
panjang = float(input())
print("Panjang:", panjang)
lebar = float(input())
print("Luas:", panjang * lebar)
print("Keliling:", 2 * (panjang + lebar))
`),
        },
        {
          title: "Setengahnya",
          instructions: "Di paling bawah, tampilkan setengah luasnya: **Setengah luas: 5.0**.",
          stdin: "2.5\n4\n",
          solution: py(`
# Kalkulator persegi panjang
panjang = float(input())
print("Panjang:", panjang)
lebar = float(input())
print("Luas:", panjang * lebar)
print("Keliling:", 2 * (panjang + lebar))
print("Setengah luas:", panjang * lebar / 2)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa mengubah menjadi angka",
      code: py(`
a = input()
b = input()
print(a + b)
`),
      stdin: "2\n3\n",
      explain: "Tidak ada error, tapi hasilnya 23, bukan 5. Kedua ketikan masih teks, jadi `+` menyambungnya.",
      fix: py(`
a = int(input())
b = int(input())
print(a + b)
`),
    },
    {
      kind: "mistake",
      title: "Mengubah setelah disambung",
      code: py(`
a = input()
b = input()
print(int(a + b))
`),
      stdin: "2\n3\n",
      explain: "`a + b` dikerjakan dulu, saat keduanya masih teks, jadi hasilnya \"23\". Baru setelah itu diubah menjadi angka 23. Ubah masing-masing dulu, baru dijumlah.",
      fix: py(`
a = input()
b = input()
print(int(a) + int(b))
`),
    },
    {
      kind: "mistake",
      title: "`int()` untuk angka desimal",
      code: py(`
tinggi = int(input())
print(tinggi)
`),
      stdin: "1.55\n",
      explain: "Pengguna mengetik angka desimal, dan `int()` tidak bisa membaca teks berisi titik desimal. Pakai `float()`.",
      fix: py(`
tinggi = float(input())
print(tinggi)
`),
    },
    md("## Coba sendiri", "", TRY_NOTE),
    {
      kind: "try",
      title: "Kalkulator diskon",
      task: "`harga_teks` dan `diskon_teks` adalah teks, seperti hasil `input()`. Ubah keduanya menjadi angka, lalu tampilkan besar diskon dan harga akhirnya seperti target. (Diskon 20 persen artinya harga × 20 / 100.)",
      starterCode: py(`
harga_teks = "50000"
diskon_teks = "20"
`) + "\n",
      solution: py(`
harga_teks = "50000"
diskon_teks = "20"
harga = int(harga_teks)
diskon = int(diskon_teks)
potongan = harga * diskon / 100
print("Potongan:", potongan)
print("Harga akhir:", harga - potongan)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Hasil `input()` adalah teks. Untuk dihitung, ubah dulu.",
      "- `int(input())` untuk bilangan bulat, `float(input())` untuk bilangan desimal.",
      "- Ubah setiap input **sebelum** dihitung, bukan sesudah disambung.",
      "- Ketikan yang bukan angka membuat `int()` atau `float()` menghasilkan `ValueError`.",
      "",
      "Berikutnya: cara paling rapi menyusun output, yaitu f-string."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
a = int(input())
print(a + 1)
`),
      stdin: "9\n",
      options: ["10", "91", "9 1", ERROR],
      hints: ["`int()` mengubah ketikan menjadi angka.", "Angka ditambah angka berarti dijumlah."],
      explanation: "Ketikan 9 diubah menjadi angka, lalu 9 + 1 = 10.",
    },
    {
      kind: "output",
      code: py(`
a = input()
print(a + "1")
`),
      stdin: "9\n",
      options: ["91", "10", "9 1", ERROR],
      hints: ["Tanpa `int()`, hasil `input()` tetap teks.", "Teks ditambah teks berarti disambung."],
      explanation: "\"9\" + \"1\" disambung: 91.",
    },
    {
      kind: "error",
      code: py(`
a = input()
print(a + 1)
`),
      stdin: "9\n",
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      hints: ["`a` berisi teks.", "Teks dan angka tidak bisa digabung dengan `+`."],
      explanation: "Teks ditambah angka: `TypeError`.",
    },
    {
      kind: "error",
      code: py(`
a = int(input())
print(a)
`),
      stdin: "3.5\n",
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      hints: ["Yang diketik angka desimal.", "`int()` hanya bisa membaca bilangan bulat."],
      explanation: "`int(\"3.5\")` tidak bisa: `ValueError`.",
    },
    {
      kind: "blanks",
      prompt: "Pengguna mengetik 2.5. Lengkapi supaya output-nya `5.0`.",
      code: "x = [___](input())\nprint(x * 2)",
      stdin: "2.5\n",
      answers: [["float"]],
      hints: ["Yang diketik angka desimal."],
      explanation: "`float()` membaca angka desimal: 2.5 × 2 = 5.0.",
    },
    {
      kind: "choice",
      prompt: "Kamu ingin membaca jumlah siswa (bilangan bulat) dari pengguna untuk dihitung. Baris mana yang tepat?",
      options: ["`jumlah = int(input())`", "`jumlah = input()`", "`jumlah = input(int())`", "`int(jumlah) = input()`"],
      answer: 0,
      hints: ["`input()` dulu, baru hasilnya diubah dengan `int()`."],
      explanation: "`int(input())`: baca ketikan, lalu ubah menjadi bilangan bulat.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
a = int(input())
b = int(input())
print(a * b)
`),
      stdin: "6\n7\n",
      options: ["42", "67", "13", ERROR],
      explanation: "6 × 7 = 42.",
    },
    {
      kind: "typed",
      code: py(`
x = float(input())
print(x / 2)
`),
      stdin: "5\n",
      explanation: "5.0 / 2 = 2.5.",
    },
    {
      kind: "output",
      code: py(`
a = input()
b = input()
print(int(a + b))
`),
      stdin: "2\n3\n",
      options: ["23", "5", ERROR, "2 3"],
      explanation: "\"2\" + \"3\" disambung dulu menjadi \"23\", baru diubah menjadi angka 23.",
    },
    {
      kind: "output",
      code: py(`
n = int(input())
print(n // 10, n % 10)
`),
      stdin: "47\n",
      options: ["4 7", "4.7 7", "47 0", "4 70"],
      explanation: "47 // 10 = 4 dan 47 % 10 = 7.",
    },
    {
      kind: "error",
      code: py(`
n = int(input())
print(n)
`),
      stdin: "dua\n",
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      explanation: "\"dua\" tidak bisa diubah menjadi angka: `ValueError`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menjumlahkan dua angka yang diketik. Untuk 4 dan 5, output-nya `9`. Satu baris salah. Baris yang mana?",
      code: py(`
a = input()
b = int(input())
print(a + b)
`),
      stdin: "4\n5\n",
      wrongLine: 1,
      fixed: "a = int(input())",
      explanation: "`a` belum diubah menjadi angka, jadi `a + b` error.",
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik 10, lalu 3. Susun barisnya supaya output-nya `7`.",
      lines: ["a = int(input())", "b = int(input())", "print(a - b)"],
      distractors: ["print(b - a)"],
      stdin: "10\n3\n",
      explanation: "Ketikan pertama (10) masuk ke `a`, yang kedua (3) ke `b`, lalu 10 - 3 = 7.",
    },
    {
      kind: "multi",
      prompt: "Pengguna mengetik 5. Pilih semua baris yang menampilkan tepat `10`.",
      options: ["`print(int(input()) * 2)`", "`print(input() * 2)`", "`print(int(input()) + 5)`", "`print(float(input()) * 2)`"],
      answer: [0, 2],
      explanation: "`input() * 2` menampilkan 55, dan `float(...) * 2` menampilkan 10.0.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi operatornya supaya program menghitung total harga. Untuk 2000 dan 3, output-nya `Total: 6000`.",
      code: 'harga = int(input())\njumlah = int(input())\nprint("Total:", harga [___] jumlah)',
      stdin: "2000\n3\n",
      answers: [["*"]],
      explanation: "Total = harga × jumlah.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca dua bilangan bulat (satu per baris), lalu menampilkan jumlah dan selisihnya. Untuk 8 dan 4:\n\n```text\nJumlah: 12\nSelisih: 4\n```",
      solution: py(`
a = int(input())
b = int(input())
print("Jumlah:", a + b)
print("Selisih:", a - b)
`),
      tests: [{ input: "8\n4\n" }, { input: "20\n5\n" }, { input: "7\n10\n", hidden: true }],
      explanation: "Baca keduanya dengan `int(input())`, lalu hitung.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca suhu dalam Celsius (bisa desimal), lalu menampilkan suhunya dalam Fahrenheit (F = C × 9 / 5 + 32). Untuk 100:\n\n```text\n212.0\n```",
      solution: py(`
celsius = float(input())
print(celsius * 9 / 5 + 32)
`),
      tests: [{ input: "100\n" }, { input: "37.5\n" }, { input: "0\n", hidden: true }],
      explanation: "Pakai `float(input())` karena suhunya bisa desimal.",
    },
    {
      kind: "fix",
      prompt: "Program ini error. Perbaiki supaya kalau pengguna mengetik 12, output-nya:\n\n```text\nTahun depan umurmu 13\n```",
      starter: py(`
umur = input()
print("Tahun depan umurmu", umur + 1)
`) + "\n",
      solution: py(`
umur = int(input())
print("Tahun depan umurmu", umur + 1)
`),
      tests: [{ input: "12\n" }, { input: "15\n", hidden: true }],
      explanation: "Ubah ketikannya menjadi angka dengan `int(input())`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. f-string: Output yang Rapi",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Untuk menampilkan *Halo, Sari!*, kamu sudah punya dua cara, dan keduanya punya kekurangan:",
      "",
      "- `print(\"Halo,\", nama, \"!\")` menaruh spasi sebelum tanda seru;",
      "- `print(\"Halo, \" + nama + \"!\")` rapi, tapi angka harus diubah dulu dengan `str()`.",
      "",
      "Python punya cara ketiga yang paling mudah dibaca: **f-string**.",
      "",
      "**Yang akan kamu pelajari:**",
      "- menulis f-string: `f\"Halo, {nama}!\"`",
      "- menaruh angka dan hitungan di dalam `{ }`",
      "- kesalahan yang sering terjadi"
    ),
    md(
      "## Cara menulis f-string",
      "",
      "Tulis huruf **`f`** tepat sebelum tanda kutip pembuka. Lalu, di dalam teksnya, apa pun yang berada di dalam **kurung kurawal** `{ }` diganti dengan isinya."
    ),
    { kind: "example", code: py(`
nama = "Sari"
print(f"Halo, {nama}!")
`) },
    md("Angka tidak perlu diubah dengan `str()`:"),
    { kind: "example", code: py(`
nama = "Sari"
umur = 13
print(f"{nama} berumur {umur} tahun.")
`) },
    md(
      "## Hitungan di dalam `{ }`",
      "",
      "Di dalam kurung kurawal boleh ada hitungan. Python menghitungnya dulu, lalu menaruh hasilnya."
    ),
    { kind: "example", code: py(`
a = 6
b = 7
print(f"{a} x {b} = {a * b}")
`) },
    md(
      "## Bersama `input()`",
      "",
      "f-string sangat cocok untuk menampilkan hasil dari ketikan pengguna:"
    ),
    { kind: "example", code: py(`
nama = input("Nama: ")
nilai = int(input("Nilai: "))
print(f"{nama} mendapat {nilai}, kurang {100 - nilai} dari sempurna.")
`), stdin: "Budi\n85\n" },
    md(
      "## Tiga cara, satu hasil",
      "",
      "Ketiga baris ini menampilkan hal yang sama. Mulai sekarang, f-string adalah pilihan yang paling praktis."
    ),
    { kind: "example", code: py(`
skor = 90
print("Skor:", skor)
print("Skor: " + str(skor))
print(f"Skor: {skor}")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nama = "Sari"
nilai = 90
print(f"{nama} mendapat {nilai}")
print(f"{nilai} + 5 = {nilai + 5}")
print("{nama}")
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["Sari mendapat 90\n90 + 5 = 95\n{nama}", "Sari mendapat 90\n95 = 95\nSari", "Sari mendapat 90\n90 + 5 = 95\nSari", "{nama} mendapat {nilai}\n90 + 5 = 95\n{nama}"],
        explanation: "Di baris 4, hanya yang di dalam `{ }` yang dihitung. Baris 5 tidak punya huruf `f`, jadi `{nama}` tampil apa adanya.",
      },
      notes: {
        4: "Di luar { } adalah teks biasa: 90 + 5 = ditulis apa adanya. Di dalam { }, nilai + 5 dihitung: 95.",
        5: "Tidak ada f di depan tanda kutip, jadi { } tidak diproses.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Struk kantin",
      intro,
      starterCode: py(`
print("STRUK KANTIN")
`) + "\n",
      steps: [
        {
          title: "Nama pembeli",
          instructions: "Baca nama pembeli dengan `input()`, lalu tampilkan dengan f-string: **Pembeli: Rina**. Input langkah ini: Rina.",
          stdin: "Rina\n",
          codeChecks: [{ pattern: "print\\(\\s*f[\"']Pembeli: \\{\\s*nama\\s*\\}", message: "Pakai f-string: print(f\"Pembeli: {nama}\")." }],
          hints: ["nama = input()", "print(f\"Pembeli: {nama}\")"],
          solution: py(`
print("STRUK KANTIN")
nama = input()
print(f"Pembeli: {nama}")
`),
        },
        {
          title: "Harga",
          instructions: "Baca harga sebagai bilangan bulat, lalu tampilkan: **Harga: 7000**. Input langkah ini: Rina, 7000.",
          stdin: "Rina\n7000\n",
          codeChecks: [{ pattern: "harga\\s*=\\s*int\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca harga dengan int(input())." }],
          solution: py(`
print("STRUK KANTIN")
nama = input()
print(f"Pembeli: {nama}")
harga = int(input())
print(f"Harga: {harga}")
`),
        },
        {
          title: "Jumlah",
          instructions: "Baca jumlah porsinya sebagai bilangan bulat, lalu tampilkan: **Jumlah: 2**. Input langkah ini: Rina, 7000, 2.",
          stdin: "Rina\n7000\n2\n",
          codeChecks: [{ pattern: "jumlah\\s*=\\s*int\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca jumlah dengan int(input())." }],
          solution: py(`
print("STRUK KANTIN")
nama = input()
print(f"Pembeli: {nama}")
harga = int(input())
print(f"Harga: {harga}")
jumlah = int(input())
print(f"Jumlah: {jumlah}")
`),
        },
        {
          title: "Total",
          instructions: "Tampilkan totalnya dengan hitungan **di dalam** kurung kurawal: **Total: 14000**.",
          stdin: "Rina\n7000\n2\n",
          codeChecks: [{ pattern: "\\{\\s*harga\\s*\\*\\s*jumlah\\s*\\}", message: "Hitung di dalam f-string: {harga * jumlah}." }],
          solution: py(`
print("STRUK KANTIN")
nama = input()
print(f"Pembeli: {nama}")
harga = int(input())
print(f"Harga: {harga}")
jumlah = int(input())
print(f"Jumlah: {jumlah}")
print(f"Total: {harga * jumlah}")
`),
        },
        {
          title: "Ucapan",
          instructions: "Tutup struknya dengan: **Terima kasih, Rina!** (pakai f-string).",
          stdin: "Rina\n7000\n2\n",
          codeChecks: [{ pattern: "f[\"']Terima kasih, \\{\\s*nama\\s*\\}!", message: "Pakai print(f\"Terima kasih, {nama}!\")." }],
          solution: py(`
print("STRUK KANTIN")
nama = input()
print(f"Pembeli: {nama}")
harga = int(input())
print(f"Harga: {harga}")
jumlah = int(input())
print(f"Jumlah: {jumlah}")
print(f"Total: {harga * jumlah}")
print(f"Terima kasih, {nama}!")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa huruf `f`",
      code: py(`
nama = "Sari"
print("Halo, {nama}!")
`),
      explain: "Tanpa `f` di depan tanda kutip, kurung kurawal hanyalah teks biasa.",
      fix: py(`
nama = "Sari"
print(f"Halo, {nama}!")
`),
    },
    {
      kind: "mistake",
      title: "Memakai kurung biasa",
      code: py(`
nama = "Sari"
print(f"Halo, (nama)!")
`),
      explain: "Yang diganti dengan isinya hanya yang di dalam kurung **kurawal** `{ }`, bukan kurung biasa `( )`.",
      fix: py(`
nama = "Sari"
print(f"Halo, {nama}!")
`),
    },
    {
      kind: "mistake",
      title: "Nama variabel yang salah di dalam `{ }`",
      code: py(`
nama = "Sari"
print(f"Halo, {Nama}!")
`),
      explain: "Isi kurung kurawal adalah kode Python sungguhan, jadi aturannya sama: `Nama` bukan `nama`.",
      fix: py(`
nama = "Sari"
print(f"Halo, {nama}!")
`),
    },
    md("## Coba sendiri", "", TRY_NOTE),
    {
      kind: "try",
      title: "Papan skor",
      task: "Tampilkan papan skor seperti target memakai f-string. Selisih skornya dihitung di dalam kurung kurawal.",
      starterCode: py(`
tim_a = "Elang"
tim_b = "Harimau"
skor_a = 3
skor_b = 1
`) + "\n",
      solution: py(`
tim_a = "Elang"
tim_b = "Harimau"
skor_a = 3
skor_b = 1
print(f"{tim_a} {skor_a} - {skor_b} {tim_b}")
print(f"{tim_a} unggul {skor_a - skor_b} gol")
`),
    },
    {
      kind: "try",
      title: "Tabel perkalian kecil",
      task: "Pakai f-string untuk menampilkan perkalian `angka` dengan 1, 2 dan 3, seperti target. Lalu ganti `angka` dengan angka lain.",
      starterCode: "angka = 7\n",
      solution: py(`
angka = 7
print(f"{angka} x 1 = {angka * 1}")
print(f"{angka} x 2 = {angka * 2}")
print(f"{angka} x 3 = {angka * 3}")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- f-string: huruf `f` sebelum tanda kutip, dan isi `{ }` diganti dengan nilainya.",
      "- Angka tidak perlu `str()`. Hitungan boleh di dalam `{ }`: `{a * b}`.",
      "- Tanpa `f`, kurung kurawal tampil apa adanya. Pakai kurung kurawal `{ }`, bukan `( )`.",
      "",
      "Berikutnya: merapikan angka desimal dan memakai `print()` lebih lanjut."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
nama = "Ani"
print(f"Halo, {nama}!")
`),
      options: ["Halo, Ani!", "Halo, {nama}!", "Halo, Ani !", "fHalo, Ani!"],
      hints: ["Ada huruf `f` di depan tanda kutip.", "Isi `{nama}` diganti dengan isi variabelnya."],
      explanation: "`{nama}` diganti dengan Ani.",
    },
    {
      kind: "output",
      code: py(`
nama = "Ani"
print("Halo, {nama}!")
`),
      options: ["Halo, {nama}!", "Halo, Ani!", "Halo, nama!", ERROR],
      hints: ["Apakah ada huruf `f` sebelum tanda kutip?"],
      explanation: "Tanpa `f`, kurung kurawal hanyalah teks biasa.",
    },
    {
      kind: "output",
      code: py(`
a = 3
b = 4
print(f"{a} + {b} = {a + b}")
`),
      options: ["3 + 4 = 7", "7 = 7", "3 + 4 = 34", "a + b = 7"],
      hints: ["Setiap `{ }` dihitung sendiri-sendiri.", "Yang di luar `{ }` ditulis apa adanya."],
      explanation: "`{a}` → 3, `{b}` → 4, `{a + b}` → 7.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Aku dari Bogor`.",
      code: 'kota = "Bogor"\nprint([___]"Aku dari {kota}")',
      answers: [["f", "F"]],
      hints: ["Satu huruf sebelum tanda kutip."],
      explanation: "Huruf `f` menjadikannya f-string, sehingga `{kota}` diganti Bogor.",
    },
    {
      kind: "choice",
      prompt: "Apa kelebihan f-string dibanding menyambung teks dengan `+`?",
      options: ["Angka bisa langsung dimasukkan tanpa `str()`", "f-string membuat program berjalan lebih cepat", "f-string bisa mengubah teks menjadi angka", "f-string tidak butuh tanda kutip"],
      answer: 0,
      hints: ["Ingat: `\"Skor: \" + skor` error kalau `skor` angka."],
      explanation: "Di f-string, angka di dalam `{ }` langsung ditampilkan, tanpa `str()`.",
    },
    {
      kind: "output",
      code: py(`
umur = 12
print(f"Umur {umur} tahun, tahun depan {umur + 1}")
`),
      options: ["Umur 12 tahun, tahun depan 13", "Umur 12 tahun, tahun depan 121", "Umur 12 tahun, tahun depan {umur + 1}", ERROR],
      hints: ["`umur` adalah angka, jadi `umur + 1` dijumlah."],
      explanation: "`{umur + 1}` dihitung: 13.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
x = 5
print(f"{x} kali 2 = {x * 2}")
`),
      options: ["5 kali 2 = 10", "5 kali 2 = 55", "x kali 2 = 10", "10 = 10"],
      explanation: "`{x}` → 5 dan `{x * 2}` → 10.",
    },
    {
      kind: "typed",
      code: py(`
nama = input()
print(f"Selamat datang, {nama}!")
`),
      stdin: "Dewi\n",
      explanation: "`{nama}` diganti ketikan Dewi.",
    },
    {
      kind: "output",
      code: py(`
harga = 2500
print(f"Harga: Rp{harga}")
`),
      options: ["Harga: Rp2500", "Harga: Rp 2500", "Harga: Rp{harga}", ERROR],
      explanation: "Tidak ada spasi antara Rp dan `{harga}`, jadi tidak ada spasi di output.",
    },
    {
      kind: "output",
      code: py(`
a = "7"
print(f"{a + a}")
`),
      options: ["77", "14", "7 7", ERROR],
      explanation: "`a` berisi teks \"7\", jadi `a + a` disambung: 77.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Skor Budi: 80`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = "Budi"
skor = 80
print("Skor {nama}: {skor}")
`),
      wrongLine: 3,
      fixed: 'print(f"Skor {nama}: {skor}")',
      explanation: "Huruf `f` di depan tanda kutip terlupa.",
    },
    {
      kind: "multi",
      prompt: "`nilai = 90`. Pilih semua baris yang menampilkan `Nilai: 90`.",
      options: ['`print(f"Nilai: {nilai}")`', '`print("Nilai:", nilai)`', '`print("Nilai: " + nilai)`', '`print("Nilai: " + str(nilai))`'],
      answer: [0, 1, 3],
      explanation: "`\"Nilai: \" + nilai` error karena `nilai` angka.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi dengan hitungan memakai variabelnya, supaya output-nya `6 x 7 = 42`.",
      code: 'a = 6\nb = 7\nprint(f"{a} x {b} = {[___]}")',
      answers: [["a * b", "b * a"]],
      explanation: "Hitungan `a * b` di dalam kurung kurawal menghasilkan 42.",
    },
    {
      kind: "error",
      code: py(`
print(f"Halo, {nama}")
`),
      options: ["NameError", "SyntaxError", "TypeError", "ValueError"],
      explanation: "Isi `{ }` adalah kode sungguhan, dan `nama` belum dibuat: `NameError`.",
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik Sari, lalu 12. Susun barisnya supaya output-nya `Sari berumur 12 tahun`.",
      lines: ["nama = input()", "umur = int(input())", 'print(f"{nama} berumur {umur} tahun")'],
      distractors: ['print(f"{umur} berumur {nama} tahun")'],
      stdin: "Sari\n12\n",
      explanation: "Ketikan pertama adalah nama, yang kedua umur.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan:\n\n```text\nAku membeli 3 buku\n```\n\nPerbaiki baris print-nya.",
      starter: py(`
barang = "buku"
jumlah = 3
print("Aku membeli {jumlah} {barang}")
`) + "\n",
      solution: py(`
barang = "buku"
jumlah = 3
print(f"Aku membeli {jumlah} {barang}")
`),
      explanation: "Tambahkan `f` di depan tanda kutip.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca nama, lalu nilai (bilangan bulat). Tampilkan dua baris memakai f-string. Untuk Budi dan 85:\n\n```text\nBudi mendapat nilai 85\nKurang 15 lagi untuk nilai sempurna\n```",
      solution: py(`
nama = input()
nilai = int(input())
print(f"{nama} mendapat nilai {nilai}")
print(f"Kurang {100 - nilai} lagi untuk nilai sempurna")
`),
      tests: [{ input: "Budi\n85\n" }, { input: "Sari\n92\n" }, { input: "Tono\n60\n", hidden: true }],
      explanation: "Hitung `100 - nilai` di dalam kurung kurawal.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca panjang dan lebar (bilangan bulat), lalu menampilkan luasnya dengan f-string. Untuk 6 dan 4:\n\n```text\nLuas 6 x 4 = 24\n```",
      solution: py(`
p = int(input())
l = int(input())
print(f"Luas {p} x {l} = {p * l}")
`),
      tests: [{ input: "6\n4\n" }, { input: "10\n3\n" }, { input: "7\n7\n", hidden: true }],
      explanation: "Tiga kurung kurawal: panjang, lebar, dan hasil kalinya.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Merapikan Output: Desimal, sep dan \\n",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "`10 / 3` menampilkan `3.3333333333333335`. Untuk rapor atau struk, cukup dua angka di belakang titik. Kadang kamu juga ingin memisahkan nilai dengan tanda selain spasi, atau menulis beberapa baris dalam satu `print()`.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membatasi angka desimal di f-string: `{x:.2f}`",
      "- mengganti pemisah di `print()` dengan `sep=`",
      "- baris baru di dalam teks: `\\n`"
    ),
    md(
      "## Angka desimal yang rapi: `:.2f`",
      "",
      "Di dalam kurung kurawal, tambahkan `:.2f` setelah nilainya: artinya *tampilkan dengan 2 angka di belakang titik*. Angkanya dibulatkan."
    ),
    { kind: "example", code: py(`
rata = 256 / 3
print(rata)
print(f"{rata:.2f}")
print(f"{rata:.1f}")
print(f"{7:.2f}")
`) },
    md(
      "Perhatikan baris terakhir: angka bulat 7 pun ditampilkan sebagai `7.00`.",
      "",
      "## Pemisah dengan `sep=`",
      "",
      "Kalau `print()` diberi beberapa nilai, nilainya dipisah **spasi**. Dengan `sep=`, kamu bisa memilih pemisahnya sendiri."
    ),
    { kind: "example", code: py(`
print("2026", "12", "05")
print("2026", "12", "05", sep="-")
print("08", "30", sep=":")
print("a", "b", "c", sep="")
`) },
    md(
      "Ingat juga `end=` dari Bab 1: `sep=` mengatur yang ada **di antara** nilai, `end=` mengatur yang ada **di akhir** `print()`.",
      "",
      "## Baris baru: `\\n`",
      "",
      "Di dalam teks, `\\n` (garis miring terbalik dan huruf n) berarti **pindah baris**. Satu `print()` bisa menampilkan beberapa baris."
    ),
    { kind: "example", code: py(`
print("Baris satu\\nBaris dua")
print("RAPOR\\n=====")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
rata = 82 / 3
print(f"Rata-rata: {rata:.2f}")
print("A", "B", "C", sep="-")
print("Satu\\nDua")
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["Rata-rata: 27.33\nA-B-C\nSatu\nDua", "Rata-rata: 27.333333333333332\nA-B-C\nSatu\nDua", "Rata-rata: 27.33\nA B C\nSatu\\nDua", "Rata-rata: 27.33\nA-B-C\nSatu Dua"],
        explanation: "`:.2f` memotong ke dua angka desimal, `sep=\"-\"` mengganti spasi dengan tanda hubung, dan `\\n` memindahkan Dua ke baris baru.",
      },
      notes: {
        2: "82 / 3 = 27.333..., ditampilkan dengan 2 angka desimal.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rapor kecil",
      intro,
      starterCode: py(`
n1 = int(input())
n2 = int(input())
n3 = int(input())
`) + "\n",
      steps: [
        {
          title: "Jumlah",
          instructions: "Simpan `total = n1 + n2 + n3`, lalu tampilkan: **Jumlah: 256**. Input langkah ini: 80, 85, 91.",
          stdin: "80\n85\n91\n",
          solution: py(`
n1 = int(input())
n2 = int(input())
n3 = int(input())
total = n1 + n2 + n3
print(f"Jumlah: {total}")
`),
        },
        {
          title: "Rata-rata rapi",
          instructions: "Simpan `rata = total / 3`, lalu tampilkan dengan dua angka desimal: **Rata-rata: 85.33**.",
          stdin: "80\n85\n91\n",
          codeChecks: [{ pattern: "\\{\\s*rata\\s*:\\s*\\.2f\\s*\\}", message: "Pakai {rata:.2f} di f-string." }],
          hints: ["print(f\"Rata-rata: {rata:.2f}\")"],
          solution: py(`
n1 = int(input())
n2 = int(input())
n3 = int(input())
total = n1 + n2 + n3
print(f"Jumlah: {total}")
rata = total / 3
print(f"Rata-rata: {rata:.2f}")
`),
        },
        {
          title: "Daftar nilai",
          instructions: "Tampilkan ketiga nilainya dipisah garis tegak memakai `sep`: **80 | 85 | 91**.",
          stdin: "80\n85\n91\n",
          codeChecks: [{ pattern: "sep\\s*=\\s*[\"'] \\| [\"']", message: "Pakai sep=\" | \"." }],
          hints: ["print(n1, n2, n3, sep=\" | \")"],
          solution: py(`
n1 = int(input())
n2 = int(input())
n3 = int(input())
total = n1 + n2 + n3
print(f"Jumlah: {total}")
rata = total / 3
print(f"Rata-rata: {rata:.2f}")
print(n1, n2, n3, sep=" | ")
`),
        },
        {
          title: "Judul",
          instructions: "Tepat setelah ketiga baris `input()`, tampilkan judul dua baris dengan **satu** `print()` dan `\\n`: **RAPOR** lalu **=====**.",
          stdin: "80\n85\n91\n",
          codeChecks: [{ pattern: "RAPOR\\\\n=====", message: "Pakai satu print: print(\"RAPOR\\n=====\")." }],
          solution: py(`
n1 = int(input())
n2 = int(input())
n3 = int(input())
print("RAPOR\\n=====")
total = n1 + n2 + n3
print(f"Jumlah: {total}")
rata = total / 3
print(f"Rata-rata: {rata:.2f}")
print(n1, n2, n3, sep=" | ")
`),
        },
        {
          title: "Siswa lain",
          instructions: "Coba dengan nilai siswa lain: 70, 76, 81. Tambahkan juga baris terakhir yang menampilkan rata-ratanya dengan **satu** angka desimal: **Dibulatkan: 75.7**.",
          stdin: "70\n76\n81\n",
          codeChecks: [{ pattern: "\\{\\s*rata\\s*:\\s*\\.1f\\s*\\}", message: "Pakai {rata:.1f}." }],
          solution: py(`
n1 = int(input())
n2 = int(input())
n3 = int(input())
print("RAPOR\\n=====")
total = n1 + n2 + n3
print(f"Jumlah: {total}")
rata = total / 3
print(f"Rata-rata: {rata:.2f}")
print(n1, n2, n3, sep=" | ")
print(f"Dibulatkan: {rata:.1f}")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa huruf `f` setelah angka",
      code: py(`
rata = 85.333
print(f"Rata-rata: {rata:.2}")
`),
      explain: "Tanpa huruf `f` di akhir, `.2` artinya *dua angka penting*, bukan dua angka di belakang titik, sehingga muncul tulisan aneh `8.5e+01`. Tulis lengkap: `:.2f`.",
      fix: py(`
rata = 85.333
print(f"Rata-rata: {rata:.2f}")
`),
    },
    {
      kind: "mistake",
      title: "Garis miring yang salah arah",
      code: py(`
print("Baris satu/nBaris dua")
`),
      explain: "Baris baru ditulis dengan garis miring **terbalik**: `\\n`. Dengan `/n`, Python menampilkannya apa adanya.",
      fix: py(`
print("Baris satu\\nBaris dua")
`),
    },
    {
      kind: "mistake",
      title: "Lupa koma di antara nilai",
      code: py(`
print("05" "12" "2026", sep="/")
`),
      explain: "Tanpa koma, Python menempelkan ketiga teks menjadi satu nilai, `05122026`, jadi tidak ada yang perlu dipisah. `sep` hanya bekerja di antara nilai yang dipisah koma.",
      fix: py(`
print("05", "12", "2026", sep="/")
`),
    },
    md("## Coba sendiri", "", TRY_NOTE),
    {
      kind: "try",
      title: "Jam digital",
      task: "Tampilkan jam dan menitnya dengan `sep=\":\"`, lalu tampilkan berapa jam itu dalam bentuk desimal dengan dua angka di belakang titik, seperti target.",
      starterCode: py(`
jam = 9
menit = 45
`) + "\n",
      solution: py(`
jam = 9
menit = 45
print(jam, menit, sep=":")
print(f"Dalam jam: {jam + menit / 60:.2f}")
`),
    },
    {
      kind: "try",
      title: "Kartu nama",
      task: "Tampilkan kartu nama tiga baris memakai **satu** `print()` dan `\\n`, seperti target.",
      starterCode: py(`
nama = "Sari Dewi"
kelas = "7A"
`) + "\n",
      solution: py(`
nama = "Sari Dewi"
kelas = "7A"
print(f"KARTU PELAJAR\\nNama: {nama}\\nKelas: {kelas}")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `{x:.2f}` di f-string menampilkan `x` dengan dua angka di belakang titik (dibulatkan).",
      "- `sep=` mengganti pemisah di antara nilai di `print()`. `end=` mengganti akhirannya.",
      "- `\\n` di dalam teks artinya baris baru.",
      "",
      "Selamat, Bab 4 selesai! Sekarang programmu bisa bertanya, menghitung, dan menampilkan hasil dengan rapi. Berikutnya: **percabangan**, supaya program bisa mengambil keputusan."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
print(f"{3.14159:.2f}")
`),
      options: ["3.14", "3.15", "3.1", "3.14159"],
      hints: ["`.2f` artinya dua angka di belakang titik.", "3.14159 dibulatkan ke dua desimal."],
      explanation: "Dua angka di belakang titik: 3.14.",
    },
    {
      kind: "output",
      code: py(`
print("a", "b", "c", sep="")
`),
      options: ["abc", "a b c", "a,b,c", "a\nb\nc"],
      hints: ["`sep` adalah pemisah di antara nilai.", "Di sini pemisahnya teks kosong."],
      explanation: "Pemisahnya kosong, jadi ketiganya menempel: abc.",
    },
    {
      kind: "output",
      code: py(`
print("Hai\\nKamu")
`),
      options: ["Hai\nKamu", "Hai Kamu", "Hai\\nKamu", "HaiKamu"],
      hints: ["`\\n` artinya pindah baris."],
      explanation: "`\\n` memindahkan Kamu ke baris berikutnya.",
    },
    {
      kind: "output",
      code: py(`
print(f"{7:.1f}")
`),
      options: ["7.0", "7", "7.1", "0.7"],
      hints: ["`.1f` selalu menampilkan satu angka di belakang titik."],
      explanation: "Angka bulat 7 pun ditampilkan dengan satu desimal: 7.0.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi pemisahnya supaya output-nya `10:30`.",
      code: 'print("10", "30", sep=[___])',
      answers: [['":"', "':'"]],
      hints: ["Pemisahnya ditulis sebagai teks, dengan tanda kutip."],
      explanation: "`sep=\":\"` menaruh titik dua di antara kedua nilai.",
    },
    {
      kind: "choice",
      prompt: "Apa arti `{x:.2f}` di dalam f-string?",
      options: ["Tampilkan `x` dengan 2 angka di belakang titik", "Kalikan `x` dengan 2", "Tampilkan 2 angka pertama dari `x`", "Ubah `x` menjadi bilangan bulat"],
      answer: 0,
      hints: ["`f` di sini artinya angka desimal (float)."],
      explanation: "`.2f`: dua angka di belakang titik desimal.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
x = 10 / 3
print(f"{x:.3f}")
`),
      options: ["3.333", "3.33", "3.3333333333333335", "3.334"],
      explanation: "Tiga angka di belakang titik: 3.333.",
    },
    {
      kind: "typed",
      code: py(`
print("2026", "12", "05", sep="-")
`),
      explanation: "Ketiga nilai dipisah tanda hubung.",
    },
    {
      kind: "output",
      code: py(`
print("A", end="-")
print("B", "C", sep="+")
`),
      options: ["A-B+C", "A-\nB+C", "A B C", "A-B C"],
      explanation: "`end=\"-\"` membuat B menyambung setelah A-, lalu B dan C dipisah +.",
    },
    {
      kind: "output",
      code: py(`
print("1\\n2\\n3")
`),
      options: ["1\n2\n3", "1 2 3", "1\\n2\\n3", "123"],
      explanation: "Setiap `\\n` memulai baris baru.",
    },
    {
      kind: "output",
      code: py(`
n = float(input())
print(f"{n / 4:.2f}")
`),
      stdin: "10\n",
      options: ["2.50", "2.5", "2.25", "2"],
      explanation: "10 / 4 = 2.5, ditampilkan dengan dua desimal: 2.50.",
    },
    {
      kind: "output",
      code: py(`
print(f"{85.333:.2}")
`),
      options: ["8.5e+01", "85.33", "85.3", "85"],
      explanation: "Tanpa huruf `f`, `.2` berarti dua angka penting, dan Python menulisnya dalam bentuk ilmiah. Untuk dua desimal, tulis `:.2f`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Rata-rata: 82.67`. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = 248
rata = nilai / 3
print(f"Rata-rata: {rata:2f}")
`),
      wrongLine: 3,
      fixed: 'print(f"Rata-rata: {rata:.2f}")',
      explanation: "Titiknya terlupa: yang benar `:.2f`. Tanpa titik, Python menampilkan enam angka desimal.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan tepat `3.50`.",
      options: ['`print(f"{3.5:.2f}")`', "`print(round(3.5, 2))`", '`print(f"{7 / 2:.2f}")`', '`print("3.50")`'],
      answer: [0, 2, 3],
      explanation: "`round(3.5, 2)` menampilkan 3.5, karena `round()` tidak menambahkan nol di belakang.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya satu `print()` ini menampilkan dua baris: `Baris 1` lalu `Baris 2`.",
      code: 'print("Baris 1[___]Baris 2")',
      answers: [["\\n"]],
      explanation: "`\\n` di dalam teks artinya pindah baris.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan tanggal:\n\n```text\n05/12/2026\n```\n\nPerbaiki baris print-nya.",
      starter: py(`
print("05" "12" "2026", sep="/")
`) + "\n",
      solution: py(`
print("05", "12", "2026", sep="/")
`),
      explanation: "Pisahkan ketiga nilai dengan koma, supaya `sep` bisa menaruh garis miring di antaranya.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca berat dalam kg (bisa desimal), lalu menampilkan dua baris. Untuk 2.5:\n\n```text\nBerat: 2.50 kg\nDalam gram: 2500\n```\n\n(Pakai `:.2f` dan `:.0f`.)",
      solution: py(`
berat = float(input())
print(f"Berat: {berat:.2f} kg")
print(f"Dalam gram: {berat * 1000:.0f}")
`),
      tests: [{ input: "2.5\n" }, { input: "0.75\n" }, { input: "3\n", hidden: true }],
      explanation: "`:.2f` untuk dua desimal, `:.0f` untuk tanpa desimal.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca tanggal, bulan, lalu tahun (tiga baris), lalu menampilkannya dipisah tanda hubung dengan `sep`. Untuk 5, 12, 2026:\n\n```text\n5-12-2026\n```",
      solution: py(`
tanggal = input()
bulan = input()
tahun = input()
print(tanggal, bulan, tahun, sep="-")
`),
      tests: [{ input: "5\n12\n2026\n" }, { input: "17\n8\n1945\n" }, { input: "1\n1\n2027\n", hidden: true }],
      explanation: "`sep=\"-\"` menaruh tanda hubung di antara ketiga nilai.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB4: PyChapter = {
  chapterTitle: "Bab 4: Input dan Output",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR],
};
