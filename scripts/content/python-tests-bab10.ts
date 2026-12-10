/**
 * Basic Python, Bab 10: Fungsi — Ujian Bab and Ujian Tantangan Bab (format
 * in python-tests.ts). Bab 1–10: def and calling, parameters, return,
 * functions with lists and dicts, local variables, programs built from
 * functions. Write questions use `call` tests: the student writes only the
 * function.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB10: PyTestSet = {
  chapterTitle: "Bab 10: Fungsi",

  // ───────────────────────────────────────────────── Ujian Bab 10
  normal: [
    // 1
    {
      kind: "output",
      code: py(`
def salam():
    print("Pagi!")

print("Mulai")
salam()
salam()
`),
      options: ["Mulai\nPagi!\nPagi!", "Pagi!\nMulai\nPagi!", "Pagi!\nPagi!\nMulai", "Mulai\nPagi!"],
      explanation: "Isi fungsi baru jalan saat fungsinya dipanggil, dan di sini dipanggil dua kali setelah Mulai.",
    },
    // 2
    {
      kind: "output",
      code: py(`
def sapa(nama):
    print("Halo", nama)

sapa("Rina")
`),
      options: ["Halo Rina", "Halo nama", "Rina", ERROR],
      explanation: "Parameter nama berisi argumen yang dikirim, yaitu Rina.",
    },
    // 3
    {
      kind: "output",
      code: py(`
def kali(a, b):
    return a * b

print(kali(3, 4) + 1)
`),
      options: ["13", "12", "34 + 1", ERROR],
      explanation: "`kali(3, 4)` mengembalikan 12, lalu ditambah 1.",
    },
    // 4
    {
      kind: "output",
      code: py(`
def tambah(a, b):
    print(a + b)

hasil = tambah(2, 3)
print(hasil)
`),
      options: ["5\nNone", "5\n5", "None", "5"],
      explanation: "Fungsi ini menampilkan 5 tapi tidak mengembalikan apa-apa, jadi hasil berisi None.",
    },
    // 5
    {
      kind: "output",
      code: py(`
def kurang(a, b):
    return a - b

print(kurang(10, 4), kurang(4, 10))
`),
      options: ["6 -6", "6 6", "-6 6", "14 14"],
      explanation: "Urutan argumen menentukan isi parameternya.",
    },
    // 6
    {
      kind: "output",
      code: py(`
def cek(n):
    if n > 0:
        return "positif"
    return "bukan"

print(cek(5), cek(-2))
`),
      options: ["positif bukan", "positif positif", "bukan bukan", "positif"],
      explanation: "`return` langsung keluar dari fungsi, jadi untuk 5 baris terakhir tidak pernah dijalankan.",
    },
    // 7
    {
      kind: "output",
      code: py(`
def jumlah(daftar):
    total = 0
    for x in daftar:
        total += x
    return total

print(jumlah([4, 5, 6]))
`),
      options: ["15", "456", "[4, 5, 6]", "6"],
      explanation: "Fungsi menjumlahkan isi list yang dikirim.",
    },
    // 8
    {
      kind: "output",
      code: py(`
x = 10

def ubah():
    x = 99
    print(x)

ubah()
print(x)
`),
      options: ["99\n10", "99\n99", "10\n10", ERROR],
      explanation: "x di dalam fungsi adalah variabel lokal yang berbeda. x di luar tetap 10.",
    },
    // 9
    {
      kind: "typed",
      code: py(`
def kuadrat(n):
    return n * n

print(kuadrat(kuadrat(2)))
`),
      explanation: "kuadrat(2) = 4, lalu kuadrat(4) = 16.",
    },
    // 10
    {
      kind: "typed",
      code: py(`
def info(nama, umur):
    return nama + " (" + str(umur) + ")"

print(info("Dika", 13))
`),
      explanation: "Teks disambung: Dika (13).",
    },
    // 11
    {
      kind: "typed",
      code: py(`
def hitung_a(teks):
    return teks.count("a")

print(hitung_a("saya") + hitung_a("kamu"))
`),
      explanation: "saya punya 2 huruf a, kamu punya 1: 3.",
    },
    // 12
    {
      kind: "error",
      code: py(`
def sapa(nama):
    print("Halo", nama)

sapa()
`),
      options: ["TypeError", "NameError", "SyntaxError", "ValueError"],
      explanation: "Fungsi butuh satu argumen, tapi dipanggil tanpa argumen.",
    },
    // 13
    {
      kind: "error",
      code: py(`
hasil = dobel(4)

def dobel(n):
    return n * 2
`),
      options: ["NameError", "TypeError", "SyntaxError", "ValueError"],
      explanation: "Fungsi harus dibuat (def) sebelum dipanggil.",
    },
    // 14
    {
      kind: "errorLine",
      code: py(`
def luas(p, l):
    hasil = p * l
    return hasil

print(luas(3, 4))
print(hasil)
`),
      options: [2, 3, 5, 6],
      explanation: "hasil adalah variabel lokal di dalam fungsi, jadi tidak dikenal di luarnya.",
    },
    // 15
    {
      kind: "vars",
      code: py(`
def maks(a, b):
    if a > b:
        return a
    return b

x = maks(3, 8)
y = maks(x, 5) + 1
`),
      vars: ["x", "y"],
      explanation: "maks(3, 8) = 8, lalu maks(8, 5) = 8, ditambah 1.",
    },
    // 16
    {
      kind: "choice",
      prompt: "Apa bedanya `print` dan `return` di dalam fungsi?",
      options: [
        "`print` hanya menampilkan, `return` mengirim nilai kembali ke pemanggil supaya bisa disimpan atau dihitung",
        "Tidak ada bedanya",
        "`return` menampilkan nilai di layar, `print` tidak",
        "`print` menghentikan fungsi, `return` tidak",
      ],
      answer: 0,
      explanation: "Nilai dari `return` bisa dipakai lagi, misalnya `x = f()`.",
    },
    // 17
    {
      kind: "multi",
      prompt: "Fungsi `dobel(n)` mengembalikan `n * 2`. Pilih semua baris yang menampilkan `10`.",
      options: ["`print(dobel(5))`", "`print(dobel(dobel(2)) + 2)`", "`x = dobel(5)` lalu `print(x)`", "`dobel(5)`"],
      answer: [0, 1, 2],
      explanation: "Memanggil `dobel(5)` saja tidak menampilkan apa-apa, karena fungsinya hanya mengembalikan nilai.",
    },
    // 18
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `25`. Satu baris salah. Baris yang mana?",
      code: py(`
def kuadrat(n):
    n * n

print(kuadrat(5))
`),
      wrongLine: 2,
      fixed: "    return n * n",
      explanation: "Hasil hitungan harus dikembalikan dengan `return`.",
    },
    // 19
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Halo, Sari!`. Satu baris salah. Baris yang mana?",
      code: py(`
def sapa(nama):
    print(f"Halo, {nama}!")

sapa(Sari)
`),
      wrongLine: 4,
      fixed: 'sapa("Sari")',
      explanation: "Sari adalah teks, jadi harus di dalam tanda kutip.",
    },
    // 20
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `7`.",
      code: "[___] tambah(a, b):\n    [___] a + b\n\nprint(tambah(3, 4))",
      answers: [["def"], ["return"]],
      explanation: "Fungsi dibuat dengan `def` dan mengembalikan nilai dengan `return`.",
    },
    // 21
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Rata-rata: 80.0`.",
      code: 'def rata(daftar):\n    return sum(daftar) / [___](daftar)\n\nprint("Rata-rata:", rata([70, 80, 90]))',
      answers: [["len"]],
      explanation: "Rata-rata = jumlah dibagi banyaknya isi.",
    },
    // 22
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `Lulus`.",
      lines: ["def status(n):", "    if n >= 75:", '        return "Lulus"', '    return "Remedial"', "print(status(80))"],
      distractors: ["print(status)"],
      explanation: "Fungsi dibuat dulu, lalu dipanggil dengan argumen di dalam kurung.",
    },
    // 23
    {
      kind: "write",
      prompt: "Buat fungsi `ganjil(n)` yang mengembalikan `True` kalau n bilangan ganjil, dan `False` kalau tidak. Cukup tulis fungsinya: programmu diuji dengan memanggilnya.",
      starter: py(`
def ganjil(n):
    pass
`) + "\n",
      solution: py(`
def ganjil(n):
    return n % 2 == 1
`),
      tests: [{ call: "print(ganjil(7))" }, { call: "print(ganjil(10))" }, { call: "print(ganjil(0), ganjil(1))", hidden: true }],
      explanation: "Hasil perbandingan sudah berupa True atau False, jadi bisa langsung dikembalikan.",
    },
    // 24
    {
      kind: "write",
      prompt: "Buat fungsi `terpanjang(daftar)` yang menerima list kata dan mengembalikan kata yang paling panjang. Kalau ada yang sama panjang, kembalikan yang lebih dulu. Cukup tulis fungsinya.",
      starter: py(`
def terpanjang(daftar):
    pass
`) + "\n",
      solution: py(`
def terpanjang(daftar):
    best = daftar[0]
    for k in daftar:
        if len(k) > len(best):
            best = k
    return best
`),
      tests: [{ call: 'print(terpanjang(["aku", "belajar", "python"]))' }, { call: 'print(terpanjang(["ab", "cd"]))' }, { call: 'print(terpanjang(["x", "yyy", "zz", "www"]))', hidden: true }],
      explanation: "Juara sementara dimulai dari kata pertama, dan diganti kalau ada yang lebih panjang.",
    },
    // 25
    {
      kind: "fix",
      prompt: "Fungsi `diskon(harga, persen)` seharusnya mengembalikan harga setelah diskon. Contoh: `diskon(20000, 10)` mengembalikan `18000.0`. Perbaiki fungsinya.",
      starter: py(`
def diskon(harga, persen):
    potongan = harga * persen / 100
    print(harga - potongan)
`) + "\n",
      solution: py(`
def diskon(harga, persen):
    potongan = harga * persen / 100
    return harga - potongan
`),
      tests: [{ call: "print(diskon(20000, 10))" }, { call: "print(diskon(5000, 50) + 1)" }, { call: "x = diskon(1000, 0)\nprint(x)", hidden: true }],
      explanation: "Fungsi harus mengembalikan nilainya dengan `return`, supaya hasilnya bisa dihitung lagi.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 10
  challenge: [
    // 1
    {
      kind: "output",
      code: py(`
def f(x):
    print("f", x)
    return x + 1

def g(x):
    return f(x) * 2

print(g(3))
`),
      options: ["f 3\n8", "8", "f 3\n7", "f 4\n8"],
      explanation: "g memanggil f(3), yang menampilkan f 3 dan mengembalikan 4. Lalu 4 × 2 = 8.",
    },
    // 2
    {
      kind: "output",
      code: py(`
def tambah_isi(daftar):
    daftar.append(0)

a = [1, 2]
tambah_isi(a)
tambah_isi(a)
print(a)
`),
      options: ["[1, 2, 0, 0]", "[1, 2]", "[1, 2, 0]", "None"],
      explanation: "List yang dikirim ke fungsi bisa diubah langsung oleh `append`.",
    },
    // 3
    {
      kind: "output",
      code: py(`
def cari(daftar, x):
    for i in range(len(daftar)):
        if daftar[i] == x:
            return i
    return -1

print(cari([5, 7, 7], 7), cari([5, 7], 9))
`),
      options: ["1 -1", "2 -1", "1 None", "[1, 2] -1"],
      explanation: "`return` keluar di 7 yang pertama (indeks 1). 9 tidak ada, jadi −1.",
    },
    // 4
    {
      kind: "output",
      code: py(`
n = 5

def tambah(n):
    n = n + 1
    return n

print(tambah(n), n)
`),
      options: ["6 5", "6 6", "5 5", ERROR],
      explanation: "Parameter n adalah variabel lokal. Mengubahnya tidak mengubah n di luar.",
    },
    // 5
    {
      kind: "output",
      code: py(`
def hitung(teks):
    d = {}
    for h in teks:
        d[h] = d.get(h, 0) + 1
    return d

h = hitung("aab")
print(h["a"], len(h))
`),
      options: ["2 2", "2 3", "1 2", "2 1"],
      explanation: "a muncul 2 kali, dan ada 2 huruf berbeda.",
    },
    // 6
    {
      kind: "output",
      code: py(`
def f(n):
    hasil = 0
    for i in range(1, n + 1):
        hasil += i * i
    return hasil

print(f(3))
`),
      options: ["14", "6", "9", "36"],
      explanation: "1 + 4 + 9 = 14.",
    },
    // 7
    {
      kind: "output",
      code: py(`
def a():
    print("A")
    return 1
    print("B")

x = a() + a()
print(x)
`),
      options: ["A\nA\n2", "A\nB\nA\nB\n2", "A\n2", "2"],
      explanation: "Setiap panggilan menampilkan A lalu keluar di `return`. B tidak pernah tampil.",
    },
    // 8
    {
      kind: "output",
      code: py(`
def bagi(a, b):
    if b == 0:
        return "tidak bisa"
    return a // b

print(bagi(7, 2), bagi(7, 0))
`),
      options: ["3 tidak bisa", "3.5 tidak bisa", ERROR, "3 0"],
      explanation: "Pemeriksaan b == 0 mencegah ZeroDivisionError.",
    },
    // 9
    {
      kind: "typed",
      code: py(`
def balik(t):
    hasil = ""
    for h in t:
        hasil = h + hasil
    return hasil

print(balik(balik("abc")) + balik("de"))
`),
      explanation: "Dibalik dua kali kembali menjadi abc, lalu disambung ed: abced.",
    },
    // 10
    {
      kind: "typed",
      code: py(`
def saring(daftar, batas):
    hasil = []
    for x in daftar:
        if x >= batas:
            hasil.append(x)
    return hasil

print(len(saring([3, 8, 5, 10], 5)))
`),
      explanation: "Yang >= 5: 8, 5, 10. Ada tiga.",
    },
    // 11
    {
      kind: "typed",
      code: py(`
def f(x):
    return x * 2

def g(x):
    return x + 3

print(f(g(1)), g(f(1)))
`),
      explanation: "f(g(1)) = f(4) = 8, dan g(f(1)) = g(2) = 5.",
    },
    // 12
    {
      kind: "error",
      code: py(`
def luas(p, l):
    return p * l

print(luas(2, 3, 4))
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "Fungsi menerima dua argumen, tapi dikirim tiga.",
    },
    // 13
    {
      kind: "error",
      code: py(`
def dobel(n):
    n * 2

print(dobel(3) + 1)
`),
      options: ["TypeError", "ValueError", "NameError", "SyntaxError"],
      explanation: "Tanpa `return`, dobel(3) mengembalikan None, dan None tidak bisa ditambah 1.",
    },
    // 14
    {
      kind: "errorLine",
      code: py(`
def total(daftar):
    t = 0
    for x in daftar:
        t += x
    return t

print(total([1, 2]))
print(total(["1", "2"]))
`),
      options: [2, 4, 7, 8],
      explanation: "Panggilan kedua mengirim teks, jadi `t += x` (0 + \"1\") gagal. Error terjadi di dalam fungsi, di baris 4.",
    },
    // 15
    {
      kind: "vars",
      code: py(`
def proses(d):
    d["n"] += 1
    return d["n"] * 10

data = {"n": 1}
a = proses(data)
b = proses(data)
`),
      vars: ["a", "b", "data"],
      explanation: "Dictionary yang dikirim diubah langsung: n menjadi 2 (a = 20), lalu 3 (b = 30).",
    },
    // 16
    {
      kind: "choice",
      prompt: "Fungsi `f(daftar)` menjalankan `daftar = []` di dalamnya. Apa yang terjadi pada list yang dikirim ke f?",
      options: [
        "Tidak berubah, karena `daftar = []` hanya membuat variabel lokal menunjuk ke list baru",
        "Isinya terhapus semua",
        "Error, karena parameter tidak boleh diganti",
        "List-nya diganti di luar fungsi juga",
      ],
      answer: 0,
      explanation: "Memberi nilai baru ke parameter hanya mengubah variabel lokalnya. Yang mengubah list aslinya adalah metode seperti `append`.",
    },
    // 17
    {
      kind: "multi",
      prompt: "Pilih semua fungsi yang selalu mengembalikan nilai terbesar dari a dan b.",
      options: [
        "`if a > b: return a`, lalu `return b`",
        "`if a > b: return a`, lalu `else: return b`",
        "`return max(a, b)`",
        "`if a > b: print(a)`, lalu `else: print(b)`",
      ],
      answer: [0, 1, 2],
      explanation: "Pilihan terakhir menampilkan, tapi tidak mengembalikan apa-apa (None).",
    },
    // 18
    {
      kind: "mistake",
      prompt: "Fungsi ini seharusnya mengembalikan `True` kalau semua isi list positif. `semua_positif([3, -1, 5])` harus `False`. Satu baris salah. Baris yang mana?",
      code: py(`
def semua_positif(daftar):
    for x in daftar:
        if x <= 0:
            return False
        return True

print(semua_positif([3, -1, 5]))
`),
      wrongLine: 5,
      fixed: "    return True",
      explanation: "`return True` di dalam loop keluar setelah memeriksa isi pertama saja. Pindahkan ke luar loop.",
    },
    // 19
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Total: 9`. Satu baris salah. Baris yang mana?",
      code: py(`
def jumlah(daftar):
    total = 0
    for x in daftar:
        total += x
    return total

jumlah([2, 3, 4])
print("Total:", total)
`),
      wrongLine: 8,
      fixed: 'print("Total:", jumlah([2, 3, 4]))',
      explanation: "total hanya ada di dalam fungsi. Pakai nilai yang dikembalikan fungsinya.",
    },
    // 20
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `[2, 4, 6]`.",
      code: "def dobel_semua(daftar):\n    hasil = []\n    for x in daftar:\n        hasil.append(x * 2)\n    [___] hasil\n\nprint(dobel_semua([[___]]))",
      answers: [["return"], ["1, 2, 3"]],
      explanation: "Kembalikan list hasil, dan kirim list [1, 2, 3].",
    },
    // 21
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `120`.",
      lines: ["def faktorial(n):", "    hasil = 1", "    for i in range(2, n + 1):", "        hasil *= i", "    return hasil", "print(faktorial(5))"],
      distractors: ["        return hasil"],
      explanation: "Akumulator perkalian dimulai dari 1, dan `return` di luar loop.",
    },
    // 22
    {
      kind: "write",
      prompt: "Buat fungsi `prima(n)` yang mengembalikan `True` kalau n bilangan prima, dan `False` kalau tidak. Bilangan di bawah 2 bukan prima. Cukup tulis fungsinya.",
      starter: py(`
def prima(n):
    pass
`) + "\n",
      solution: py(`
def prima(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True
`),
      tests: [{ call: "print(prima(7), prima(9))" }, { call: "print(prima(2), prima(1))" }, { call: "print(prima(13), prima(0))" }, { call: "print(prima(97), prima(91))", hidden: true }],
      explanation: "Keluar dengan False begitu ditemukan pembagi. Kalau loop selesai tanpa pembagi, n prima.",
    },
    // 23
    {
      kind: "write",
      prompt: "Buat fungsi `hitung_kata(kalimat)` yang mengembalikan dictionary berisi setiap kata dan banyaknya. Contoh: `hitung_kata(\"a b a\")` mengembalikan `{'a': 2, 'b': 1}`. Cukup tulis fungsinya.",
      starter: py(`
def hitung_kata(kalimat):
    pass
`) + "\n",
      solution: py(`
def hitung_kata(kalimat):
    d = {}
    for w in kalimat.split():
        d[w] = d.get(w, 0) + 1
    return d
`),
      tests: [{ call: 'print(hitung_kata("a b a"))' }, { call: 'print(hitung_kata("satu"))' }, { call: 'print(hitung_kata("x y x y x"))', hidden: true }],
      explanation: "Pola menghitung di dalam fungsi, lalu kembalikan dictionary-nya.",
    },
    // 24
    {
      kind: "write",
      prompt: "Buat fungsi `nilai_huruf(n)` yang mengembalikan `A` untuk 85 ke atas, `B` untuk 70–84, `C` untuk 55–69, dan `D` untuk di bawah 55. Lalu buat fungsi `rapor(daftar)` yang menerima list nilai dan mengembalikan teks huruf-hurufnya, disambung tanpa pemisah, memakai `nilai_huruf`. Contoh: `rapor([90, 72, 40])` mengembalikan `ABD`. Cukup tulis kedua fungsinya.",
      starter: py(`
def nilai_huruf(n):
    pass

def rapor(daftar):
    pass
`) + "\n",
      solution: py(`
def nilai_huruf(n):
    if n >= 85:
        return "A"
    elif n >= 70:
        return "B"
    elif n >= 55:
        return "C"
    return "D"

def rapor(daftar):
    hasil = ""
    for n in daftar:
        hasil += nilai_huruf(n)
    return hasil
`),
      tests: [{ call: "print(rapor([90, 72, 40]))" }, { call: "print(nilai_huruf(85), nilai_huruf(84), nilai_huruf(55))" }, { call: "print(rapor([]) + '|')" }, { call: "print(rapor([55, 69, 70, 100, 0]))", hidden: true }],
      explanation: "Satu fungsi untuk satu nilai, satu fungsi lagi yang memakainya untuk seluruh list.",
    },
    // 25
    {
      kind: "fix",
      prompt: "Fungsi `rata_kelas(nilai)` menerima dictionary nama → nilai dan seharusnya mengembalikan rata-ratanya. Contoh: `rata_kelas({\"Ani\": 80, \"Budi\": 90})` mengembalikan `85.0`. Perbaiki fungsinya.",
      starter: py(`
def rata_kelas(nilai):
    total = 0
    for k in nilai:
        total += k
    return total / len(nilai)
`) + "\n",
      solution: py(`
def rata_kelas(nilai):
    total = 0
    for k in nilai:
        total += nilai[k]
    return total / len(nilai)
`),
      tests: [{ call: 'print(rata_kelas({"Ani": 80, "Budi": 90}))' }, { call: 'print(rata_kelas({"Zaki": 75}))' }, { call: 'print(rata_kelas({"A": 1, "B": 2, "C": 6}))', hidden: true }],
      explanation: "`for k in nilai` memberi kunci (nama). Nilainya `nilai[k]`.",
    },
  ],
};
