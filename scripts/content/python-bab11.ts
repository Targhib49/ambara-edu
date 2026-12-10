/**
 * Basic Python, Bab 11: Proyek Akhir (Dec 2026 revamp). Three step-by-step
 * lessons, each with its Pemanasan and Uji pemahaman, that teach what the
 * Rapor project needs beyond Bab 1–10: nested dictionaries, neat tables with
 * f-string widths plus programs split over files (import), and ranking by
 * hand (selection sort, no sorted()). The guided project itself,
 * content/projects/rapor-sekolah.ts, comes after them in the same chapter
 * (scripts/project.ts) and links its steps to these lessons. Built by
 * scripts/setup-python-chapter.ts 11.
 *
 * input() conventions as in python-bab4.ts: lesson examples may ask with
 * input("…: "), guided steps and quiz programs use bare input(), and try
 * scratchpads have no input at all.
 */
import { GUIDED_TAIL, INPUT_NOTE, md, py, type LessonSource } from "./python-stepwise";
import { ERROR, type PairedLesson, type PyChapter } from "./python-quiz";

const intro = GUIDED_TAIL + "\n\n" + INPUT_NOTE;

/** Lesson titles, also used by the Rapor project's step links. */
export const BAB11_LESSONS = {
  nested: "1. Dictionary Bersarang",
  tables: "2. Tabel Rapi dan Program dari Beberapa File",
  ranking: "3. Mengurutkan Sendiri: Peringkat Kelas",
} as const;

// ───────────────────────────────────────────────────────────── Lesson 1

const NILAI_TIGA = py(`
nilai = {
    "Dewi": {"Matematika": 88, "IPA": 92, "Bahasa": 81},
    "Budi": {"Matematika": 69, "IPA": 71, "Bahasa": 82},
    "Andi": {"Matematika": 60, "IPA": 67, "Bahasa": 72},
}
`);

const L1: LessonSource = {
  title: BAB11_LESSONS.nested,
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Di Proyek Akhir kamu akan membuat **Sistem Rapor Sekolah**. Setiap siswa punya beberapa nilai, satu untuk setiap mata pelajaran. Dictionary `{\"Dewi\": 88}` hanya bisa menyimpan satu angka per siswa. Solusinya: nilai untuk setiap siswa adalah **dictionary lagi**. Dictionary di dalam dictionary disebut **dictionary bersarang**.",
      "",
      "**Yang akan kamu pelajari:**",
      "- membuat dan membaca dictionary bersarang: `nilai[\"Dewi\"][\"IPA\"]`",
      "- menelusurinya dengan dua loop, satu di dalam yang lain",
      "- menambah data di tingkat dalam",
      "- tiga tingkat dan nilai berbobot"
    ),
    md(
      "## Dua kurung siku",
      "",
      "`nilai[\"Dewi\"]` memberikan dictionary mapel milik Dewi. Dari dictionary itu, `[\"IPA\"]` mengambil satu angka. Bacalah dari kiri ke kanan: siswanya dulu, lalu mapelnya."
    ),
    { kind: "example", code: py(`
nilai = {
    "Dewi": {"Matematika": 88, "IPA": 92},
    "Budi": {"Matematika": 69, "IPA": 71},
}
print(nilai["Dewi"])
print(nilai["Dewi"]["IPA"])
print(len(nilai), len(nilai["Budi"]))
`) },
    { kind: "crash", lead: "Kunci luarnya adalah nama siswa, jadi meminta mapel langsung di tingkat luar membuat `KeyError`:", code: py(`
nilai = {"Dewi": {"Matematika": 88, "IPA": 92}}
print(nilai["IPA"])
`) },
    md(
      "## Loop di dalam loop",
      "",
      "Loop luar menelusuri siswa. Untuk setiap siswa, loop dalam menelusuri mapelnya. Pakai nama variabel yang berbeda untuk kedua loop."
    ),
    { kind: "example", code: py(`
nilai = {
    "Dewi": {"Matematika": 88, "IPA": 92},
    "Budi": {"Matematika": 69, "IPA": 71},
}
for nama, mapel in nilai.items():
    print(nama)
    for m, n in mapel.items():
        print(" ", m, n)
`) },
    md(
      "## Menambah data",
      "",
      "Menambah mapel untuk siswa yang sudah ada: `nilai[\"Dewi\"][\"Bahasa\"] = 81`. Untuk siswa baru, buat dulu dictionary kosong untuknya, baru isi mapelnya."
    ),
    { kind: "example", code: py(`
nilai = {"Dewi": {"Matematika": 88}}
nilai["Dewi"]["Bahasa"] = 81
nilai["Sari"] = {}
nilai["Sari"]["IPA"] = 90
print(nilai)
`) },
    md(
      "## Tiga tingkat dan nilai berbobot",
      "",
      "Di sekolah, nilai satu mapel biasanya dihitung dari tugas, UTS, dan UAS dengan bobot 30%, 30%, dan 40%. Datanya jadi tiga tingkat: siswa → mapel → komponen. Bobot 30% ditulis `0.3`."
    ),
    { kind: "example", code: py(`
data = {
    "Dewi": {
        "Matematika": {"tugas": 90, "uts": 85, "uas": 88},
        "IPA": {"tugas": 95, "uts": 90, "uas": 92},
    },
}
k = data["Dewi"]["Matematika"]
akhir = k["tugas"] * 0.3 + k["uts"] * 0.3 + k["uas"] * 0.4
print(round(akhir, 2))
print(data["Dewi"]["IPA"]["uas"])
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nilai = {"Ani": {"IPA": 80, "IPS": 70}, "Budi": {"IPA": 90}}
total = 0
for nama, mapel in nilai.items():
    for m, n in mapel.items():
        total = total + n
print(total)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["240", "150", "90", "3"],
        explanation: "Loop dalam berjalan untuk setiap siswa: 80 + 70 dari Ani, lalu 90 dari Budi, jadi 240.",
      },
      notes: {
        3: "Loop luar: satu putaran untuk setiap siswa.",
        4: "Loop dalam: setiap mapel milik siswa ini.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rata-rata tiap siswa",
      intro,
      starterCode: NILAI_TIGA + "\n",
      steps: [
        {
          title: "Satu nilai",
          instructions: "Tampilkan nilai IPA milik Budi: **71**. Input langkah ini: Dewi (belum dipakai).",
          stdin: "Dewi\n",
          codeChecks: [{ pattern: "nilai\\[\\s*[\"']Budi[\"']\\s*\\]\\[\\s*[\"']IPA[\"']\\s*\\]", message: "Ambil dengan nilai[\"Budi\"][\"IPA\"]." }],
          hints: ["print(nilai[\"Budi\"][\"IPA\"])"],
          solution: NILAI_TIGA + "\n" + py(`
print(nilai["Budi"]["IPA"])
`),
        },
        {
          title: "Semua nilai satu siswa",
          instructions: "Ganti `print` tadi. Baca nama siswa dengan `input()`, lalu tampilkan setiap mapel dan nilainya di baris sendiri, seperti **Matematika 88**.",
          stdin: "Dewi\n",
          codeChecks: [{ pattern: "nilai\\[\\s*nama\\s*\\]\\.items\\(\\)", message: "Telusuri mapelnya dengan for m, n in nilai[nama].items():" }],
          hints: ["nama = input()", "for m, n in nilai[nama].items():\n    print(m, n)"],
          solution: NILAI_TIGA + "\n" + py(`
nama = input()
for m, n in nilai[nama].items():
    print(m, n)
`),
        },
        {
          title: "Rata-rata",
          instructions: "Setelah loop, tampilkan rata-rata nilai siswa itu, dibulatkan 2 angka: **Rata-rata: 87.0**.",
          stdin: "Dewi\n",
          codeChecks: [{ pattern: "round\\(", message: "Bulatkan dengan round(..., 2)." }],
          hints: ["nilai[nama].values() berisi angka-angkanya. sum() menjumlahkan, len() menghitung banyaknya.", "print(\"Rata-rata:\", round(sum(nilai[nama].values()) / len(nilai[nama]), 2))"],
          solution: NILAI_TIGA + "\n" + py(`
nama = input()
for m, n in nilai[nama].items():
    print(m, n)
print("Rata-rata:", round(sum(nilai[nama].values()) / len(nilai[nama]), 2))
`),
        },
        {
          title: "Rata-rata semua siswa",
          instructions: "Di paling bawah, buat dictionary `rata` berisi rata-rata **setiap** siswa (dibulatkan 2 angka), lalu tampilkan: **{'Dewi': 87.0, 'Budi': 74.0, 'Andi': 66.33}**.",
          stdin: "Dewi\n",
          codeChecks: [{ pattern: "rata\\[\\s*\\w+\\s*\\]\\s*=", message: "Isi dengan rata[siswa] = ... di dalam loop." }],
          hints: ["rata = {}\nfor siswa, mapel in nilai.items():", "    rata[siswa] = round(sum(mapel.values()) / len(mapel), 2)"],
          solution: NILAI_TIGA + "\n" + py(`
nama = input()
for m, n in nilai[nama].items():
    print(m, n)
print("Rata-rata:", round(sum(nilai[nama].values()) / len(nilai[nama]), 2))
rata = {}
for siswa, mapel in nilai.items():
    rata[siswa] = round(sum(mapel.values()) / len(mapel), 2)
print(rata)
`),
        },
        {
          title: "Siswa terbaik",
          instructions: "Dari dictionary `rata`, cari siswa dengan rata-rata tertinggi, **tanpa** `max()`. Tampilkan **Terbaik: Dewi**.",
          stdin: "Dewi\n",
          codeChecks: [{ pattern: "^(?![\\s\\S]*max\\()[\\s\\S]*$", message: "Cari sendiri dengan loop, tanpa max()." }],
          hints: ["terbaik = \"\"\nn_max = -1\nfor siswa, r in rata.items():", "    if r > n_max:\n        n_max = r\n        terbaik = siswa"],
          solution: NILAI_TIGA + "\n" + py(`
nama = input()
for m, n in nilai[nama].items():
    print(m, n)
print("Rata-rata:", round(sum(nilai[nama].values()) / len(nilai[nama]), 2))
rata = {}
for siswa, mapel in nilai.items():
    rata[siswa] = round(sum(mapel.values()) / len(mapel), 2)
print(rata)
terbaik = ""
n_max = -1
for siswa, r in rata.items():
    if r > n_max:
        n_max = r
        terbaik = siswa
print("Terbaik:", terbaik)
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa membuat dictionary dalam",
      code: py(`
data = {"Ani": [80, 90], "Budi": [70, 60]}
hasil = {}
for nama, daftar in data.items():
    hasil[nama]["tertinggi"] = max(daftar)
print(hasil)
`),
      explain: "`hasil[nama]` belum ada, jadi `hasil[nama][\"tertinggi\"]` tidak bisa diisi. Buat dulu dictionary kosong untuk setiap nama.",
      fix: py(`
data = {"Ani": [80, 90], "Budi": [70, 60]}
hasil = {}
for nama, daftar in data.items():
    hasil[nama] = {}
    hasil[nama]["tertinggi"] = max(daftar)
print(hasil)
`),
    },
    {
      kind: "mistake",
      title: "Nama variabel loop yang sama",
      code: py(`
nilai = {"Ani": {"IPA": 80}, "Budi": {"IPA": 90}}
for nama, mapel in nilai.items():
    for nama, n in mapel.items():
        print(nama, n)
`),
      explain: "Loop dalam memakai `nama` lagi, jadi isinya ditimpa dengan nama mapel. Yang tampil \"IPA\", bukan nama siswanya. Pakai nama lain untuk loop dalam.",
      fix: py(`
nilai = {"Ani": {"IPA": 80}, "Budi": {"IPA": 90}}
for nama, mapel in nilai.items():
    for m, n in mapel.items():
        print(nama, m, n)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Nilai akhir Budi",
      task: "Hitung nilai akhir Matematika Budi dengan bobot tugas 30%, UTS 30%, UAS 40%, lalu tampilkan dibulatkan 2 angka.",
      starterCode: py(`
data = {"Budi": {"Matematika": {"tugas": 70, "uts": 65, "uas": 72}}}
`) + "\n",
      solution: py(`
data = {"Budi": {"Matematika": {"tugas": 70, "uts": 65, "uas": 72}}}
k = data["Budi"]["Matematika"]
print(round(k["tugas"] * 0.3 + k["uts"] * 0.3 + k["uas"] * 0.4, 2))
`),
    },
    {
      kind: "try",
      title: "Stok gudang",
      task: "Tampilkan total stok setiap gudang, seperti target.",
      starterCode: py(`
stok = {
    "Gudang A": {"beras": 10, "gula": 5},
    "Gudang B": {"beras": 7, "minyak": 3, "gula": 2},
}
`) + "\n",
      solution: py(`
stok = {
    "Gudang A": {"beras": 10, "gula": 5},
    "Gudang B": {"beras": 7, "minyak": 3, "gula": 2},
}
for gudang, isi in stok.items():
    print(gudang, sum(isi.values()))
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Dictionary bersarang: nilai sebuah kunci adalah dictionary lagi.",
      "- Bacanya dari luar ke dalam: `nilai[\"Dewi\"][\"IPA\"]`, atau tiga tingkat `data[\"Dewi\"][\"IPA\"][\"uas\"]`.",
      "- Telusuri dengan loop di dalam loop, dan pakai nama variabel yang berbeda.",
      "- Sebelum mengisi `hasil[nama][...]`, buat dulu `hasil[nama] = {}`.",
      "- Nilai berbobot: `tugas * 0.3 + uts * 0.3 + uas * 0.4`.",
      "",
      "Berikutnya: menampilkan data dalam tabel yang rapi, dan memecah program ke beberapa file."
    ),
  ],
};

