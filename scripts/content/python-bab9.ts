/**
 * Basic Python, Bab 9: Dictionary (Dec 2026 revamp). Four step-by-step
 * lessons, each with its Pemanasan and Uji pemahaman: making and reading a
 * dictionary, checking/get/deleting, dictionary + loop (items, values), and
 * counting with a dictionary. Comes after Bab 8, so lists, split() and the
 * sum/count/find-the-largest loop patterns are known. Built by
 * scripts/setup-python-chapter.ts 9.
 *
 * input() conventions as in python-bab4.ts: lesson examples may ask with
 * input("…: "), guided steps and quiz programs use bare input(), and try
 * scratchpads have no input at all.
 */
import { GUIDED_TAIL, INPUT_NOTE, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

const intro = GUIDED_TAIL + "\n\n" + INPUT_NOTE;

/** Reads "nama nilai" pairs (a count, then one pair per line) into the dictionary `nilai`. */
const READ_SCORES = py(`
n = int(input())
nilai = {}
for i in range(n):
    bagian = input().split()
    nilai[bagian[0]] = int(bagian[1])
`) + "\n";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Dictionary: Menyimpan Data dengan Nama",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Di list, setiap isi punya **nomor**: `data[0]`, `data[1]`. Tapi coba tebak, di `data = [\"Ani\", 12, \"7A\"]`, apa arti `data[2]`? Kamu harus ingat urutannya. **Dictionary** memberi setiap isi sebuah **nama**, sehingga kamu cukup menulis `siswa[\"kelas\"]`.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membuat dictionary dengan kurung kurawal `{ }`",
      "- mengambil isi dengan **kunci**: `siswa[\"nama\"]`",
      "- menambah dan mengganti isi",
      "- error yang muncul kalau kuncinya tidak ada: `KeyError`"
    ),
    md(
      "## Kunci dan nilai",
      "",
      "Dictionary berisi pasangan **kunci: nilai**, dipisah koma. Seperti kamus: kamu mencari kata (kunci) untuk mendapat artinya (nilai).",
      "",
      "| Kunci | \"nama\" | \"umur\" | \"kelas\" |",
      "|---|---|---|---|",
      "| Nilai | \"Ani\" | 12 | \"7A\" |"
    ),
    { kind: "example", code: py(`
siswa = {"nama": "Ani", "umur": 12, "kelas": "7A"}
print(siswa)
print(siswa["nama"])
print(siswa["umur"] + 1)
print(len(siswa))
`) },
    md(
      "## Menambah dan mengganti",
      "",
      "Caranya sama: `d[kunci] = nilai`. Kalau kuncinya **belum ada**, pasangan baru ditambahkan. Kalau **sudah ada**, nilainya diganti. Dictionary kosong ditulis `{}`."
    ),
    { kind: "example", code: py(`
harga = {"pensil": 2000, "buku": 5000}
harga["penghapus"] = 1500
harga["buku"] = 6000
print(harga)
kosong = {}
print(len(kosong))
`) },
    md(
      "## Kunci yang tidak ada",
      "",
      "Meminta kunci yang tidak ada membuat program berhenti dengan `KeyError`. Huruf besar-kecil juga berpengaruh: `\"Buku\"` berbeda dengan `\"buku\"`."
    ),
    { kind: "crash", code: py(`
harga = {"pensil": 2000, "buku": 5000}
print(harga["tas"])
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
stok = {"apel": 5, "jeruk": 3}
stok["apel"] = stok["apel"] - 2
stok["mangga"] = 4
print(stok)
print(len(stok))
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "{'apel': 3, 'jeruk': 3, 'mangga': 4}\n3",
          "{'apel': 5, 'jeruk': 3, 'mangga': 4}\n3",
          "{'apel': 3, 'jeruk': 3, 'mangga': 4}\n2",
          "{'apel': 3, 'jeruk': 3}\n2",
        ],
        explanation: "Nilai apel diganti 5 - 2 = 3. Kunci mangga belum ada, jadi ditambahkan. Sekarang ada 3 pasangan.",
      },
      notes: {
        2: "Ambil nilai lama, kurangi 2, simpan lagi di kunci yang sama.",
        3: "Kunci baru: pasangan ditambahkan di belakang.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kartu siswa",
      intro,
      starterCode: py(`
siswa = {}
`) + "\n",
      steps: [
        {
          title: "Nama",
          instructions: "Simpan nama dari `input()` dengan kunci `\"nama\"`, lalu tampilkan dictionary-nya: **{'nama': 'Ani'}**. Input langkah ini: Ani.",
          stdin: "Ani\n",
          codeChecks: [{ pattern: "siswa\\[\\s*[\"']nama[\"']\\s*\\]\\s*=", message: "Simpan dengan siswa[\"nama\"] = input()." }],
          hints: ["siswa[\"nama\"] = input()", "Lalu print(siswa)"],
          solution: py(`
siswa = {}
siswa["nama"] = input()
print(siswa)
`),
        },
        {
          title: "Umur",
          instructions: "Sebelum `print`, simpan umur dari `input()` sebagai angka dengan kunci `\"umur\"`: **{'nama': 'Ani', 'umur': 12}**. Input langkah ini: Ani, 12.",
          stdin: "Ani\n12\n",
          codeChecks: [{ pattern: "siswa\\[\\s*[\"']umur[\"']\\s*\\]\\s*=\\s*int\\(", message: "Simpan umur sebagai angka: siswa[\"umur\"] = int(input())." }],
          hints: ["siswa[\"umur\"] = int(input())"],
          solution: py(`
siswa = {}
siswa["nama"] = input()
siswa["umur"] = int(input())
print(siswa)
`),
        },
        {
          title: "Kelas",
          instructions: "Tambahkan kunci `\"kelas\"` dengan nilai `\"7A\"` (juga sebelum `print`): **{'nama': 'Ani', 'umur': 12, 'kelas': '7A'}**.",
          stdin: "Ani\n12\n",
          codeChecks: [{ pattern: "siswa\\[\\s*[\"']kelas[\"']\\s*\\]\\s*=", message: "Tambahkan dengan siswa[\"kelas\"] = \"7A\"." }],
          solution: py(`
siswa = {}
siswa["nama"] = input()
siswa["umur"] = int(input())
siswa["kelas"] = "7A"
print(siswa)
`),
        },
        {
          title: "Sapaan",
          instructions: "Di bawah `print(siswa)`, ambil nama dan kelas dari dictionary: **Halo Ani dari kelas 7A**.",
          stdin: "Ani\n12\n",
          codeChecks: [{ pattern: "siswa\\[\\s*[\"']kelas[\"']\\s*\\]\\s*\\)", message: "Ambil kelasnya dengan siswa[\"kelas\"]." }],
          hints: ["print(\"Halo\", siswa[\"nama\"], \"dari kelas\", siswa[\"kelas\"])"],
          solution: py(`
siswa = {}
siswa["nama"] = input()
siswa["umur"] = int(input())
siswa["kelas"] = "7A"
print(siswa)
print("Halo", siswa["nama"], "dari kelas", siswa["kelas"])
`),
        },
        {
          title: "Tahun depan",
          instructions: "Tambah umur di dictionary dengan 1, lalu tampilkan: **Tahun depan: 13**.",
          stdin: "Ani\n12\n",
          codeChecks: [{ pattern: "siswa\\[\\s*[\"']umur[\"']\\s*\\]\\s*=\\s*siswa\\[\\s*[\"']umur[\"']\\s*\\]\\s*\\+\\s*1", message: "Ganti nilainya: siswa[\"umur\"] = siswa[\"umur\"] + 1." }],
          hints: ["siswa[\"umur\"] = siswa[\"umur\"] + 1", "print(\"Tahun depan:\", siswa[\"umur\"])"],
          solution: py(`
siswa = {}
siswa["nama"] = input()
siswa["umur"] = int(input())
siswa["kelas"] = "7A"
print(siswa)
print("Halo", siswa["nama"], "dari kelas", siswa["kelas"])
siswa["umur"] = siswa["umur"] + 1
print("Tahun depan:", siswa["umur"])
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Memakai nomor seperti di list",
      code: py(`
siswa = {"nama": "Ani", "umur": 12}
print(siswa[0])
`),
      explain: "Dictionary tidak memakai nomor urut. `siswa[0]` mencari **kunci** 0, yang tidak ada. Pakai kuncinya.",
      fix: py(`
siswa = {"nama": "Ani", "umur": 12}
print(siswa["nama"])
`),
    },
    {
      kind: "mistake",
      title: "Lupa tanda kutip pada kunci",
      code: py(`
siswa = {"nama": "Ani", "umur": 12}
print(siswa[nama])
`),
      explain: "Tanpa tanda kutip, Python mencari **variabel** bernama `nama`, yang tidak ada. Kuncinya adalah teks, jadi tulis `\"nama\"`.",
      fix: py(`
siswa = {"nama": "Ani", "umur": 12}
print(siswa["nama"])
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Data buku",
      task: "Tampilkan judul dan penulis buku dari dictionary `buku`, seperti target.",
      starterCode: py(`
buku = {"judul": "Laskar Pelangi", "penulis": "Andrea Hirata", "halaman": 529}
`) + "\n",
      solution: py(`
buku = {"judul": "Laskar Pelangi", "penulis": "Andrea Hirata", "halaman": 529}
print("Judul:", buku["judul"])
print("Penulis:", buku["penulis"])
`),
    },
    {
      kind: "try",
      title: "Harga naik",
      task: "Harga kopi naik 2000, dan ada menu baru: teh seharga 5000. Ubah dictionary-nya, lalu tampilkan.",
      starterCode: py(`
menu = {"kopi": 8000, "roti": 6000}
`) + "\n",
      solution: py(`
menu = {"kopi": 8000, "roti": 6000}
menu["kopi"] = menu["kopi"] + 2000
menu["teh"] = 5000
print(menu)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Dictionary menyimpan pasangan **kunci: nilai**: `{\"nama\": \"Ani\", \"umur\": 12}`. Kosong: `{}`.",
      "- Ambil nilai dengan kuncinya: `siswa[\"nama\"]`, bukan dengan nomor.",
      "- `d[kunci] = nilai` menambah pasangan baru, atau mengganti nilai kalau kuncinya sudah ada.",
      "- `len(d)` menghitung banyaknya pasangan.",
      "- Kunci yang tidak ada → `KeyError`.",
      "",
      "Berikutnya: memeriksa kunci sebelum dipakai, dan menghapus pasangan."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
siswa = {"nama": "Budi", "umur": 13}
print(siswa["nama"])
`),
      options: ["Budi", "nama", "13", ERROR],
      hints: ["Kunci \"nama\" berpasangan dengan nilai apa?"],
      explanation: "Kunci \"nama\" berisi \"Budi\".",
    },
    {
      kind: "output",
      code: py(`
harga = {"teh": 5000, "kopi": 8000}
print(len(harga))
`),
      options: ["2", "4", "13000", "1"],
      hints: ["len() menghitung banyaknya pasangan."],
      explanation: "Ada 2 pasangan kunci: nilai.",
    },
    {
      kind: "output",
      code: py(`
d = {"a": 1}
d["b"] = 2
print(d)
`),
      options: ["{'a': 1, 'b': 2}", "{'a': 1}", "{'b': 2}", ERROR],
      hints: ["Kunci \"b\" belum ada sebelumnya."],
      explanation: "Kunci baru, jadi pasangan 'b': 2 ditambahkan.",
    },
    {
      kind: "error",
      code: py(`
d = {"a": 1, "b": 2}
print(d["c"])
`),
      options: ["KeyError", "IndexError", "NameError", "ValueError"],
      hints: ["Apakah kunci \"c\" ada?"],
      explanation: "Kunci yang tidak ada membuat `KeyError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `7A`.",
      code: 'siswa = {"nama": "Ani", "kelas": "7A"}\nprint(siswa[[___]])',
      answers: [['"kelas"', "'kelas'"]],
      hints: ["Tulis kuncinya, lengkap dengan tanda kutip."],
      explanation: "`siswa[\"kelas\"]` berisi \"7A\".",
    },
    {
      kind: "output",
      code: py(`
d = {"x": 10}
d["x"] = 20
print(d)
`),
      options: ["{'x': 20}", "{'x': 10, 'x': 20}", "{'x': 10}", "{'x': 30}"],
      hints: ["Kunci \"x\" sudah ada."],
      explanation: "Kunci yang sudah ada: nilainya diganti. Setiap kunci hanya ada satu kali.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = {"Ani": 85, "Budi": 70}
print(nilai["Budi"] + nilai["Ani"])
`),
      options: ["155", "BudiAni", "70 85", ERROR],
      explanation: "70 + 85 = 155.",
    },
    {
      kind: "output",
      code: py(`
stok = {"pensil": 10}
stok["pensil"] = stok["pensil"] - 3
stok["buku"] = 5
print(stok)
`),
      options: ["{'pensil': 7, 'buku': 5}", "{'pensil': 10, 'buku': 5}", "{'buku': 5, 'pensil': 7}", "{'pensil': 7}"],
      explanation: "Nilai pensil menjadi 7, lalu kunci baru buku ditambahkan di belakang.",
    },
    {
      kind: "typed",
      code: py(`
kota = {"JKT": "Jakarta", "BDG": "Bandung", "SBY": "Surabaya"}
kode = input()
print(kota[kode])
`),
      stdin: "BDG\n",
      explanation: "Kunci BDG berpasangan dengan Bandung.",
    },
    {
      kind: "error",
      code: py(`
siswa = {"nama": "Ani"}
print(siswa[0])
`),
      options: ["KeyError", "IndexError", "TypeError", "NameError"],
      explanation: "Dictionary tidak memakai nomor urut: kunci 0 tidak ada, jadi `KeyError`.",
    },
    {
      kind: "errorLine",
      code: py(`
d = {"Buku": 5000}
d["buku"] = 6000
print(d["Buku"])
print(d["BUKU"])
`),
      options: [1, 2, 3, 4],
      explanation: "\"Buku\" dan \"buku\" sama-sama ada, tapi \"BUKU\" tidak. Huruf besar-kecil berpengaruh, jadi error di baris 4.",
    },
    {
      kind: "vars",
      code: py(`
d = {"a": 3, "b": 5}
d["a"] = d["a"] + d["b"]
d["c"] = 1
x = d["a"]
n = len(d)
`),
      vars: ["x", "n"],
      explanation: "a menjadi 3 + 5 = 8, lalu kunci c ditambahkan, jadi ada 3 pasangan.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan umur siswa. Satu baris salah. Baris yang mana?",
      code: py(`
siswa = {"nama": "Ani", "umur": 12}
umur = siswa[umur]
print(umur)
`),
      wrongLine: 2,
      fixed: 'umur = siswa["umur"]',
      explanation: "Kuncinya teks, jadi harus ditulis dengan tanda kutip: `siswa[\"umur\"]`.",
    },
    {
      kind: "choice",
      prompt: "Kapan dictionary lebih cocok daripada list?",
      options: [
        "Saat setiap isi lebih mudah dikenali dengan nama daripada dengan nomor urut",
        "Saat isinya harus diurutkan",
        "Saat isinya hanya angka",
        "Saat isinya lebih dari 10",
      ],
      answer: 0,
      explanation: "`siswa[\"kelas\"]` lebih jelas daripada `data[2]`.",
    },
    {
      kind: "multi",
      prompt: '`harga = {"teh": 5000}`. Pilih semua yang membuat `harga` berisi `{\'teh\': 6000}`.',
      options: ['`harga["teh"] = 6000`', '`harga["teh"] = harga["teh"] + 1000`', '`harga["Teh"] = 6000`', '`harga = {"teh": 6000}`'],
      answer: [0, 1, 3],
      explanation: '`harga["Teh"]` membuat kunci baru (T besar), jadi teh tetap 5000.',
    },
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary `harga`. Lanjutkan: baca nama barang dan jumlahnya (satu per baris), lalu tampilkan total harganya. Untuk buku dan 3:\n\n```text\n15000\n```",
      starter: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
`) + "\n",
      solution: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
barang = input()
jumlah = int(input())
print(harga[barang] * jumlah)
`),
      tests: [{ input: "buku\n3\n" }, { input: "pensil\n1\n" }, { input: "penghapus\n4\n", hidden: true }],
      explanation: "Ambil harga dengan `harga[barang]`, lalu kalikan dengan jumlahnya.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menambah poin pemain yang namanya diketik sebanyak 10, lalu menampilkan dictionary-nya. Untuk Ani:\n\n```text\n{'Ani': 60, 'Budi': 45}\n```\n\nPerbaiki programnya.",
      starter: py(`
poin = {"Ani": 50, "Budi": 45}
nama = input()
poin["nama"] = poin["nama"] + 10
print(poin)
`) + "\n",
      solution: py(`
poin = {"Ani": 50, "Budi": 45}
nama = input()
poin[nama] = poin[nama] + 10
print(poin)
`),
      tests: [{ input: "Ani\n" }, { input: "Budi\n" }],
      explanation: "Kuncinya adalah isi variabel `nama`, jadi tanpa tanda kutip: `poin[nama]`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca nama, lalu kota. Simpan di dictionary dengan kunci \"nama\" dan \"kota\", lalu tampilkan dictionary-nya. Untuk Sari dan Medan:\n\n```text\n{'nama': 'Sari', 'kota': 'Medan'}\n```",
      solution: py(`
data = {}
data["nama"] = input()
data["kota"] = input()
print(data)
`),
      tests: [{ input: "Sari\nMedan\n" }, { input: "Budi\nBogor\n" }, { input: "Eka\nPalu\n", hidden: true }],
      explanation: "Mulai dari `{}`, lalu tambahkan dua pasangan.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Memeriksa, Mengambil dengan Aman, dan Menghapus",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Kalau pengguna mengetik kunci yang tidak ada, program langsung berhenti dengan `KeyError`. Program yang baik memeriksa dulu, atau mengambil dengan cara yang aman.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `in` untuk memeriksa apakah sebuah **kunci** ada",
      "- `get()` untuk mengambil tanpa error",
      "- `del` dan `pop()` untuk menghapus pasangan"
    ),
    md(
      "## `in`: apakah kuncinya ada?",
      "",
      "`in` pada dictionary memeriksa **kunci**, bukan nilai."
    ),
    { kind: "example", code: py(`
nilai = {"Ani": 85, "Budi": 70}
print("Ani" in nilai)
print("Citra" in nilai)
print(85 in nilai)
nama = input("Nama: ")
if nama in nilai:
    print("Nilai", nama, "adalah", nilai[nama])
else:
    print(nama, "belum punya nilai")
`), stdin: "Citra\n" },
    md(
      "## `get()`: mengambil dengan aman",
      "",
      "`d.get(kunci)` memberikan nilainya kalau ada, dan `None` kalau tidak ada, **tanpa error**. `d.get(kunci, cadangan)` memberikan nilai cadangan kalau kuncinya tidak ada."
    ),
    { kind: "example", code: py(`
nilai = {"Ani": 85, "Budi": 70}
print(nilai.get("Ani"))
print(nilai.get("Citra"))
print(nilai.get("Citra", 0))
`) },
    md(
      "## Menghapus: `del` dan `pop()`",
      "",
      "`del d[kunci]` menghapus pasangannya. `d.pop(kunci)` juga menghapus, sekaligus **memberikan** nilainya."
    ),
    { kind: "example", code: py(`
stok = {"pensil": 10, "buku": 4, "tas": 2}
del stok["tas"]
print(stok)
sisa = stok.pop("buku")
print(sisa)
print(stok)
`) },
    { kind: "crash", lead: "Menghapus kunci yang tidak ada juga membuat `KeyError`.", code: py(`
stok = {"pensil": 10}
del stok["buku"]
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
stok = {"pensil": 10, "buku": 4}
barang = "buku"
if barang in stok:
    stok[barang] = stok[barang] - 1
print(stok.get("tas", 0))
print(stok)
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "0\n{'pensil': 10, 'buku': 3}",
          "None\n{'pensil': 10, 'buku': 3}",
          "0\n{'pensil': 10, 'buku': 4}",
          "0\n{'pensil': 9, 'buku': 4}",
        ],
        explanation: "buku ada, jadi stoknya berkurang menjadi 3. tas tidak ada, jadi `get` memberikan cadangannya: 0.",
      },
      notes: {
        3: "Periksa dulu supaya stok[barang] tidak error.",
        5: "Kunci tas tidak ada: get memberikan 0, bukan error.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kasir toko",
      intro,
      starterCode: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
barang = input()
`) + "\n",
      steps: [
        {
          title: "Dijual atau tidak",
          instructions: "Kalau `barang` ada di `harga`, tampilkan **Harga: 5000**. Kalau tidak ada, tampilkan **Tidak dijual**. Input langkah ini: buku.",
          stdin: "buku\n",
          codeChecks: [{ pattern: "barang\\s+in\\s+harga", message: "Periksa dulu dengan if barang in harga:" }],
          hints: ["if barang in harga:", "    print(\"Harga:\", harga[barang])", "else: print(\"Tidak dijual\")"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
barang = input()
if barang in harga:
    print("Harga:", harga[barang])
else:
    print("Tidak dijual")
`),
        },
        {
          title: "Total belanja",
          instructions: "Di bawah `barang = input()`, baca jumlahnya: `jumlah = int(input())`. Di dalam `if`, tampilkan juga **Total: 15000**. Input langkah ini: buku, 3.",
          stdin: "buku\n3\n",
          codeChecks: [{ pattern: "jumlah\\s*=\\s*int\\(\\s*input\\(\\s*\\)\\s*\\)", message: "Baca jumlah dengan jumlah = int(input())." }],
          hints: ["print(\"Total:\", harga[barang] * jumlah)"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
barang = input()
jumlah = int(input())
if barang in harga:
    print("Harga:", harga[barang])
    print("Total:", harga[barang] * jumlah)
else:
    print("Tidak dijual")
`),
        },
        {
          title: "Barang baru",
          instructions: "Toko mulai menjual spidol seharga 8000. Tambahkan ke `harga` tepat di bawah baris dictionary-nya. Input langkah ini: spidol, 2.",
          stdin: "spidol\n2\n",
          codeChecks: [{ pattern: "harga\\[\\s*[\"']spidol[\"']\\s*\\]\\s*=\\s*8000", message: "Tambahkan dengan harga[\"spidol\"] = 8000." }],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
harga["spidol"] = 8000
barang = input()
jumlah = int(input())
if barang in harga:
    print("Harga:", harga[barang])
    print("Total:", harga[barang] * jumlah)
else:
    print("Tidak dijual")
`),
        },
        {
          title: "Harga tas",
          instructions: "Di bagian paling bawah (tanpa indentasi), tampilkan harga tas dengan `get()` dan cadangan 0: **Harga tas: 0**.",
          stdin: "spidol\n2\n",
          codeChecks: [{ pattern: "harga\\.get\\(\\s*[\"']tas[\"']\\s*,\\s*0\\s*\\)", message: "Pakai harga.get(\"tas\", 0)." }],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
harga["spidol"] = 8000
barang = input()
jumlah = int(input())
if barang in harga:
    print("Harga:", harga[barang])
    print("Total:", harga[barang] * jumlah)
else:
    print("Tidak dijual")
print("Harga tas:", harga.get("tas", 0))
`),
        },
        {
          title: "Stop jual penghapus",
          instructions: "Hapus `\"penghapus\"` dari `harga` dengan `del`, lalu tampilkan banyaknya barang yang masih dijual: **Barang dijual: 3**.",
          stdin: "spidol\n2\n",
          codeChecks: [{ pattern: "del\\s+harga\\[", message: "Hapus dengan del harga[\"penghapus\"]." }],
          hints: ["del harga[\"penghapus\"]", "print(\"Barang dijual:\", len(harga))"],
          solution: py(`
harga = {"pensil": 2000, "buku": 5000, "penghapus": 1500}
harga["spidol"] = 8000
barang = input()
jumlah = int(input())
if barang in harga:
    print("Harga:", harga[barang])
    print("Total:", harga[barang] * jumlah)
else:
    print("Tidak dijual")
print("Harga tas:", harga.get("tas", 0))
del harga["penghapus"]
print("Barang dijual:", len(harga))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Mengira `in` memeriksa nilai",
      code: py(`
nilai = {"Ani": 85, "Budi": 70}
if 85 in nilai:
    print("Ada yang mendapat 85")
else:
    print("Tidak ada yang mendapat 85")
`),
      explain: "`in` hanya memeriksa **kunci** (Ani, Budi). Untuk memeriksa nilai, pakai `nilai.values()`, yang dibahas lebih lengkap di sesi berikutnya.",
      fix: py(`
nilai = {"Ani": 85, "Budi": 70}
if 85 in nilai.values():
    print("Ada yang mendapat 85")
else:
    print("Tidak ada yang mendapat 85")
`),
    },
    {
      kind: "mistake",
      title: "`get()` tanpa cadangan lalu dihitung",
      code: py(`
poin = {"Ani": 50}
poin["Budi"] = poin.get("Budi") + 10
print(poin)
`),
      explain: "Kunci Budi belum ada, jadi `get(\"Budi\")` memberikan `None`, dan `None + 10` error. Beri cadangan 0: `get(\"Budi\", 0)`.",
      fix: py(`
poin = {"Ani": 50}
poin["Budi"] = poin.get("Budi", 0) + 10
print(poin)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Cari nomor telepon",
      task: "Tampilkan nomor Budi, lalu nomor Eka dengan `get()` dan cadangan \"tidak ada\".",
      starterCode: py(`
telepon = {"Ani": "0812", "Budi": "0813", "Citra": "0814"}
`) + "\n",
      solution: py(`
telepon = {"Ani": "0812", "Budi": "0813", "Citra": "0814"}
print(telepon["Budi"])
print(telepon.get("Eka", "tidak ada"))
`),
    },
    {
      kind: "try",
      title: "Pindah kelas",
      task: "Citra pindah sekolah. Hapus Citra dari `kelas` dengan `pop()`, tampilkan kelas lamanya, lalu tampilkan dictionary-nya.",
      starterCode: py(`
kelas = {"Ani": "7A", "Budi": "7B", "Citra": "7A"}
`) + "\n",
      solution: py(`
kelas = {"Ani": "7A", "Budi": "7B", "Citra": "7A"}
lama = kelas.pop("Citra")
print(lama)
print(kelas)
`),
    },
    md(
      "## Ringkasan",
      "",
      "| Cara | Artinya |",
      "|---|---|",
      "| `k in d` | `True`/`False`: apakah **kunci** `k` ada |",
      "| `d.get(k)` | nilainya, atau `None` kalau tidak ada |",
      "| `d.get(k, c)` | nilainya, atau cadangan `c` kalau tidak ada |",
      "| `del d[k]` | hapus pasangan (error kalau tidak ada) |",
      "| `d.pop(k)` | hapus pasangan dan berikan nilainya |",
      "",
      "Berikutnya: memproses semua pasangan dengan `for`."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2}
print("b" in d)
`),
      options: ["True", "False", "2", ERROR],
      hints: ["in memeriksa kunci."],
      explanation: "Kunci \"b\" ada, jadi `True`.",
    },
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2}
print(2 in d)
`),
      options: ["False", "True", "b", ERROR],
      hints: ["in memeriksa kunci, bukan nilai.", "Kuncinya hanya \"a\" dan \"b\"."],
      explanation: "2 adalah nilai, bukan kunci, jadi `False`.",
    },
    {
      kind: "output",
      code: py(`
d = {"x": 5}
print(d.get("y", 0))
`),
      options: ["0", "None", "5", ERROR],
      hints: ["Kunci y tidak ada, jadi get memberikan cadangannya."],
      explanation: "Kunci y tidak ada, jadi hasilnya cadangan 0.",
    },
    {
      kind: "output",
      code: py(`
d = {"x": 5, "y": 7}
del d["x"]
print(d)
`),
      options: ["{'y': 7}", "{'x': 5}", "{'x': 5, 'y': 7}", ERROR],
      hints: ["del menghapus pasangan dengan kunci itu."],
      explanation: "Pasangan x dihapus.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program tidak error dan menampilkan `Tidak ada`.",
      code: 'nilai = {"Ani": 85}\nif "Budi" [___] nilai:\n    print(nilai["Budi"])\nelse:\n    print("Tidak ada")',
      answers: [["in"]],
      hints: ["Periksa dulu apakah kunci Budi ada."],
      explanation: "`\"Budi\" in nilai` bernilai False, jadi bagian `else` yang dijalankan.",
    },
    {
      kind: "error",
      code: py(`
d = {"a": 1}
del d["b"]
`),
      options: ["KeyError", "IndexError", "NameError", "TypeError"],
      hints: ["Apakah kunci b ada?"],
      explanation: "Menghapus kunci yang tidak ada membuat `KeyError`.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = {"Ani": 85}
print(nilai.get("Budi"))
`),
      options: ["None", "0", "Budi", ERROR],
      explanation: "Tanpa cadangan, `get()` memberikan `None` untuk kunci yang tidak ada.",
    },
    {
      kind: "output",
      code: py(`
stok = {"pensil": 10, "buku": 4}
x = stok.pop("pensil")
print(x, len(stok))
`),
      options: ["10 1", "pensil 1", "10 2", "4 1"],
      explanation: "`pop()` memberikan nilai pensil (10) dan menghapus pasangannya, jadi tersisa 1.",
    },
    {
      kind: "typed",
      code: py(`
nilai = {"Ani": 85, "Budi": 70}
nama = input()
print(nilai.get(nama, "belum ada"))
`),
      stdin: "Citra\n",
      explanation: "Citra tidak ada, jadi yang ditampilkan cadangannya: belum ada.",
    },
    {
      kind: "output",
      code: py(`
poin = {"Ani": 3}
poin["Ani"] = poin.get("Ani", 0) + 1
poin["Budi"] = poin.get("Budi", 0) + 1
print(poin)
`),
      options: ["{'Ani': 4, 'Budi': 1}", "{'Ani': 1, 'Budi': 1}", "{'Ani': 4}", ERROR],
      explanation: "Ani sudah ada: 3 + 1 = 4. Budi belum ada: 0 + 1 = 1.",
    },
    {
      kind: "error",
      code: py(`
poin = {"Ani": 3}
poin["Budi"] = poin.get("Budi") + 1
`),
      options: ["TypeError", "KeyError", "NameError", "ValueError"],
      explanation: "`get(\"Budi\")` memberikan `None`, dan `None + 1` membuat `TypeError`.",
    },
    {
      kind: "errorLine",
      code: py(`
d = {"a": 1, "b": 2}
print(d.get("c"))
del d["a"]
print(d["a"])
`),
      options: [1, 2, 3, 4],
      explanation: "`get` tidak pernah error. Setelah a dihapus di baris 3, `d[\"a\"]` di baris 4 error.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nilai siswa yang namanya diketik, atau Tidak ada. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = {"Ani": 85, "Budi": 70}
nama = input()
if nama in nilai.values():
    print(nilai[nama])
else:
    print("Tidak ada")
`),
      stdin: "Ani\n",
      wrongLine: 3,
      fixed: "if nama in nilai:",
      explanation: "Nama adalah kunci, jadi periksa dengan `nama in nilai`. `values()` berisi nilai-nilainya (85, 70).",
    },
    {
      kind: "order",
      prompt: "Pengguna mengetik `buku`. Susun barisnya supaya output-nya:\n\n```text\n4\n{'pensil': 10, 'buku': 1}\n```",
      lines: ['stok = {"pensil": 10, "buku": 4}', "print(stok.pop(input()))", 'stok["buku"] = 1', "print(stok)"],
      distractors: ['print(stok["pensil"])'],
      stdin: "buku\n",
      explanation: "`pop()` menampilkan nilai buku (4) sekaligus menghapusnya. Lalu buku ditambahkan lagi dengan nilai 1, di belakang pensil.",
    },
    {
      kind: "multi",
      prompt: '`d = {"a": 1}`. Pilih semua yang TIDAK membuat error.',
      options: ['`print(d.get("z"))`', '`print("z" in d)`', '`print(d["z"])`', '`del d["z"]`'],
      answer: [0, 1],
      explanation: "Mengambil atau menghapus kunci yang tidak ada dengan `[ ]` atau `del` membuat `KeyError`.",
    },
    {
      kind: "vars",
      code: py(`
d = {"a": 4, "b": 6}
ada = "a" in d
x = d.pop("b")
y = d.get("b", -1)
n = len(d)
`),
      vars: ["ada", "x", "y", "n"],
      explanation: "a ada (True). pop memberikan 6 dan menghapus b, jadi get b memberikan cadangan -1. Tersisa 1 pasangan.",
    },
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary `kamus`. Lanjutkan: baca satu kata. Kalau ada di kamus, tampilkan artinya. Kalau tidak, tampilkan Tidak ditemukan. Untuk cat:\n\n```text\nkucing\n```",
      starter: py(`
kamus = {"cat": "kucing", "dog": "anjing", "bird": "burung"}
`) + "\n",
      solution: py(`
kamus = {"cat": "kucing", "dog": "anjing", "bird": "burung"}
kata = input()
print(kamus.get(kata, "Tidak ditemukan"))
`),
      tests: [{ input: "cat\n" }, { input: "fish\n" }, { input: "bird\n", hidden: true }],
      explanation: "`kamus.get(kata, \"Tidak ditemukan\")`, atau `if kata in kamus:` lalu `else`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menghapus nama yang diketik dari daftar hadir, tapi error kalau namanya tidak ada. Perbaiki: hapus hanya kalau ada, lalu tampilkan dictionary-nya. Untuk Eka:\n\n```text\n{'Ani': '07.00', 'Budi': '07.10'}\n```",
      starter: py(`
hadir = {"Ani": "07.00", "Budi": "07.10"}
nama = input()
del hadir[nama]
print(hadir)
`) + "\n",
      solution: py(`
hadir = {"Ani": "07.00", "Budi": "07.10"}
nama = input()
if nama in hadir:
    del hadir[nama]
print(hadir)
`),
      tests: [{ input: "Eka\n" }, { input: "Ani\n" }, { input: "Budi\n", hidden: true }],
      explanation: "Periksa dulu dengan `if nama in hadir:` sebelum `del`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Dictionary dan Loop",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Daftar nilai satu kelas, daftar harga di toko, stok di gudang: semuanya perlu diproses **semua** pasangannya. Seperti list, dictionary bisa dilewati dengan `for`.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `for k in d`: melewati setiap **kunci**",
      "- `for k, v in d.items()`: kunci dan nilainya sekaligus",
      "- `d.keys()` dan `d.values()`, juga `sum()` dan `max()` untuk nilainya",
      "- mencari kunci dengan nilai terbesar"
    ),
    md(
      "## `for` pada dictionary memberikan kuncinya",
      "",
      "Nilainya diambil dengan `d[k]`, seperti biasa. Urutannya sama dengan urutan pasangan ditambahkan."
    ),
    { kind: "example", code: py(`
nilai = {"Ani": 85, "Budi": 70, "Citra": 92}
for nama in nilai:
    print(nama, nilai[nama])
`) },
    md(
      "## `items()`: kunci dan nilai sekaligus",
      "",
      "Lebih rapi: `items()` memberikan pasangan, dan `for` membaginya ke dua variabel."
    ),
    { kind: "example", code: py(`
nilai = {"Ani": 85, "Budi": 70, "Citra": 92}
for nama, n in nilai.items():
    if n >= 75:
        print(nama, "tuntas")
`) },
    { kind: "crash", lead: "Tanpa `items()`, `for` hanya memberikan kuncinya. Kunci \"Ani\" tidak bisa dibagi ke dua variabel.", code: py(`
nilai = {"Ani": 85, "Budi": 70}
for nama, n in nilai:
    print(nama, n)
`) },
    md(
      "## `keys()` dan `values()`",
      "",
      "`d.values()` berisi semua nilai, jadi `sum()`, `max()`, dan `min()` bisa dipakai. `d.keys()` berisi semua kunci, dan `sorted(d.keys())` memberikan list kunci yang urut."
    ),
    { kind: "example", code: py(`
nilai = {"Citra": 92, "Ani": 85, "Budi": 70}
print(sum(nilai.values()))
print(max(nilai.values()))
print(sorted(nilai.keys()))
print(85 in nilai.values())
`) },
    md(
      "## Siapa yang tertinggi?",
      "",
      "`max(nilai.values())` memberikan 92, tapi **siapa** pemiliknya? Gunakan pola dari Bab 8: simpan yang terbaik sejauh ini, lalu bandingkan dengan setiap pasangan."
    ),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nilai = {"Ani": 85, "Budi": 70, "Citra": 92}
terbaik = ""
tertinggi = 0
for nama, n in nilai.items():
    if n > tertinggi:
        tertinggi = n
        terbaik = nama
print(terbaik, tertinggi)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["Citra 92", "Ani 85", "Budi 70", "92 Citra"],
        explanation: "Setiap kali ketemu nilai yang lebih tinggi, nama dan nilainya disimpan. Yang terakhir disimpan adalah Citra dengan 92.",
      },
      notes: {
        4: "items() memberikan pasangan: nama dan nilainya.",
        7: "Simpan juga namanya, bukan hanya nilainya.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rekap belanja",
      intro: GUIDED_TAIL,
      starterCode: py(`
belanja = {"beras": 65000, "telur": 28000, "minyak": 35000, "gula": 17000}
`) + "\n",
      steps: [
        {
          title: "Daftar belanja",
          instructions: "Tampilkan setiap barang dengan harganya, satu per baris, memakai `items()`: **beras: 65000**, dan seterusnya.",
          codeChecks: [{ pattern: "belanja\\.items\\(\\s*\\)", message: "Lewati pasangannya dengan for barang, harga in belanja.items():" }],
          hints: ["for barang, harga in belanja.items():", "    print(f\"{barang}: {harga}\")"],
          solution: py(`
belanja = {"beras": 65000, "telur": 28000, "minyak": 35000, "gula": 17000}
for barang, harga in belanja.items():
    print(f"{barang}: {harga}")
`),
        },
        {
          title: "Total",
          instructions: "Di bawah loop, tampilkan total semua harga: **Total: 145000**.",
          codeChecks: [{ pattern: "belanja\\.values\\(\\s*\\)", message: "Jumlahkan dengan sum(belanja.values())." }],
          hints: ["print(\"Total:\", sum(belanja.values()))"],
          solution: py(`
belanja = {"beras": 65000, "telur": 28000, "minyak": 35000, "gula": 17000}
for barang, harga in belanja.items():
    print(f"{barang}: {harga}")
print("Total:", sum(belanja.values()))
`),
        },
        {
          title: "Paling mahal",
          instructions: "Cari **nama** barang yang paling mahal, lalu tampilkan: **Termahal: beras**.",
          codeChecks: [{ pattern: "termahal\\s*=", message: "Simpan nama barang termahal di variabel termahal." }],
          hints: ["termahal = \"\" dan tertinggi = 0 sebelum loop.", "Kalau harga > tertinggi: simpan harga dan nama barangnya."],
          solution: py(`
belanja = {"beras": 65000, "telur": 28000, "minyak": 35000, "gula": 17000}
for barang, harga in belanja.items():
    print(f"{barang}: {harga}")
print("Total:", sum(belanja.values()))
termahal = ""
tertinggi = 0
for barang, harga in belanja.items():
    if harga > tertinggi:
        tertinggi = harga
        termahal = barang
print("Termahal:", termahal)
`),
        },
        {
          title: "Di atas 30000",
          instructions: "Hitung berapa barang yang harganya di atas 30000: **Di atas 30000: 2**.",
          codeChecks: [{ pattern: ">\\s*30000", message: "Syaratnya harga > 30000." }],
          hints: ["mahal = 0 sebelum loop.", "for harga in belanja.values(): if harga > 30000: mahal = mahal + 1"],
          solution: py(`
belanja = {"beras": 65000, "telur": 28000, "minyak": 35000, "gula": 17000}
for barang, harga in belanja.items():
    print(f"{barang}: {harga}")
print("Total:", sum(belanja.values()))
termahal = ""
tertinggi = 0
for barang, harga in belanja.items():
    if harga > tertinggi:
        tertinggi = harga
        termahal = barang
print("Termahal:", termahal)
mahal = 0
for harga in belanja.values():
    if harga > 30000:
        mahal = mahal + 1
print("Di atas 30000:", mahal)
`),
        },
        {
          title: "Urut abjad",
          instructions: "Terakhir, tampilkan nama-nama barang urut abjad: **Barang: ['beras', 'gula', 'minyak', 'telur']**.",
          codeChecks: [{ pattern: "sorted\\(", message: "Urutkan dengan sorted(belanja.keys())." }],
          solution: py(`
belanja = {"beras": 65000, "telur": 28000, "minyak": 35000, "gula": 17000}
for barang, harga in belanja.items():
    print(f"{barang}: {harga}")
print("Total:", sum(belanja.values()))
termahal = ""
tertinggi = 0
for barang, harga in belanja.items():
    if harga > tertinggi:
        tertinggi = harga
        termahal = barang
print("Termahal:", termahal)
mahal = 0
for harga in belanja.values():
    if harga > 30000:
        mahal = mahal + 1
print("Di atas 30000:", mahal)
print("Barang:", sorted(belanja.keys()))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Menjumlahkan kuncinya",
      code: py(`
harga = {"teh": 5000, "kopi": 8000}
total = 0
for k in harga:
    total = total + k
print(total)
`),
      explain: "`k` berisi **kunci** (\"teh\"), bukan harganya. Ambil nilainya dengan `harga[k]`, atau langsung `sum(harga.values())`.",
      fix: py(`
harga = {"teh": 5000, "kopi": 8000}
total = 0
for k in harga:
    total = total + harga[k]
print(total)
`),
    },
    {
      kind: "mistake",
      title: "Memakai `max()` langsung pada dictionary",
      code: py(`
nilai = {"Ani": 85, "Budi": 70, "Citra": 92}
print("Tertinggi:", max(nilai))
`),
      explain: "`max(nilai)` membandingkan **kunci**-nya menurut abjad, jadi hasilnya Citra, bukan 92. Untuk nilainya, pakai `max(nilai.values())`.",
      fix: py(`
nilai = {"Ani": 85, "Budi": 70, "Citra": 92}
print("Tertinggi:", max(nilai.values()))
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Rapor singkat",
      task: "Tampilkan setiap pelajaran dengan nilainya, seperti `Matematika: 88`, lalu rata-ratanya.",
      starterCode: py(`
rapor = {"Matematika": 88, "IPA": 79, "Bahasa": 91}
`) + "\n",
      solution: py(`
rapor = {"Matematika": 88, "IPA": 79, "Bahasa": 91}
for pelajaran, n in rapor.items():
    print(f"{pelajaran}: {n}")
print("Rata-rata:", sum(rapor.values()) / len(rapor))
`),
    },
    {
      kind: "try",
      title: "Stok menipis",
      task: "Tampilkan nama barang yang stoknya kurang dari 5.",
      starterCode: py(`
stok = {"pensil": 12, "buku": 3, "tas": 7, "penggaris": 1}
`) + "\n",
      solution: py(`
stok = {"pensil": 12, "buku": 3, "tas": 7, "penggaris": 1}
for barang, jumlah in stok.items():
    if jumlah < 5:
        print(barang)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `for k in d:` memberikan kunci; nilainya `d[k]`.",
      "- `for k, v in d.items():` memberikan kunci dan nilai sekaligus.",
      "- `d.values()`: semua nilai → `sum()`, `max()`, `min()`, `in`.",
      "- `d.keys()`: semua kunci → `sorted(d.keys())`.",
      "- Kunci dengan nilai terbesar: simpan nama **dan** nilainya yang terbaik sejauh ini.",
      "",
      "Berikutnya: memakai dictionary untuk menghitung."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2}
for k in d:
    print(k)
`),
      options: ["a\nb", "1\n2", "a 1\nb 2", "('a', 1)\n('b', 2)"],
      hints: ["for pada dictionary memberikan kuncinya."],
      explanation: "Yang dilewati adalah kuncinya: a, lalu b.",
    },
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2}
for k, v in d.items():
    print(k, v)
`),
      options: ["a 1\nb 2", "a\nb", "1\n2", ERROR],
      hints: ["items() memberikan kunci dan nilai sekaligus."],
      explanation: "Setiap putaran: kunci di `k`, nilai di `v`.",
    },
    {
      kind: "output",
      code: py(`
harga = {"teh": 5000, "kopi": 8000}
print(sum(harga.values()))
`),
      options: ["13000", "2", "teh kopi", ERROR],
      hints: ["values() berisi 5000 dan 8000."],
      explanation: "5000 + 8000 = 13000.",
    },
    {
      kind: "error",
      code: py(`
d = {"Ani": 85}
for nama, n in d:
    print(nama, n)
`),
      options: ["ValueError", "KeyError", "TypeError", "NameError"],
      hints: ["Tanpa items(), for hanya memberikan kuncinya.", "Teks \"Ani\" punya 3 huruf, tidak bisa dibagi ke 2 variabel."],
      explanation: "Kunci \"Ani\" tidak bisa dibagi ke dua variabel: `ValueError`. Pakai `d.items()`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program menampilkan `Ani 85`, lalu `Budi 70`.",
      code: 'nilai = {"Ani": 85, "Budi": 70}\nfor nama, n in nilai.[___]():\n    print(nama, n)',
      answers: [["items"]],
      hints: ["Kamu butuh kunci dan nilai sekaligus."],
      explanation: "`items()` memberikan pasangan kunci dan nilai.",
    },
    {
      kind: "output",
      code: py(`
d = {"x": 3, "y": 9, "z": 5}
print(max(d.values()))
`),
      options: ["9", "z", "y", "17"],
      hints: ["values() berisi 3, 9, 5."],
      explanation: "Nilai terbesar adalah 9.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = {"Budi": 70, "Ani": 85}
print(max(nilai))
`),
      options: ["Budi", "85", "Ani", "70"],
      explanation: "`max(nilai)` membandingkan kuncinya menurut abjad. B datang setelah A, jadi Budi.",
    },
    {
      kind: "output",
      code: py(`
stok = {"a": 2, "b": 0, "c": 5}
habis = 0
for barang, n in stok.items():
    if n == 0:
        habis = habis + 1
print(habis)
`),
      options: ["1", "0", "2", "3"],
      explanation: "Hanya b yang stoknya 0.",
    },
    {
      kind: "typed",
      code: py(`
d = {"x": 1, "y": 2, "z": 3}
hasil = ""
for k in d:
    hasil = hasil + k
print(hasil)
`),
      explanation: "Kunci-kuncinya disambung sesuai urutan: xyz.",
    },
    {
      kind: "output",
      code: py(`
nilai = {"Citra": 92, "Ani": 85}
print(sorted(nilai.keys()))
`),
      options: ["['Ani', 'Citra']", "['Citra', 'Ani']", "[85, 92]", "['Ani', 'Citra', 85, 92]"],
      explanation: "`sorted()` mengurutkan kuncinya menurut abjad.",
    },
    {
      kind: "error",
      code: py(`
harga = {"teh": 5000}
total = 0
for k in harga:
    total = total + k
`),
      options: ["TypeError", "KeyError", "ValueError", "NameError"],
      explanation: "`k` berisi teks \"teh\", dan angka tidak bisa ditambah teks: `TypeError`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nama dengan nilai tertinggi. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = {"Ani": 85, "Budi": 70, "Citra": 92}
terbaik = ""
tertinggi = 0
for nama, n in nilai.items():
    if n > tertinggi:
        tertinggi = n
        terbaik = n
print(terbaik)
`),
      wrongLine: 7,
      fixed: "        terbaik = nama",
      explanation: "Yang disimpan di `terbaik` harus namanya, bukan nilainya.",
    },
    {
      kind: "vars",
      code: py(`
d = {"a": 4, "b": 7, "c": 1}
total = 0
besar = ""
for k, v in d.items():
    total = total + v
    if v > 5:
        besar = k
`),
      vars: ["total", "besar"],
      explanation: "4 + 7 + 1 = 12. Hanya b yang nilainya lebih dari 5.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\nteh 6000\nkopi 8000\n```",
      lines: ['harga = {"teh": 5000, "kopi": 8000}', 'harga["teh"] = 6000', "for k, v in harga.items():", "    print(k, v)"],
      distractors: ["    print(v, k)"],
      explanation: "Harga teh diganti dulu, baru semua pasangan ditampilkan dengan `items()`.",
    },
    {
      kind: "multi",
      prompt: '`nilai = {"Ani": 85, "Budi": 70}`. Pilih semua yang menampilkan `155`.',
      options: ["`print(sum(nilai.values()))`", '`print(nilai["Ani"] + nilai["Budi"])`', "`print(sum(nilai))`", "`print(len(nilai))`"],
      answer: [0, 1],
      explanation: "`sum(nilai)` mencoba menjumlahkan kuncinya (teks) dan error. `len(nilai)` adalah 2.",
    },
    {
      kind: "write",
      prompt: "Kode awal membaca pasangan nama dan nilai ke dictionary `nilai` (baris pertama = banyaknya siswa, lalu satu siswa per baris, seperti `Ani 85`). Lanjutkan: tampilkan rata-rata nilainya. Untuk Ani 80, Budi 70, Citra 90:\n\n```text\n80.0\n```",
      starter: READ_SCORES,
      solution: READ_SCORES + py(`
print(sum(nilai.values()) / len(nilai))
`),
      tests: [{ input: "3\nAni 80\nBudi 70\nCitra 90\n" }, { input: "2\nDodi 75\nEka 80\n" }, { input: "1\nFajar 64\n", hidden: true }],
      explanation: "Rata-rata = `sum(nilai.values()) / len(nilai)`.",
    },
    {
      kind: "write",
      prompt: "Kode awal sama seperti soal sebelumnya. Lanjutkan: tampilkan nama siswa yang nilainya tertinggi. Untuk Ani 80, Budi 95, Citra 90:\n\n```text\nBudi\n```",
      starter: READ_SCORES,
      solution: READ_SCORES + py(`
terbaik = ""
tertinggi = -1
for nama, n in nilai.items():
    if n > tertinggi:
        tertinggi = n
        terbaik = nama
print(terbaik)
`),
      tests: [{ input: "3\nAni 80\nBudi 95\nCitra 90\n" }, { input: "2\nDodi 60\nEka 85\n" }, { input: "3\nFajar 99\nGita 70\nHana 98\n", hidden: true }],
      explanation: "Simpan nama dan nilai terbaik sejauh ini, bandingkan dengan setiap pasangan dari `items()`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan setiap siswa yang nilainya minimal 75, satu per baris. Untuk Ani 80, Budi 70, Citra 90:\n\n```text\nAni\nCitra\n```\n\nProgramnya error. Perbaiki.",
      starter: READ_SCORES + py(`
for nama, n in nilai:
    if n >= 75:
        print(nama)
`) + "\n",
      solution: READ_SCORES + py(`
for nama, n in nilai.items():
    if n >= 75:
        print(nama)
`),
      tests: [{ input: "3\nAni 80\nBudi 70\nCitra 90\n" }, { input: "2\nDodi 75\nEka 74\n" }, { input: "1\nFajar 100\n", hidden: true }],
      explanation: "Untuk mendapat nama dan nilai sekaligus, lewati `nilai.items()`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Menghitung dengan Dictionary",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Berapa suara untuk setiap calon ketua kelas? Huruf apa yang paling sering muncul? Berapa siswa di setiap kelas? Pertanyaan **\"berapa banyak untuk masing-masing\"** paling mudah dijawab dengan dictionary: kuncinya adalah yang dihitung, nilainya adalah jumlahnya.",
      "",
      "**Yang akan kamu pelajari:**",
      "- pola menghitung: `hitung[x] = hitung.get(x, 0) + 1`",
      "- mencari yang paling sering muncul",
      "- dictionary yang nilainya berupa list"
    ),
    md(
      "## Pola menghitung",
      "",
      "Mulai dari dictionary kosong. Untuk setiap isi, ambil hitungan lamanya (0 kalau belum ada), tambah 1, simpan lagi."
    ),
    { kind: "example", code: py(`
suara = ["Ani", "Budi", "Ani", "Citra", "Ani"]
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
`) },
    md(
      "Cara lain yang artinya sama, dengan `if`:"
    ),
    { kind: "example", code: py(`
kata = "kakak"
hitung = {}
for huruf in kata:
    if huruf in hitung:
        hitung[huruf] = hitung[huruf] + 1
    else:
        hitung[huruf] = 1
print(hitung)
`) },
    { kind: "crash", lead: "Tanpa `get()` atau `if`, putaran pertama sudah error, karena kuncinya belum ada.", code: py(`
suara = ["Ani", "Budi"]
hitung = {}
for s in suara:
    hitung[s] = hitung[s] + 1
`) },
    md(
      "## Nilai berupa list",
      "",
      "Nilai di dictionary boleh apa saja, termasuk list. Misalnya, semua nilai ulangan setiap siswa."
    ),
    { kind: "example", code: py(`
ulangan = {"Ani": [80, 90], "Budi": [70]}
ulangan["Budi"].append(85)
print(ulangan)
for nama, daftar in ulangan.items():
    print(nama, sum(daftar) / len(daftar))
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
warna = ["merah", "biru", "merah", "hijau", "merah", "biru"]
hitung = {}
for w in warna:
    hitung[w] = hitung.get(w, 0) + 1
print(hitung)
`),
      predict: {
        question: "Apa output program ini?",
        options: [
          "{'merah': 3, 'biru': 2, 'hijau': 1}",
          "{'merah': 1, 'biru': 1, 'hijau': 1}",
          "{'biru': 2, 'hijau': 1, 'merah': 3}",
          "{'merah': 3, 'biru': 2}",
        ],
        explanation: "Setiap warna dihitung. Urutan kuncinya mengikuti kapan warna itu pertama kali muncul.",
      },
      notes: {
        4: "Hitungan lama (atau 0 kalau belum ada) ditambah 1.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Pemilihan ketua kelas",
      intro,
      starterCode: py(`
teks = input()
`) + "\n",
      steps: [
        {
          title: "Jumlah suara",
          instructions: "Setiap nama di baris input adalah satu suara. Potong dengan `split()` menjadi list `suara`, lalu tampilkan: **Jumlah suara: 6**. Input langkah ini: Ani Budi Ani Citra Ani Budi.",
          stdin: "Ani Budi Ani Citra Ani Budi\n",
          codeChecks: [{ pattern: "suara\\s*=\\s*teks\\.split\\(", message: "Buat list dengan suara = teks.split()." }],
          hints: ["suara = teks.split()", "print(\"Jumlah suara:\", len(suara))"],
          solution: py(`
teks = input()
suara = teks.split()
print("Jumlah suara:", len(suara))
`),
        },
        {
          title: "Hitung per calon",
          instructions: "Hitung suara setiap calon di dictionary `hitung`, lalu tampilkan: **{'Ani': 3, 'Budi': 2, 'Citra': 1}**.",
          stdin: "Ani Budi Ani Citra Ani Budi\n",
          codeChecks: [{ pattern: "hitung\\[\\s*\\w+\\s*\\]\\s*=", message: "Simpan hitungan di hitung[nama] = …" }],
          hints: ["hitung = {} sebelum loop.", "for s in suara:", "    hitung[s] = hitung.get(s, 0) + 1"],
          solution: py(`
teks = input()
suara = teks.split()
print("Jumlah suara:", len(suara))
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
`),
        },
        {
          title: "Papan hasil",
          instructions: "Tampilkan hasil setiap calon dengan `items()`, satu per baris: **Ani: 3 suara**, dan seterusnya.",
          stdin: "Ani Budi Ani Citra Ani Budi\n",
          codeChecks: [{ pattern: "hitung\\.items\\(\\s*\\)", message: "Lewati dengan for nama, n in hitung.items():" }],
          hints: ["for nama, n in hitung.items():", "    print(f\"{nama}: {n} suara\")"],
          solution: py(`
teks = input()
suara = teks.split()
print("Jumlah suara:", len(suara))
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
for nama, n in hitung.items():
    print(f"{nama}: {n} suara")
`),
        },
        {
          title: "Pemenang",
          instructions: "Cari calon dengan suara terbanyak, lalu tampilkan: **Pemenang: Ani**.",
          stdin: "Ani Budi Ani Citra Ani Budi\n",
          codeChecks: [{ pattern: "Pemenang", message: "Tampilkan dengan print(\"Pemenang:\", …)." }],
          hints: ["pemenang = \"\" dan terbanyak = 0 sebelum loop.", "Kalau n > terbanyak: simpan n dan namanya."],
          solution: py(`
teks = input()
suara = teks.split()
print("Jumlah suara:", len(suara))
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
for nama, n in hitung.items():
    print(f"{nama}: {n} suara")
pemenang = ""
terbanyak = 0
for nama, n in hitung.items():
    if n > terbanyak:
        terbanyak = n
        pemenang = nama
print("Pemenang:", pemenang)
`),
        },
        {
          title: "Pemilihan lain",
          instructions: "Programmu harus bekerja untuk pemilihan mana pun. Tambahkan banyaknya calon: **Banyak calon: 2**. Input langkah ini: Dodi Eka Eka.",
          stdin: "Dodi Eka Eka\n",
          codeChecks: [{ pattern: "len\\(\\s*hitung\\s*\\)", message: "Banyaknya calon = len(hitung)." }],
          solution: py(`
teks = input()
suara = teks.split()
print("Jumlah suara:", len(suara))
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
for nama, n in hitung.items():
    print(f"{nama}: {n} suara")
pemenang = ""
terbanyak = 0
for nama, n in hitung.items():
    if n > terbanyak:
        terbanyak = n
        pemenang = nama
print("Pemenang:", pemenang)
print("Banyak calon:", len(hitung))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Menyiapkan dictionary di dalam loop",
      code: py(`
suara = ["Ani", "Budi", "Ani"]
for s in suara:
    hitung = {}
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
`),
      explain: "`hitung = {}` di dalam loop mengosongkan dictionary di setiap putaran. Yang tersisa hanya suara terakhir. Siapkan **sebelum** loop.",
      fix: py(`
suara = ["Ani", "Budi", "Ani"]
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
`),
    },
    {
      kind: "mistake",
      title: "Lupa menambah",
      code: py(`
suara = ["Ani", "Budi", "Ani"]
hitung = {}
for s in suara:
    hitung[s] = 1
print(hitung)
`),
      explain: "`hitung[s] = 1` hanya mencatat bahwa nama itu muncul, tanpa menghitung. Ambil hitungan lamanya, lalu tambah 1.",
      fix: py(`
suara = ["Ani", "Budi", "Ani"]
hitung = {}
for s in suara:
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Huruf dalam kata",
      task: "Hitung berapa kali setiap huruf muncul di `kata`, lalu tampilkan dictionary-nya.",
      starterCode: py(`
kata = "matematika"
`) + "\n",
      solution: py(`
kata = "matematika"
hitung = {}
for h in kata:
    hitung[h] = hitung.get(h, 0) + 1
print(hitung)
`),
    },
    {
      kind: "try",
      title: "Siswa per kelas",
      task: "Kelompokkan nama siswa menurut kelasnya: dictionary dengan kunci kelas dan nilai list nama. Tampilkan hasilnya.",
      starterCode: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
kelas = ["7A", "7B", "7A", "7B"]
`) + "\n",
      solution: py(`
nama = ["Ani", "Budi", "Citra", "Dodi"]
kelas = ["7A", "7B", "7A", "7B"]
kelompok = {}
for i in range(len(nama)):
    if kelas[i] not in kelompok:
        kelompok[kelas[i]] = []
    kelompok[kelas[i]].append(nama[i])
print(kelompok)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Pola menghitung: `hitung = {}` sebelum loop, lalu `hitung[x] = hitung.get(x, 0) + 1` di dalam loop.",
      "- Yang paling sering: lewati `hitung.items()`, simpan kunci dengan hitungan terbesar.",
      "- Nilai dictionary boleh berupa list: `ulangan[\"Budi\"].append(85)`.",
      "",
      "## Ringkasan Bab 9",
      "",
      "| Yang mau dilakukan | Caranya |",
      "|---|---|",
      "| membuat | `{\"nama\": \"Ani\", \"umur\": 12}`, `{}` |",
      "| mengambil | `d[\"nama\"]`, `d.get(\"nama\")`, `d.get(\"nama\", cadangan)` |",
      "| menambah / mengganti | `d[kunci] = nilai` |",
      "| menghapus | `del d[kunci]`, `d.pop(kunci)` |",
      "| memeriksa kunci | `kunci in d` |",
      "| memproses semua | `for k in d:`, `for k, v in d.items():` |",
      "| nilai-nilainya | `d.values()` → `sum`, `max`, `min` |",
      "| kunci-kuncinya | `d.keys()` → `sorted(d.keys())` |",
      "| menghitung | `hitung[x] = hitung.get(x, 0) + 1` |",
      "",
      "Berikutnya, Bab 10: **Fungsi**, cara membungkus kode supaya bisa dipakai berulang kali."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
hitung = {}
for x in ["a", "b", "a"]:
    hitung[x] = hitung.get(x, 0) + 1
print(hitung)
`),
      options: ["{'a': 2, 'b': 1}", "{'a': 1, 'b': 1}", "{'a': 2, 'b': 1, 'a': 2}", "{'b': 1, 'a': 2}"],
      hints: ["a muncul dua kali, b sekali.", "Urutan kunci mengikuti kemunculan pertama."],
      explanation: "a dihitung 2 kali dan b sekali.",
    },
    {
      kind: "output",
      code: py(`
hitung = {"a": 2}
hitung["a"] = hitung.get("a", 0) + 1
print(hitung["a"])
`),
      options: ["3", "1", "2", ERROR],
      hints: ["a sudah ada dengan nilai 2."],
      explanation: "2 + 1 = 3.",
    },
    {
      kind: "error",
      code: py(`
hitung = {}
hitung["x"] = hitung["x"] + 1
`),
      options: ["KeyError", "TypeError", "NameError", "IndexError"],
      hints: ["Apakah kunci x sudah ada saat dibaca?"],
      explanation: "Kunci x belum ada saat dibaca: `KeyError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya setiap huruf dihitung dengan benar. Output-nya `{'a': 1, 'p': 2}`.",
      code: 'hitung = {}\nfor h in "apa":\n    hitung[h] = hitung.get(h, [___]) + 1\nprint(hitung)',
      answers: [["0"]],
      hints: ["Kalau huruf belum pernah dihitung, hitungannya mulai dari berapa?"],
      explanation: "Cadangan 0: huruf yang belum ada mulai dari 0, lalu ditambah 1.",
    },
    {
      kind: "output",
      code: py(`
d = {"Ani": [80]}
d["Ani"].append(90)
print(d)
`),
      options: ["{'Ani': [80, 90]}", "{'Ani': [90]}", "{'Ani': 90}", ERROR],
      hints: ["Nilai Ani adalah sebuah list."],
      explanation: "`append()` menambah 90 ke list milik Ani.",
    },
    {
      kind: "output",
      code: py(`
hitung = {}
for h in "aaa":
    hitung[h] = 1
print(hitung)
`),
      options: ["{'a': 1}", "{'a': 3}", "{'a': 1, 'a': 1, 'a': 1}", ERROR],
      hints: ["Nilainya selalu diganti dengan 1, tidak ditambah."],
      explanation: "Setiap putaran mengganti nilai a dengan 1, jadi tetap 1.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
kata = ["ya", "tidak", "ya", "ya"]
hitung = {}
for k in kata:
    hitung[k] = hitung.get(k, 0) + 1
print(hitung["ya"], hitung["tidak"])
`),
      options: ["3 1", "1 3", "4 1", "3 0"],
      explanation: "ya muncul 3 kali dan tidak sekali.",
    },
    {
      kind: "output",
      code: py(`
hitung = {}
for h in "buku":
    if h in hitung:
        hitung[h] = hitung[h] + 1
    else:
        hitung[h] = 1
print(len(hitung))
`),
      options: ["2", "4", "3", "1"],
      explanation: "Huruf yang berbeda hanya b dan u, jadi ada 2 kunci.",
    },
    {
      kind: "typed",
      code: py(`
hitung = {}
for x in input().split():
    hitung[x] = hitung.get(x, 0) + 1
print(hitung["kopi"])
`),
      stdin: "teh kopi teh kopi kopi\n",
      explanation: "kopi muncul 3 kali.",
    },
    {
      kind: "output",
      code: py(`
suara = ["A", "B", "A"]
for s in suara:
    hitung = {}
    hitung[s] = hitung.get(s, 0) + 1
print(hitung)
`),
      options: ["{'A': 1}", "{'A': 2, 'B': 1}", "{'A': 2}", ERROR],
      explanation: "`hitung = {}` di dalam loop mengosongkannya setiap putaran. Yang tersisa hanya suara terakhir (A).",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menghitung berapa kali setiap angka muncul. Satu baris salah. Baris yang mana?",
      code: py(`
angka = [3, 1, 3, 3]
hitung = {}
for a in angka:
    hitung[a] = hitung.get(a) + 1
print(hitung)
`),
      wrongLine: 4,
      fixed: "    hitung[a] = hitung.get(a, 0) + 1",
      explanation: "Tanpa cadangan 0, `get()` memberikan `None` untuk angka yang belum ada, dan `None + 1` error.",
    },
    {
      kind: "vars",
      code: py(`
hitung = {}
for h in "kakak":
    hitung[h] = hitung.get(h, 0) + 1
k = hitung["k"]
a = hitung["a"]
n = len(hitung)
`),
      vars: ["k", "a", "n"],
      explanation: "k muncul 3 kali, a 2 kali, dan hurufnya hanya 2 macam.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `{'x': 2, 'y': 1}`.",
      lines: ["hitung = {}", 'for h in ["x", "y", "x"]:', "    hitung[h] = hitung.get(h, 0) + 1", "print(hitung)"],
      distractors: ["    hitung[h] = 1"],
      explanation: "Siapkan dictionary sebelum loop, hitung di dalam loop, tampilkan sesudahnya.",
    },
    {
      kind: "choice",
      prompt: "Untuk menghitung berapa kali setiap kata muncul dalam kalimat, apa yang sebaiknya jadi kunci dan nilai?",
      options: ["Kunci: kata, nilai: berapa kali muncul", "Kunci: berapa kali muncul, nilai: kata", "Kunci: nomor urut kata, nilai: kata", "Kunci: kalimat, nilai: banyaknya kata"],
      answer: 0,
      explanation: "Yang dihitung menjadi kunci, dan jumlahnya menjadi nilai.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang benar untuk menghitung `x` di dalam loop (dengan `hitung = {}` sebelum loop).",
      options: [
        "`hitung[x] = hitung.get(x, 0) + 1`",
        "`if x in hitung:` tambah 1, `else:` isi 1",
        "`hitung[x] = hitung[x] + 1`",
        "`hitung[x] = 1`",
      ],
      answer: [0, 1],
      explanation: "`hitung[x] + 1` error untuk x yang baru, dan `hitung[x] = 1` tidak pernah menambah.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris kata, lalu menampilkan dictionary berisi berapa kali setiap kata muncul. Untuk teh kopi teh:\n\n```text\n{'teh': 2, 'kopi': 1}\n```",
      solution: py(`
hitung = {}
for k in input().split():
    hitung[k] = hitung.get(k, 0) + 1
print(hitung)
`),
      tests: [{ input: "teh kopi teh\n" }, { input: "a a a\n" }, { input: "satu dua tiga dua\n", hidden: true }],
      explanation: "Pola menghitung dengan `get(k, 0) + 1`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris kata, lalu menampilkan kata yang paling sering muncul (kalau ada yang sama banyak, yang lebih dulu muncul). Untuk merah biru merah hijau:\n\n```text\nmerah\n```",
      solution: py(`
hitung = {}
for k in input().split():
    hitung[k] = hitung.get(k, 0) + 1
terbanyak = ""
n_max = 0
for k, n in hitung.items():
    if n > n_max:
        n_max = n
        terbanyak = k
print(terbanyak)
`),
      tests: [{ input: "merah biru merah hijau\n" }, { input: "a b b\n" }, { input: "x y z\n" }, { input: "teh kopi kopi teh teh\n", hidden: true }],
      explanation: "Hitung dulu, lalu cari kunci dengan hitungan terbesar. Pakai `>` (bukan `>=`) supaya yang lebih dulu muncul menang.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menghitung berapa kali setiap huruf muncul. Untuk kakak:\n\n```text\n{'k': 3, 'a': 2}\n```\n\nProgramnya error. Perbaiki.",
      starter: py(`
kata = input()
hitung = {}
for h in kata:
    hitung[h] = hitung[h] + 1
print(hitung)
`) + "\n",
      solution: py(`
kata = input()
hitung = {}
for h in kata:
    hitung[h] = hitung.get(h, 0) + 1
print(hitung)
`),
      tests: [{ input: "kakak\n" }, { input: "aaa\n" }, { input: "buku\n", hidden: true }],
      explanation: "Huruf yang baru belum punya kunci. Pakai `hitung.get(h, 0) + 1`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB9: PyChapter = {
  chapterTitle: "Bab 9: Dictionary",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR],
};
