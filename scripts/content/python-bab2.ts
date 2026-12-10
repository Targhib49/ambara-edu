/**
 * Basic Python, Bab 2: Variabel dan Tipe Data (Dec 2026 revamp). Five
 * step-by-step lessons, each with its Pemanasan and Uji pemahaman. Variables,
 * names, reassignment, the four basic types and converting between them.
 * Only + and - for arithmetic (operators are Bab 3), no input() (Bab 4), no
 * f-strings (Bab 4). Built by scripts/setup-python-chapter.ts 2.
 */
import { GUIDED_TAIL, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Variabel: Menyimpan Nilai",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Sejauh ini, setiap nilai kamu tulis langsung di dalam `print()`. Bayangkan sebuah program yang menyebut nama seseorang sepuluh kali. Kalau namanya berganti, kamu harus mengubah sepuluh tempat!",
      "",
      "Program butuh cara untuk **mengingat** sebuah nilai, lalu memakainya berkali-kali. Caranya dengan **variabel**.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membuat variabel dengan tanda `=`",
      "- memakai isi variabel di `print()`",
      "- beda `nama` dan `\"nama\"`",
      "- apa yang terjadi kalau variabel dipakai sebelum dibuat"
    ),
    md(
      "## Variabel itu seperti kotak berlabel",
      "",
      "Bayangkan sebuah kotak dengan label di luarnya. Kamu menaruh sesuatu di dalamnya, lalu nanti cukup menyebut labelnya untuk mengambil isinya.",
      "",
      "```python",
      "nama = \"Sari\"",
      "```",
      "",
      "Baris ini artinya: *buat kotak berlabel `nama`, lalu simpan teks `\"Sari\"` di dalamnya.*",
      "",
      "- Di **kiri** tanda `=`: nama variabelnya (labelnya).",
      "- Di **kanan** tanda `=`: nilai yang disimpan.",
      "",
      "Di Python, `=` **bukan** berarti *sama dengan* seperti di matematika. Bacalah sebagai **simpan ke**."
    ),
    { kind: "example", lead: "Setelah disimpan, sebut nama variabelnya (tanpa tanda kutip) untuk memakai isinya:", code: py(`
nama = "Sari"
print(nama)
`) },
    md(
      "Membuat variabel saja tidak menampilkan apa-apa. Baris `nama = \"Sari\"` hanya menyimpan. Yang menampilkan tetap `print()`.",
      "",
      "## Satu variabel, dipakai berkali-kali"
    ),
    { kind: "example", code: py(`
nama = "Sari"
print("Halo,", nama)
print(nama, "sedang belajar Python")
print("Semangat,", nama)
`) },
    md("Sekarang coba ganti isinya menjadi `\"Budi\"`. Cukup ubah **satu** baris, dan ketiga kalimat ikut berubah:"),
    { kind: "example", code: py(`
nama = "Budi"
print("Halo,", nama)
print(nama, "sedang belajar Python")
print("Semangat,", nama)
`) },
    md(
      "## Variabel bisa menyimpan angka",
      "",
      "Variabel tidak hanya untuk teks. Angka dan hasil hitungan juga bisa disimpan. Python menghitung bagian kanan dulu, baru menyimpan **hasilnya**."
    ),
    { kind: "example", code: py(`
kelas = 7
harga = 3000 + 2000
print("Kelas:", kelas)
print("Harga:", harga)
`) },
    md(
      "## `nama` atau `\"nama\"`?",
      "",
      "Ini perbedaan yang sangat penting:",
      "",
      "- `nama` **tanpa** tanda kutip: Python mencari variabel bernama `nama` dan memakai **isinya**.",
      "- `\"nama\"` **dengan** tanda kutip: itu hanya **teks** berisi huruf n-a-m-a."
    ),
    { kind: "example", code: py(`
nama = "Sari"
print(nama)
print("nama")
`) },
    md(
      "## Dipakai sebelum dibuat",
      "",
      "Ingat, Python menjalankan program dari atas ke bawah. Kalau sebuah variabel dipakai **sebelum** baris yang membuatnya, Python belum mengenalnya."
    ),
    { kind: "crash", lead: "`Mulai` sempat tampil. Di baris 2, `kota` belum pernah dibuat, jadi muncul `NameError`.", code: py(`
print("Mulai")
print(kota)
kota = "Bandung"
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nama = "Sari"
kelas = 7
print(nama)
print("kelas", kelas)
print("nama")
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["Sari\nkelas 7\nnama", "Sari\nkelas 7\nSari", "nama\nkelas kelas\nnama", "Sari\n7\nnama"],
        explanation: "Baris 3 memakai isi variabel `nama`, yaitu Sari. Di baris 4, `\"kelas\"` adalah teks dan `kelas` adalah variabel berisi 7. Baris 5 mencetak teks `\"nama\"` apa adanya.",
      },
      notes: {
        1: "Kotak nama berisi \"Sari\". Belum ada yang tampil.",
        2: "Kotak kelas berisi 7.",
        4: "\"kelas\" (teks) lalu kelas (isi variabel: 7).",
        5: "Ada tanda kutip, jadi yang tampil teks nama, bukan isi variabelnya.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Kartu pelajar",
      intro: GUIDED_TAIL,
      starterCode: py(`
nama = "Sari"
`) + "\n",
      steps: [
        {
          title: "Tampilkan isinya",
          instructions: "Variabel `nama` sudah dibuat. Tambahkan `print()` yang menampilkan **isi** variabel itu.",
          codeChecks: [{ pattern: "print\\(\\s*nama\\s*\\)", message: "Tampilkan variabelnya: print(nama), tanpa tanda kutip." }],
          hints: ["Tulis nama variabelnya di dalam print(), tanpa tanda kutip."],
          solution: py(`
nama = "Sari"
print(nama)
`),
        },
        {
          title: "Variabel kedua",
          instructions: "Buat variabel `kelas` berisi angka **7**, lalu tampilkan dengan `print(\"Kelas:\", kelas)`.",
          codeChecks: [{ pattern: "^kelas\\s*=\\s*7\\s*$", message: "Buat variabelnya dulu: kelas = 7" }],
          solution: py(`
nama = "Sari"
print(nama)
kelas = 7
print("Kelas:", kelas)
`),
        },
        {
          title: "Variabel ketiga",
          instructions: "Buat variabel `sekolah` berisi teks **SMP Harapan**, lalu tampilkan dengan awalan `Sekolah:` seperti baris kelas.",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Sekolah:[\"']\\s*,\\s*sekolah\\s*\\)", message: "Tampilkan isi variabel sekolah, bukan teksnya langsung." }],
          hints: ["Teks disimpan dengan tanda kutip: sekolah = \"SMP Harapan\"."],
          solution: py(`
nama = "Sari"
print(nama)
kelas = 7
print("Kelas:", kelas)
sekolah = "SMP Harapan"
print("Sekolah:", sekolah)
`),
        },
        {
          title: "Beri label",
          instructions: "Ubah `print(nama)` supaya tampil dengan awalan juga: **Nama: Sari**.",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Nama:[\"']\\s*,\\s*nama\\s*\\)", message: "Pakai print(\"Nama:\", nama)." }],
          solution: py(`
nama = "Sari"
print("Nama:", nama)
kelas = 7
print("Kelas:", kelas)
sekolah = "SMP Harapan"
print("Sekolah:", sekolah)
`),
        },
        {
          title: "Kartu untuk teman",
          instructions: "Buat kartu untuk temanmu: ganti isi `nama` menjadi **Budi** dan `kelas` menjadi **8**. Ubah di baris pembuatan variabelnya saja, `print()`-nya jangan diubah.",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Nama:[\"']\\s*,\\s*nama\\s*\\)", message: "Biarkan print(\"Nama:\", nama) seperti semula. Ganti isinya di baris nama = ..." }],
          solution: py(`
nama = "Budi"
print("Nama:", nama)
kelas = 8
print("Kelas:", kelas)
sekolah = "SMP Harapan"
print("Sekolah:", sekolah)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Memberi tanda kutip pada nama variabel",
      code: py(`
hobi = "menggambar"
print("Hobiku:", "hobi")
`),
      explain: "Tidak ada error, tapi yang tampil kata *hobi*, bukan isinya. Dengan tanda kutip, `\"hobi\"` hanyalah teks.",
      fix: py(`
hobi = "menggambar"
print("Hobiku:", hobi)
`),
    },
    {
      kind: "mistake",
      title: "Memakai variabel sebelum dibuat",
      code: py(`
print("Warna favorit:", warna)
warna = "biru"
`),
      explain: "Python membaca dari atas. Saat baris 1 dijalankan, `warna` belum ada.",
      fix: py(`
warna = "biru"
print("Warna favorit:", warna)
`),
    },
    {
      kind: "mistake",
      title: "Terbalik: nilai di kiri, nama di kanan",
      code: py(`
"Sari" = nama
print(nama)
`),
      explain: "Nama variabel selalu di **kiri** `=`, nilainya di **kanan**. Python tidak bisa menyimpan sesuatu ke dalam teks `\"Sari\"`.",
      fix: py(`
nama = "Sari"
print(nama)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Cukup ubah sekali",
      task: "Program ini menyebut nama yang sama tiga kali. Tulis ulang dengan sebuah variabel `nama`, supaya kalau namanya berganti, cukup satu baris yang diubah. Output-nya harus tetap sama dengan target.",
      starterCode: py(`
print("Selamat datang, Dika")
print("Dika sedang belajar Python")
print("Sampai jumpa, Dika")
`) + "\n",
      solution: py(`
nama = "Dika"
print("Selamat datang,", nama)
print(nama, "sedang belajar Python")
print("Sampai jumpa,", nama)
`),
    },
    {
      kind: "try",
      title: "Profil hewan peliharaan",
      task: "Simpan nama hewan, jenisnya, dan umurnya di tiga variabel `nama_hewan`, `jenis` dan `umur`, lalu tampilkan seperti target.",
      starterCode: "# Simpan datanya di variabel, lalu tampilkan\n",
      solution: py(`
nama_hewan = "Mochi"
jenis = "kucing"
umur = 2
print("Nama:", nama_hewan)
print("Jenis:", jenis)
print("Umur:", umur, "tahun")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- **Variabel** menyimpan sebuah nilai supaya bisa dipakai lagi: `nama = \"Sari\"`.",
      "- Tanda `=` artinya **simpan ke**: nama di kiri, nilai di kanan.",
      "- Tulis nama variabel **tanpa** tanda kutip untuk memakai isinya. `\"nama\"` hanyalah teks.",
      "- Variabel harus dibuat **sebelum** dipakai, kalau tidak muncul `NameError`.",
      "",
      "Berikutnya: aturan memberi nama variabel."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
nama = "Ani"
print(nama)
`),
      options: ["Ani", "nama", "\"Ani\"", ERROR],
      hints: ["Di print(), `nama` ditulis tanpa tanda kutip.", "Jadi yang tampil adalah isi variabelnya."],
      explanation: "`nama` tanpa tanda kutip berarti isi variabel, yaitu Ani. Tanda kutipnya tidak ikut tampil.",
    },
    {
      kind: "output",
      code: py(`
kota = "Bandung"
print("kota")
`),
      options: ["kota", "Bandung", "\"kota\"", ERROR],
      hints: ["Perhatikan tanda kutip di dalam print().", "Kalau ada tanda kutip, itu teks biasa."],
      explanation: "`\"kota\"` memakai tanda kutip, jadi itu teks berisi kata kota, bukan variabelnya.",
    },
    {
      kind: "output",
      code: py(`
x = 5
print("x =", x)
`),
      options: ["x = 5", "5 = 5", "x = x", "x =5"],
      hints: ["Bagian pertama teks, bagian kedua variabel.", "print() menaruh spasi di antara keduanya."],
      explanation: "Teks `\"x =\"` tampil apa adanya, lalu spasi, lalu isi `x` yaitu 5.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya program menampilkan `Rudi`.",
      code: '[___] = "Rudi"\nprint(nama)',
      answers: [["nama"]],
      hints: ["Baris 2 memakai variabel bernama `nama`.", "Variabel itu harus dibuat di baris 1."],
      explanation: "Baris 2 menampilkan `nama`, jadi baris 1 harus menyimpan \"Rudi\" ke variabel `nama`.",
    },
    {
      kind: "error",
      code: py(`
print(umur)
umur = 12
`),
      options: ["NameError", "SyntaxError", "IndentationError", "ZeroDivisionError"],
      hints: ["Python membaca dari atas ke bawah.", "Saat baris 1 dijalankan, apakah `umur` sudah ada?"],
      explanation: "`umur` dipakai di baris 1, padahal baru dibuat di baris 2: `NameError`.",
    },
    {
      kind: "choice",
      prompt: "Apa arti baris `skor = 90` di Python?",
      options: ["Simpan nilai 90 ke variabel bernama skor", "Periksa apakah skor sama dengan 90", "Tampilkan 90 di layar", "Ubah angka 90 menjadi skor"],
      answer: 0,
      hints: ["Di Python, `=` dibaca *simpan ke*."],
      explanation: "Tanda `=` menyimpan nilai di kanan ke variabel di kiri. Tidak ada yang ditampilkan.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
buah = "apel"
jumlah = 3
print(jumlah, buah)
`),
      options: ["3 apel", "apel 3", "jumlah buah", "3apel"],
      explanation: "Isi `jumlah` (3) ditampilkan dulu, lalu isi `buah` (apel), dipisah spasi.",
    },
    {
      kind: "typed",
      code: py(`
sapa = "Halo"
print(sapa, sapa)
`),
      explanation: "Variabel yang sama boleh dipakai dua kali: Halo Halo.",
    },
    {
      kind: "output",
      code: py(`
harga = 2000 + 500
print(harga)
`),
      options: ["2500", "2000 + 500", "harga", "2000500"],
      explanation: "Python menghitung bagian kanan dulu, lalu menyimpan hasilnya (2500) ke `harga`.",
    },
    {
      kind: "output",
      code: py(`
nama = "Dika"
print("Halo, nama")
`),
      options: ["Halo, nama", "Halo, Dika", "Halo, \"Dika\"", ERROR],
      explanation: "Kata `nama` berada di dalam tanda kutip, jadi itu bagian dari teks, bukan variabel.",
    },
    {
      kind: "errorLine",
      code: py(`
hewan = "kucing"
print(hewan)
print(warna)
warna = "putih"
`),
      options: [1, 2, 3, 4],
      explanation: "Di baris 3, `warna` belum dibuat. Variabelnya baru dibuat di baris 4.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Nama: Lia` dan `Kelas: 8`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = "Lia"
kelas = 8
print("Nama:", "nama")
print("Kelas:", kelas)
`),
      wrongLine: 3,
      fixed: 'print("Nama:", nama)',
      explanation: "Di baris 3, `\"nama\"` diberi tanda kutip sehingga yang tampil teks *nama*, bukan isinya.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi dengan memakai variabelnya supaya output-nya `Saya tinggal di Medan`.",
      code: 'kota = "Medan"\nprint("Saya tinggal di", [___])',
      answers: [["kota"]],
      explanation: "Tulis nama variabelnya, `kota`, tanpa tanda kutip.",
    },
    {
      kind: "choice",
      prompt: "Baris mana yang menyimpan angka 10 ke variabel `skor`?",
      options: ["`skor = 10`", "`10 = skor`", "`\"skor\" = 10`", "`print(skor = 10)`"],
      answer: 0,
      explanation: "Nama variabel di kiri, nilai di kanan, tanpa tanda kutip pada namanya.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang benar untuk membuat variabel.",
      options: ["`umur = 13`", "`nama = \"Ani\"`", "`13 = umur`", "`\"nama\" = \"Ani\"`"],
      answer: [0, 1],
      explanation: "Variabel dibuat dengan nama di kiri `=`. Angka atau teks tidak bisa berada di kiri.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan:\n\n```text\nHobiku: membaca\n```\n\nAda dua kesalahan. Perbaiki.",
      starter: py(`
hobi = "membaca
print("Hobiku:", "hobi")
`) + "\n",
      solution: py(`
hobi = "membaca"
print("Hobiku:", hobi)
`),
      explanation: "Tanda kutip penutup di baris 1 terlupa, dan di baris 2 `hobi` tidak boleh diberi tanda kutip.",
    },
    {
      kind: "write",
      prompt: "Simpan judul buku di variabel `judul` dan jumlah halamannya di variabel `halaman`, lalu tampilkan:\n\n```text\nJudul: Petualangan di Hutan\nHalaman: 120\n```",
      solution: py(`
judul = "Petualangan di Hutan"
halaman = 120
print("Judul:", judul)
print("Halaman:", halaman)
`),
      explanation: "Buat dua variabel dulu, lalu tampilkan masing-masing dengan labelnya.",
    },
    {
      kind: "write",
      prompt: "Simpan teks `mangga` di variabel `buah`, lalu pakai variabel itu dua kali untuk menampilkan:\n\n```text\nAku suka mangga\nmangga itu manis\n```",
      solution: py(`
buah = "mangga"
print("Aku suka", buah)
print(buah, "itu manis")
`),
      explanation: "Variabel yang sama bisa dipakai di beberapa `print()`, di awal maupun di akhir kalimat.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Memberi Nama Variabel",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Kamu bebas memilih nama variabel, tapi ada **aturan** yang harus dipatuhi, kalau tidak Python menolak programmu. Selain itu, nama yang **jelas** membuat program jauh lebih mudah dibaca.",
      "",
      "**Yang akan kamu pelajari:**",
      "- aturan nama variabel: huruf, angka dan garis bawah",
      "- huruf besar dan huruf kecil itu berbeda",
      "- kata-kata khusus Python yang tidak boleh dipakai",
      "- memilih nama yang baik"
    ),
    md(
      "## Aturan nama variabel",
      "",
      "1. Hanya boleh berisi **huruf**, **angka**, dan **garis bawah** `_`.",
      "2. **Tidak boleh diawali angka**: `nilai2` boleh, `2nilai` tidak.",
      "3. **Tidak boleh ada spasi**. Untuk nama dua kata, sambung dengan garis bawah: `nilai_ujian`.",
      "4. Tidak boleh memakai **kata khusus** Python, seperti `if`, `for`, `while`, `True`, `False`.",
      "",
      "Tanda lain seperti `-`, `.` atau `!` juga tidak boleh."
    ),
    { kind: "example", lead: "Semua nama ini sah:", code: py(`
nilai_ujian = 90
nilai2 = 85
_rahasia = "abc"
NamaLengkap = "Sari Dewi"
print(nilai_ujian, nilai2, _rahasia, NamaLengkap)
`) },
    md(
      "## Huruf besar dan kecil itu berbeda",
      "",
      "Bagi Python, `nilai`, `Nilai` dan `NILAI` adalah **tiga variabel yang berbeda**. Istilahnya, Python itu *case-sensitive*."
    ),
    { kind: "example", code: py(`
nilai = 80
Nilai = 95
print(nilai)
print(Nilai)
`) },
    md(
      "## Memilih nama yang baik",
      "",
      "Nama `x` atau `a` memang sah, tapi tidak menjelaskan apa-apa. Bandingkan dua program yang hasilnya sama ini:"
    ),
    { kind: "example", code: py(`
a = 25000
b = 5000
print(a, b)
`) },
    { kind: "example", code: py(`
harga_buku = 25000
harga_pensil = 5000
print(harga_buku, harga_pensil)
`) },
    md(
      "Program kedua langsung bisa dipahami tanpa penjelasan. Kebiasaan programmer Python:",
      "",
      "- pakai **huruf kecil**, dan sambung kata dengan garis bawah: `jumlah_siswa`, `nilai_akhir` (gaya ini disebut *snake_case*);",
      "- pilih nama yang menjelaskan **isinya**;",
      "- jangan terlalu panjang: `jumlah_siswa` lebih enak dibaca daripada `jumlah_seluruh_siswa_di_kelas_ini`."
    ),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
skor = 10
Skor = 20
SKOR = 30
print(skor)
print(Skor)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["10\n20", "30\n30", "10\n10", "20\n20"],
        explanation: "`skor`, `Skor` dan `SKOR` adalah tiga variabel berbeda karena huruf besar-kecilnya berbeda. Masing-masing menyimpan nilainya sendiri.",
      },
      notes: {
        2: "Skor (S besar) adalah variabel baru. skor tetap 10.",
        3: "SKOR juga variabel lain lagi.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Data buku",
      intro: GUIDED_TAIL,
      starterCode: py(`
x = "Kancil yang Cerdik"
print(x)
`) + "\n",
      steps: [
        {
          title: "Nama yang jelas",
          instructions: "Nama `x` tidak menjelaskan isinya. Ganti namanya menjadi `judul_buku`, di **kedua** baris, lalu tampilkan dengan awalan: **Judul: Kancil yang Cerdik**.",
          codeChecks: [
            { pattern: "^judul_buku\\s*=", message: "Simpan judulnya di variabel judul_buku." },
            { pattern: "print\\(\\s*[\"']Judul:[\"']\\s*,\\s*judul_buku\\s*\\)", message: "Tampilkan dengan print(\"Judul:\", judul_buku)." },
          ],
          hints: ["Baris 1: judul_buku = \"Kancil yang Cerdik\".", "Baris 2: print(\"Judul:\", judul_buku)."],
          solution: py(`
judul_buku = "Kancil yang Cerdik"
print("Judul:", judul_buku)
`),
        },
        {
          title: "Jumlah halaman",
          instructions: "Tambahkan variabel `jumlah_halaman` berisi **48**, lalu tampilkan: **Halaman: 48**.",
          codeChecks: [{ pattern: "^jumlah_halaman\\s*=\\s*48", message: "Buat variabel jumlah_halaman = 48 (nama dua kata disambung garis bawah)." }],
          hints: ["Nama variabel tidak boleh ada spasinya: `jumlah halaman` akan error."],
          solution: py(`
judul_buku = "Kancil yang Cerdik"
print("Judul:", judul_buku)
jumlah_halaman = 48
print("Halaman:", jumlah_halaman)
`),
        },
        {
          title: "Penulis",
          instructions: "Tambahkan variabel `nama_penulis` berisi **Rina Sari**, lalu tampilkan: **Penulis: Rina Sari**.",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Penulis:[\"']\\s*,\\s*nama_penulis\\s*\\)", message: "Tampilkan isi variabel nama_penulis." }],
          solution: py(`
judul_buku = "Kancil yang Cerdik"
print("Judul:", judul_buku)
jumlah_halaman = 48
print("Halaman:", jumlah_halaman)
nama_penulis = "Rina Sari"
print("Penulis:", nama_penulis)
`),
        },
        {
          title: "Tahun terbit",
          instructions: "Tambahkan variabel `tahun_terbit` berisi **2024**, lalu tampilkan: **Terbit: 2024**.",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Terbit:[\"']\\s*,\\s*tahun_terbit\\s*\\)", message: "Tampilkan isi variabel tahun_terbit." }],
          solution: py(`
judul_buku = "Kancil yang Cerdik"
print("Judul:", judul_buku)
jumlah_halaman = 48
print("Halaman:", jumlah_halaman)
nama_penulis = "Rina Sari"
print("Penulis:", nama_penulis)
tahun_terbit = 2024
print("Terbit:", tahun_terbit)
`),
        },
        {
          title: "Buku kedua",
          instructions: "Ganti datanya untuk buku lain: judul **Si Kura-kura**, **36** halaman. Ubah di baris pembuatan variabelnya saja.",
          codeChecks: [{ pattern: "print\\(\\s*[\"']Halaman:[\"']\\s*,\\s*jumlah_halaman\\s*\\)", message: "Biarkan print-nya. Ganti nilainya di baris jumlah_halaman = ..." }],
          solution: py(`
judul_buku = "Si Kura-kura"
print("Judul:", judul_buku)
jumlah_halaman = 36
print("Halaman:", jumlah_halaman)
nama_penulis = "Rina Sari"
print("Penulis:", nama_penulis)
tahun_terbit = 2024
print("Terbit:", tahun_terbit)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Nama diawali angka",
      code: py(`
2nilai = 90
print(2nilai)
`),
      explain: "Nama variabel tidak boleh diawali angka. Taruh angkanya di belakang: `nilai2`.",
      fix: py(`
nilai2 = 90
print(nilai2)
`),
    },
    {
      kind: "mistake",
      title: "Nama yang berisi spasi",
      code: py(`
nilai ujian = 90
print(nilai ujian)
`),
      explain: "Python membaca `nilai` dan `ujian` sebagai dua kata terpisah dan bingung. Sambung dengan garis bawah.",
      fix: py(`
nilai_ujian = 90
print(nilai_ujian)
`),
    },
    {
      kind: "mistake",
      title: "Huruf besar-kecil tidak sama",
      code: py(`
nama = "Sari"
print(Nama)
`),
      explain: "Variabel yang dibuat bernama `nama` (huruf kecil). `Nama` dengan N besar adalah nama lain yang belum pernah dibuat.",
      fix: py(`
nama = "Sari"
print(nama)
`),
    },
    {
      kind: "mistake",
      title: "Memakai kata khusus Python",
      code: py(`
for = 3
print(for)
`),
      explain: "`for` adalah kata khusus Python (dipakai untuk perulangan), jadi tidak bisa dijadikan nama variabel. Pilih nama lain, misalnya `jumlah`.",
      fix: py(`
jumlah = 3
print(jumlah)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Rapikan namanya",
      task: "Program ini jalan, tapi nama variabelnya tidak jelas. Ganti `a`, `b` dan `c` dengan nama yang menjelaskan isinya (misalnya `nama_siswa`, `kelas`, `kota`). Output-nya harus tetap sama dengan target.",
      starterCode: py(`
a = "Budi"
b = 8
c = "Surabaya"
print("Nama:", a)
print("Kelas:", b)
print("Kota:", c)
`) + "\n",
      solution: py(`
nama_siswa = "Budi"
kelas = 8
kota = "Surabaya"
print("Nama:", nama_siswa)
print("Kelas:", kelas)
print("Kota:", kota)
`),
    },
    {
      kind: "try",
      title: "Perbaiki nama-namanya",
      task: "Hapus tanda `#` di depan ketiga baris ini. Setiap nama variabelnya melanggar satu aturan, jadi programnya akan error. Perbaiki semuanya sampai output-nya sama dengan target.",
      starterCode: py(`
# nama depan = "Dewi"
# 1kelas = 7
# print(nama depan, 1kelas)
`) + "\n",
      solution: py(`
nama_depan = "Dewi"
kelas1 = 7
print(nama_depan, kelas1)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Nama variabel berisi **huruf, angka, dan `_`**, tidak boleh diawali angka, tidak boleh ada spasi.",
      "- Huruf besar dan kecil **berbeda**: `nama` dan `Nama` adalah dua variabel.",
      "- Kata khusus Python seperti `if`, `for`, `True` tidak boleh dipakai.",
      "- Pilih nama yang menjelaskan isinya, dengan gaya *snake_case*: `jumlah_siswa`.",
      "",
      "Berikutnya: mengubah isi variabel."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "Nama variabel mana yang sah di Python?",
      options: ["`nilai_ujian`", "`nilai ujian`", "`2nilai`", "`nilai-ujian`"],
      answer: 0,
      hints: ["Spasi dan tanda `-` tidak boleh.", "Nama juga tidak boleh diawali angka."],
      explanation: "`nilai_ujian` hanya berisi huruf dan garis bawah. Yang lain memakai spasi, diawali angka, atau memakai `-`.",
    },
    {
      kind: "error",
      code: py(`
1nama = "Ani"
print(1nama)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      hints: ["Lihat huruf pertama nama variabelnya.", "Nama yang salah aturan adalah kesalahan penulisan."],
      explanation: "Nama variabel diawali angka melanggar aturan penulisan: `SyntaxError`.",
    },
    {
      kind: "output",
      code: py(`
Kota = "Solo"
kota = "Bogor"
print(Kota)
`),
      options: ["Solo", "Bogor", "Solo\nBogor", ERROR],
      hints: ["`Kota` dan `kota` itu sama atau berbeda?", "Huruf besar-kecil membuat namanya berbeda."],
      explanation: "`Kota` (K besar) dan `kota` adalah dua variabel berbeda. `Kota` berisi Solo.",
    },
    {
      kind: "error",
      code: py(`
warna = "biru"
print(Warna)
`),
      options: ["NameError", "SyntaxError", "IndentationError", "ZeroDivisionError"],
      hints: ["Bandingkan huruf pertama di baris 1 dan baris 2."],
      explanation: "Yang dibuat `warna`, yang dipakai `Warna`. Bagi Python itu nama yang belum ada: `NameError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi nama variabel di baris 1 supaya sama dengan yang dipakai di baris 2.",
      code: 'nama[___]siswa = "Rani"\nprint(nama_siswa)',
      answers: [["_"]],
      hints: ["Nama dua kata disambung dengan satu tanda."],
      explanation: "Kata `nama` dan `siswa` disambung dengan garis bawah: `nama_siswa`.",
    },
    {
      kind: "choice",
      prompt: "Mana yang tidak boleh dipakai sebagai nama variabel?",
      options: ["`for`", "`skor`", "`skor2`", "`_skor`"],
      answer: 0,
      hints: ["Ada kata yang sudah punya arti khusus di Python."],
      explanation: "`for` adalah kata khusus Python untuk perulangan, jadi tidak bisa jadi nama variabel.",
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Pilih semua nama variabel yang sah.",
      options: ["`harga_buku`", "`hargaBuku`", "`harga buku`", "`3harga`"],
      answer: [0, 1],
      explanation: "`harga_buku` dan `hargaBuku` sah (walau gaya Python biasanya `harga_buku`). Spasi dan angka di awal tidak boleh.",
    },
    {
      kind: "error",
      code: py(`
nilai rata = 80
print(nilai rata)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      explanation: "Nama variabel tidak boleh berisi spasi: `SyntaxError`.",
    },
    {
      kind: "output",
      code: py(`
a = 1
A = 2
print(a, A)
`),
      options: ["1 2", "2 2", "1 1", ERROR],
      explanation: "`a` dan `A` adalah dua variabel berbeda, masing-masing dengan isinya sendiri.",
    },
    {
      kind: "errorLine",
      code: py(`
nama_siswa = "Joko"
kelas = 9
print(nama_siswa)
print(Kelas)
`),
      options: [1, 2, 3, 4],
      explanation: "Di baris 4, `Kelas` memakai K besar, padahal variabelnya `kelas`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan judul lalu penulisnya. Satu baris salah. Baris yang mana?",
      code: py(`
judul = "Pelangi"
penulis = "Ana"
print(judul)
print(Penulis)
`),
      wrongLine: 4,
      fixed: "print(penulis)",
      explanation: "Variabelnya bernama `penulis` (huruf kecil), bukan `Penulis`.",
    },
    {
      kind: "choice",
      prompt: "Kamu ingin menyimpan berat badan dalam kilogram. Nama mana yang paling baik?",
      options: ["`berat_badan`", "`x`", "`bb123`", "`Berat Badan`"],
      answer: 0,
      explanation: "`berat_badan` sah dan menjelaskan isinya. `x` dan `bb123` sah tapi tidak jelas, `Berat Badan` berisi spasi.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi dengan memakai variabelnya supaya output-nya `Jumlah siswa: 32`.",
      code: 'jumlah_siswa = 32\nprint("Jumlah siswa:", [___])',
      answers: [["jumlah_siswa"]],
      explanation: "Tulis nama variabel persis seperti saat dibuat: `jumlah_siswa`.",
    },
    {
      kind: "error",
      code: py(`
if = 3
print(if)
`),
      options: ["SyntaxError", "NameError", "IndentationError", "ZeroDivisionError"],
      explanation: "`if` adalah kata khusus Python, jadi tidak boleh dipakai sebagai nama variabel: `SyntaxError`.",
    },
    {
      kind: "output",
      code: py(`
skor = 10
skor2 = 20
print(skor2, skor)
`),
      options: ["20 10", "10 20", "skor2 skor", "20 20"],
      explanation: "`skor` dan `skor2` adalah dua variabel berbeda. `skor2` (20) ditampilkan dulu.",
    },
    {
      kind: "fix",
      prompt: "Program ini error karena nama variabelnya. Perbaiki sampai output-nya:\n\n```text\nSinta Dewi\n8\n```",
      starter: py(`
nama lengkap = "Sinta Dewi"
1kelas = 8
print(nama lengkap)
print(1kelas)
`) + "\n",
      solution: py(`
nama_lengkap = "Sinta Dewi"
kelas = 8
print(nama_lengkap)
print(kelas)
`),
      explanation: "Ganti spasi dengan garis bawah (`nama_lengkap`) dan jangan awali nama dengan angka (`kelas`).",
    },
    {
      kind: "write",
      prompt: "Buat variabel `nama_hewan` berisi `Kucing` dan `jumlah_kaki` berisi `4`, lalu pakai keduanya dalam satu `print()` untuk menampilkan:\n\n```text\nKucing punya 4 kaki\n```",
      solution: py(`
nama_hewan = "Kucing"
jumlah_kaki = 4
print(nama_hewan, "punya", jumlah_kaki, "kaki")
`),
      explanation: "Satu `print()` bisa berisi variabel dan teks bergantian, dipisah koma.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Mengubah Isi Variabel",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Skor dalam game bertambah, uang tabungan berkurang saat dipakai, level naik. Nilai-nilai seperti ini **berubah** selama program berjalan. Variabel bisa diisi ulang kapan saja.",
      "",
      "**Yang akan kamu pelajari:**",
      "- mengganti isi variabel",
      "- menambah atau mengurangi isi variabel: `skor = skor + 5`",
      "- isi variabel pada saat baris itu dijalankan",
      "- menukar isi dua variabel"
    ),
    md(
      "## Isi yang lama diganti",
      "",
      "Kalau sebuah variabel diberi nilai lagi, isi yang lama **dibuang** dan diganti yang baru. Kotaknya tetap satu, isinya berganti."
    ),
    { kind: "example", code: py(`
cuaca = "cerah"
print("Pagi:", cuaca)
cuaca = "hujan"
print("Sore:", cuaca)
`) },
    md(
      "Perhatikan: baris 2 menampilkan *cerah*, karena saat baris 2 dijalankan, isinya memang masih cerah. Python tidak melihat ke bawah.",
      "",
      "## Menambah isi variabel",
      "",
      "Baris seperti ini sering sekali dipakai:",
      "",
      "```python",
      "skor = skor + 5",
      "```",
      "",
      "Di matematika ini mustahil, tapi ingat: `=` artinya **simpan ke**. Python mengerjakan bagian **kanan dulu**: ambil isi `skor`, tambah 5. Lalu hasilnya disimpan lagi ke `skor`."
    ),
    { kind: "example", code: py(`
skor = 10
print(skor)
skor = skor + 5
print(skor)
skor = skor - 3
print(skor)
`) },
    md(
      "## Menyalin isi variabel",
      "",
      "`b = a` artinya: simpan **isi** `a` saat ini ke `b`. Setelah itu keduanya berdiri sendiri. Mengubah `a` belakangan tidak mengubah `b`."
    ),
    { kind: "example", code: py(`
a = 5
b = a
a = 9
print("a:", a)
print("b:", b)
`) },
    md(
      "## Menukar isi dua variabel",
      "",
      "Bayangkan dua gelas berisi teh dan kopi, dan kamu ingin menukar isinya. Kamu butuh **gelas ketiga** untuk menampung sementara. Begitu juga di Python:"
    ),
    { kind: "example", code: py(`
gelas_a = "teh"
gelas_b = "kopi"
sementara = gelas_a
gelas_a = gelas_b
gelas_b = sementara
print("A:", gelas_a)
print("B:", gelas_b)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
koin = 10
print(koin)
koin = koin + 5
print(koin)
koin = 3
print(koin)
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["10\n15\n3", "10\n10\n3", "10\n15\n18", "3\n3\n3"],
        explanation: "Setiap `print()` menampilkan isi `koin` pada saat itu: 10, lalu 10 + 5 = 15, lalu diganti menjadi 3.",
      },
      notes: {
        3: "Kanan dulu: isi koin (10) + 5 = 15, lalu disimpan lagi ke koin.",
        5: "Isi lama (15) dibuang, diganti 3.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Tabungan",
      intro: GUIDED_TAIL,
      starterCode: py(`
tabungan = 0
print("Tabungan:", tabungan)
`) + "\n",
      steps: [
        {
          title: "Menabung",
          instructions: "Kamu menabung **5000**. Di bawah program, tambahkan isi `tabungan` dengan 5000, lalu tampilkan lagi dengan `print(\"Tabungan:\", tabungan)`.",
          codeChecks: [{ pattern: "tabungan\\s*=\\s*tabungan\\s*\\+\\s*5000", message: "Tambahkan ke isi yang lama: tabungan = tabungan + 5000" }],
          hints: ["Pakai pola variabel = variabel + angka.", "tabungan = tabungan + 5000"],
          solution: py(`
tabungan = 0
print("Tabungan:", tabungan)
tabungan = tabungan + 5000
print("Tabungan:", tabungan)
`),
        },
        {
          title: "Menabung lagi",
          instructions: "Besoknya kamu menabung **2000**. Tambahkan lagi, lalu tampilkan.",
          codeChecks: [{ pattern: "tabungan\\s*=\\s*tabungan\\s*\\+\\s*2000", message: "Tambahkan 2000 ke isi tabungan: tabungan = tabungan + 2000" }],
          solution: py(`
tabungan = 0
print("Tabungan:", tabungan)
tabungan = tabungan + 5000
print("Tabungan:", tabungan)
tabungan = tabungan + 2000
print("Tabungan:", tabungan)
`),
        },
        {
          title: "Jajan",
          instructions: "Kamu memakai **3000** untuk jajan. Kurangi isi `tabungan`, lalu tampilkan.",
          codeChecks: [{ pattern: "tabungan\\s*=\\s*tabungan\\s*-\\s*3000", message: "Kurangi isi tabungan: tabungan = tabungan - 3000" }],
          hints: ["Sama seperti menambah, tapi pakai tanda -."],
          solution: py(`
tabungan = 0
print("Tabungan:", tabungan)
tabungan = tabungan + 5000
print("Tabungan:", tabungan)
tabungan = tabungan + 2000
print("Tabungan:", tabungan)
tabungan = tabungan - 3000
print("Tabungan:", tabungan)
`),
        },
        {
          title: "Uang awal",
          instructions: "Ternyata kamu sudah punya **10000** sejak awal. Ubah baris **pertama** saja. Lihat bagaimana semua angka di bawahnya ikut berubah.",
          codeChecks: [{ pattern: "^tabungan\\s*=\\s*10000\\s*$", message: "Ubah baris pertama menjadi tabungan = 10000." }],
          solution: py(`
tabungan = 10000
print("Tabungan:", tabungan)
tabungan = tabungan + 5000
print("Tabungan:", tabungan)
tabungan = tabungan + 2000
print("Tabungan:", tabungan)
tabungan = tabungan - 3000
print("Tabungan:", tabungan)
`),
        },
        {
          title: "Catatan akhir",
          instructions: "Di paling bawah, tambahkan `print(\"Akhir minggu:\", tabungan)`.",
          solution: py(`
tabungan = 10000
print("Tabungan:", tabungan)
tabungan = tabungan + 5000
print("Tabungan:", tabungan)
tabungan = tabungan + 2000
print("Tabungan:", tabungan)
tabungan = tabungan - 3000
print("Tabungan:", tabungan)
print("Akhir minggu:", tabungan)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa menyimpan hasilnya",
      code: py(`
nyawa = 3
nyawa - 1
print("Nyawa:", nyawa)
`),
      explain: "Baris 2 memang menghitung 3 - 1, tapi hasilnya tidak disimpan ke mana pun, jadi langsung hilang. Isi `nyawa` tetap 3.",
      fix: py(`
nyawa = 3
nyawa = nyawa - 1
print("Nyawa:", nyawa)
`),
    },
    {
      kind: "mistake",
      title: "Menampilkan sebelum diubah",
      code: py(`
level = 1
print("Level sekarang:", level)
level = level + 1
`),
      explain: "Programnya ingin menampilkan level yang sudah naik, tapi `print()` dijalankan sebelum isinya ditambah.",
      fix: py(`
level = 1
level = level + 1
print("Level sekarang:", level)
`),
    },
    {
      kind: "mistake",
      title: "Menukar tanpa variabel sementara",
      code: py(`
kiri = "apel"
kanan = "jeruk"
kiri = kanan
kanan = kiri
print(kiri, kanan)
`),
      explain: "Di baris 3, isi `kiri` (apel) sudah tertimpa jeruk. Saat baris 4 menyalin `kiri` ke `kanan`, yang tersalin juga jeruk. Apelnya hilang.",
      fix: py(`
kiri = "apel"
kanan = "jeruk"
sementara = kiri
kiri = kanan
kanan = sementara
print(kiri, kanan)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Langkah kaki",
      task: "Mulai dengan `langkah = 0`. Tambahkan 1000 langkah tiga kali, dan tampilkan isinya setiap kali, seperti target. Pakai satu variabel saja.",
      starterCode: "langkah = 0\n",
      solution: py(`
langkah = 0
langkah = langkah + 1000
print("Langkah:", langkah)
langkah = langkah + 1000
print("Langkah:", langkah)
langkah = langkah + 1000
print("Langkah:", langkah)
`),
    },
    {
      kind: "try",
      title: "Tukar tempat duduk",
      task: "Tukar isi `bangku_1` dan `bangku_2` memakai variabel sementara. Jangan mengubah dua baris pertama dan dua baris `print()`.",
      starterCode: py(`
bangku_1 = "Ani"
bangku_2 = "Bima"
# tukar isinya di sini
print("Bangku 1:", bangku_1)
print("Bangku 2:", bangku_2)
`) + "\n",
      solution: py(`
bangku_1 = "Ani"
bangku_2 = "Bima"
sementara = bangku_1
bangku_1 = bangku_2
bangku_2 = sementara
print("Bangku 1:", bangku_1)
print("Bangku 2:", bangku_2)
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Memberi nilai baru ke variabel **mengganti** isi lamanya.",
      "- `print()` menampilkan isi variabel **pada saat baris itu dijalankan**.",
      "- `skor = skor + 5`: hitung kanan dulu, lalu simpan lagi ke `skor`.",
      "- Menghitung tanpa `=` (`skor + 5` saja) tidak mengubah apa pun.",
      "- `b = a` menyalin isi `a` saat itu. Untuk menukar dua variabel, pakai variabel **sementara**.",
      "",
      "Berikutnya: jenis-jenis nilai yang bisa disimpan, atau **tipe data**."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
x = 3
x = 8
print(x)
`),
      options: ["8", "3", "3\n8", "11"],
      hints: ["Nilai baru mengganti nilai lama."],
      explanation: "Isi 3 diganti 8 sebelum `print()` dijalankan.",
    },
    {
      kind: "output",
      code: py(`
n = 5
n = n + 1
print(n)
`),
      options: ["6", "5", "n + 1", ERROR],
      hints: ["Kerjakan bagian kanan dulu: isi n ditambah 1.", "Hasilnya disimpan lagi ke n."],
      explanation: "5 + 1 = 6, lalu disimpan lagi ke `n`.",
    },
    {
      kind: "vars",
      code: py(`
a = 2
b = a
a = 10
`),
      vars: ["a", "b"],
      hints: ["`b = a` menyalin isi `a` saat itu, yaitu 2.", "Mengubah `a` setelahnya tidak mengubah `b`."],
      explanation: "`b` mendapat salinan 2. Lalu `a` diganti 10, tapi `b` tetap 2.",
    },
    {
      kind: "output",
      code: py(`
warna = "merah"
print(warna)
warna = "hijau"
`),
      options: ["merah", "hijau", "merah\nhijau", ERROR],
      hints: ["Saat `print()` dijalankan, isi warna masih apa?"],
      explanation: "`print()` di baris 2 dijalankan sebelum isinya diganti, jadi yang tampil merah.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi tandanya supaya output-nya `15`.",
      code: "poin = 10\npoin = poin [___] 5\nprint(poin)",
      answers: [["+"]],
      hints: ["Dari 10 menjadi 15, nilainya bertambah atau berkurang?"],
      explanation: "10 + 5 = 15, jadi tandanya `+`.",
    },
    {
      kind: "choice",
      prompt: "Apa arti `x = x + 1`?",
      options: ["Ambil isi x, tambah 1, lalu simpan lagi ke x", "Periksa apakah x sama dengan x + 1", "Program error karena x tidak mungkin sama dengan x + 1", "Buat variabel baru bernama x + 1"],
      answer: 0,
      hints: ["Ingat, `=` artinya simpan ke, bukan sama dengan."],
      explanation: "Bagian kanan dihitung dulu dari isi x yang lama, lalu hasilnya menggantikan isi x.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = 70
nilai = nilai + 10
nilai = nilai + 10
print(nilai)
`),
      options: ["90", "80", "70", "20"],
      explanation: "70, lalu 80, lalu 90.",
    },
    {
      kind: "vars",
      code: py(`
a = 4
b = a + 1
a = b + 1
b = a + b
`),
      vars: ["a", "b"],
      explanation: "b = 5, lalu a = 6, lalu b = 6 + 5 = 11.",
    },
    {
      kind: "output",
      code: py(`
kota = "Bali"
print(kota)
kota = "Lombok"
print(kota)
`),
      options: ["Bali\nLombok", "Lombok\nLombok", "Bali\nBali", "Lombok"],
      explanation: "Setiap `print()` menampilkan isi `kota` saat itu.",
    },
    {
      kind: "output",
      code: py(`
x = 5
x + 2
print(x)
`),
      options: ["5", "7", "x + 2", ERROR],
      explanation: "`x + 2` dihitung tapi tidak disimpan, jadi `x` tetap 5.",
    },
    {
      kind: "typed",
      code: py(`
a = "kiri"
b = "kanan"
a = b
print(a, b)
`),
      explanation: "`a = b` menyalin isi `b` ke `a`. Sekarang keduanya berisi kanan.",
    },
    {
      kind: "errorLine",
      code: py(`
total = 0
total = total + 5
total = jumlah + 5
print(total)
`),
      options: [1, 2, 3, 4],
      explanation: "Di baris 3, variabel `jumlah` tidak pernah dibuat: `NameError`.",
    },
    {
      kind: "output",
      code: py(`
level = 1
level = level + 1
print("Level", level)
level = level + 1
`),
      options: ["Level 2", "Level 3", "Level 1", "Level level"],
      explanation: "Saat `print()` dijalankan, level baru naik sekali menjadi 2. Penambahan di baris 4 terjadi setelahnya.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya mengurangi stok 5 lalu menampilkan `Sisa stok: 15`. Satu baris salah. Baris yang mana?",
      code: py(`
stok = 20
stok - 5
print("Sisa stok:", stok)
`),
      wrongLine: 2,
      fixed: "stok = stok - 5",
      explanation: "Hasil `stok - 5` harus disimpan lagi ke `stok`: `stok = stok - 5`.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\nBangun jam 7\nBerangkat jam 8\n```",
      lines: ["jam = 7", 'print("Bangun jam", jam)', "jam = jam + 1", 'print("Berangkat jam", jam)'],
      explanation: "Buat `jam` dulu, tampilkan, baru tambah 1, lalu tampilkan lagi.",
    },
    {
      kind: "multi",
      prompt: "Mulai dari `x = 5`. Pilih semua baris yang membuat isi `x` menjadi 10.",
      options: ["`x = x + 5`", "`x = 10`", "`x + 5`", "`x = 5 + x`"],
      answer: [0, 1, 3],
      explanation: "Ketiganya menyimpan 10 ke `x`. `x + 5` saja tidak menyimpan apa-apa.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menukar isi `kiri` dan `kanan` sehingga output-nya:\n\n```text\njeruk apel\n```\n\nPerbaiki memakai variabel sementara.",
      starter: py(`
kiri = "apel"
kanan = "jeruk"
kiri = kanan
kanan = kiri
print(kiri, kanan)
`) + "\n",
      solution: py(`
kiri = "apel"
kanan = "jeruk"
sementara = kiri
kiri = kanan
kanan = sementara
print(kiri, kanan)
`),
      explanation: "Simpan isi `kiri` di `sementara` dulu sebelum ditimpa, lalu pindahkan ke `kanan`.",
    },
    {
      kind: "write",
      prompt: "Mulai dengan `koin = 0`. Tambahkan 10 ke `koin` tiga kali, dan tampilkan setiap kali:\n\n```text\nKoin: 10\nKoin: 20\nKoin: 30\n```",
      solution: py(`
koin = 0
koin = koin + 10
print("Koin:", koin)
koin = koin + 10
print("Koin:", koin)
koin = koin + 10
print("Koin:", koin)
`),
      explanation: "Polanya `koin = koin + 10` lalu `print()`, diulang tiga kali.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Tipe Data: int, float, str, bool",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Angka 7 dan teks `\"7\"` terlihat sama di layar, tapi bagi Python keduanya sangat berbeda. Angka bisa dijumlahkan, teks tidak. Jenis sebuah nilai disebut **tipe data**, dan tipe itu menentukan apa yang bisa dilakukan dengan nilainya.",
      "",
      "**Yang akan kamu pelajari:**",
      "- empat tipe dasar: `int`, `float`, `str`, `bool`",
      "- memeriksa tipe dengan `type()`",
      "- beda `7`, `7.0` dan `\"7\"`",
      "- kesalahan yang muncul kalau tipenya tertukar"
    ),
    md(
      "## Empat tipe dasar",
      "",
      "| Tipe | Artinya | Contoh |",
      "|---|---|---|",
      "| `int` | bilangan bulat (*integer*) | `7`, `-3`, `2024` |",
      "| `float` | bilangan desimal | `7.0`, `1.65`, `-0.5` |",
      "| `str` | teks (*string*), selalu bertanda kutip | `\"Sari\"`, `\"7\"`, `\"\"` |",
      "| `bool` | benar atau salah (*boolean*) | `True`, `False` |",
      "",
      "Bilangan desimal ditulis dengan **titik**, bukan koma: `1.65`, bukan `1,65`."
    ),
    md(
      "## Memeriksa tipe dengan `type()`",
      "",
      "Kalau ragu, tanya Python. `type()` memberi tahu tipe sebuah nilai atau variabel."
    ),
    { kind: "example", code: py(`
print(type(7))
print(type(7.0))
print(type("7"))
print(type(True))
`) },
    md(
      "Artinya: `7` bertipe `int`, `7.0` bertipe `float`, `\"7\"` bertipe `str` (karena bertanda kutip), dan `True` bertipe `bool`.",
      "",
      "## `bool`: hanya `True` atau `False`",
      "",
      "Tipe `bool` hanya punya dua nilai: `True` (benar) dan `False` (salah). Huruf pertamanya **harus besar**, dan **tanpa** tanda kutip. Tipe ini akan sangat berguna saat kamu belajar percabangan (`if`)."
    ),
    { kind: "example", code: py(`
sudah_daftar = True
lulus = False
print("Sudah daftar:", sudah_daftar)
print("Lulus:", lulus)
`) },
    md(
      "## Tipe menentukan perilakunya",
      "",
      "Tanda `+` menjumlahkan angka, tapi **menyambung** teks:"
    ),
    { kind: "example", code: py(`
print(7 + 3)
print("7" + "3")
`) },
    md("Lalu bagaimana kalau angka dan teks dicampur dengan `+`? Python tidak tahu kamu ingin menjumlah atau menyambung, jadi ia menolak:"),
    { kind: "crash", code: py(`
print("Umur: " + 12)
`) },
    md("`TypeError` artinya tipe-tipenya tidak cocok. Cara mengatasinya kamu pelajari di sesi berikutnya. Untuk sekarang, pakai koma di `print()`: `print(\"Umur:\", 12)`."),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
a = 7
b = "7"
c = 7.0
print(type(a))
print(type(b))
print(type(c))
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: [
          "<class 'int'>\n<class 'str'>\n<class 'float'>",
          "<class 'int'>\n<class 'int'>\n<class 'int'>",
          "<class 'int'>\n<class 'str'>\n<class 'int'>",
          "<class 'str'>\n<class 'str'>\n<class 'float'>",
        ],
        explanation: "`7` bilangan bulat (int), `\"7\"` bertanda kutip jadi teks (str), dan `7.0` punya titik desimal jadi float, walaupun nilainya sama-sama tujuh.",
      },
      notes: {
        2: "Ada tanda kutip, jadi b berisi teks, bukan angka.",
        3: "Ada titik desimal, jadi c bertipe float.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Data siswa dan tipenya",
      intro: GUIDED_TAIL,
      starterCode: py(`
nama = "Sari"
print(nama)
`) + "\n",
      steps: [
        {
          title: "Tipe teks",
          instructions: "Di bawahnya, tambahkan `print(type(nama))` untuk melihat tipe variabel `nama`.",
          codeChecks: [{ pattern: "type\\(\\s*nama\\s*\\)", message: "Pakai type(nama)." }],
          solution: py(`
nama = "Sari"
print(nama)
print(type(nama))
`),
        },
        {
          title: "Tipe bilangan bulat",
          instructions: "Buat variabel `umur` berisi **12**, lalu tampilkan isi dan tipenya sekaligus: `print(umur, type(umur))`.",
          codeChecks: [{ pattern: "print\\(\\s*umur\\s*,\\s*type\\(\\s*umur\\s*\\)\\s*\\)", message: "Tampilkan dengan print(umur, type(umur))." }],
          solution: py(`
nama = "Sari"
print(nama)
print(type(nama))
umur = 12
print(umur, type(umur))
`),
        },
        {
          title: "Tipe desimal",
          instructions: "Buat variabel `tinggi` berisi **148.5** (tinggi dalam cm), lalu tampilkan isi dan tipenya dengan cara yang sama.",
          hints: ["Desimal ditulis dengan titik: 148.5"],
          codeChecks: [{ pattern: "^tinggi\\s*=\\s*148\\.5", message: "Simpan tinggi = 148.5 (pakai titik)." }],
          solution: py(`
nama = "Sari"
print(nama)
print(type(nama))
umur = 12
print(umur, type(umur))
tinggi = 148.5
print(tinggi, type(tinggi))
`),
        },
        {
          title: "Tipe benar/salah",
          instructions: "Buat variabel `aktif` berisi **True**, lalu tampilkan isi dan tipenya.",
          hints: ["True ditulis dengan T besar dan tanpa tanda kutip."],
          codeChecks: [{ pattern: "^aktif\\s*=\\s*True", message: "Simpan aktif = True (T besar, tanpa tanda kutip)." }],
          solution: py(`
nama = "Sari"
print(nama)
print(type(nama))
umur = 12
print(umur, type(umur))
tinggi = 148.5
print(tinggi, type(tinggi))
aktif = True
print(aktif, type(aktif))
`),
        },
        {
          title: "Angka jadi teks",
          instructions: "Coba beri tanda kutip pada umurnya: `umur = \"12\"`. Di layar angkanya tetap 12, tapi perhatikan tipenya berubah!",
          codeChecks: [{ pattern: "^umur\\s*=\\s*[\"']12[\"']", message: "Ubah menjadi umur = \"12\"." }],
          solution: py(`
nama = "Sari"
print(nama)
print(type(nama))
umur = "12"
print(umur, type(umur))
tinggi = 148.5
print(tinggi, type(tinggi))
aktif = True
print(aktif, type(aktif))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Koma sebagai tanda desimal",
      code: py(`
tinggi = 1,65
print("Tinggi:", tinggi, "meter")
`),
      explain: "Tidak ada error, tapi hasilnya aneh. Bagi Python, koma memisahkan dua nilai, jadi `1,65` dibaca sebagai pasangan 1 dan 65. Desimal di Python selalu memakai **titik**.",
      fix: py(`
tinggi = 1.65
print("Tinggi:", tinggi, "meter")
`),
    },
    {
      kind: "mistake",
      title: "`true` dengan huruf kecil",
      code: py(`
lulus = true
print(lulus)
`),
      explain: "Python hanya mengenal `True` dan `False` dengan huruf pertama besar. `true` dianggap nama variabel yang belum dibuat.",
      fix: py(`
lulus = True
print(lulus)
`),
    },
    {
      kind: "mistake",
      title: "Angka yang tersimpan sebagai teks",
      code: py(`
apel = "3"
jeruk = "4"
print("Jumlah buah:", apel + jeruk)
`),
      explain: "Karena bertanda kutip, `\"3\"` dan `\"4\"` adalah teks, sehingga `+` menyambungnya menjadi 34. Angka yang mau dihitung jangan diberi tanda kutip.",
      fix: py(`
apel = 3
jeruk = 4
print("Jumlah buah:", apel + jeruk)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Tebak tipenya",
      task: "Sebelum menjalankan, tebak tipe setiap nilai ini. Lalu jalankan dan cocokkan dengan target. Tambahkan satu baris lagi yang menampilkan tipe dari `False`.",
      starterCode: py(`
print(type(2024))
print(type("2024"))
print(type(20.24))
`) + "\n",
      solution: py(`
print(type(2024))
print(type("2024"))
print(type(20.24))
print(type(False))
`),
    },
    {
      kind: "try",
      title: "Data produk",
      task: "Simpan data sebuah produk di variabel dengan tipe yang tepat: `nama_produk` (teks **Pensil**), `stok` (bilangan bulat **40**), `harga` (desimal **2500.0**) dan `tersedia` (**True**). Tampilkan isi dan tipe masing-masing seperti target.",
      starterCode: "# Data produk\n",
      solution: py(`
nama_produk = "Pensil"
stok = 40
harga = 2500.0
tersedia = True
print(nama_produk, type(nama_produk))
print(stok, type(stok))
print(harga, type(harga))
print(tersedia, type(tersedia))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `int`: bilangan bulat. `float`: bilangan desimal (pakai **titik**). `str`: teks bertanda kutip. `bool`: `True` atau `False`.",
      "- `type(nilai)` memberi tahu tipenya, misalnya `<class 'int'>`.",
      "- `7`, `7.0` dan `\"7\"` adalah tiga tipe berbeda.",
      "- `+` menjumlahkan angka tapi menyambung teks. Mencampur teks dan angka dengan `+` menghasilkan `TypeError`.",
      "",
      "Berikutnya: mengubah satu tipe menjadi tipe lain."
    ),
  ],
};

const L4_PAIR: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: py(`
print(type(10))
`),
      options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "10"],
      hints: ["10 adalah bilangan bulat tanpa tanda kutip."],
      explanation: "10 adalah bilangan bulat, jadi tipenya `int`.",
    },
    {
      kind: "choice",
      prompt: "Nilai mana yang bertipe `str`?",
      options: ["`\"25\"`", "`25`", "`25.0`", "`True`"],
      answer: 0,
      hints: ["Teks selalu ditulis dengan tanda kutip."],
      explanation: "`\"25\"` bertanda kutip, jadi itu teks (str), walaupun isinya angka.",
    },
    {
      kind: "output",
      code: py(`
print(type("3.5"))
`),
      options: ["<class 'str'>", "<class 'float'>", "<class 'int'>", ERROR],
      hints: ["Lihat apakah nilainya bertanda kutip."],
      explanation: "`\"3.5\"` bertanda kutip, jadi teks.",
    },
    {
      kind: "output",
      code: py(`
print(3,5)
`),
      options: ["3 5", "3.5", "3,5", ERROR],
      hints: ["Di dalam print(), koma memisahkan dua nilai.", "Desimal di Python ditulis dengan titik."],
      explanation: "Koma memisahkan dua nilai, jadi yang tampil 3 dan 5 dengan spasi di antaranya.",
    },
    {
      kind: "error",
      code: py(`
lulus = true
print(lulus)
`),
      options: ["NameError", "SyntaxError", "TypeError", "IndentationError"],
      hints: ["Python hanya mengenal True dengan T besar.", "`true` dianggap sebuah nama variabel."],
      explanation: "`true` (t kecil) dianggap nama variabel yang belum dibuat: `NameError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi dengan sebuah nilai supaya output-nya `<class 'bool'>`.",
      code: "aktif = [___]\nprint(type(aktif))",
      answers: [["True", "False"]],
      hints: ["Tipe bool hanya punya dua nilai.", "Huruf pertamanya besar, tanpa tanda kutip."],
      explanation: "`True` atau `False` (tanpa tanda kutip) bertipe bool.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print(type(2.0))
`),
      options: ["<class 'float'>", "<class 'int'>", "<class 'str'>", "2.0"],
      explanation: "2.0 punya titik desimal, jadi float, walaupun nilainya bulat.",
    },
    {
      kind: "output",
      code: py(`
print(5 + 5)
print("5" + "5")
`),
      options: ["10\n55", "10\n10", "55\n55", "10\n5 5"],
      explanation: "Angka dijumlahkan (10). Teks disambung (55).",
    },
    {
      kind: "multi",
      prompt: "Pilih semua nilai yang bertipe `float`.",
      options: ["`0.5`", "`3.0`", "`3`", "`\"3.0\"`"],
      answer: [0, 1],
      explanation: "Bilangan dengan titik desimal adalah float. `3` adalah int, `\"3.0\"` adalah teks.",
    },
    {
      kind: "typed",
      code: py(`
print("1" + "2" + "3")
`),
      explanation: "Ketiganya teks, jadi disambung: 123.",
    },
    {
      kind: "error",
      code: py(`
print("Umur: " + 12)
`),
      options: ["TypeError", "NameError", "SyntaxError", "ValueError"],
      explanation: "Teks dan angka tidak bisa digabung dengan `+`: `TypeError`.",
    },
    {
      kind: "choice",
      prompt: "Mana penulisan nilai bool yang benar?",
      options: ["`True`", "`true`", "`\"True\"`", "`TRUE`"],
      answer: 0,
      explanation: "Hanya `True` dengan T besar dan tanpa tanda kutip. `\"True\"` adalah teks.",
    },
    {
      kind: "output",
      code: py(`
harga = 2.5
print(type(harga))
harga = 3
print(type(harga))
`),
      options: ["<class 'float'>\n<class 'int'>", "<class 'float'>\n<class 'float'>", "<class 'int'>\n<class 'int'>", "<class 'int'>\n<class 'float'>"],
      explanation: "Tipe mengikuti nilai yang sedang disimpan: mula-mula 2.5 (float), lalu 3 (int).",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Tinggi: 1.65 meter`. Satu baris salah. Baris yang mana?",
      code: py(`
tinggi = 1,65
print("Tinggi:", tinggi, "meter")
`),
      wrongLine: 1,
      fixed: "tinggi = 1.65",
      explanation: "Desimal ditulis dengan titik: `1.65`. Dengan koma, Python menyimpan dua nilai terpisah.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi nama perintahnya supaya output-nya `<class 'int'>`.",
      code: "print([___](7))",
      answers: [["type"]],
      explanation: "`type()` memberi tahu tipe sebuah nilai.",
    },
    {
      kind: "output",
      code: py(`
print(type(False))
`),
      options: ["<class 'bool'>", "<class 'str'>", "False", ERROR],
      explanation: "`False` adalah salah satu dari dua nilai bool.",
    },
    {
      kind: "fix",
      prompt: "Program ini punya tiga kesalahan tipe. Perbaiki sampai output-nya:\n\n```text\nRina 90.5 True\n```",
      starter: py(`
nama = Rina
nilai = 90,5
lulus = true
print(nama, nilai, lulus)
`) + "\n",
      solution: py(`
nama = "Rina"
nilai = 90.5
lulus = True
print(nama, nilai, lulus)
`),
      explanation: "Teks harus bertanda kutip, desimal memakai titik, dan `True` ditulis dengan T besar.",
    },
    {
      kind: "write",
      prompt: "Simpan `\"Buku\"` di `nama_barang`, `12` di `jumlah`, dan `False` di `habis`. Tampilkan isi dan tipe masing-masing:\n\n```text\nBuku <class 'str'>\n12 <class 'int'>\nFalse <class 'bool'>\n```",
      solution: py(`
nama_barang = "Buku"
jumlah = 12
habis = False
print(nama_barang, type(nama_barang))
print(jumlah, type(jumlah))
print(habis, type(habis))
`),
      explanation: "Setiap baris menampilkan isi variabel lalu `type()`-nya.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Mengubah Tipe Data",
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Sering kali data datang dalam tipe yang salah. Nanti di Bab 4, semua yang diketik pengguna lewat `input()` diterima sebagai **teks**, walaupun isinya angka. Supaya bisa dihitung, teks itu harus diubah dulu menjadi angka. Sebaliknya, angka kadang perlu diubah menjadi teks supaya bisa disambung dalam kalimat.",
      "",
      "**Yang akan kamu pelajari:**",
      "- `int()`: mengubah menjadi bilangan bulat",
      "- `float()`: mengubah menjadi bilangan desimal",
      "- `str()`: mengubah menjadi teks",
      "- kapan pengubahan gagal (`ValueError`)"
    ),
    md(
      "## Teks menjadi angka: `int()` dan `float()`",
      "",
      "`int(\"12\")` mengubah teks `\"12\"` menjadi angka 12. `float(\"2.5\")` mengubah teks `\"2.5\"` menjadi angka 2.5."
    ),
    { kind: "example", code: py(`
teks = "12"
print(teks + "3")
angka = int(teks)
print(angka + 3)
`) },
    md("Baris 2 menyambung dua teks (123). Setelah diubah dengan `int()`, barulah bisa dijumlahkan (15)."),
    { kind: "example", code: py(`
berat = float("2.5")
print(berat, type(berat))
print(float("3"))
`) },
    md(
      "`float(\"3\")` menjadi `3.0`: float selalu ditampilkan dengan titik desimal.",
      "",
      "## Angka menjadi teks: `str()`",
      "",
      "Ingat `TypeError` saat menyambung teks dan angka dengan `+`? Ubah angkanya menjadi teks dengan `str()`:"
    ),
    { kind: "example", code: py(`
umur = 12
print("Umurku " + str(umur) + " tahun")
`) },
    md(
      "## Desimal menjadi bulat: `int()` memotong",
      "",
      "`int()` pada bilangan desimal **membuang** bagian desimalnya. Ia tidak membulatkan: `int(4.9)` menjadi 4, bukan 5."
    ),
    { kind: "example", code: py(`
print(int(4.9))
print(int(4.1))
print(int(-2.7))
`) },
    md(
      "## Kapan pengubahan gagal",
      "",
      "`int()` hanya bisa mengubah teks yang memang berisi bilangan bulat. Kalau tidak, muncul **`ValueError`**: tipenya benar (teks), tapi **isinya** tidak bisa diubah."
    ),
    { kind: "crash", lead: "`\"dua\"` tidak bisa dibaca sebagai angka:", code: py(`
print(int("12"))
print(int("dua"))
`) },
    { kind: "crash", lead: "Teks berisi desimal juga tidak bisa langsung diubah dengan `int()`. Pakai `float()`:", code: py(`
print(float("3.5"))
print(int("3.5"))
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
a = "20"
b = int(a)
print(a + "5")
print(b + 5)
print(str(b) + "5")
`),
      predict: {
        question: "Apa yang dicetak program ini?",
        options: ["205\n25\n205", "25\n25\n25", "205\n205\n205", "205\n25\n25"],
        explanation: "`a` tetap teks, jadi disambung: 205. `b` adalah angka 20, jadi dijumlah: 25. `str(b)` mengubahnya kembali ke teks, jadi disambung lagi: 205.",
      },
      notes: {
        2: "int(a) membuat angka 20 dan menyimpannya di b. a sendiri tetap teks \"20\".",
        5: "str(b) adalah teks \"20\", disambung dengan \"5\".",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Struk belanja",
      intro: GUIDED_TAIL + "\n\nHarga-harga di program ini tersimpan sebagai teks, seperti data yang nanti kamu terima dari `input()`.",
      starterCode: py(`
buku_teks = "15000"
pensil_teks = "3000"
print(buku_teks + pensil_teks)
`) + "\n",
      steps: [
        {
          title: "Ubah menjadi angka",
          instructions: "Programnya menampilkan *150003000* karena teksnya disambung. Buat `buku = int(buku_teks)` dan `pensil = int(pensil_teks)`, lalu ganti `print()`-nya menjadi `print(buku + pensil)`.",
          codeChecks: [
            { pattern: "buku\\s*=\\s*int\\(\\s*buku_teks\\s*\\)", message: "Ubah dengan buku = int(buku_teks)." },
            { pattern: "pensil\\s*=\\s*int\\(\\s*pensil_teks\\s*\\)", message: "Ubah dengan pensil = int(pensil_teks)." },
          ],
          hints: ["int() mengubah teks berisi angka menjadi bilangan bulat."],
          solution: py(`
buku_teks = "15000"
pensil_teks = "3000"
buku = int(buku_teks)
pensil = int(pensil_teks)
print(buku + pensil)
`),
        },
        {
          title: "Simpan totalnya",
          instructions: "Simpan jumlahnya di variabel `total`, lalu tampilkan dengan `print(\"Total:\", total)`.",
          codeChecks: [{ pattern: "total\\s*=\\s*buku\\s*\\+\\s*pensil", message: "Buat total = buku + pensil." }],
          solution: py(`
buku_teks = "15000"
pensil_teks = "3000"
buku = int(buku_teks)
pensil = int(pensil_teks)
total = buku + pensil
print("Total:", total)
`),
        },
        {
          title: "Satu kalimat dengan +",
          instructions: "Ganti `print()`-nya supaya menampilkan **Total: 18000 rupiah** memakai `+` saja (tanpa koma), dengan `str(total)`.",
          codeChecks: [{ pattern: "str\\(\\s*total\\s*\\)", message: "Ubah total menjadi teks dengan str(total) sebelum disambung." }],
          hints: ["\"Total: \" + str(total) + \" rupiah\"", "Perhatikan spasi di dalam tanda kutip."],
          solution: py(`
buku_teks = "15000"
pensil_teks = "3000"
buku = int(buku_teks)
pensil = int(pensil_teks)
total = buku + pensil
print("Total: " + str(total) + " rupiah")
`),
        },
        {
          title: "Berat paket",
          instructions: "Tambahkan `berat_teks = \"1.5\"`, ubah dengan `float()` ke variabel `berat`, lalu tampilkan: **Berat: 1.5 kg**.",
          codeChecks: [{ pattern: "berat\\s*=\\s*float\\(\\s*berat_teks\\s*\\)", message: "Ubah dengan berat = float(berat_teks)." }],
          hints: ["Teks berisi desimal diubah dengan float(), bukan int()."],
          solution: py(`
buku_teks = "15000"
pensil_teks = "3000"
buku = int(buku_teks)
pensil = int(pensil_teks)
total = buku + pensil
print("Total: " + str(total) + " rupiah")
berat_teks = "1.5"
berat = float(berat_teks)
print("Berat:", berat, "kg")
`),
        },
        {
          title: "Dibulatkan ke bawah",
          instructions: "Ongkos kirim dihitung per kilogram penuh. Tambahkan `print(\"Kilogram penuh:\", int(berat))`.",
          solution: py(`
buku_teks = "15000"
pensil_teks = "3000"
buku = int(buku_teks)
pensil = int(pensil_teks)
total = buku + pensil
print("Total: " + str(total) + " rupiah")
berat_teks = "1.5"
berat = float(berat_teks)
print("Berat:", berat, "kg")
print("Kilogram penuh:", int(berat))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Menyambung teks dengan angka",
      code: py(`
nilai = 95
print("Nilaiku " + nilai)
`),
      explain: "`+` antara teks dan angka tidak bisa. Ubah angkanya menjadi teks dulu dengan `str()`.",
      fix: py(`
nilai = 95
print("Nilaiku " + str(nilai))
`),
    },
    {
      kind: "mistake",
      title: "`int()` untuk teks berisi desimal",
      code: py(`
panjang = int("2.5")
print(panjang)
`),
      explain: "Teks `\"2.5\"` bukan bilangan bulat, jadi `int()` menolaknya. Pakai `float()`.",
      fix: py(`
panjang = float("2.5")
print(panjang)
`),
    },
    {
      kind: "mistake",
      title: "Lupa menyimpan hasil pengubahan",
      code: py(`
jumlah = "5"
int(jumlah)
print(jumlah + "1")
`),
      explain: "`int(jumlah)` membuat angka baru, tapi tidak disimpan. `jumlah` sendiri tetap teks, jadi hasilnya 51.",
      fix: py(`
jumlah = "5"
jumlah = int(jumlah)
print(jumlah + 1)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Umur tahun depan",
      task: "`umur_teks` berisi teks. Ubah menjadi angka, tambah 1, lalu tampilkan seperti target.",
      starterCode: py(`
umur_teks = "12"
`) + "\n",
      solution: py(`
umur_teks = "12"
umur = int(umur_teks)
print("Tahun depan umurku", umur + 1)
`),
    },
    {
      kind: "try",
      title: "Kalimat tanpa koma",
      task: "Tampilkan kalimat seperti target memakai `+` saja (tanpa koma di dalam `print()`). Ingat, angka harus diubah dulu dengan `str()`.",
      starterCode: py(`
nama = "Sari"
skor = 87
`) + "\n",
      solution: py(`
nama = "Sari"
skor = 87
print(nama + " mendapat skor " + str(skor) + "!")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `int(x)`: menjadi bilangan bulat. Pada desimal, bagian desimalnya **dibuang** (`int(4.9)` → 4).",
      "- `float(x)`: menjadi bilangan desimal (`float(\"3\")` → 3.0).",
      "- `str(x)`: menjadi teks, supaya bisa disambung dengan `+`.",
      "- Kalau isinya tidak bisa diubah (`int(\"dua\")`, `int(\"3.5\")`), muncul `ValueError`.",
      "- Hasil pengubahan harus **disimpan** kalau mau dipakai: `angka = int(teks)`.",
      "",
      "Selamat, Bab 2 selesai! Di Bab 3 kamu belajar operator: menghitung dengan `*`, `/`, `//`, `%` dan lainnya."
    ),
  ],
};

const L5_PAIR: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "output",
      code: py(`
print(int("8") + 2)
`),
      options: ["10", "82", "8 + 2", ERROR],
      hints: ["int(\"8\") menghasilkan angka 8.", "Angka ditambah angka berarti dijumlah."],
      explanation: "`int(\"8\")` menjadi angka 8, lalu 8 + 2 = 10.",
    },
    {
      kind: "output",
      code: py(`
print("8" + "2")
`),
      options: ["82", "10", "8 2", ERROR],
      hints: ["Keduanya bertanda kutip.", "Teks ditambah teks berarti disambung."],
      explanation: "Dua teks disambung: 82.",
    },
    {
      kind: "output",
      code: py(`
print(int(4.9))
`),
      options: ["4", "5", "4.9", ERROR],
      hints: ["int() tidak membulatkan.", "Bagian desimalnya dibuang begitu saja."],
      explanation: "`int()` membuang bagian desimal: 4.",
    },
    {
      kind: "error",
      code: py(`
print(int("tiga"))
`),
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      hints: ["Tipenya teks, dan int() memang menerima teks.", "Tapi isinya tidak bisa dibaca sebagai angka."],
      explanation: "Isi teks `\"tiga\"` tidak bisa diubah menjadi angka: `ValueError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Umurku 12 tahun`.",
      code: 'umur = 12\nprint("Umurku " + [___](umur) + " tahun")',
      answers: [["str"]],
      hints: ["Teks dan angka tidak bisa disambung dengan +.", "Ubah angkanya menjadi teks dulu."],
      explanation: "`str(umur)` mengubah 12 menjadi teks supaya bisa disambung.",
    },
    {
      kind: "choice",
      prompt: "Teks `\"2.75\"` ingin kamu ubah menjadi angka supaya bisa dihitung. Perintah mana yang tepat?",
      options: ["`float(\"2.75\")`", "`int(\"2.75\")`", "`str(\"2.75\")`", "`type(\"2.75\")`"],
      answer: 0,
      hints: ["Angkanya punya bagian desimal."],
      explanation: "`float()` untuk desimal. `int(\"2.75\")` akan menghasilkan `ValueError`.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print(float("3"))
`),
      options: ["3.0", "3", "\"3.0\"", ERROR],
      explanation: "`float()` selalu menghasilkan bilangan desimal: 3.0.",
    },
    {
      kind: "typed",
      code: py(`
print(str(10) + str(20))
`),
      explanation: "Keduanya diubah menjadi teks, lalu disambung: 1020.",
    },
    {
      kind: "error",
      code: py(`
print("Nilai: " + 90)
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "Menyambung teks dengan angka: `TypeError`. Perbaikannya `str(90)`.",
    },
    {
      kind: "error",
      code: py(`
print(int("2.5"))
`),
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      explanation: "Teks berisi desimal tidak bisa langsung diubah dengan `int()`: `ValueError`.",
    },
    {
      kind: "output",
      code: py(`
a = "7"
int(a)
print(a + "3")
`),
      options: ["73", "10", ERROR, "7 3"],
      explanation: "Hasil `int(a)` tidak disimpan, jadi `a` tetap teks dan disambung: 73.",
    },
    {
      kind: "vars",
      code: py(`
x = "15"
y = int(x) + 5
z = str(y) + "0"
`),
      vars: ["y", "z"],
      explanation: "y = 15 + 5 = 20. z = \"20\" + \"0\" = \"200\" (teks).",
    },
    {
      kind: "output",
      code: py(`
print(int("007") + 1)
`),
      options: ["8", "0071", "71", ERROR],
      explanation: "`int(\"007\")` dibaca sebagai angka 7. Nol di depan tidak berarti apa-apa.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Skor akhir: 85`. Satu baris salah. Baris yang mana?",
      code: py(`
skor_teks = "80"
bonus = 5
skor = skor_teks + bonus
print("Skor akhir:", skor)
`),
      wrongLine: 3,
      fixed: "skor = int(skor_teks) + bonus",
      explanation: "`skor_teks` masih teks, jadi harus diubah dengan `int()` sebelum ditambah bonus.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua baris yang menampilkan `15`.",
      options: ["`print(int(\"10\") + 5)`", "`print(\"10\" + \"5\")`", "`print(10 + int(\"5\"))`", "`print(str(10) + str(5))`"],
      answer: [0, 2],
      explanation: "Dua baris yang benar menjumlahkan angka. Dua lainnya menyambung teks menjadi 105.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `51`.",
      lines: ['teks = "50"', "angka = int(teks)", "angka = angka + 1", "print(angka)"],
      distractors: ['print(teks + "1")'],
      explanation: "Ubah teks menjadi angka dulu, baru ditambah 1, lalu tampilkan. `print(teks + \"1\")` akan menampilkan 501.",
    },
    {
      kind: "fix",
      prompt: "Program ini error. Perbaiki supaya output-nya:\n\n```text\nTahun depan: 14\n```",
      starter: py(`
umur = "13"
print("Tahun depan: " + umur + 1)
`) + "\n",
      solution: py(`
umur = "13"
print("Tahun depan: " + str(int(umur) + 1))
`),
      explanation: "Ubah `umur` menjadi angka untuk ditambah 1, lalu ubah hasilnya menjadi teks untuk disambung. `print(\"Tahun depan:\", int(umur) + 1)` juga benar.",
    },
    {
      kind: "write",
      prompt: "Harga dua barang tersimpan sebagai teks: `harga_a = \"4500\"` dan `harga_b = \"2500\"`. Tulis program yang menampilkan jumlahnya:\n\n```text\nTotal: 7000\n```",
      starter: py(`
harga_a = "4500"
harga_b = "2500"
`) + "\n",
      solution: py(`
harga_a = "4500"
harga_b = "2500"
total = int(harga_a) + int(harga_b)
print("Total:", total)
`),
      explanation: "Ubah keduanya dengan `int()` sebelum dijumlah. Tanpa itu, hasilnya 45002500.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB2: PyChapter = {
  chapterTitle: "Bab 2: Variabel dan Tipe Data",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR, L4_PAIR, L5_PAIR],
};
