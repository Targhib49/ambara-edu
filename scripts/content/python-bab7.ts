/**
 * Basic Python, Bab 7: String (Dec 2026 revamp). Five step-by-step lessons,
 * each with its Pemanasan and Uji pemahaman: indexing, slicing, text methods,
 * searching/counting, and text + loops. Comes after Bab 6, so `for huruf in
 * teks`, `in` and `.lower()` are already known. split()/join() wait for
 * Bab 8 (List). Built by scripts/setup-python-chapter.ts 7.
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
  title: "1. Indeks: Mengambil Satu Huruf",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Di Bab 6 kamu sudah mengambil huruf satu per satu dengan `for`. Tapi kadang kamu hanya perlu **satu huruf tertentu**: huruf pertama untuk inisial, huruf terakhir untuk memeriksa akhiran, atau huruf tengah sebuah kata.",
      "",
      "**Yang akan kamu pelajari:**",
      "- mengambil huruf dengan indeks: `teks[0]`",
      "- indeks negatif: `teks[-1]` untuk huruf terakhir",
      "- menghitung panjang teks dengan `len()`",
      "- dua error yang sering muncul: `IndexError` dan mengubah huruf"
    ),
    md(
      "## Setiap huruf punya nomor",
      "",
      "Nomor itu disebut **indeks**, dan dimulai dari **0**, bukan 1.",
      "",
      "| Huruf | P | Y | T | H | O | N |",
      "|---|---|---|---|---|---|---|",
      "| Indeks | 0 | 1 | 2 | 3 | 4 | 5 |",
      "",
      "Untuk mengambil satu huruf, tulis indeksnya di dalam kurung siku: `kata[0]`."
    ),
    { kind: "example", code: py(`
kata = "PYTHON"
print(kata[0])
print(kata[1])
print(kata[5])
`) },
    md(
      "## Indeks negatif: dihitung dari belakang",
      "",
      "`-1` adalah huruf terakhir, `-2` huruf kedua dari belakang, dan seterusnya. Ini praktis, karena kamu tidak perlu tahu panjang kata.",
      "",
      "| Huruf | P | Y | T | H | O | N |",
      "|---|---|---|---|---|---|---|",
      "| Indeks negatif | -6 | -5 | -4 | -3 | -2 | -1 |"
    ),
    { kind: "example", code: py(`
kata = "PYTHON"
print(kata[-1])
print(kata[-2])
`) },
    md(
      "## Panjang teks: `len()`",
      "",
      "`len(teks)` menghitung berapa karakter di dalam teks. Spasi dan tanda baca juga dihitung. Karena indeks dimulai dari 0, indeks terakhir selalu **`len(teks) - 1`**."
    ),
    { kind: "example", code: py(`
kata = "halo"
print(len(kata))
print(len("ibu kota"))
print(kata[len(kata) - 1])
`) },
    md(
      "## Indeks yang terlalu besar",
      "",
      "Kata `halo` punya 4 huruf, jadi indeksnya 0 sampai 3. Meminta indeks 4 membuat program berhenti."
    ),
    { kind: "crash", code: py(`
kata = "halo"
print(kata[4])
`) },
    md(
      "## Huruf di dalam teks tidak bisa diganti",
      "",
      "Kamu bisa **membaca** `kata[0]`, tapi tidak bisa **mengganti** isinya. Teks di Python tidak bisa diubah sebagian. Kalau perlu teks yang berbeda, buat teks baru (caranya di sesi berikutnya)."
    ),
    { kind: "crash", code: py(`
kata = "halo"
kata[0] = "H"
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
kata = "sepeda"
awal = kata[0]
akhir = kata[-1]
print(awal + akhir)
print(len(kata))
`),
      predict: {
        question: "Apa output program ini?",
        options: ["sa\n6", "se\n6", "sa\n5", "s a\n6"],
        explanation: "Huruf pertama s dan huruf terakhir a, disambung menjadi sa. Kata sepeda punya 6 huruf.",
      },
      notes: {
        2: "Indeks 0: huruf pertama.",
        3: "Indeks -1: huruf terakhir.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kartu inisial",
      intro,
      starterCode: py(`
nama = input()
`) + "\n",
      steps: [
        {
          title: "Huruf pertama",
          instructions: "Tampilkan huruf pertama nama: **Huruf pertama: S**. Input langkah ini: Sari.",
          stdin: "Sari\n",
          codeChecks: [{ pattern: "nama\\[\\s*0\\s*\\]", message: "Ambil huruf pertama dengan nama[0]." }],
          hints: ["Huruf pertama ada di indeks 0.", "print(\"Huruf pertama:\", nama[0])"],
          solution: py(`
nama = input()
print("Huruf pertama:", nama[0])
`),
        },
        {
          title: "Huruf terakhir",
          instructions: "Tambahkan huruf terakhir dengan indeks negatif: **Huruf terakhir: i**.",
          stdin: "Sari\n",
          codeChecks: [{ pattern: "nama\\[\\s*-1\\s*\\]", message: "Pakai indeks negatif: nama[-1]." }],
          hints: ["print(\"Huruf terakhir:\", nama[-1])"],
          solution: py(`
nama = input()
print("Huruf pertama:", nama[0])
print("Huruf terakhir:", nama[-1])
`),
        },
        {
          title: "Panjang nama",
          instructions: "Tampilkan panjang nama: **Panjang: 4**.",
          stdin: "Sari\n",
          codeChecks: [{ pattern: "len\\(\\s*nama\\s*\\)", message: "Hitung dengan len(nama)." }],
          solution: py(`
nama = input()
print("Huruf pertama:", nama[0])
print("Huruf terakhir:", nama[-1])
print("Panjang:", len(nama))
`),
        },
        {
          title: "Huruf kedua",
          instructions: "Tampilkan huruf kedua: **Huruf kedua: a**. Ingat, indeks dimulai dari 0.",
          stdin: "Sari\n",
          codeChecks: [{ pattern: "nama\\[\\s*1\\s*\\]", message: "Huruf kedua ada di indeks 1." }],
          solution: py(`
nama = input()
print("Huruf pertama:", nama[0])
print("Huruf terakhir:", nama[-1])
print("Panjang:", len(nama))
print("Huruf kedua:", nama[1])
`),
        },
        {
          title: "Inisial",
          instructions: "Sekarang baca juga nama belakang dengan `belakang = input()` (di bawah semua baris), lalu tampilkan inisialnya: **Inisial: SW**. Input langkah ini: Sari, Wijaya.",
          stdin: "Sari\nWijaya\n",
          codeChecks: [{ pattern: "belakang\\[\\s*0\\s*\\]", message: "Ambil huruf pertama nama belakang dengan belakang[0]." }],
          hints: ["Sambung dua huruf dengan +: nama[0] + belakang[0]"],
          solution: py(`
nama = input()
print("Huruf pertama:", nama[0])
print("Huruf terakhir:", nama[-1])
print("Panjang:", len(nama))
print("Huruf kedua:", nama[1])
belakang = input()
print("Inisial:", nama[0] + belakang[0])
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Mengira indeks dimulai dari 1",
      code: py(`
kata = "halo"
print("Huruf pertama:", kata[1])
`),
      explain: "Indeks 1 adalah huruf **kedua**. Huruf pertama selalu di indeks 0.",
      fix: py(`
kata = "halo"
print("Huruf pertama:", kata[0])
`),
    },
    {
      kind: "mistake",
      title: "Memakai `len()` sebagai indeks terakhir",
      code: py(`
kata = "halo"
print(kata[len(kata)])
`),
      explain: "`len(kata)` adalah 4, tapi indeks terakhir 3. Pakai `len(kata) - 1`, atau lebih mudah: `-1`.",
      fix: py(`
kata = "halo"
print(kata[-1])
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Huruf tengah",
      task: "Tampilkan huruf tengah dari `kata` (panjangnya ganjil). Petunjuk: indeks tengah = `len(kata) // 2`. Lalu coba kata lain yang panjangnya ganjil.",
      starterCode: py(`
kata = "rumah"
`) + "\n",
      solution: py(`
kata = "rumah"
print(kata[len(kata) // 2])
`),
    },
    {
      kind: "try",
      title: "Awal dan akhir",
      task: "Tampilkan huruf pertama dan terakhir `kota`, lalu panjangnya, seperti target.",
      starterCode: py(`
kota = "Bandung"
`) + "\n",
      solution: py(`
kota = "Bandung"
print("Awal:", kota[0])
print("Akhir:", kota[-1])
print("Panjang:", len(kota))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `teks[i]` mengambil satu karakter. Indeks dimulai dari **0**.",
      "- Indeks negatif dihitung dari belakang: `teks[-1]` adalah karakter terakhir.",
      "- `len(teks)` menghitung banyaknya karakter, termasuk spasi. Indeks terakhir = `len(teks) - 1`.",
      "- Indeks di luar teks → `IndexError`. Mengganti `teks[i] = …` → `TypeError`.",
      "",
      "Berikutnya: mengambil **potongan** teks, bukan hanya satu huruf."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
kata = "buku"
print(kata[0])
`),
      options: ["b", "u", "k", ERROR],
      hints: ["Indeks dimulai dari 0."],
      explanation: "Indeks 0 adalah huruf pertama: b.",
    },
    {
      kind: "output",
      code: py(`
print("kelas"[-1])
`),
      options: ["s", "k", "a", ERROR],
      hints: ["-1 adalah huruf terakhir."],
      explanation: "Huruf terakhir kelas adalah s.",
    },
    {
      kind: "output",
      code: py(`
print(len("ibu kota"))
`),
      options: ["8", "7", "2", "6"],
      hints: ["Spasi juga dihitung."],
      explanation: "i, b, u, spasi, k, o, t, a: 8 karakter.",
    },
    {
      kind: "error",
      code: py(`
print("halo"[10])
`),
      options: ["IndexError", "TypeError", "ValueError", "NameError"],
      hints: ["Kata halo hanya punya indeks 0 sampai 3."],
      explanation: "Indeks 10 di luar teks: `IndexError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi indeksnya supaya output-nya `P`.",
      code: 'kata = "Python"\nprint(kata[[___]])',
      answers: [["0", "-6"]],
      hints: ["Huruf P adalah huruf pertama."],
      explanation: "Huruf pertama ada di indeks 0 (atau -6 dari belakang).",
    },
    {
      kind: "choice",
      prompt: "Sebuah kata punya 5 huruf. Berapa indeks huruf terakhirnya?",
      options: ["4", "5", "6", "1"],
      answer: 0,
      hints: ["Indeksnya 0, 1, 2, 3, …"],
      explanation: "Indeksnya 0 sampai 4, jadi yang terakhir 4.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
kata = "SEKOLAH"
print(kata[2], kata[-2])
`),
      options: ["K A", "E A", "K H", "E L"],
      explanation: "Indeks 2 adalah K, dan -2 adalah A (huruf kedua dari belakang).",
    },
    {
      kind: "typed",
      code: py(`
nama = input()
print(nama[0] + nama[-1])
`),
      stdin: "Dimas\n",
      explanation: "Huruf pertama D dan huruf terakhir s, disambung: Ds.",
    },
    {
      kind: "error",
      code: py(`
kata = "pintu"
kata[0] = "P"
`),
      options: ["TypeError", "IndexError", "ValueError", "SyntaxError"],
      explanation: "Huruf di dalam teks tidak bisa diganti: `TypeError`.",
    },
    {
      kind: "errorLine",
      code: py(`
kata = "abc"
print(kata[2])
print(kata[3])
`),
      options: [1, 2, 3],
      explanation: "Indeks 2 masih ada (c). Indeks 3 sudah di luar teks, jadi error di baris 3.",
    },
    {
      kind: "output",
      code: py(`
angka = input()
print(len(angka))
`),
      stdin: "12345\n",
      options: ["5", "12345", "1", ERROR],
      explanation: "Hasil `input()` adalah teks \"12345\", yang panjangnya 5 karakter.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan huruf terakhir kata yang diketik. Satu baris salah. Baris yang mana?",
      code: py(`
kata = input()
print(kata[len(kata)])
`),
      stdin: "meja\n",
      wrongLine: 2,
      fixed: "print(kata[len(kata) - 1])",
      explanation: "Indeks terakhir adalah `len(kata) - 1`, bukan `len(kata)`.",
    },
    {
      kind: "vars",
      code: py(`
kata = "jendela"
a = kata[0]
b = kata[-1]
n = len(kata)
`),
      vars: ["a", "b", "n"],
      explanation: "Huruf pertama j, huruf terakhir a, dan panjangnya 7.",
    },
    {
      kind: "multi",
      prompt: '`kata = "PYTHON"`. Pilih semua yang menghasilkan `N`.',
      options: ["`kata[5]`", "`kata[-1]`", "`kata[6]`", "`kata[len(kata) - 1]`"],
      answer: [0, 1, 3],
      explanation: "`kata[6]` di luar teks (indeksnya 0 sampai 5).",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca nama depan lalu nama belakang, dan menampilkan inisialnya. Untuk Sari dan Wijaya:\n\n```text\nSW\n```",
      solution: py(`
depan = input()
belakang = input()
print(depan[0] + belakang[0])
`),
      tests: [{ input: "Sari\nWijaya\n" }, { input: "Budi\nSantoso\n" }, { input: "Ayu\nLestari\n", hidden: true }],
      explanation: "Ambil indeks 0 dari masing-masing, lalu sambung dengan +.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kata (panjangnya selalu ganjil), lalu menampilkan huruf tengahnya. Untuk rumah:\n\n```text\nm\n```",
      solution: py(`
kata = input()
print(kata[len(kata) // 2])
`),
      tests: [{ input: "rumah\n" }, { input: "abc\n" }, { input: "jendela\n", hidden: true }],
      explanation: "Indeks tengah = `len(kata) // 2`.",
    },
    {
      kind: "fix",
      prompt: "Program ini error. Perbaiki supaya menampilkan huruf pertama dan huruf terakhir kata. Untuk sepeda:\n\n```text\ns a\n```",
      starter: py(`
kata = input()
print(kata[1], kata[len(kata)])
`) + "\n",
      solution: py(`
kata = input()
print(kata[0], kata[-1])
`),
      tests: [{ input: "sepeda\n" }, { input: "buku\n" }, { input: "x\n", hidden: true }],
      explanation: "Huruf pertama `kata[0]`, huruf terakhir `kata[-1]`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Slicing: Mengambil Potongan Teks",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Dari tanggal `2026-12-05` kamu ingin tahunnya saja. Dari kode tiket `JKT-BDG` kamu ingin kota asalnya. Yang diambil bukan satu huruf, tapi **potongan** beberapa huruf.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `teks[mulai:berhenti]`, dan kenapa *berhenti* tidak ikut",
      "- bagian yang boleh dikosongkan: `teks[:3]`, `teks[3:]`",
      "- potongan dari belakang: `teks[-3:]`",
      "- langkah: `teks[::2]` dan membalik teks dengan `teks[::-1]`"
    ),
    md(
      "## `teks[mulai:berhenti]`",
      "",
      "Sama seperti `range`: dimulai dari indeks *mulai*, dan **berhenti sebelum** indeks *berhenti*. Jadi `kata[0:3]` mengambil indeks 0, 1, 2: tiga huruf."
    ),
    { kind: "example", code: py(`
kata = "PYTHON"
print(kata[0:3])
print(kata[2:5])
`) },
    md(
      "## Bagian yang dikosongkan",
      "",
      "Kalau *mulai* dikosongkan, potongan dimulai dari awal. Kalau *berhenti* dikosongkan, potongan sampai akhir. Indeks negatif juga boleh."
    ),
    { kind: "example", code: py(`
kata = "PYTHON"
print(kata[:3])
print(kata[3:])
print(kata[-3:])
`) },
    md(
      "## Langkah",
      "",
      "Angka ketiga adalah **langkah**, juga seperti `range`. `[::2]` mengambil huruf selang-seling, dan `[::-1]` berjalan mundur, sehingga teksnya **terbalik**."
    ),
    { kind: "example", code: py(`
kata = "PYTHON"
print(kata[::2])
print(kata[::-1])
`) },
    md(
      "## Slicing tidak pernah error",
      "",
      "Berbeda dengan indeks satu huruf, potongan yang melewati akhir teks tidak membuat error. Python mengambil yang ada saja."
    ),
    { kind: "example", code: py(`
kata = "PYTHON"
print(kata[2:100])
print(kata[10:] == "")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
tanggal = "2026-12-05"
tahun = tanggal[0:4]
bulan = tanggal[5:7]
hari = tanggal[8:]
print(hari, bulan, tahun)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["05 12 2026", "5 12 2026", "05 2- 2026", "2026 12 05"],
        explanation: "Indeks 0–3 adalah 2026, indeks 5–6 adalah 12, dan dari indeks 8 sampai akhir adalah 05. Hasil slicing tetap teks, jadi nol di depan 05 tidak hilang.",
      },
      notes: {
        2: "Indeks 0, 1, 2, 3. Indeks 4 (tanda -) tidak ikut.",
        4: "Dari indeks 8 sampai akhir.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Pembaca kode tiket",
      intro: intro + "\n\nKode tiket berbentuk `ASAL-TUJUAN-NOMOR`, misalnya `JKT-BDG-0712`.",
      starterCode: py(`
kode = input()
`) + "\n",
      steps: [
        {
          title: "Kota asal",
          instructions: "Tampilkan tiga huruf pertama: **Asal: JKT**. Input langkah ini: JKT-BDG-0712.",
          stdin: "JKT-BDG-0712\n",
          codeChecks: [{ pattern: "kode\\[[^\\]]*:[^\\]]*\\]", message: "Pakai slicing, misalnya kode[0:3]." }],
          hints: ["Indeks 0, 1, 2 → kode[0:3]", "print(\"Asal:\", kode[0:3])"],
          solution: py(`
kode = input()
print("Asal:", kode[0:3])
`),
        },
        {
          title: "Kota tujuan",
          instructions: "Tampilkan huruf di indeks 4 sampai 6: **Tujuan: BDG**.",
          stdin: "JKT-BDG-0712\n",
          codeChecks: [{ pattern: "kode\\[\\s*4\\s*:\\s*7\\s*\\]", message: "Indeks 4, 5, 6 → kode[4:7]." }],
          hints: ["Berhenti tidak ikut, jadi tulis 7."],
          solution: py(`
kode = input()
print("Asal:", kode[0:3])
print("Tujuan:", kode[4:7])
`),
        },
        {
          title: "Nomor tiket",
          instructions: "Ambil 4 karakter terakhir dengan indeks negatif: **Nomor: 0712**.",
          stdin: "JKT-BDG-0712\n",
          codeChecks: [{ pattern: "kode\\[\\s*-4\\s*:\\s*\\]", message: "Empat karakter terakhir: kode[-4:]." }],
          solution: py(`
kode = input()
print("Asal:", kode[0:3])
print("Tujuan:", kode[4:7])
print("Nomor:", kode[-4:])
`),
        },
        {
          title: "Dibalik",
          instructions: "Tampilkan seluruh kode secara terbalik: **Terbalik: 2170-GDB-TKJ**.",
          stdin: "JKT-BDG-0712\n",
          codeChecks: [{ pattern: "\\[\\s*:\\s*:\\s*-1\\s*\\]", message: "Membalik teks: kode[::-1]." }],
          solution: py(`
kode = input()
print("Asal:", kode[0:3])
print("Tujuan:", kode[4:7])
print("Nomor:", kode[-4:])
print("Terbalik:", kode[::-1])
`),
        },
        {
          title: "Rute",
          instructions: "Tiket lain! Input langkah ini: SBY-DPS-1225. Tambahkan satu baris terakhir: **Rute: SBY ke DPS**.",
          stdin: "SBY-DPS-1225\n",
          codeChecks: [{ pattern: "[\"']Rute:[\"']", message: "Mulai dengan print(\"Rute:\", …)." }],
          solution: py(`
kode = input()
print("Asal:", kode[0:3])
print("Tujuan:", kode[4:7])
print("Nomor:", kode[-4:])
print("Terbalik:", kode[::-1])
print("Rute:", kode[0:3], "ke", kode[4:7])
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Mengira *berhenti* ikut diambil",
      code: py(`
kata = "Python"
print(kata[0:2])
`),
      explain: "Maksudnya mengambil tiga huruf, Pyt (indeks 0 sampai 2). Tapi indeks *berhenti* tidak ikut, jadi yang terambil hanya dua huruf.",
      fix: py(`
kata = "Python"
print(kata[0:3])
`),
    },
    {
      kind: "mistake",
      title: "Mengganti potongan teks",
      code: py(`
kata = "Kopi"
kata[0:1] = "T"
`),
      explain: "Potongan teks juga tidak bisa diganti. Buat teks baru dari potongan-potongannya.",
      fix: py(`
kata = "Kopi"
kata = "T" + kata[1:]
print(kata)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Tahun angkatan",
      task: "Empat angka pertama nomor induk adalah tahun masuk. Tampilkan tahunnya, lalu empat angka terakhirnya, seperti target.",
      starterCode: py(`
nomor = "2026071234"
`) + "\n",
      solution: py(`
nomor = "2026071234"
print("Tahun masuk:", nomor[:4])
print("Nomor urut:", nomor[-4:])
`),
    },
    {
      kind: "try",
      title: "Palindrom",
      task: "Kata palindrom dibaca sama dari depan dan belakang. Tampilkan kata terbaliknya, lalu apakah `kata` palindrom (`True`/`False`). Coba juga kata lain seperti `kodok` atau `buku`.",
      starterCode: py(`
kata = "katak"
`) + "\n",
      solution: py(`
kata = "katak"
print(kata[::-1])
print(kata == kata[::-1])
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `teks[mulai:berhenti]` mengambil potongan. Indeks *berhenti* **tidak ikut**.",
      "- `teks[:n]` = n karakter pertama, `teks[n:]` = dari indeks n sampai akhir, `teks[-n:]` = n karakter terakhir.",
      "- `teks[::2]` mengambil selang-seling, `teks[::-1]` membalik teks.",
      "- Slicing tidak pernah `IndexError`, tapi potongan juga tidak bisa diganti.",
      "",
      "Berikutnya: perintah bawaan teks untuk mengubah huruf besar-kecil, membuang spasi, dan mengganti kata."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
print("PYTHON"[1:4])
`),
      options: ["YTH", "PYT", "YTHO", "PYTH"],
      hints: ["Mulai dari indeks 1.", "Berhenti sebelum indeks 4."],
      explanation: "Indeks 1, 2, 3: Y, T, H.",
    },
    {
      kind: "output",
      code: py(`
print("sekolah"[:3])
`),
      options: ["sek", "seko", "ek", "lah"],
      hints: ["Mulai yang dikosongkan berarti dari awal."],
      explanation: "Tiga huruf pertama: sek.",
    },
    {
      kind: "output",
      code: py(`
print("sekolah"[-3:])
`),
      options: ["lah", "sek", "ah", "olah"],
      hints: ["-3 adalah huruf ketiga dari belakang.", "Berhenti dikosongkan: sampai akhir."],
      explanation: "Tiga huruf terakhir: lah.",
    },
    {
      kind: "output",
      code: py(`
print("abc"[::-1])
`),
      options: ["cba", "abc", "c", ERROR],
      hints: ["Langkah -1 berarti berjalan mundur."],
      explanation: "`[::-1]` membalik teks.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `lah`.",
      code: 'kata = "sekolah"\nprint(kata[[___]:])',
      answers: [["4", "-3"]],
      hints: ["l ada di indeks berapa? Hitung dari 0, atau dari belakang."],
      explanation: "l ada di indeks 4, atau -3 dari belakang.",
    },
    {
      kind: "choice",
      prompt: "Berapa karakter yang diambil `teks[2:5]`?",
      options: ["3", "5", "4", "2"],
      answer: 0,
      hints: ["Indeks 2, 3, 4. Indeks 5 tidak ikut."],
      explanation: "5 − 2 = 3 karakter.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
tanggal = "05-12-2026"
print(tanggal[3:5])
`),
      options: ["12", "-1", "12-", "05"],
      explanation: "Indeks 3 dan 4: 1 dan 2.",
    },
    {
      kind: "output",
      code: py(`
print("Python"[::2])
`),
      options: ["Pto", "yhn", "Pyt", "Python"],
      explanation: "Indeks 0, 2, 4: P, t, o.",
    },
    {
      kind: "typed",
      code: py(`
teks = input()
print(teks[1:-1])
`),
      stdin: "[halo]\n",
      explanation: "Dari indeks 1 sampai sebelum karakter terakhir: kurung siku di kedua ujung dibuang.",
    },
    {
      kind: "output",
      code: py(`
print("halo"[1:100])
`),
      options: ["alo", ERROR, "halo", "al"],
      explanation: "Slicing yang melewati akhir teks tidak error. Python mengambil sampai akhir saja.",
    },
    {
      kind: "error",
      code: py(`
kata = "halo"
kata[0:1] = "H"
`),
      options: ["TypeError", "IndexError", "ValueError", "SyntaxError"],
      explanation: "Potongan teks tidak bisa diganti: `TypeError`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan tiga huruf pertama nama kota. Untuk Jakarta, output-nya seharusnya `Jak`. Satu baris salah. Baris yang mana?",
      code: py(`
kota = input()
print(kota[1:3])
`),
      stdin: "Jakarta\n",
      wrongLine: 2,
      fixed: "print(kota[0:3])",
      explanation: "Huruf pertama ada di indeks 0: `kota[0:3]` atau `kota[:3]`.",
    },
    {
      kind: "vars",
      code: py(`
s = "2026-12-05"
tahun = s[:4]
bulan = s[5:7]
`),
      vars: ["tahun", "bulan"],
      explanation: "Hasil slicing selalu teks: '2026' dan '12'.",
    },
    {
      kind: "multi",
      prompt: '`kata = "ABCDEF"`. Pilih semua yang menghasilkan `ABC`.',
      options: ["`kata[0:3]`", "`kata[:3]`", "`kata[1:4]`", "`kata[:-3]`"],
      answer: [0, 1, 3],
      explanation: "`kata[1:4]` memberi BCD. `kata[:-3]` membuang tiga huruf terakhir, jadi ABC.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi slicing-nya supaya kata dibalik. Untuk kasur, output-nya `rusak`.",
      code: "kata = input()\nprint(kata[[___]])",
      stdin: "kasur\n",
      answers: [["::-1"]],
      explanation: "`[::-1]` membalik teks.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kata, lalu menampilkan `Palindrom` kalau kata itu sama dengan kebalikannya, atau `Bukan palindrom` kalau tidak. Untuk katak:\n\n```text\nPalindrom\n```",
      solution: py(`
kata = input()
if kata == kata[::-1]:
    print("Palindrom")
else:
    print("Bukan palindrom")
`),
      tests: [{ input: "katak\n" }, { input: "buku\n" }, { input: "kodok\n", hidden: true }],
      explanation: "Bandingkan kata dengan `kata[::-1]`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kata (minimal 3 huruf), lalu menampilkan 3 huruf pertama dan 3 huruf terakhirnya dipisah spasi. Untuk sekolah:\n\n```text\nsek lah\n```",
      solution: py(`
kata = input()
print(kata[:3], kata[-3:])
`),
      tests: [{ input: "sekolah\n" }, { input: "abc\n" }, { input: "Indonesia\n", hidden: true }],
      explanation: "`kata[:3]` dan `kata[-3:]`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan tahun dari tanggal berbentuk HH-BB-TTTT, tapi angka terakhirnya hilang. Untuk 05-12-2026:\n\n```text\n2026\n```\n\nPerbaiki programnya.",
      starter: py(`
tanggal = input()
print(tanggal[6:9])
`) + "\n",
      solution: py(`
tanggal = input()
print(tanggal[6:])
`),
      tests: [{ input: "05-12-2026\n" }, { input: "17-08-1945\n" }, { input: "01-01-2000\n", hidden: true }],
      explanation: "Indeks *berhenti* tidak ikut. Ambil sampai akhir: `tanggal[6:]` (atau `[6:10]`, `[-4:]`).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Metode Teks: upper, lower, strip, replace",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Pengguna jarang mengetik dengan rapi. Ada yang mengetik `  SARI ` dengan spasi berlebih dan huruf besar semua, ada yang menjawab `Ya`, `YA` atau `ya`. Python punya perintah bawaan untuk merapikan teks seperti ini.",
      "",
      "**Yang akan kamu pelajari:**",
      "- mengubah huruf besar-kecil: `.upper()`, `.lower()`, `.title()`",
      "- membuang spasi di ujung: `.strip()`",
      "- mengganti bagian teks: `.replace()`",
      "- kenapa hasil metode harus disimpan"
    ),
    md(
      "## Metode: perintah milik teks",
      "",
      "Metode ditulis **setelah titik**, diikuti tanda kurung: `nama.upper()`. Kamu sudah memakai satu di Bab 6: `.lower()`."
    ),
    { kind: "example", code: py(`
nama = "Sari Wijaya"
print(nama.upper())
print(nama.lower())
print("sARI wIJAYA".title())
`) },
    md(
      "## `.strip()`: buang spasi di awal dan akhir",
      "",
      "Spasi di tengah teks tidak ikut dibuang. Kurung siku di contoh ini hanya untuk memperlihatkan di mana spasinya."
    ),
    { kind: "example", code: py(`
teks = "   halo dunia   "
print("[" + teks + "]")
print("[" + teks.strip() + "]")
`) },
    md(
      "## `.replace(lama, baru)`: ganti bagian teks",
      "",
      "Semua yang cocok diganti. Mengganti dengan `\"\"` berarti menghapus."
    ),
    { kind: "example", code: py(`
kalimat = "aku suka kopi"
print(kalimat.replace("kopi", "teh"))
print("0812-3456-7890".replace("-", ""))
`) },
    md(
      "## Teks aslinya tidak berubah",
      "",
      "Metode tidak mengubah teks yang ada (teks memang tidak bisa diubah). Metode membuat **teks baru**. Kalau ingin dipakai, simpan hasilnya, misalnya ke variabel yang sama."
    ),
    { kind: "example", code: py(`
nama = "sari"
nama.upper()
print(nama)
nama = nama.upper()
print(nama)
`) },
    md(
      "## Metode bisa disambung",
      "",
      "Hasil metode adalah teks, jadi bisa langsung diberi metode lagi. Cara ini sering dipakai untuk memeriksa jawaban pengguna."
    ),
    { kind: "example", code: py(`
jawab = "  YA "
print(jawab.strip().lower())
print(jawab.strip().lower() == "ya")
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
kota = "  bandung "
kota = kota.strip()
kota = kota.title()
print(kota, len(kota))
`),
      predict: {
        question: "Apa output program ini?",
        options: ["Bandung 7", "Bandung 10", "bandung 7", "BANDUNG 7"],
        explanation: "`.strip()` membuang spasi di ujung, `.title()` membuat huruf pertama besar. Bandung panjangnya 7.",
      },
      notes: {
        2: "Spasi di kedua ujung dibuang.",
        3: "Huruf pertama setiap kata menjadi besar.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Perapi data pendaftaran",
      intro,
      starterCode: py(`
nama = input()
`) + "\n",
      steps: [
        {
          title: "Buang spasi",
          instructions: "Rapikan dengan `nama = nama.strip()`, lalu tampilkan di dalam kurung siku: **[dewi LESTARI]**. Input langkah ini: `  dewi LESTARI  ` (ada spasi di kedua ujung).",
          stdin: "  dewi LESTARI  \n",
          codeChecks: [{ pattern: "nama\\s*=\\s*nama\\.strip\\(\\s*\\)", message: "Simpan hasilnya: nama = nama.strip()." }],
          hints: ["nama = nama.strip()", "print(\"[\" + nama + \"]\")"],
          solution: py(`
nama = input()
nama = nama.strip()
print("[" + nama + "]")
`),
        },
        {
          title: "Huruf kapital",
          instructions: "Ubah menjadi huruf besar di awal setiap kata dengan `nama = nama.title()`, lalu tampilkan namanya: **Dewi Lestari**.",
          stdin: "  dewi LESTARI  \n",
          codeChecks: [{ pattern: "nama\\s*=\\s*nama\\.title\\(\\s*\\)", message: "Simpan hasilnya: nama = nama.title()." }],
          solution: py(`
nama = input()
nama = nama.strip()
print("[" + nama + "]")
nama = nama.title()
print(nama)
`),
        },
        {
          title: "Username",
          instructions: "Buat username: huruf kecil semua, tanpa spasi. Tampilkan **Username: dewilestari**.",
          stdin: "  dewi LESTARI  \n",
          codeChecks: [{ pattern: "\\.replace\\(", message: "Buang spasi dengan .replace(\" \", \"\")." }],
          hints: ["Sambung metodenya: nama.lower().replace(\" \", \"\")"],
          solution: py(`
nama = input()
nama = nama.strip()
print("[" + nama + "]")
nama = nama.title()
print(nama)
print("Username:", nama.lower().replace(" ", ""))
`),
        },
        {
          title: "Kartu besar",
          instructions: "Tampilkan nama dengan huruf besar semua: **KARTU: DEWI LESTARI**.",
          stdin: "  dewi LESTARI  \n",
          codeChecks: [{ pattern: "\\.upper\\(\\s*\\)", message: "Pakai .upper()." }],
          solution: py(`
nama = input()
nama = nama.strip()
print("[" + nama + "]")
nama = nama.title()
print(nama)
print("Username:", nama.lower().replace(" ", ""))
print("KARTU:", nama.upper())
`),
        },
        {
          title: "Pendaftar lain",
          instructions: "Pendaftar berikutnya mengetik `RAKA pratama ` (ada spasi di akhir). Tambahkan baris terakhir: **Panjang nama: 12**.",
          stdin: "RAKA pratama \n",
          codeChecks: [{ pattern: "len\\(\\s*nama\\s*\\)", message: "Hitung dengan len(nama)." }],
          solution: py(`
nama = input()
nama = nama.strip()
print("[" + nama + "]")
nama = nama.title()
print(nama)
print("Username:", nama.lower().replace(" ", ""))
print("KARTU:", nama.upper())
print("Panjang nama:", len(nama))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Hasil metode tidak disimpan",
      code: py(`
nama = "sari"
nama.upper()
print(nama)
`),
      explain: "`nama.upper()` membuat teks baru SARI, tapi tidak disimpan ke mana pun. `nama` tetap sari.",
      fix: py(`
nama = "sari"
nama = nama.upper()
print(nama)
`),
    },
    {
      kind: "mistake",
      title: "Membandingkan tanpa menyamakan huruf",
      code: py(`
jawab = "Ya"
print(jawab == "ya")
`),
      explain: "`Ya` dan `ya` berbeda bagi Python. Samakan dulu dengan `.lower()` sebelum membandingkan.",
      fix: py(`
jawab = "Ya"
print(jawab.lower() == "ya")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Sensor kata",
      task: "Ganti kata `jelek` di dalam `kalimat` dengan `*****`, lalu tampilkan hasilnya.",
      starterCode: py(`
kalimat = "film ini jelek sekali"
`) + "\n",
      solution: py(`
kalimat = "film ini jelek sekali"
print(kalimat.replace("jelek", "*****"))
`),
    },
    {
      kind: "try",
      title: "Judul rapi",
      task: "Rapikan `judul`: buang spasi di ujungnya dan buat huruf pertama setiap kata besar.",
      starterCode: py(`
judul = "  belajar PYTHON itu seru "
`) + "\n",
      solution: py(`
judul = "  belajar PYTHON itu seru "
print(judul.strip().title())
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Metode ditulis setelah titik, dengan kurung: `teks.upper()`.",
      "- `.upper()`, `.lower()`, `.title()` mengubah huruf besar-kecil.",
      "- `.strip()` membuang spasi di awal dan akhir. `.replace(lama, baru)` mengganti semua yang cocok.",
      "- Metode membuat teks **baru**. Simpan hasilnya: `nama = nama.strip()`.",
      "- Metode bisa disambung: `jawab.strip().lower()`.",
      "",
      "Berikutnya: mencari dan menghitung sesuatu di dalam teks."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
print("Halo".upper())
`),
      options: ["HALO", "halo", "Halo", ERROR],
      hints: ["`upper` artinya huruf besar."],
      explanation: "`.upper()` mengubah semua huruf menjadi besar.",
    },
    {
      kind: "output",
      code: py(`
teks = "  ya  "
print("[" + teks.strip() + "]")
`),
      options: ["[ya]", "[  ya  ]", "[ya  ]", "[  ya]"],
      hints: ["`.strip()` membuang spasi di kedua ujung."],
      explanation: "Spasi di awal dan akhir dibuang.",
    },
    {
      kind: "output",
      code: py(`
print("kopi susu".replace("kopi", "teh"))
`),
      options: ["teh susu", "kopi susu", "teh", "kopi teh"],
      hints: ["Bagian yang cocok dengan \"kopi\" diganti \"teh\"."],
      explanation: "kopi diganti teh.",
    },
    {
      kind: "output",
      code: py(`
nama = "budi"
nama.upper()
print(nama)
`),
      options: ["budi", "BUDI", "Budi", ERROR],
      hints: ["Apakah hasil `.upper()` disimpan?"],
      explanation: "Hasil `.upper()` tidak disimpan, jadi `nama` tetap budi.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi metodenya supaya output-nya `JAKARTA`.",
      code: 'kota = "jakarta"\nprint(kota.[___]())',
      answers: [["upper"]],
      hints: ["Metode untuk huruf besar semua."],
      explanation: "`.upper()`.",
    },
    {
      kind: "choice",
      prompt: "Apa yang dibuang oleh `.strip()`?",
      options: ["Spasi di awal dan akhir teks", "Semua spasi, termasuk di tengah", "Huruf pertama dan terakhir", "Huruf besar"],
      answer: 0,
      hints: ["Lihat contoh `\"   halo dunia   \"` di materi."],
      explanation: "Spasi di tengah tetap ada.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print("sElAmAt PaGi".title())
`),
      options: ["Selamat Pagi", "SELAMAT PAGI", "selamat pagi", "Selamat pagi"],
      explanation: "`.title()` membuat huruf pertama setiap kata besar dan sisanya kecil.",
    },
    {
      kind: "output",
      code: py(`
print("a,b,c".replace(",", " "))
`),
      options: ["a b c", "a,b,c", "abc", "a b,c"],
      explanation: "Semua koma diganti spasi, bukan hanya yang pertama.",
    },
    {
      kind: "typed",
      code: py(`
jawab = input()
print(jawab.strip().lower())
`),
      stdin: "  YA  \n",
      explanation: "Spasi dibuang, lalu huruf dikecilkan: ya.",
    },
    {
      kind: "output",
      code: py(`
print("banana".replace("a", "o"))
`),
      options: ["bonono", "bonana", "banano", "banana"],
      explanation: "Ketiga huruf a diganti o.",
    },
    {
      kind: "output",
      code: py(`
jawab = "Ya"
if jawab == "ya":
    print("Lanjut")
else:
    print("Berhenti")
`),
      options: ["Berhenti", "Lanjut", "Lanjut\nBerhenti", ERROR],
      explanation: "\"Ya\" tidak sama dengan \"ya\" karena huruf besar dan kecil berbeda.",
    },
    {
      kind: "error",
      code: py(`
print("halo".Upper())
`),
      options: ["AttributeError", "NameError", "TypeError", "SyntaxError"],
      explanation: "Nama metode peka huruf besar-kecil. Teks tidak punya metode `Upper`: `AttributeError`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nama dengan huruf besar semua. Untuk sari, output-nya seharusnya `SARI`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = input()
nama.upper()
print(nama)
`),
      stdin: "sari\n",
      wrongLine: 2,
      fixed: "nama = nama.upper()",
      explanation: "Hasil metode harus disimpan: `nama = nama.upper()`.",
    },
    {
      kind: "vars",
      code: py(`
s = "  Ibu Kota  "
a = s.strip()
b = a.lower()
n = len(a)
`),
      vars: ["a", "b", "n"],
      explanation: "Setelah strip: 'Ibu Kota' (8 karakter). Setelah lower: 'ibu kota'.",
    },
    {
      kind: "multi",
      prompt: '`s = "  HALO "`. Pilih semua yang menghasilkan tepat `halo`.',
      options: ["`s.strip().lower()`", "`s.lower().strip()`", "`s.lower()`", "`s.strip()`"],
      answer: [0, 1],
      explanation: "Perlu keduanya: buang spasi dan kecilkan huruf. Urutannya tidak penting di sini.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca jawaban pengguna. Kalau jawabannya ya (huruf besar-kecil bebas, mungkin ada spasi di ujung), tampilkan `Oke`. Selain itu tampilkan `Batal`. Untuk `  YA`:\n\n```text\nOke\n```",
      solution: py(`
jawab = input()
if jawab.strip().lower() == "ya":
    print("Oke")
else:
    print("Batal")
`),
      tests: [{ input: "  YA\n" }, { input: "tidak\n" }, { input: "Ya \n", hidden: true }],
      explanation: "Rapikan dulu dengan `.strip().lower()`, baru bandingkan.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kalimat, lalu menampilkannya dengan huruf kecil semua dan setiap spasi diganti `_`. Untuk Belajar Python:\n\n```text\nbelajar_python\n```",
      solution: py(`
kalimat = input()
print(kalimat.lower().replace(" ", "_"))
`),
      tests: [{ input: "Belajar Python\n" }, { input: "halo\n" }, { input: "Ibu Kota Baru\n", hidden: true }],
      explanation: "`.lower()` lalu `.replace(\" \", \"_\")`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya mengganti kata jelek dengan `***`, tapi kalimatnya tidak berubah. Untuk film ini jelek:\n\n```text\nfilm ini ***\n```\n\nPerbaiki programnya.",
      starter: py(`
kalimat = input()
kalimat.replace("jelek", "***")
print(kalimat)
`) + "\n",
      solution: py(`
kalimat = input()
kalimat = kalimat.replace("jelek", "***")
print(kalimat)
`),
      tests: [{ input: "film ini jelek\n" }, { input: "bagus sekali\n" }, { input: "jelek dan jelek\n", hidden: true }],
      explanation: "Simpan hasil `.replace()` ke `kalimat`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Mencari dan Menghitung: in, find, count",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Apakah alamat email ini punya tanda `@`? Di mana letaknya? Berapa kali kata *dan* muncul di sebuah kalimat? Apakah nama file berakhiran `.py`? Semua itu pertanyaan **mencari** di dalam teks.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `in` dan `not in`: ada atau tidak",
      "- `.count()`: berapa kali muncul",
      "- `.find()`: di indeks berapa",
      "- `.startswith()` dan `.endswith()`: awalan dan akhiran"
    ),
    md(
      "## `in` dan `not in`",
      "",
      "Kamu sudah memakai `in` untuk satu huruf di Bab 6. Yang dicari juga boleh lebih dari satu huruf."
    ),
    { kind: "example", code: py(`
kalimat = "aku suka Python"
print("suka" in kalimat)
print("Java" in kalimat)
print("Java" not in kalimat)
`) },
    md(
      "## `.count()`: berapa kali muncul",
      ""
    ),
    { kind: "example", code: py(`
kalimat = "aku dan kamu dan dia"
print(kalimat.count("dan"))
print("banana".count("a"))
print("banana".count("an"))
`) },
    md(
      "## `.find()`: di mana letaknya",
      "",
      "`.find()` memberi **indeks pertama** tempat teks itu ditemukan. Kalau tidak ditemukan, hasilnya **-1** (bukan error)."
    ),
    { kind: "example", code: py(`
kota = "bandung"
print(kota.find("d"))
print(kota.find("ung"))
print(kota.find("x"))
`) },
    md(
      "## `.startswith()` dan `.endswith()`",
      "",
      "Hasilnya `True` atau `False`, jadi cocok untuk `if`."
    ),
    { kind: "example", code: py(`
file = "tugas.py"
print(file.endswith(".py"))
print(file.startswith("tugas"))
print(file.startswith("Tugas"))
`) },
    md(
      "Baris terakhir `False`, karena semua cara mencari ini **peka huruf besar-kecil**. Kalau perlu, samakan dulu dengan `.lower()`."
    ),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
email = "rina@sekolah.id"
posisi = email.find("@")
nama = email[:posisi]
domain = email[posisi + 1:]
print(nama)
print(domain)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["rina\nsekolah.id", "rina@\nsekolah.id", "rina\n@sekolah.id", "4\nsekolah.id"],
        explanation: "@ ada di indeks 4. `email[:4]` adalah rina, dan `email[5:]` adalah sekolah.id. Tanda @ sendiri tidak ikut di keduanya.",
      },
      notes: {
        2: "find memberi indeks tanda @.",
        3: "Sampai sebelum @.",
        4: "Mulai setelah @.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Pemeriksa email",
      intro,
      starterCode: py(`
email = input()
`) + "\n",
      steps: [
        {
          title: "Ada @?",
          instructions: "Tampilkan apakah email punya tanda @: **Ada @: True**. Input langkah ini: andi@sekolah.id.",
          stdin: "andi@sekolah.id\n",
          codeChecks: [{ pattern: "[\"']@[\"']\\s+in\\s+email", message: "Pakai \"@\" in email." }],
          hints: ["print(\"Ada @:\", \"@\" in email)"],
          solution: py(`
email = input()
print("Ada @:", "@" in email)
`),
        },
        {
          title: "Posisi @",
          instructions: "Simpan indeks tanda @ dengan `posisi = email.find(\"@\")`, lalu tampilkan **Posisi @: 4**.",
          stdin: "andi@sekolah.id\n",
          codeChecks: [{ pattern: "posisi\\s*=\\s*email\\.find\\(", message: "posisi = email.find(\"@\")" }],
          solution: py(`
email = input()
print("Ada @:", "@" in email)
posisi = email.find("@")
print("Posisi @:", posisi)
`),
        },
        {
          title: "Nama pengguna",
          instructions: "Tampilkan bagian sebelum @: **Nama: andi**.",
          stdin: "andi@sekolah.id\n",
          codeChecks: [{ pattern: "email\\[\\s*:\\s*posisi\\s*\\]", message: "Potong sampai posisi: email[:posisi]." }],
          solution: py(`
email = input()
print("Ada @:", "@" in email)
posisi = email.find("@")
print("Posisi @:", posisi)
print("Nama:", email[:posisi])
`),
        },
        {
          title: "Domain",
          instructions: "Tampilkan bagian setelah @: **Domain: sekolah.id**.",
          stdin: "andi@sekolah.id\n",
          codeChecks: [{ pattern: "posisi\\s*\\+\\s*1", message: "Mulai setelah @: email[posisi + 1:]." }],
          solution: py(`
email = input()
print("Ada @:", "@" in email)
posisi = email.find("@")
print("Posisi @:", posisi)
print("Nama:", email[:posisi])
print("Domain:", email[posisi + 1:])
`),
        },
        {
          title: "Email Indonesia?",
          instructions: "Di akhir, tampilkan **Email Indonesia** kalau email berakhiran `.id`, atau **Email luar** kalau tidak.",
          stdin: "andi@sekolah.id\n",
          codeChecks: [{ pattern: "\\.endswith\\(", message: "Periksa akhiran dengan email.endswith(\".id\")." }],
          solution: py(`
email = input()
print("Ada @:", "@" in email)
posisi = email.find("@")
print("Posisi @:", posisi)
print("Nama:", email[:posisi])
print("Domain:", email[posisi + 1:])
if email.endswith(".id"):
    print("Email Indonesia")
else:
    print("Email luar")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Huruf besar tidak terhitung",
      code: py(`
kalimat = "Ada apa"
print(kalimat.count("a"))
`),
      explain: "Ada empat huruf a, tapi yang terhitung hanya tiga, karena `A` besar tidak sama dengan `a`.",
      fix: py(`
kalimat = "Ada apa"
print(kalimat.lower().count("a"))
`),
    },
    {
      kind: "mistake",
      title: "Mencari angka di dalam teks",
      code: py(`
print(5 in "12345")
`),
      explain: "Yang dicari di dalam teks juga harus teks. Tulis `\"5\"` dengan tanda kutip.",
      fix: py(`
print("5" in "12345")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Berapa kali?",
      task: "Hitung berapa kali kata `dan` muncul di `kalimat`, lalu tampilkan juga posisi `dan` yang pertama.",
      starterCode: py(`
kalimat = "roti dan susu dan teh"
`) + "\n",
      solution: py(`
kalimat = "roti dan susu dan teh"
print(kalimat.count("dan"))
print(kalimat.find("dan"))
`),
    },
    {
      kind: "try",
      title: "File Python?",
      task: "Tampilkan `File Python` kalau `nama_file` berakhiran `.py`, atau `Bukan file Python` kalau tidak. Coba juga dengan `foto.jpg`.",
      starterCode: py(`
nama_file = "latihan.py"
`) + "\n",
      solution: py(`
nama_file = "latihan.py"
if nama_file.endswith(".py"):
    print("File Python")
else:
    print("Bukan file Python")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `x in teks` / `x not in teks`: ada atau tidak (`True`/`False`).",
      "- `teks.count(x)`: berapa kali muncul.",
      "- `teks.find(x)`: indeks pertama, atau **-1** kalau tidak ada.",
      "- `teks.startswith(x)` / `teks.endswith(x)`: awalan dan akhiran.",
      "- Semuanya peka huruf besar-kecil. Yang dicari harus teks, bukan angka.",
      "",
      "Berikutnya: memeriksa teks karakter demi karakter dengan loop."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
print("a" in "Bandung")
`),
      options: ["True", "False", "1", ERROR],
      hints: ["Apakah huruf a (kecil) ada di Bandung?"],
      explanation: "Bandung punya huruf a kecil.",
    },
    {
      kind: "output",
      code: py(`
print("banana".count("a"))
`),
      options: ["3", "2", "1", "6"],
      hints: ["Hitung huruf a di b-a-n-a-n-a."],
      explanation: "Ada tiga huruf a.",
    },
    {
      kind: "output",
      code: py(`
print("sekolah".find("k"))
`),
      options: ["2", "3", "1", "-1"],
      hints: ["`.find()` memberi indeks, dimulai dari 0."],
      explanation: "s = 0, e = 1, k = 2.",
    },
    {
      kind: "output",
      code: py(`
print("halo".find("z"))
`),
      options: ["-1", "0", ERROR, "False"],
      hints: ["Apa hasil `.find()` kalau tidak ditemukan?"],
      explanation: "Tidak ditemukan: -1, bukan error.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi kata kuncinya supaya output-nya `Email valid`.",
      code: 'email = "dina@mail.com"\nif "@" [___] email:\n    print("Email valid")',
      answers: [["in"]],
      hints: ["Kata kunci untuk \"ada di dalam\"."],
      explanation: "`\"@\" in email`.",
    },
    {
      kind: "choice",
      prompt: "Apa hasil `.find()` kalau yang dicari tidak ada?",
      options: ["-1", "0", "False", "Program error"],
      answer: 0,
      hints: ["Indeks 0 berarti ditemukan di awal, jadi tidak bisa dipakai."],
      explanation: "`.find()` memberi -1 kalau tidak ditemukan.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print("Mississippi".count("ss"))
`),
      options: ["2", "4", "1", "3"],
      explanation: "\"ss\" muncul dua kali: Mi-ss-i-ss-ippi.",
    },
    {
      kind: "output",
      code: py(`
print("Python".find("th"))
`),
      options: ["2", "3", "1", "-1"],
      explanation: "\"th\" dimulai di indeks 2.",
    },
    {
      kind: "typed",
      code: py(`
f = input()
print(f.endswith(".py"))
`),
      stdin: "tugas.py\n",
      explanation: "tugas.py berakhiran .py: True.",
    },
    {
      kind: "output",
      code: py(`
print("Ani".count("a"))
`),
      options: ["0", "1", "2", ERROR],
      explanation: "Ani punya A besar, bukan a kecil, jadi hitungannya 0.",
    },
    {
      kind: "error",
      code: py(`
nomor = "08123"
print(8 in nomor)
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "Mencari angka di dalam teks tidak bisa: `TypeError`. Tulis `\"8\"`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menghitung huruf a, besar maupun kecil. Untuk Ada apa, output-nya seharusnya 4. Satu baris salah. Baris yang mana?",
      code: py(`
kalimat = input()
print(kalimat.count("a"))
`),
      stdin: "Ada apa\n",
      wrongLine: 2,
      fixed: 'print(kalimat.lower().count("a"))',
      explanation: "Kecilkan dulu dengan `.lower()`, baru dihitung.",
    },
    {
      kind: "vars",
      code: py(`
email = "sari@mail.com"
p = email.find("@")
nama = email[:p]
`),
      vars: ["p", "nama"],
      explanation: "@ ada di indeks 4, dan potongan sebelum itu 'sari'.",
    },
    {
      kind: "multi",
      prompt: '`kalimat = "Saya suka Python"`. Pilih semua yang bernilai `True`.',
      options: ['`"suka" in kalimat`', '`kalimat.startswith("saya")`', '`kalimat.endswith("Python")`', '`"python" in kalimat`'],
      answer: [0, 2],
      explanation: "Saya dan Python ditulis dengan huruf besar, jadi \"saya\" dan \"python\" tidak cocok.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca alamat email, lalu menampilkan domainnya (bagian setelah @). Untuk rina@sekolah.id:\n\n```text\nsekolah.id\n```",
      solution: py(`
email = input()
posisi = email.find("@")
print(email[posisi + 1:])
`),
      tests: [{ input: "rina@sekolah.id\n" }, { input: "a@b.com\n" }, { input: "guru.mtk@contoh.co.id\n", hidden: true }],
      explanation: "Cari @ dengan `.find()`, lalu potong mulai indeks setelahnya.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kalimat, lalu sebuah kata, dan menampilkan berapa kali kata itu muncul di kalimat. Untuk roti dan susu dan teh, lalu dan:\n\n```text\n2\n```",
      solution: py(`
kalimat = input()
kata = input()
print(kalimat.count(kata))
`),
      tests: [{ input: "roti dan susu dan teh\ndan\n" }, { input: "halo\nx\n" }, { input: "aaa\na\n", hidden: true }],
      explanation: "`kalimat.count(kata)`.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan `File Python` untuk nama file berakhiran .py, tapi selalu menampilkan `Bukan file Python`. Untuk tugas.py:\n\n```text\nFile Python\n```\n\nPerbaiki programnya.",
      starter: py(`
nama = input()
if nama.startswith(".py"):
    print("File Python")
else:
    print("Bukan file Python")
`) + "\n",
      solution: py(`
nama = input()
if nama.endswith(".py"):
    print("File Python")
else:
    print("Bukan file Python")
`),
      tests: [{ input: "tugas.py\n" }, { input: "foto.jpg\n" }, { input: "py.txt\n", hidden: true }],
      explanation: ".py adalah akhiran, jadi pakai `.endswith()`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Teks dan Loop: Memeriksa Setiap Karakter",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Sebuah password disebut kuat kalau panjang, punya angka, dan punya huruf besar. Untuk memeriksanya, kamu harus melihat **setiap karakter** satu per satu: ini angka? ini huruf besar? Di sesi ini kamu menggabungkan semua yang sudah dipelajari di bab ini dengan loop.",
      "",
      "**Yang akan kamu pelajari:**",
      "- loop dengan indeks: `for i in range(len(teks))`",
      "- memeriksa jenis karakter: `.isdigit()`, `.isalpha()`, `.isupper()`, `.islower()`",
      "- menghitung dan membangun teks baru di dalam loop",
      "- studi kasus: pemeriksa password"
    ),
    md(
      "## Loop dengan indeks",
      "",
      "`for huruf in teks` memberi hurufnya. Kalau kamu juga perlu **nomornya**, ulangi indeksnya dengan `range(len(teks))`."
    ),
    { kind: "example", code: py(`
kata = "kopi"
for i in range(len(kata)):
    print(i, kata[i])
`) },
    md(
      "## Memeriksa jenis karakter",
      "",
      "Metode ini memberi `True` atau `False`:",
      "",
      "| Metode | `True` kalau semuanya … |",
      "|---|---|",
      "| `.isdigit()` | angka 0–9 |",
      "| `.isalpha()` | huruf |",
      "| `.isupper()` | huruf besar |",
      "| `.islower()` | huruf kecil |"
    ),
    { kind: "example", code: py(`
print("123".isdigit())
print("12a".isdigit())
print("abc".isalpha())
print("A".isupper())
print("a".islower())
`) },
    md("## Menghitung di dalam loop", "", "Pola akumulator dari Bab 6, sekarang dengan metode teks:"),
    { kind: "example", code: py(`
teks = "Kelas 7A, 2026"
angka = 0
for c in teks:
    if c.isdigit():
        angka = angka + 1
print(angka)
`) },
    md("## Membangun teks baru", "", "Teks tidak bisa diubah, tapi kamu bisa **membangun teks baru** karakter demi karakter."),
    { kind: "example", code: py(`
hasil = ""
for c in "halo dunia":
    if c in "aiueo":
        hasil = hasil + "*"
    else:
        hasil = hasil + c
print(hasil)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
kata = "Budi7"
huruf = 0
angka = 0
for c in kata:
    if c.isalpha():
        huruf = huruf + 1
    elif c.isdigit():
        angka = angka + 1
print(huruf, angka)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["4 1", "5 0", "3 1", "4 0"],
        explanation: "B, u, d, i adalah huruf (4), dan 7 adalah angka (1).",
      },
      notes: {
        5: "Huruf? Tambah ke huruf.",
        7: "Angka? Tambah ke angka.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Pemeriksa password",
      intro,
      starterCode: py(`
pw = input()
`) + "\n",
      steps: [
        {
          title: "Panjang",
          instructions: "Tampilkan panjang password: **Panjang: 10**. Input langkah ini: rahasia123.",
          stdin: "rahasia123\n",
          codeChecks: [{ pattern: "len\\(\\s*pw\\s*\\)", message: "Hitung dengan len(pw)." }],
          hints: ["print(\"Panjang:\", len(pw))"],
          solution: py(`
pw = input()
print("Panjang:", len(pw))
`),
        },
        {
          title: "Hitung angka",
          instructions: "Hitung banyaknya angka dengan loop dan `.isdigit()`, lalu tampilkan **Angka: 3**.",
          stdin: "rahasia123\n",
          codeChecks: [{ pattern: "\\.isdigit\\(\\s*\\)", message: "Periksa setiap karakter dengan .isdigit()." }],
          hints: ["Siapkan angka = 0 sebelum loop.", "for c in pw:\n    if c.isdigit():\n        angka = angka + 1"],
          solution: py(`
pw = input()
print("Panjang:", len(pw))
angka = 0
for c in pw:
    if c.isdigit():
        angka = angka + 1
print("Angka:", angka)
`),
        },
        {
          title: "Hitung huruf besar",
          instructions: "Dengan cara yang sama, hitung huruf besar dengan `.isupper()`: **Huruf besar: 0**.",
          stdin: "rahasia123\n",
          codeChecks: [{ pattern: "\\.isupper\\(\\s*\\)", message: "Pakai .isupper()." }],
          solution: py(`
pw = input()
print("Panjang:", len(pw))
angka = 0
for c in pw:
    if c.isdigit():
        angka = angka + 1
print("Angka:", angka)
besar = 0
for c in pw:
    if c.isupper():
        besar = besar + 1
print("Huruf besar:", besar)
`),
        },
        {
          title: "Kuat atau lemah",
          instructions: "Password **Kuat** kalau panjangnya minimal 8, punya angka, dan punya huruf besar. Selain itu **Lemah**. Tampilkan hasilnya di baris terakhir.",
          stdin: "rahasia123\n",
          codeChecks: [{ pattern: "\\band\\b", message: "Gabungkan ketiga syarat dengan and." }],
          hints: ["if len(pw) >= 8 and angka > 0 and besar > 0:"],
          solution: py(`
pw = input()
print("Panjang:", len(pw))
angka = 0
for c in pw:
    if c.isdigit():
        angka = angka + 1
print("Angka:", angka)
besar = 0
for c in pw:
    if c.isupper():
        besar = besar + 1
print("Huruf besar:", besar)
if len(pw) >= 8 and angka > 0 and besar > 0:
    print("Kuat")
else:
    print("Lemah")
`),
        },
        {
          title: "Saran",
          instructions: "Beri saran di paling bawah: kalau tidak ada huruf besar, tampilkan **Tambahkan huruf besar**.",
          stdin: "rahasia123\n",
          codeChecks: [{ pattern: "besar\\s*==\\s*0", message: "Periksa if besar == 0:." }],
          solution: py(`
pw = input()
print("Panjang:", len(pw))
angka = 0
for c in pw:
    if c.isdigit():
        angka = angka + 1
print("Angka:", angka)
besar = 0
for c in pw:
    if c.isupper():
        besar = besar + 1
print("Huruf besar:", besar)
if len(pw) >= 8 and angka > 0 and besar > 0:
    print("Kuat")
else:
    print("Lemah")
if besar == 0:
    print("Tambahkan huruf besar")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "`range` kelebihan satu",
      code: py(`
kata = "abc"
for i in range(len(kata) + 1):
    print(kata[i])
`),
      explain: "Indeksnya 0 sampai `len(kata) - 1`. `range(len(kata))` sudah tepat; menambah 1 membuat putaran terakhir meminta indeks yang tidak ada.",
      fix: py(`
kata = "abc"
for i in range(len(kata)):
    print(kata[i])
`),
    },
    {
      kind: "mistake",
      title: "`.isdigit()` pada angka",
      code: py(`
n = 2026
print(n.isdigit())
`),
      explain: "`.isdigit()` adalah metode **teks**. Angka tidak punya metode itu. Ubah dulu dengan `str()`.",
      fix: py(`
n = 2026
print(str(n).isdigit())
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Hitung huruf besar",
      task: "Hitung berapa huruf besar di dalam `teks`.",
      starterCode: py(`
teks = "Selamat Pagi Indonesia"
`) + "\n",
      solution: py(`
teks = "Selamat Pagi Indonesia"
besar = 0
for c in teks:
    if c.isupper():
        besar = besar + 1
print(besar)
`),
    },
    {
      kind: "try",
      title: "Singkatan",
      task: "Buat singkatan dari huruf besar di dalam `nama`, seperti target. Petunjuk: bangun teks baru dari setiap karakter yang `.isupper()`.",
      starterCode: py(`
nama = "Badan Pusat Statistik"
`) + "\n",
      solution: py(`
nama = "Badan Pusat Statistik"
singkatan = ""
for c in nama:
    if c.isupper():
        singkatan = singkatan + c
print(singkatan)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `for i in range(len(teks))` memberi indeks, dan `teks[i]` hurufnya.",
      "- `.isdigit()`, `.isalpha()`, `.isupper()`, `.islower()` memeriksa jenis karakter.",
      "- Hitung dengan akumulator angka, bangun teks baru dengan akumulator `\"\"`.",
      "",
      "## Ringkasan bab String",
      "",
      "| Alat | Dipakai untuk |",
      "|---|---|",
      "| `teks[i]`, `teks[-1]`, `len(teks)` | satu karakter, karakter terakhir, panjang |",
      "| `teks[a:b]`, `teks[::-1]` | potongan (b tidak ikut), membalik |",
      "| `.upper()` `.lower()` `.title()` `.strip()` `.replace()` | merapikan teks; simpan hasilnya |",
      "| `in`, `.count()`, `.find()`, `.startswith()`, `.endswith()` | mencari dan menghitung |",
      "| `.isdigit()` `.isalpha()` `.isupper()` + loop | memeriksa setiap karakter |",
      "",
      "Teks tidak pernah berubah. Setiap metode dan potongan membuat teks baru."
    ),
  ],
};

const L5_PAIR: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "output",
      code: py(`
print("123".isdigit())
`),
      options: ["True", "False", "123", ERROR],
      hints: ["Apakah semua karakternya angka?"],
      explanation: "1, 2 dan 3 semuanya angka.",
    },
    {
      kind: "output",
      code: py(`
print("Kelas7".isalpha())
`),
      options: ["False", "True", "Kelas", ERROR],
      hints: ["`.isalpha()` True kalau semuanya huruf. Bagaimana dengan 7?"],
      explanation: "7 bukan huruf, jadi hasilnya False.",
    },
    {
      kind: "output",
      code: py(`
kata = "ab"
for i in range(len(kata)):
    print(i, kata[i])
`),
      options: ["0 a\n1 b", "1 a\n2 b", "a\nb", "0 a\n1 b\n2"],
      hints: ["`range(len(kata))` memberi 0 dan 1."],
      explanation: "Indeks 0 dengan huruf a, lalu indeks 1 dengan huruf b.",
    },
    {
      kind: "output",
      code: py(`
besar = 0
for c in "BaCa":
    if c.isupper():
        besar = besar + 1
print(besar)
`),
      options: ["2", "4", "1", "0"],
      hints: ["Huruf besar di BaCa: B dan …"],
      explanation: "B dan C adalah huruf besar.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi metodenya supaya program menghitung angka di dalam teks. Output-nya `4`.",
      code: 'angka = 0\nfor c in "R2D2 12":\n    if c.[___]():\n        angka += 1\nprint(angka)',
      answers: [["isdigit"]],
      hints: ["Metode untuk memeriksa apakah karakter berupa angka."],
      explanation: "`.isdigit()`.",
    },
    {
      kind: "choice",
      prompt: "Loop mana yang memberi indeks setiap karakter di `teks`?",
      options: ["`for i in range(len(teks)):`", "`for i in teks:`", "`for i in range(teks):`", "`for i in len(teks):`"],
      answer: 0,
      hints: ["`range` butuh angka: berapa banyak karakter?"],
      explanation: "`range(len(teks))` memberi 0 sampai `len(teks) - 1`.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
angka = 0
for c in "a1b22":
    if c.isdigit():
        angka = angka + 1
print(angka)
`),
      options: ["3", "2", "5", "122"],
      explanation: "1, 2, 2: ada tiga angka.",
    },
    {
      kind: "output",
      code: py(`
hasil = ""
for c in "Ibu Kota Baru":
    if c.isupper():
        hasil = hasil + c
print(hasil)
`),
      options: ["IKB", "ibu", "I K B", "Ibu Kota Baru"],
      explanation: "Hanya huruf besar yang disambung: I, K, B.",
    },
    {
      kind: "typed",
      code: py(`
pw = input()
print(len(pw) >= 8)
`),
      stdin: "abc12345\n",
      explanation: "abc12345 panjangnya 8, dan 8 >= 8 bernilai True.",
    },
    {
      kind: "output",
      code: py(`
kata = "kopi"
for i in range(len(kata)):
    print(kata[i] * (i + 1))
`),
      options: ["k\noo\nppp\niiii", "k\no\np\ni", "kopi\nkopi", "kk\noo\npp\nii"],
      explanation: "Huruf di indeks i diulang i + 1 kali.",
    },
    {
      kind: "error",
      code: py(`
tahun = 2026
print(tahun.isdigit())
`),
      options: ["AttributeError", "TypeError", "NameError", "ValueError"],
      explanation: "Angka tidak punya metode `.isdigit()`: `AttributeError`. Itu metode teks.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menghitung banyaknya angka di dalam teks. Untuk Kelas 7A 2026, output-nya seharusnya 5. Satu baris salah. Baris yang mana?",
      code: py(`
teks = input()
angka = 0
for c in teks:
    if c.isalpha():
        angka = angka + 1
print(angka)
`),
      stdin: "Kelas 7A 2026\n",
      wrongLine: 4,
      fixed: "    if c.isdigit():",
      explanation: "Yang dihitung angka, jadi pakai `.isdigit()`, bukan `.isalpha()`.",
    },
    {
      kind: "vars",
      code: py(`
huruf = 0
angka = 0
for c in "R2D2":
    if c.isalpha():
        huruf = huruf + 1
    else:
        angka = angka + 1
`),
      vars: ["huruf", "angka"],
      explanation: "R dan D huruf, 2 dan 2 angka.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua yang bernilai `True`.",
      options: ['`"abc".isalpha()`', '`"12 3".isdigit()`', '`"ABC".isupper()`', '`"abc1".isalpha()`'],
      answer: [0, 2],
      explanation: "Spasi bukan angka, dan 1 bukan huruf.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah teks, lalu menampilkan banyaknya angka di dalamnya. Untuk Kelas 7A 2026:\n\n```text\n5\n```",
      solution: py(`
teks = input()
angka = 0
for c in teks:
    if c.isdigit():
        angka = angka + 1
print(angka)
`),
      tests: [{ input: "Kelas 7A 2026\n" }, { input: "halo\n" }, { input: "0812-3456\n", hidden: true }],
      explanation: "Akumulator yang bertambah setiap kali `.isdigit()` bernilai True.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah teks, lalu menampilkannya dengan setiap huruf vokal (a, i, u, e, o, besar maupun kecil) diganti `*`. Untuk Halo Dunia:\n\n```text\nH*l* D*n**\n```",
      solution: py(`
teks = input()
hasil = ""
for c in teks:
    if c.lower() in "aiueo":
        hasil = hasil + "*"
    else:
        hasil = hasil + c
print(hasil)
`),
      tests: [{ input: "Halo Dunia\n" }, { input: "xyz\n" }, { input: "IBU KOTA\n", hidden: true }],
      explanation: "Bangun teks baru. `c.lower() in \"aiueo\"` memeriksa vokal besar dan kecil.",
    },
    {
      kind: "fix",
      prompt: "Password disebut Kuat kalau panjangnya minimal 8 dan punya angka. Program ini salah untuk password yang tepat 8 karakter. Untuk abcdefg1:\n\n```text\nKuat\n```\n\nPerbaiki programnya.",
      starter: py(`
pw = input()
angka = 0
for c in pw:
    if c.isdigit():
        angka = angka + 1
if len(pw) > 8 and angka > 0:
    print("Kuat")
else:
    print("Lemah")
`) + "\n",
      solution: py(`
pw = input()
angka = 0
for c in pw:
    if c.isdigit():
        angka = angka + 1
if len(pw) >= 8 and angka > 0:
    print("Kuat")
else:
    print("Lemah")
`),
      tests: [{ input: "abcdefg1\n" }, { input: "abc1\n" }, { input: "abcdefghij\n", hidden: true }],
      explanation: "Minimal 8 artinya `>= 8`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB7: PyChapter = {
  chapterTitle: "Bab 7: String",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR, L5_PAIR],
};
