/**
 * Basic Python, Bab 7: String — Ujian Bab and Ujian Tantangan Bab (format
 * in python-tests.ts). Bab 1–7: indexing (and negative), len, slicing with
 * step, upper / lower / title / strip / replace, in / find / count /
 * startswith / endswith, isdigit / isalpha / isupper / islower, loops over
 * text. No lists yet.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB7: PyTestSet = {
  chapterTitle: "Bab 7: String",

  // ───────────────────────────────────────────────── Ujian Bab 7
  normal: [
    {
      kind: "output",
      code: py(`
kata = "PYTHON"
print(kata[1], kata[-2])
`),
      options: ["Y O", "P O", "Y N", "P N"],
      explanation: "Indeks dimulai dari 0, jadi kata[1] = Y. Indeks −2 adalah huruf kedua dari belakang: O.",
    },
    {
      kind: "output",
      code: py(`
print(len("aku suka"))
`),
      options: ["8", "7", "2", "9"],
      explanation: "Spasi juga dihitung: 3 + 1 + 4 = 8.",
    },
    {
      kind: "output",
      code: py(`
teks = "Indonesia"
print(teks[0:4])
`),
      options: ["Indo", "Indon", "ndon", "Ind"],
      explanation: "Dari indeks 0 sampai sebelum 4.",
    },
    {
      kind: "output",
      code: py(`
teks = "sekolah"
print(teks[-3:])
`),
      options: ["lah", "ola", "sek", "kolah"],
      explanation: "`[-3:]` mengambil tiga karakter terakhir.",
    },
    {
      kind: "output",
      code: py(`
nama = "  budi  "
print("[" + nama.strip().title() + "]")
`),
      options: ["[Budi]", "[  Budi  ]", "[budi]", "[BUDI]"],
      explanation: "`.strip()` membuang spasi di kedua sisi, lalu `.title()` membesarkan huruf pertama.",
    },
    {
      kind: "output",
      code: py(`
s = "mama"
print(s.replace("m", "p"))
`),
      options: ["papa", "pama", "mapa", "mama"],
      explanation: "`.replace()` mengganti semua yang cocok.",
    },
    {
      kind: "output",
      code: py(`
s = "banana"
print(s.find("n"), s.count("n"))
`),
      options: ["2 2", "3 2", "2 3", "1 2"],
      explanation: "n pertama ada di indeks 2, dan n muncul dua kali.",
    },
    {
      kind: "output",
      code: py(`
s = "Halo"
print("h" in s, s.startswith("Ha"))
`),
      options: ["False True", "True True", "True False", "False False"],
      explanation: "Huruf kecil h tidak ada (yang ada H besar). Tapi Halo memang diawali Ha.",
    },
    {
      kind: "output",
      code: py(`
s = "Selamat"
print(s.endswith("at"), s.lower().startswith("s"))
`),
      options: ["True True", "True False", "False True", "False False"],
      explanation: "Selamat berakhiran at. Setelah dikecilkan, diawali s kecil.",
    },
    {
      kind: "typed",
      code: py(`
print("abcdef"[::2])
`),
      explanation: "Langkah 2 mengambil selang-seling: a, c, e.",
    },
    {
      kind: "typed",
      code: py(`
kata = "kodok"
print(kata[::-1] == kata)
`),
      explanation: "Kodok dibalik tetap kodok, jadi True.",
    },
    {
      kind: "typed",
      code: py(`
jumlah = 0
for h in "A1b2C3":
    if h.isdigit():
        jumlah += 1
print(jumlah)
`),
      explanation: "Ada tiga angka: 1, 2, 3.",
    },
    {
      kind: "error",
      code: py(`
kata = "kucing"
print(kata[6])
`),
      options: ["IndexError", "ValueError", "TypeError", "KeyError"],
      explanation: "kucing punya 6 huruf, jadi indeks terakhirnya 5.",
    },
    {
      kind: "error",
      code: py(`
kata = "batu"
kata[0] = "r"
`),
      options: ["TypeError", "IndexError", "ValueError", "SyntaxError"],
      explanation: "Isi teks tidak bisa diganti per huruf.",
    },
    {
      kind: "errorLine",
      code: py(`
s = "123"
t = s.upper()
n = s.count(1)
print(n)
`),
      options: [1, 2, 3, 4],
      explanation: "Yang dicari dengan `count` harus teks: `s.count(\"1\")`.",
    },
    {
      kind: "vars",
      code: py(`
s = "Python"
a = s[0] + s[-1]
b = s.lower().find("t")
`),
      vars: ["a", "b"],
      explanation: "a = P + n = Pn. Pada python, t ada di indeks 2.",
    },
    {
      kind: "choice",
      prompt: "Variabel `kata` berisi teks apa saja yang tidak kosong. Mana cara mengambil huruf terakhirnya?",
      options: ["`kata[-1]`", "`kata[len(kata)]`", "`kata[-0]`", "`kata[last]`"],
      answer: 0,
      explanation: "Indeks terakhir adalah `len(kata) - 1`, atau singkatnya −1.",
    },
    {
      kind: "multi",
      prompt: "Variabel `s` berisi `\"Jakarta\"`. Pilih semua yang bernilai `True`.",
      options: ['`"kart" in s`', '`s.endswith("ta")`', '`s.find("a") == 1`', '`s.isupper()`'],
      answer: [0, 1, 2],
      explanation: "Jakarta tidak semuanya huruf besar.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `HALO`. Satu baris salah. Baris yang mana?",
      code: py(`
s = "halo"
s.upper()
print(s)
`),
      wrongLine: 2,
      fixed: "s = s.upper()",
      explanation: "Metode membuat teks baru. Simpan hasilnya.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan tiga huruf pertama, `Sur`. Satu baris salah. Baris yang mana?",
      code: py(`
kota = "Surabaya"
awal = kota[1:3]
print(awal)
`),
      wrongLine: 2,
      fixed: "awal = kota[0:3]",
      explanation: "Indeks dimulai dari 0. Tiga huruf pertama: `[0:3]` atau `[:3]`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `ya`.",
      code: 'jawab = "  YA "\nprint(jawab.strip().[___]())',
      answers: [["lower"]],
      explanation: "Setelah spasinya dibuang, kecilkan hurufnya dengan `.lower()`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `6` (banyaknya huruf a).",
      code: 's = "ada apa saja"\nprint(s.[___]("a"))',
      answers: [["count"]],
      explanation: "`.count()` menghitung berapa kali sesuatu muncul: dua a di ada, dua di apa, dua di saja.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `hll` (kata halo tanpa huruf vokal).",
      lines: ['hasil = ""', 'for h in "hallo":', '    if h not in "aiueo":', "        hasil += h", "print(hasil)"],
      distractors: ["        hasil = h"],
      explanation: "Akumulator teks: tambahkan setiap huruf yang bukan vokal.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kata, lalu menampilkan huruf pertama dan huruf terakhirnya dalam huruf besar, dipisah tanda minus. Kalau pengguna mengetik `merdeka`, output-nya:\n\n```text\nM-A\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
kata = input()
print(kata[0].upper() + "-" + kata[-1].upper())
`),
      tests: [{ input: "merdeka\n" }, { input: "Bali\n" }, { input: "x\n" }, { input: "python\n", hidden: true }],
      explanation: "`kata[0]` dan `kata[-1]`, lalu `.upper()`.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca sebuah kalimat dan seharusnya menampilkan berapa banyak huruf besar di dalamnya. Kalau pengguna mengetik `Saya Suka Python`, output-nya `3`. Perbaiki programnya.",
      starter: py(`
kalimat = input()
jumlah = 0
for h in kalimat:
    if h.upper():
        jumlah += 1
print(jumlah)
`) + "\n",
      solution: py(`
kalimat = input()
jumlah = 0
for h in kalimat:
    if h.isupper():
        jumlah += 1
print(jumlah)
`),
      tests: [{ input: "Saya Suka Python\n" }, { input: "halo\n" }, { input: "ABC def G\n" }, { input: "Jakarta Bandung\n", hidden: true }],
      explanation: "`.upper()` mengubah huruf, sedangkan `.isupper()` memeriksa apakah huruf itu besar.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 7
  challenge: [
    {
      kind: "output",
      code: py(`
s = "0123456789"
print(s[2:8:3], s[-1:-4:-1])
`),
      options: ["25 987", "258 987", "25 789", "258 9876"],
      explanation: "Dari 2 dengan langkah 3 sebelum 8: 2, 5. Dari −1 mundur sebelum −4: 9, 8, 7.",
    },
    {
      kind: "output",
      code: py(`
s = "abc"
print(s[1:100] + "|" + s[5:] + "|")
`),
      options: ["bc||", "bc|c|", ERROR, "bc|abc|"],
      explanation: "Slicing tidak pernah IndexError. `s[1:100]` berhenti di akhir teks, dan `s[5:]` di luar teks menghasilkan teks kosong.",
    },
    {
      kind: "output",
      code: py(`
s = "Belajar Python"
print(s.lower().count("a"), s.find("P"), s.find("p"))
`),
      options: ["2 8 -1", "2 8 8", "3 8 -1", "2 7 -1"],
      explanation: "Ada dua a. P besar di indeks 8. Huruf p kecil tidak ada di s yang asli, jadi −1.",
    },
    {
      kind: "output",
      code: py(`
s = "a-b-c"
print(s.replace("-", "").replace("b", "B"))
`),
      options: ["aBc", "abc", "a-B-c", "ABC"],
      explanation: "Metode disambung dari kiri: semua tanda minus dibuang (abc), lalu b diganti B.",
    },
    {
      kind: "output",
      code: py(`
hasil = ""
for i in range(len("kopi")):
    hasil += "kopi"[i] * (i + 1)
print(hasil)
`),
      options: ["koopppiiii", "kopikopi", "kkoopp", "kopi"],
      explanation: "k sekali, o dua kali, p tiga kali, i empat kali.",
    },
    {
      kind: "output",
      code: py(`
s = "MaKaN"
t = ""
for h in s:
    if h.isupper():
        t += h.lower()
    else:
        t += h.upper()
print(t)
`),
      options: ["mAkAn", "MAKAN", "makan", "MaKaN"],
      explanation: "Setiap huruf dibalik besar-kecilnya.",
    },
    {
      kind: "output",
      code: py(`
s = "  ha  ha  "
print(len(s.strip()), len(s.replace(" ", "")))
`),
      options: ["6 4", "10 4", "6 6", "4 4"],
      explanation: "strip menyisakan ha  ha (6 karakter). Tanpa semua spasi: haha (4).",
    },
    {
      kind: "output",
      code: py(`
email = "ani@sekolah.id"
at = email.find("@")
print(email[:at], email[at + 1:])
`),
      options: ["ani sekolah.id", "ani@ sekolah.id", "ani @sekolah.id", "an i@sekolah.id"],
      explanation: "Potongan sebelum @ dan sesudah @, tanpa @-nya.",
    },
    {
      kind: "typed",
      code: py(`
s = "aabbbc"
hasil = ""
for i in range(len(s)):
    if i == 0 or s[i] != s[i - 1]:
        hasil += s[i]
print(hasil)
`),
      explanation: "Huruf hanya ditambahkan kalau berbeda dari huruf sebelumnya: abc.",
    },
    {
      kind: "typed",
      code: py(`
s = "racecar"
print(s[len(s) // 2])
`),
      explanation: "len = 7, 7 // 2 = 3, dan s[3] = e.",
    },
    {
      kind: "typed",
      code: py(`
s = "Python"
print(s[-3:] + s[:3])
`),
      explanation: "Tiga terakhir (hon) lalu tiga pertama (Pyt): honPyt.",
    },
    {
      kind: "typed",
      code: py(`
t = "2024-12-10"
print(t[8:] + "/" + t[5:7] + "/" + t[:4])
`),
      explanation: "Hari, bulan, tahun: 10/12/2024.",
    },
    {
      kind: "error",
      code: py(`
s = "abc"
print(s[-4])
`),
      options: ["IndexError", "ValueError", "TypeError", "KeyError"],
      explanation: "Indeks negatif paling jauh −3 untuk teks tiga huruf.",
    },
    {
      kind: "error",
      code: py(`
s = "halo"
print(s.find(0))
`),
      options: ["TypeError", "ValueError", "IndexError", "NameError"],
      explanation: "Yang dicari harus teks.",
    },
    {
      kind: "errorLine",
      code: py(`
kata = "data"
kata = kata.upper
print(kata.lower())
`),
      options: [1, 2, 3],
      explanation: "Tanpa kurung, `kata.upper` bukan teks hasil, melainkan metodenya sendiri. Di baris 3, benda itu tidak punya `.lower()`.",
    },
    {
      kind: "vars",
      code: py(`
s = "abracadabra"
a = s.count("abra")
b = s.find("cad")
c = s[b:b + 3].upper()
`),
      vars: ["a", "b", "c"],
      explanation: "abra muncul dua kali, cad mulai di indeks 4, dan potongannya CAD.",
    },
    {
      kind: "choice",
      prompt: "Variabel `jawab` berisi apa yang diketik pengguna. Syarat mana yang menerima `Ya`, `ya`, `YA`, dan ` ya ` (dengan spasi)?",
      options: ['`jawab.strip().lower() == "ya"`', '`jawab.lower() == "ya"`', '`jawab == "ya" or jawab == "Ya"`', '`"ya" in jawab`'],
      answer: 0,
      explanation: "Buang spasi lalu samakan huruf. `\"ya\" in jawab` gagal untuk YA, dan juga menerima kata seperti kaya.",
    },
    {
      kind: "multi",
      prompt: "Variabel `s` berisi `\"Hello\"`. Pilih semua yang menghasilkan `\"lo\"`.",
      options: ["`s[3:]`", "`s[-2:]`", "`s[3:5]`", "`s[-2:-1]`"],
      answer: [0, 1, 2],
      explanation: "`s[-2:-1]` berhenti sebelum huruf terakhir, jadi hanya l.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `True` kalau kata adalah palindrom. Untuk kata `Katak` output-nya harus `True` (besar-kecil huruf diabaikan). Satu baris salah. Baris yang mana?",
      code: py(`
kata = "Katak"
k = kata.lower
print(k == k[::-1])
`),
      wrongLine: 2,
      fixed: "k = kata.lower()",
      explanation: "Metode harus dipanggil dengan kurung.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan banyaknya kata dalam kalimat (dipisah satu spasi). Untuk `saya suka belajar` output-nya `3`. Satu baris salah. Baris yang mana?",
      code: py(`
kalimat = "saya suka belajar"
spasi = kalimat.count(" ")
print(spasi)
`),
      wrongLine: 3,
      fixed: "print(spasi + 1)",
      explanation: "Dua spasi memisahkan tiga kata. Banyaknya kata = banyaknya spasi + 1.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `nohtyP` (kata Python dibalik).",
      code: 's = "Python"\nprint(s[[___]])',
      answers: [["::-1"]],
      explanation: "Langkah −1 membalik teks.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya program menampilkan inisial dari nama `budi santoso`, yaitu `B.S.`.",
      lines: ['nama = "budi santoso"', 'sp = nama.find(" ")', "ini = nama[0] + nama[sp + 1]", "ini = ini.upper()", 'print(ini[0] + "." + ini[1] + ".")'],
      distractors: ["print(ini)"],
      explanation: "Cari posisi spasi, ambil huruf pertama dan huruf setelah spasi, besarkan, lalu beri titik.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kata, lalu menampilkan `palindrom` kalau kata itu sama saat dibalik (abaikan besar-kecil huruf), atau `bukan` kalau tidak. Contoh: `Katak` → `palindrom`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
kata = input().lower()
if kata == kata[::-1]:
    print("palindrom")
else:
    print("bukan")
`),
      tests: [{ input: "Katak\n" }, { input: "makan\n" }, { input: "a\n" }, { input: "Malam\n", hidden: true }],
      explanation: "Kecilkan dulu, lalu bandingkan dengan kebalikannya.",
    },
    {
      kind: "write",
      prompt: "Tulis program yang membaca sebuah kalimat, lalu menampilkannya dengan setiap huruf vokal (a, i, u, e, o, besar maupun kecil) diganti `*`. Contoh: `Ini Budi` → `*n* B*d*`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
kalimat = input()
hasil = ""
for h in kalimat:
    if h.lower() in "aiueo":
        hasil += "*"
    else:
        hasil += h
print(hasil)
`),
      tests: [{ input: "Ini Budi\n" }, { input: "Python\n" }, { input: "AIUEO aiueo\n" }, { input: "Selamat Pagi\n", hidden: true }],
      explanation: "Akumulator teks: tambahkan `*` untuk vokal, atau hurufnya sendiri.",
    },
    {
      kind: "fix",
      prompt: "Program ini membaca kata sandi dan seharusnya menampilkan `kuat` kalau panjangnya minimal 8 karakter dan berisi minimal satu angka, atau `lemah` kalau tidak. Perbaiki programnya.",
      starter: py(`
sandi = input()
ada_angka = False
for h in sandi:
    if h.isdigit():
        ada_angka = True
    else:
        ada_angka = False
if len(sandi) >= 8 and ada_angka:
    print("kuat")
else:
    print("lemah")
`) + "\n",
      solution: py(`
sandi = input()
ada_angka = False
for h in sandi:
    if h.isdigit():
        ada_angka = True
if len(sandi) >= 8 and ada_angka:
    print("kuat")
else:
    print("lemah")
`),
      tests: [{ input: "rahasia123\n" }, { input: "1rahasia\n" }, { input: "pendek1\n" }, { input: "tanpaangka\n" }, { input: "9abcdefgh\n", hidden: true }],
      explanation: "Bagian else mengubah ada_angka kembali menjadi False setiap kali bertemu huruf. Sekali ditemukan angka, nilainya harus tetap True.",
    },
  ],
};