const L1_PAIR: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: py(`
nilai = {"Dewi": {"IPA": 92, "IPS": 85}}
print(nilai["Dewi"]["IPS"])
`),
      options: ["85", "92", "{'IPA': 92, 'IPS': 85}", ERROR],
      hints: ["Ambil dictionary milik Dewi dulu, lalu kunci IPS di dalamnya."],
      explanation: "nilai[\"Dewi\"] adalah {'IPA': 92, 'IPS': 85}, dan kunci IPS berisi 85.",
    },
    {
      kind: "output",
      code: py(`
nilai = {"Dewi": {"IPA": 92, "IPS": 85}, "Budi": {"IPA": 70}}
print(len(nilai), len(nilai["Dewi"]))
`),
      options: ["2 2", "3 2", "2 3", "3 3"],
      hints: ["len(nilai) menghitung kunci luar saja."],
      explanation: "Ada 2 siswa, dan Dewi punya 2 mapel.",
    },
    {
      kind: "error",
      code: py(`
nilai = {"Dewi": {"IPA": 92}}
print(nilai["IPA"])
`),
      options: ["KeyError", "IndexError", "NameError", "TypeError"],
      hints: ["Apa saja kunci di tingkat luar?"],
      explanation: "Kunci luarnya hanya \"Dewi\". IPA ada di tingkat dalam, jadi `KeyError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `88`.",
      code: 'nilai = {"Sari": {"Matematika": 88}}\nprint(nilai[[___]][[___]])',
      answers: [['"Sari"', "'Sari'"], ['"Matematika"', "'Matematika'"]],
      hints: ["Pertama nama siswanya, lalu nama mapelnya."],
      explanation: "`nilai[\"Sari\"][\"Matematika\"]` berisi 88.",
    },
    {
      kind: "output",
      code: py(`
d = {"A": {"x": 1}}
d["A"]["y"] = 2
d["B"] = {}
print(d)
`),
      options: ["{'A': {'x': 1, 'y': 2}, 'B': {}}", "{'A': {'x': 1}, 'y': 2, 'B': {}}", "{'A': {'y': 2}, 'B': {}}", ERROR],
      hints: ["d[\"A\"][\"y\"] menambah ke dictionary milik A."],
      explanation: "y ditambahkan di dalam A, lalu B dibuat dengan dictionary kosong.",
    },
    {
      kind: "output",
      code: py(`
nilai = {"Ani": {"IPA": 80, "IPS": 70}, "Budi": {"IPA": 90}}
for nama, mapel in nilai.items():
    print(nama, len(mapel))
`),
      options: ["Ani 2\nBudi 1", "Ani 1\nBudi 1", "Ani 2", "2\n1"],
      hints: ["mapel adalah dictionary mapel milik setiap siswa."],
      explanation: "Ani punya 2 mapel, Budi 1.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = {"Ani": {"IPA": 80, "IPS": 70}, "Budi": {"IPA": 90, "IPS": 60}}
total = 0
for nama, mapel in nilai.items():
    total = total + mapel["IPA"]
print(total)
`),
      options: ["170", "300", "130", ERROR],
      explanation: "Hanya nilai IPA yang dijumlahkan: 80 + 90 = 170.",
    },
    {
      kind: "output",
      code: py(`
nilai = {"Ani": {"IPA": 80}, "Budi": {"IPA": 90, "IPS": 60}}
for nama, mapel in nilai.items():
    for m, n in mapel.items():
        print(nama, m, n)
`),
      options: ["Ani IPA 80\nBudi IPA 90\nBudi IPS 60", "Ani IPA 80\nBudi IPA 90", "Ani 80\nBudi 90\nBudi 60", "IPA 80\nIPA 90\nIPS 60"],
      explanation: "Loop dalam berjalan sekali untuk Ani dan dua kali untuk Budi.",
    },
    {
      kind: "typed",
      code: py(`
data = {"Dewi": {"IPA": {"tugas": 80, "uts": 70, "uas": 90}}}
k = data["Dewi"][input()]
print(k["tugas"] + k["uts"] + k["uas"])
`),
      stdin: "IPA\n",
      explanation: "80 + 70 + 90 = 240.",
    },
    {
      kind: "output",
      code: py(`
k = {"tugas": 100, "uts": 50, "uas": 50}
print(k["tugas"] * 0.3 + k["uts"] * 0.3 + k["uas"] * 0.4)
`),
      options: ["65.0", "66.67", "200", "65"],
      explanation: "30 + 15 + 20 = 65.0. Hasil perkalian dengan 0.3 selalu desimal.",
    },
    {
      kind: "errorLine",
      code: py(`
hasil = {}
hasil["Ani"] = {}
hasil["Ani"]["IPA"] = 80
hasil["Budi"]["IPA"] = 90
print(hasil)
`),
      options: [2, 3, 4, 5],
      explanation: "Dictionary untuk Budi belum dibuat, jadi baris 4 error (`KeyError`).",
    },
    {
      kind: "vars",
      code: py(`
nilai = {"Ani": {"IPA": 80, "IPS": 70}, "Budi": {"IPA": 90}}
nilai["Budi"]["IPS"] = 75
nilai["Ani"]["IPA"] = nilai["Ani"]["IPA"] + 5
a = nilai["Ani"]["IPA"]
b = len(nilai["Budi"])
c = len(nilai)
`),
      vars: ["a", "b", "c"],
      explanation: "IPA Ani jadi 85. Budi sekarang punya 2 mapel. Jumlah siswanya tetap 2.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Ani IPA 80` lalu `Budi IPA 90`. Satu baris salah. Baris yang mana?",
      code: py(`
nilai = {"Ani": {"IPA": 80}, "Budi": {"IPA": 90}}
for nama, mapel in nilai.items():
    for nama, n in mapel.items():
        print(nama, "IPA", n)
`),
      wrongLine: 3,
      fixed: "    for m, n in mapel.items():",
      explanation: "Loop dalam menimpa `nama` dengan nama mapel. Pakai variabel lain, misalnya `m`.",
    },
    {
      kind: "choice",
      prompt: "`data[\"Dewi\"][\"IPA\"][\"uas\"]` mengambil…",
      options: ["Nilai UAS IPA milik Dewi", "Semua nilai IPA milik Dewi", "Nilai UAS semua siswa", "Semua mapel milik Dewi"],
      answer: 0,
      explanation: "Dari luar ke dalam: siswa Dewi → mapel IPA → komponen uas.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya `{'Ani': {'IPA': 80}}`.",
      lines: ["hasil = {}", 'hasil["Ani"] = {}', 'hasil["Ani"]["IPA"] = 80', "print(hasil)"],
      distractors: ['print(hasil["Ani"])'],
      explanation: "Buat dictionary luar, lalu dictionary milik Ani, baru isi mapelnya.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `rata_siswa(nilai)` yang menerima dictionary bersarang `{nama: {mapel: angka}}` dan mengembalikan dictionary `{nama: rata-rata}`, dibulatkan 2 angka. Contoh: `print(rata_siswa({\"Ani\": {\"IPA\": 80, \"IPS\": 71}}))` menampilkan `{'Ani': 75.5}`.",
      starter: py(`
def rata_siswa(nilai):
    return {}
`) + "\n",
      solution: py(`
def rata_siswa(nilai):
    hasil = {}
    for nama, mapel in nilai.items():
        hasil[nama] = round(sum(mapel.values()) / len(mapel), 2)
    return hasil
`),
      tests: [
        { call: 'print(rata_siswa({"Ani": {"IPA": 80, "IPS": 71}}))' },
        { call: 'print(rata_siswa({"A": {"x": 90}, "B": {"x": 60, "y": 70, "z": 71}}))' },
        { call: 'print(rata_siswa({"Sari": {"IPA": 100, "IPS": 99, "Bahasa": 98}, "Tono": {"IPA": 50}}))', hidden: true },
      ],
      explanation: "Untuk setiap siswa: jumlahkan nilai mapelnya, bagi dengan banyaknya mapel, lalu bulatkan.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `nilai_mapel(nilai, mapel)` yang mengembalikan list nilai satu mapel dari semua siswa, sesuai urutan siswanya. Contoh: `print(nilai_mapel({\"A\": {\"IPA\": 80}, \"B\": {\"IPA\": 70}}, \"IPA\"))` menampilkan `[80, 70]`.",
      starter: py(`
def nilai_mapel(nilai, mapel):
    return []
`) + "\n",
      solution: py(`
def nilai_mapel(nilai, mapel):
    hasil = []
    for nama, m in nilai.items():
        hasil.append(m[mapel])
    return hasil
`),
      tests: [
        { call: 'print(nilai_mapel({"A": {"IPA": 80}, "B": {"IPA": 70}}, "IPA"))' },
        { call: 'print(nilai_mapel({"A": {"IPA": 80, "IPS": 60}, "B": {"IPA": 70, "IPS": 95}}, "IPS"))' },
        { call: 'print(max(nilai_mapel({"A": {"x": 1}, "B": {"x": 9}, "C": {"x": 5}}, "x")))', hidden: true },
      ],
      explanation: "Telusuri setiap siswa dan ambil nilai mapel yang diminta dari dictionary-nya.",
    },
    {
      kind: "fix",
      prompt: "Fungsi ini seharusnya mengembalikan `{nama: {\"min\": terendah, \"max\": tertinggi}}`. Contoh: `print(ringkas({\"Ani\": [80, 90]}))` menampilkan `{'Ani': {'min': 80, 'max': 90}}`. Fungsinya error. Perbaiki.",
      starter: py(`
def ringkas(data):
    hasil = {}
    for nama, daftar in data.items():
        hasil[nama]["min"] = min(daftar)
        hasil[nama]["max"] = max(daftar)
    return hasil
`) + "\n",
      solution: py(`
def ringkas(data):
    hasil = {}
    for nama, daftar in data.items():
        hasil[nama] = {}
        hasil[nama]["min"] = min(daftar)
        hasil[nama]["max"] = max(daftar)
    return hasil
`),
      tests: [{ call: 'print(ringkas({"Ani": [80, 90]}))' }, { call: 'print(ringkas({"A": [5, 1, 3], "B": [7]}))' }],
      explanation: "Buat dulu `hasil[nama] = {}`, baru isi kunci min dan max-nya.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const NILAI_DEWI = py(`
nilai = {"Matematika": 88, "IPA": 92, "Bahasa": 81}
`);

const L2: LessonSource = {
  title: BAB11_LESSONS.tables,
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Rapor yang baik kolomnya lurus: nama mapel rata kiri, angka rata kanan, semua dengan dua angka di belakang koma. Dengan `print(m, n)` biasa, panjang nama mapel yang berbeda-beda membuat kolomnya berantakan.",
      "",
      "Selain itu, Sistem Rapor cukup panjang, jadi programnya dipecah ke beberapa **file**: satu untuk data, satu untuk perhitungan nilai, satu untuk mencetak rapor, dan seterusnya.",
      "",
      "**Yang akan kamu pelajari:**",
      "- mengatur lebar dan perataan di f-string: `{nama:<10}`, `{n:>6.2f}`",
      "- membuat tabel yang kolomnya lurus",
      "- `import`: memakai fungsi dari file lain"
    ),
    md(
      "## Lebar kolom di f-string",
      "",
      "Setelah titik dua di dalam `{ }`, kamu bisa menulis **lebar** kolomnya. Kalau isinya lebih pendek, sisanya diisi spasi.",
      "",
      "| Tulisan | Artinya |",
      "|---|---|",
      "| `{x:<10}` | lebar 10, rata **kiri** (cocok untuk teks) |",
      "| `{x:>10}` | lebar 10, rata **kanan** (cocok untuk angka) |",
      "| `{x:>8.2f}` | lebar 8, rata kanan, 2 angka di belakang koma |",
      "",
      "Tanda kurung siku di contoh ini hanya untuk memperlihatkan spasinya."
    ),
    { kind: "example", code: py(`
print(f"[{'Ani':<8}]")
print(f"[{'Ani':>8}]")
print(f"[{87.5:>8.2f}]")
print(f"[{7:>3}]")
`) },
    md(
      "## Tabel yang lurus",
      "",
      "Kalau setiap baris memakai lebar yang sama, kolomnya otomatis lurus. Panjang garisnya = jumlah semua lebar kolom."
    ),
    { kind: "example", code: py(`
rata = {"Dewi": 87.13, "Budi": 74.0, "Andi": 66.33}
print("=" * 16)
for nama, r in rata.items():
    print(f"{nama:<10}{r:>6.2f}")
print("=" * 16)
`) },
    md(
      "## Memakai fungsi dari file lain: `import`",
      "",
      "Python punya banyak fungsi siap pakai yang disimpan di file lain, yang disebut **modul**. Untuk memakainya, impor dulu dengan `from <modul> import <nama>`. Misalnya modul `math`:"
    ),
    { kind: "example", code: py(`
from math import sqrt, pi
print(sqrt(16))
print(round(pi, 2))
`) },
    { kind: "crash", lead: "Tanpa `import`, Python tidak mengenal namanya:", code: py(`
print(sqrt(25))
`) },
    md(
      "File yang kamu tulis sendiri juga bisa diimpor. Kalau ada file `nilai.py` berisi:",
      "",
      "```python",
      "def rata_rata(daftar):",
      "    return sum(daftar) / len(daftar)",
      "```",
      "",
      "maka di `main.py` kamu cukup menulis:",
      "",
      "```python",
      "from nilai import rata_rata",
      "",
      "print(rata_rata([80, 90]))",
      "```",
      "",
      "Nama modulnya adalah nama file **tanpa** `.py`. Di Proyek Akhir, editornya punya beberapa tab file seperti ini, dan programnya dijalankan dari `main.py`. Latihan di halaman ini masih satu file saja."
    ),
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
nama = "Budi"
n = 7.5
baris = f"{nama:<6}|{n:>6.1f}|"
print(baris)
print(len(baris))
`),
      predict: {
        question: "Apa output program ini?",
        options: ["Budi  |   7.5|\n14", "Budi|7.5|\n9", "  Budi|7.5   |\n14", "Budi  |   7.50|\n15"],
        explanation: "Budi diisi spasi sampai 6 karakter di kanannya, 7.5 diisi spasi sampai 6 karakter di kirinya. Totalnya 6 + 1 + 6 + 1 = 14.",
      },
      notes: {
        3: "Lebar 6 rata kiri untuk nama, lebar 6 rata kanan dengan 1 desimal untuk n.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Rapor mini",
      intro: GUIDED_TAIL,
      starterCode: NILAI_DEWI + "\n",
      steps: [
        {
          title: "Kepala",
          instructions: "Tampilkan **RAPOR DEWI**, lalu garis 30 tanda `=`.",
          codeChecks: [{ pattern: "[\"']=[\"']\\s*\\*\\s*30", message: "Buat garisnya dengan \"=\" * 30." }],
          solution: NILAI_DEWI + "\n" + py(`
