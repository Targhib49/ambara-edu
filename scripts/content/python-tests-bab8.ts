/**
 * Basic Python, Bab 8: List — Ujian Bab and Ujian Tantangan Bab (format in
 * python-tests.ts). Bab 1–8: list literals, index / slice / len, changing
 * items, append / insert / remove / pop, for over a list, sum / max / min,
 * filtering, in / index / count / sort / sorted / reverse, split / join /
 * list(text), range(len(a)), parallel lists, index of the largest.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB8: PyTestSet = {
  chapterTitle: "Bab 8: List",

  // ───────────────────────────────────────────────── Ujian Bab 8
  normal: [
    {
      kind: "output",
      code: py(`
buah = ["apel", "jeruk", "mangga"]
print(buah[1], len(buah))
`),
      options: ["jeruk 3", "apel 3", "jeruk 2", "mangga 3"],
      explanation: "Indeks 1 adalah isi kedua, dan list punya tiga isi.",
    },
    {
      kind: "output",
      code: py(`
a = [10, 20, 30]
a[0] = 5
print(a)
`),
      options: ["[5, 20, 30]", "[10, 20, 30]", "[5, 10, 20, 30]", ERROR],
      explanation: "Isi list bisa diganti lewat indeksnya.",
    },
    {
      kind: "output",
      code: py(`
a = [1, 2]
a.append(3)
a.insert(0, 9)
print(a)
`),
      options: ["[9, 1, 2, 3]", "[1, 2, 3, 9]", "[9, 2, 3]", "[1, 9, 2, 3]"],
      explanation: "`append` menambah di belakang, `insert(0, …)` menyisipkan di depan.",
    },
    {
      kind: "output",
      code: py(`
a = [4, 7, 4, 1]
a.remove(4)
print(a)
`),
      options: ["[7, 4, 1]", "[7, 1]", "[4, 7, 1]", "[4, 7, 4]"],
      explanation: "`remove` hanya menghapus yang pertama cocok.",
    },
    {
      kind: "output",
      code: py(`
a = [5, 6, 7]
x = a.pop()
print(x, a)
`),
      options: ["7 [5, 6]", "5 [6, 7]", "7 [5, 6, 7]", "[5, 6] 7"],
      explanation: "`pop()` tanpa indeks mengambil dan menghapus isi terakhir.",
    },
    {
      kind: "output",
      code: py(`
nilai = [70, 85, 90]
print(sum(nilai), max(nilai), min(nilai))
`),
      options: ["245 90 70", "245 70 90", "3 90 70", "81.67 90 70"],
      explanation: "Jumlah, terbesar, terkecil.",
    },
    {
      kind: "output",
      code: py(`
print("satu dua tiga".split())
`),
      options: ["['satu', 'dua', 'tiga']", "satu dua tiga", "['satu dua tiga']", "['s', 'a', 't', 'u']"],
      explanation: "`split()` memotong di setiap spasi menjadi list teks.",
    },
    {
      kind: "output",
      code: py(`
a = [3, 1, 2]
b = sorted(a)
print(a, b)
`),
      options: ["[3, 1, 2] [1, 2, 3]", "[1, 2, 3] [1, 2, 3]", "[3, 1, 2] None", "[1, 2, 3] [3, 1, 2]"],
      explanation: "`sorted()` membuat list baru yang urut. List aslinya tidak berubah.",
    },
    {
      kind: "typed",
      code: py(`
print("-".join(["a", "b", "c"]))
`),
      explanation: "Isi list disambung dengan tanda minus di antaranya: a-b-c.",
    },
    {
      kind: "typed",
      code: py(`
a = [1, 2, 3]
a[1] = a[0] + a[2]
print(a)
`),
      explanation: "a[1] diganti dengan 1 + 3 = 4: [1, 4, 3].",
    },
    {
      kind: "typed",
      code: py(`
a = [2, 4, 6, 8, 10]
print(a[1:4])
`),
      explanation: "Indeks 1 sampai sebelum 4: [4, 6, 8].",
    },
    {
      kind: "typed",
      code: py(`
jumlah = 0
for x in [3, 8, 5, 10, 1]:
    if x > 4:
        jumlah += 1
print(jumlah)
`),
      explanation: "Yang lebih dari 4: 8, 5, 10. Ada tiga.",
    },
    {
      kind: "error",
      code: py(`
a = [1, 2, 3]
print(a[3])
`),
      options: ["IndexError", "ValueError", "KeyError", "TypeError"],
      explanation: "Indeks terakhir list tiga isi adalah 2.",
    },
    {
      kind: "error",
      code: py(`
a = [1, 2, 3]
a.remove(5)
`),
      options: ["ValueError", "IndexError", "KeyError", "TypeError"],
      explanation: "5 tidak ada di list, jadi tidak bisa dihapus.",
    },
    {
      kind: "errorLine",
      code: py(`
angka = [1, 2, 3]
teks = []
for x in angka:
    teks.append(x)
print(", ".join(teks))
`),
      options: [1, 2, 4, 5],
      explanation: "`join` butuh list teks, tapi teks berisi angka. Pakai `teks.append(str(x))`.",
    },
    {
      kind: "vars",
      code: py(`
a = [5, 3, 8]
a.sort()
b = a.index(8)
a.reverse()
`),
      vars: ["a", "b"],
      explanation: "Setelah sort: [3, 5, 8], jadi 8 di indeks 2. Lalu dibalik: [8, 5, 3].",
    },
    {
      kind: "choice",
      prompt: "Variabel `nilai` berisi list angka yang tidak kosong. Mana cara menghitung rata-ratanya?",
      options: ["`sum(nilai) / len(nilai)`", "`sum(nilai) / 2`", "`max(nilai) / len(nilai)`", "`nilai / len(nilai)`"],
      answer: 0,
      explanation: "Jumlah dibagi banyaknya isi.",
    },
    {
      kind: "multi",
      prompt: "Variabel `a` berisi `[1, 2, 3]`. Pilih semua baris yang membuat `a` menjadi `[1, 2, 3, 4]`.",
      options: ["`a.append(4)`", "`a.insert(3, 4)`", "`a[3] = 4`", "`a = a.append(4)`"],
      answer: [0, 1],
      explanation: "`a[3] = 4` IndexError, karena indeks 3 belum ada. `append` tidak menghasilkan apa-apa, jadi `a = a.append(4)` membuat a berisi None.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `[1, 2, 3]`. Satu baris salah. Baris yang mana?",
      code: py(`
a = [1, 2]
a = a.append(3)
print(a)
`),
      wrongLine: 2,
      fixed: "a.append(3)",
      explanation: "`append` mengubah list langsung dan tidak menghasilkan apa-apa (None).",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan bilangan genap saja: `[4, 8]`. Satu baris salah. Baris yang mana?",
      code: py(`
a = [3, 4, 7, 8]
genap = []
for x in a:
    if x % 2 == 0:
        genap = [x]
print(genap)
`),
      wrongLine: 5,
      fixed: "        genap.append(x)",
      explanation: "`genap = [x]` mengganti seluruh list setiap kali. Tambahkan dengan `append`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `[80, 95]` (nilai di atas 75).",
      code: "nilai = [60, 80, 70, 95]\nlulus = []\nfor n in nilai:\n    if n > 75:\n        lulus.[___](n)\nprint(lulus)",
      answers: [["append"]],
      explanation: "Saring dengan `if`, lalu `append` ke list baru.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `15`.",
      code: 'data = "4,5,6"\ntotal = 0\nfor x in data.split([___]):\n    total += [___](x)\nprint(total)',
      answers: [['","', "','"], ["int"]],
      explanation: "Potong di koma, lalu ubah setiap potongan menjadi angka.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `['Citra', 'Ani', 'Budi']`.",
      lines: ['nama = ["Ani", "Budi"]', 'nama.append("Citra")', "nama.insert(0, nama.pop())", "print(nama)"],
      distractors: ["print(nama.pop())"],
      explanation: "Tambah Citra di belakang, lalu ambil isi terakhir itu dan sisipkan di depan.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris berisi bilangan bulat yang dipisah spasi, lalu menampilkan bilangan terbesar dan terkecilnya. Kalau pengguna mengetik `4 9 2 7`, output-nya:\n\n```text\n9 2\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
a = []
for x in input().split():
    a.append(int(x))
print(max(a), min(a))
`),
      tests: [{ input: "4 9 2 7\n" }, { input: "5\n" }, { input: "-3 0 3\n" }, { input: "10 100 1 50\n", hidden: true }],
      explanation: "Ubah setiap potongan menjadi angka. Tanpa `int()`, max akan membandingkan teks.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca beberapa nama yang dipisah spasi dan seharusnya menampilkan setiap nama dengan nomor urut mulai dari 1. Kalau pengguna mengetik `Ani Budi`, output-nya:\n\n```text\n1. Ani\n2. Budi\n```\n\nPerbaiki programnya.",
      starter: py(`
nama = input().split()
for i in range(len(nama)):
    print(f"{i}. {nama[i]}")
`) + "\n",
      solution: py(`
nama = input().split()
for i in range(len(nama)):
    print(f"{i + 1}. {nama[i]}")
`),
      tests: [{ input: "Ani Budi\n" }, { input: "Sari\n" }, { input: "A B C D\n", hidden: true }],
      explanation: "Indeks dimulai dari 0. Nomor urut dari 1 adalah `i + 1`.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 8
  challenge: [
    {
      kind: "output",
      code: py(`
a = [1, 2, 3, 4, 5]
print(a[::-1][:2], a[-2:])
`),
      options: ["[5, 4] [4, 5]", "[5, 4] [5, 4]", "[1, 2] [4, 5]", "[4, 5] [4, 5]"],
      explanation: "Dibalik lalu dua pertama: [5, 4]. Dua terakhir dari aslinya: [4, 5].",
    },
    {
      kind: "output",
      code: py(`
a = [3, 1, 2]
b = a.sort()
print(a, b)
`),
      options: ["[1, 2, 3] None", "[1, 2, 3] [1, 2, 3]", "[3, 1, 2] [1, 2, 3]", ERROR],
      explanation: "`sort()` mengurutkan list-nya langsung dan tidak menghasilkan apa-apa.",
    },
    {
      kind: "output",
      code: py(`
a = [3, 1, 2]
a.sort()
a.append(a[0])
print(a)
`),
      options: ["[1, 2, 3, 1]", "[3, 1, 2, 3]", "[1, 2, 3, 3]", "[1, 1, 2, 3]"],
      explanation: "Setelah sort, a[0] adalah 1, dan 1 itu ditambahkan di belakang.",
    },
    {
      kind: "output",
      code: py(`
a = [5, 8, 2, 9, 1]
i_besar = 0
for i in range(len(a)):
    if a[i] > a[i_besar]:
        i_besar = i
print(i_besar, a[i_besar])
`),
      options: ["3 9", "9 3", "1 8", "4 1"],
      explanation: "9 adalah yang terbesar, di indeks 3.",
    },
    {
      kind: "output",
      code: py(`
nama = ["Ani", "Budi", "Citra"]
nilai = [80, 95, 70]
for i in range(len(nama)):
    if nilai[i] >= 80:
        print(nama[i], end=" ")
`),
      options: ["Ani Budi ", "Budi ", "Ani Budi Citra ", "80 95 "],
      explanation: "Dua list sejajar: nama[i] adalah pemilik nilai[i].",
    },
    {
      kind: "output",
      code: py(`
a = [1, 2, 3, 4]
for i in range(len(a)):
    a[i] = a[i] * a[i]
print(a)
`),
      options: ["[1, 4, 9, 16]", "[1, 2, 3, 4]", "[2, 4, 6, 8]", "[1, 4, 9]"],
      explanation: "Lewat indeks, setiap isi diganti dengan kuadratnya.",
    },
    {
      kind: "output",
      code: py(`
huruf = list("data")
huruf.reverse()
print("".join(huruf), huruf.count("a"))
`),
      options: ["atad 2", "data 2", "atad 1", "a t a d 2"],
      explanation: "Huruf-hurufnya dibalik lalu disambung tanpa pemisah. a muncul dua kali.",
    },
    {
      kind: "output",
      code: py(`
a = [10, 20, 30, 40]
a.pop(1)
a.insert(1, 99)
a.remove(40)
print(a)
`),
      options: ["[10, 99, 30]", "[10, 99, 20, 30]", "[99, 10, 30]", "[10, 30, 99]"],
      explanation: "Hapus 20, sisipkan 99 di indeks 1, lalu hapus 40.",
    },
    {
      kind: "output",
      code: py(`
kata = ["ab", "c", "def"]
total = 0
for k in kata:
    total += len(k)
print(total, len(kata))
`),
      options: ["6 3", "3 6", "3 3", "6 6"],
      explanation: "Jumlah panjang setiap kata 2 + 1 + 3 = 6, dan list berisi 3 kata.",
    },
    {
      kind: "typed",
      code: py(`
a = [4, 1, 3]
print(sorted(a)[-1] - sorted(a)[0])
`),
      explanation: "Terbesar dikurangi terkecil: 4 − 1 = 3.",
    },
    {
      kind: "typed",
      code: py(`
kata = "aku suka kamu".split()
print(len(kata), kata[-1].upper())
`),
      explanation: "Tiga kata, dan kata terakhirnya kamu: 3 KAMU.",
    },
    {
      kind: "typed",
      code: py(`
a = [3, 5, 2]
b = []
for x in a:
    b.insert(0, x * 2)
print(b)
`),
      explanation: "Setiap hasil disisipkan di depan, jadi urutannya terbalik: [4, 10, 6].",
    },
    {
      kind: "error",
      code: py(`
a = [3, 2, 1]
print(a.index(4))
`),
      options: ["ValueError", "IndexError", "KeyError", "TypeError"],
      explanation: "4 tidak ada di list, jadi posisinya tidak bisa dicari.",
    },
    {
      kind: "error",
      code: py(`
a = []
print(a.pop())
`),
      options: ["IndexError", "ValueError", "KeyError", "TypeError"],
      explanation: "List kosong tidak punya isi untuk diambil.",
    },
    {
      kind: "errorLine",
      code: py(`
a = [5, 3, 9]
for i in range(len(a) + 1):
    print(a[i])
`),
      options: [1, 2, 3],
      explanation: "Loop berjalan sampai i = 3, padahal indeks terakhir 2. Error terjadi di baris 3, setelah 5, 3, 9 sempat tampil.",
    },
    {
      kind: "vars",
      code: py(`
a = [1, 2, 3, 4, 5, 6]
b = a[1::2]
c = a[::-1][:3]
`),
      vars: ["b", "c"],
      explanation: "Selang-seling mulai indeks 1: [2, 4, 6]. Dibalik lalu tiga pertama: [6, 5, 4].",
    },
    {
      kind: "choice",
      prompt: "List `a` berisi angka. Mana cara membuat list baru `b` berisi isi `a` yang lebih dari 0, tanpa mengubah `a`?",
      options: [
        "`b = []`, lalu `for x in a:` + `if x > 0: b.append(x)`",
        "`for x in a:` + `if x <= 0: a.remove(x)`, lalu `b = a`",
        "`for x in a:` + `if x > 0: print(x)`",
        "`b = a.sort()`",
      ],
      answer: 0,
      explanation: "Pilihan kedua mengubah a dengan `remove`, pilihan ketiga hanya menampilkan tanpa membuat list, dan `sort()` tidak menghasilkan apa-apa.",
    },
    {
      kind: "multi",
      prompt: "Variabel `a` berisi `[2, 5, 2, 8]`. Pilih semua yang bernilai `True`.",
      options: ["`a.count(2) == 2`", "`a.index(2) == 0`", "`8 in a`", "`len(a) == 3`"],
      answer: [0, 1, 2],
      explanation: "len menghitung semua isi, termasuk yang kembar: 4.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan rata-rata nilai, yaitu `80.0`. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = [70, 80, 90]
total = 0
for n in nilai:
    total += n
print(total / len(n))
`),
      wrongLine: 5,
      fixed: "print(total / len(nilai))",
      explanation: "n hanyalah isi terakhir (angka 90). Yang dihitung panjangnya adalah list nilai.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nama dengan nilai tertinggi, yaitu `Budi`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = ["Ani", "Budi", "Citra"]
nilai = [80, 95, 70]
terbaik = 0
for i in range(len(nilai)):
    if nilai[i] > nilai[terbaik]:
        terbaik = i
print(nama[nilai[terbaik]])
`),
      wrongLine: 7,
      fixed: "print(nama[terbaik])",
      explanation: "terbaik sudah berupa indeks. `nilai[terbaik]` adalah 95, dan nama tidak punya indeks 95.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Ani, Budi, Citra`.",
      code: 'nama = ["Citra", "Ani", "Budi"]\nnama.[___]()\nprint([___].join(nama))',
      answers: [["sort"], ['", "', "', '"]],
      explanation: "Urutkan, lalu sambung dengan koma dan spasi.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `1 3 5 ` (posisi huruf a di kata banana).",
      lines: ['kata = "banana"', "for i in range(len(kata)):", '    if kata[i] == "a":', '        print(i, end=" ")'],
      distractors: ['        print(kata[i], end=" ")'],
      explanation: "Lewati setiap indeks, dan tampilkan indeksnya (i), bukan hurufnya.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris bilangan bulat dipisah spasi, lalu menampilkan bilangan-bilangan yang lebih besar dari rata-ratanya, dipisah spasi, dalam urutan aslinya. Kalau pengguna mengetik `4 9 2 7`, rata-ratanya 5.5, jadi output-nya:\n\n```text\n9 7\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
a = []
for x in input().split():
    a.append(int(x))
rata = sum(a) / len(a)
hasil = []
for x in a:
    if x > rata:
        hasil.append(str(x))
print(" ".join(hasil))
`),
      tests: [{ input: "4 9 2 7\n" }, { input: "1 2 3 4 5\n" }, { input: "10 0\n" }, { input: "3 8 8 1 5 9\n", hidden: true }],
      explanation: "Hitung rata-rata dulu, lalu saring. Ubah ke teks sebelum `join`.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris kata-kata dipisah spasi, lalu menampilkan kata-kata itu dalam urutan terbalik. Kalau pengguna mengetik `saya suka belajar`, output-nya:\n\n```text\nbelajar suka saya\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
kata = input().split()
kata.reverse()
print(" ".join(kata))
`),
      tests: [{ input: "saya suka belajar\n" }, { input: "halo\n" }, { input: "a b c d e\n", hidden: true }],
      explanation: "split, reverse, lalu join dengan spasi.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca satu baris bilangan bulat dipisah spasi dan seharusnya menampilkan bilangan kedua terbesar (semua bilangan berbeda). Kalau pengguna mengetik `4 9 2 7`, output-nya `7`. Perbaiki programnya.",
      starter: py(`
a = input().split()
a.sort()
print(a[-2])
`) + "\n",
      solution: py(`
a = []
for x in input().split():
    a.append(int(x))
a.sort()
print(a[-2])
`),
      tests: [{ input: "4 9 2 7\n" }, { input: "10 9 100\n" }, { input: "5 30\n" }, { input: "21 3 100 8\n", hidden: true }],
      explanation: "Hasil `split()` masih teks, dan teks diurutkan seperti kamus (\"100\" sebelum \"9\"). Ubah ke angka dulu.",
    },
  ],
};
