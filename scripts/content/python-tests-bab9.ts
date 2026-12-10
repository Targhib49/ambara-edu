/**
 * Basic Python, Bab 9: Dictionary — Ujian Bab and Ujian Tantangan Bab
 * (format in python-tests.ts). Bab 1–9: dict literals, d[k], adding and
 * replacing, len, KeyError, in (keys), get, del / pop, for k in d,
 * items / values / keys, sorted(d.keys()), best key, counting with get,
 * list values.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB9: PyTestSet = {
  chapterTitle: "Bab 9: Dictionary",

  // ───────────────────────────────────────────────── Ujian Bab 9
  normal: [
    // 1
    {
      kind: "output",
      code: py(`
siswa = {"nama": "Dina", "kelas": "7B"}
print(siswa["kelas"])
`),
      options: ["7B", "kelas", "Dina", ERROR],
      explanation: "Nilai diambil dengan kuncinya.",
    },
    // 2
    {
      kind: "output",
      code: py(`
stok = {"pensil": 10}
stok["buku"] = 4
stok["pensil"] = 7
print(stok)
`),
      options: ["{'pensil': 7, 'buku': 4}", "{'pensil': 10, 'buku': 4, 'pensil': 7}", "{'buku': 4, 'pensil': 7}", "{'pensil': 17, 'buku': 4}"],
      explanation: "Kunci baru ditambahkan, kunci lama diganti nilainya. Satu kunci hanya muncul sekali.",
    },
    // 3
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2, "c": 3}
print(len(d), "b" in d, 2 in d)
`),
      options: ["3 True False", "3 True True", "6 True False", "3 False True"],
      explanation: "`in` memeriksa kunci, bukan nilai. 2 adalah nilai, bukan kunci.",
    },
    // 4
    {
      kind: "output",
      code: py(`
harga = {"teh": 3000, "kopi": 5000}
print(harga.get("susu", 0), harga.get("teh", 0))
`),
      options: ["0 3000", "None 3000", "0 0", ERROR],
      explanation: "`get` mengembalikan nilai cadangan (0) kalau kuncinya tidak ada.",
    },
    // 5
    {
      kind: "output",
      code: py(`
nilai = {"Ani": 80, "Budi": 70}
for nama in nilai:
    print(nama, nilai[nama])
`),
      options: ["Ani 80\nBudi 70", "Ani\nBudi", "80\n70", "('Ani', 80)\n('Budi', 70)"],
      explanation: "`for k in d` memberikan kuncinya. Nilainya diambil dengan `d[k]`.",
    },
    // 6
    {
      kind: "output",
      code: py(`
d = {"x": 5, "y": 9, "z": 2}
print(sum(d.values()), max(d.values()))
`),
      options: ["16 9", "16 z", "3 9", "16 y"],
      explanation: "`values()` memberi semua nilai: 5 + 9 + 2 = 16, dan yang terbesar 9.",
    },
    // 7
    {
      kind: "output",
      code: py(`
d = {"b": 2, "a": 1, "c": 3}
print(sorted(d.keys()))
`),
      options: ["['a', 'b', 'c']", "['b', 'a', 'c']", "[1, 2, 3]", "{'a': 1, 'b': 2, 'c': 3}"],
      explanation: "`sorted()` mengurutkan kunci-kuncinya dan menghasilkan list.",
    },
    // 8
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2}
x = d.pop("a")
print(x, d)
`),
      options: ["1 {'b': 2}", "a {'b': 2}", "1 {'a': 1, 'b': 2}", "{'b': 2} 1"],
      explanation: "`pop` menghapus pasangan itu dan mengembalikan nilainya.",
    },
    // 9
    {
      kind: "typed",
      code: py(`
umur = {"Ani": 12, "Budi": 13}
umur["Ani"] += 1
print(umur["Ani"] + umur["Budi"])
`),
      explanation: "Umur Ani menjadi 13, lalu 13 + 13 = 26.",
    },
    // 10
    {
      kind: "typed",
      code: py(`
d = {}
for h in "kakak":
    d[h] = d.get(h, 0) + 1
print(d["k"])
`),
      explanation: "Huruf k muncul tiga kali.",
    },
    // 11
    {
      kind: "typed",
      code: py(`
d = {"p": 1, "q": 2, "r": 3}
del d["q"]
print(len(d))
`),
      explanation: "Satu pasangan dihapus, tersisa dua.",
    },
    // 12
    {
      kind: "error",
      code: py(`
nilai = {"Ani": 80}
print(nilai["Budi"])
`),
      options: ["KeyError", "IndexError", "ValueError", "NameError"],
      explanation: "Kunci Budi tidak ada di dictionary.",
    },
    // 13
    {
      kind: "error",
      code: py(`
d = {"a": 1, "b": 2}
print(d[0])
`),
      options: ["KeyError", "IndexError", "TypeError", "ValueError"],
      explanation: "Dictionary tidak punya nomor urut. 0 dianggap kunci, dan kunci 0 tidak ada.",
    },
    // 14
    {
      kind: "errorLine",
      code: py(`
stok = {"apel": 5, "jeruk": 3}
stok["apel"] -= 1
stok["mangga"] += 2
print(stok)
`),
      options: [1, 2, 3, 4],
      explanation: "`+=` butuh nilai yang sudah ada, padahal kunci mangga belum ada.",
    },
    // 15
    {
      kind: "vars",
      code: py(`
d = {"a": 3, "b": 1}
d["c"] = d["a"] + d["b"]
d["a"] = 10
n = len(d)
`),
      vars: ["d", "n"],
      explanation: "c = 3 + 1 = 4 (dihitung sebelum a diganti), lalu a menjadi 10. Ada 3 pasangan.",
    },
    // 16
    {
      kind: "choice",
      prompt: "Variabel `hitung` adalah dictionary. Mana cara menambah 1 ke `hitung[x]`, yang juga bekerja kalau kunci `x` belum ada?",
      options: ["`hitung[x] = hitung.get(x, 0) + 1`", "`hitung[x] += 1`", "`hitung[x] = hitung[x] + 1`", "`hitung.get(x) += 1`"],
      answer: 0,
      explanation: "`get(x, 0)` memberi 0 untuk kunci baru, jadi tidak ada KeyError.",
    },
    // 17
    {
      kind: "multi",
      prompt: "Variabel `d` berisi `{\"a\": 1, \"b\": 2}`. Pilih semua yang menampilkan `2`.",
      options: ['`print(d["b"])`', '`print(d.get("b"))`', "`print(len(d))`", '`print(d.get("c", 1))`'],
      answer: [0, 1, 2],
      explanation: "`d.get(\"c\", 1)` memberi nilai cadangan 1.",
    },
    // 18
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan setiap nama dan nilainya, misalnya `Ani 80`. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = {"Ani": 80, "Budi": 75}
for nama, n in nilai:
    print(nama, n)
`),
      wrongLine: 2,
      fixed: "for nama, n in nilai.items():",
      explanation: "Untuk mendapat kunci dan nilai sekaligus, lewati `.items()`.",
    },
    // 19
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `tidak ada` karena Citra tidak ada di daftar. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = {"Ani": 80, "Budi": 75}
if nilai["Citra"]:
    print(nilai["Citra"])
else:
    print("tidak ada")
`),
      wrongLine: 2,
      fixed: 'if "Citra" in nilai:',
      explanation: "Mengambil kunci yang tidak ada langsung KeyError. Periksa dulu dengan `in`.",
    },
    // 20
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Ani 80` lalu `Budi 75`.",
      code: 'nilai = {"Ani": 80, "Budi": 75}\nfor k, v in nilai.[___]():\n    print(k, v)',
      answers: [["items"]],
      explanation: "`items()` memberi kunci dan nilai sekaligus.",
    },
    // 21
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `{'merah': 2, 'biru': 1}`.",
      code: 'warna = ["merah", "biru", "merah"]\nhitung = [___]\nfor w in warna:\n    hitung[w] = hitung.get(w, [___]) + 1\nprint(hitung)',
      answers: [["{}", "dict()"], ["0"]],
      explanation: "Mulai dari dictionary kosong, dan hitungan kunci baru dimulai dari 0.",
    },
    // 22
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `{'Ani': [80, 90]}`.",
      lines: ["ulangan = {}", 'ulangan["Ani"] = []', 'ulangan["Ani"].append(80)', 'ulangan["Ani"].append(90)', "print(ulangan)"],
      distractors: ['print(ulangan["Ani"])'],
      explanation: "Buat list kosong untuk Ani dulu, lalu tambahkan nilainya satu per satu.",
    },
    // 23
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris kata-kata dipisah spasi, lalu menampilkan berapa kali kata `ya` muncul, memakai dictionary untuk menghitung semua kata. Kalau pengguna mengetik `ya tidak ya ya`, output-nya `3`. Kalau `ya` tidak muncul, tampilkan `0`. Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
hitung = {}
for k in input().split():
    hitung[k] = hitung.get(k, 0) + 1
print(hitung.get("ya", 0))
`),
      tests: [{ input: "ya tidak ya ya\n" }, { input: "tidak tidak\n" }, { input: "ya\n" }, { input: "ya ya tidak ya ya\n", hidden: true }],
      explanation: "Pola menghitung dengan `get(k, 0) + 1`, lalu ambil hitungan ya dengan aman.",
    },
    // 24
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary `harga`. Lanjutkan supaya program membaca nama barang, lalu menampilkan harganya, atau `tidak dijual` kalau barangnya tidak ada. Pakai `input()` tanpa teks pertanyaan.",
      starter: py(`
harga = {"roti": 8000, "susu": 6000, "telur": 2500}
`) + "\n",
      solution: py(`
harga = {"roti": 8000, "susu": 6000, "telur": 2500}
barang = input()
if barang in harga:
    print(harga[barang])
else:
    print("tidak dijual")
`),
      tests: [{ input: "roti\n" }, { input: "kopi\n" }, { input: "telur\n" }, { input: "Roti\n", hidden: true }],
      explanation: "Periksa dengan `in` sebelum mengambil nilainya.",
    },
    // 25
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan total belanja: harga dikali jumlah untuk setiap barang. Output-nya harus `Total: 29500`. Perbaiki programnya.",
      starter: py(`
harga = {"roti": 8000, "susu": 6000, "telur": 2500}
jumlah = {"roti": 2, "susu": 1, "telur": 3}
total = 0
for barang in harga:
    total += harga[barang]
print("Total:", total)
`) + "\n",
      solution: py(`
harga = {"roti": 8000, "susu": 6000, "telur": 2500}
jumlah = {"roti": 2, "susu": 1, "telur": 3}
total = 0
for barang in harga:
    total += harga[barang] * jumlah[barang]
print("Total:", total)
`),
      explanation: "Setiap harga dikali jumlahnya: 16000 + 6000 + 7500 = 29500.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 9
  challenge: [
    // 1
    {
      kind: "output",
      code: py(`
d = {}
for x in [3, 1, 3, 2, 3]:
    d[x] = d.get(x, 0) + 1
print(d)
`),
      options: ["{3: 3, 1: 1, 2: 1}", "{1: 1, 2: 1, 3: 3}", "{3: 1, 1: 1, 2: 1}", "[3, 1, 2]"],
      explanation: "Kunci disimpan sesuai urutan pertama kali muncul: 3, 1, lalu 2.",
    },
    // 2
    {
      kind: "output",
      code: py(`
d = {"a": 1}
d["b"] = d.get("b", 10) + d["a"]
d["a"] = d.get("a", 10) + 1
print(d)
`),
      options: ["{'a': 2, 'b': 11}", "{'a': 11, 'b': 11}", "{'a': 2, 'b': 2}", ERROR],
      explanation: "b belum ada, jadi b = 10 + 1. a sudah ada, jadi a = 1 + 1.",
    },
    // 3
    {
      kind: "output",
      code: py(`
nilai = {"Ani": 80, "Budi": 95, "Citra": 88}
best = ""
for k, v in nilai.items():
    if best == "" or v > nilai[best]:
        best = k
print(best)
`),
      options: ["Budi", "95", "Citra", "Ani"],
      explanation: "Juara sementara diganti setiap kali ada nilai lebih tinggi.",
    },
    // 4
    {
      kind: "output",
      code: py(`
d = {"x": [1, 2], "y": [3]}
d["y"].append(4)
for v in d["y"]:
    d["x"].append(v)
print(d["x"])
`),
      options: ["[1, 2, 3, 4]", "[1, 2, [3, 4]]", "[1, 2, 3]", ERROR],
      explanation: "List y menjadi [3, 4], lalu setiap isinya ditambahkan ke list x.",
    },
    // 5
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2, "c": 3}
for k in sorted(d.keys()):
    if d[k] % 2 == 1:
        print(k, end="")
`),
      options: ["ac", "b", "abc", "13"],
      explanation: "Kunci dengan nilai ganjil: a (1) dan c (3).",
    },
    // 6
    {
      kind: "output",
      code: py(`
kamus = {"cat": "kucing", "dog": "anjing"}
kalimat = "my cat and dog"
hasil = []
for w in kalimat.split():
    hasil.append(kamus.get(w, w))
print(" ".join(hasil))
`),
      options: ["my kucing and anjing", "kucing anjing", "my cat and dog", ERROR],
      explanation: "`get(w, w)` memakai kata aslinya sebagai cadangan kalau tidak ada di kamus.",
    },
    // 7
    {
      kind: "output",
      code: py(`
d = {"a": 1, "b": 2}
d2 = {}
for k, v in d.items():
    d2[v] = k
print(d2)
`),
      options: ["{1: 'a', 2: 'b'}", "{'a': 1, 'b': 2}", "{'1': 'a', '2': 'b'}", ERROR],
      explanation: "Kunci dan nilai dibalik: nilai lama menjadi kunci baru.",
    },
    // 8
    {
      kind: "output",
      code: py(`
stok = {"a": 5, "b": 0, "c": 2}
habis = []
for k in stok:
    if stok[k] == 0:
        habis.append(k)
for k in habis:
    del stok[k]
print(stok)
`),
      options: ["{'a': 5, 'c': 2}", "{'b': 0}", "{'a': 5, 'b': 0, 'c': 2}", ERROR],
      explanation: "Kunci yang habis dikumpulkan dulu, lalu dihapus di loop terpisah.",
    },
    // 9
    {
      kind: "typed",
      code: py(`
d = {}
for w in "aku dan kamu dan dia".split():
    d[w] = d.get(w, 0) + 1
print(len(d), d["dan"])
`),
      explanation: "Kata berbeda: aku, dan, kamu, dia (4), dan dan muncul 2 kali.",
    },
    // 10
    {
      kind: "typed",
      code: py(`
nilai = {"Ani": [80, 90], "Budi": [70]}
print(sum(nilai["Ani"]) // len(nilai["Ani"]) + len(nilai))
`),
      explanation: "Rata-rata Ani (170 // 2 = 85) ditambah banyaknya kunci (2): 87.",
    },
    // 11
    {
      kind: "typed",
      code: py(`
d = {"a": 3, "b": 7, "c": 5}
k = sorted(d.keys())[-1]
print(k, d[k])
`),
      explanation: "Kunci terakhir setelah diurutkan adalah c, nilainya 5.",
    },
    // 12
    {
      kind: "error",
      code: py(`
d = {"a": 1}
d.pop("b")
`),
      options: ["KeyError", "IndexError", "ValueError", "TypeError"],
      explanation: "Kunci b tidak ada, jadi tidak bisa di-pop.",
    },
    // 13
    {
      kind: "error",
      code: py(`
d = {"a": 1}
print(d["a"][0])
`),
      options: ["TypeError", "KeyError", "IndexError", "ValueError"],
      explanation: "d[\"a\"] adalah angka 1, dan angka tidak punya indeks.",
    },
    // 14
    {
      kind: "errorLine",
      code: py(`
hitung = {}
for h in "aba":
    hitung[h] += 1
print(hitung)
`),
      options: [1, 2, 3, 4],
      explanation: "Pada huruf pertama, kunci a belum ada, jadi `+=` gagal.",
    },
    // 15
    {
      kind: "vars",
      code: py(`
d = {"a": 1, "b": 2, "c": 3}
total = 0
for k, v in d.items():
    if k != "b":
        total += v * 10
n = d.pop("c")
`),
      vars: ["total", "n", "d"],
      explanation: "total = 10 + 30 = 40. pop mengembalikan 3 dan menghapus c.",
    },
    // 16
    {
      kind: "choice",
      prompt: "Dictionary `nilai` berisi nama siswa dan nilainya. Mana cara mendapat nama siswa dengan nilai terbesar?",
      options: [
        "Lewati `nilai.items()`, simpan nama dengan nilai terbesar sejauh ini",
        "`max(nilai.values())`",
        "`max(nilai.keys())`",
        "`nilai[max(nilai)]`",
      ],
      answer: 0,
      explanation: "`max(values())` memberi nilainya, bukan nama. `max(keys())` memberi nama yang paling akhir menurut abjad.",
    },
    // 17
    {
      kind: "multi",
      prompt: "Variabel `d` berisi `{\"x\": 0}`. Pilih semua baris yang membuat `d[\"x\"]` menjadi `1`.",
      options: ['`d["x"] += 1`', '`d["x"] = d.get("x", 5) + 1`', '`d["x"] = len(d)`', '`d.get("x") + 1`'],
      answer: [0, 1, 2],
      explanation: "Baris terakhir menghitung 1 tapi tidak menyimpannya.",
    },
    // 18
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menghitung kemunculan setiap huruf dan menampilkan `{'a': 2, 'b': 1}`. Satu baris salah. Baris yang mana?",
      code: py(`
hitung = {}
for h in "aba":
    hitung[h] = hitung.get(h, 1) + 1
print(hitung)
`),
      wrongLine: 3,
      fixed: "    hitung[h] = hitung.get(h, 0) + 1",
      explanation: "Hitungan kunci baru dimulai dari 0, bukan 1.",
    },
    // 19
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nama yang nilainya di atas 80: `Budi`. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = {"Ani": 75, "Budi": 90}
for k in nilai:
    if k > 80:
        print(k)
`),
      wrongLine: 3,
      fixed: "    if nilai[k] > 80:",
      explanation: "k adalah kuncinya (nama). Nilainya `nilai[k]`.",
    },
    // 20
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `Budi`.",
      code: 'umur = {"Ani": 12, "Budi": 14}\ntua = ""\nfor k, v in umur.[___]():\n    if tua == "" or v > umur[[___]]:\n        tua = k\nprint(tua)',
      answers: [["items"], ["tua"]],
      explanation: "Bandingkan dengan umur orang tertua sejauh ini, yaitu `umur[tua]`.",
    },
    // 21
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `{'A': ['Ani', 'Ari'], 'B': ['Budi']}` (nama dikelompokkan menurut huruf pertama).",
      lines: ["grup = {}", 'for n in ["Ani", "Budi", "Ari"]:', "    if n[0] not in grup:", "        grup[n[0]] = []", "    grup[n[0]].append(n)", "print(grup)"],
      distractors: ["    print(grup)"],
      explanation: "Buat list kosong untuk huruf baru, lalu tambahkan nama ke list hurufnya.",
    },
    // 22
    {
      kind: "write",
      prompt: "Tulis program yang membaca satu baris kata dipisah spasi, lalu menampilkan kata yang paling sering muncul dan berapa kali. Kalau ada yang sama banyak, pilih yang muncul lebih dulu di kalimat. Kalau pengguna mengetik `a b a c b a`, output-nya:\n\n```text\na 3\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
hitung = {}
for w in input().split():
    hitung[w] = hitung.get(w, 0) + 1
best = ""
for k, v in hitung.items():
    if best == "" or v > hitung[best]:
        best = k
print(best, hitung[best])
`),
      tests: [{ input: "a b a c b a\n" }, { input: "x y\n" }, { input: "saya suka suka kamu\n" }, { input: "p q q p r r r\n", hidden: true }],
      explanation: "Hitung dulu, lalu cari kunci dengan hitungan terbesar. `>` (bukan `>=`) menjaga yang muncul lebih dulu.",
    },
    // 23
    {
      kind: "write",
      prompt: "Tulis program yang membaca beberapa baris berisi `nama nilai` sampai pengguna mengetik `selesai`, lalu menampilkan setiap nama dengan rata-rata nilainya (dua angka desimal), urut abjad. Satu nama bisa muncul beberapa kali. Contoh masukan:\n\n```text\nBudi 70\nAni 80\nBudi 85\nselesai\n```\n\nOutput-nya:\n\n```text\nAni 80.00\nBudi 77.50\n```\n\nPakai `input()` tanpa teks pertanyaan.",
      solution: py(`
nilai = {}
while True:
    baris = input()
    if baris == "selesai":
        break
    bagian = baris.split()
    nama = bagian[0]
    n = bagian[1]
    if nama not in nilai:
        nilai[nama] = []
    nilai[nama].append(int(n))
for nama in sorted(nilai.keys()):
    rata = sum(nilai[nama]) / len(nilai[nama])
    print(f"{nama} {rata:.2f}")
`),
      tests: [{ input: "Budi 70\nAni 80\nBudi 85\nselesai\n" }, { input: "Zaki 100\nselesai\n" }, { input: "C 1\nB 2\nA 3\nA 4\nselesai\n", hidden: true }],
      explanation: "Nilai dictionary berupa list. Kumpulkan dulu, baru hitung rata-ratanya.",
    },
    // 24
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary `stok`. Lanjutkan supaya program membaca nama barang dan jumlah yang dibeli (satu per baris), lalu:\n\n- kalau barangnya tidak ada, tampilkan `tidak ada`;\n- kalau stoknya kurang, tampilkan `stok kurang`;\n- kalau cukup, kurangi stoknya dan tampilkan `sisa N` (N = stok setelah dibeli).\n\nPakai `input()` tanpa teks pertanyaan.",
      starter: py(`
stok = {"pensil": 10, "buku": 3}
`) + "\n",
      solution: py(`
stok = {"pensil": 10, "buku": 3}
barang = input()
n = int(input())
if barang not in stok:
    print("tidak ada")
elif stok[barang] < n:
    print("stok kurang")
else:
    stok[barang] -= n
    print("sisa", stok[barang])
`),
      tests: [{ input: "pensil\n4\n" }, { input: "buku\n5\n" }, { input: "penggaris\n1\n" }, { input: "buku\n3\n", hidden: true }],
      explanation: "Periksa kuncinya dulu, lalu stoknya.",
    },
    // 25
    {
      kind: "fix",
      prompt: "Program ini membaca satu baris kata dipisah spasi dan seharusnya menampilkan setiap kata berbeda dengan banyaknya, urut abjad, satu per baris dengan format `kata: n`. Perbaiki programnya.",
      starter: py(`
hitung = {}
for w in input().split():
    hitung[w] = 1
for w in hitung:
    print(f"{w}: {hitung[w]}")
`) + "\n",
      solution: py(`
hitung = {}
for w in input().split():
    hitung[w] = hitung.get(w, 0) + 1
for w in sorted(hitung.keys()):
    print(f"{w}: {hitung[w]}")
`),
      tests: [{ input: "b a b\n" }, { input: "z y x\n" }, { input: "kopi teh kopi susu teh kopi\n", hidden: true }],
      explanation: "Hitungan harus ditambah, bukan diganti 1. Dan kuncinya harus diurutkan dengan `sorted()`.",
    },
  ],
};
