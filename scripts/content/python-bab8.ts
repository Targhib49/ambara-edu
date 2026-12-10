/**
 * Basic Python, Bab 8: List (Dec 2026 revamp). Six step-by-step lessons,
 * each with its Pemanasan and Uji pemahaman: making and reading lists (with
 * split() as the first way a list appears), adding/removing, list + loop,
 * searching and sorting, split()/join() in depth, and lists by index
 * (range(len()), parallel lists). Comes after Bab 7, so indexing, slicing
 * and len() are already known from text. Built by
 * scripts/setup-python-chapter.ts 8.
 *
 * input() conventions as in python-bab4.ts: lesson examples may ask with
 * input("…: "), guided steps and quiz programs use bare input(), and try
 * scratchpads have no input at all.
 */
import { GUIDED_TAIL, INPUT_NOTE, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

const intro = GUIDED_TAIL + "\n\n" + INPUT_NOTE;

/** Reads a count, then that many whole numbers, into `angka` (a starter for write questions). */
const READ_NUMBERS = py(`
n = int(input())
angka = []
for i in range(n):
    angka.append(int(input()))
`) + "\n";

/** Reads a line of names and a line of scores into `nama` and `nilai`. */
const READ_TWO_LISTS = py(`
nama = input().split()
teks = input().split()
nilai = []
for t in teks:
    nilai.append(int(t))
`) + "\n";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Membuat List: Banyak Nilai dalam Satu Variabel",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Bayangkan menyimpan nilai ulangan 30 siswa. Dengan yang sudah kamu pelajari, kamu perlu 30 variabel: `nilai1`, `nilai2`, … Repot sekali. **List** menyimpan banyak nilai di dalam **satu** variabel.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membuat list dengan kurung siku `[ ]`",
      "- mengambil isi list dengan indeks, seperti pada teks",
      "- mengganti isi list (ini yang tidak bisa dilakukan pada teks)",
      "- `split()`: mengubah satu baris teks menjadi list"
    ),
    md(
      "## Membuat list",
      "",
      "Tulis isinya di antara kurung siku, dipisah **koma**. Isinya boleh angka, teks, atau campuran."
    ),
    { kind: "example", code: py(`
nilai = [80, 75, 90]
buah = ["apel", "jeruk", "mangga"]
kosong = []
print(nilai)
print(buah)
print(kosong)
`) },
    md(
      "## Indeks dan `len()`: sama seperti teks",
      "",
      "Semua yang kamu pelajari tentang indeks teks di Bab 7 berlaku juga untuk list: indeks dimulai dari **0**, `-1` adalah isi terakhir, `len()` menghitung banyaknya isi, dan slicing `[a:b]` mengambil sebagian.",
      "",
      "| Isi | \"apel\" | \"jeruk\" | \"mangga\" |",
      "|---|---|---|---|",
      "| Indeks | 0 | 1 | 2 |",
      "| Indeks negatif | -3 | -2 | -1 |"
    ),
    { kind: "example", code: py(`
buah = ["apel", "jeruk", "mangga"]
print(buah[0])
print(buah[-1])
print(len(buah))
print(buah[0:2])
`) },
    md(
      "## Isi list bisa diganti",
      "",
      "Inilah beda besar list dengan teks. Di Bab 7, `kata[0] = \"H\"` membuat error. Di list, kamu **boleh** mengganti isinya."
    ),
    { kind: "example", code: py(`
nilai = [80, 75, 90]
nilai[1] = 85
print(nilai)
`) },
    md(
      "## Indeks di luar list",
      "",
      "List `buah` punya 3 isi, jadi indeksnya 0 sampai 2. Indeks 3 membuat program berhenti, sama seperti pada teks."
    ),
    { kind: "crash", code: py(`
buah = ["apel", "jeruk", "mangga"]
print(buah[3])
`) },
    md(
      "## `split()`: dari satu baris teks menjadi list",
      "",
      "Ingat, `input()` selalu menghasilkan **satu** teks. Kalau pengguna mengetik beberapa nama dalam satu baris, `split()` memotongnya di setiap spasi dan menghasilkan list. Kamu akan mempelajari `split()` lebih dalam di sesi 5."
    ),
    { kind: "example", code: py(`
teks = input("Nama-nama: ")
nama = teks.split()
print(nama)
print(nama[1])
`), stdin: "Ani Budi Citra\n" },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
buah = ["apel", "jeruk", "mangga"]
buah[1] = "melon"
print(buah)
print(buah[-1], len(buah))
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "['apel', 'melon', 'mangga']\nmangga 3",
          "['melon', 'jeruk', 'mangga']\nmangga 3",
          "['apel', 'melon', 'mangga']\nmangga 2",
          "['apel', 'jeruk', 'mangga']\nmangga 3",
        ],
        explanation: "Indeks 1 adalah isi kedua (jeruk), yang diganti menjadi melon. Isi terakhir tetap mangga, dan list tetap berisi 3.",
      },
      notes: {
        2: "Indeks 1 = isi kedua. Isinya diganti, list tidak bertambah.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Daftar piket",
      intro,
      starterCode: py(`
teks = input()
`) + "\n",
      steps: [
        {
          title: "Jadikan list",
          instructions: "Pengguna mengetik nama petugas piket dalam satu baris. Ubah menjadi list dengan `split()`, simpan di `piket`, lalu tampilkan list-nya. Input langkah ini: Ani Budi Citra Dodi.",
          stdin: "Ani Budi Citra Dodi\n",
          codeChecks: [{ pattern: "piket\\s*=\\s*teks\\.split\\(\\s*\\)", message: "Buat list dengan piket = teks.split()." }],
          hints: ["piket = teks.split()", "Lalu print(piket)"],
          solution: py(`
teks = input()
piket = teks.split()
print(piket)
`),
        },
        {
          title: "Petugas hari ini",
          instructions: "Tampilkan petugas pertama: **Hari ini: Ani**.",
          stdin: "Ani Budi Citra Dodi\n",
          codeChecks: [{ pattern: "piket\\[\\s*0\\s*\\]", message: "Petugas pertama ada di piket[0]." }],
          hints: ["print(\"Hari ini:\", piket[0])"],
          solution: py(`
teks = input()
piket = teks.split()
print(piket)
print("Hari ini:", piket[0])
`),
        },
        {
          title: "Petugas besok",
          instructions: "Tampilkan petugas kedua: **Besok: Budi**.",
          stdin: "Ani Budi Citra Dodi\n",
          codeChecks: [{ pattern: "piket\\[\\s*1\\s*\\]", message: "Petugas kedua ada di indeks 1." }],
          solution: py(`
teks = input()
piket = teks.split()
print(piket)
print("Hari ini:", piket[0])
print("Besok:", piket[1])
`),
        },
        {
          title: "Jumlah petugas",
          instructions: "Tampilkan banyaknya petugas: **Jumlah petugas: 4**.",
          stdin: "Ani Budi Citra Dodi\n",
          codeChecks: [{ pattern: "len\\(\\s*piket\\s*\\)", message: "Hitung dengan len(piket)." }],
          solution: py(`
teks = input()
piket = teks.split()
print(piket)
print("Hari ini:", piket[0])
print("Besok:", piket[1])
print("Jumlah petugas:", len(piket))
`),
        },
        {
          title: "Ada yang sakit",
          instructions: "Petugas pertama sakit dan diganti Eka. Ganti isi pertama list dengan `\"Eka\"`, lalu tampilkan: **Pengganti: ['Eka', 'Budi', 'Citra', 'Dodi']**.",
          stdin: "Ani Budi Citra Dodi\n",
          codeChecks: [{ pattern: "piket\\[\\s*0\\s*\\]\\s*=\\s*[\"']Eka[\"']", message: "Ganti isinya dengan piket[0] = \"Eka\"." }],
          hints: ["piket[0] = \"Eka\"", "print(\"Pengganti:\", piket)"],
          solution: py(`
teks = input()
piket = teks.split()
print(piket)
print("Hari ini:", piket[0])
print("Besok:", piket[1])
print("Jumlah petugas:", len(piket))
piket[0] = "Eka"
print("Pengganti:", piket)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Mengira indeks dimulai dari 1",
      code: py(`
buah = ["apel", "jeruk", "mangga"]
print("Pertama:", buah[1])
`),
      explain: "Sama seperti teks, isi pertama list ada di indeks **0**.",
      fix: py(`
buah = ["apel", "jeruk", "mangga"]
print("Pertama:", buah[0])
`),
    },
    {
      kind: "mistake",
      title: "Lupa koma di antara isi",
      code: py(`
buah = ["apel" "jeruk", "mangga"]
print(buah)
print(len(buah))
`),
      explain: "Tanpa koma, dua teks yang bersebelahan disambung Python menjadi satu: `\"apeljeruk\"`. Tidak ada error, tapi list-nya hanya berisi 2.",
      fix: py(`
buah = ["apel", "jeruk", "mangga"]
print(buah)
print(len(buah))
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Hari sekolah",
      task: "Tampilkan hari ketiga dan hari terakhir dari list `hari`, lalu banyaknya hari, seperti target.",
      starterCode: py(`
hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"]
`) + "\n",
      solution: py(`
hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"]
print("Hari ketiga:", hari[2])
print("Hari terakhir:", hari[-1])
print("Banyak hari:", len(hari))
`),
    },
    {
      kind: "try",
      title: "Perbaiki nilai",
      task: "Nilai siswa kedua salah ketik: seharusnya 88. Ganti isinya, lalu tampilkan list `nilai`.",
      starterCode: py(`
nilai = [75, 58, 90, 82]
`) + "\n",
      solution: py(`
nilai = [75, 58, 90, 82]
nilai[1] = 88
print(nilai)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- List menyimpan banyak nilai: `[80, 75, 90]`. List kosong: `[]`.",
      "- Indeks, indeks negatif, `len()` dan slicing bekerja sama seperti pada teks.",
      "- Isi list **bisa diganti**: `nilai[1] = 85`. Isi teks tidak bisa.",
      "- Indeks di luar list → `IndexError`.",
      "- `teks.split()` memotong teks di setiap spasi menjadi list.",
      "",
      "Berikutnya: menambah dan menghapus isi list."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
buah = ["apel", "jeruk", "mangga"]
print(buah[1])
`),
      options: ["jeruk", "apel", "mangga", ERROR],
      hints: ["Indeks dimulai dari 0."],
      explanation: "Indeks 1 adalah isi kedua: jeruk.",
    },
    {
      kind: "output",
      code: py(`
print(len([3, 8, 1, 9]))
`),
      options: ["4", "3", "9", "21"],
      hints: ["len() menghitung banyaknya isi, bukan menjumlahkan."],
      explanation: "List itu berisi 4 angka.",
    },
    {
      kind: "output",
      code: py(`
angka = [10, 20, 30]
angka[0] = 5
print(angka)
`),
      options: ["[5, 20, 30]", "[10, 20, 30]", "[5, 10, 20, 30]", ERROR],
      hints: ["Isi list boleh diganti.", "Mengganti tidak menambah isi baru."],
      explanation: "Isi pertama (10) diganti menjadi 5. Banyaknya isi tetap 3.",
    },
    {
      kind: "error",
      code: py(`
hari = ["Senin", "Selasa"]
print(hari[2])
`),
      options: ["IndexError", "TypeError", "ValueError", "NameError"],
      hints: ["List ini hanya punya indeks 0 dan 1."],
      explanation: "Indeks 2 di luar list: `IndexError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi indeksnya supaya output-nya `biru`.",
      code: 'warna = ["merah", "hijau", "biru"]\nprint(warna[[___]])',
      answers: [["2", "-1"]],
      hints: ["biru adalah isi terakhir."],
      explanation: "Isi terakhir ada di indeks 2, atau -1 dari belakang.",
    },
    {
      kind: "output",
      code: py(`
print("satu dua tiga".split())
`),
      options: ["['satu', 'dua', 'tiga']", "['satu dua tiga']", "satu dua tiga", "[satu, dua, tiga]"],
      hints: ["split() memotong teks di setiap spasi.", "Setiap potongan adalah teks, jadi ditampilkan dengan tanda kutip."],
      explanation: "Teks dipotong di setiap spasi menjadi list berisi 3 teks.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = [70, 85, 90, 60]
print(nilai[-1], nilai[1])
`),
      options: ["60 85", "90 70", "60 70", "90 85"],
      explanation: "Indeks -1 adalah isi terakhir (60) dan indeks 1 isi kedua (85).",
    },
    {
      kind: "output",
      code: py(`
kota = ["Bogor", "Depok", "Bekasi"]
print(kota[0:2])
`),
      options: ["['Bogor', 'Depok']", "['Bogor', 'Depok', 'Bekasi']", "['Depok', 'Bekasi']", "Bogor Depok"],
      explanation: "Slicing `[0:2]` mengambil indeks 0 dan 1 (indeks 2 tidak ikut), dan hasilnya tetap list.",
    },
    {
      kind: "typed",
      code: py(`
kata = input().split()
print(len(kata))
`),
      stdin: "aku suka belajar python\n",
      explanation: "split() menghasilkan 4 kata, jadi panjang list-nya 4.",
    },
    {
      kind: "errorLine",
      code: py(`
a = [1, 2, 3]
a[2] = 9
a[3] = 4
print(a)
`),
      options: [1, 2, 3, 4],
      explanation: "Mengganti indeks 2 boleh. Indeks 3 tidak ada, dan mengganti isi tidak bisa menambah isi baru, jadi error di baris 3.",
    },
    {
      kind: "choice",
      prompt: "Apa beda list dengan teks (string)?",
      options: [
        "Isi list bisa diganti, huruf di dalam teks tidak bisa",
        "Huruf di dalam teks bisa diganti, isi list tidak bisa",
        "List tidak punya indeks",
        "Indeks list dimulai dari 1",
      ],
      answer: 0,
      explanation: "`nilai[1] = 85` boleh, tapi `kata[0] = \"H\"` membuat `TypeError`.",
    },
    {
      kind: "vars",
      code: py(`
tim = ["Ani", "Budi", "Citra"]
tim[1] = "Eka"
a = tim[1]
b = tim[-1]
n = len(tim)
`),
      vars: ["a", "b", "n"],
      explanation: "Budi diganti Eka. Isi terakhir tetap Citra, dan list tetap berisi 3.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nama pertama dari nama-nama yang diketik. Satu baris salah. Baris yang mana?",
      code: py(`
nama = input().split()
print("Pertama:", nama[1])
`),
      stdin: "Ani Budi Citra\n",
      wrongLine: 2,
      fixed: 'print("Pertama:", nama[0])',
      explanation: "Nama pertama ada di indeks 0.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua yang menghasilkan list berisi tepat 3 isi.",
      options: ["`[1, 2, 3]`", '`"a b c".split()`', '`["a b c"]`', '`["a", "b", "c"]`'],
      answer: [0, 1, 3],
      explanation: '`["a b c"]` hanya berisi satu teks, yaitu "a b c".',
    },
    {
      kind: "output",
      code: py(`
buah = ["apel" "jeruk", "mangga"]
print(len(buah))
`),
      options: ["2", "3", "1", ERROR],
      explanation: 'Tanpa koma, "apel" dan "jeruk" disambung menjadi "apeljeruk", jadi list-nya hanya berisi 2.',
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris nama yang dipisah spasi, lalu menampilkan nama pertama dan nama terakhir. Untuk Ani Budi Citra:\n\n```text\nAni Citra\n```",
      solution: py(`
nama = input().split()
print(nama[0], nama[-1])
`),
      tests: [{ input: "Ani Budi Citra\n" }, { input: "Dodi Eka\n" }, { input: "Fajar\n", hidden: true }],
      explanation: "Buat list dengan `split()`, lalu ambil indeks 0 dan -1.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya mengganti nama kedua dengan Eka, lalu menampilkan list-nya. Untuk Ani Budi Citra:\n\n```text\n['Ani', 'Eka', 'Citra']\n```\n\nPerbaiki programnya.",
      starter: py(`
nama = input().split()
nama[2] = "Eka"
print(nama)
`) + "\n",
      solution: py(`
nama = input().split()
nama[1] = "Eka"
print(nama)
`),
      tests: [{ input: "Ani Budi Citra\n" }, { input: "x y z\n" }, { input: "a b\n", hidden: true }],
      explanation: "Nama kedua ada di indeks 1, bukan 2.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris kata, lalu menampilkan banyaknya kata di baris pertama dan kata kedua di baris berikutnya. Untuk saya suka python:\n\n```text\n3\nsuka\n```",
      solution: py(`
kata = input().split()
print(len(kata))
print(kata[1])
`),
      tests: [{ input: "saya suka python\n" }, { input: "a b\n" }, { input: "satu dua tiga empat\n", hidden: true }],
      explanation: "`len(kata)` untuk banyaknya kata, `kata[1]` untuk kata kedua.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Menambah dan Menghapus Isi List",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Daftar belanja, antrian, atau daftar tugas selalu berubah: ada yang ditambah, ada yang dicoret. Mengganti isi dengan indeks tidak cukup, karena banyaknya isi tidak berubah.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `append()`: menambah di paling belakang",
      "- `insert()`: menyisipkan di posisi tertentu",
      "- `remove()`: menghapus berdasarkan **isi**",
      "- `pop()`: mengambil dan menghapus berdasarkan **indeks**"
    ),
    md(
      "## `append()`: menambah di belakang",
      "",
      "Cara paling umum mengisi list: mulai dari list kosong, lalu tambahkan satu per satu."
    ),
    { kind: "example", code: py(`
belanja = []
belanja.append("telur")
belanja.append("roti")
print(belanja)
print(len(belanja))
`) },
    md(
      "## `insert()`: menyisipkan",
      "",
      "`insert(indeks, isi)` menyisipkan isi baru **di** indeks itu. Isi yang lama bergeser ke belakang."
    ),
    { kind: "example", code: py(`
antrian = ["Budi", "Citra"]
antrian.insert(0, "Ani")
print(antrian)
antrian.insert(2, "Dodi")
print(antrian)
`) },
    md(
      "## `remove()` dan `pop()`: menghapus",
      "",
      "| Cara | Yang ditulis di kurung | Contoh |",
      "|---|---|---|",
      "| `remove(isi)` | **isi** yang mau dihapus | `belanja.remove(\"roti\")` |",
      "| `pop(indeks)` | **indeks** yang mau diambil | `antrian.pop(0)` |",
      "| `pop()` | (kosong) = isi terakhir | `antrian.pop()` |",
      "",
      "`remove()` hanya menghapus isi yang **pertama** ditemukan. `pop()` juga **memberikan** isi yang dihapus, jadi bisa disimpan di variabel."
    ),
    { kind: "example", code: py(`
belanja = ["telur", "roti", "susu", "roti"]
belanja.remove("roti")
print(belanja)
antrian = ["Ani", "Budi", "Citra"]
dilayani = antrian.pop(0)
print(dilayani)
print(antrian)
`) },
    md(
      "## Menghapus yang tidak ada",
      "",
      "`remove()` dengan isi yang tidak ada di list membuat program berhenti."
    ),
    { kind: "crash", code: py(`
belanja = ["telur", "roti"]
belanja.remove("susu")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
antrian = ["Ani", "Budi"]
antrian.append("Citra")
antrian.insert(0, "Dodi")
keluar = antrian.pop(0)
print(keluar)
print(antrian)
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "Dodi\n['Ani', 'Budi', 'Citra']",
          "Ani\n['Dodi', 'Budi', 'Citra']",
          "Dodi\n['Dodi', 'Ani', 'Budi', 'Citra']",
          "Citra\n['Dodi', 'Ani', 'Budi']",
        ],
        explanation: "Dodi disisipkan di depan, lalu `pop(0)` mengambil isi paling depan, yaitu Dodi. Sisanya Ani, Budi, Citra.",
      },
      notes: {
        2: "append menambah di belakang.",
        3: "insert(0, …) menyisipkan di paling depan.",
        4: "pop(0) mengambil isi paling depan dan menghapusnya dari list.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Daftar belanja",
      intro,
      starterCode: py(`
belanja = []
`) + "\n",
      steps: [
        {
          title: "Barang pertama",
          instructions: "Baca satu barang dengan `input()`, tambahkan ke `belanja` dengan `append()`, lalu tampilkan list-nya: **['telur']**. Input langkah ini: telur.",
          stdin: "telur\n",
          codeChecks: [{ pattern: "belanja\\.append\\(", message: "Tambahkan dengan belanja.append(...)." }],
          hints: ["belanja.append(input())", "Lalu print(belanja)"],
          solution: py(`
belanja = []
belanja.append(input())
print(belanja)
`),
        },
        {
          title: "Barang kedua",
          instructions: "Tambahkan barang kedua dari `input()` juga, **sebelum** `print`: **['telur', 'roti']**. Input langkah ini: telur, roti.",
          stdin: "telur\nroti\n",
          hints: ["Tulis satu baris belanja.append(input()) lagi, di atas print."],
          solution: py(`
belanja = []
belanja.append(input())
belanja.append(input())
print(belanja)
`),
        },
        {
          title: "Paling penting dulu",
          instructions: "Susu paling penting. Sisipkan `\"susu\"` di paling depan dengan `insert()`: **['susu', 'telur', 'roti']**.",
          stdin: "telur\nroti\n",
          codeChecks: [{ pattern: "belanja\\.insert\\(\\s*0\\s*,", message: "Sisipkan di depan dengan belanja.insert(0, ...)." }],
          hints: ["belanja.insert(0, \"susu\")"],
          solution: py(`
belanja = []
belanja.append(input())
belanja.append(input())
belanja.insert(0, "susu")
print(belanja)
`),
        },
        {
          title: "Coret telur",
          instructions: "Telur ternyata masih ada di rumah. Hapus `\"telur\"` dengan `remove()`: **['susu', 'roti']**.",
          stdin: "telur\nroti\n",
          codeChecks: [{ pattern: "belanja\\.remove\\(", message: "Hapus dengan belanja.remove(\"telur\")." }],
          solution: py(`
belanja = []
belanja.append(input())
belanja.append(input())
belanja.insert(0, "susu")
belanja.remove("telur")
print(belanja)
`),
        },
        {
          title: "Jumlah barang",
          instructions: "Di bawah `print(belanja)`, tampilkan banyaknya barang: **Jumlah barang: 2**.",
          stdin: "telur\nroti\n",
          codeChecks: [{ pattern: "len\\(\\s*belanja\\s*\\)", message: "Hitung dengan len(belanja)." }],
          solution: py(`
belanja = []
belanja.append(input())
belanja.append(input())
belanja.insert(0, "susu")
belanja.remove("telur")
print(belanja)
print("Jumlah barang:", len(belanja))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Menyimpan hasil `append()`",
      code: py(`
belanja = ["telur"]
belanja = belanja.append("roti")
print(belanja)
`),
      explain: "`append()` langsung mengubah list-nya dan **tidak memberikan hasil** apa pun (hasilnya `None`). Kalau disimpan ke `belanja`, list-nya hilang. Tulis saja `belanja.append(\"roti\")`.",
      fix: py(`
belanja = ["telur"]
belanja.append("roti")
print(belanja)
`),
    },
    {
      kind: "mistake",
      title: "Memakai `remove()` dengan indeks",
      code: py(`
angka = [10, 20, 30]
angka.remove(0)
print(angka)
`),
      explain: "`remove()` mencari **isi** 0, bukan indeks 0. Karena tidak ada angka 0 di list, program error. Untuk menghapus berdasarkan indeks, pakai `pop()`.",
      fix: py(`
angka = [10, 20, 30]
angka.pop(0)
print(angka)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Antrian kasir",
      task: "Tambahkan Dodi dan Eka di belakang antrian, lalu layani orang paling depan dengan `pop(0)`. Tampilkan siapa yang dilayani dan sisa antrian, seperti target.",
      starterCode: py(`
antrian = ["Ani", "Budi"]
`) + "\n",
      solution: py(`
antrian = ["Ani", "Budi"]
antrian.append("Dodi")
antrian.append("Eka")
dilayani = antrian.pop(0)
print("Dilayani:", dilayani)
print("Sisa:", antrian)
`),
    },
    {
      kind: "try",
      title: "Daftar tugas",
      task: "Tugas Matematika sudah selesai: hapus dari list. Lalu sisipkan \"IPA\" di posisi kedua (indeks 1), dan tampilkan list-nya.",
      starterCode: py(`
tugas = ["Bahasa", "Matematika", "Seni"]
`) + "\n",
      solution: py(`
tugas = ["Bahasa", "Matematika", "Seni"]
tugas.remove("Matematika")
tugas.insert(1, "IPA")
print(tugas)
`),
    },
    md(
      "## Ringkasan",
      "",
      "| Cara | Artinya |",
      "|---|---|",
      "| `a.append(x)` | tambah `x` di belakang |",
      "| `a.insert(i, x)` | sisipkan `x` di indeks `i` |",
      "| `a.remove(x)` | hapus isi `x` yang pertama ditemukan (error kalau tidak ada) |",
      "| `a.pop(i)` | ambil dan hapus isi di indeks `i`; `a.pop()` = isi terakhir |",
      "",
      "- Semua cara ini **mengubah list-nya langsung**. Jangan tulis `a = a.append(x)`.",
      "",
      "Berikutnya: memproses semua isi list dengan `for`."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
a = [1, 2]
a.append(3)
print(a)
`),
      options: ["[1, 2, 3]", "[3, 1, 2]", "[1, 2]", ERROR],
      hints: ["append menambah di belakang."],
      explanation: "3 ditambahkan di paling belakang.",
    },
    {
      kind: "output",
      code: py(`
a = ["x", "y", "z"]
a.remove("y")
print(a)
`),
      options: ["['x', 'z']", "['x', 'y']", "['y', 'z']", ERROR],
      hints: ["remove menghapus isi yang ditulis di kurung."],
      explanation: "Isi \"y\" dihapus.",
    },
    {
      kind: "output",
      code: py(`
a = [10, 20, 30]
print(a.pop())
print(a)
`),
      options: ["30\n[10, 20]", "10\n[20, 30]", "30\n[10, 20, 30]", ERROR],
      hints: ["pop() tanpa indeks mengambil isi terakhir.", "Isi yang diambil juga hilang dari list."],
      explanation: "`pop()` memberikan isi terakhir (30) dan menghapusnya dari list.",
    },
    {
      kind: "error",
      code: py(`
a = ["apel", "jeruk"]
a.remove("melon")
`),
      options: ["ValueError", "IndexError", "NameError", "TypeError"],
      hints: ["Apakah melon ada di list?"],
      explanation: "`remove()` dengan isi yang tidak ada membuat `ValueError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `['a', 'b', 'c']`.",
      code: 'a = ["b", "c"]\na.[___](0, "a")\nprint(a)',
      answers: [["insert"]],
      hints: ["Isi baru harus masuk di depan, di indeks 0."],
      explanation: "`insert(0, \"a\")` menyisipkan \"a\" di paling depan.",
    },
    {
      kind: "choice",
      prompt: '`belanja = []`. Setelah `belanja.append("roti")` dijalankan dua kali, berapa `len(belanja)`?',
      options: ["2", "1", "0", "4"],
      answer: 0,
      hints: ["Setiap append menambah satu isi, walaupun isinya sama."],
      explanation: "List boleh berisi isi yang sama dua kali: `['roti', 'roti']`.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
a = [5, 6]
a.insert(1, 9)
print(a)
`),
      options: ["[5, 9, 6]", "[9, 5, 6]", "[5, 6, 9]", "[5, 1, 9, 6]"],
      explanation: "9 disisipkan di indeks 1, dan 6 bergeser ke belakang.",
    },
    {
      kind: "output",
      code: py(`
antri = ["Ani", "Budi", "Citra"]
keluar = antri.pop(0)
print(keluar, len(antri))
`),
      options: ["Ani 2", "Citra 2", "Ani 3", "Budi 2"],
      explanation: "`pop(0)` mengambil Ani, sehingga sisa 2 orang.",
    },
    {
      kind: "output",
      code: py(`
a = [1, 2, 1, 3]
a.remove(1)
print(a)
`),
      options: ["[2, 1, 3]", "[2, 3]", "[1, 2, 3]", "[1, 2, 1]"],
      explanation: "`remove()` hanya menghapus angka 1 yang pertama ditemukan.",
    },
    {
      kind: "typed",
      code: py(`
a = []
a.append(input())
a.append(input())
print(a[-1] + a[0])
`),
      stdin: "kopi\nsusu\n",
      explanation: "List-nya ['kopi', 'susu']. Isi terakhir susu disambung dengan isi pertama kopi: susukopi.",
    },
    {
      kind: "output",
      code: py(`
a = [1, 2]
a = a.append(3)
print(a)
`),
      options: ["None", "[1, 2, 3]", "[1, 2]", ERROR],
      explanation: "`append()` tidak memberikan hasil (`None`), dan `None` itulah yang disimpan ke `a`.",
    },
    {
      kind: "error",
      code: py(`
a = []
a.pop()
`),
      options: ["IndexError", "ValueError", "TypeError", "NameError"],
      explanation: "List kosong tidak punya isi untuk diambil: `IndexError`.",
    },
    {
      kind: "vars",
      code: py(`
a = [4, 5, 6]
a.append(7)
x = a.pop(0)
n = len(a)
y = a[0]
`),
      vars: ["x", "n", "y"],
      explanation: "Setelah append, list-nya [4, 5, 6, 7]. `pop(0)` mengambil 4, sisa [5, 6, 7]: panjang 3, isi pertama 5.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\n3\n[1, 2, 9]\n```",
      lines: ["a = [1, 2, 3]", "print(a.pop())", "a.append(9)", "print(a)"],
      distractors: ["print(a[0])"],
      explanation: "`pop()` harus mengambil 3 dulu, baru 9 ditambahkan di belakang.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menghapus barang yang diketik dari daftar. Satu baris salah. Baris yang mana?",
      code: py(`
daftar = ["pensil", "buku", "penggaris"]
barang = input()
daftar.pop(barang)
print(daftar)
`),
      stdin: "buku\n",
      wrongLine: 3,
      fixed: "daftar.remove(barang)",
      explanation: "`pop()` butuh indeks (angka). Untuk menghapus berdasarkan isi, pakai `remove()`.",
    },
    {
      kind: "multi",
      prompt: "`a = [1, 2, 3]`. Pilih semua yang membuat `a` menjadi `[1, 2]`.",
      options: ["`a.pop()`", "`a.remove(3)`", "`a.pop(0)`", "`a.remove(2)`"],
      answer: [0, 1],
      explanation: "`pop(0)` menghapus 1, dan `remove(2)` menghapus angka 2.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca tiga nama (satu per baris), menambahkannya satu per satu ke list `nama` dengan `append()`, lalu menampilkan list-nya. Untuk Ani, Budi, Citra:\n\n```text\n['Ani', 'Budi', 'Citra']\n```",
      starter: py(`
nama = []
`) + "\n",
      solution: py(`
nama = []
nama.append(input())
nama.append(input())
nama.append(input())
print(nama)
`),
      tests: [{ input: "Ani\nBudi\nCitra\n" }, { input: "x\ny\nz\n" }, { input: "Dodi\nEka\nFajar\n", hidden: true }],
      explanation: "Tiga kali `nama.append(input())`, lalu `print(nama)`. Bisa juga dengan `for i in range(3):`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menambahkan barang baru di paling depan daftar. Untuk sabun:\n\n```text\n['sabun', 'roti', 'susu']\n```\n\nPerbaiki programnya.",
      starter: py(`
daftar = ["roti", "susu"]
baru = input()
daftar.append(baru)
print(daftar)
`) + "\n",
      solution: py(`
daftar = ["roti", "susu"]
baru = input()
daftar.insert(0, baru)
print(daftar)
`),
      tests: [{ input: "sabun\n" }, { input: "teh\n" }, { input: "gula\n", hidden: true }],
      explanation: "`append()` menambah di belakang. Untuk paling depan, pakai `insert(0, baru)`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. List dan Loop: Memproses Semua Isi",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "List baru benar-benar berguna kalau dipadukan dengan `for`. Menjumlahkan 30 nilai, menghitung berapa yang tuntas, atau mencari yang tertinggi: semuanya hanya beberapa baris.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `for` untuk mengambil isi list satu per satu",
      "- pola **menjumlah** dan **menghitung** dengan loop",
      "- `sum()`, `max()`, dan `min()`",
      "- membuat list baru dari list lama dengan `append()` di dalam loop"
    ),
    md(
      "## `for` pada list",
      "",
      "Di Bab 6 kamu memakai `for huruf in teks`. Dengan list sama saja: variabel loop berisi **isi** list, satu per satu."
    ),
    { kind: "example", code: py(`
buah = ["apel", "jeruk", "mangga"]
for b in buah:
    print("Saya suka", b)
`) },
    md(
      "## Pola menjumlah dan menghitung",
      "",
      "Ini pola yang sama dengan Bab 6: siapkan variabel **sebelum** loop, ubah **di dalam** loop, tampilkan **sesudah** loop."
    ),
    { kind: "example", code: py(`
nilai = [80, 65, 90, 72]
total = 0
tuntas = 0
for n in nilai:
    total = total + n
    if n >= 75:
        tuntas = tuntas + 1
print("Total:", total)
print("Tuntas:", tuntas)
`) },
    md(
      "## Jalan pintas: `sum()`, `max()`, `min()`",
      "",
      "Untuk list angka, Python sudah punya fungsi siap pakai. Rata-rata = `sum(nilai) / len(nilai)`."
    ),
    { kind: "example", code: py(`
nilai = [80, 65, 90, 72]
print(sum(nilai))
print(max(nilai), min(nilai))
print(sum(nilai) / len(nilai))
`) },
    md(
      "## `sum()` hanya untuk angka",
      "",
      "Hasil `split()` berisi **teks**, walaupun yang diketik angka. `sum()` tidak bisa menjumlahkan teks. (Cara mengubahnya menjadi angka ada di sesi 5.)"
    ),
    { kind: "crash", code: py(`
nilai = "80 65 90".split()
print(sum(nilai))
`) },
    md(
      "## Membuat list baru di dalam loop",
      "",
      "Mulai dari list kosong, lalu `append()` hanya isi yang memenuhi syarat. Cara ini disebut **menyaring**."
    ),
    { kind: "example", code: py(`
nilai = [80, 65, 90, 72]
remedial = []
for n in nilai:
    if n < 75:
        remedial.append(n)
print(remedial)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nilai = [70, 85, 60, 90]
lulus = 0
for n in nilai:
    if n >= 75:
        lulus = lulus + 1
print(lulus)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["2", "4", "175", "1\n2"],
        explanation: "Hanya 85 dan 90 yang ≥ 75, jadi `lulus` bertambah dua kali. `print` ada di luar loop, jadi hanya tampil sekali.",
      },
      notes: {
        2: "Penghitung disiapkan sebelum loop.",
        5: "Hanya bertambah kalau syaratnya benar.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rekap nilai",
      intro: GUIDED_TAIL,
      starterCode: py(`
nilai = [80, 65, 90, 72, 88]
`) + "\n",
      steps: [
        {
          title: "Total dengan loop",
          instructions: "Jumlahkan semua nilai **dengan `for`** (belum pakai `sum()`), lalu tampilkan: **Total: 395**.",
          codeChecks: [{ pattern: "for\\s+\\w+\\s+in\\s+nilai\\s*:", message: "Pakai for n in nilai: untuk mengambil nilai satu per satu." }],
          hints: ["total = 0 sebelum loop.", "Di dalam loop: total = total + n", "print(\"Total:\", total) sesudah loop, tanpa indentasi."],
          solution: py(`
nilai = [80, 65, 90, 72, 88]
total = 0
for n in nilai:
    total = total + n
print("Total:", total)
`),
        },
        {
          title: "Rata-rata",
          instructions: "Tampilkan rata-ratanya: **Rata-rata: 79.0**.",
          codeChecks: [{ pattern: "len\\(\\s*nilai\\s*\\)", message: "Bagi dengan banyaknya nilai: len(nilai)." }],
          hints: ["print(\"Rata-rata:\", total / len(nilai))"],
          solution: py(`
nilai = [80, 65, 90, 72, 88]
total = 0
for n in nilai:
    total = total + n
print("Total:", total)
print("Rata-rata:", total / len(nilai))
`),
        },
        {
          title: "Nilai tertinggi",
          instructions: "Tampilkan nilai tertinggi dengan `max()`: **Tertinggi: 90**.",
          codeChecks: [{ pattern: "max\\(\\s*nilai\\s*\\)", message: "Pakai max(nilai)." }],
          solution: py(`
nilai = [80, 65, 90, 72, 88]
total = 0
for n in nilai:
    total = total + n
print("Total:", total)
print("Rata-rata:", total / len(nilai))
print("Tertinggi:", max(nilai))
`),
        },
        {
          title: "Berapa yang tuntas",
          instructions: "Hitung berapa nilai yang **≥ 75**, lalu tampilkan: **Tuntas: 3**. Kamu boleh menambah loop baru.",
          codeChecks: [{ pattern: ">=\\s*75", message: "Tuntas artinya nilainya >= 75." }],
          hints: ["tuntas = 0 sebelum loop.", "if n >= 75: tuntas = tuntas + 1"],
          solution: py(`
nilai = [80, 65, 90, 72, 88]
total = 0
for n in nilai:
    total = total + n
print("Total:", total)
print("Rata-rata:", total / len(nilai))
print("Tertinggi:", max(nilai))
tuntas = 0
for n in nilai:
    if n >= 75:
        tuntas = tuntas + 1
print("Tuntas:", tuntas)
`),
        },
        {
          title: "Daftar remedial",
          instructions: "Buat list baru `remedial` berisi nilai yang **di bawah 75**, lalu tampilkan: **Remedial: [65, 72]**.",
          codeChecks: [{ pattern: "remedial\\.append\\(", message: "Isi list remedial dengan remedial.append(n)." }],
          hints: ["remedial = [] sebelum loop.", "if n < 75: remedial.append(n)"],
          solution: py(`
nilai = [80, 65, 90, 72, 88]
total = 0
for n in nilai:
    total = total + n
print("Total:", total)
print("Rata-rata:", total / len(nilai))
print("Tertinggi:", max(nilai))
tuntas = 0
for n in nilai:
    if n >= 75:
        tuntas = tuntas + 1
print("Tuntas:", tuntas)
remedial = []
for n in nilai:
    if n < 75:
        remedial.append(n)
print("Remedial:", remedial)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Menyiapkan total di dalam loop",
      code: py(`
harga = [5000, 3000, 2000]
for h in harga:
    total = 0
    total = total + h
print(total)
`),
      explain: "`total = 0` di dalam loop membuat total kembali nol di **setiap** putaran. Yang tersisa hanya harga terakhir. Siapkan total **sebelum** loop.",
      fix: py(`
harga = [5000, 3000, 2000]
total = 0
for h in harga:
    total = total + h
print(total)
`),
    },
    {
      kind: "mistake",
      title: "`print` ikut masuk loop",
      code: py(`
harga = [5000, 3000, 2000]
total = 0
for h in harga:
    total = total + h
    print("Total:", total)
`),
      explain: "Karena ber-indentasi, `print` dijalankan di setiap putaran dan menampilkan total sementara. Hapus indentasinya supaya hanya tampil sekali, di akhir.",
      fix: py(`
harga = [5000, 3000, 2000]
total = 0
for h in harga:
    total = total + h
print("Total:", total)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Kata panjang",
      task: "Hitung berapa kata di list `kata` yang panjangnya lebih dari 4 huruf, lalu tampilkan hasilnya.",
      starterCode: py(`
kata = ["buku", "pensil", "tas", "penggaris", "meja"]
`) + "\n",
      solution: py(`
kata = ["buku", "pensil", "tas", "penggaris", "meja"]
hitung = 0
for k in kata:
    if len(k) > 4:
        hitung = hitung + 1
print(hitung)
`),
    },
    {
      kind: "try",
      title: "Harga murah",
      task: "Buat list baru berisi harga yang di bawah 10000, lalu tampilkan list itu dan harga termurahnya.",
      starterCode: py(`
harga = [12000, 8000, 15000, 5000, 9500]
`) + "\n",
      solution: py(`
harga = [12000, 8000, 15000, 5000, 9500]
murah = []
for h in harga:
    if h < 10000:
        murah.append(h)
print(murah)
print(min(harga))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `for x in daftar:` mengambil isi list satu per satu.",
      "- Menjumlah/menghitung: siapkan variabel **sebelum** loop, ubah **di dalam**, tampilkan **sesudah**.",
      "- `sum()`, `max()`, `min()` untuk list angka. Rata-rata = `sum(a) / len(a)`.",
      "- Menyaring: list kosong + `if` + `append()` di dalam loop.",
      "",
      "Berikutnya: mencari isi tertentu dan mengurutkan list."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
for x in [3, 6, 9]:
    print(x * 2)
`),
      options: ["6\n12\n18", "3\n6\n9", "18", "[6, 12, 18]"],
      hints: ["x berisi 3, lalu 6, lalu 9.", "print ada di dalam loop."],
      explanation: "Setiap isi dikali 2 dan ditampilkan di baris sendiri.",
    },
    {
      kind: "output",
      code: py(`
print(sum([4, 5, 6]))
`),
      options: ["15", "456", "6", ERROR],
      hints: ["sum() menjumlahkan semua isi."],
      explanation: "4 + 5 + 6 = 15.",
    },
    {
      kind: "output",
      code: py(`
a = [7, 2, 9, 4]
print(max(a), min(a))
`),
      options: ["9 2", "2 9", "7 4", "4 7"],
      hints: ["max = terbesar, min = terkecil."],
      explanation: "Terbesar 9, terkecil 2.",
    },
    {
      kind: "error",
      code: py(`
print(sum(["1", "2"]))
`),
      options: ["TypeError", "ValueError", "NameError", "IndexError"],
      hints: ["Isinya angka atau teks?"],
      explanation: "\"1\" dan \"2\" adalah teks, dan `sum()` tidak bisa menjumlahkan teks: `TypeError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program menampilkan `60`.",
      code: "total = 0\nfor n in [10, 20, 30]:\n    total = total [___] n\nprint(total)",
      answers: [["+"]],
      hints: ["10 + 20 + 30 = 60."],
      explanation: "Setiap putaran menambahkan n ke total.",
    },
    {
      kind: "output",
      code: py(`
a = [5, 8, 3]
hitung = 0
for n in a:
    if n > 4:
        hitung = hitung + 1
print(hitung)
`),
      options: ["2", "1", "3", "13"],
      hints: ["Isi mana saja yang lebih dari 4?"],
      explanation: "5 dan 8 lebih dari 4, jadi hitung = 2.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = [80, 70, 90]
print(sum(nilai) / len(nilai))
`),
      options: ["80.0", "80", "240", "3"],
      explanation: "240 / 3 = 80.0. Pembagian dengan `/` selalu menghasilkan desimal.",
    },
    {
      kind: "output",
      code: py(`
total = 0
for n in [1, 2, 3]:
    total = total + n
    print(total)
`),
      options: ["1\n3\n6", "6", "1\n2\n3", "3\n6"],
      explanation: "`print` ada di dalam loop, jadi total sementara ditampilkan setiap putaran: 1, 3, 6.",
    },
    {
      kind: "typed",
      code: py(`
kata = ["aku", "suka", "kopi"]
hasil = ""
for k in kata:
    hasil = hasil + k[0]
print(hasil)
`),
      explanation: "Huruf pertama setiap kata disambung: a, s, k → ask.",
    },
    {
      kind: "output",
      code: py(`
genap = []
for n in [1, 2, 3, 4]:
    if n % 2 == 0:
        genap.append(n)
print(genap)
`),
      options: ["[2, 4]", "[1, 3]", "2\n4", "[1, 2, 3, 4]"],
      explanation: "Hanya angka genap yang ditambahkan ke list baru.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan total semua harga. Satu baris salah. Baris yang mana?",
      code: py(`
harga = [5000, 3000, 2000]
total = 0
for h in harga:
    total = h
print(total)
`),
      wrongLine: 4,
      fixed: "    total = total + h",
      explanation: "`total = h` hanya menyimpan harga terakhir. Harus `total = total + h`.",
    },
    {
      kind: "vars",
      code: py(`
a = [3, 8, 5]
besar = 0
jumlah = 0
for n in a:
    jumlah = jumlah + n
    if n > besar:
        besar = n
`),
      vars: ["jumlah", "besar"],
      explanation: "3 + 8 + 5 = 16, dan yang terbesar 8.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya program menampilkan `60`.",
      lines: ["total = 0", "for n in [10, 20, 30]:", "    total = total + n", "print(total)"],
      distractors: ["    total = total * n"],
      explanation: "Siapkan total, loop yang menambah, lalu tampilkan sesudah loop.",
    },
    {
      kind: "choice",
      prompt: '`nilai = "80 90".split()`. Kenapa `sum(nilai)` error?',
      options: ["Isinya teks, bukan angka", "List-nya terlalu pendek", "sum() hanya bisa untuk tiga angka atau lebih", "split() tidak menghasilkan list"],
      answer: 0,
      explanation: "split() menghasilkan `['80', '90']`: teks, bukan angka.",
    },
    {
      kind: "multi",
      prompt: "`a = [4, 9, 2]`. Pilih semua yang menampilkan `9`.",
      options: ["`print(max(a))`", "`print(a[1])`", "`print(sum(a) - 6)`", "`print(len(a))`"],
      answer: [0, 1, 2],
      explanation: "`sum(a)` adalah 15, dikurangi 6 menjadi 9. `len(a)` adalah 3.",
    },
    {
      kind: "write",
      prompt: "Kode awal sudah membaca angka-angka ke list `angka` (baris pertama input = banyaknya angka, lalu angkanya satu per baris). Lanjutkan: tampilkan berapa banyak angka yang lebih dari 50. Untuk 4 angka 60, 30, 75, 51:\n\n```text\n3\n```",
      starter: READ_NUMBERS,
      solution: READ_NUMBERS + py(`
hitung = 0
for a in angka:
    if a > 50:
        hitung = hitung + 1
print(hitung)
`),
      tests: [{ input: "4\n60\n30\n75\n51\n" }, { input: "2\n10\n20\n" }, { input: "3\n50\n51\n100\n", hidden: true }],
      explanation: "Pola menghitung: `hitung = 0` sebelum loop, tambah 1 kalau `a > 50`.",
    },
    {
      kind: "write",
      prompt: "Kode awal sudah membaca angka-angka ke list `angka`, seperti soal sebelumnya. Lanjutkan: buat list berisi angka genap saja, lalu tampilkan. Untuk 5 angka 1, 2, 3, 4, 6:\n\n```text\n[2, 4, 6]\n```",
      starter: READ_NUMBERS,
      solution: READ_NUMBERS + py(`
genap = []
for a in angka:
    if a % 2 == 0:
        genap.append(a)
print(genap)
`),
      tests: [{ input: "5\n1\n2\n3\n4\n6\n" }, { input: "2\n1\n3\n" }, { input: "3\n10\n7\n8\n", hidden: true }],
      explanation: "Menyaring: list kosong, lalu `append()` kalau `a % 2 == 0`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan rata-rata angka-angka yang dibaca, tapi hasilnya salah. Untuk 3 angka 70, 80, 90:\n\n```text\n80.0\n```\n\nPerbaiki programnya.",
      starter: READ_NUMBERS + py(`
for a in angka:
    total = 0
    total = total + a
print(total / len(angka))
`) + "\n",
      solution: READ_NUMBERS + py(`
total = 0
for a in angka:
    total = total + a
print(total / len(angka))
`),
      tests: [{ input: "3\n70\n80\n90\n" }, { input: "2\n5\n6\n" }, { input: "1\n7\n", hidden: true }],
      explanation: "`total = 0` harus di luar loop, sebelum loop dimulai.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Mencari dan Mengurutkan",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Apakah nama seseorang ada di daftar hadir? Di urutan ke berapa? Siapa tiga besar di papan skor? Python punya cara siap pakai untuk semua pertanyaan ini.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `in` dan `not in` untuk memeriksa apakah sebuah isi ada",
      "- `index()` dan `count()`",
      "- `sort()` dan `sorted()` untuk mengurutkan",
      "- `reverse()` untuk membalik urutan"
    ),
    md(
      "## Ada atau tidak: `in`",
      "",
      "Sama seperti pada teks di Bab 7, `in` menghasilkan `True` atau `False`, jadi sangat cocok dipakai di `if`."
    ),
    { kind: "example", code: py(`
hadir = ["Ani", "Budi", "Citra"]
print("Budi" in hadir)
print("Eka" in hadir)
if "Eka" not in hadir:
    print("Eka belum hadir")
`) },
    md(
      "## Posisi dan jumlah: `index()` dan `count()`",
      "",
      "`index(x)` memberikan indeks **pertama** tempat `x` ditemukan. `count(x)` menghitung berapa kali `x` muncul."
    ),
    { kind: "example", code: py(`
skor = [72, 95, 88, 95]
print(skor.index(88))
print(skor.index(95))
print(skor.count(95))
`) },
    { kind: "crash", lead: "`index()` dengan isi yang tidak ada membuat program berhenti. Periksa dulu dengan `in`.", code: py(`
skor = [72, 95, 88]
print(skor.index(100))
`) },
    md(
      "## Mengurutkan: `sort()` dan `sorted()`",
      "",
      "| Cara | List aslinya | Hasilnya |",
      "|---|---|---|",
      "| `a.sort()` | **diubah** menjadi urut | tidak ada (`None`) |",
      "| `sorted(a)` | **tidak** diubah | list baru yang urut |",
      "",
      "Tambahkan `reverse=True` untuk urutan dari besar ke kecil. Teks diurutkan menurut abjad."
    ),
    { kind: "example", code: py(`
skor = [72, 95, 88, 60]
urut = sorted(skor)
print(skor)
print(urut)
skor.sort(reverse=True)
print(skor)
nama = ["Citra", "Ani", "Budi"]
nama.sort()
print(nama)
`) },
    md(
      "## Membalik: `reverse()`",
      "",
      "`reverse()` membalik urutan list apa adanya, **tanpa** mengurutkan."
    ),
    { kind: "example", code: py(`
a = [3, 1, 2]
a.reverse()
print(a)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
skor = [70, 95, 80]
skor.sort()
print(skor[0])
print(skor[-1])
`),
      predict: {
        question: "Apa output program ini?",
        options: ["70\n95", "70\n80", "95\n70", "80\n95"],
        explanation: "Setelah diurutkan, list-nya [70, 80, 95]. Isi pertama terkecil, isi terakhir terbesar.",
      },
      notes: {
        2: "sort() mengubah list-nya langsung menjadi [70, 80, 95].",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Papan skor",
      intro,
      starterCode: py(`
skor = [72, 95, 88, 60, 95]
cari = int(input())
`) + "\n",
      steps: [
        {
          title: "Ada atau tidak",
          instructions: "Periksa apakah skor yang diketik ada di `skor`. Tampilkan **Ada** atau **Tidak ada**. Input langkah ini: 88.",
          stdin: "88\n",
          codeChecks: [{ pattern: "cari\\s+in\\s+skor", message: "Periksa dengan if cari in skor:" }],
          hints: ["if cari in skor:", "Jangan lupa else: untuk Tidak ada."],
          solution: py(`
skor = [72, 95, 88, 60, 95]
cari = int(input())
if cari in skor:
    print("Ada")
else:
    print("Tidak ada")
`),
        },
        {
          title: "Di indeks berapa",
          instructions: "Kalau ada, tampilkan juga indeksnya (di dalam `if`, di bawah `print(\"Ada\")`): **Indeks: 2**.",
          stdin: "88\n",
          codeChecks: [{ pattern: "skor\\.index\\(\\s*cari\\s*\\)", message: "Cari indeksnya dengan skor.index(cari)." }],
          hints: ["print(\"Indeks:\", skor.index(cari))"],
          solution: py(`
skor = [72, 95, 88, 60, 95]
cari = int(input())
if cari in skor:
    print("Ada")
    print("Indeks:", skor.index(cari))
else:
    print("Tidak ada")
`),
        },
        {
          title: "Berapa kali",
          instructions: "Masih di dalam `if`, tampilkan berapa kali skor itu muncul: **Muncul: 2 kali**. Input langkah ini: 95.",
          stdin: "95\n",
          codeChecks: [{ pattern: "skor\\.count\\(\\s*cari\\s*\\)", message: "Hitung dengan skor.count(cari)." }],
          hints: ["print(\"Muncul:\", skor.count(cari), \"kali\")"],
          solution: py(`
skor = [72, 95, 88, 60, 95]
cari = int(input())
if cari in skor:
    print("Ada")
    print("Indeks:", skor.index(cari))
    print("Muncul:", skor.count(cari), "kali")
else:
    print("Tidak ada")
`),
        },
        {
          title: "Urutkan dari besar",
          instructions: "Di bawah `if`/`else` (tanpa indentasi), urutkan `skor` dari besar ke kecil, lalu tampilkan: **Urutan: [95, 95, 88, 72, 60]**.",
          stdin: "95\n",
          codeChecks: [{ pattern: "reverse\\s*=\\s*True", message: "Urutan dari besar: skor.sort(reverse=True)." }],
          hints: ["skor.sort(reverse=True)", "print(\"Urutan:\", skor)"],
          solution: py(`
skor = [72, 95, 88, 60, 95]
cari = int(input())
if cari in skor:
    print("Ada")
    print("Indeks:", skor.index(cari))
    print("Muncul:", skor.count(cari), "kali")
else:
    print("Tidak ada")
skor.sort(reverse=True)
print("Urutan:", skor)
`),
        },
        {
          title: "Tiga besar",
          instructions: "Tampilkan tiga skor teratas dengan slicing: **3 besar: [95, 95, 88]**.",
          stdin: "95\n",
          codeChecks: [{ pattern: "skor\\[\\s*0?\\s*:\\s*3\\s*\\]", message: "Ambil tiga isi pertama dengan skor[:3]." }],
          hints: ["Setelah diurutkan dari besar, tiga besar ada di depan.", "print(\"3 besar:\", skor[:3])"],
          solution: py(`
skor = [72, 95, 88, 60, 95]
cari = int(input())
if cari in skor:
    print("Ada")
    print("Indeks:", skor.index(cari))
    print("Muncul:", skor.count(cari), "kali")
else:
    print("Tidak ada")
skor.sort(reverse=True)
print("Urutan:", skor)
print("3 besar:", skor[:3])
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Menampilkan hasil `sort()`",
      code: py(`
nilai = [70, 90, 80]
print(nilai.sort())
`),
      explain: "Seperti `append()`, `sort()` mengubah list-nya langsung dan hasilnya `None`. Urutkan dulu, baru tampilkan list-nya. Atau pakai `sorted(nilai)`.",
      fix: py(`
nilai = [70, 90, 80]
nilai.sort()
print(nilai)
`),
    },
    {
      kind: "mistake",
      title: "Mengurutkan angka yang masih teks",
      code: py(`
angka = "10 9 100".split()
angka.sort()
print(angka)
`),
      explain: "Isi list ini teks, dan teks diurutkan **huruf demi huruf**: \"10\" dan \"100\" diawali \"1\", jadi datang sebelum \"9\". Supaya urut sebagai angka, isinya harus angka.",
      fix: py(`
angka = [10, 9, 100]
angka.sort()
print(angka)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Daftar hadir",
      task: "Urutkan nama-nama di `hadir` menurut abjad dan tampilkan. Lalu periksa apakah \"Dodi\" ada di daftar dan tampilkan `True` atau `False`.",
      starterCode: py(`
hadir = ["Citra", "Eka", "Ani", "Budi"]
`) + "\n",
      solution: py(`
hadir = ["Citra", "Eka", "Ani", "Budi"]
hadir.sort()
print(hadir)
print("Dodi" in hadir)
`),
    },
    {
      kind: "try",
      title: "Lemparan dadu",
      task: "Hitung berapa kali angka 6 muncul, dan di indeks berapa 6 pertama kali muncul. Tampilkan seperti target.",
      starterCode: py(`
dadu = [3, 6, 2, 6, 1, 6, 4]
`) + "\n",
      solution: py(`
dadu = [3, 6, 2, 6, 1, 6, 4]
print("Angka 6 muncul:", dadu.count(6))
print("Pertama di indeks:", dadu.index(6))
`),
    },
    md(
      "## Ringkasan",
      "",
      "| Cara | Artinya |",
      "|---|---|",
      "| `x in a` / `x not in a` | `True`/`False`: apakah `x` ada |",
      "| `a.index(x)` | indeks pertama `x` (error kalau tidak ada) |",
      "| `a.count(x)` | berapa kali `x` muncul |",
      "| `a.sort()` | urutkan list-nya langsung; `reverse=True` dari besar |",
      "| `sorted(a)` | list baru yang urut; `a` tidak berubah |",
      "| `a.reverse()` | balik urutannya |",
      "",
      "Berikutnya: mengubah teks menjadi list dan sebaliknya dengan `split()` dan `join()`."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
a = [3, 1, 2]
a.sort()
print(a)
`),
      options: ["[1, 2, 3]", "[3, 2, 1]", "[3, 1, 2]", "None"],
      hints: ["sort() mengurutkan dari kecil ke besar."],
      explanation: "List-nya diurutkan langsung menjadi [1, 2, 3].",
    },
    {
      kind: "output",
      code: py(`
print("jeruk" in ["apel", "jeruk"])
`),
      options: ["True", "False", "1", ERROR],
      hints: ["in menghasilkan True atau False."],
      explanation: "\"jeruk\" ada di list, jadi `True`.",
    },
    {
      kind: "output",
      code: py(`
a = ["x", "y", "z"]
print(a.index("z"))
`),
      options: ["2", "3", "1", ERROR],
      hints: ["Indeks dimulai dari 0."],
      explanation: "\"z\" ada di indeks 2.",
    },
    {
      kind: "output",
      code: py(`
a = [5, 3, 5, 5]
print(a.count(5))
`),
      options: ["3", "5", "1", "4"],
      hints: ["Hitung berapa kali angka 5 muncul."],
      explanation: "Angka 5 muncul 3 kali.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `[9, 4, 1]`.",
      code: "a = [4, 9, 1]\na.sort([___])\nprint(a)",
      answers: [["reverse=True", "reverse = True"]],
      hints: ["Urutannya dari besar ke kecil."],
      explanation: "`sort(reverse=True)` mengurutkan dari besar ke kecil.",
    },
    {
      kind: "error",
      code: py(`
a = [1, 2]
print(a.index(5))
`),
      options: ["ValueError", "IndexError", "TypeError", "NameError"],
      hints: ["Apakah 5 ada di list?"],
      explanation: "`index()` dengan isi yang tidak ada membuat `ValueError`.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
a = [30, 10, 20]
b = sorted(a)
print(a)
print(b)
`),
      options: ["[30, 10, 20]\n[10, 20, 30]", "[10, 20, 30]\n[10, 20, 30]", "[30, 10, 20]\n[30, 10, 20]", "None\n[10, 20, 30]"],
      explanation: "`sorted()` membuat list baru yang urut. List `a` tidak berubah.",
    },
    {
      kind: "output",
      code: py(`
a = [2, 8, 5]
print(a.sort())
`),
      options: ["None", "[2, 5, 8]", "[8, 5, 2]", ERROR],
      explanation: "`sort()` tidak memberikan hasil, jadi yang ditampilkan `None`.",
    },
    {
      kind: "output",
      code: py(`
a = ["10", "9", "100"]
a.sort()
print(a)
`),
      options: ["['10', '100', '9']", "['9', '10', '100']", "['100', '10', '9']", ERROR],
      explanation: "Isinya teks, jadi diurutkan huruf demi huruf: semua yang diawali \"1\" datang sebelum \"9\".",
    },
    {
      kind: "typed",
      code: py(`
nama = input().split()
nama.sort()
print(nama[0])
`),
      stdin: "Citra Ani Budi\n",
      explanation: "Setelah diurutkan menurut abjad, isi pertamanya Ani.",
    },
    {
      kind: "output",
      code: py(`
skor = [70, 95, 80]
skor.sort(reverse=True)
print(skor[:2])
`),
      options: ["[95, 80]", "[70, 80]", "[95, 80, 70]", "[70, 95]"],
      explanation: "Urutan dari besar: [95, 80, 70]. Dua isi pertama: [95, 80].",
    },
    {
      kind: "output",
      code: py(`
a = [1, 3, 2]
a.reverse()
print(a)
`),
      options: ["[2, 3, 1]", "[3, 2, 1]", "[1, 2, 3]", "None"],
      explanation: "`reverse()` hanya membalik urutan, tidak mengurutkan.",
    },
    {
      kind: "errorLine",
      code: py(`
a = ["a", "b"]
print(a.index("b"))
print(a.index("c"))
`),
      options: [1, 2, 3],
      explanation: "\"b\" ada (indeks 1). \"c\" tidak ada, jadi error di baris 3.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nilai-nilai dari yang terbesar. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = [70, 90, 80]
nilai = nilai.sort(reverse=True)
print(nilai)
`),
      wrongLine: 2,
      fixed: "nilai.sort(reverse=True)",
      explanation: "Hasil `sort()` adalah `None`. Jangan simpan ke `nilai`, cukup panggil `nilai.sort(reverse=True)`.",
    },
    {
      kind: "multi",
      prompt: "`a = [4, 2, 7]`. Pilih semua yang menampilkan `[2, 4, 7]`.",
      options: ["`print(sorted(a))`", "`a.sort()` lalu `print(a)`", "`print(a.sort())`", "`a.reverse()` lalu `print(a)`"],
      answer: [0, 1],
      explanation: "`print(a.sort())` menampilkan `None`, dan `reverse()` menghasilkan [7, 2, 4].",
    },
    {
      kind: "vars",
      code: py(`
a = [5, 2, 5, 9]
ada = 9 in a
k = a.count(5)
p = a.index(5)
a.sort()
t = a[-1]
`),
      vars: ["ada", "k", "p", "t"],
      explanation: "9 ada (True), 5 muncul 2 kali, pertama di indeks 0. Setelah diurutkan, isi terakhir 9.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris nama (dipisah spasi), lalu menampilkan list nama itu urut menurut abjad. Untuk Citra Ani Budi:\n\n```text\n['Ani', 'Budi', 'Citra']\n```",
      solution: py(`
nama = input().split()
nama.sort()
print(nama)
`),
      tests: [{ input: "Citra Ani Budi\n" }, { input: "Zaki Yusuf\n" }, { input: "Eka Dodi Fajar Ani\n", hidden: true }],
      explanation: "`split()`, lalu `sort()`, lalu tampilkan list-nya.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris nama (dipisah spasi), lalu satu nama yang dicari. Kalau ada, tampilkan urutannya (dihitung mulai dari 1). Kalau tidak ada, tampilkan Tidak ada. Untuk Ani Budi Citra lalu Budi:\n\n```text\n2\n```",
      solution: py(`
daftar = input().split()
cari = input()
if cari in daftar:
    print(daftar.index(cari) + 1)
else:
    print("Tidak ada")
`),
      tests: [{ input: "Ani Budi Citra\nBudi\n" }, { input: "Ani Budi\nEka\n" }, { input: "Ani\nAni\n", hidden: true }],
      explanation: "Periksa dengan `in` dulu supaya `index()` tidak error. Urutan = indeks + 1.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Teks dan List: split() dan join()",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Data sering datang sebagai satu baris teks: `80 65 90`, `Ani,12,7A`, atau tanggal `05/12/2026`. Untuk mengolahnya, potong menjadi list. Setelah selesai, sambung lagi menjadi teks yang rapi.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `split()` dengan pemisah lain, seperti `split(\",\")`",
      "- mengubah hasil `split()` menjadi angka",
      "- `join()`: menyambung list teks menjadi satu teks",
      "- `list(teks)`: memecah teks menjadi huruf-huruf"
    ),
    md(
      "## `split()` dengan pemisah",
      "",
      "Tanpa isi di kurung, `split()` memotong di setiap spasi. Tulis pemisahnya di kurung untuk memotong di tempat lain."
    ),
    { kind: "example", code: py(`
data = "Ani,12,7A"
bagian = data.split(",")
print(bagian)
print(bagian[0])
print("05/12/2026".split("/"))
`) },
    md(
      "## Hasil `split()` selalu teks",
      "",
      "Walaupun yang diketik angka, setiap potongan masih teks. Ubah satu per satu dengan `int()` di dalam loop, lalu simpan di list baru."
    ),
    { kind: "example", code: py(`
teks = input("Nilai-nilai: ")
bagian = teks.split()
angka = []
for b in bagian:
    angka.append(int(b))
print(bagian)
print(angka)
print(sum(angka))
`), stdin: "80 65 90\n" },
    md(
      "## `join()`: kebalikan `split()`",
      "",
      "`pemisah.join(list)` menyambung semua isi list, dengan pemisah di antaranya. Perhatikan urutannya: pemisah ditulis **di depan**, list di dalam kurung."
    ),
    { kind: "example", code: py(`
kata = ["belajar", "python", "itu", "seru"]
print(" ".join(kata))
print("-".join(kata))
print("".join(kata))
`) },
    { kind: "crash", lead: "`join()` hanya bisa menyambung **teks**. List angka membuat program berhenti.", code: py(`
angka = [1, 2, 3]
print("-".join(angka))
`) },
    md(
      "## `list(teks)`: huruf demi huruf",
      "",
      "Kalau perlu setiap huruf sebagai isi list, pakai `list()`."
    ),
    { kind: "example", code: py(`
huruf = list("kopi")
print(huruf)
huruf.reverse()
print("".join(huruf))
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
kalimat = "saya suka python"
kata = kalimat.split()
kata[0] = "aku"
print("-".join(kata))
print(len(kata))
`),
      predict: {
        question: "Apa output program ini?",
        options: ["aku-suka-python\n3", "saya-suka-python\n3", "aku suka python\n3", "aku-suka-python\n16"],
        explanation: "split() menghasilkan 3 kata. Kata pertama diganti aku, lalu disambung dengan tanda -.",
      },
      notes: {
        2: "Teks dipotong di setiap spasi: ['saya', 'suka', 'python'].",
        3: "Isi list boleh diganti.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kalkulator satu baris",
      intro,
      starterCode: py(`
teks = input()
`) + "\n",
      steps: [
        {
          title: "Potong",
          instructions: "Potong teks menjadi list `bagian` dengan `split()`, lalu tampilkan: **['80', '65', '90']**. Input langkah ini: 80 65 90.",
          stdin: "80 65 90\n",
          codeChecks: [{ pattern: "bagian\\s*=\\s*teks\\.split\\(", message: "Buat list dengan bagian = teks.split()." }],
          hints: ["bagian = teks.split()", "print(bagian)"],
          solution: py(`
teks = input()
bagian = teks.split()
print(bagian)
`),
        },
        {
          title: "Jadikan angka",
          instructions: "Buat list `angka` berisi setiap potongan yang sudah diubah dengan `int()`, lalu tampilkan: **[80, 65, 90]**.",
          stdin: "80 65 90\n",
          codeChecks: [
            { pattern: "angka\\.append\\(", message: "Isi list angka dengan angka.append(...)." },
            { pattern: "int\\(", message: "Ubah setiap potongan dengan int()." },
          ],
          hints: ["angka = [] sebelum loop.", "for b in bagian:", "    angka.append(int(b))"],
          solution: py(`
teks = input()
bagian = teks.split()
print(bagian)
angka = []
for b in bagian:
    angka.append(int(b))
print(angka)
`),
        },
        {
          title: "Total",
          instructions: "Tampilkan jumlahnya: **Total: 235**.",
          stdin: "80 65 90\n",
          codeChecks: [{ pattern: "sum\\(\\s*angka\\s*\\)", message: "Jumlahkan dengan sum(angka)." }],
          solution: py(`
teks = input()
bagian = teks.split()
print(bagian)
angka = []
for b in bagian:
    angka.append(int(b))
print(angka)
print("Total:", sum(angka))
`),
        },
        {
          title: "Terbesar",
          instructions: "Tampilkan angka terbesar: **Terbesar: 90**.",
          stdin: "80 65 90\n",
          codeChecks: [{ pattern: "max\\(\\s*angka\\s*\\)", message: "Pakai max(angka)." }],
          solution: py(`
teks = input()
bagian = teks.split()
print(bagian)
angka = []
for b in bagian:
    angka.append(int(b))
print(angka)
print("Total:", sum(angka))
print("Terbesar:", max(angka))
`),
        },
        {
          title: "Tulis sebagai penjumlahan",
          instructions: "Sambung `bagian` dengan `\" + \"` lalu tampilkan bersama totalnya: **80 + 65 + 90 = 235**.",
          stdin: "80 65 90\n",
          codeChecks: [{ pattern: "\\.join\\(\\s*bagian\\s*\\)", message: "Sambung dengan \" + \".join(bagian)." }],
          hints: ["\" + \".join(bagian) menghasilkan \"80 + 65 + 90\".", "print(\" + \".join(bagian), \"=\", sum(angka))"],
          solution: py(`
teks = input()
bagian = teks.split()
print(bagian)
angka = []
for b in bagian:
    angka.append(int(b))
print(angka)
print("Total:", sum(angka))
print("Terbesar:", max(angka))
print(" + ".join(bagian), "=", sum(angka))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa bahwa potongannya masih teks",
      code: py(`
bagian = input("Dua angka: ").split()
print(bagian[0] + bagian[1])
`),
      stdin: "3 5\n",
      explain: "`\"3\" + \"5\"` adalah penyambungan teks, hasilnya `35`. Ubah dulu dengan `int()`.",
      fix: py(`
bagian = input("Dua angka: ").split()
print(int(bagian[0]) + int(bagian[1]))
`),
    },
    {
      kind: "mistake",
      title: "Pemisah yang kurang tepat",
      code: py(`
buah = "apel, jeruk, mangga".split(",")
print(buah)
print("jeruk" in buah)
`),
      explain: "Pemisah di teks ini adalah koma **dan** spasi. Kalau hanya `\",\"`, spasinya ikut di depan kata: `' jeruk'`. Pakai pemisah yang lengkap: `\", \"`.",
      fix: py(`
buah = "apel, jeruk, mangga".split(", ")
print(buah)
print("jeruk" in buah)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Format tanggal",
      task: "Ubah tanggal `05/12/2026` menjadi `2026-12-05`: potong di `/`, balik urutannya, lalu sambung dengan `-`.",
      starterCode: py(`
tanggal = "05/12/2026"
`) + "\n",
      solution: py(`
tanggal = "05/12/2026"
bagian = tanggal.split("/")
bagian.reverse()
print("-".join(bagian))
`),
    },
    {
      kind: "try",
      title: "Hitung kata",
      task: "Tampilkan banyaknya kata di `kalimat`, lalu tampilkan kata-katanya urut abjad, disambung dengan spasi.",
      starterCode: py(`
kalimat = "kucing makan ikan di dapur"
`) + "\n",
      solution: py(`
kalimat = "kucing makan ikan di dapur"
kata = kalimat.split()
print(len(kata))
kata.sort()
print(" ".join(kata))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `teks.split()` memotong di spasi; `teks.split(\",\")` memotong di koma.",
      "- Hasil `split()` selalu **teks**. Ubah ke angka dengan `int()` di dalam loop.",
      "- `pemisah.join(list)` menyambung list teks menjadi satu teks. Isinya harus teks.",
      "- `list(teks)` memecah teks menjadi huruf-huruf.",
      "",
      "Berikutnya: memakai indeks di dalam loop untuk mengolah beberapa list sekaligus."
    ),
  ],
};

const L5_PAIR: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "output",
      code: py(`
print("a,b,c".split(","))
`),
      options: ["['a', 'b', 'c']", "['a,b,c']", "a b c", "['a', ',', 'b', ',', 'c']"],
      hints: ["Teks dipotong di setiap koma.", "Komanya sendiri tidak ikut masuk list."],
      explanation: "Dipotong di setiap koma menjadi tiga teks.",
    },
    {
      kind: "output",
      code: py(`
print("-".join(["01", "12", "2026"]))
`),
      options: ["01-12-2026", "-01-12-2026", "01 12 2026", ERROR],
      hints: ["Pemisah hanya ada di antara isi."],
      explanation: "Isi-isinya disambung dengan - di antaranya.",
    },
    {
      kind: "output",
      code: py(`
bagian = "3 4".split()
print(bagian[0] + bagian[1])
`),
      options: ["34", "7", "3 4", ERROR],
      hints: ["Hasil split() berupa teks atau angka?"],
      explanation: "\"3\" + \"4\" adalah penyambungan teks: 34.",
    },
    {
      kind: "error",
      code: py(`
print(" ".join([1, 2, 3]))
`),
      options: ["TypeError", "ValueError", "IndexError", "NameError"],
      hints: ["join() hanya bisa menyambung teks."],
      explanation: "Isinya angka, jadi `join()` membuat `TypeError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `saya suka kopi`.",
      code: 'kata = ["saya", "suka", "kopi"]\nprint([___].join(kata))',
      answers: [['" "', "' '"]],
      hints: ["Pemisahnya adalah satu spasi.", "Pemisah ditulis sebagai teks, di dalam tanda kutip."],
      explanation: "`\" \".join(kata)` menyambung dengan spasi.",
    },
    {
      kind: "output",
      code: py(`
print(len("aku suka belajar".split()))
`),
      options: ["3", "16", "1", "2"],
      hints: ["len() menghitung isi list hasil split(), bukan huruf."],
      explanation: "split() menghasilkan 3 kata.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
data = "Ani;12;7A".split(";")
print(data[1])
`),
      options: ["12", "Ani", "7A", "Ani;12;7A"],
      explanation: "Dipotong di setiap titik koma: ['Ani', '12', '7A']. Indeks 1 adalah 12.",
    },
    {
      kind: "output",
      code: py(`
a = "1 2 3".split()
total = 0
for x in a:
    total = total + int(x)
print(total)
`),
      options: ["6", "123", "0", ERROR],
      explanation: "Setiap potongan diubah dengan `int()` sebelum dijumlahkan: 1 + 2 + 3 = 6.",
    },
    {
      kind: "typed",
      code: py(`
kata = input().split()
print("_".join(kata))
`),
      stdin: "belajar python itu seru\n",
      explanation: "Kata-katanya disambung dengan garis bawah.",
    },
    {
      kind: "output",
      code: py(`
print("apel, jeruk".split(","))
`),
      options: ["['apel', ' jeruk']", "['apel', 'jeruk']", "['apel,', 'jeruk']", "['apel, jeruk']"],
      explanation: "Hanya dipotong di koma, jadi spasi setelah koma ikut di depan ' jeruk'.",
    },
    {
      kind: "output",
      code: py(`
huruf = list("abc")
print(huruf)
`),
      options: ["['a', 'b', 'c']", "['abc']", "abc", ERROR],
      explanation: "`list()` memecah teks menjadi huruf-huruf.",
    },
    {
      kind: "error",
      code: py(`
angka = "5 x 7".split()
total = 0
for a in angka:
    total = total + int(a)
`),
      options: ["ValueError", "TypeError", "IndexError", "NameError"],
      explanation: "\"x\" tidak bisa diubah menjadi angka dengan `int()`: `ValueError`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menjumlahkan dua angka yang diketik dalam satu baris. Satu baris salah. Baris yang mana?",
      code: py(`
bagian = input().split()
hasil = bagian[0] + bagian[1]
print(hasil)
`),
      stdin: "3 5\n",
      wrongLine: 2,
      fixed: "hasil = int(bagian[0]) + int(bagian[1])",
      explanation: "Potongan hasil `split()` masih teks. Ubah dengan `int()` sebelum dijumlahkan.",
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik `2026-12-05`. Susun barisnya supaya output-nya `05/12/2026`.",
      lines: ['bagian = input().split("-")', "bagian.reverse()", 'print("/".join(bagian))'],
      distractors: ['print(" ".join(bagian))'],
      stdin: "2026-12-05\n",
      explanation: "Potong di -, balik urutannya, lalu sambung dengan /.",
    },
    {
      kind: "vars",
      code: py(`
teks = "7 3 9"
angka = teks.split()
n = len(angka)
pertama = angka[0]
gabung = "".join(angka)
`),
      vars: ["n", "pertama", "gabung"],
      explanation: "Ada 3 potongan, yang pertama 7, dan disambung tanpa pemisah menjadi 739.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua yang menghasilkan `['a', 'b']`.",
      options: ['`"a b".split()`', '`"a,b".split(",")`', '`list("ab")`', '`"ab".split()`'],
      answer: [0, 1, 2],
      explanation: '`"ab".split()` tidak menemukan spasi, jadi hasilnya `[\'ab\']`.',
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris angka yang dipisah spasi, lalu menampilkan jumlahnya. Untuk 3 5 7:\n\n```text\n15\n```",
      solution: py(`
bagian = input().split()
total = 0
for b in bagian:
    total = total + int(b)
print(total)
`),
      tests: [{ input: "3 5 7\n" }, { input: "10\n" }, { input: "1 2 3 4 5\n", hidden: true }],
      explanation: "Potong dengan `split()`, ubah setiap potongan dengan `int()`, lalu jumlahkan.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan kata-kata dalam urutan terbalik, dipisah spasi. Untuk saya suka kopi:\n\n```text\nkopi suka saya\n```\n\nPerbaiki programnya.",
      starter: py(`
kata = input().split()
kata.reverse()
print(kata)
`) + "\n",
      solution: py(`
kata = input().split()
kata.reverse()
print(" ".join(kata))
`),
      tests: [{ input: "saya suka kopi\n" }, { input: "a b\n" }, { input: "satu dua tiga empat\n", hidden: true }],
      explanation: "`print(kata)` menampilkan list-nya. Sambung dulu dengan `\" \".join(kata)`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 6

const L6: LessonSource = {
  title: "6. Mengolah List dengan Indeks",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "`for n in nilai` memberimu isinya, tapi tidak memberitahu **di mana** isi itu berada. Kadang kamu perlu nomornya: untuk nomor urut, untuk mengganti isi di dalam loop, atau untuk mencocokkan dua list, misalnya list nama dan list nilai.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `for i in range(len(a))` untuk melewati setiap indeks",
      "- mengganti isi list di dalam loop",
      "- dua list yang sejajar (indeks yang sama = data orang yang sama)",
      "- mencari **posisi** isi terbesar"
    ),
    md(
      "## `range(len(a))`: semua indeks",
      "",
      "Kalau list berisi 3, `range(len(a))` sama dengan `range(3)`: 0, 1, 2. Tepat semua indeksnya. Isi di indeks itu diambil dengan `a[i]`."
    ),
    { kind: "example", code: py(`
buah = ["apel", "jeruk", "mangga"]
for i in range(len(buah)):
    print(i, buah[i])
`) },
    md(
      "## Nomor urut dan mengganti isi",
      "",
      "Untuk nomor urut yang dimulai dari 1, tampilkan `i + 1`. Dengan indeks, kamu juga bisa mengganti isi list di dalam loop."
    ),
    { kind: "example", code: py(`
harga = [5000, 12000, 8000]
for i in range(len(harga)):
    print(f"{i + 1}. {harga[i]}")
for i in range(len(harga)):
    harga[i] = harga[i] - 1000
print(harga)
`) },
    md(
      "## Dua list yang sejajar",
      "",
      "Nama dan nilai disimpan di dua list. Indeks yang **sama** menunjuk orang yang sama: `nama[1]` dan `nilai[1]` adalah data Budi."
    ),
    { kind: "example", code: py(`
nama = ["Ani", "Budi", "Citra"]
nilai = [85, 70, 92]
for i in range(len(nama)):
    print(nama[i], "mendapat", nilai[i])
`) },
    { kind: "crash", lead: "Kalau list kedua lebih pendek, indeksnya habis di tengah jalan.", code: py(`
nama = ["Ani", "Budi", "Citra"]
nilai = [85, 70]
for i in range(len(nama)):
    print(nama[i], nilai[i])
`) },
    md(
      "## Mencari posisi yang terbesar",
      "",
      "`max(nilai)` memberikan nilai tertinggi, tapi **siapa** pemiliknya? Simpan indeks yang terbaik sejauh ini, lalu bandingkan dengan setiap isi."
    ),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
harga = [5000, 12000, 8000]
termahal = 0
for i in range(len(harga)):
    if harga[i] > harga[termahal]:
        termahal = i
print(termahal)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["1", "12000", "2", "0"],
        explanation: "`termahal` menyimpan indeks, bukan harga. Harga tertinggi (12000) ada di indeks 1.",
      },
      notes: {
        2: "Mulai dengan anggapan: yang pertama (indeks 0) paling mahal.",
        4: "Bandingkan harga di indeks i dengan harga di indeks termahal.",
        5: "Simpan indeksnya, bukan harganya.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rapor kelas",
      intro: GUIDED_TAIL,
      starterCode: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
nilai = [85, 70, 92, 64]
`) + "\n",
      steps: [
        {
          title: "Nomor urut",
          instructions: "Tampilkan setiap nama dengan nomor urutnya, satu per baris: **1. Ani**, **2. Budi**, dan seterusnya.",
          codeChecks: [{ pattern: "range\\(\\s*len\\(\\s*nama\\s*\\)\\s*\\)", message: "Lewati setiap indeks dengan for i in range(len(nama)):" }],
          hints: ["for i in range(len(nama)):", "    print(f\"{i + 1}. {nama[i]}\")"],
          solution: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
nilai = [85, 70, 92, 64]
for i in range(len(nama)):
    print(f"{i + 1}. {nama[i]}")
`),
        },
        {
          title: "Dengan nilainya",
          instructions: "Tambahkan nilai setiap siswa di baris yang sama: **1. Ani: 85**.",
          codeChecks: [{ pattern: "nilai\\[\\s*i\\s*\\]", message: "Nilai siswa ke-i ada di nilai[i]." }],
          hints: ["print(f\"{i + 1}. {nama[i]}: {nilai[i]}\")"],
          solution: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
nilai = [85, 70, 92, 64]
for i in range(len(nama)):
    print(f"{i + 1}. {nama[i]}: {nilai[i]}")
`),
        },
        {
          title: "Tuntas atau remedial",
          instructions: "Tambahkan keterangan di akhir baris: **(Tuntas)** kalau nilainya ≥ 75, selain itu **(Remedial)**. Contoh: **1. Ani: 85 (Tuntas)**.",
          codeChecks: [{ pattern: ">=\\s*75", message: "Tuntas artinya nilai[i] >= 75." }],
          hints: ["Di dalam loop: if nilai[i] >= 75: … else: …", "print(f\"{i + 1}. {nama[i]}: {nilai[i]} (Tuntas)\")"],
          solution: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
nilai = [85, 70, 92, 64]
for i in range(len(nama)):
    if nilai[i] >= 75:
        print(f"{i + 1}. {nama[i]}: {nilai[i]} (Tuntas)")
    else:
        print(f"{i + 1}. {nama[i]}: {nilai[i]} (Remedial)")
`),
        },
        {
          title: "Siswa terbaik",
          instructions: "Di bawah loop, cari **indeks** nilai tertinggi seperti contoh harga termahal, lalu tampilkan namanya: **Terbaik: Citra**.",
          codeChecks: [{ pattern: "nama\\[\\s*\\w+\\s*\\]", message: "Tampilkan nama di indeks terbaik, misalnya nama[terbaik]." }],
          hints: ["terbaik = 0", "for i in range(len(nilai)): if nilai[i] > nilai[terbaik]: terbaik = i", "print(\"Terbaik:\", nama[terbaik])"],
          solution: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
nilai = [85, 70, 92, 64]
for i in range(len(nama)):
    if nilai[i] >= 75:
        print(f"{i + 1}. {nama[i]}: {nilai[i]} (Tuntas)")
    else:
        print(f"{i + 1}. {nama[i]}: {nilai[i]} (Remedial)")
terbaik = 0
for i in range(len(nilai)):
    if nilai[i] > nilai[terbaik]:
        terbaik = i
print("Terbaik:", nama[terbaik])
`),
        },
        {
          title: "Rata-rata kelas",
          instructions: "Terakhir, tampilkan rata-rata kelas: **Rata-rata: 77.75**.",
          codeChecks: [{ pattern: "sum\\(\\s*nilai\\s*\\)", message: "Pakai sum(nilai) / len(nilai)." }],
          solution: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
nilai = [85, 70, 92, 64]
for i in range(len(nama)):
    if nilai[i] >= 75:
        print(f"{i + 1}. {nama[i]}: {nilai[i]} (Tuntas)")
    else:
        print(f"{i + 1}. {nama[i]}: {nilai[i]} (Remedial)")
terbaik = 0
for i in range(len(nilai)):
    if nilai[i] > nilai[terbaik]:
        terbaik = i
print("Terbaik:", nama[terbaik])
print("Rata-rata:", sum(nilai) / len(nilai))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Memakai isi sebagai indeks",
      code: py(`
nama = ["Ani", "Budi"]
nilai = [85, 70]
for n in nama:
    print(n, nilai[n])
`),
      explain: "`n` berisi nama (\"Ani\"), bukan angka. Indeks harus angka. Untuk mencocokkan dua list, lewati indeksnya dengan `range(len(nama))`.",
      fix: py(`
nama = ["Ani", "Budi"]
nilai = [85, 70]
for i in range(len(nama)):
    print(nama[i], nilai[i])
`),
    },
    {
      kind: "mistake",
      title: "`range` yang dimulai dari 1",
      code: py(`
nama = ["Ani", "Budi", "Citra"]
for i in range(1, len(nama)):
    print(f"{i}. {nama[i]}")
`),
      explain: "Indeks dimulai dari 0, jadi `range(1, …)` melewatkan Ani. Biarkan `i` mulai dari 0, dan tampilkan `i + 1` untuk nomor urutnya.",
      fix: py(`
nama = ["Ani", "Budi", "Citra"]
for i in range(len(nama)):
    print(f"{i + 1}. {nama[i]}")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Daftar harga",
      task: "Tampilkan setiap barang dengan harganya, seperti `1. pensil: 2000`.",
      starterCode: py(`
barang = ["pensil", "buku", "penghapus"]
harga = [2000, 5000, 1500]
`) + "\n",
      solution: py(`
barang = ["pensil", "buku", "penghapus"]
harga = [2000, 5000, 1500]
for i in range(len(barang)):
    print(f"{i + 1}. {barang[i]}: {harga[i]}")
`),
    },
    {
      kind: "try",
      title: "Diskon 10%",
      task: "Ganti setiap harga menjadi harga setelah diskon 10% (`harga[i] * 90 // 100`), lalu tampilkan list-nya.",
      starterCode: py(`
harga = [20000, 15000, 50000]
`) + "\n",
      solution: py(`
harga = [20000, 15000, 50000]
for i in range(len(harga)):
    harga[i] = harga[i] * 90 // 100
print(harga)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `for i in range(len(a)):` melewati setiap indeks: 0 sampai `len(a) - 1`. Isinya `a[i]`.",
      "- Nomor urut dari 1: tampilkan `i + 1`.",
      "- Dengan indeks, isi list bisa diganti di dalam loop: `a[i] = …`.",
      "- Dua list sejajar: `nama[i]` dan `nilai[i]` adalah data orang yang sama.",
      "- Posisi terbesar: simpan indeks terbaik, bandingkan dengan setiap `a[i]`.",
      "",
      "## Ringkasan Bab 8",
      "",
      "| Yang mau dilakukan | Caranya |",
      "|---|---|",
      "| membuat list | `[80, 75, 90]`, `[]`, `teks.split()`, `list(teks)` |",
      "| mengambil isi | `a[0]`, `a[-1]`, `a[1:3]`, `len(a)` |",
      "| mengganti isi | `a[1] = 85` |",
      "| menambah | `a.append(x)`, `a.insert(i, x)` |",
      "| menghapus | `a.remove(x)`, `a.pop(i)` |",
      "| memproses semua isi | `for x in a:` atau `for i in range(len(a)):` |",
      "| angka | `sum(a)`, `max(a)`, `min(a)` |",
      "| mencari | `x in a`, `a.index(x)`, `a.count(x)` |",
      "| mengurutkan | `a.sort()`, `sorted(a)`, `reverse=True`, `a.reverse()` |",
      "| teks ↔ list | `teks.split(\",\")`, `\"-\".join(a)` |",
      "",
      "Berikutnya, Bab 9: **Dictionary**, cara menyimpan data dengan nama, bukan nomor."
    ),
  ],
};

const L6_PAIR: PairedLesson = {
  lesson: L6,
  warmup: [
    {
      kind: "output",
      code: py(`
a = ["x", "y"]
for i in range(len(a)):
    print(i, a[i])
`),
      options: ["0 x\n1 y", "1 x\n2 y", "x\ny", "0\n1"],
      hints: ["range(len(a)) sama dengan range(2): 0, 1."],
      explanation: "i berisi 0 lalu 1, dan a[i] isinya.",
    },
    {
      kind: "output",
      code: py(`
nama = ["Ani", "Budi"]
umur = [12, 13]
print(nama[1], umur[1])
`),
      options: ["Budi 13", "Ani 12", "Budi 12", "Ani 13"],
      hints: ["Indeks yang sama di dua list."],
      explanation: "Indeks 1 di kedua list: Budi dan 13.",
    },
    {
      kind: "error",
      code: py(`
a = [1, 2, 3]
for x in a:
    print(a[x])
`),
      options: ["IndexError", "TypeError", "ValueError", "NameError"],
      hints: ["x berisi isinya (1, 2, 3), lalu dipakai sebagai indeks.", "Indeks list ini hanya 0 sampai 2."],
      explanation: "a[1] dan a[2] masih ada, tapi a[3] di luar list: `IndexError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya setiap isi `a` ditampilkan, satu per baris.",
      code: "a = [5, 6, 7]\nfor i in range([___]):\n    print(a[i])",
      answers: [["len(a)", "3"]],
      hints: ["Banyaknya putaran = banyaknya isi list."],
      explanation: "`range(len(a))` melewati indeks 0, 1, 2.",
    },
    {
      kind: "output",
      code: py(`
a = [2, 4, 6]
for i in range(len(a)):
    a[i] = a[i] * 10
print(a)
`),
      options: ["[20, 40, 60]", "[2, 4, 6]", "[0, 10, 20]", ERROR],
      hints: ["Setiap isi diganti dengan dirinya dikali 10."],
      explanation: "Lewat indeks, setiap isi diganti: [20, 40, 60].",
    },
    {
      kind: "choice",
      prompt: "List `a` berisi 5 isi. Nilai apa saja yang dilalui `i` di `for i in range(len(a)):`?",
      options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "isi-isi list a"],
      answer: 0,
      hints: ["range(5) dimulai dari 0 dan berhenti sebelum 5."],
      explanation: "`range(5)` adalah 0 sampai 4: tepat semua indeks list itu.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
harga = [5000, 12000, 8000]
t = 0
for i in range(len(harga)):
    if harga[i] > harga[t]:
        t = i
print(t, harga[t])
`),
      options: ["1 12000", "2 8000", "12000 1", "0 5000"],
      explanation: "`t` menyimpan indeks harga tertinggi, yaitu 1, dan harganya 12000.",
    },
    {
      kind: "typed",
      code: py(`
nama = ["Ani", "Budi", "Citra"]
for i in range(len(nama)):
    if i == 1:
        print(f"{i + 1}. {nama[i]}")
`),
      explanation: "Hanya saat i = 1 yang ditampilkan: nomor 2, nama Budi.",
    },
    {
      kind: "output",
      code: py(`
a = [3, 1, 4]
b = []
for x in a:
    b.append(x * x)
print(b)
`),
      options: ["[9, 1, 16]", "[6, 2, 8]", "[3, 1, 4]", "26"],
      explanation: "Setiap isi dikuadratkan dan ditambahkan ke list baru.",
    },
    {
      kind: "error",
      code: py(`
nama = ["Ani", "Budi"]
for n in nama:
    print(nama[n])
`),
      options: ["TypeError", "IndexError", "NameError", "ValueError"],
      explanation: "`n` berisi teks \"Ani\", dan indeks list tidak boleh teks: `TypeError`.",
    },
    {
      kind: "output",
      code: py(`
nama = ["A", "B", "C"]
nilai = [70, 90]
for i in range(len(nama)):
    print(nama[i], nilai[i])
`),
      options: ["A 70\nB 90\n" + ERROR, "A 70\nB 90", "A 70\nB 90\nC 0", ERROR],
      explanation: "Dua baris pertama tampil, lalu nilai[2] tidak ada dan program berhenti dengan `IndexError`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan semua nama dengan nomor urut mulai dari 1. Satu baris salah. Baris yang mana?",
      code: py(`
nama = ["Ani", "Budi", "Citra"]
for i in range(1, len(nama)):
    print(f"{i + 1}. {nama[i]}")
`),
      wrongLine: 2,
      fixed: "for i in range(len(nama)):",
      explanation: "`range(1, …)` melewatkan indeks 0 (Ani). Indeks harus mulai dari 0.",
    },
    {
      kind: "vars",
      code: py(`
nilai = [60, 85, 75]
naik = 0
for i in range(len(nilai)):
    if nilai[i] >= 75:
        naik = naik + 1
        terakhir = i
`),
      vars: ["naik", "terakhir"],
      explanation: "85 (indeks 1) dan 75 (indeks 2) memenuhi syarat. Yang terakhir di indeks 2.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `[0, 2, 4]`.",
      lines: ["a = [0, 1, 2]", "for i in range(len(a)):", "    a[i] = a[i] * 2", "print(a)"],
      distractors: ["    a[i] = a[i] + 2"],
      explanation: "Setiap isi dikali 2 lewat indeksnya, lalu list ditampilkan sesudah loop.",
    },
    {
      kind: "multi",
      prompt: '`nama = ["Ani", "Budi"]` dan `nilai = [80, 90]`. Pilih semua yang menampilkan `Budi 90`.',
      options: ["`print(nama[1], nilai[1])`", "`print(nama[-1], nilai[-1])`", "`print(nama[1], nilai[0])`", "`print(nama[2], nilai[2])`"],
      answer: [0, 1],
      explanation: "Budi dan 90 sama-sama di indeks 1, yang juga indeks -1 (terakhir).",
    },
    {
      kind: "write",
      prompt: "Kode awal membaca satu baris nama dan satu baris nilai (dipisah spasi) ke list `nama` dan `nilai`. Lanjutkan: tampilkan nama siswa yang nilainya tertinggi. Untuk Ani Budi Citra dan 80 95 70:\n\n```text\nBudi\n```",
      starter: READ_TWO_LISTS,
      solution: READ_TWO_LISTS + py(`
terbaik = 0
for i in range(len(nilai)):
    if nilai[i] > nilai[terbaik]:
        terbaik = i
print(nama[terbaik])
`),
      tests: [{ input: "Ani Budi Citra\n80 95 70\n" }, { input: "Dodi Eka\n60 85\n" }, { input: "Fajar Gita Hana\n99 70 80\n", hidden: true }],
      explanation: "Simpan indeks nilai tertinggi, lalu tampilkan `nama` di indeks itu. Bisa juga `nama[nilai.index(max(nilai))]`.",
    },
    {
      kind: "write",
      prompt: "Kode awal sama seperti soal sebelumnya. Lanjutkan: tampilkan nama setiap siswa yang nilainya minimal 75, satu per baris. Untuk Ani Budi Citra dan 80 95 70:\n\n```text\nAni\nBudi\n```",
      starter: READ_TWO_LISTS,
      solution: READ_TWO_LISTS + py(`
for i in range(len(nama)):
    if nilai[i] >= 75:
        print(nama[i])
`),
      tests: [{ input: "Ani Budi Citra\n80 95 70\n" }, { input: "Dodi Eka\n60 85\n" }, { input: "Fajar\n75\n", hidden: true }],
      explanation: "Lewati indeksnya, periksa `nilai[i]`, tampilkan `nama[i]`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan setiap barang dengan harganya. Untuk pensil buku dan 2000 5000:\n\n```text\npensil: 2000\nbuku: 5000\n```\n\nProgramnya error. Perbaiki.",
      starter: py(`
barang = input().split()
harga = input().split()
for b in barang:
    print(f"{b}: {harga[b]}")
`) + "\n",
      solution: py(`
barang = input().split()
harga = input().split()
for i in range(len(barang)):
    print(f"{barang[i]}: {harga[i]}")
`),
      tests: [{ input: "pensil buku\n2000 5000\n" }, { input: "tas\n90000\n" }, { input: "a b c\n1 2 3\n", hidden: true }],
      explanation: "`b` berisi nama barang, bukan angka. Lewati indeksnya dengan `range(len(barang))`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB8: PyChapter = {
  chapterTitle: "Bab 8: List",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR, L5_PAIR, L6_PAIR],
};
