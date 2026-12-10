/**
 * Basic Python, Bab 11: Proyek Akhir — Ujian Bab and Ujian Tantangan Bab
 * (format in python-tests.ts). Everything from Bab 1–10 plus Bab 11:
 * nested dictionaries, weighted averages, f-string widths ({x:<n},
 * {x:>n.2f}), from math import sqrt, ranking by selection sort on a copied
 * dict (dict(d)) and index() + 1.
 */
import { py } from "./python-stepwise";
import { ERROR } from "./python-quiz";
import type { PyTestSet } from "./python-tests";

export const TESTS_BAB11: PyTestSet = {
  chapterTitle: "Bab 11: Proyek Akhir",

  // ───────────────────────────────────────────────── Ujian Bab 11
  normal: [
    // 1
    {
      kind: "output",
      code: py(`
kelas = {"Ani": {"mtk": 80, "ipa": 90}}
print(kelas["Ani"]["ipa"])
`),
      options: ["90", "80", "{'mtk': 80, 'ipa': 90}", ERROR],
      explanation: "Ambil dictionary Ani dulu, lalu nilai ipa di dalamnya.",
    },
    // 2
    {
      kind: "output",
      code: py(`
d = {"Budi": {"tugas": 70}}
d["Budi"]["uts"] = 85
print(len(d), len(d["Budi"]))
`),
      options: ["1 2", "2 2", "1 1", "2 1"],
      explanation: "Kunci luar hanya Budi. Di dalamnya sekarang ada tugas dan uts.",
    },
    // 3
    {
      kind: "output",
      code: py(`
print(f"[{'abc':<6}]")
`),
      options: ["[abc   ]", "[   abc]", "[abc]", "[ abc  ]"],
      explanation: "`:<6` membuat lebar 6 dan rata kiri, jadi sisanya diisi spasi di kanan.",
    },
    // 4
    {
      kind: "output",
      code: py(`
print(f"[{3.14159:>7.2f}]")
`),
      options: ["[   3.14]", "[3.14   ]", "[3.14]", "[  3.142]"],
      explanation: "Dua angka desimal (3.14, empat karakter), rata kanan dalam lebar 7.",
    },
    // 5
    {
      kind: "output",
      code: py(`
from math import sqrt
print(sqrt(49))
`),
      options: ["7.0", "7", "49", ERROR],
      explanation: "`sqrt` mengembalikan bilangan desimal.",
    },
    // 6
    {
      kind: "output",
      code: py(`
n = {"tugas": 80, "uts": 70, "uas": 90}
akhir = 0.3 * n["tugas"] + 0.3 * n["uts"] + 0.4 * n["uas"]
print(round(akhir, 1))
`),
      options: ["81.0", "80.0", "240", "81"],
      explanation: "24 + 21 + 36 = 81.0.",
    },
    // 7
    {
      kind: "output",
      code: py(`
skor = {"A": 70, "B": 95, "C": 80}
urut = sorted(skor.values())
urut.reverse()
print(urut.index(80) + 1)
`),
      options: ["2", "1", "3", "80"],
      explanation: "Diurutkan dari besar: [95, 80, 70]. 80 di indeks 1, jadi peringkat 2.",
    },
    // 8
    {
      kind: "output",
      code: py(`
a = {"x": 1}
b = dict(a)
b["x"] = 5
print(a["x"], b["x"])
`),
      options: ["1 5", "5 5", "1 1", ERROR],
      explanation: "`dict(a)` membuat salinan baru, jadi mengubah b tidak mengubah a.",
    },
    // 9
    {
      kind: "typed",
      code: py(`
kelas = {"Ani": {"mtk": 80}, "Budi": {"mtk": 60}}
total = 0
for nama in kelas:
    total += kelas[nama]["mtk"]
print(total // len(kelas))
`),
      explanation: "(80 + 60) // 2 = 70.",
    },
    // 10
    {
      kind: "typed",
      code: py(`
print(f"{'No':<4}|{'Nama':<6}|")
`),
      explanation: "No diberi lebar 4, Nama lebar 6, keduanya rata kiri: No  |Nama  |.",
    },
    // 11
    {
      kind: "typed",
      code: py(`
from math import sqrt
print(int(sqrt(3 * 3 + 4 * 4)))
`),
      explanation: "√25 = 5.0, lalu int menjadi 5.",
    },
    // 12
    {
      kind: "error",
      code: py(`
kelas = {"Ani": {"mtk": 80}}
print(kelas["Ani"]["ipa"])
`),
      options: ["KeyError", "IndexError", "TypeError", "NameError"],
      explanation: "Di dalam dictionary Ani tidak ada kunci ipa.",
    },
    // 13
    {
      kind: "error",
      code: py(`
print(sqrt(16))
`),
      options: ["NameError", "ImportError", "TypeError", "ValueError"],
      explanation: "`sqrt` harus di-import dulu: `from math import sqrt`.",
    },
    // 14
    {
      kind: "errorLine",
      code: py(`
kelas = {"Ani": {"mtk": 80}}
kelas["Budi"] = {}
kelas["Budi"]["mtk"] = 75
kelas["Citra"]["mtk"] = 90
print(kelas)
`),
      options: [1, 2, 3, 4],
      explanation: "Citra belum punya dictionary sendiri. Buat dulu `kelas[\"Citra\"] = {}`.",
    },
    // 15
    {
      kind: "vars",
      code: py(`
kelas = {"Ani": {"tugas": 90, "uas": 70}}
n = kelas["Ani"]
rata = (n["tugas"] + n["uas"]) // 2
mapel = len(n)
`),
      vars: ["rata", "mapel"],
      explanation: "(90 + 70) // 2 = 80, dan dictionary Ani berisi 2 nilai.",
    },
    // 16
    {
      kind: "choice",
      prompt: "Program rapor dipecah menjadi dua file: `nilai.py` berisi fungsi `rata(daftar)`, dan `main.py` ingin memakainya. Baris apa yang ditulis di `main.py`?",
      options: ["`from nilai import rata`", "`import rata from nilai`", "`from nilai.py import rata`", "`include nilai`"],
      answer: 0,
      explanation: "Nama file ditulis tanpa `.py`.",
    },
    // 17
    {
      kind: "multi",
      prompt: "Variabel `x` berisi `7.5`. Pilih semua baris yang menampilkan `[  7.50]`.",
      options: ['`print(f"[{x:>6.2f}]")`', '`print(f"[{x:6.2f}]")`', '`print(f"[{x:<6.2f}]")`', '`print(f"[{x:.2f}]")`'],
      answer: [0, 1],
      explanation: "Angka otomatis rata kanan, jadi `:6.2f` sama dengan `:>6.2f`. `<` membuatnya rata kiri.",
    },
    // 18
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nilai mtk Budi, yaitu `75`. Satu baris salah. Baris yang mana?",
      code: py(`
kelas = {"Ani": {"mtk": 80}, "Budi": {"mtk": 75}}
nilai = kelas["mtk"]["Budi"]
print(nilai)
`),
      wrongLine: 2,
      fixed: 'nilai = kelas["Budi"]["mtk"]',
      explanation: "Kunci luar adalah nama, kunci dalam adalah mapel.",
    },
    // 19
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan nilai akhir dengan bobot tugas 30%, uts 30%, uas 40%. Untuk tugas 80, uts 70, uas 90 hasilnya `81.0`. Satu baris salah. Baris yang mana?",
      code: py(`
t = 80
u = 70
a = 90
akhir = 0.3 * t + 0.3 * u + 0.3 * a
print(round(akhir, 1))
`),
      wrongLine: 4,
      fixed: "akhir = 0.3 * t + 0.3 * u + 0.4 * a",
      explanation: "Bobot uas 40%, jadi 0.4.",
    },
    // 20
    {
      kind: "blanks",
      prompt: "Lengkapi supaya setiap baris tabel rapi: nama rata kiri lebar 8, nilai rata kanan lebar 6 dengan satu angka desimal. Contoh baris: `Ani       85.0`.",
      code: 'nama = "Ani"\nn = 85\nprint(f"{nama:[___]}{n:[___]}")',
      answers: [["<8"], [">6.1f", "6.1f"]],
      explanation: "`<8` untuk teks rata kiri, `>6.1f` untuk angka rata kanan dengan satu desimal.",
    },
    // 21
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `5.0`.",
      code: "[___] math import [___]\nprint(sqrt(25))",
      answers: [["from"], ["sqrt"]],
      explanation: "`from math import sqrt`.",
    },
    // 22
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `Budi` (siswa dengan nilai tertinggi).",
      lines: ['nilai = {"Ani": 80, "Budi": 92, "Citra": 85}', "top = sorted(nilai.keys())[0]", "for k in nilai:", "    if nilai[k] > nilai[top]:", "        top = k", "print(top)"],
      distractors: ["    print(k)"],
      explanation: "Juara sementara dimulai dari salah satu nama, lalu diganti setiap kali ada nilai yang lebih tinggi. Nilainya dibandingkan lewat `nilai[top]`.",
    },
    // 23
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary bersarang `kelas`. Buat fungsi `rata_siswa(nama)` yang mengembalikan rata-rata semua nilai siswa itu. Contoh: `rata_siswa(\"Ani\")` mengembalikan `85.0`. Cukup tulis fungsinya.",
      starter: py(`
kelas = {
    "Ani": {"mtk": 80, "ipa": 90},
    "Budi": {"mtk": 70, "ipa": 65, "ips": 90},
}

def rata_siswa(nama):
    pass
`) + "\n",
      solution: py(`
kelas = {
    "Ani": {"mtk": 80, "ipa": 90},
    "Budi": {"mtk": 70, "ipa": 65, "ips": 90},
}

def rata_siswa(nama):
    n = kelas[nama]
    return sum(n.values()) / len(n)
`),
      tests: [{ call: 'print(rata_siswa("Ani"))' }, { call: 'print(rata_siswa("Budi"))' }, { call: 'kelas["Citra"] = {"mtk": 100}\nprint(rata_siswa("Citra"))', hidden: true }],
      explanation: "Ambil dictionary nilai siswa itu, lalu jumlah nilainya dibagi banyaknya.",
    },
    // 24
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary `nilai`. Lanjutkan supaya program menampilkan tabel: nama rata kiri lebar 6, nilai rata kanan lebar 4, satu baris per siswa sesuai urutan dictionary:\n\n```text\nAni     80\nBudi    95\nCitra   70\n```",
      starter: py(`
nilai = {"Ani": 80, "Budi": 95, "Citra": 70}
`) + "\n",
      solution: py(`
nilai = {"Ani": 80, "Budi": 95, "Citra": 70}
for k, v in nilai.items():
    print(f"{k:<6}{v:>4}")
`),
      explanation: "`{k:<6}` untuk nama, `{v:>4}` untuk nilai.",
    },
    // 25
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan peringkat setiap siswa (1 = nilai tertinggi), dalam urutan dictionary:\n\n```text\nAni 2\nBudi 1\nCitra 3\n```\n\nPerbaiki programnya.",
      starter: py(`
nilai = {"Ani": 85, "Budi": 92, "Citra": 70}
urut = sorted(nilai.values())
for k in nilai:
    print(k, urut.index(nilai[k]) + 1)
`) + "\n",
      solution: py(`
nilai = {"Ani": 85, "Budi": 92, "Citra": 70}
urut = sorted(nilai.values())
urut.reverse()
for k in nilai:
    print(k, urut.index(nilai[k]) + 1)
`),
      explanation: "`sorted` mengurutkan dari kecil, jadi peringkat 1 akan jatuh ke nilai terendah. Balik urutannya dulu.",
    },
  ],

  // ───────────────────────────────────────────────── Ujian Tantangan Bab 11
  challenge: [
    // 1
    {
      kind: "output",
      code: py(`
kelas = {"Ani": {"mtk": 80, "ipa": 90}, "Budi": {"mtk": 95}}
for nama, n in kelas.items():
    print(nama, max(n.values()))
`),
      options: ["Ani 90\nBudi 95", "Ani 80\nBudi 95", "Budi 95", "Ani ipa\nBudi mtk"],
      explanation: "Untuk setiap siswa, ambil nilai terbesar di dictionary-nya.",
    },
    // 2
    {
      kind: "output",
      code: py(`
d = {"Ani": {"mtk": 80}}
salin = dict(d)
salin["Ani"]["mtk"] = 0
print(d["Ani"]["mtk"])
`),
      options: ["0", "80", ERROR, "None"],
      explanation: "`dict(d)` hanya menyalin lapisan luar. Dictionary Ani di dalamnya tetap dipakai bersama, jadi perubahannya ikut terlihat di d.",
    },
    // 3
    {
      kind: "output",
      code: py(`
print(f"{'Nama':<5}|{12:>4}|{2.5:<6.1f}|")
`),
      options: ["Nama |  12|2.5   |", "Nama|12|2.5|", " Nama|12  |   2.5|", "Nama |12  |2.5   |"],
      explanation: "Nama lebar 5 rata kiri, 12 lebar 4 rata kanan, 2.5 lebar 6 rata kiri.",
    },
    // 4
    {
      kind: "output",
      code: py(`
sisa = {"A": 70, "B": 90, "C": 80}
urutan = []
while len(sisa) > 0:
    top = ""
    for k in sisa:
        if top == "" or sisa[k] > sisa[top]:
            top = k
    urutan.append(top)
    del sisa[top]
print(urutan)
`),
      options: ["['B', 'C', 'A']", "['A', 'C', 'B']", "['B', 'A', 'C']", "[90, 80, 70]"],
      explanation: "Setiap putaran mengambil yang terbesar dari sisanya, lalu menghapusnya.",
    },
    // 5
    {
      kind: "output",
      code: py(`
from math import sqrt
a = [3, 4]
print(round(sqrt(a[0] ** 2 + a[1] ** 2) / 2, 2))
`),
      options: ["2.5", "2.50", "5.0", "3.5"],
      explanation: "√(9 + 16) = 5.0, dibagi 2 = 2.5. `round` tidak menambah angka nol.",
    },
    // 6
    {
      kind: "output",
      code: py(`
nilai = {"A": 80, "B": 80, "C": 90}
urut = sorted(nilai.values())
urut.reverse()
for k in nilai:
    print(k, urut.index(nilai[k]) + 1, end=" ")
`),
      options: ["A 2 B 2 C 1 ", "A 2 B 3 C 1 ", "A 1 B 2 C 3 ", "A 3 B 2 C 1 "],
      explanation: "Urutan [90, 80, 80]. `index(80)` selalu memberi yang pertama (1), jadi A dan B sama-sama peringkat 2.",
    },
    // 7
    {
      kind: "output",
      code: py(`
data = "Ani:80,Budi:75"
d = {}
for bagian in data.split(","):
    p = bagian.split(":")
    d[p[0]] = int(p[1])
print(d["Budi"] - d["Ani"])
`),
      options: ["-5", "5", "Budi-Ani", ERROR],
      explanation: "Teks dipecah menjadi dictionary {Ani: 80, Budi: 75}, lalu 75 − 80.",
    },
    // 8
    {
      kind: "output",
      code: py(`
kelas = {}
for baris in ["Ani mtk 80", "Ani ipa 70", "Budi mtk 60"]:
    p = baris.split()
    if p[0] not in kelas:
        kelas[p[0]] = {}
    kelas[p[0]][p[1]] = int(p[2])
print(kelas["Ani"])
`),
      options: ["{'mtk': 80, 'ipa': 70}", "{'ipa': 70}", "{'mtk': 80}", ERROR],
      explanation: "Dictionary Ani dibuat sekali, lalu diisi kedua mapelnya.",
    },
    // 9
    {
      kind: "typed",
      code: py(`
k = {"Ani": {"a": 1, "b": 2}, "Budi": {"a": 3}}
total = 0
for v in k.values():
    total += len(v)
print(total)
`),
      explanation: "Setiap nilai di k adalah dictionary. Banyaknya isi: 2 + 1 = 3.",
    },
    // 10
    {
      kind: "typed",
      code: py(`
print(f"{7:>3}{12:>3}|")
`),
      explanation: "Setiap angka rata kanan dalam lebar 3: dua spasi lalu 7, satu spasi lalu 12, lalu garis.",
    },
    // 11
    {
      kind: "typed",
      code: py(`
nilai = {"Ani": [80, 90], "Budi": [70, 70, 100]}
best = ""
for k in nilai:
    r = sum(nilai[k]) / len(nilai[k])
    if best == "" or r > sum(nilai[best]) / len(nilai[best]):
        best = k
print(best)
`),
      explanation: "Rata-rata Ani 85, Budi 80. Ani lebih tinggi.",
    },
    // 12
    {
      kind: "error",
      code: py(`
from math import sqrt
print(sqrt(-4))
`),
      options: ["ValueError", "TypeError", "ZeroDivisionError", "NameError"],
      explanation: "Akar dari bilangan negatif tidak bisa dihitung: `ValueError`.",
    },
    // 13
    {
      kind: "error",
      code: py(`
nilai = {"Ani": 80}
print(f"{nilai['Ani']:<5.1f}{nilai['Budi']}")
`),
      options: ["KeyError", "ValueError", "IndexError", "SyntaxError"],
      explanation: "Budi tidak ada di dictionary.",
    },
    // 14
    {
      kind: "errorLine",
      code: py(`
nilai = {"Ani": 80, "Budi": 90}
for k in nilai:
    if nilai[k] < 85:
        del nilai[k]
print(nilai)
`),
      options: [1, 2, 3, 4],
      explanation: "Menghapus isi dictionary sambil melewatinya dengan for membuat Python berhenti dengan error di baris for. Kumpulkan kuncinya dulu, lalu hapus di loop terpisah.",
    },
    // 15
    {
      kind: "vars",
      code: py(`
sisa = {"A": 3, "B": 9, "C": 5}
top = ""
for k in sisa:
    if top == "" or sisa[k] > sisa[top]:
        top = k
nilai_top = sisa.pop(top)
n = len(sisa)
`),
      vars: ["top", "nilai_top", "n"],
      explanation: "B terbesar (9). Setelah dihapus, tersisa 2 pasangan.",
    },
    // 16
    {
      kind: "choice",
      prompt: "Program peringkat mengambil juara dari dictionary `rata` lalu menghapusnya dengan `del`, berulang sampai habis. Kenapa harus memakai salinan `sisa = dict(rata)`?",
      options: [
        "Supaya dictionary `rata` aslinya tidak ikut kosong dan masih bisa dipakai untuk menampilkan nilai",
        "Karena `del` tidak bisa dipakai pada dictionary asli",
        "Supaya programnya lebih cepat",
        "Karena `dict()` mengurutkan isinya",
      ],
      answer: 0,
      explanation: "`del` mengubah dictionary langsung. Dengan salinan, `rata` tetap utuh.",
    },
    // 17
    {
      kind: "multi",
      prompt: "Dictionary `kelas` berisi `{\"Ani\": {\"mtk\": 80}}`. Pilih semua baris yang menampilkan `80`.",
      options: ['`print(kelas["Ani"]["mtk"])`', '`n = kelas["Ani"]` lalu `print(n["mtk"])`', '`print(kelas.get("Ani", {}).get("mtk", 0))`', '`print(kelas["mtk"])`'],
      answer: [0, 1, 2],
      explanation: "`kelas[\"mtk\"]` KeyError, karena mtk bukan kunci luar.",
    },
    // 18
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan siswa dari nilai tertinggi ke terendah: `B C A`. Satu baris salah. Baris yang mana?",
      code: py(`
rata = {"A": 70, "B": 90, "C": 80}
sisa = dict(rata)
while len(sisa) > 0:
    top = ""
    for k in sisa:
        if top == "" or sisa[k] > sisa[top]:
            top = k
    print(top, end=" ")
    del rata[top]
`),
      wrongLine: 9,
      fixed: "    del sisa[top]",
      explanation: "Yang harus dikurangi adalah salinannya, sisa. Kalau tidak, loop tidak pernah berhenti dengan benar.",
    },
    // 19
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan baris tabel `Ani      85.50` (nama lebar 6, nilai lebar 8 dengan dua desimal). Satu baris salah. Baris yang mana?",
      code: py(`
nama = "Ani"
n = 85.5
print(f"{nama:<6}{n:<8.2f}")
`),
      wrongLine: 3,
      fixed: 'print(f"{nama:<6}{n:>8.2f}")',
      explanation: "Nilai harus rata kanan supaya angka-angkanya sejajar.",
    },
    // 20
    {
      kind: "blanks",
      prompt: "Lengkapi supaya setiap siswa mendapat nilai akhir (30% tugas + 70% uas), lalu output-nya `{'Ani': 83.0, 'Budi': 76.0}`.",
      code: 'kelas = {"Ani": {"tugas": 90, "uas": 80}, "Budi": {"tugas": 60, "uas": 80}}\nakhir = {}\nfor nama, n in kelas.[___]():\n    akhir[nama] = round(0.3 * n["tugas"] + 0.7 * n[[___]], 1)\nprint(akhir)',
      answers: [["items"], ['"uas"', "'uas'"]],
      explanation: "Lewati pasangan nama dan dictionary nilainya, lalu ambil nilai uas dari dalamnya.",
    },
    // 21
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\n 80.0\n```",
      lines: ["kelas = {}", 'kelas["Ani"] = {}', 'kelas["Ani"]["mtk"] = 80', 'n = kelas["Ani"]["mtk"]', 'print(f"{n:>5.1f}")'],
      distractors: ['print(f"{n:<5.1f}")'],
      explanation: "Dictionary luar dulu, lalu dictionary Ani, lalu nilainya. 80 dengan satu desimal, rata kanan lebar 5.",
    },
    // 22
    {
      kind: "write",
      prompt: "Buat fungsi `peringkat(nilai)` yang menerima dictionary nama → nilai (semua nilai berbeda) dan mengembalikan list nama dari nilai tertinggi ke terendah. Jangan mengubah dictionary yang dikirim. Contoh: `peringkat({\"A\": 70, \"B\": 90, \"C\": 80})` mengembalikan `['B', 'C', 'A']`. Cukup tulis fungsinya.",
      starter: py(`
def peringkat(nilai):
    pass
`) + "\n",
      solution: py(`
def peringkat(nilai):
    sisa = dict(nilai)
    urutan = []
    while len(sisa) > 0:
        top = ""
        for k in sisa:
            if top == "" or sisa[k] > sisa[top]:
                top = k
        urutan.append(top)
        del sisa[top]
    return urutan
`),
      tests: [{ call: 'print(peringkat({"A": 70, "B": 90, "C": 80}))' }, { call: 'd = {"X": 1}\nprint(peringkat(d), d)' }, { call: 'd = {"P": 5, "Q": 9, "R": 2, "S": 7}\nprint(peringkat(d), len(d))', hidden: true }],
      explanation: "Selection sort pada salinan: ambil yang terbesar, catat, hapus, ulangi.",
    },
    // 23
    {
      kind: "write",
      prompt: "Kode awal sudah punya dictionary bersarang `kelas`. Lanjutkan supaya program menampilkan tabel nilai akhir (30% tugas, 30% uts, 40% uas): nama rata kiri lebar 6, nilai akhir rata kanan lebar 7 dengan dua desimal, sesuai urutan dictionary:\n\n```text\nAni     81.00\nBudi    67.50\n```",
      starter: py(`
kelas = {
    "Ani": {"tugas": 80, "uts": 70, "uas": 90},
    "Budi": {"tugas": 60, "uts": 75, "uas": 67.5},
}
`) + "\n",
      solution: py(`
kelas = {
    "Ani": {"tugas": 80, "uts": 70, "uas": 90},
    "Budi": {"tugas": 60, "uts": 75, "uas": 67.5},
}
for nama, n in kelas.items():
    akhir = 0.3 * n["tugas"] + 0.3 * n["uts"] + 0.4 * n["uas"]
    print(f"{nama:<6}{akhir:>7.2f}")
`),
      explanation: "Hitung nilai akhir tiap siswa, lalu atur lebarnya dengan `<6` dan `>7.2f`.",
    },
    // 24
    {
      kind: "write",
      prompt: "Program membaca beberapa baris `nama mapel nilai` sampai pengguna mengetik `selesai`, lalu menampilkan setiap nama (urut abjad) dengan nilai tertingginya. Contoh masukan:\n\n```text\nBudi mtk 70\nAni mtk 80\nBudi ipa 95\nselesai\n```\n\nOutput-nya:\n\n```text\nAni 80\nBudi 95\n```\n\nSimpan datanya di dictionary bersarang (nama → mapel → nilai). Pakai `input()` tanpa teks pertanyaan.",
      solution: py(`
kelas = {}
while True:
    baris = input()
    if baris == "selesai":
        break
    p = baris.split()
    if p[0] not in kelas:
        kelas[p[0]] = {}
    kelas[p[0]][p[1]] = int(p[2])
for nama in sorted(kelas.keys()):
    print(nama, max(kelas[nama].values()))
`),
      tests: [{ input: "Budi mtk 70\nAni mtk 80\nBudi ipa 95\nselesai\n" }, { input: "Zaki ips 60\nselesai\n" }, { input: "C a 1\nB a 2\nC b 9\nA z 5\nselesai\n", hidden: true }],
      explanation: "Buat dictionary dalam untuk nama baru, isi mapelnya, lalu ambil nilai terbesar per nama.",
    },
    // 25
    {
      kind: "fix",
      prompt: "Fungsi `juara(kelas)` menerima dictionary bersarang nama → (mapel → nilai) dan seharusnya mengembalikan nama siswa dengan rata-rata tertinggi. Contoh: untuk `{\"Ani\": {\"a\": 80, \"b\": 90}, \"Budi\": {\"a\": 100}}` hasilnya `Budi`. Perbaiki fungsinya.",
      starter: py(`
def juara(kelas):
    best = ""
    best_rata = 0
    for nama, n in kelas.items():
        rata = sum(n.values())
        if rata > best_rata:
            best = nama
    return best
`) + "\n",
      solution: py(`
def juara(kelas):
    best = ""
    best_rata = 0
    for nama, n in kelas.items():
        rata = sum(n.values()) / len(n)
        if rata > best_rata:
            best = nama
            best_rata = rata
    return best
`),
      tests: [{ call: 'print(juara({"Ani": {"a": 80, "b": 90}, "Budi": {"a": 100}}))' }, { call: 'print(juara({"X": {"a": 50}, "Y": {"a": 40}, "Z": {"a": 45}}))' }, { call: 'print(juara({"P": {"a": 60, "b": 60, "c": 60}, "Q": {"a": 70, "b": 50}, "R": {"a": 61}}))', hidden: true }],
      explanation: "Rata-rata = jumlah dibagi banyaknya mapel. Dan juara sementara harus ikut menyimpan rata-ratanya, kalau tidak, setiap siswa berikutnya hanya dibandingkan dengan 0.",
    },
  ],
};
