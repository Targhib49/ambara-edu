/**
 * Matematika SMP Kelas 7 — tests for Bab 1: Bilangan Bulat (format: math-tests-types.ts).
 * 20 questions each come from the archived Bab 1 tests; the rest are new, and
 * every new answer was computed in Python (scratch generator b1.py).
 */
import type { Question } from "./math-types";
import { challengeTest, normalTest, reuse, type TestContent } from "./math-tests-types";
import { CHAPTER_QUIZZES as OLD } from "./math-bab1-chapter";

const NORMAL_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan bulat yang terletak tepat di tengah-tengah −9 dan 5 pada garis bilangan adalah…",
  "options": [
   "−2",
   "2",
   "−7",
   "−4"
  ],
  "answer": "A",
  "explanation": "Jaraknya 5 − (−9) = 14, setengahnya 7. −9 + 7 = −2."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Urutan dari yang terkecil: −15, 4, −2, 0, −8 adalah…",
  "options": [
   "−15, −8, −2, 0, 4",
   "−2, −8, −15, 0, 4",
   "0, −2, −8, −15, 4",
   "−15, −2, −8, 0, 4"
  ],
  "answer": "A",
  "explanation": "Makin jauh di kiri nol, makin kecil: −15 < −8 < −2 < 0 < 4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada berapa bilangan bulat di antara −7 dan 3 (−7 dan 3 tidak ikut dihitung)?",
  "answer": 9,
  "explanation": "Bilangannya −6, −5, …, 2: ada 9 bilangan."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Lawan dari bilangan −(−12) adalah…",
  "options": [
   "−12",
   "12",
   "0",
   "−(−12)"
  ],
  "answer": "A",
  "explanation": "−(−12) = 12, dan lawan dari 12 adalah −12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kota A bersuhu −3 °C dan kota B bersuhu −11 °C. Pernyataan yang benar adalah…",
  "options": [
   "Kota A lebih hangat 8 derajat",
   "Kota B lebih hangat 8 derajat",
   "Kota A lebih hangat 14 derajat",
   "Kedua kota sama dinginnya"
  ],
  "answer": "A",
  "explanation": "−3 − (−11) = 8, dan −3 > −11, jadi A lebih hangat 8 derajat."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: −23 + 15 − 9 Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -17,
  "explanation": "−23 + 15 = −8, lalu −8 − 9 = −17."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 12 − (−8) + (−25) Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -5,
  "explanation": "12 + 8 = 20, lalu 20 − 25 = −5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Lift berada di lantai −2 (basement). Lift naik 9 lantai, lalu turun 4 lantai. Di lantai berapa lift sekarang?",
  "answer": 3,
  "explanation": "−2 + 9 − 4 = 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Puncak gunung setinggi 1.250 m di atas permukaan laut, dasar sebuah palung 380 m di bawah permukaan laut. Berapa meter selisih ketinggian keduanya?",
  "answer": 1630,
  "explanation": "1.250 − (−380) = 1.630 m."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Nilai dari −(−6) − 6 + (−6) adalah…",
  "options": [
   "−6",
   "6",
   "−18",
   "0"
  ],
  "answer": "A",
  "explanation": "−(−6) = 6. 6 − 6 = 0, lalu 0 + (−6) = −6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−12) × 5 : (−3)",
  "answer": 20,
  "explanation": "(−12) × 5 = −60, lalu −60 : (−3) = 20."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 7 − 3 × (−4) + 20 : (−5)",
  "answer": 15,
  "explanation": "Kali-bagi dulu: 3 × (−4) = −12 dan 20 : (−5) = −4. 7 − (−12) + (−4) = 15."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−2) × (−3) × (−5) × 2 Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -60,
  "explanation": "Tiga faktor negatif, hasilnya negatif: 2 × 3 × 5 × 2 = 60, jadi −60."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika p × (−6) = 42, maka p adalah…",
  "options": [
   "−7",
   "7",
   "−36",
   "48"
  ],
  "answer": "A",
  "explanation": "p = 42 : (−6) = −7."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Suhu sebuah ruang pendingin turun 4 °C setiap jam, dari 10 °C. Berapa suhunya setelah 6 jam (dalam °C)? Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -14,
  "explanation": "10 + 6 × (−4) = 10 − 24 = −14."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Faktorisasi prima dari 84 adalah…",
  "options": [
   "2² × 3 × 7",
   "2 × 42",
   "2² × 21",
   "4 × 3 × 7"
  ],
  "answer": "A",
  "explanation": "84 = 2 × 2 × 3 × 7 = 2² × 3 × 7. Bentuk lain masih memuat faktor yang bukan prima."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada berapa banyak faktor positif dari 60?",
  "answer": 12,
  "explanation": "60 = 2² × 3 × 5, banyak faktor (2+1)(1+1)(1+1) = 12."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada berapa banyak bilangan prima di antara 20 dan 40?",
  "answer": 4,
  "explanation": "23, 29, 31, 37: ada 4."
 },
 {
  "type": "MULTI_SELECT",
  "points": 2,
  "prompt": "Pilih SEMUA bilangan yang merupakan faktor dari 72.",
  "options": [
   "8",
   "18",
   "12",
   "16"
  ],
  "answer": [
   "A",
   "B",
   "C"
  ],
  "explanation": "72 : 8 = 9, 72 : 18 = 4, 72 : 12 = 6. 72 : 16 = 4,5, jadi 16 bukan faktor."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan 2³ × 3 × 5 sama dengan…",
  "options": [
   "120",
   "30",
   "90",
   "240"
  ],
  "answer": "A",
  "explanation": "8 × 3 × 5 = 120."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tentukan FPB dari 54 dan 90.",
  "answer": 18,
  "explanation": "54 = 2 × 3³, 90 = 2 × 3² × 5. FPB = 2 × 3² = 18."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tentukan KPK dari 8, 12, dan 18.",
  "answer": 72,
  "explanation": "8 = 2³, 12 = 2² × 3, 18 = 2 × 3². KPK = 2³ × 3² = 72."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pak Hadi punya 48 bibit cabai dan 60 bibit tomat. Ia menanamnya dalam beberapa baris; setiap baris berisi jumlah bibit cabai yang sama dan jumlah bibit tomat yang sama, tanpa sisa. Paling banyak berapa baris yang bisa ia buat?",
  "answer": 12,
  "explanation": "Banyak baris harus membagi 48 dan 60, sebanyak mungkin: FPB(48, 60) = 12."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ani les renang setiap 4 hari dan Beni setiap 6 hari. Mereka les bersama pada tanggal 3. Pada tanggal berapa (di bulan yang sama, bulan 30 hari) mereka les bersama lagi untuk pertama kali?",
  "answer": 15,
  "explanation": "KPK(4, 6) = 12 hari. 3 + 12 = tanggal 15."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika FPB dua bilangan adalah 6 dan KPK-nya 72, sedangkan salah satu bilangan 18, bilangan yang lain adalah…",
  "options": [
   "24",
   "12",
   "36",
   "54"
  ],
  "answer": "A",
  "explanation": "FPB × KPK = hasil kali kedua bilangan: 6 × 72 = 432, dan 432 : 18 = 24."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−3)⁴ − 2⁵",
  "answer": 49,
  "explanation": "(−3)⁴ = 81 (pangkat genap, positif) dan 2⁵ = 32. 81 − 32 = 49."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil dari −2⁴ + (−2)⁴ adalah…",
  "options": [
   "0",
   "32",
   "−32",
   "16"
  ],
  "answer": "A",
  "explanation": "−2⁴ = −16 (pangkat dulu, baru tanda minus), (−2)⁴ = 16. Jumlahnya 0."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa sisa pembagian 100 oleh 7?",
  "answer": 2,
  "explanation": "7 × 14 = 98, sisa 100 − 98 = 2."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hari ini hari Senin. Hari apakah 100 hari lagi?",
  "options": [
   "Rabu",
   "Selasa",
   "Kamis",
   "Senin"
  ],
  "answer": "A",
  "explanation": "100 = 7 × 14 + 2, jadi maju 2 hari dari Senin: Rabu."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran dari kode Python print(23 // 4, 23 % 4) ?",
  "options": [
   "5 3",
   "5.75 3",
   "3 5",
   "6 1"
  ],
  "answer": "A",
  "explanation": "23 = 4 × 5 + 3: hasil bagi bulat 5 dan sisa 3."
 }
];

