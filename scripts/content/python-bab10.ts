/**
 * Basic Python, Bab 10: Fungsi (Dec 2026 revamp). Five step-by-step lessons,
 * each with its Pemanasan and Uji pemahaman: def and calling, parameters,
 * return, functions that work on lists and dictionaries, and local variables
 * plus building a program out of small functions. Comes after Bab 9, so
 * lists, dictionaries and their loop patterns are known. Code questions here
 * often ask for a function and test it with `call` tests. Built by
 * scripts/setup-python-chapter.ts 10.
 *
 * input() conventions as in python-bab4.ts: lesson examples may ask with
 * input("…: "), guided steps and quiz programs use bare input(), and try
 * scratchpads have no input at all.
 */
import { GUIDED_TAIL, INPUT_NOTE, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

const intro = GUIDED_TAIL + "\n\n" + INPUT_NOTE;

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Membuat dan Memanggil Fungsi",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Bayangkan programmu harus menampilkan garis pembatas di lima tempat. Kamu bisa menyalin `print(\"=\" * 20)` lima kali. Tapi kalau garisnya mau diganti jadi bintang, kamu harus mengubah kelimanya. **Fungsi** membungkus beberapa baris kode dan memberinya nama. Setelah itu, cukup panggil namanya, dan kalau mau mengubah sesuatu, ubah di satu tempat saja.",
      "",
      "Sebenarnya kamu sudah sering memakai fungsi: `print()`, `input()`, `len()`, `int()`. Sekarang kamu akan membuat fungsimu sendiri.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membuat fungsi dengan `def`",
      "- memanggil fungsi dengan namanya dan tanda kurung `()`",
      "- urutan jalannya program yang memakai fungsi",
      "- fungsi yang memanggil fungsi lain"
    ),
    md(
      "## Membuat fungsi: `def`",
      "",
      "Fungsi dibuat dengan `def`, nama fungsinya, tanda kurung `()`, lalu titik dua `:`. Baris-baris isinya ditulis **menjorok ke dalam**, sama seperti isi `if` dan `for`.",
      "",
      "Fungsi yang sudah dibuat belum berjalan. Isinya baru berjalan saat fungsinya **dipanggil**: `garis()`."
    ),
    { kind: "example", code: py(`
def garis():
    print("=" * 20)

garis()
print("MENU HARI INI")
garis()
print("Nasi goreng")
print("Mi ayam")
garis()
`) },
    md(
      "## Dibuat saja tidak cukup",
      "",
      "Program di bawah membuat fungsi, tapi tidak pernah memanggilnya. Hasilnya: tidak ada yang ditampilkan."
    ),
    { kind: "example", code: py(`
def sapa():
    print("Halo!")
    print("Selamat datang")
`) },
    md(
      "## Buat dulu, baru panggil",
      "",
      "Python membaca program dari atas ke bawah. Fungsi harus sudah dibuat **sebelum** dipanggil. Kalau dipanggil lebih dulu, Python belum mengenal namanya."
    ),
    { kind: "crash", code: py(`
sapa()

def sapa():
    print("Halo!")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
def sapa():
    print("Halo")
    print("Apa kabar?")

print("Mulai")
sapa()
sapa()
print("Selesai")
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "Mulai\nHalo\nApa kabar?\nHalo\nApa kabar?\nSelesai",
          "Halo\nApa kabar?\nMulai\nHalo\nApa kabar?\nHalo\nApa kabar?\nSelesai",
          "Mulai\nHalo\nApa kabar?\nSelesai",
          "Mulai\nSelesai",
        ],
        explanation: "Baris `def` hanya membuat fungsi. Program mulai dari `print(\"Mulai\")`, lalu setiap `sapa()` menjalankan dua baris isi fungsinya.",
      },
      notes: {
        1: "Membuat fungsi sapa. Isinya belum dijalankan.",
        6: "Memanggil sapa: lompat ke isi fungsinya.",
        7: "Dipanggil lagi: isinya dijalankan sekali lagi.",
      },
    },
    md(
      "## Fungsi memanggil fungsi",
      "",
      "Isi sebuah fungsi boleh memanggil fungsi lain. Setelah fungsi yang dipanggil selesai, program kembali ke tempat ia dipanggil."
    ),
    { kind: "example", code: py(`
def garis():
    print("-" * 15)

def kotak_judul():
    garis()
    print("  RAPOR KELAS")
    garis()

kotak_judul()
print("Ani 85")
`) },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kartu ulang tahun",
      intro,
      starterCode: py(`
nama = input()
`) + "\n",
      steps: [
        {
          title: "Fungsi garis",
          instructions: "Di **atas** `nama = input()`, buat fungsi `garis()` yang menampilkan 20 tanda `=`. Lalu panggil sekali di paling bawah. Output: **====================**. Input langkah ini: Ani.",
          stdin: "Ani\n",
          codeChecks: [{ pattern: "def\\s+garis\\s*\\(\\s*\\)\\s*:", message: "Buat fungsinya dengan def garis():" }],
          hints: ["def garis():\n    print(\"=\" * 20)", "Panggil dengan garis() di baris paling bawah."],
          solution: py(`
def garis():
    print("=" * 20)

nama = input()
garis()
`),
        },
        {
          title: "Judul",
          instructions: "Buat fungsi `judul()` yang menampilkan **SELAMAT ULANG TAHUN**. Di bawah, panggil `garis()`, `judul()`, lalu `garis()` lagi.",
          stdin: "Ani\n",
          codeChecks: [{ pattern: "def\\s+judul\\s*\\(\\s*\\)\\s*:", message: "Buat fungsinya dengan def judul():" }],
          hints: ["def judul():\n    print(\"SELAMAT ULANG TAHUN\")"],
          solution: py(`
def garis():
    print("=" * 20)

def judul():
    print("SELAMAT ULANG TAHUN")

nama = input()
garis()
judul()
garis()
`),
        },
        {
          title: "Untuk siapa",
          instructions: "Di paling bawah, tampilkan **Untuk: Ani** memakai variabel `nama`.",
          stdin: "Ani\n",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Untuk:[\"']\\s*,\\s*nama\\s*\\)", message: "Tampilkan dengan print(\"Untuk:\", nama)." }],
          solution: py(`
def garis():
    print("=" * 20)

def judul():
    print("SELAMAT ULANG TAHUN")

nama = input()
garis()
judul()
garis()
print("Untuk:", nama)
`),
        },
        {
          title: "Penutup",
          instructions: "Buat fungsi `penutup()` yang menampilkan **Semoga panjang umur!** lalu **memanggil `garis()`** di dalamnya. Panggil `penutup()` di paling bawah.",
          stdin: "Ani\n",
          codeChecks: [
            { pattern: "def\\s+penutup\\s*\\(\\s*\\)\\s*:", message: "Buat fungsinya dengan def penutup():" },
            { pattern: "def\\s+penutup\\s*\\(\\s*\\)\\s*:\\s*\\n(\\s+.*\\n)*?\\s+garis\\(\\)", message: "Panggil garis() di dalam fungsi penutup." },
          ],
          hints: ["def penutup():\n    print(\"Semoga panjang umur!\")\n    garis()", "Fungsi garis harus dibuat di atas, tapi boleh dipanggil dari dalam penutup."],
          solution: py(`
def garis():
    print("=" * 20)

def judul():
    print("SELAMAT ULANG TAHUN")

def penutup():
    print("Semoga panjang umur!")
    garis()

nama = input()
garis()
judul()
garis()
print("Untuk:", nama)
penutup()
`),
        },
        {
          title: "Ganti hiasan",
          instructions: "Sekarang semua garis harus berupa 20 tanda bintang `*`. Ubah **satu baris saja**: isi fungsi `garis()`. Ketiga garis langsung ikut berubah.",
          stdin: "Ani\n",
          codeChecks: [{ pattern: "print\\(\\s*[\"']\\*[\"']\\s*\\*\\s*20\\s*\\)", message: "Ubah isi garis() menjadi print(\"*\" * 20)." }],
          solution: py(`
def garis():
    print("*" * 20)

def judul():
    print("SELAMAT ULANG TAHUN")

def penutup():
    print("Semoga panjang umur!")
    garis()

nama = input()
garis()
judul()
garis()
print("Untuk:", nama)
penutup()
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa tanda kurung saat memanggil",
      code: py(`
def garis():
    print("-" * 10)

garis
print("Selesai")
`),
      explain: "`garis` tanpa `()` hanya menyebut nama fungsinya, **tidak** menjalankannya. Python tidak memberi error, tapi garisnya tidak muncul.",
      fix: py(`
def garis():
    print("-" * 10)

garis()
print("Selesai")
`),
    },
    {
      kind: "mistake",
      title: "Isi fungsi tidak menjorok",
      code: py(`
def sapa():
print("Halo")

sapa()
`),
      explain: "Isi fungsi harus menjorok ke dalam, sama seperti isi `if` dan `for`. Tanpa itu Python tidak tahu baris mana yang menjadi isi fungsi.",
      fix: py(`
def sapa():
    print("Halo")

sapa()
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Lagu",
      task: "Buat fungsi `reff()` yang menampilkan dua baris reff seperti target. Panggil fungsinya setelah bait 1 dan setelah bait 2.",
      starterCode: py(`
print("Bait 1")
print("Bait 2")
`) + "\n",
      solution: py(`
def reff():
    print("La la la")
    print("Na na na")

print("Bait 1")
reff()
print("Bait 2")
reff()
`),
    },
    {
      kind: "try",
      title: "Tiga kali",
      task: "Buat fungsi `salam()` yang menampilkan **Selamat pagi!**, lalu panggil fungsinya 3 kali memakai loop `for`.",
      starterCode: "\n",
      solution: py(`
def salam():
    print("Selamat pagi!")

for i in range(3):
    salam()
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `def nama():` membuat fungsi. Isinya ditulis menjorok ke dalam.",
      "- Membuat fungsi belum menjalankannya. Isinya berjalan saat dipanggil: `nama()`.",
      "- Satu fungsi bisa dipanggil berkali-kali, juga dari dalam fungsi lain atau dari dalam loop.",
      "- Fungsi harus dibuat **sebelum** dipanggil. Kalau tidak: `NameError`.",
      "- Lupa `()` → fungsinya tidak berjalan, tanpa error.",
      "",
      "Berikutnya: memberi bahan ke fungsi, supaya satu fungsi bisa bekerja dengan data yang berbeda-beda."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
def halo():
    print("Halo")

halo()
halo()
`),
      options: ["Halo\nHalo", "Halo", "", ERROR],
      hints: ["Berapa kali halo() dipanggil?"],
      explanation: "Fungsinya dipanggil 2 kali, jadi Halo muncul 2 kali.",
    },
    {
      kind: "output",
      code: py(`
def halo():
    print("Halo")
    print("Dunia")
`),
      options: ["", "Halo\nDunia", "Halo", ERROR],
      hints: ["Apakah fungsinya pernah dipanggil?"],
      explanation: "Fungsinya hanya dibuat, tidak pernah dipanggil, jadi tidak ada output.",
    },
    {
      kind: "error",
      code: py(`
salam()

def salam():
    print("Pagi")
`),
      options: ["NameError", "SyntaxError", "TypeError", "KeyError"],
      hints: ["Saat baris 1 berjalan, apakah salam sudah dibuat?"],
      explanation: "Fungsi dipanggil sebelum dibuat, jadi Python belum mengenal namanya: `NameError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program menampilkan `Hai`.",
      code: "[___] sapa():\n    print(\"Hai\")\n\nsapa()",
      answers: [["def"]],
      hints: ["Kata apa yang dipakai untuk membuat fungsi?"],
      explanation: "Fungsi dibuat dengan `def`.",
    },
    {
      kind: "output",
      code: py(`
def a():
    print("A")

print("1")
a()
print("2")
`),
      options: ["1\nA\n2", "A\n1\n2", "1\n2\nA", "1\n2"],
      hints: ["Baris def tidak menampilkan apa pun. Mulailah dari print(\"1\")."],
      explanation: "Program mulai dari print(\"1\"), lalu a() menampilkan A, lalu 2.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya fungsi `garis` benar-benar dijalankan dan output-nya `-----`.",
      code: "def garis():\n    print(\"-\" * 5)\n\ngaris[___]",
      answers: [["()"]],
      hints: ["Memanggil fungsi butuh tanda kurung."],
      explanation: "`garis()` menjalankan fungsinya. `garis` tanpa kurung tidak menjalankan apa-apa.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
def bintang():
    print("***")

for i in range(3):
    bintang()
`),
      options: ["***\n***\n***", "***", "*********", ""],
      explanation: "Loop berputar 3 kali dan setiap putaran memanggil bintang().",
    },
    {
      kind: "output",
      code: py(`
def x():
    print("x")

def y():
    print("y")
    x()

y()
x()
`),
      options: ["y\nx\nx", "x\ny\nx", "y\nx", "x\ny\nx\nx"],
      explanation: "y() menampilkan y lalu memanggil x() (x). Setelah itu x() dipanggil lagi (x).",
    },
    {
      kind: "typed",
      code: py(`
def tanda():
    print("!", end="")

print("Awas", end="")
tanda()
tanda()
print()
`),
      explanation: "Semua `print` di sini memakai end=\"\", jadi semuanya satu baris: Awas!!",
    },
    {
      kind: "output",
      code: py(`
def garis():
    print("--")

garis
print("ok")
`),
      options: ["ok", "--\nok", "garis\nok", ERROR],
      explanation: "`garis` tanpa `()` tidak menjalankan fungsinya, jadi hanya ok yang muncul.",
    },
    {
      kind: "errorLine",
      code: py(`
def a():
    print("A")

a()
b()

def b():
    print("B")
`),
      options: [1, 4, 5, 7],
      explanation: "Di baris 5, fungsi b belum dibuat (baru dibuat di baris 7), jadi `NameError` di baris 5.",
    },
    {
      kind: "error",
      code: py(`
def sapa():
    print("Halo")

Sapa()
`),
      options: ["NameError", "SyntaxError", "KeyError", "ValueError"],
      explanation: "Huruf besar-kecil berpengaruh: fungsi bernama `sapa`, bukan `Sapa`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan Mulai, lalu garis 10 tanda =, lalu Selesai. Satu baris salah. Baris yang mana?",
      code: py(`
def garis():
    print("=" * 10)

print("Mulai")
garis
print("Selesai")
`),
      wrongLine: 5,
      fixed: "garis()",
      explanation: "Memanggil fungsi butuh tanda kurung: `garis()`.",
    },
    {
      kind: "choice",
      prompt: "Apa yang terjadi saat Python menjalankan baris `def sapa():` beserta isinya?",
      options: [
        "Python membuat fungsi bernama sapa, tapi isinya belum dijalankan",
        "Python langsung menjalankan isi fungsinya sekali",
        "Python menjalankan isi fungsinya terus-menerus",
        "Python menampilkan nama fungsinya",
      ],
      answer: 0,
      explanation: "Isi fungsi baru berjalan saat fungsinya dipanggil dengan `sapa()`.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua alasan yang benar untuk memakai fungsi.",
      options: [
        "Kode yang sama tidak perlu ditulis berulang kali",
        "Kalau mau mengubah sesuatu, cukup ubah di satu tempat",
        "Program dengan fungsi pasti berjalan lebih cepat",
        "Bagian program bisa diberi nama yang jelas",
      ],
      answer: [0, 1, 3],
      explanation: "Fungsi membuat program lebih rapi dan mudah diubah, tapi tidak otomatis lebih cepat.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\nHai\nHai\nDah\n```",
      lines: ["def hai():", '    print("Hai")', "hai()", "hai()", 'print("Dah")'],
      distractors: ['    print("Dah")'],
      explanation: "Buat fungsinya dulu, panggil dua kali, lalu tampilkan Dah.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `garis()` yang menampilkan 15 tanda `-` dalam satu baris. Cukup tulis fungsinya: programmu diuji dengan memanggil `garis()`.",
      starter: py(`
def garis():
    pass
`) + "\n",
      solution: py(`
def garis():
    print("-" * 15)
`),
      tests: [{ call: "garis()" }, { call: "garis()\ngaris()" }],
      explanation: "`\"-\" * 15` membuat 15 tanda -. `pass` di kode awal artinya \"belum ada isinya\"; gantilah dengan isi fungsimu.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan:\n\n```text\n**********\nTOKO ANI\n**********\n```\n\nPerbaiki programnya.",
      starter: py(`
def garis():
print("*" * 10)

garis()
print("TOKO ANI")
garis
`) + "\n",
      solution: py(`
def garis():
    print("*" * 10)

garis()
print("TOKO ANI")
garis()
`),
      explanation: "Ada dua kesalahan: isi fungsi harus menjorok ke dalam, dan pemanggilan kedua butuh tanda kurung.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Parameter: Memberi Bahan ke Fungsi",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Fungsi `sapa()` di pelajaran sebelumnya selalu menampilkan hal yang sama. Bagaimana kalau kamu ingin menyapa Ani, lalu Budi, lalu Citra? Kamu tidak perlu membuat tiga fungsi. Beri fungsinya **parameter**, yaitu bahan yang dikirim setiap kali fungsinya dipanggil.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membuat fungsi dengan parameter",
      "- mengirim nilai (argumen) saat memanggil",
      "- fungsi dengan beberapa parameter, dan kenapa urutannya penting"
    ),
    md(
      "## Satu parameter",
      "",
      "Nama parameter ditulis di dalam kurung saat membuat fungsi. Di dalam fungsi, parameter dipakai seperti variabel biasa. Nilai yang dikirim saat memanggil (`\"Ani\"`) disebut **argumen**, dan nilai itu yang masuk ke parameter `nama`."
    ),
    { kind: "example", code: py(`
def sapa(nama):
    print("Halo,", nama)

sapa("Ani")
sapa("Budi")
teman = "Citra"
sapa(teman)
`) },
    md(
      "## Beberapa parameter",
      "",
      "Parameter dipisah koma. Argumen masuk **sesuai urutan**: argumen pertama ke parameter pertama, argumen kedua ke parameter kedua."
    ),
    { kind: "example", code: py(`
def kenalan(nama, umur):
    print("Aku", nama, "umurku", umur, "tahun")

kenalan("Ani", 12)
kenalan("Budi", 13)
kenalan(13, "Budi")
`) },
    md(
      "Baris terakhir tidak error, tapi hasilnya aneh: `13` masuk ke `nama` dan `\"Budi\"` masuk ke `umur`. Python tidak tahu maksudmu, ia hanya mengikuti urutan.",
      "",
      "Argumen boleh berupa hasil hitungan atau hasil `input()`:"
    ),
    { kind: "example", code: py(`
def luas(p, l):
    print("Luasnya", p * l)

luas(3, 4)
luas(2 + 3, 10)
sisi = int(input("Sisi persegi: "))
luas(sisi, sisi)
`), stdin: "6\n" },
    md(
      "## Jumlah argumen harus pas",
      "",
      "Kalau fungsinya punya dua parameter, kirimkan dua argumen. Kurang satu saja, program berhenti dengan `TypeError`."
    ),
    { kind: "crash", code: py(`
def luas(p, l):
    print(p * l)

luas(3, 4)
luas(5)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
def info(barang, harga):
    print(barang, "harganya", harga)

info("Pensil", 2000)
harga_buku = 5000
info("Buku", harga_buku * 2)
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "Pensil harganya 2000\nBuku harganya 10000",
          "Pensil harganya 2000\nBuku harganya 5000",
          "barang harganya harga\nbarang harganya harga",
          "Pensil harganya 2000\nBuku harganya 50005000",
        ],
        explanation: "Panggilan kedua mengirim `harga_buku * 2`, yaitu 10000. Nilai itulah yang masuk ke parameter harga.",
      },
      notes: {
        4: "Kirim \"Pensil\" ke barang dan 2000 ke harga.",
        6: "Argumen dihitung dulu (10000), baru dikirim.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Struk belanja",
      intro,
      starterCode: py(`
def baris(barang, harga):
    print(barang)

baris("Pensil", 2000)
`) + "\n",
      steps: [
        {
          title: "Harga di samping barang",
          instructions: "Fungsi `baris` sudah punya dua parameter, tapi baru menampilkan barangnya. Ubah isinya supaya menampilkan **Pensil 2000**.",
          codeChecks: [{ pattern: "print\\(\\s*barang\\s*,\\s*harga\\s*\\)", message: "Tampilkan keduanya: print(barang, harga)." }],
          hints: ["print(barang, harga)"],
          solution: py(`
def baris(barang, harga):
    print(barang, harga)

baris("Pensil", 2000)
`),
        },
        {
          title: "Barang kedua",
          instructions: "Panggil `baris` sekali lagi untuk buku seharga 5000. Output baris keduanya: **Buku 5000**.",
          codeChecks: [{ pattern: "baris\\(\\s*[\"']Buku[\"']\\s*,\\s*5000\\s*\\)", message: "Panggil baris(\"Buku\", 5000)." }],
          solution: py(`
def baris(barang, harga):
    print(barang, harga)

baris("Pensil", 2000)
baris("Buku", 5000)
`),
        },
        {
          title: "Jumlah barang",
          instructions: "Tambahkan parameter ketiga `jumlah`. Fungsinya sekarang menampilkan barang, jumlah, dan total harganya, seperti **Pensil x 3 = 6000**. Beli 3 pensil dan 2 buku.",
          codeChecks: [{ pattern: "def\\s+baris\\s*\\(\\s*barang\\s*,\\s*harga\\s*,\\s*jumlah\\s*\\)", message: "Tambahkan parameternya: def baris(barang, harga, jumlah):" }],
          hints: ["print(barang, \"x\", jumlah, \"=\", harga * jumlah)", "Panggilannya juga butuh argumen ketiga: baris(\"Pensil\", 2000, 3)."],
          solution: py(`
def baris(barang, harga, jumlah):
    print(barang, "x", jumlah, "=", harga * jumlah)

baris("Pensil", 2000, 3)
baris("Buku", 5000, 2)
`),
        },
        {
          title: "Dari input",
          instructions: "Baca nama barang, harga, dan jumlahnya dari `input()` (satu per baris), lalu kirim ke `baris`. Panggilan ini ditambahkan **di bawah** dua panggilan yang sudah ada. Input langkah ini: Tas, 50000, 1.",
          stdin: "Tas\n50000\n1\n",
          codeChecks: [{ pattern: "baris\\(\\s*\\w+\\s*,\\s*\\w+\\s*,\\s*\\w+\\s*\\)", message: "Kirim ketiga variabelnya ke baris(...)." }],
          hints: ["b = input()\nh = int(input())\nj = int(input())", "baris(b, h, j)"],
          solution: py(`
def baris(barang, harga, jumlah):
    print(barang, "x", jumlah, "=", harga * jumlah)

baris("Pensil", 2000, 3)
baris("Buku", 5000, 2)
b = input()
h = int(input())
j = int(input())
baris(b, h, j)
`),
        },
        {
          title: "Garis penutup",
          instructions: "Buat fungsi `garis(n)` yang menampilkan `n` tanda `-`. Panggil `garis(20)` di paling bawah.",
          stdin: "Tas\n50000\n1\n",
          codeChecks: [{ pattern: "def\\s+garis\\s*\\(\\s*n\\s*\\)\\s*:", message: "Buat fungsinya dengan def garis(n):" }],
          hints: ["def garis(n):\n    print(\"-\" * n)"],
          solution: py(`
def baris(barang, harga, jumlah):
    print(barang, "x", jumlah, "=", harga * jumlah)

def garis(n):
    print("-" * n)

baris("Pensil", 2000, 3)
baris("Buku", 5000, 2)
b = input()
h = int(input())
j = int(input())
baris(b, h, j)
garis(20)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Argumen tertukar",
      code: py(`
def bagi(total, orang):
    print("Tiap orang dapat", total // orang)

bagi(4, 20)
`),
      explain: "Maksudnya 20 kue dibagi 4 orang, tapi argumennya terbalik: `total` mendapat 4 dan `orang` mendapat 20. Urutan argumen harus sama dengan urutan parameter.",
      fix: py(`
def bagi(total, orang):
    print("Tiap orang dapat", total // orang)

bagi(20, 4)
`),
    },
    {
      kind: "mistake",
      title: "Parameter diberi tanda kutip",
      code: py(`
def sapa(nama):
    print("Halo", "nama")

sapa("Ani")
`),
      explain: "`\"nama\"` dengan tanda kutip adalah teks \"nama\", bukan parameternya. Tulis tanpa tanda kutip supaya isinya yang dipakai.",
      fix: py(`
def sapa(nama):
    print("Halo", nama)

sapa("Ani")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Persegi panjang",
      task: "Buat fungsi `info(p, l)` yang menampilkan keliling dan luas persegi panjang seperti target. Panggil untuk 5 × 3 dan 10 × 2.",
      starterCode: "\n",
      solution: py(`
def info(p, l):
    print("Keliling:", 2 * (p + l))
    print("Luas:", p * l)

info(5, 3)
info(10, 2)
`),
    },
    {
      kind: "try",
      title: "Tabel perkalian",
      task: "Buat fungsi `tabel(n)` yang menampilkan perkalian `n` dengan 1 sampai 5, seperti target. Panggil `tabel(3)`.",
      starterCode: "\n",
      solution: py(`
def tabel(n):
    for i in range(1, 6):
        print(n, "x", i, "=", n * i)

tabel(3)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Parameter ditulis di dalam kurung saat membuat fungsi: `def sapa(nama):`.",
      "- Nilai yang dikirim saat memanggil disebut argumen: `sapa(\"Ani\")`. Argumen boleh berupa variabel, hitungan, atau hasil `input()`.",
      "- Beberapa parameter dipisah koma. Argumen masuk **sesuai urutan**.",
      "- Jumlah argumen harus sama dengan jumlah parameter. Kalau kurang: `TypeError`.",
      "",
      "Berikutnya: fungsi yang **mengembalikan hasil**, supaya hasilnya bisa dipakai lagi."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
def sapa(nama):
    print("Hai", nama)

sapa("Eka")
`),
      options: ["Hai Eka", "Hai nama", "Eka", ERROR],
      hints: ["Nilai apa yang masuk ke parameter nama?"],
      explanation: "\"Eka\" masuk ke parameter nama.",
    },
    {
      kind: "output",
      code: py(`
def kali(a, b):
    print(a * b)

kali(3, 5)
kali(2, 2)
`),
      options: ["15\n4", "15", "8\n4", "35\n22"],
      hints: ["Panggilan pertama: a = 3, b = 5."],
      explanation: "3 × 5 = 15, lalu 2 × 2 = 4.",
    },
    {
      kind: "output",
      code: py(`
def kurang(a, b):
    print(a - b)

kurang(2, 10)
`),
      options: ["-8", "8", "2 - 10", ERROR],
      hints: ["Argumen pertama masuk ke a, kedua ke b."],
      explanation: "a = 2 dan b = 10, jadi 2 - 10 = -8.",
    },
    {
      kind: "error",
      code: py(`
def luas(p, l):
    print(p * l)

luas(4)
`),
      options: ["TypeError", "NameError", "ValueError", "SyntaxError"],
      hints: ["Berapa parameter yang diminta, dan berapa argumen yang dikirim?"],
      explanation: "Fungsinya butuh 2 argumen tapi hanya diberi 1: `TypeError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Halo Budi`.",
      code: "def sapa([___]):\n    print(\"Halo\", nama)\n\nsapa(\"Budi\")",
      answers: [["nama"]],
      hints: ["Di dalam fungsi, nama parameter apa yang dipakai?"],
      explanation: "Isi fungsinya memakai `nama`, jadi parameternya harus bernama `nama`.",
    },
    {
      kind: "output",
      code: py(`
def ulang(teks, n):
    print(teks * n)

ulang("ha", 3)
`),
      options: ["hahaha", "ha3", "ha ha ha", ERROR],
      hints: ["Teks dikali angka artinya teksnya diulang."],
      explanation: "\"ha\" * 3 = \"hahaha\".",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
def info(nama, kelas):
    print(nama, "-", kelas)

info("7B", "Ani")
`),
      options: ["7B - Ani", "Ani - 7B", "nama - kelas", ERROR],
      explanation: "Argumen masuk sesuai urutan: nama = \"7B\" dan kelas = \"Ani\".",
    },
    {
      kind: "output",
      code: py(`
def tambah(a, b):
    print(a + b)

x = 4
tambah(x, x * 2)
tambah("4", "2")
`),
      options: ["12\n42", "12\n6", "8\n42", ERROR],
      explanation: "4 + 8 = 12. Lalu \"4\" + \"2\" menggabungkan teks: 42.",
    },
    {
      kind: "typed",
      code: py(`
def kotak(simbol, n):
    print(simbol * n)

kotak(input(), 4)
`),
      stdin: "#\n",
      explanation: "simbol = \"#\" dan n = 4, jadi ####.",
    },
    {
      kind: "output",
      code: py(`
def hitung_mundur(n):
    for i in range(n, 0, -1):
        print(i)

hitung_mundur(3)
`),
      options: ["3\n2\n1", "3\n2\n1\n0", "1\n2\n3", "3"],
      explanation: "range(3, 0, -1) memberi 3, 2, 1.",
    },
    {
      kind: "error",
      code: py(`
def sapa(nama):
    print("Halo", nama)

sapa("Ani", "Budi")
`),
      options: ["TypeError", "NameError", "ValueError", "IndexError"],
      explanation: "Fungsinya hanya punya 1 parameter, tapi diberi 2 argumen: `TypeError`.",
    },
    {
      kind: "errorLine",
      code: py(`
def info(a, b):
    print(a, b)

info(1, 2)
info(3)
info(4, 5)
`),
      options: [2, 4, 5, 6],
      explanation: "Baris 5 hanya mengirim 1 argumen untuk 2 parameter, jadi berhenti di sana.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Nilai Ani: 85`. Satu baris salah. Baris yang mana?",
      code: py(`
def lapor(nama, nilai):
    print("Nilai", nama + ":", nilai)

lapor(85, "Ani")
`),
      wrongLine: 4,
      fixed: 'lapor("Ani", 85)',
      explanation: "Argumennya tertukar. Urutannya harus sama dengan parameternya: nama dulu, baru nilai.",
    },
    {
      kind: "output",
      code: py(`
def baris(n):
    for i in range(n):
        print(n, end=" ")
    print()

baris(1)
baris(3)
`),
      options: ["1\n3 3 3", "1\n1 2 3", "1 3 3 3", "3 3 3"],
      explanation: "baris(1) menampilkan 1 sekali. baris(3) menampilkan 3 sebanyak 3 kali dalam satu baris.",
    },
    {
      kind: "choice",
      prompt: "Pada `def luas(p, l):` lalu `luas(6, 2)`, apa yang dimaksud dengan argumen?",
      options: ["6 dan 2", "p dan l", "luas", "Hasil 6 × 2"],
      answer: 0,
      explanation: "Argumen adalah nilai yang dikirim saat memanggil. p dan l adalah parameternya.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\nAni: 90\nBudi: 75\n```",
      lines: ["def lapor(nama, nilai):", '    print(nama + ":", nilai)', 'lapor("Ani", 90)', 'lapor("Budi", 75)'],
      distractors: ['lapor(90, "Ani")', '    print(nama, nilai)'],
      explanation: "Buat fungsinya, lalu panggil dengan nama dulu, baru nilai.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `persegi(n)` yang menampilkan persegi bintang berukuran n × n. Contoh `persegi(3)`:\n\n```text\n***\n***\n***\n```",
      starter: py(`
def persegi(n):
    pass
`) + "\n",
      solution: py(`
def persegi(n):
    for i in range(n):
        print("*" * n)
`),
      tests: [{ call: "persegi(3)" }, { call: "persegi(1)" }, { call: "persegi(5)", hidden: true }],
      explanation: "Ulangi n kali, dan setiap kali tampilkan n bintang.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `kenalan(nama, kota)` yang menampilkan kalimat seperti contoh. `kenalan(\"Sari\", \"Medan\")`:\n\n```text\nNamaku Sari dari Medan\n```",
      starter: py(`
def kenalan(nama, kota):
    pass
`) + "\n",
      solution: py(`
def kenalan(nama, kota):
    print("Namaku", nama, "dari", kota)
`),
      tests: [{ call: 'kenalan("Sari", "Medan")' }, { call: 'kenalan("Budi", "Bogor")' }, { call: 'kenalan("Eka", "Palu")', hidden: true }],
      explanation: "Pakai kedua parameternya di dalam `print`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. return: Fungsi yang Memberi Hasil",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "`len(\"halo\")` tidak menampilkan apa-apa. Ia **memberikan** angka 4, dan kamu bebas memakainya: disimpan, dijumlahkan, atau dibandingkan. Fungsi yang kamu buat sejauh ini hanya bisa menampilkan dengan `print`, sehingga hasilnya tidak bisa dipakai lagi. Dengan `return`, fungsimu bisa memberikan hasil seperti `len()`.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `return` untuk memberikan hasil",
      "- bedanya `return` dan `print`",
      "- `None`: hasil fungsi yang tidak punya `return`",
      "- `return` menghentikan fungsi"
    ),
    md(
      "## Memberikan hasil dengan `return`",
      "",
      "`return nilai` mengirim `nilai` kembali ke tempat fungsinya dipanggil. Panggilan `luas(3, 4)` lalu bisa dipakai seperti angka biasa."
    ),
    { kind: "example", code: py(`
def luas(p, l):
    return p * l

a = luas(3, 4)
print(a)
print(luas(5, 2) + 1)
total = luas(3, 4) + luas(5, 2)
print("Total:", total)
`) },
    md(
      "## `print` atau `return`?",
      "",
      "- `print` **menampilkan** ke layar. Setelah itu hasilnya hilang.",
      "- `return` **memberikan** hasil ke yang memanggil. Tidak ada yang tampil, kecuali kamu sendiri yang menampilkannya.",
      "",
      "Fungsi tanpa `return` tetap memberikan sesuatu, yaitu `None` (artinya: tidak ada nilai)."
    ),
    { kind: "example", code: py(`
def dobel_print(n):
    print(n * 2)

def dobel_return(n):
    return n * 2

x = dobel_print(5)
y = dobel_return(5)
print("x =", x)
print("y =", y)
`) },
    { kind: "crash", lead: "Karena itu, hasil fungsi tanpa `return` tidak bisa dihitung:", code: py(`
def tambah(a, b):
    hasil = a + b

total = tambah(2, 3)
print(total * 2)
`) },
    md(
      "## `return` menghentikan fungsi",
      "",
      "Begitu `return` dijalankan, fungsinya langsung selesai. Baris di bawahnya tidak dijalankan lagi. Ini berguna untuk memilih hasil dengan `if`:"
    ),
    { kind: "example", code: py(`
def status(nilai):
    if nilai >= 75:
        return "Lulus"
    return "Remedial"

print(status(80))
print(status(60))
hasil = status(75)
print("Nilai 75:", hasil)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
def kuadrat(x):
    return x * x

a = kuadrat(3)
b = kuadrat(a - 5)
print(a, b)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["9 16", "9 4", "6 2", "9 -16"],
        explanation: "kuadrat(3) = 9. Lalu a - 5 = 4, dan kuadrat(4) = 16.",
      },
      notes: {
        4: "Fungsinya dijalankan, dan hasil return-nya disimpan di a.",
        5: "a - 5 dihitung dulu (4), lalu dikirim ke kuadrat.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kalkulator nilai",
      intro,
      starterCode: py(`
a = int(input())
b = int(input())
c = int(input())
`) + "\n",
      steps: [
        {
          title: "Jumlah",
          instructions: "Di **atas** baris `input()`, buat fungsi `jumlah(x, y, z)` yang **mengembalikan** jumlah ketiganya. Di paling bawah, tampilkan `jumlah(a, b, c)`: **240**. Input langkah ini: 80, 90, 70.",
          stdin: "80\n90\n70\n",
          codeChecks: [{ pattern: "def\\s+jumlah\\s*\\([^)]*\\)\\s*:\\s*\\n\\s+return\\s", message: "Isi fungsinya: return x + y + z" }],
          hints: ["def jumlah(x, y, z):\n    return x + y + z", "print(jumlah(a, b, c))"],
          solution: py(`
def jumlah(x, y, z):
    return x + y + z

a = int(input())
b = int(input())
c = int(input())
print(jumlah(a, b, c))
`),
        },
        {
          title: "Rata-rata",
          instructions: "Buat fungsi `rata(x, y, z)` yang mengembalikan rata-ratanya **dengan memanggil `jumlah`**. Di paling bawah, tampilkan **Rata-rata: 80.0**.",
          stdin: "80\n90\n70\n",
          codeChecks: [{ pattern: "return\\s+jumlah\\(", message: "Pakai fungsi jumlah: return jumlah(x, y, z) / 3" }],
          hints: ["def rata(x, y, z):\n    return jumlah(x, y, z) / 3", "print(\"Rata-rata:\", rata(a, b, c))"],
          solution: py(`
def jumlah(x, y, z):
    return x + y + z

def rata(x, y, z):
    return jumlah(x, y, z) / 3

a = int(input())
b = int(input())
c = int(input())
print(jumlah(a, b, c))
print("Rata-rata:", rata(a, b, c))
`),
        },
        {
          title: "Predikat",
          instructions: "Buat fungsi `predikat(n)` yang mengembalikan \"A\" kalau n ≥ 85, \"B\" kalau n ≥ 70, dan \"C\" untuk lainnya. Simpan rata-ratanya di `r`, lalu tampilkan **Predikat: B**.",
          stdin: "80\n90\n70\n",
          codeChecks: [{ pattern: "def\\s+predikat\\s*\\(", message: "Buat fungsinya dengan def predikat(n):" }],
          hints: ["def predikat(n):\n    if n >= 85:\n        return \"A\"\n    if n >= 70:\n        return \"B\"\n    return \"C\"", "r = rata(a, b, c)\nprint(\"Predikat:\", predikat(r))"],
          solution: py(`
def jumlah(x, y, z):
    return x + y + z

def rata(x, y, z):
    return jumlah(x, y, z) / 3

def predikat(n):
    if n >= 85:
        return "A"
    if n >= 70:
        return "B"
    return "C"

a = int(input())
b = int(input())
c = int(input())
print(jumlah(a, b, c))
print("Rata-rata:", rata(a, b, c))
r = rata(a, b, c)
print("Predikat:", predikat(r))
`),
        },
        {
          title: "Lulus?",
          instructions: "Buat fungsi `lulus(n)` yang mengembalikan `True` kalau n ≥ 75, dan `False` kalau tidak. Tampilkan **Lulus: True**.",
          stdin: "80\n90\n70\n",
          codeChecks: [{ pattern: "def\\s+lulus\\s*\\(", message: "Buat fungsinya dengan def lulus(n):" }],
          hints: ["Hasil perbandingan sudah berupa True/False: return n >= 75"],
          solution: py(`
def jumlah(x, y, z):
    return x + y + z

def rata(x, y, z):
    return jumlah(x, y, z) / 3

def predikat(n):
    if n >= 85:
        return "A"
    if n >= 70:
        return "B"
    return "C"

def lulus(n):
    return n >= 75

a = int(input())
b = int(input())
c = int(input())
print(jumlah(a, b, c))
print("Rata-rata:", rata(a, b, c))
r = rata(a, b, c)
print("Predikat:", predikat(r))
print("Lulus:", lulus(r))
`),
        },
        {
          title: "Dibulatkan",
          instructions: "Dengan input 85, 90, 78, rata-ratanya 84.33333333333333. Ubah **hanya fungsi `rata`** supaya hasilnya dibulatkan satu angka di belakang koma: **Rata-rata: 84.3**.",
          stdin: "85\n90\n78\n",
          codeChecks: [{ pattern: "return\\s+round\\(", message: "Bulatkan di dalam rata: return round(jumlah(x, y, z) / 3, 1)" }],
          hints: ["round(angka, 1) membulatkan ke satu angka di belakang koma.", "return round(jumlah(x, y, z) / 3, 1)"],
          solution: py(`
def jumlah(x, y, z):
    return x + y + z

def rata(x, y, z):
    return round(jumlah(x, y, z) / 3, 1)

def predikat(n):
    if n >= 85:
        return "A"
    if n >= 70:
        return "B"
    return "C"

def lulus(n):
    return n >= 75

a = int(input())
b = int(input())
c = int(input())
print(jumlah(a, b, c))
print("Rata-rata:", rata(a, b, c))
r = rata(a, b, c)
print("Predikat:", predikat(r))
print("Lulus:", lulus(r))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Hasil return dibuang",
      code: py(`
def dobel(n):
    return n * 2

dobel(5)
print("Selesai")
`),
      explain: "`return` memberikan hasilnya, tapi tidak menampilkannya. Di sini hasilnya tidak disimpan dan tidak ditampilkan, jadi hilang begitu saja.",
      fix: py(`
def dobel(n):
    return n * 2

print(dobel(5))
print("Selesai")
`),
    },
    {
      kind: "mistake",
      title: "Lupa return untuk kemungkinan lain",
      code: py(`
def status(nilai):
    if nilai >= 75:
        return "Lulus"

print(status(80))
print(status(60))
`),
      explain: "Untuk nilai 60, `if`-nya tidak terpenuhi dan fungsinya selesai tanpa bertemu `return`, jadi hasilnya `None`. Pastikan setiap kemungkinan punya `return`.",
      fix: py(`
def status(nilai):
    if nilai >= 75:
        return "Lulus"
    return "Remedial"

print(status(80))
print(status(60))
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Konversi suhu",
      task: "Buat fungsi `ke_fahrenheit(c)` yang **mengembalikan** suhu dalam Fahrenheit (c × 9 / 5 + 32). Tampilkan hasilnya untuk 0, 100, dan 37.",
      starterCode: "\n",
      solution: py(`
def ke_fahrenheit(c):
    return c * 9 / 5 + 32

print(ke_fahrenheit(0))
print(ke_fahrenheit(100))
print(ke_fahrenheit(37))
`),
    },
    {
      kind: "try",
      title: "Yang lebih besar",
      task: "Buat fungsi `lebih_besar(a, b)` yang mengembalikan bilangan yang lebih besar, **tanpa** memakai `max()`. Lalu tampilkan `lebih_besar(lebih_besar(3, 9), 5)`.",
      starterCode: "\n",
      solution: py(`
def lebih_besar(a, b):
    if a > b:
        return a
    return b

print(lebih_besar(lebih_besar(3, 9), 5))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `return nilai` memberikan hasil ke tempat fungsinya dipanggil. Hasilnya bisa disimpan, dihitung, atau ditampilkan.",
      "- `print` hanya menampilkan. Fungsi tanpa `return` memberikan `None`.",
      "- `return` langsung menghentikan fungsi. Bersama `if`, ia bisa memilih hasil yang berbeda.",
      "- Pastikan setiap kemungkinan di dalam fungsi berakhir dengan `return`.",
      "",
      "Berikutnya: fungsi yang mengolah list dan dictionary."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
def tambah(a, b):
    return a + b

print(tambah(2, 3))
`),
      options: ["5", "2 + 3", "None", ""],
      hints: ["Hasil return-nya ditampilkan oleh print."],
      explanation: "tambah(2, 3) memberikan 5, lalu print menampilkannya.",
    },
    {
      kind: "output",
      code: py(`
def tambah(a, b):
    return a + b

tambah(2, 3)
`),
      options: ["", "5", "None", ERROR],
      hints: ["Apakah ada print yang menampilkan hasilnya?"],
      explanation: "return hanya memberikan hasil, tidak menampilkannya. Tidak ada print, jadi tidak ada output.",
    },
    {
      kind: "output",
      code: py(`
def sapa():
    print("Hai")

x = sapa()
print(x)
`),
      options: ["Hai\nNone", "Hai\nHai", "None", "Hai"],
      hints: ["sapa() menampilkan Hai, tapi apa yang ia berikan? Ia tidak punya return."],
      explanation: "Saat dipanggil, sapa() menampilkan Hai. Karena tidak punya return, x berisi None.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `12`.",
      code: "def kali(a, b):\n    [___] a * b\n\nprint(kali(3, 4))",
      answers: [["return"]],
      hints: ["Kata apa yang memberikan hasil fungsi?"],
      explanation: "`return a * b` memberikan 12 kepada print.",
    },
    {
      kind: "output",
      code: py(`
def cek(n):
    return n + 1
    print("halo")

print(cek(5))
`),
      options: ["6", "halo\n6", "6\nhalo", "5"],
      hints: ["Apa yang terjadi pada fungsi setelah return dijalankan?"],
      explanation: "return langsung menghentikan fungsi, jadi print(\"halo\") tidak pernah dijalankan.",
    },
    {
      kind: "error",
      code: py(`
def dobel(n):
    print(n * 2)

hasil = dobel(4) + 1
`),
      options: ["TypeError", "NameError", "ValueError", "SyntaxError"],
      hints: ["dobel tidak punya return, jadi hasilnya None. Bisakah None ditambah 1?"],
      explanation: "dobel(4) menampilkan 8 dan memberikan None. None + 1 menghasilkan `TypeError`.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
def luas(p, l):
    return p * l

total = luas(2, 3) + luas(4, 5)
print(total)
`),
      options: ["26", "14", "6 20", "None"],
      explanation: "6 + 20 = 26.",
    },
    {
      kind: "output",
      code: py(`
def tanda(n):
    if n > 0:
        return "positif"
    if n < 0:
        return "negatif"
    return "nol"

print(tanda(-3), tanda(0))
`),
      options: ["negatif nol", "negatif None", "positif nol", "nol nol"],
      explanation: "-3 < 0 memberi negatif. 0 tidak memenuhi kedua if, jadi sampai ke return \"nol\".",
    },
    {
      kind: "typed",
      code: py(`
def kuadrat(x):
    return x * x

print(kuadrat(kuadrat(int(input()))))
`),
      stdin: "3\n",
      explanation: "kuadrat(3) = 9, lalu kuadrat(9) = 81.",
    },
    {
      kind: "output",
      code: py(`
def info(n):
    print("dihitung")
    return n * 10

x = info(2)
print(x + info(1))
`),
      options: ["dihitung\ndihitung\n30", "dihitung\n30", "30", "dihitung\n20\ndihitung\n10"],
      explanation: "Setiap pemanggilan info menampilkan dihitung. x = 20, lalu info(1) memberikan 10, jadi 30.",
    },
    {
      kind: "vars",
      code: py(`
def potong(harga, persen):
    return harga - harga * persen // 100

a = potong(10000, 20)
b = potong(a, 50)
`),
      vars: ["a", "b"],
      explanation: "10000 - 2000 = 8000, lalu 8000 - 4000 = 4000.",
    },
    {
      kind: "output",
      code: py(`
def genap(n):
    if n % 2 == 0:
        return True

print(genap(4), genap(5))
`),
      options: ["True None", "True False", "True", ERROR],
      explanation: "Untuk 5, if-nya tidak terpenuhi dan fungsinya tidak bertemu return, jadi hasilnya None.",
    },
    {
      kind: "errorLine",
      code: py(`
def dobel(n):
    hasil = n * 2

a = dobel(3)
print(a)
print(a + 1)
`),
      options: [2, 4, 5, 6],
      explanation: "dobel tidak punya return, jadi a = None. print(a) masih bisa (menampilkan None), tapi None + 1 error di baris 6.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `11`. Satu baris salah. Baris yang mana?",
      code: py(`
def dobel(n):
    print(n * 2)

print(dobel(5) + 1)
`),
      wrongLine: 2,
      fixed: "    return n * 2",
      explanation: "Fungsinya harus memberikan hasil dengan `return`, bukan menampilkannya, supaya bisa ditambah 1.",
    },
    {
      kind: "choice",
      prompt: "Kamu butuh fungsi yang hasilnya akan dijumlahkan dengan angka lain. Fungsinya harus memakai…",
      options: ["return", "print", "input", "Tidak perlu apa-apa: hasil fungsi otomatis diberikan"],
      answer: 0,
      explanation: "Hanya `return` yang memberikan hasil yang bisa dipakai lagi. Tanpa return, hasilnya None.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `Lulus Remedial`.",
      lines: ["def status(n):", "    if n >= 75:", '        return "Lulus"', '    return "Remedial"', "print(status(90), status(50))"],
      distractors: ["print(status(50), status(90))"],
      explanation: "Kalau if terpenuhi, return \"Lulus\" langsung menghentikan fungsi. Kalau tidak, fungsinya lanjut ke return \"Remedial\".",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `luas_segitiga(alas, tinggi)` yang mengembalikan (return) luas segitiga (alas × tinggi / 2). Fungsinya diuji dengan `print(luas_segitiga(4, 6))`, yang harus menampilkan `12.0`.",
      starter: py(`
def luas_segitiga(alas, tinggi):
    return 0
`) + "\n",
      solution: py(`
def luas_segitiga(alas, tinggi):
    return alas * tinggi / 2
`),
      tests: [{ call: "print(luas_segitiga(4, 6))" }, { call: "print(luas_segitiga(5, 3))" }, { call: "print(luas_segitiga(10, 10) + 1)", hidden: true }],
      explanation: "Pakai `return`, bukan `print`, karena hasilnya dipakai oleh yang memanggil.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `predikat(nilai)` yang mengembalikan \"A\" untuk nilai ≥ 90, \"B\" untuk nilai ≥ 75, dan \"C\" untuk lainnya. Contoh: `print(predikat(80))` menampilkan `B`.",
      starter: py(`
def predikat(nilai):
    return ""
`) + "\n",
      solution: py(`
def predikat(nilai):
    if nilai >= 90:
        return "A"
    if nilai >= 75:
        return "B"
    return "C"
`),
      tests: [{ call: "print(predikat(80))" }, { call: "print(predikat(95))" }, { call: "print(predikat(40))" }, { call: "print(predikat(90), predikat(75), predikat(74))", hidden: true }],
      explanation: "Periksa dari batas tertinggi. return langsung menghentikan fungsi, jadi tidak perlu elif.",
    },
    {
      kind: "fix",
      prompt: "Fungsi `terbesar(a, b, c)` seharusnya mengembalikan bilangan terbesar. Contoh `print(terbesar(4, 9, 2))` menampilkan `9`, tapi kadang hasilnya `None`. Perbaiki fungsinya.",
      starter: py(`
def terbesar(a, b, c):
    if a >= b and a >= c:
        return a
    if b >= a and b >= c:
        return b
`) + "\n",
      solution: py(`
def terbesar(a, b, c):
    if a >= b and a >= c:
        return a
    if b >= a and b >= c:
        return b
    return c
`),
      tests: [{ call: "print(terbesar(4, 9, 2))" }, { call: "print(terbesar(1, 2, 7))" }, { call: "print(terbesar(8, 3, 3))", hidden: true }],
      explanation: "Kalau a dan b bukan yang terbesar, fungsinya selesai tanpa return. Tambahkan `return c` di akhir.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

/** Reads one line of numbers into the list `nilai`. */
const READ_LIST = py(`
nilai = []
for x in input().split():
    nilai.append(int(x))
`) + "\n";

const L4: LessonSource = {
  title: "4. Fungsi dengan List dan Dictionary",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Di Bab 8 dan 9 kamu menulis pola yang sama berkali-kali: menjumlahkan isi list, mencari yang terbesar, menyaring, menghitung. Kalau pola itu dibungkus dalam fungsi, kamu cukup menulisnya sekali, lalu memakainya untuk list mana pun.",
      "",
      "**Yang akan kamu pelajari:**",
      "- mengirim list dan dictionary ke fungsi",
      "- fungsi yang mengembalikan list baru",
      "- di mana `return` harus diletakkan kalau ada loop",
      "- list yang diubah di dalam fungsi ikut berubah di luar"
    ),
    md(
      "## List sebagai argumen",
      "",
      "Parameter bisa menerima list. Di dalam fungsi, list itu diproses seperti biasa, dan hasilnya dikembalikan dengan `return` **setelah loop selesai**."
    ),
    { kind: "example", code: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

nilai = [80, 70, 90]
print(total(nilai))
print(total([1, 2, 3]))
print(total(nilai) / len(nilai))
`) },
    md(
      "## Mengembalikan list",
      "",
      "Fungsi juga bisa membuat list baru dan mengembalikannya. Hasilnya bisa ditampilkan, dihitung panjangnya, atau diproses lagi."
    ),
    { kind: "example", code: py(`
def lulus(daftar, batas):
    hasil = []
    for x in daftar:
        if x >= batas:
            hasil.append(x)
    return hasil

nilai = [80, 60, 90, 70]
print(lulus(nilai, 75))
print(len(lulus(nilai, 65)))
`) },
    md(
      "## Dictionary sebagai argumen",
      "",
      "Dictionary juga bisa dikirim. Fungsi di bawah menerima daftar harga dan daftar belanja, lalu mengembalikan totalnya. Barang yang tidak ada di daftar harga dihitung 0 berkat `get()`."
    ),
    { kind: "example", code: py(`
def total_belanja(harga, belanja):
    total = 0
    for barang in belanja:
        total = total + harga.get(barang, 0)
    return total

harga = {"pensil": 2000, "buku": 5000}
print(total_belanja(harga, ["buku", "pensil", "buku"]))
print(total_belanja(harga, ["tas"]))
`) },
    md(
      "## Hati-hati: list bisa diubah dari dalam fungsi",
      "",
      "Kalau fungsi memakai `append()` atau mengganti isi list yang dikirim kepadanya, list aslinya **ikut berubah**. Fungsi dan pemanggilnya memegang list yang sama, bukan salinannya."
    ),
    { kind: "example", code: py(`
def tambah_bonus(daftar):
    daftar.append(100)

nilai = [80, 90]
tambah_bonus(nilai)
print(nilai)
`) },
    { kind: "crash", lead: "Fungsi yang memakai `for` pada parameternya butuh list. Kalau diberi satu angka, ia tidak bisa mengulang:", code: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

print(total(5))
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
def hitung_lulus(daftar):
    n = 0
    for x in daftar:
        if x >= 75:
            n = n + 1
    return n

print(hitung_lulus([80, 60, 90]))
`),
      predict: {
        question: "Apa output program ini?",
        options: ["2", "1", "3", "0"],
        explanation: "80 dan 90 memenuhi x >= 75, jadi n = 2. return dijalankan setelah loop selesai.",
      },
      notes: {
        6: "Loop sudah selesai: kembalikan hitungannya.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Statistik nilai",
      intro,
      starterCode: READ_LIST,
      steps: [
        {
          title: "Total",
          instructions: "Di **atas** kode yang ada, buat fungsi `total(daftar)` yang mengembalikan jumlah isi list. Di paling bawah, tampilkan **Total: 310**. Input langkah ini: 80 65 90 75.",
          stdin: "80 65 90 75\n",
          codeChecks: [
            { pattern: "def\\s+total\\s*\\(\\s*daftar\\s*\\)\\s*:", message: "Buat fungsinya dengan def total(daftar):" },
            { pattern: "^(?![\\s\\S]*sum\\()[\\s\\S]*$", message: "Jumlahkan sendiri dengan loop, tanpa sum()." },
          ],
          hints: ["def total(daftar):\n    hasil = 0\n    for x in daftar:\n        hasil = hasil + x\n    return hasil", "print(\"Total:\", total(nilai))"],
          solution: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

nilai = []
for x in input().split():
    nilai.append(int(x))
print("Total:", total(nilai))
`),
        },
        {
          title: "Rata-rata",
          instructions: "Buat fungsi `rata(daftar)` yang mengembalikan `total(daftar)` dibagi banyaknya isi. Tampilkan **Rata-rata: 77.5**.",
          stdin: "80 65 90 75\n",
          codeChecks: [{ pattern: "def\\s+rata\\s*\\([^)]*\\)\\s*:\\s*\\n\\s+return\\s+total\\(", message: "Pakai fungsi total: return total(daftar) / len(daftar)" }],
          hints: ["def rata(daftar):\n    return total(daftar) / len(daftar)"],
          solution: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

def rata(daftar):
    return total(daftar) / len(daftar)

nilai = []
for x in input().split():
    nilai.append(int(x))
print("Total:", total(nilai))
print("Rata-rata:", rata(nilai))
`),
        },
        {
          title: "Tertinggi",
          instructions: "Buat fungsi `tertinggi(daftar)` yang mengembalikan nilai terbesar, **tanpa** `max()`. Tampilkan **Tertinggi: 90**.",
          stdin: "80 65 90 75\n",
          codeChecks: [
            { pattern: "def\\s+tertinggi\\s*\\(", message: "Buat fungsinya dengan def tertinggi(daftar):" },
            { pattern: "^(?![\\s\\S]*max\\()[\\s\\S]*$", message: "Cari sendiri dengan loop, tanpa max()." },
          ],
          hints: ["Mulai dari t = daftar[0], lalu bandingkan dengan setiap isi.", "def tertinggi(daftar):\n    t = daftar[0]\n    for x in daftar:\n        if x > t:\n            t = x\n    return t"],
          solution: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

def rata(daftar):
    return total(daftar) / len(daftar)

def tertinggi(daftar):
    t = daftar[0]
    for x in daftar:
        if x > t:
            t = x
    return t

nilai = []
for x in input().split():
    nilai.append(int(x))
print("Total:", total(nilai))
print("Rata-rata:", rata(nilai))
print("Tertinggi:", tertinggi(nilai))
`),
        },
        {
          title: "Di atas rata-rata",
          instructions: "Buat fungsi `di_atas(daftar, batas)` yang mengembalikan **list** berisi nilai yang lebih besar dari `batas`. Tampilkan nilai yang di atas rata-rata: **Di atas rata-rata: [80, 90]**.",
          stdin: "80 65 90 75\n",
          codeChecks: [{ pattern: "def\\s+di_atas\\s*\\(\\s*daftar\\s*,\\s*batas\\s*\\)", message: "Buat fungsinya dengan def di_atas(daftar, batas):" }],
          hints: ["Mulai dari hasil = [], lalu append() setiap x yang > batas.", "print(\"Di atas rata-rata:\", di_atas(nilai, rata(nilai)))"],
          solution: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

def rata(daftar):
    return total(daftar) / len(daftar)

def tertinggi(daftar):
    t = daftar[0]
    for x in daftar:
        if x > t:
            t = x
    return t

def di_atas(daftar, batas):
    hasil = []
    for x in daftar:
        if x > batas:
            hasil.append(x)
    return hasil

nilai = []
for x in input().split():
    nilai.append(int(x))
print("Total:", total(nilai))
print("Rata-rata:", rata(nilai))
print("Tertinggi:", tertinggi(nilai))
print("Di atas rata-rata:", di_atas(nilai, rata(nilai)))
`),
        },
        {
          title: "Berapa orang?",
          instructions: "Pakai hasil `di_atas` sekali lagi untuk menampilkan **banyaknya** nilai di atas rata-rata: **Jumlahnya: 2**.",
          stdin: "80 65 90 75\n",
          codeChecks: [{ pattern: "len\\(\\s*di_atas\\(", message: "Hitung panjang list-nya: len(di_atas(nilai, rata(nilai)))" }],
          solution: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

def rata(daftar):
    return total(daftar) / len(daftar)

def tertinggi(daftar):
    t = daftar[0]
    for x in daftar:
        if x > t:
            t = x
    return t

def di_atas(daftar, batas):
    hasil = []
    for x in daftar:
        if x > batas:
            hasil.append(x)
    return hasil

nilai = []
for x in input().split():
    nilai.append(int(x))
print("Total:", total(nilai))
print("Rata-rata:", rata(nilai))
print("Tertinggi:", tertinggi(nilai))
print("Di atas rata-rata:", di_atas(nilai, rata(nilai)))
print("Jumlahnya:", len(di_atas(nilai, rata(nilai))))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "return di dalam loop",
      code: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
        return hasil

print(total([5, 10, 15]))
`),
      explain: "`return` ikut menjorok di dalam loop, jadi fungsinya berhenti di putaran pertama dan hanya mengembalikan 5. Geser `return` sejajar dengan `for`, supaya dijalankan setelah loop selesai.",
      fix: py(`
def total(daftar):
    hasil = 0
    for x in daftar:
        hasil = hasil + x
    return hasil

print(total([5, 10, 15]))
`),
    },
    {
      kind: "mistake",
      title: "Lupa mengembalikan list-nya",
      code: py(`
def genap(daftar):
    hasil = []
    for x in daftar:
        if x % 2 == 0:
            hasil.append(x)

print(genap([1, 2, 3, 4]))
`),
      explain: "List `hasil` sudah terisi, tapi tidak pernah dikembalikan, jadi yang diterima pemanggilnya `None`.",
      fix: py(`
def genap(daftar):
    hasil = []
    for x in daftar:
        if x % 2 == 0:
            hasil.append(x)
    return hasil

print(genap([1, 2, 3, 4]))
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Hitung vokal",
      task: "Buat fungsi `jumlah_vokal(teks)` yang mengembalikan banyaknya huruf vokal (a, i, u, e, o) di dalam teks. Tampilkan hasilnya untuk \"pemrograman\" dan \"python\".",
      starterCode: "\n",
      solution: py(`
def jumlah_vokal(teks):
    n = 0
    for h in teks:
        if h in "aiueo":
            n = n + 1
    return n

print(jumlah_vokal("pemrograman"))
print(jumlah_vokal("python"))
`),
    },
    {
      kind: "try",
      title: "Kata terpanjang",
      task: "Buat fungsi `terpanjang(daftar)` yang mengembalikan kata terpanjang dari sebuah list kata (kalau sama panjang, yang lebih dulu). Tampilkan hasilnya untuk list di kode awal.",
      starterCode: py(`
kata = ["apel", "semangka", "jeruk", "nanas"]
`) + "\n",
      solution: py(`
def terpanjang(daftar):
    hasil = daftar[0]
    for k in daftar:
        if len(k) > len(hasil):
            hasil = k
    return hasil

kata = ["apel", "semangka", "jeruk", "nanas"]
print(terpanjang(kata))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Parameter boleh menerima list atau dictionary.",
      "- Pola menjumlah, mencari, menyaring, dan menghitung dari Bab 8–9 bisa dibungkus dalam fungsi dan dipakai untuk data apa pun.",
      "- `return` diletakkan **setelah** loop (sejajar dengan `for`). Di dalam loop, ia menghentikan fungsi di putaran pertama.",
      "- Fungsi boleh membuat list baru lalu mengembalikannya. Jangan lupa `return`-nya.",
      "- `append()` di dalam fungsi mengubah list aslinya.",
      "",
      "Berikutnya: variabel di dalam dan di luar fungsi, dan cara menyusun program dari fungsi-fungsi kecil."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
def jumlah(daftar):
    t = 0
    for x in daftar:
        t = t + x
    return t

print(jumlah([2, 4, 6]))
`),
      options: ["12", "2", "6", "[2, 4, 6]"],
      hints: ["return dijalankan setelah loop selesai."],
      explanation: "2 + 4 + 6 = 12.",
    },
    {
      kind: "output",
      code: py(`
def dobel(daftar):
    hasil = []
    for x in daftar:
        hasil.append(x * 2)
    return hasil

print(dobel([1, 2, 3]))
`),
      options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "[1, 2, 3]", "12"],
      hints: ["Setiap isi dikali 2 lalu dimasukkan ke list baru."],
      explanation: "List barunya berisi 2, 4, 6.",
    },
    {
      kind: "output",
      code: py(`
def tambah(daftar):
    daftar.append(0)

a = [5]
tambah(a)
tambah(a)
print(a)
`),
      options: ["[5, 0, 0]", "[5]", "[5, 0]", "None"],
      hints: ["append() di dalam fungsi mengubah list aslinya."],
      explanation: "Fungsinya dua kali menambah 0 ke list yang sama.",
    },
    {
      kind: "output",
      code: py(`
def total(daftar):
    t = 0
    for x in daftar:
        t = t + x
        return t

print(total([3, 4, 5]))
`),
      options: ["3", "12", "5", "None"],
      hints: ["Perhatikan letak return: di dalam atau di luar loop?"],
      explanation: "return ada di dalam loop, jadi fungsinya berhenti di putaran pertama dengan t = 3.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `[1, 3]`.",
      code: "def ganjil(daftar):\n    hasil = []\n    for x in daftar:\n        if x % 2 == 1:\n            hasil.append(x)\n    [___]\n\nprint(ganjil([1, 2, 3]))",
      answers: [["return hasil"]],
      hints: ["Apa yang harus dikembalikan setelah loop?"],
      explanation: "`return hasil` mengembalikan list yang sudah terisi.",
    },
    {
      kind: "output",
      code: py(`
def harga_dari(daftar_harga, barang):
    return daftar_harga.get(barang, 0)

harga = {"teh": 5000, "kopi": 8000}
print(harga_dari(harga, "kopi"), harga_dari(harga, "susu"))
`),
      options: ["8000 0", "8000 None", "8000", ERROR],
      hints: ["get() dengan cadangan 0 tidak pernah error."],
      explanation: "kopi ada (8000), susu tidak ada jadi cadangannya 0.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
def hitung(daftar, cari):
    n = 0
    for x in daftar:
        if x == cari:
            n = n + 1
    return n

print(hitung([1, 2, 1, 1], 1), hitung([1, 2], 5))
`),
      options: ["3 0", "3 None", "1 0", "3"],
      explanation: "1 muncul 3 kali di list pertama, dan 5 tidak muncul sama sekali.",
    },
    {
      kind: "output",
      code: py(`
def kecil(daftar):
    hasil = daftar[0]
    for x in daftar:
        if x < hasil:
            hasil = x
    return hasil

print(kecil([7, 3, 9, 3]))
`),
      options: ["3", "7", "9", "[3, 3]"],
      explanation: "Fungsinya mencari isi terkecil, yaitu 3.",
    },
    {
      kind: "typed",
      code: py(`
def balik(daftar):
    hasil = []
    for x in daftar:
        hasil.insert(0, x)
    return hasil

print(balik(input().split()))
`),
      stdin: "a b c\n",
      explanation: "Setiap isi disisipkan di depan, jadi urutannya terbalik: ['c', 'b', 'a'].",
    },
    {
      kind: "output",
      code: py(`
def ada(daftar, x):
    for d in daftar:
        if d == x:
            return True
    return False

print(ada([4, 5], 5), ada([4, 5], 6))
`),
      options: ["True False", "False False", "True True", "True None"],
      explanation: "return True di dalam loop di sini disengaja: begitu ketemu, langsung selesai. Kalau loop selesai tanpa ketemu, hasilnya False.",
    },
    {
      kind: "vars",
      code: py(`
def saring(daftar, batas):
    hasil = []
    for x in daftar:
        if x >= batas:
            hasil.append(x)
    return hasil

a = saring([5, 8, 2, 9], 6)
n = len(saring(a, 9))
`),
      vars: ["a", "n"],
      explanation: "Yang ≥ 6: [8, 9]. Dari list itu, yang ≥ 9 hanya 9, jadi n = 1.",
    },
    {
      kind: "error",
      code: py(`
def total(daftar):
    t = 0
    for x in daftar:
        t = t + x
    return t

print(total(10))
`),
      options: ["TypeError", "ValueError", "IndexError", "NameError"],
      explanation: "Angka 10 bukan list, jadi tidak bisa diulang dengan `for`: `TypeError`.",
    },
    {
      kind: "mistake",
      prompt: "Fungsi ini seharusnya mengembalikan jumlah semua isi list, jadi output-nya `30`. Satu baris salah. Baris yang mana?",
      code: py(`
def total(daftar):
    t = 0
    for x in daftar:
        t = t + x
        return t

print(total([5, 10, 15]))
`),
      wrongLine: 5,
      fixed: "    return t",
      explanation: "return harus sejajar dengan for, supaya dijalankan setelah loop selesai.",
    },
    {
      kind: "output",
      code: py(`
def rekap(nilai):
    for nama, n in nilai.items():
        if n < 75:
            print(nama)

skor = {"Ani": 80, "Budi": 60, "Citra": 70}
rekap(skor)
`),
      options: ["Budi\nCitra", "Ani", "Budi", "Ani\nBudi\nCitra"],
      explanation: "Yang nilainya di bawah 75: Budi (60) dan Citra (70).",
    },
    {
      kind: "multi",
      prompt: "`a = [1, 2]`. Lalu `ubah(a)` dipanggil. Fungsi `ubah` mana saja yang membuat `a` berubah?",
      options: [
        "`def ubah(d):` dengan isi `d.append(3)`",
        "`def ubah(d):` dengan isi `d[0] = 9`",
        "`def ubah(d):` dengan isi `print(d)`",
        "`def ubah(d):` dengan isi `return len(d)`",
      ],
      answer: [0, 1],
      explanation: "append() dan mengganti isi lewat indeks mengubah list yang sama. print dan len hanya membaca.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `[10, 30]`.",
      lines: ["def besar(daftar):", "    hasil = []", "    for x in daftar:", "        if x > 5:", "            hasil.append(x)", "    return hasil", "print(besar([10, 2, 30]))"],
      distractors: ["        return hasil"],
      explanation: "Siapkan list kosong, saring di dalam loop, dan kembalikan setelah loop selesai.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `jumlah_genap(daftar)` yang mengembalikan jumlah semua bilangan genap di dalam list. Contoh: `print(jumlah_genap([1, 2, 3, 4]))` menampilkan `6`.",
      starter: py(`
def jumlah_genap(daftar):
    return 0
`) + "\n",
      solution: py(`
def jumlah_genap(daftar):
    t = 0
    for x in daftar:
        if x % 2 == 0:
            t = t + x
    return t
`),
      tests: [{ call: "print(jumlah_genap([1, 2, 3, 4]))" }, { call: "print(jumlah_genap([1, 3, 5]))" }, { call: "print(jumlah_genap([10, 20, 7, 8]))", hidden: true }],
      explanation: "Jumlahkan hanya yang `x % 2 == 0`, lalu kembalikan setelah loop.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `hitung_kata(teks)` yang mengembalikan sebuah dictionary berisi berapa kali setiap kata muncul. Contoh: `print(hitung_kata(\"teh kopi teh\"))` menampilkan `{'teh': 2, 'kopi': 1}`.",
      starter: py(`
def hitung_kata(teks):
    return {}
`) + "\n",
      solution: py(`
def hitung_kata(teks):
    hitung = {}
    for k in teks.split():
        hitung[k] = hitung.get(k, 0) + 1
    return hitung
`),
      tests: [{ call: 'print(hitung_kata("teh kopi teh"))' }, { call: 'print(hitung_kata("a a a"))' }, { call: 'print(hitung_kata("satu dua tiga dua")["dua"])', hidden: true }],
      explanation: "Pola menghitung dari Bab 9, dibungkus dalam fungsi yang mengembalikan dictionary-nya.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Variabel Lokal dan Menyusun Program dengan Fungsi",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Program yang besar lebih mudah dibuat kalau dipecah menjadi fungsi-fungsi kecil, masing-masing dengan satu tugas. Supaya fungsi-fungsi itu tidak saling mengganggu, setiap fungsi punya \"ruangan\" sendiri untuk variabelnya.",
      "",
      "**Yang akan kamu pelajari:**",
      "- variabel lokal: variabel di dalam fungsi hanya ada di dalam fungsi itu",
      "- parameter dan variabel luar yang namanya sama tetap berbeda",
      "- cara yang benar untuk mengubah variabel luar: lewat `return`",
      "- menyusun program dari beberapa fungsi kecil"
    ),
    md(
      "## Variabel lokal",
      "",
      "Variabel yang dibuat di dalam fungsi, termasuk parameternya, disebut **variabel lokal**. Variabel itu dibuat saat fungsinya dipanggil dan hilang saat fungsinya selesai. Di luar fungsi, namanya tidak dikenal."
    ),
    { kind: "crash", code: py(`
def sapa(nama):
    pesan = "Halo " + nama
    print(pesan)

sapa("Ani")
print(pesan)
`) },
    md(
      "## Nama sama, variabel berbeda",
      "",
      "Parameter `x` di dalam fungsi dan variabel `x` di luar adalah dua variabel yang berbeda. Mengubah yang di dalam tidak mengubah yang di luar. Kalau ingin hasilnya, ambil dari `return`."
    ),
    { kind: "example", code: py(`
def tambah_satu(x):
    x = x + 1
    return x

x = 5
y = tambah_satu(x)
print(x, y)
x = tambah_satu(x)
print(x)
`) },
    md(
      "## Membaca variabel luar",
      "",
      "Fungsi **boleh membaca** variabel yang dibuat di luar, misalnya nilai tetap seperti persen pajak atau daftar harga. Tapi untuk data yang berubah-ubah, kirimkan lewat parameter, supaya jelas apa yang dipakai fungsinya."
    ),
    { kind: "example", code: py(`
PAJAK = 10

def harga_akhir(harga):
    return harga + harga * PAJAK // 100

print(harga_akhir(20000))
print(harga_akhir(5000))
`) },
    md(
      "## Menyusun program dari fungsi kecil",
      "",
      "Program di bawah dipecah menjadi tiga fungsi: membaca data, menghitung, dan menampilkan. Bagian utamanya hanya tiga baris dan mudah dibaca."
    ),
    { kind: "example", code: py(`
def baca_angka():
    hasil = []
    for x in input("Angka: ").split():
        hasil.append(int(x))
    return hasil

def rata(daftar):
    return sum(daftar) / len(daftar)

def laporan(daftar):
    print("Banyaknya:", len(daftar))
    print("Rata-rata:", rata(daftar))

angka = baca_angka()
laporan(angka)
`), stdin: "4 8 6\n" },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
def kali2(n):
    hasil = n * 2
    return hasil

def tambah1(n):
    return n + 1

a = tambah1(kali2(5))
print(a)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["11", "12", "10", "6"],
        explanation: "Yang di dalam dijalankan dulu: kali2(5) = 10, lalu tambah1(10) = 11. Perhatikan variabel `hasil` dan `n` muncul saat fungsinya berjalan, lalu hilang.",
      },
      notes: {
        8: "kali2(5) dijalankan dulu, hasilnya dikirim ke tambah1.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Toko mini",
      intro,
      starterCode: py(`
harga = {"pensil": 2000, "buku": 5000, "tas": 50000}
`) + "\n",
      steps: [
        {
          title: "Subtotal",
          instructions: "Buat fungsi `subtotal(barang, jumlah)` yang mengembalikan harga barang itu dikali jumlahnya (pakai `harga.get(barang, 0)`). Tampilkan `subtotal(\"buku\", 3)`: **15000**.",
          stdin: "2\nbuku 3\npensil 2\n",
          codeChecks: [{ pattern: "def\\s+subtotal\\s*\\(\\s*barang\\s*,\\s*jumlah\\s*\\)", message: "Buat fungsinya dengan def subtotal(barang, jumlah):" }],
          hints: ["def subtotal(barang, jumlah):\n    return harga.get(barang, 0) * jumlah", "print(subtotal(\"buku\", 3))"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "tas": 50000}

def subtotal(barang, jumlah):
    return harga.get(barang, 0) * jumlah

print(subtotal("buku", 3))
`),
        },
        {
          title: "Baca pesanan",
          instructions: "Ganti `print` tadi. Baca banyaknya pesanan, lalu setiap pesanan berupa satu baris \"barang jumlah\". Untuk setiap pesanan, tampilkan barang dan subtotalnya: **buku 15000**, lalu **pensil 4000**. Input langkah ini: 2, buku 3, pensil 2.",
          stdin: "2\nbuku 3\npensil 2\n",
          codeChecks: [{ pattern: "subtotal\\(\\s*bagian\\[0\\]|subtotal\\(\\s*\\w+\\s*,", message: "Pakai fungsi subtotal untuk setiap pesanan." }],
          hints: ["n = int(input())\nfor i in range(n):\n    bagian = input().split()", "    print(bagian[0], subtotal(bagian[0], int(bagian[1])))"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "tas": 50000}

def subtotal(barang, jumlah):
    return harga.get(barang, 0) * jumlah

n = int(input())
for i in range(n):
    bagian = input().split()
    print(bagian[0], subtotal(bagian[0], int(bagian[1])))
`),
        },
        {
          title: "Total",
          instructions: "Jumlahkan semua subtotal di variabel `total` (mulai dari 0 sebelum loop), lalu tampilkan **Total: 19000** setelah loop.",
          stdin: "2\nbuku 3\npensil 2\n",
          codeChecks: [{ pattern: "total\\s*=\\s*total\\s*\\+", message: "Tambahkan ke total di dalam loop: total = total + s" }],
          hints: ["Simpan dulu: s = subtotal(bagian[0], int(bagian[1]))", "total = total + s"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "tas": 50000}

def subtotal(barang, jumlah):
    return harga.get(barang, 0) * jumlah

n = int(input())
total = 0
for i in range(n):
    bagian = input().split()
    s = subtotal(bagian[0], int(bagian[1]))
    print(bagian[0], s)
    total = total + s
print("Total:", total)
`),
        },
        {
          title: "Diskon",
          instructions: "Buat fungsi `diskon(total)` yang mengembalikan 10% dari total (pakai `// 10`) kalau total ≥ 15000, dan 0 kalau tidak. Tampilkan **Diskon: 1900** dan **Bayar: 17100**.",
          stdin: "2\nbuku 3\npensil 2\n",
          codeChecks: [{ pattern: "def\\s+diskon\\s*\\(", message: "Buat fungsinya dengan def diskon(total):" }],
          hints: ["def diskon(total):\n    if total >= 15000:\n        return total // 10\n    return 0", "print(\"Bayar:\", total - diskon(total))"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "tas": 50000}

def subtotal(barang, jumlah):
    return harga.get(barang, 0) * jumlah

def diskon(total):
    if total >= 15000:
        return total // 10
    return 0

n = int(input())
total = 0
for i in range(n):
    bagian = input().split()
    s = subtotal(bagian[0], int(bagian[1]))
    print(bagian[0], s)
    total = total + s
print("Total:", total)
print("Diskon:", diskon(total))
print("Bayar:", total - diskon(total))
`),
        },
        {
          title: "Barang yang tidak dijual",
          instructions: "Sekarang ada pesanan penggaris, yang tidak dijual. Di dalam loop, kalau barangnya tidak ada di `harga`, tampilkan **penggaris tidak dijual** dan jangan tambahkan ke total. Input langkah ini: 2, buku 3, penggaris 1.",
          stdin: "2\nbuku 3\npenggaris 1\n",
          codeChecks: [{ pattern: "\\bin\\s+harga\\b", message: "Periksa dulu dengan if bagian[0] in harga:" }],
          hints: ["if bagian[0] in harga:\n    (hitung seperti tadi)\nelse:\n    print(bagian[0], \"tidak dijual\")"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "tas": 50000}

def subtotal(barang, jumlah):
    return harga.get(barang, 0) * jumlah

def diskon(total):
    if total >= 15000:
        return total // 10
    return 0

n = int(input())
total = 0
for i in range(n):
    bagian = input().split()
    if bagian[0] in harga:
        s = subtotal(bagian[0], int(bagian[1]))
        print(bagian[0], s)
        total = total + s
    else:
        print(bagian[0], "tidak dijual")
print("Total:", total)
print("Diskon:", diskon(total))
print("Bayar:", total - diskon(total))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Memakai variabel lokal di luar fungsi",
      code: py(`
def hitung_total(daftar):
    total = 0
    for x in daftar:
        total = total + x
    return total

hitung_total([1, 2, 3])
print(total)
`),
      explain: "`total` hanya ada di dalam fungsi. Di luar, ambil hasilnya dari `return` dan simpan di variabel sendiri.",
      fix: py(`
def hitung_total(daftar):
    total = 0
    for x in daftar:
        total = total + x
    return total

total = hitung_total([1, 2, 3])
print(total)
`),
    },
    {
      kind: "mistake",
      title: "Mengubah variabel luar dari dalam fungsi",
      code: py(`
skor = 0

def tambah_skor(poin):
    skor = skor + poin

tambah_skor(10)
print(skor)
`),
      explain: "Karena ada `skor = ...` di dalam fungsi, Python menganggap `skor` variabel lokal, dan variabel lokal itu belum punya nilai saat dibaca. Kirim nilainya lewat parameter dan ambil hasilnya dengan `return`.",
      fix: py(`
skor = 0

def tambah_skor(skor, poin):
    return skor + poin

skor = tambah_skor(skor, 10)
print(skor)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Faktorial",
      task: "Buat fungsi `faktorial(n)` yang mengembalikan 1 × 2 × … × n. Lalu pakai loop untuk menampilkan faktorial 1 sampai 5 seperti target.",
      starterCode: "\n",
      solution: py(`
def faktorial(n):
    hasil = 1
    for i in range(1, n + 1):
        hasil = hasil * i
    return hasil

for n in range(1, 6):
    print(n, faktorial(n))
`),
    },
    {
      kind: "try",
      title: "Rapor singkat",
      task: "Pecah program ini menjadi fungsi: `predikat(n)` (\"A\" kalau ≥ 85, \"B\" kalau ≥ 70, \"C\" untuk lainnya) dan `cetak(nama, n)` yang menampilkan satu baris rapor. Panggil `cetak` untuk setiap siswa di dictionary.",
      starterCode: py(`
nilai = {"Ani": 90, "Budi": 72, "Citra": 65}
`) + "\n",
      solution: py(`
def predikat(n):
    if n >= 85:
        return "A"
    if n >= 70:
        return "B"
    return "C"

def cetak(nama, n):
    print(nama, n, predikat(n))

nilai = {"Ani": 90, "Budi": 72, "Citra": 65}
for nama, n in nilai.items():
    cetak(nama, n)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Variabel di dalam fungsi (termasuk parameternya) adalah variabel **lokal**: hanya ada selama fungsinya berjalan.",
      "- Parameter dan variabel luar yang namanya sama adalah dua variabel berbeda.",
      "- Fungsi boleh membaca variabel luar, tapi untuk mengubahnya: kirim lewat parameter, lalu simpan hasil `return`-nya: `skor = tambah_skor(skor, 10)`.",
      "- Program yang rapi = beberapa fungsi kecil yang masing-masing punya satu tugas, ditambah bagian utama yang pendek.",
      "",
      "## Ringkasan Bab 10",
      "",
      "| Yang mau dilakukan | Caranya |",
      "|---|---|",
      "| membuat fungsi | `def nama():` lalu isinya menjorok |",
      "| memanggil | `nama()` (dengan tanda kurung) |",
      "| memberi bahan | parameter: `def luas(p, l):`, argumen: `luas(3, 4)` |",
      "| memberikan hasil | `return nilai` |",
      "| memakai hasil | `x = luas(3, 4)`, `print(luas(3, 4) + 1)` |",
      "| tanpa `return` | hasilnya `None` |",
      "| list / dictionary | kirim sebagai argumen, kembalikan dengan `return` |",
      "| variabel lokal | hanya ada di dalam fungsinya |",
      "",
      "Berikutnya, Bab 11: **Proyek Akhir**, tempat semua yang sudah kamu pelajari dipakai bersama dalam satu program."
    ),
  ],
};

const L5_PAIR: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "output",
      code: py(`
def tambah(x):
    x = x + 10
    return x

x = 1
tambah(x)
print(x)
`),
      options: ["1", "11", "10", ERROR],
      hints: ["x di dalam fungsi dan x di luar adalah variabel yang berbeda. Apakah hasil return-nya disimpan?"],
      explanation: "Hasil return-nya tidak disimpan, dan x di luar tidak pernah diubah, jadi tetap 1.",
    },
    {
      kind: "error",
      code: py(`
def buat():
    angka = 7
    return angka

buat()
print(angka)
`),
      options: ["NameError", "TypeError", "ValueError", "KeyError"],
      hints: ["Di mana variabel angka dibuat?"],
      explanation: "angka adalah variabel lokal di dalam buat(). Di luar fungsi, namanya tidak dikenal: `NameError`.",
    },
    {
      kind: "output",
      code: py(`
def a(n):
    return n * 3

def b(n):
    return a(n) + 1

print(b(2))
`),
      options: ["7", "6", "9", "3"],
      hints: ["b(2) memanggil a(2) dulu."],
      explanation: "a(2) = 6, lalu 6 + 1 = 7.",
    },
    {
      kind: "output",
      code: py(`
BATAS = 75

def lulus(n):
    return n >= BATAS

print(lulus(80), lulus(70))
`),
      options: ["True False", "False True", "True True", ERROR],
      hints: ["Fungsi boleh membaca variabel yang dibuat di luar."],
      explanation: "BATAS dibaca dari luar: 80 ≥ 75 True, 70 ≥ 75 False.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `15`.",
      code: "def tambah(skor, poin):\n    return skor + poin\n\nskor = 5\n[___] = tambah(skor, 10)\nprint(skor)",
      answers: [["skor"]],
      hints: ["Hasil return harus disimpan ke variabel yang ditampilkan."],
      explanation: "`skor = tambah(skor, 10)` menyimpan 15 ke skor.",
    },
    {
      kind: "output",
      code: py(`
def ubah(n):
    n = 100
    print(n)

n = 1
ubah(n)
print(n)
`),
      options: ["100\n1", "100\n100", "1\n1", "1\n100"],
      hints: ["n di dalam fungsi diganti menjadi 100. Apakah n di luar ikut berubah?"],
      explanation: "n di dalam fungsi menjadi 100 dan ditampilkan. n di luar tetap 1.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
def dobel(x):
    x = x * 2
    return x

x = 3
y = dobel(x)
x = dobel(y)
print(x, y)
`),
      options: ["12 6", "6 6", "3 6", "12 12"],
      explanation: "y = dobel(3) = 6, lalu x = dobel(6) = 12.",
    },
    {
      kind: "output",
      code: py(`
def f(n):
    return n + 1

def g(n):
    return f(n) * f(n)

print(g(2))
`),
      options: ["9", "5", "6", "4"],
      explanation: "f(2) = 3, jadi g(2) = 3 × 3 = 9.",
    },
    {
      kind: "typed",
      code: py(`
def sapa(nama):
    salam = "Halo, " + nama + "!"
    return salam

pesan = sapa(input())
print(pesan)
`),
      stdin: "Dewi\n",
      explanation: "salam lokal dikembalikan dan disimpan di pesan: Halo, Dewi!",
    },
    {
      kind: "error",
      code: py(`
hitung = 0

def tambah():
    hitung = hitung + 1

tambah()
`),
      options: ["UnboundLocalError", "NameError", "TypeError", "SyntaxError"],
      explanation: "Karena ada `hitung = ...` di dalam fungsi, hitung dianggap lokal, dan ia dibaca sebelum punya nilai: `UnboundLocalError`.",
    },
    {
      kind: "errorLine",
      code: py(`
def luas(p, l):
    hasil = p * l
    return hasil

a = luas(2, 3)
print(a)
print(hasil)
`),
      options: [2, 5, 6, 7],
      explanation: "hasil hanya ada di dalam fungsi luas. Di baris 7, di luar fungsi, namanya tidak dikenal.",
    },
    {
      kind: "vars",
      code: py(`
def naik(level, xp):
    if xp >= 100:
        return level + 1
    return level

level = 1
level = naik(level, 150)
level = naik(level, 50)
level = naik(level, 100)
`),
      vars: ["level"],
      explanation: "150 → naik ke 2, 50 → tetap 2, 100 → naik ke 3.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `6`. Satu baris salah. Baris yang mana?",
      code: py(`
def total(daftar):
    t = 0
    for x in daftar:
        t = t + x
    return t

total([1, 2, 3])
print(t)
`),
      wrongLine: 7,
      fixed: "t = total([1, 2, 3])",
      explanation: "t adalah variabel lokal. Hasil fungsinya harus disimpan di variabel di luar: `t = total([1, 2, 3])`.",
    },
    {
      kind: "choice",
      prompt: "Fungsi `tambah_skor(poin)` harus menambah variabel luar `skor`. Cara mana yang paling tepat?",
      options: [
        "Ubah fungsinya jadi `tambah_skor(skor, poin)` yang mengembalikan `skor + poin`, lalu tulis `skor = tambah_skor(skor, poin)`",
        "Tulis `skor = skor + poin` di dalam fungsi",
        "Tulis `print(skor + poin)` di dalam fungsi",
        "Buat variabel `skor = 0` di dalam fungsi",
      ],
      answer: 0,
      explanation: "Kirim lewat parameter, kembalikan dengan return, lalu simpan hasilnya. `skor = skor + poin` di dalam fungsi membuat `UnboundLocalError`.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua pernyataan yang benar tentang variabel lokal.",
      options: [
        "Parameter adalah variabel lokal",
        "Variabel lokal hilang setelah fungsinya selesai",
        "Variabel lokal bisa dibaca dari luar fungsi",
        "Dua fungsi boleh punya variabel lokal dengan nama yang sama",
      ],
      answer: [0, 1, 3],
      explanation: "Setiap fungsi punya variabel lokalnya sendiri, dan variabel itu tidak bisa dibaca dari luar.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `8`.",
      lines: ["def dobel(n):", "    return n * 2", "x = dobel(1)", "x = dobel(x)", "x = dobel(x)", "print(x)"],
      distractors: ["print(x + 1)"],
      explanation: "Fungsinya dibuat dulu. Setiap baris `x = dobel(x)` menyimpan hasilnya kembali ke x: 2 → 4 → 8.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `faktorial(n)` yang mengembalikan 1 × 2 × … × n. Contoh: `print(faktorial(4))` menampilkan `24`.",
      starter: py(`
def faktorial(n):
    return 1
`) + "\n",
      solution: py(`
def faktorial(n):
    hasil = 1
    for i in range(1, n + 1):
        hasil = hasil * i
    return hasil
`),
      tests: [{ call: "print(faktorial(4))" }, { call: "print(faktorial(1))" }, { call: "print(faktorial(6))", hidden: true }],
      explanation: "Mulai dari 1 (bukan 0), lalu kalikan dengan 1 sampai n.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan `Koin: 15`, tapi berhenti dengan error. Perbaiki programnya. Fungsi `tambah_koin` tetap dipakai.",
      starter: py(`
koin = 5

def tambah_koin(jumlah):
    koin = koin + jumlah

tambah_koin(10)
print("Koin:", koin)
`) + "\n",
      solution: py(`
koin = 5

def tambah_koin(koin, jumlah):
    return koin + jumlah

koin = tambah_koin(koin, 10)
print("Koin:", koin)
`),
      explanation: "Kirim koin lewat parameter, kembalikan hasilnya, lalu simpan: `koin = tambah_koin(koin, 10)`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB10: PyChapter = {
  chapterTitle: "Bab 10: Fungsi",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR, L5_PAIR],
};
