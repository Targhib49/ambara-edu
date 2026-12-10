/**
 * Basic Python — Ujian Akhir (end-of-course final), built by
 * scripts/setup-python-final.ts into its own last chapter.
 *
 * LeetCode-style, as Targhib asked (2026-12-04): every problem is a function
 * the student writes, checked by calling it (`call` tests, some hidden).
 * A problem scores points × the share of its tests passed, so partial
 * solutions earn partial credit; nothing is minus-scored.
 *
 *   1–7   standalone problems, easy → hard, across Bab 3–10
 *   8–10  "Kantin Sekolah", a small project in three steps (the guided-project
 *         half of the mix). Each step's starter already holds a working
 *         version of the step before, so a miss early costs only that step.
 *
 * Only what the course teaches: no tuples, no list +, no key=, no recursion.
 */
import { py } from "./python-stepwise";
import type { PyQuestion } from "./python-quiz";

export const FINAL_CHAPTER = "Ujian Akhir Basic Python";
export const FINAL_TITLE = "Ujian Akhir — Basic Python";
export const FINAL_POINTS = 10;
export const FINAL_SETTINGS = { style: "EXAM", timeLimitMinutes: 120, maxAttempts: 1, randomizeQuestionOrder: false } as const;

const FN = "Cukup tulis fungsinya: programmu diuji dengan memanggilnya, termasuk beberapa tes tersembunyi.";

/** Problems 8–10 share this menu and these orders. */
const BACA_PESANAN = py(`
def baca_pesanan(baris):
    p = baris.split(":")
    return {"nama": p[0], "menu": p[1], "jumlah": int(p[2])}
`);
const TOTAL_PER_SISWA = py(`
def total_per_siswa(daftar, harga):
    total = {}
    for baris in daftar:
        p = baca_pesanan(baris)
        bayar = harga[p["menu"]] * p["jumlah"]
        total[p["nama"]] = total.get(p["nama"], 0) + bayar
    return total
`);
const HARGA = '{"roti": 3000, "susu": 5000, "nasi": 8000}';
const PESANAN = '["Ani:roti:2", "Budi:nasi:1", "Ani:susu:1", "Citra:roti:1"]';