const CHALLENGE_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jumlah lima bilangan bulat berurutan adalah −35. Berapakah bilangan terkecil? Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -9,
  "explanation": "Bilangan tengah = −35 : 5 = −7, jadi bilangannya −9, −8, −7, −6, −5. Terkecil −9."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 1 − 2 + 3 − 4 + 5 − 6 + … + 99 − 100 Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -50,
  "explanation": "Pasangkan: (1 − 2) + (3 − 4) + … ada 50 pasang, masing-masing −1. Hasilnya −50."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−1) + (−2) + (−3) + … + (−20) Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -210,
  "explanation": "1 + 2 + … + 20 = 20 × 21 : 2 = 210, jadi hasilnya −210."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dalam ujian 40 soal, jawaban benar +3, salah −1, kosong 0. Dewi menjawab 34 soal dan mendapat nilai 82. Berapa soal yang ia jawab benar?",
  "answer": 29,
  "explanation": "Misal benar b: 3b − (34 − b) = 82, jadi 4b = 116 dan b = 29."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Suhu di puncak gunung turun 6 °C setiap naik 1.000 m. Di kaki gunung (ketinggian 0 m) suhunya 24 °C. Berapa suhu di ketinggian 5.500 m (dalam °C)? Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -9,
  "explanation": "Turun 5,5 × 6 = 33 derajat. 24 − 33 = −9 °C."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika a < 0 dan b > 0, manakah yang PASTI negatif?",
  "options": [
   "a × b",
   "a + b",
   "a − b + 2b",
   "b − a"
  ],
  "answer": "A",
  "explanation": "Negatif kali positif selalu negatif. a + b bisa positif (a = −1, b = 5); b − a selalu positif; a − b + 2b = a + b."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika a, b, c bilangan bulat dengan a × b < 0 dan b × c > 0, manakah yang PASTI benar?",
  "options": [
   "a × c < 0",
   "a × c > 0",
   "a + c = 0",
   "b < 0"
  ],
  "answer": "A",
  "explanation": "b × c > 0 berarti b dan c bertanda sama; a × b < 0 berarti a bertanda lain dari b, jadi juga lain dari c: a × c < 0."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−4) × [(−3) + 5 × (−2)] − (−24) : (−8)",
  "answer": 49,
  "explanation": "Dalam kurung: −3 + (−10) = −13. (−4) × (−13) = 52. (−24) : (−8) = 3. 52 − 3 = 49."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa banyak bilangan bulat n sehingga 12 : n juga bilangan bulat? (Ingat, n boleh negatif.)",
  "answer": 12,
  "explanation": "12 punya 6 faktor positif: 1, 2, 3, 4, 6, 12. Lawannya juga membagi 12, jadi ada 12 bilangan."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bilangan asli terkecil yang memiliki tepat 6 faktor positif adalah…",
  "answer": 12,
  "explanation": "Bentuknya p⁵ atau p² × q. Terkecil: 2² × 3 = 12."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa banyak faktor positif dari 2⁴ × 3² × 5?",
  "answer": 30,
  "explanation": "(4+1)(2+1)(1+1) = 30."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada berapa bilangan dari 1 sampai 100 yang habis dibagi 6 tetapi tidak habis dibagi 4?",
  "answer": 8,
  "explanation": "Kelipatan 6: 16 bilangan. Yang juga kelipatan 4 adalah kelipatan 12: 8 bilangan. 16 − 8 = 8."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bilangan terkecil lebih dari 1 yang jika dibagi 4, 6, atau 9 selalu bersisa 1 adalah…",
  "answer": 37,
  "explanation": "Bilangan itu dikurangi 1 habis dibagi 4, 6, dan 9. KPK = 36, jadi bilangannya 37."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tiga lampu menyala setiap 12, 15, dan 20 menit. Ketiganya menyala bersama pukul 08.00. Berapa kali ketiganya menyala bersama dari pukul 08.00 sampai pukul 14.00 (kedua waktu ikut dihitung)?",
  "answer": 7,
  "explanation": "KPK = 60 menit, jadi bersama setiap jam: 08.00, 09.00, …, 14.00, ada 7 kali."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Lantai berukuran 360 cm × 420 cm akan ditutup ubin persegi sebesar mungkin yang sama ukurannya, tanpa dipotong. Berapa banyak ubin yang diperlukan?",
  "answer": 42,
  "explanation": "Sisi ubin = FPB(360, 420) = 60 cm. Banyak ubin (360 : 60) × (420 : 60) = 6 × 7 = 42."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "FPB(a, b) = 12 dan KPK(a, b) = 180, dengan a < b dan keduanya bukan 12. Pasangan (a, b) yang mungkin adalah…",
  "options": [
   "(36, 60)",
   "(12, 180)",
   "(24, 90)",
   "(30, 72)"
  ],
  "answer": "A",
  "explanation": "a × b = 12 × 180 = 2.160. 36 × 60 = 2.160, FPB(36, 60) = 12. (24, 90) punya FPB 6, (30, 72) FPB 6, dan (12, 180) memuat 12."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapakah angka satuan dari 2²⁰²⁶?",
  "answer": 4,
  "explanation": "Angka satuan 2ⁿ berulang 2, 4, 8, 6 (setiap 4). 2026 = 4 × 506 + 2, jadi seperti 2²: angka satuannya 4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapakah sisa pembagian 3¹⁰⁰ oleh 5?",
  "answer": 1,
  "explanation": "Sisa 3ⁿ oleh 5 berulang 3, 4, 2, 1. 100 habis dibagi 4, jadi sisanya 1."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−1)¹ + (−1)² + (−1)³ + … + (−1)⁹⁹ Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -1,
  "explanation": "Setiap pasangan (−1) + 1 = 0; ada 49 pasang dan satu (−1)⁹⁹ = −1 tersisa. Hasilnya −1."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang nilainya paling besar?",
  "options": [
   "2⁶",
   "6²",
   "3³",
   "4³ : 2³"
  ],
  "answer": "A",
  "explanation": "2⁶ = 64, 6² = 36, 3³ = 27, 4³ : 2³ = 64 : 8 = 8."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 2⁵ × 2³ : 2⁶",
  "answer": 4,
  "explanation": "2⁵ × 2³ = 2⁸, lalu 2⁸ : 2⁶ = 2² = 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   x = -20   lalu   print(x // 6, x % 6)",
  "options": [
   "-4 4",
   "-3 -2",
   "-3 2",
   "-4 -4"
  ],
  "answer": "A",
  "explanation": "Python membulatkan ke bawah: −20 // 6 = −4, dan −20 − 6 × (−4) = 4. Sisanya 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode Python   total = 0   for k in range(1, 11): total = total + (-1) ** k * k   lalu print(total). Keluarannya…",
  "options": [
   "5",
   "-5",
   "55",
   "0"
  ],
  "answer": "A",
  "explanation": "−1 + 2 − 3 + 4 − … + 10: lima pasang (−k + (k+1)) = 1 masing-masing, total 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah bilangan jika dibagi 5 bersisa 3 dan jika dibagi 7 bersisa 2. Bilangan asli terkecil yang memenuhi adalah…",
  "answer": 23,
  "explanation": "Coba yang bersisa 2 jika dibagi 7: 2, 9, 16, 23. 23 : 5 bersisa 3. Jadi 23."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hari ini hari Selasa. Hari apakah 1.000 hari lagi?",
  "options": [
   "Senin",
   "Selasa",
   "Rabu",
   "Minggu"
  ],
  "answer": "A",
  "explanation": "1.000 = 7 × 142 + 6, jadi maju 6 hari dari Selasa: Senin."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Saldo tabungan Rina mula-mula −Rp15.000 (berutang ke kakaknya). Ia menabung Rp8.000 setiap minggu selama 6 minggu, lalu membayar buku Rp12.000. Kerjakan langkah demi langkah (tulis angka tanpa titik ribuan, negatif dengan tanda minus).",
  "steps": [
   {
    "prompt": "Total tabungan 6 minggu",
    "answer": "48000"
   },
   {
    "prompt": "Saldo setelah 6 minggu",
    "answer": "33000"
   },
   {
    "prompt": "Saldo akhir setelah membeli buku",
    "answer": "21000"
   }
  ],
  "explanation": "8.000 × 6 = 48.000. −15.000 + 48.000 = 33.000. 33.000 − 12.000 = 21.000."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Tentukan FPB dan KPK dari 84 dan 120 dengan faktorisasi prima, langkah demi langkah.",
  "steps": [
   {
    "prompt": "Pangkat 2 pada faktorisasi prima 120",
    "answer": "3"
   },
   {
    "prompt": "FPB",
    "answer": "12"
   },
   {
    "prompt": "KPK",
    "answer": "840"
   }
  ],
  "explanation": "84 = 2² × 3 × 7 dan 120 = 2³ × 3 × 5. FPB = 2² × 3 = 12, KPK = 2³ × 3 × 5 × 7 = 840."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Tono menghitung −3² + (−2)³ × (−1). Di baris mana ia pertama kali salah?",
  "lines": [
   "−3² + (−2)³ × (−1)",
   "= 9 + (−2)³ × (−1)",
   "= 9 + (−8) × (−1)",
   "= 9 + 8 = 17"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "−3² berarti −(3²) = −9, bukan 9. Hasil yang benar −9 + 8 = −1."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Lia mencari FPB dari 36 dan 54. Di baris mana ia pertama kali salah?",
  "lines": [
   "36 = 2² × 3²",
   "54 = 2 × 3³",
   "FPB = 2² × 3³",
   "FPB = 108"
  ],
  "wrongIndex": 2,
  "correction": "",
  "explanation": "FPB memakai pangkat terkecil dari faktor yang sama: 2 × 3² = 18. Pangkat terbesar itu untuk KPK."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 123 × 99 − 123 × (−1)",
  "answer": 12300,
  "explanation": "123 × (99 + 1) = 123 × 100 = 12.300."
 }
];

export const TESTS_BAB1: TestContent = {
  chapterTitle: "Bab 1:",
  quizzes: [
    normalTest("Ujian Bab 1 — Bilangan Bulat", [
      ...reuse(OLD, "Try Out Standar — Bab 1: Bilangan Bulat", [0, 1, 2, 3, 5, 7, 8, 9, 11, 13, 14, 15, 16, 17, 18, 20, 22, 23]),
      ...reuse(OLD, "Latihan Penguasaan — Bab 1: Bilangan Bulat", [5, 9]),
      ...NORMAL_NEW,
    ]),
    challengeTest("Ujian Tantangan Bab 1 — Bilangan Bulat", [
      ...reuse(OLD, "Try Out Pengayaan — Bab 1: Bilangan Bulat", [3, 5, 6, 11, 13, 14, 16, 17, 18, 19]),
      ...reuse(OLD, "Ujian — Bab 1: Bilangan Bulat", [3, 5, 7, 11, 13, 14, 15, 16, 17, 19]),
      ...CHALLENGE_NEW,
    ]),
  ],
};