print("RAPOR DEWI")
print("=" * 30)
`),
        },
        {
          title: "Baris mapel",
          instructions: "Tampilkan setiap mapel: nama mapel rata kiri selebar 20, nilai rata kanan selebar 10. Baris pertamanya: **Matematika                  88**.",
          codeChecks: [{ pattern: "\\{\\s*\\w+\\s*:\\s*<\\s*20\\s*\\}", message: "Nama mapel: {m:<20}" }],
          hints: ["for m, n in nilai.items():", "    print(f\"{m:<20}{n:>10}\")"],
          solution: NILAI_DEWI + "\n" + py(`
print("RAPOR DEWI")
print("=" * 30)
for m, n in nilai.items():
    print(f"{m:<20}{n:>10}")
`),
        },
        {
          title: "Dua desimal",
          instructions: "Ubah nilainya supaya tampil dengan 2 angka di belakang koma, tetap selebar 10: **Matematika               88.00**.",
          codeChecks: [{ pattern: ">\\s*10\\.2f", message: "Pakai {n:>10.2f}." }],
          solution: NILAI_DEWI + "\n" + py(`
print("RAPOR DEWI")
print("=" * 30)
for m, n in nilai.items():
    print(f"{m:<20}{n:>10.2f}")
`),
        },
        {
          title: "Rata-rata",
          instructions: "Setelah loop, tampilkan garis 30 tanda `-`, lalu baris rata-rata dengan lebar yang sama: **Rata-rata                87.00**.",
          codeChecks: [{ pattern: "\\{\\s*[\"']Rata-rata[\"']\\s*:\\s*<\\s*20\\s*\\}", message: "Ratakan teksnya juga: {'Rata-rata':<20}" }],
          hints: ["rata = sum(nilai.values()) / len(nilai)", "print(f\"{'Rata-rata':<20}{rata:>10.2f}\")"],
          solution: NILAI_DEWI + "\n" + py(`