export const FINAL: PyQuestion[] = [
  // 1 — Bab 3, 6
  {
    kind: "write",
    prompt: `1. Jumlah digit\n\nBuat fungsi \`jumlah_digit(n)\` yang mengembalikan jumlah semua angka (digit) dari bilangan bulat \`n\` (n ≥ 0).\n\n\`\`\`text\njumlah_digit(4096)  → 19\njumlah_digit(7)     → 7\njumlah_digit(0)     → 0\n\`\`\`\n\n${FN}`,
    starter: py(`
def jumlah_digit(n):
    pass
`) + "\n",
    solution: py(`
def jumlah_digit(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
`),
    tests: [
      { call: "print(jumlah_digit(4096))" },
      { call: "print(jumlah_digit(7))" },
      { call: "print(jumlah_digit(0))" },
      { call: "print(jumlah_digit(99999))", hidden: true },
      { call: "print(jumlah_digit(1000001))", hidden: true },
    ],
    explanation: "Ambil angka terakhir dengan `% 10`, buang dengan `//= 10`, ulangi selama n > 0. Untuk n = 0 loop tidak jalan, jadi hasilnya 0.",
  },
  // 2 — Bab 5, 6, 8
  {
    kind: "write",
    prompt: `2. FizzBuzz\n\nBuat fungsi \`fizzbuzz(n)\` yang mengembalikan list berisi teks untuk setiap bilangan 1 sampai n:\n\n- \`"FizzBuzz"\` kalau habis dibagi 3 dan 5,\n- \`"Fizz"\` kalau habis dibagi 3,\n- \`"Buzz"\` kalau habis dibagi 5,\n- selain itu bilangannya sendiri sebagai teks.\n\n\`\`\`text\nfizzbuzz(5)  → ['1', '2', 'Fizz', '4', 'Buzz']\n\`\`\`\n\n${FN}`,
    starter: py(`
def fizzbuzz(n):
    pass
`) + "\n",
    solution: py(`
def fizzbuzz(n):
    hasil = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            hasil.append("FizzBuzz")
        elif i % 3 == 0:
            hasil.append("Fizz")
        elif i % 5 == 0:
            hasil.append("Buzz")
        else:
            hasil.append(str(i))
    return hasil
`),
    tests: [
      { call: "print(fizzbuzz(5))" },
      { call: "print(fizzbuzz(1))" },
      { call: "print(fizzbuzz(15)[-1], len(fizzbuzz(15)))" },
      { call: "print(fizzbuzz(30)[9:15])", hidden: true },
      { call: "print(fizzbuzz(0))", hidden: true },
    ],
    explanation: "Periksa 15 (3 dan 5) lebih dulu. Kalau `% 3` duluan, 15 berhenti di Fizz.",
  },
  // 3 — Bab 7
  {
    kind: "write",
    prompt: `3. Kompres teks\n\nBuat fungsi \`kompres(teks)\` yang meringkas huruf yang berulang berturut-turut menjadi huruf itu diikuti banyaknya.\n\n\`\`\`text\nkompres("aaabcc")  → "a3b1c2"\nkompres("abc")     → "a1b1c1"\nkompres("")        → ""\n\`\`\`\n\nHuruf yang sama tapi tidak berturut-turut dihitung terpisah: \`kompres("aba")\` → \`"a1b1a1"\`.\n\n${FN}`,
    starter: py(`
def kompres(teks):
    pass
`) + "\n",
    solution: py(`
def kompres(teks):
    if teks == "":
        return ""
    hasil = ""
    huruf = teks[0]
    jumlah = 0
    for h in teks:
        if h == huruf:
            jumlah += 1
        else:
            hasil += huruf + str(jumlah)
            huruf = h
            jumlah = 1
    return hasil + huruf + str(jumlah)
`),
    tests: [
      { call: 'print(kompres("aaabcc"))' },
      { call: 'print(kompres("abc"))' },
      { call: 'print(kompres("") + "|")' },
      { call: 'print(kompres("aba"))', hidden: true },
      { call: 'print(kompres("zzzzzzzzzzzz"))', hidden: true },
    ],
    explanation: "Simpan huruf yang sedang dihitung dan banyaknya. Saat bertemu huruf lain, tulis pasangan itu dan mulai hitungan baru. Jangan lupa pasangan terakhir setelah loop.",
  },
  // 4 — Bab 6, 8
  {
    kind: "write",
    prompt: `4. Dua bilangan\n\nBuat fungsi \`dua_jumlah(angka, target)\` yang mencari dua posisi berbeda \`i < j\` dengan \`angka[i] + angka[j] == target\`, lalu mengembalikan \`[i, j]\`. Kalau ada beberapa pasangan, kembalikan yang \`i\`-nya paling kecil, lalu \`j\`-nya paling kecil. Kalau tidak ada, kembalikan \`[]\`.\n\n\`\`\`text\ndua_jumlah([2, 7, 11, 15], 9)  → [0, 1]\ndua_jumlah([3, 2, 4], 6)       → [1, 2]\ndua_jumlah([1, 2], 10)         → []\n\`\`\`\n\n${FN}`,
    starter: py(`
def dua_jumlah(angka, target):
    pass
`) + "\n",
    solution: py(`
def dua_jumlah(angka, target):
    for i in range(len(angka)):
        for j in range(i + 1, len(angka)):
            if angka[i] + angka[j] == target:
                return [i, j]
    return []
`),
    tests: [
      { call: "print(dua_jumlah([2, 7, 11, 15], 9))" },
      { call: "print(dua_jumlah([3, 2, 4], 6))" },
      { call: "print(dua_jumlah([1, 2], 10))" },
      { call: "print(dua_jumlah([3, 3], 6))", hidden: true },
      { call: "print(dua_jumlah([5, 1, 4, 2, 3], 5))", hidden: true },
    ],
    explanation: "Dua loop bersarang: j mulai dari `i + 1`, supaya tidak memakai posisi yang sama dua kali. `return` begitu pasangan pertama ditemukan.",
  },
  // 5 — Bab 7, 9
  {
    kind: "write",
    prompt: `5. Anagram\n\nDua kata adalah *anagram* kalau hurufnya sama persis, hanya urutannya berbeda. Buat fungsi \`anagram(a, b)\` yang mengembalikan \`True\` atau \`False\`. Abaikan spasi dan besar-kecil huruf.\n\n\`\`\`text\nanagram("Kasur", "rusak")          → True\nanagram("dua", "duda")             → False\nanagram("Kata Benda", "Data Bekan") → True\n\`\`\`\n\n${FN}`,
    starter: py(`
def anagram(a, b):
    pass
`) + "\n",
    solution: py(`
def hitung(teks):
    d = {}
    for h in teks.lower():
        if h != " ":
            d[h] = d.get(h, 0) + 1
    return d

def anagram(a, b):
    return hitung(a) == hitung(b)
`),
    tests: [
      { call: 'print(anagram("Kasur", "rusak"))' },
      { call: 'print(anagram("dua", "duda"))' },
      { call: 'print(anagram("Kata Benda", "Data Bekan"))' },
      { call: 'print(anagram("aab", "abb"))', hidden: true },
      { call: 'print(anagram("", "  "), anagram("a", "A "))', hidden: true },
    ],
    explanation: "Hitung setiap huruf di kedua kata (tanpa spasi, dalam huruf kecil), lalu bandingkan kedua dictionary. Cara lain: bandingkan `sorted(list(...))` dari kedua kata.",
  },
  // 6 — Bab 8
  {
    kind: "write",
    prompt: `6. Gabung dua list urut\n\nBuat fungsi \`gabung(a, b)\` yang menerima dua list angka yang sudah urut dari kecil, lalu mengembalikan satu list baru yang berisi semua isinya, juga urut. Jangan pakai \`sort()\` atau \`sorted()\`: ambil yang lebih kecil dari depan kedua list, satu per satu.\n\n\`\`\`text\ngabung([1, 4, 9], [2, 3, 10])  → [1, 2, 3, 4, 9, 10]\ngabung([], [5, 6])             → [5, 6]\n\`\`\`\n\n${FN}`,
    starter: py(`
def gabung(a, b):
    pass
`) + "\n",
    solution: py(`
def gabung(a, b):
    hasil = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            hasil.append(a[i])
            i += 1
        else:
            hasil.append(b[j])
            j += 1
    while i < len(a):
        hasil.append(a[i])
        i += 1
    while j < len(b):
        hasil.append(b[j])
        j += 1
    return hasil
`),
    tests: [
      { call: "print(gabung([1, 4, 9], [2, 3, 10]))" },
      { call: "print(gabung([], [5, 6]))" },
      { call: "print(gabung([1, 2, 3], []))" },
      { call: "print(gabung([2, 2, 5], [2, 6]))", hidden: true },
      { call: "print(gabung([7, 8, 9], [1, 2, 3]))", hidden: true },
    ],
    explanation: "Dua penunjuk i dan j. Ambil yang lebih kecil dan majukan penunjuknya. Setelah salah satu list habis, sisa list lainnya disalin ke belakang. (Tes hanya memeriksa hasilnya, tapi coba kerjakan tanpa `sort` sesuai soal.)",
  },
  // 7 — Bab 9
  {
    kind: "write",
    prompt: `7. Kelompok menurut panjang\n\nBuat fungsi \`kelompok(kata)\` yang menerima list kata dan mengembalikan dictionary: kuncinya panjang kata, nilainya list kata-kata dengan panjang itu (sesuai urutan aslinya). Kunci disusun sesuai urutan pertama kali muncul.\n\n\`\`\`text\nkelompok(["aku", "kamu", "dia", "kita"])\n→ {3: ['aku', 'dia'], 4: ['kamu', 'kita']}\n\`\`\`\n\n${FN}`,
    starter: py(`
def kelompok(kata):
    pass
`) + "\n",
    solution: py(`
def kelompok(kata):
    hasil = {}
    for k in kata:
        n = len(k)
        if n not in hasil:
            hasil[n] = []
        hasil[n].append(k)
    return hasil
`),
    tests: [
      { call: 'print(kelompok(["aku", "kamu", "dia", "kita"]))' },
      { call: "print(kelompok([]))" },
      { call: 'print(kelompok(["a"]))' },
      { call: 'print(kelompok(["python", "c", "go", "java", "r"]))', hidden: true },
    ],
    explanation: "Buat list kosong untuk panjang yang baru pertama kali muncul, lalu tambahkan katanya.",
  },
  // 8 — Kantin Sekolah, step 1
  {
    kind: "write",
    prompt: `8. Kantin Sekolah (1/3): membaca pesanan\n\nKantin mencatat setiap pesanan sebagai satu teks \`nama:menu:jumlah\`, misalnya \`"Ani:roti:2"\`.\n\nBuat fungsi \`baca_pesanan(baris)\` yang mengembalikan dictionary dengan kunci \`nama\`, \`menu\` dan \`jumlah\` (jumlah sebagai bilangan bulat).\n\n\`\`\`text\nbaca_pesanan("Ani:roti:2")  → {'nama': 'Ani', 'menu': 'roti', 'jumlah': 2}\n\`\`\`\n\n${FN}`,
    starter: py(`
def baca_pesanan(baris):
    pass
`) + "\n",
    solution: BACA_PESANAN,
    tests: [
      { call: 'print(baca_pesanan("Ani:roti:2"))' },
      { call: 'print(baca_pesanan("Budi:nasi:10")["jumlah"] + 1)' },
      { call: 'p = baca_pesanan("Citra:susu:3")\nprint(p["nama"], p["menu"], p["jumlah"] * 2)', hidden: true },
    ],
    explanation: "`split(\":\")` memecah teksnya menjadi tiga bagian. Ubah bagian ketiga dengan `int()`.",
  },
  // 9 — Kantin Sekolah, step 2
  {
    kind: "write",
    prompt: `9. Kantin Sekolah (2/3): total per siswa\n\nKode awal sudah berisi \`baca_pesanan\` yang benar. Buat fungsi \`total_per_siswa(daftar, harga)\`:\n\n- \`daftar\`: list teks pesanan, misalnya \`${PESANAN}\`\n- \`harga\`: dictionary harga menu, misalnya \`${HARGA}\`\n\nKembalikan dictionary nama → total yang harus dibayar, dengan nama sesuai urutan pertama kali muncul.\n\n\`\`\`text\ntotal_per_siswa(${PESANAN}, ${HARGA})\n→ {'Ani': 11000, 'Budi': 8000, 'Citra': 3000}\n\`\`\`\n\n${FN}`,
    starter: BACA_PESANAN + "\n\n" + py(`
def total_per_siswa(daftar, harga):
    pass
`) + "\n",
    solution: BACA_PESANAN + "\n\n" + TOTAL_PER_SISWA,
    tests: [
      { call: `print(total_per_siswa(${PESANAN}, ${HARGA}))` },
      { call: `print(total_per_siswa([], ${HARGA}))` },
      { call: `print(total_per_siswa(["Dodi:susu:3", "Dodi:susu:1"], ${HARGA}))` },
      { call: `print(total_per_siswa(["X:nasi:2", "Y:roti:5", "X:roti:1"], {"nasi": 7500, "roti": 2000}))`, hidden: true },
    ],
    explanation: "Untuk setiap baris: baca pesanannya, hitung harga × jumlah, lalu tambahkan ke total nama itu dengan `get(nama, 0)`.",
  },
  // 10 — Kantin Sekolah, step 3
  {
    kind: "write",
    prompt: `10. Kantin Sekolah (3/3): laporan\n\nKode awal sudah berisi \`baca_pesanan\` dan \`total_per_siswa\` yang benar. Buat fungsi \`laporan(daftar, harga)\` yang mengembalikan list baris laporan, dari total terbesar ke terkecil. Kalau totalnya sama, nama yang lebih dulu menurut abjad di atas. Setiap baris: nama rata kiri lebar 8, total rata kanan lebar 7.\n\n\`\`\`text\nfor b in laporan(${PESANAN}, ${HARGA}):\n    print(b)\n\nAni       11000\nBudi       8000\nCitra      3000\n\`\`\`\n\nPakai cara peringkat dari Bab 11: ambil yang terbesar, catat, hapus, ulangi.\n\n${FN}`,
    starter: BACA_PESANAN + "\n\n" + TOTAL_PER_SISWA + "\n\n" + py(`
def laporan(daftar, harga):
    pass
`) + "\n",
    solution: BACA_PESANAN + "\n\n" + TOTAL_PER_SISWA + "\n\n" + py(`
def laporan(daftar, harga):
    sisa = total_per_siswa(daftar, harga)
    baris = []
    while len(sisa) > 0:
        top = ""
        for nama in sorted(sisa.keys()):
            if top == "" or sisa[nama] > sisa[top]:
                top = nama
        baris.append(f"{top:<8}{sisa[top]:>7}")
        del sisa[top]
    return baris
`),
    tests: [
      { call: `for b in laporan(${PESANAN}, ${HARGA}):\n    print(b)` },
      { call: `print(laporan([], ${HARGA}))` },
      { call: `for b in laporan(["Zaki:roti:1", "Ari:roti:1", "Mia:nasi:1"], ${HARGA}):\n    print(b)` },
      { call: `for b in laporan(["B:susu:2", "C:nasi:1", "A:roti:3", "A:roti:1", "D:susu:1"], ${HARGA}):\n    print(b + "|")`, hidden: true },
    ],
    explanation: "Ambil total per siswa, lalu ulangi: cari nama dengan total terbesar, dengan melewati nama-namanya urut abjad dan memakai `>` supaya yang seri dimenangkan nama yang lebih dulu, tulis barisnya, hapus dari dictionary itu. Format `{nama:<8}{total:>7}`.",
  },
];