print("RAPOR DEWI")
print("=" * 30)
for m, n in nilai.items():
    print(f"{m:<20}{n:>10.2f}")
print("-" * 30)
rata = sum(nilai.values()) / len(nilai)
print(f"{'Rata-rata':<20}{rata:>10.2f}")
`),
        },
        {
          title: "Keterangan",
          instructions: "Di setiap baris mapel, tambahkan dua spasi lalu keterangan: **Tuntas** kalau nilainya ≥ 85, **Remedial** kalau tidak. Contoh: **Bahasa                   81.00  Remedial**.",
          codeChecks: [{ pattern: "Remedial", message: "Tambahkan keterangan Tuntas/Remedial." }],
          hints: ["Di dalam loop: if n >= 85: ket = \"Tuntas\" else: ket = \"Remedial\"", "print(f\"{m:<20}{n:>10.2f}  {ket}\")"],
          solution: NILAI_DEWI + "\n" + py(`
print("RAPOR DEWI")
print("=" * 30)
for m, n in nilai.items():
    if n >= 85:
        ket = "Tuntas"
    else:
        ket = "Remedial"
    print(f"{m:<20}{n:>10.2f}  {ket}")
print("-" * 30)
rata = sum(nilai.values()) / len(nilai)
print(f"{'Rata-rata':<20}{rata:>10.2f}")
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Lupa huruf f",
      code: py(`
nama = "Ani"
print("{nama:<8}|")
`),
      explain: "Tanpa `f` di depan tanda kutip, kurung kurawalnya tidak diproses dan tercetak apa adanya.",
      fix: py(`
nama = "Ani"
print(f"{nama:<8}|")
`),
    },
    {
      kind: "mistake",
      title: "Lupa `f` di belakang `.2`",
      code: py(`
n = 88
print(f"{n:>8.2}")
`),
      explain: "Untuk dua angka di belakang koma, tulis `.2f`. Tanpa `f`, artinya lain, dan untuk bilangan bulat malah error.",
      fix: py(`
n = 88
print(f"{n:>8.2f}")
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Daftar harga",
      task: "Tampilkan daftar harga dengan nama barang rata kiri selebar 10 dan harga rata kanan selebar 8, seperti target.",
      starterCode: py(`
harga = {"pensil": 2000, "buku": 15000, "tas": 120000}
`) + "\n",
      solution: py(`
harga = {"pensil": 2000, "buku": 15000, "tas": 120000}
for barang, h in harga.items():
    print(f"{barang:<10}{h:>8}")
`),
    },
    {
      kind: "try",
      title: "Tabel perkalian rapi",
      task: "Tampilkan perkalian 7 dengan 1 sampai 10. Angka pengalinya selebar 2 dan hasilnya selebar 3, keduanya rata kanan, seperti target.",
      starterCode: "\n",
      solution: py(`
for i in range(1, 11):
    print(f"7 x {i:>2} = {7 * i:>3}")
`),
    },
    md(
      "## Ringkasan",
      "",
      "- `{x:<n}` rata kiri selebar n, `{x:>n}` rata kanan selebar n, `{x:>n.2f}` ditambah 2 angka di belakang koma.",
      "- Teks biasa juga bisa diratakan: `{'Rata-rata':<20}`.",
      "- Pakai lebar yang sama di setiap baris supaya kolomnya lurus.",
      "- `from modul import nama` memakai fungsi dari file lain. Nama modul = nama file tanpa `.py`.",
      "",
      "Berikutnya: mengurutkan siswa dari nilai tertinggi untuk membuat peringkat kelas."
    ),
  ],
};

const L2_PAIR: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: py(`
print(f"[{'abc':<5}]")
`),
      options: ["[abc  ]", "[  abc]", "[abc]", "[abc     ]"],
      hints: ["< artinya rata kiri: spasinya di kanan."],
      explanation: "abc diisi 2 spasi di kanannya sampai lebar 5.",
    },
    {
      kind: "output",
      code: py(`
print(f"[{'abc':>5}]")
`),
      options: ["[  abc]", "[abc  ]", "[abc]", "[     abc]"],
      hints: ["> artinya rata kanan: spasinya di kiri."],
      explanation: "abc diisi 2 spasi di kirinya sampai lebar 5.",
    },
    {
      kind: "output",
      code: py(`
print(f"[{3.14159:>6.2f}]")
`),
      options: ["[  3.14]", "[3.14  ]", "[3.14]", "[3.14159]"],
      hints: [".2f membulatkan ke 2 angka di belakang koma. Lalu diratakan kanan selebar 6."],
      explanation: "3.14 panjangnya 4, jadi diisi 2 spasi di kiri.",
    },
    {
      kind: "error",
      code: py(`
print(sqrt(9))
`),
      options: ["NameError", "ImportError", "ValueError", "TypeError"],
      hints: ["Apakah sqrt sudah diimpor?"],
      explanation: "sqrt belum diimpor dari modul math, jadi namanya tidak dikenal: `NameError`.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya output-nya `4.0`.",
      code: "from math [___] sqrt\nprint(sqrt(16))",
      answers: [["import"]],
      hints: ["from <modul> ... <nama>"],
      explanation: "`from math import sqrt`.",
    },
    {
      kind: "output",
      code: py(`
nama = "Ani"
print("{nama:>5}")
`),
      options: ["{nama:>5}", "  Ani", "Ani", ERROR],
      hints: ["Apakah ada huruf f di depan tanda kutip?"],
      explanation: "Tanpa f, kurung kurawalnya tercetak apa adanya.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
print(f"{'Ani':<6}{80:>4}")
print(f"{'Budi':<6}{100:>4}")
`),
      options: ["Ani     80\nBudi   100", "Ani 80\nBudi 100", "   Ani  80\n  Budi 100", "Ani80\nBudi100"],
      explanation: "Nama selebar 6 rata kiri, angka selebar 4 rata kanan, jadi kolom angkanya lurus.",
    },
    {
      kind: "output",
      code: py(`
print(f"[{7:>4.1f}]")
`),
      options: ["[ 7.0]", "[7.0 ]", "[   7]", "[7.00]"],
      explanation: "7 ditampilkan dengan 1 desimal (7.0), lalu rata kanan selebar 4.",
    },
    {
      kind: "typed",
      prompt: "Ketik output program ini persis, termasuk spasinya.",
      code: py(`
nama = input()
print(f"|{nama:>6}|")
`),
      stdin: "Ani\n",
      explanation: "Ani diratakan kanan selebar 6: tiga spasi, lalu Ani.",
    },
    {
      kind: "output",
      code: py(`
print(f"[{'Matematika':<5}]")
`),
      options: ["[Matematika]", "[Matem]", "[Matematika     ]", ERROR],
      explanation: "Kalau isinya lebih panjang dari lebarnya, isinya tidak dipotong. Lebar hanya menambah spasi.",
    },
    {
      kind: "output",
      code: py(`
from math import sqrt
print(sqrt(49) + 1)
`),
      options: ["8.0", "8", "50", ERROR],
      explanation: "sqrt(49) = 7.0, lalu ditambah 1 menjadi 8.0.",
    },
    {
      kind: "error",
      code: py(`
n = 75
print(f"{n:>6.2}")
`),
      options: ["ValueError", "TypeError", "NameError", "SyntaxError"],
      explanation: "Untuk bilangan bulat, `.2` tanpa `f` tidak boleh: `ValueError`. Tulis `.2f`.",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `Dewi      87.50`. Satu baris salah. Baris yang mana?",
      code: py(`
nama = "Dewi"
r = 87.5
print("{nama:<8}{r:>7.2f}")
`),
      wrongLine: 3,
      fixed: 'print(f"{nama:<8}{r:>7.2f}")',
      explanation: "Huruf f di depan tanda kutip terlupa.",
    },
    {
      kind: "choice",
      prompt: "Ada file `nilai.py` yang berisi fungsi `rata_rata`. Bagaimana cara memakainya di `main.py`?",
      options: ["`from nilai import rata_rata`", "`from nilai.py import rata_rata`", "`import rata_rata from nilai`", "`from rata_rata import nilai`"],
      answer: 0,
      explanation: "Nama modulnya adalah nama file tanpa .py, lalu sebutkan nama fungsinya setelah import.",
    },
    {
      kind: "multi",
      prompt: "`n = 9.5`. Pilih semua yang menampilkan `  9.50` (dua spasi, lalu 9.50).",
      options: ['`print(f"{n:>6.2f}")`', '`print(f"{n:6.2f}")`', '`print(f"{n:<6.2f}")`', '`print(f"{n:>6}")`'],
      answer: [0, 1],
      explanation: "Angka sudah rata kanan kalau tanda perataannya tidak ditulis. `<` membuat spasinya di kanan, dan tanpa .2f yang tampil 9.5.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\n==========\nA        1\nB        2\n==========\n```",
      lines: ['print("=" * 10)', 'for nama, n in {"A": 1, "B": 2}.items():', '    print(f"{nama:<5}{n:>5}")', 'print("=" * 10)'],
      distractors: ['    print(f"{nama:>5}{n:<5}")'],
      explanation: "Garis, lalu loop dengan nama rata kiri dan angka rata kanan, lalu garis lagi.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `baris(nama, n)` yang mengembalikan teks satu baris tabel: nama rata kiri selebar 10, lalu n rata kanan selebar 7 dengan 2 angka di belakang koma. Contoh: `print(baris(\"Ani\", 87.5))` menampilkan `Ani         87.50`.",
      starter: py(`
def baris(nama, n):
    return ""
`) + "\n",
      solution: py(`
def baris(nama, n):
    return f"{nama:<10}{n:>7.2f}"
`),
      tests: [
        { call: 'print(baris("Ani", 87.5))' },
        { call: 'print("[" + baris("Budi", 74) + "]")' },
        { call: 'print(baris("Sari", 100) + "|")', hidden: true },
      ],
      explanation: "Kembalikan f-string-nya dengan `return`, jangan dicetak di dalam fungsi.",
    },
    {
      kind: "fix",
      prompt: "Program ini seharusnya menampilkan tabel yang kolomnya lurus:\n\n```text\npensil       2000\nbuku        15000\n```\n\nPerbaiki programnya.",
      starter: py(`
harga = {"pensil": 2000, "buku": 15000}
for barang, h in harga.items():
    print("{barang:<10}{h:>7}")
`) + "\n",
      solution: py(`
harga = {"pensil": 2000, "buku": 15000}
for barang, h in harga.items():
    print(f"{barang:<10}{h:>7}")
`),
      explanation: "Tambahkan f di depan tanda kutip supaya kurung kurawalnya diproses.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const RATA_KELAS = py(`
rata = {"Andi": 66.33, "Dewi": 87.13, "Budi": 74.0, "Sari": 91.4, "Rina": 83.5}
`);

const L3: LessonSource = {
  title: BAB11_LESSONS.ranking,
  blocks: [
    md(
      "## Kenapa perlu?",
      "",
      "Rapor juga mencantumkan **peringkat**: siapa yang rata-ratanya tertinggi, kedua, dan seterusnya. Python punya `sorted()`, tapi di proyek kamu akan menulis cara mengurutkannya sendiri. Dengan begitu kamu benar-benar paham caranya, dan ini juga jenis soal yang sering muncul di latihan pemrograman.",
      "",
      "**Yang akan kamu pelajari:**",
      "- ide mengurutkan dengan memilih: ambil yang tertinggi, pindahkan, ulangi",
      "- kenapa dictionary harus **disalin** dulu sebelum isinya dihapus",
      "- nomor peringkat dengan `index() + 1`"
    ),
    md(
      "## Idenya: pilih yang tertinggi, berulang kali",
      "",
      "1. Dari siswa yang **tersisa**, cari yang nilainya tertinggi (pola dari Bab 9).",
      "2. Masukkan namanya ke list `urutan`, lalu hapus dari yang tersisa.",
      "3. Ulangi selama masih ada yang tersisa.",
      "",
      "Cara ini disebut *selection sort*: setiap putaran memilih satu juara dari yang tersisa."
    ),
    { kind: "example", code: py(`
rata = {"Andi": 66, "Dewi": 87, "Budi": 74}
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
urutan = []
while len(sisa) > 0:
    terbaik = ""
    n_max = -1
    for nama, n in sisa.items():
        if n > n_max:
            n_max = n
            terbaik = nama
    urutan.append(terbaik)
    del sisa[terbaik]
print(urutan)
print(rata)
`) },
    md(
      "## Kenapa disalin dulu?",
      "",
      "`salinan = asli` **tidak** membuat dictionary baru. Kedua nama itu menunjuk dictionary yang sama, jadi menghapus dari `salinan` juga menghapus dari `asli`. Itu sebabnya contoh di atas menyalin isinya satu per satu ke dictionary baru `sisa`. Cara singkatnya: `sisa = dict(rata)`."
    ),
    { kind: "example", code: py(`
asli = {"A": 1, "B": 2}
salinan = asli
del salinan["A"]
print(asli)
`) },
    md(
      "## Nomor peringkat",
      "",
      "Setelah `urutan` jadi, nomor peringkat seseorang adalah posisinya ditambah 1, karena indeks dimulai dari 0: `urutan.index(nama) + 1`. Untuk mencetak seluruh tabel, pakai `range(len(urutan))`."
    ),
    { kind: "example", code: py(`
rata = {"Andi": 66, "Dewi": 87, "Budi": 74}
urutan = ["Dewi", "Budi", "Andi"]
for i in range(len(urutan)):
    nama = urutan[i]
    print(f"{i + 1}. {nama:<6}{rata[nama]:>4}")
print("Budi peringkat", urutan.index("Budi") + 1)
`) },
    {
      kind: "trace",
      title: "Tebak dulu, lalu telusuri",
      code: py(`
skor = {"A": 5, "B": 9, "C": 7}
urutan = []
while len(skor) > 0:
    top = ""
    best = -1
    for k, v in skor.items():
        if v > best:
            best = v
            top = k
    urutan.append(top)
    del skor[top]
print(urutan)
`),
      predict: {
        question: "Apa output program ini?",
        options: ["['B', 'C', 'A']", "['A', 'B', 'C']", "['A', 'C', 'B']", "[9, 7, 5]"],
        explanation: "Putaran 1 memilih B (9), putaran 2 memilih C (7) dari yang tersisa, putaran 3 memilih A.",
      },
      notes: {
        3: "Masih ada yang tersisa? Kalau ya, cari juaranya.",
        11: "Juara putaran ini dihapus, supaya putaran berikutnya mencari dari sisanya.",
      },
    },
    md("## Latihan terpandu"),
    {
      kind: "guided",
      title: "Papan peringkat",
      intro,
      starterCode: RATA_KELAS + "\n",
      steps: [
        {
          title: "Salin",
          instructions: "Buat dictionary baru `sisa` lalu salin isi `rata` ke sana satu per satu dengan loop. Tampilkan `sisa`. Isinya harus sama dengan `rata`. Input langkah ini: Budi (belum dipakai).",
          stdin: "Budi\n",
          codeChecks: [
            { pattern: "sisa\\s*=\\s*\\{\\s*\\}", message: "Mulai dari dictionary kosong: sisa = {}" },
            { pattern: "sisa\\[\\s*\\w+\\s*\\]\\s*=", message: "Salin di dalam loop: sisa[nama] = n" },
          ],
          hints: ["sisa = {}\nfor nama, n in rata.items():\n    sisa[nama] = n", "print(sisa)"],
          solution: RATA_KELAS + "\n" + py(`
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
print(sisa)
`),
        },
        {
          title: "Juara pertama",
          instructions: "Ganti `print(sisa)`: cari nama dengan nilai tertinggi di `sisa`, lalu tampilkan **Tertinggi: Sari**.",
          stdin: "Budi\n",
          codeChecks: [{ pattern: "^(?![\\s\\S]*\\b(max|sorted|sort)\\b)[\\s\\S]*$", message: "Cari sendiri dengan loop, tanpa max(), sorted() atau sort()." }],
          hints: ["terbaik = \"\"\nn_max = -1", "for nama, n in sisa.items():\n    if n > n_max:\n        n_max = n\n        terbaik = nama"],
          solution: RATA_KELAS + "\n" + py(`
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
terbaik = ""
n_max = -1
for nama, n in sisa.items():
    if n > n_max:
        n_max = n
        terbaik = nama
print("Tertinggi:", terbaik)
`),
        },
        {
          title: "Ulangi sampai habis",
          instructions: "Bungkus pencariannya dengan `while len(sisa) > 0:`. Setiap putaran, masukkan juaranya ke list `urutan` lalu hapus dari `sisa`. Ganti `print` tadi dengan `print(urutan)`: **['Sari', 'Dewi', 'Rina', 'Budi', 'Andi']**.",
          stdin: "Budi\n",
          codeChecks: [
            { pattern: "while\\s+len\\(\\s*sisa\\s*\\)\\s*>\\s*0", message: "Ulangi dengan while len(sisa) > 0:" },
            { pattern: "del\\s+sisa\\[", message: "Hapus juaranya: del sisa[terbaik]" },
            { pattern: "^(?![\\s\\S]*\\b(max|sorted|sort)\\b)[\\s\\S]*$", message: "Tanpa max(), sorted() atau sort()." },
          ],
          hints: ["urutan = [] sebelum while.", "terbaik = \"\" dan n_max = -1 harus di DALAM while, supaya diatur ulang setiap putaran.", "Di akhir putaran: urutan.append(terbaik) lalu del sisa[terbaik]"],
          solution: RATA_KELAS + "\n" + py(`
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
urutan = []
while len(sisa) > 0:
    terbaik = ""
    n_max = -1
    for nama, n in sisa.items():
        if n > n_max:
            n_max = n
            terbaik = nama
    urutan.append(terbaik)
    del sisa[terbaik]
print(urutan)
`),
        },
        {
          title: "Tabel peringkat",
          instructions: "Ganti `print(urutan)` dengan tabel: nomor, titik, spasi, nama selebar 8 rata kiri, lalu rata-rata selebar 6 dengan 2 desimal. Baris pertamanya: **1. Sari     91.40**.",
          stdin: "Budi\n",
          codeChecks: [{ pattern: "range\\(\\s*len\\(\\s*urutan\\s*\\)\\s*\\)", message: "Pakai for i in range(len(urutan)):" }],
          hints: ["for i in range(len(urutan)):\n    nama = urutan[i]", "    print(f\"{i + 1}. {nama:<8}{rata[nama]:>6.2f}\")"],
          solution: RATA_KELAS + "\n" + py(`
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
urutan = []
while len(sisa) > 0:
    terbaik = ""
    n_max = -1
    for nama, n in sisa.items():
        if n > n_max:
            n_max = n
            terbaik = nama
    urutan.append(terbaik)
    del sisa[terbaik]
for i in range(len(urutan)):
    nama = urutan[i]
    print(f"{i + 1}. {nama:<8}{rata[nama]:>6.2f}")
`),
        },
        {
          title: "Peringkat seseorang",
          instructions: "Di paling bawah, baca nama dengan `input()` dan tampilkan peringkatnya: **Budi peringkat 4 dari 5**.",
          stdin: "Budi\n",
          codeChecks: [{ pattern: "urutan\\.index\\(", message: "Cari posisinya dengan urutan.index(nama) + 1." }],
          hints: ["cari = input()", "print(cari, \"peringkat\", urutan.index(cari) + 1, \"dari\", len(urutan))"],
          solution: RATA_KELAS + "\n" + py(`
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
urutan = []
while len(sisa) > 0:
    terbaik = ""
    n_max = -1
    for nama, n in sisa.items():
        if n > n_max:
            n_max = n
            terbaik = nama
    urutan.append(terbaik)
    del sisa[terbaik]
for i in range(len(urutan)):
    nama = urutan[i]
    print(f"{i + 1}. {nama:<8}{rata[nama]:>6.2f}")
cari = input()
print(cari, "peringkat", urutan.index(cari) + 1, "dari", len(urutan))
`),
        },
      ],
    },
    md("## ⚠️ Kesalahan yang sering terjadi"),
    {
      kind: "mistake",
      title: "Tidak menyalin dulu",
      code: py(`
rata = {"Andi": 66, "Dewi": 87}
sisa = rata
del sisa["Dewi"]
print(rata)
`),
      explain: "`sisa = rata` hanya memberi nama kedua untuk dictionary yang sama, jadi Dewi ikut terhapus dari `rata`. Salin isinya ke dictionary baru.",
      fix: py(`
rata = {"Andi": 66, "Dewi": 87}
sisa = {}
for nama, n in rata.items():
    sisa[nama] = n
del sisa["Dewi"]
print(rata)
`),
    },
    {
      kind: "mistake",
      title: "Tidak mengatur ulang setiap putaran",
      code: py(`
skor = {"A": 5, "B": 9}
urutan = []
top = ""
best = -1
while len(skor) > 0:
    for k, v in skor.items():
        if v > best:
            best = v
            top = k
    urutan.append(top)
    del skor[top]
print(urutan)
`),
      explain: "`top` dan `best` hanya diatur sekali, sebelum `while`. Di putaran kedua, `best` masih 9, jadi tidak ada yang lebih besar dan `top` masih \"B\", yang sudah dihapus. Pindahkan keduanya ke dalam `while`.",
      fix: py(`
skor = {"A": 5, "B": 9}
urutan = []
while len(skor) > 0:
    top = ""
    best = -1
    for k, v in skor.items():
        if v > best:
            best = v
            top = k
    urutan.append(top)
    del skor[top]
print(urutan)
`),
    },
    md("## Coba sendiri"),
    {
      kind: "try",
      title: "Dari terendah",
      task: "Urutkan siswa dari nilai **terendah** ke tertinggi, tanpa `sorted()`. Tampilkan list namanya.",
      starterCode: py(`
nilai = {"Ani": 80, "Budi": 65, "Citra": 92, "Dedi": 71}
`) + "\n",
      solution: py(`
nilai = {"Ani": 80, "Budi": 65, "Citra": 92, "Dedi": 71}
sisa = {}
for nama, n in nilai.items():
    sisa[nama] = n
urutan = []
while len(sisa) > 0:
    pilih = ""
    n_min = 101
    for nama, n in sisa.items():
        if n < n_min:
            n_min = n
            pilih = nama
    urutan.append(pilih)
    del sisa[pilih]
print(urutan)
`),
    },
    {
      kind: "try",
      title: "Tiga besar",
      task: "Tampilkan hanya juara 1, 2, dan 3 seperti target. Petunjuk: ulangi pencarian juara 3 kali saja, dengan `for` biasa.",
      starterCode: py(`
skor = {"Ani": 80, "Budi": 65, "Citra": 92, "Dedi": 71, "Eka": 88}
`) + "\n",
      solution: py(`
skor = {"Ani": 80, "Budi": 65, "Citra": 92, "Dedi": 71, "Eka": 88}
sisa = {}
for nama, n in skor.items():
    sisa[nama] = n
for juara in range(1, 4):
    terbaik = ""
    n_max = -1
    for nama, n in sisa.items():
        if n > n_max:
            n_max = n
            terbaik = nama
    print("Juara", juara, terbaik, n_max)
    del sisa[terbaik]
`),
    },
    md(
      "## Ringkasan",
      "",
      "- Mengurutkan dengan memilih: cari yang tertinggi dari yang tersisa, masukkan ke `urutan`, hapus dari yang tersisa, ulangi `while len(sisa) > 0`.",
      "- Atur ulang `terbaik` dan `n_max` di **dalam** `while`, setiap putaran.",
      "- `salinan = asli` bukan salinan. Salin isinya satu per satu ke dictionary baru.",
      "- Nomor peringkat: `urutan.index(nama) + 1`.",
      "",
      "## Ringkasan Bab 11",
      "",
      "| Yang dibutuhkan proyek | Caranya |",
      "|---|---|",
      "| data rapor | dictionary bersarang `data[siswa][mapel][komponen]` |",
      "| nilai berbobot | `tugas * 0.3 + uts * 0.3 + uas * 0.4` |",
      "| tabel lurus | `{teks:<20}`, `{angka:>6.2f}` |",
      "| beberapa file | `from nilai import rata_rata` |",
      "| peringkat | pilih yang tertinggi berulang kali, `urutan.index(nama) + 1` |",
      "",
      "Sekarang kamu siap mengerjakan **Proyek Akhir: Sistem Rapor Sekolah**. Semua yang kamu pelajari dari Bab 1 sampai sini dipakai bersama dalam satu program."
    ),
  ],
};

const L3_PAIR: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: py(`
a = {"x": 1, "y": 2}
b = a
del b["x"]
print(a)
`),
      options: ["{'y': 2}", "{'x': 1, 'y': 2}", "{'x': 1}", ERROR],
      hints: ["Apakah b = a membuat dictionary baru?"],
      explanation: "a dan b adalah dictionary yang sama, jadi x terhapus dari keduanya.",
    },
    {
      kind: "output",
      code: py(`
urutan = ["Sari", "Dewi", "Budi"]
print(urutan.index("Dewi") + 1)
`),
      options: ["2", "1", "3", ERROR],
      hints: ["Indeks Dewi adalah 1."],
      explanation: "Indeksnya 1, jadi peringkatnya 1 + 1 = 2.",
    },
    {
      kind: "output",
      code: py(`
skor = {"A": 5, "B": 9, "C": 7}
top = ""
best = -1
for k, v in skor.items():
    if v > best:
        best = v
        top = k
print(top)
`),
      options: ["B", "9", "A", "C"],
      hints: ["Pola mencari kunci dengan nilai terbesar dari Bab 9."],
      explanation: "B punya nilai terbesar (9).",
    },
    {
      kind: "output",
      code: py(`
skor = {"A": 5, "B": 9}
urutan = []
while len(skor) > 0:
    top = ""
    best = -1
    for k, v in skor.items():
        if v > best:
            best = v
            top = k
    urutan.append(top)
    del skor[top]
print(urutan, skor)
`),
      options: ["['B', 'A'] {}", "['A', 'B'] {}", "['B', 'A'] {'A': 5, 'B': 9}", "['B'] {'A': 5}"],
      hints: ["Setiap putaran memindahkan satu juara. Loop berhenti saat skor kosong."],
      explanation: "B dipilih dulu, lalu A. Setelah itu skor kosong.",
    },
    {
      kind: "blanks",
      prompt: "Lengkapi supaya loop berhenti saat `sisa` sudah kosong. Output-nya `['B', 'A']`.",
      code: 'sisa = {"A": 1, "B": 2}\nurutan = []\nwhile len(sisa) [___] 0:\n    top = ""\n    best = -1\n    for k, v in sisa.items():\n        if v > best:\n            best = v\n            top = k\n    urutan.append(top)\n    del sisa[top]\nprint(urutan)',
      answers: [[">", "!="]],
      hints: ["Ulangi selama masih ada isinya."],
      explanation: "`while len(sisa) > 0:` berulang selama sisa belum kosong.",
    },
    {
      kind: "output",
      code: py(`
urutan = ["Sari", "Dewi"]
for i in range(len(urutan)):
    print(f"{i + 1}. {urutan[i]}")
`),
      options: ["1. Sari\n2. Dewi", "0. Sari\n1. Dewi", "1. Dewi\n2. Sari", "Sari\nDewi"],
      hints: ["i dimulai dari 0, tapi yang dicetak i + 1."],
      explanation: "Nomornya i + 1, jadi 1 dan 2.",
    },
  ],
  check: [
    {
      kind: "output",
      code: py(`
nilai = {"Ani": 70, "Budi": 90, "Citra": 80}
sisa = {}
for k, v in nilai.items():
    sisa[k] = v
urutan = []
while len(sisa) > 0:
    top = ""
    best = -1
    for k, v in sisa.items():
        if v > best:
            best = v
            top = k
    urutan.append(top)
    del sisa[top]
print(urutan)
print(len(nilai))
`),
      options: ["['Budi', 'Citra', 'Ani']\n3", "['Budi', 'Citra', 'Ani']\n0", "['Ani', 'Citra', 'Budi']\n3", "['Ani', 'Budi', 'Citra']\n3"],
      explanation: "Urutannya dari tertinggi: Budi, Citra, Ani. nilai tidak berubah karena yang dihapus adalah salinannya.",
    },
    {
      kind: "output",
      code: py(`
skor = {"A": 3, "B": 8, "C": 8}
top = ""
best = -1
for k, v in skor.items():
    if v > best:
        best = v
        top = k
print(top)
`),
      options: ["B", "C", "A", "8"],
      explanation: "C tidak lebih besar dari 8 (hanya sama), jadi yang pertama ditemukan, B, tetap dipilih.",
    },
    {
      kind: "typed",
      code: py(`
urutan = ["Sari", "Dewi", "Rina", "Budi"]
nama = input()
print(urutan.index(nama) + 1, "dari", len(urutan))
`),
      stdin: "Rina\n",
      explanation: "Indeks Rina 2, jadi peringkat 3 dari 4.",
    },
    {
      kind: "error",
      code: py(`
skor = {"A": 5, "B": 9}
top = ""
best = -1
while len(skor) > 0:
    for k, v in skor.items():
        if v > best:
            best = v
            top = k
    del skor[top]
`),
      options: ["KeyError", "IndexError", "NameError", "TypeError"],
      explanation: "best tidak diatur ulang. Di putaran kedua tidak ada yang lebih dari 9, top masih \"B\", dan B sudah dihapus: `KeyError`.",
    },
    {
      kind: "vars",
      code: py(`
asli = {"A": 1, "B": 2, "C": 3}
salin = {}
for k, v in asli.items():
    salin[k] = v
del salin["A"]
sama = asli
del sama["C"]
a = len(asli)
s = len(salin)
`),
      vars: ["a", "s"],
      explanation: "Menghapus dari salin tidak mengubah asli. Tapi sama adalah asli itu sendiri, jadi C hilang dari asli. Sisa 2 di asli, dan salin juga 2 (B dan C).",
    },
    {
      kind: "mistake",
      prompt: "Program ini seharusnya menampilkan `['B', 'A']` lalu `{'A': 5, 'B': 9}`. Satu baris salah. Baris yang mana?",
      code: py(`
skor = {"A": 5, "B": 9}
sisa = skor
urutan = []
while len(sisa) > 0:
    top = ""
    for k in sisa:
        if top == "" or sisa[k] > sisa[top]:
            top = k
    urutan.append(top)
    del sisa[top]
print(urutan)
print(skor)
`),
      wrongLine: 2,
      fixed: "sisa = dict(skor)",
      explanation: "`sisa = skor` bukan salinan, jadi skor ikut kosong. Salin isinya ke dictionary baru.",
    },
    {
      kind: "choice",
      prompt: "Kenapa `top = \"\"` dan `best = -1` ditulis di dalam `while`, bukan sebelumnya?",
      options: [
        "Supaya setiap putaran mencari juara baru dari yang tersisa",
        "Supaya program lebih cepat",
        "Karena variabel tidak boleh dibuat di luar loop",
        "Supaya juaranya tidak terhapus",
      ],
      answer: 0,
      explanation: "Kalau tidak diatur ulang, best masih berisi nilai juara sebelumnya, dan tidak ada sisa yang lebih besar darinya.",
    },
    {
      kind: "multi",
      prompt: "Pilih semua cara yang membuat `b` menjadi salinan baru dari dictionary `a`, sehingga menghapus dari `b` tidak mengubah `a`.",
      options: [
        "`b = {}` lalu `for k, v in a.items(): b[k] = v`",
        "`b = a`",
        "`b = dict(a)`",
        "`b = a.copy()`",
      ],
      answer: [0, 2, 3],
      explanation: "Loop, `dict(a)` dan `a.copy()` membuat dictionary baru. `b = a` hanya memberi nama kedua.",
    },
    {
      kind: "order",
      prompt: "Susun barisnya supaya output-nya:\n\n```text\n1 Sari\n2 Dewi\n3 Budi\nBudi: 3\n```",
      lines: ['urutan = ["Sari", "Dewi", "Budi"]', "for i in range(len(urutan)):", "    print(i + 1, urutan[i])", 'print("Budi:", urutan.index("Budi") + 1)'],
      distractors: ["    print(i, urutan[i])"],
      explanation: "Nomor peringkat selalu indeks + 1, baik di dalam loop maupun dengan index().",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `urutkan(skor)` yang mengembalikan list kunci dari nilai tertinggi ke terendah (kalau sama, yang lebih dulu muncul di depan), tanpa `sorted()` atau `.sort()`. Dictionary `skor` tidak boleh berubah. Contoh: `print(urutkan({\"A\": 70, \"B\": 90, \"C\": 80}))` menampilkan `['B', 'C', 'A']`.",
      starter: py(`
def urutkan(skor):
    return []
`) + "\n",
      solution: py(`
def urutkan(skor):
    sisa = {}
    for k, v in skor.items():
        sisa[k] = v
    urutan = []
    while len(sisa) > 0:
        top = ""
        best = -1
        for k, v in sisa.items():
            if v > best:
                best = v
                top = k
        urutan.append(top)
        del sisa[top]
    return urutan
`),
      tests: [
        { call: 'print(urutkan({"A": 70, "B": 90, "C": 80}))' },
        { call: 'd = {"x": 1, "y": 2}\nurutkan(d)\nprint(d)' },
        { call: 'print(urutkan({"P": 50, "Q": 50, "R": 60}))' },
        { call: 'print(urutkan({}))', hidden: true },
      ],
      explanation: "Salin dulu, lalu pilih juara berulang kali. Pakai `>` (bukan `>=`) supaya yang lebih dulu muncul menang kalau nilainya sama.",
    },
    {
      kind: "write",
      prompt: "Buat fungsi `peringkat(urutan, nama)` yang mengembalikan teks seperti `Dewi: 2 dari 5`, dengan nomor peringkat dari posisi nama di list `urutan`. Contoh: `print(peringkat([\"Sari\", \"Dewi\"], \"Dewi\"))` menampilkan `Dewi: 2 dari 2`.",
      starter: py(`
def peringkat(urutan, nama):
    return ""
`) + "\n",
      solution: py(`
def peringkat(urutan, nama):
    return f"{nama}: {urutan.index(nama) + 1} dari {len(urutan)}"
`),
      tests: [
        { call: 'print(peringkat(["Sari", "Dewi"], "Dewi"))' },
        { call: 'print(peringkat(["A", "B", "C", "D", "E"], "A"))' },
        { call: 'print(peringkat(["A", "B", "C", "D", "E"], "E"))', hidden: true },
      ],
      explanation: "`urutan.index(nama) + 1` memberi nomornya, dan `len(urutan)` banyaknya siswa.",
    },
    {
      kind: "fix",
      prompt: "Fungsi `juara(skor)` seharusnya mengembalikan list kunci dari nilai tertinggi ke terendah. Contoh `print(juara({\"A\": 5, \"B\": 9}))` menampilkan `['B', 'A']`, tapi fungsinya error. Perbaiki.",
      starter: py(`
def juara(skor):
    sisa = dict(skor)
    urutan = []
    top = ""
    best = -1
    while len(sisa) > 0:
        for k, v in sisa.items():
            if v > best:
                best = v
                top = k
        urutan.append(top)
        del sisa[top]
    return urutan
`) + "\n",
      solution: py(`
def juara(skor):
    sisa = dict(skor)
    urutan = []
    while len(sisa) > 0:
        top = ""
        best = -1
        for k, v in sisa.items():
            if v > best:
                best = v
                top = k
        urutan.append(top)
        del sisa[top]
    return urutan
`),
      tests: [{ call: 'print(juara({"A": 5, "B": 9}))' }, { call: 'print(juara({"x": 3, "y": 1, "z": 2}))' }],
      explanation: "`top` dan `best` harus diatur ulang di setiap putaran, jadi pindahkan keduanya ke dalam `while`.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Chapter

export const PYTHON_BAB11: PyChapter = {
  chapterTitle: "Bab 11: Proyek Akhir",
  lessons: [L1_PAIR, L2_PAIR, L3_PAIR],
};
