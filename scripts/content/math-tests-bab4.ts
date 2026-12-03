/**
 * Matematika SMP Kelas 7 — tests for Bab 4: Bentuk Aljabar (format: math-tests-types.ts).
 * 44 new questions each plus one Uji pemahaman question per Sesi. Expressions
 * are never typed answers (the grader matches text exactly), so they are
 * multiple choice. Every new answer was computed or checked in Python (scratch generator b4.py).
 */
import type { Question } from "./math-types";
import { challengeTest, fromPairs, normalTest, type TestContent } from "./math-tests-types";
import { BAB4_PAIRS } from "./math-bab4-pairs";

const NORMAL_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pada bentuk aljabar 7x² − 4x + 9, koefisien dari x adalah…",
  "options": [
   "−4",
   "4",
   "7",
   "9"
  ],
  "answer": "A",
  "explanation": "Suku −4x punya koefisien −4 (tandanya ikut)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk aljabar 5a − 3b + 8 − a terdiri dari berapa suku?",
  "options": [
   "4",
   "3",
   "2",
   "5"
  ],
  "answer": "A",
  "explanation": "Sukunya 5a, −3b, 8, dan −a: ada 4 suku (sebelum disederhanakan)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Konstanta pada bentuk 3p + 2q − 11 adalah…",
  "options": [
   "−11",
   "11",
   "3",
   "2"
  ],
  "answer": "A",
  "explanation": "Konstanta adalah suku tanpa variabel: −11."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Suku-suku yang sejenis dengan 4xy adalah…",
  "options": [
   "−yx",
   "4x",
   "4y",
   "x²y"
  ],
  "answer": "A",
  "explanation": "Suku sejenis memuat variabel dan pangkat yang sama: yx = xy."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Harga sebuah pensil p rupiah dan sebuah penghapus h rupiah. Arti dari 2p + 3h adalah…",
  "options": [
   "harga 2 pensil dan 3 penghapus",
   "harga 5 alat tulis",
   "harga 2 pensil dikali 3 penghapus",
   "harga 23 alat tulis"
  ],
  "answer": "A",
  "explanation": "2p = harga 2 pensil, 3h = harga 3 penghapus, dijumlahkan."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Banyak suku pada 2x² − x + 3x² + 5 setelah disederhanakan adalah…",
  "options": [
   "3",
   "4",
   "2",
   "1"
  ],
  "answer": "A",
  "explanation": "2x² + 3x² = 5x², jadi 5x² − x + 5: 3 suku."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang BUKAN bentuk aljabar dengan satu variabel?",
  "options": [
   "3a + 2b",
   "4x − 7",
   "y² + y",
   "5m"
  ],
  "answer": "A",
  "explanation": "3a + 2b memuat dua variabel, a dan b."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai 4x − 7 untuk x = 5.",
  "answer": 13,
  "explanation": "4 × 5 − 7 = 13."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai 3a² − 2a untuk a = −2.",
  "answer": 16,
  "explanation": "3 × 4 − 2 × (−2) = 12 + 4 = 16."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai 2p − 3q untuk p = 4 dan q = −1.",
  "answer": 11,
  "explanation": "8 − 3 × (−1) = 8 + 3 = 11."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai (x + y)² untuk x = 3 dan y = −7.",
  "answer": 16,
  "explanation": "(3 − 7)² = (−4)² = 16."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Keliling persegi panjang K = 2p + 2l. Berapa cm keliling jika p = 8,5 cm dan l = 4 cm?",
  "answer": 25,
  "explanation": "2 × 8,5 + 2 × 4 = 17 + 8 = 25 cm."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kalimat \"tiga kali sebuah bilangan dikurangi lima\" ditulis sebagai…",
  "options": [
   "3n − 5",
   "3(n − 5)",
   "5 − 3n",
   "3 + n − 5"
  ],
  "answer": "A",
  "explanation": "Tiga kali bilangan: 3n, lalu dikurangi 5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kalimat \"setengah dari jumlah x dan 6\" ditulis sebagai…",
  "options": [
   "(x + 6)/2",
   "x/2 + 6",
   "x + 6/2",
   "2(x + 6)"
  ],
  "answer": "A",
  "explanation": "Jumlahnya dulu, (x + 6), lalu setengahnya."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Umur Rani r tahun. Umur kakaknya 4 tahun lebih tua. Umur kakaknya 3 tahun lagi adalah…",
  "options": [
   "r + 7",
   "r + 4",
   "r − 1",
   "4r + 3"
  ],
  "answer": "A",
  "explanation": "Kakak sekarang r + 4, tiga tahun lagi r + 4 + 3 = r + 7."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk sederhana dari 6x + 4y − 2x − 9y adalah…",
  "options": [
   "4x − 5y",
   "8x − 5y",
   "4x + 13y",
   "−x"
  ],
  "answer": "A",
  "explanation": "6x − 2x = 4x dan 4y − 9y = −5y."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk sederhana dari 3a² − 5a + 7 − a² + 2a − 10 adalah…",
  "options": [
   "2a² − 3a − 3",
   "4a² − 7a − 3",
   "2a² − 3a + 17",
   "−a"
  ],
  "answer": "A",
  "explanation": "3a² − a² = 2a², −5a + 2a = −3a, 7 − 10 = −3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil dari (5m − 2n) − (3m − 4n) adalah…",
  "options": [
   "2m + 2n",
   "2m − 6n",
   "8m − 6n",
   "2m − 2n"
  ],
  "answer": "A",
  "explanation": "5m − 2n − 3m + 4n = 2m + 2n (tanda minus di depan kurung membalik tanda)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil dari (2x² + 3x − 1) + (x² − 5x + 4) adalah…",
  "options": [
   "3x² − 2x + 3",
   "3x² + 8x + 3",
   "2x² − 2x + 3",
   "3x² − 2x − 5"
  ],
  "answer": "A",
  "explanation": "2x² + x² = 3x², 3x − 5x = −2x, −1 + 4 = 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sederhanakan 7y − 3,5y + 0,5y. Hasilnya …y. Tulis koefisiennya saja.",
  "answer": 4,
  "explanation": "7 − 3,5 + 0,5 = 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kesamaan a + b = b + a menunjukkan sifat…",
  "options": [
   "komutatif",
   "asosiatif",
   "distributif",
   "identitas"
  ],
  "answer": "A",
  "explanation": "Menukar urutan penjumlahan: sifat komutatif."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk yang ekuivalen dengan 4(a + 2) − 3 adalah…",
  "options": [
   "4a + 5",
   "4a − 1",
   "4a + 2 − 3",
   "a + 5"
  ],
  "answer": "A",
  "explanation": "4a + 8 − 3 = 4a + 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Kurangkan 2x − 5 dari 7x + 3. Hasilnya ax + b. Berapa a + b?",
  "answer": 13,
  "explanation": "(7x + 3) − (2x − 5) = 5x + 8, jadi a + b = 13."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari −3(2x − 5) adalah…",
  "options": [
   "−6x + 15",
   "−6x − 15",
   "6x − 15",
   "−6x − 5"
  ],
  "answer": "A",
  "explanation": "−3 × 2x = −6x dan −3 × (−5) = 15."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari 2a(3a − 4b) adalah…",
  "options": [
   "6a² − 8ab",
   "6a − 8b",
   "5a² − 8ab",
   "6a² − 4b"
  ],
  "answer": "A",
  "explanation": "2a × 3a = 6a² dan 2a × (−4b) = −8ab."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari (x + 3)(x + 5) adalah…",
  "options": [
   "x² + 8x + 15",
   "x² + 15x + 8",
   "x² + 8x + 8",
   "x² + 15"
  ],
  "answer": "A",
  "explanation": "x² + 5x + 3x + 15 = x² + 8x + 15."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari (x − 4)(x + 2) adalah…",
  "options": [
   "x² − 2x − 8",
   "x² + 2x − 8",
   "x² − 2x + 8",
   "x² − 6x − 8"
  ],
  "answer": "A",
  "explanation": "x² + 2x − 4x − 8 = x² − 2x − 8."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari 12x − 18 adalah…",
  "options": [
   "6(2x − 3)",
   "3(4x − 18)",
   "6(2x − 18)",
   "2(6x + 9)"
  ],
  "answer": "A",
  "explanation": "FPB(12, 18) = 6: 12x − 18 = 6(2x − 3)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari 5a² + 15a adalah…",
  "options": [
   "5a(a + 3)",
   "5(a² + 15a)",
   "a(5a + 3)",
   "5a(a + 15)"
  ],
  "answer": "A",
  "explanation": "Faktor persekutuan 5a: 5a × a + 5a × 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari x² + 7x + 10 adalah…",
  "options": [
   "(x + 2)(x + 5)",
   "(x + 1)(x + 10)",
   "(x + 3)(x + 4)",
   "(x − 2)(x − 5)"
  ],
  "answer": "A",
  "explanation": "Cari dua bilangan yang hasil kalinya 10 dan jumlahnya 7: 2 dan 5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari x² − x − 12 adalah…",
  "options": [
   "(x − 4)(x + 3)",
   "(x + 4)(x − 3)",
   "(x − 6)(x + 2)",
   "(x − 12)(x + 1)"
  ],
  "answer": "A",
  "explanation": "Hasil kali −12, jumlah −1: −4 dan 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung dengan sifat distributif: 47 × 13 + 47 × 87",
  "answer": 4700,
  "explanation": "47 × (13 + 87) = 47 × 100 = 4.700."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Tiket masuk museum Rp15.000 per orang dan parkir Rp5.000 per mobil. Biaya untuk n orang dalam satu mobil adalah…",
  "options": [
   "15.000n + 5.000",
   "20.000n",
   "15.000 + 5.000n",
   "(15.000 + 5.000)n"
  ],
  "answer": "A",
  "explanation": "n orang × 15.000, ditambah sekali parkir 5.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Taksi: biaya awal Rp7.000 dan Rp4.500 per km. Berapa rupiah ongkos untuk 12 km? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 61000,
  "explanation": "7.000 + 4.500 × 12 = 7.000 + 54.000 = 61.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Panjang sebuah persegi panjang 3 cm lebih dari lebarnya, l cm. Kelilingnya adalah…",
  "options": [
   "(4l + 6) cm",
   "(2l + 3) cm",
   "(l + 3) cm",
   "(4l + 3) cm"
  ],
  "answer": "A",
  "explanation": "Panjang l + 3. Keliling 2(l + 3) + 2l = 4l + 6."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Sebuah persegi panjang berukuran (x + 4) cm × x cm. Luasnya adalah…",
  "options": [
   "(x² + 4x) cm²",
   "(2x + 4) cm²",
   "(x² + 4) cm²",
   "(4x + 8) cm²"
  ],
  "answer": "A",
  "explanation": "x(x + 4) = x² + 4x."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dina punya tabungan Rp50.000 dan menabung Rp15.000 setiap minggu. Tabungannya setelah m minggu adalah 50.000 + 15.000m. Berapa minggu sampai tabungannya Rp230.000?",
  "answer": 12,
  "explanation": "15.000m = 180.000, jadi m = 12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jumlah tiga bilangan genap berurutan jika yang terkecil n adalah…",
  "options": [
   "3n + 6",
   "3n + 3",
   "3n + 4",
   "n + 6"
  ],
  "answer": "A",
  "explanation": "n + (n + 2) + (n + 4) = 3n + 6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga 1 buku b rupiah dan 1 pulpen (b − 2.000) rupiah. Rina membeli 3 buku dan 2 pulpen seharga Rp36.000. Berapa rupiah harga 1 buku? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 8000,
  "explanation": "3b + 2(b − 2.000) = 5b − 4.000 = 36.000, jadi b = 8.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Rumus suku ke-n dari pola 4, 7, 10, 13, … adalah…",
  "options": [
   "3n + 1",
   "n + 3",
   "4n",
   "3n + 4"
  ],
  "answer": "A",
  "explanation": "Bertambah 3, jadi 3n + c. Suku ke-1: 3 + c = 4, c = 1."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola 5, 9, 13, 17, … Berapakah suku ke-25?",
  "answer": 101,
  "explanation": "Suku ke-n = 4n + 1. Suku ke-25 = 101."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola segitiga dari batang korek: 1 segitiga perlu 3 batang, 2 segitiga 5 batang, 3 segitiga 7 batang. Berapa batang untuk 20 segitiga?",
  "answer": 41,
  "explanation": "Batang = 2n + 1. Untuk 20: 41."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Program Python ini:  for n in range(1, 5): print(2 * n + 3)  mencetak…",
  "options": [
   "5, 7, 9, 11",
   "5, 7, 9, 11, 13",
   "2, 4, 6, 8",
   "3, 5, 7, 9"
  ],
  "answer": "A",
  "explanation": "n = 1, 2, 3, 4 (5 tidak ikut): 2n + 3 = 5, 7, 9, 11."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pikirkan sebuah bilangan, tambah 5, kalikan 2, kurangi 10, bagi 2. Hasilnya selalu…",
  "options": [
   "bilangan awal",
   "5",
   "10",
   "dua kali bilangan awal"
  ],
  "answer": "A",
  "explanation": "(2(n + 5) − 10) : 2 = 2n : 2 = n."
 }
];

const CHALLENGE_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jika 3x − 2y = 7, berapakah nilai 6x − 4y + 5?",
  "answer": 19,
  "explanation": "6x − 4y = 2(3x − 2y) = 14, jadi 14 + 5 = 19."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jika a + b = 9 dan ab = 14, berapakah a² + b²?",
  "answer": 53,
  "explanation": "(a + b)² = a² + 2ab + b², jadi a² + b² = 81 − 28 = 53."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jika a − b = 4 dan ab = 5, berapakah a² + b²?",
  "answer": 26,
  "explanation": "(a − b)² = a² − 2ab + b², jadi a² + b² = 16 + 10 = 26."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai x² − 4x + 4 untuk x = 102.",
  "answer": 10000,
  "explanation": "x² − 4x + 4 = (x − 2)², jadi (102 − 2)² = 10.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung dengan cara cepat: 99² + 2 × 99 + 1",
  "answer": 10000,
  "explanation": "a² + 2a + 1 = (a + 1)², jadi (99 + 1)² = 10.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung dengan cara cepat: 53 × 47",
  "answer": 2491,
  "explanation": "(50 + 3)(50 − 3) = 2.500 − 9 = 2.491."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari (2x − 3)(x + 4) adalah…",
  "options": [
   "2x² + 5x − 12",
   "2x² − 5x − 12",
   "2x² + 11x − 12",
   "2x² + 5x + 12"
  ],
  "answer": "A",
  "explanation": "2x² + 8x − 3x − 12 = 2x² + 5x − 12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari (x − 5)² adalah…",
  "options": [
   "x² − 10x + 25",
   "x² − 25",
   "x² + 25",
   "x² − 5x + 25"
  ],
  "answer": "A",
  "explanation": "(x − 5)(x − 5) = x² − 5x − 5x + 25."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari x² − 49 adalah…",
  "options": [
   "(x − 7)(x + 7)",
   "(x − 7)²",
   "(x − 49)(x + 1)",
   "x(x − 49)"
  ],
  "answer": "A",
  "explanation": "Selisih dua kuadrat: x² − 7² = (x − 7)(x + 7)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari 2x² + 10x + 12 adalah…",
  "options": [
   "2(x + 2)(x + 3)",
   "(2x + 2)(x + 6)",
   "2(x + 1)(x + 6)",
   "(x + 2)(x + 6)"
  ],
  "answer": "A",
  "explanation": "2(x² + 5x + 6) = 2(x + 2)(x + 3)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diketahui (x + 3)(x + k) = x² + 10x + 21. Berapakah k?",
  "answer": 7,
  "explanation": "3 + k = 10 dan 3k = 21, jadi k = 7."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diketahui x² + bx + 24 = (x + 4)(x + 6). Berapakah b?",
  "answer": 10,
  "explanation": "4 + 6 = 10."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bentuk 5(2x − 3) − 2(3x − a) disederhanakan menjadi 4x − 7. Berapakah a?",
  "answer": 4,
  "explanation": "10x − 15 − 6x + 2a = 4x − 15 + 2a. −15 + 2a = −7, jadi a = 4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bentuk ax + 2(x − b) sama dengan 7x − 10 untuk semua x. Berapakah a + b?",
  "answer": 10,
  "explanation": "ax + 2x − 2b = (a + 2)x − 2b. a + 2 = 7 dan 2b = 10, jadi a = 5, b = 5. a + b = 10."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika n bilangan bulat, manakah yang PASTI bilangan genap?",
  "options": [
   "n² + n",
   "n² + 1",
   "3n + 1",
   "n + 2"
  ],
  "answer": "A",
  "explanation": "n² + n = n(n + 1), hasil kali dua bilangan berurutan, selalu genap."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jumlah tiga bilangan ganjil berurutan selalu habis dibagi…",
  "options": [
   "3",
   "6",
   "9",
   "4"
  ],
  "answer": "A",
  "explanation": "(2k + 1) + (2k + 3) + (2k + 5) = 6k + 9 = 3(2k + 3), habis dibagi 3 tetapi tidak selalu oleh 6 atau 9."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai (a + b)² − (a − b)² untuk a = 13 dan b = 25.",
  "answer": 1300,
  "explanation": "(a + b)² − (a − b)² = 4ab = 4 × 13 × 25 = 1.300."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai 3p² − pq + q² untuk p = −2 dan q = −3.",
  "answer": 15,
  "explanation": "3 × 4 − (−2)(−3) + 9 = 12 − 6 + 9 = 15."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai x/y − y/x untuk x = 4 dan y = −2. Tulis bilangan negatif dengan tanda minus, misalnya -7. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": -1.5,
  "explanation": "4/(−2) = −2 dan (−2)/4 = −0,5. −2 − (−0,5) = −1,5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Persegi panjang berukuran (2x + 1) cm × (x + 3) cm. Jika x dinaikkan 1, luasnya bertambah…",
  "options": [
   "(4x + 9) cm²",
   "(2x + 4) cm²",
   "3 cm²",
   "(4x + 4) cm²"
  ],
  "answer": "A",
  "explanation": "Luas baru (2x + 3)(x + 4) = 2x² + 11x + 12; luas lama 2x² + 7x + 3. Selisih 4x + 9."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah persegi bersisi (x + 3) cm, dan di dalamnya dipotong persegi bersisi x cm. Sisa luasnya 39 cm². Berapakah x?",
  "answer": 5,
  "explanation": "(x + 3)² − x² = 6x + 9 = 39, jadi x = 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Paket A: Rp40.000 per bulan plus Rp500 per menit telepon. Paket B: Rp10.000 per bulan plus Rp1.000 per menit. Berapa menit telepon sebulan agar biaya kedua paket sama?",
  "answer": 60,
  "explanation": "40.000 + 500m = 10.000 + 1.000m, jadi 500m = 30.000 dan m = 60."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang Ali Rp20.000 lebih banyak dari dua kali uang Budi. Jumlah uang mereka Rp110.000. Berapa rupiah uang Budi? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 30000,
  "explanation": "Budi b, Ali 2b + 20.000. 3b + 20.000 = 110.000, b = 30.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jumlah empat bilangan bulat berurutan adalah 126. Berapakah bilangan terbesar?",
  "answer": 33,
  "explanation": "n + (n + 1) + (n + 2) + (n + 3) = 4n + 6 = 126, n = 30. Terbesar 33."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Umur ayah sekarang 3 kali umur anaknya. 12 tahun lagi, umur ayah 2 kali umur anaknya. Berapa tahun umur ayah sekarang?",
  "answer": 36,
  "explanation": "3a + 12 = 2(a + 12), jadi a = 12. Ayah 36 tahun."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah kebun persegi panjang kelilingnya 64 m dan panjangnya 3 kali lebarnya. Berapa m² luasnya?",
  "answer": 192,
  "explanation": "2(3l + l) = 8l = 64, l = 8 dan p = 24. Luas 192 m²."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pola 2, 6, 12, 20, 30, … Rumus suku ke-n-nya adalah…",
  "options": [
   "n(n + 1)",
   "4n − 2",
   "n² + 1",
   "2n²"
  ],
  "answer": "A",
  "explanation": "1 × 2, 2 × 3, 3 × 4, 4 × 5, 5 × 6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola 1, 4, 9, 16, … Berapa jumlah 10 suku pertamanya?",
  "answer": 385,
  "explanation": "1 + 4 + 9 + … + 100 = 385."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola persegi dari batang korek: 1 persegi 4 batang, 2 persegi berderet 7 batang, 3 persegi 10 batang. Dengan 100 batang, paling banyak berapa persegi berderet yang bisa dibuat?",
  "answer": 33,
  "explanation": "Batang = 3n + 1 ≤ 100, jadi n ≤ 33."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Suku ke-n sebuah pola adalah 5n − 3. Suku ke berapa yang bernilai 152?",
  "answer": 31,
  "explanation": "5n − 3 = 152, jadi 5n = 155 dan n = 31."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pikirkan bilangan n. Kalikan 3, tambah 12, bagi 3, lalu kurangi bilangan awal. Hasilnya selalu…",
  "options": [
   "4",
   "12",
   "n",
   "3"
  ],
  "answer": "A",
  "explanation": "(3n + 12) : 3 − n = n + 4 − n = 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika x = 2a + 1 dan y = a − 3, bentuk 3x − 2y dalam a adalah…",
  "options": [
   "4a + 9",
   "4a − 3",
   "8a + 9",
   "4a + 3"
  ],
  "answer": "A",
  "explanation": "3(2a + 1) − 2(a − 3) = 6a + 3 − 2a + 6 = 4a + 9."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk yang ekuivalen dengan (x + 2)² − (x − 2)² adalah…",
  "options": [
   "8x",
   "8",
   "2x²",
   "4x"
  ],
  "answer": "A",
  "explanation": "(x² + 4x + 4) − (x² − 4x + 4) = 8x."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang benar untuk SEMUA bilangan x?",
  "options": [
   "(x − 1)(x + 1) = x² − 1",
   "(x + 1)² = x² + 1",
   "2(x + 3) = 2x + 3",
   "x² + x² = x⁴"
  ],
  "answer": "A",
  "explanation": "Selisih dua kuadrat. Yang lain lupa 2x, lupa mengalikan 3, dan x² + x² = 2x²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hasil dari (3x + 2)(x − 1) − 3x² ditulis ax + b. Berapa a × b?",
  "answer": 2,
  "explanation": "3x² − 3x + 2x − 2 − 3x² = −x − 2. a = −1, b = −2, a × b = 2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Nilai x² + 6x + 9 adalah 49 untuk x positif. Berapakah x?",
  "answer": 4,
  "explanation": "x² + 6x + 9 = (x + 3)² = 49, jadi x + 3 = 7 dan x = 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   x = 3   lalu   print(x**2 - 2*x + 1, (x - 1)**2)",
  "options": [
   "4 4",
   "4 2",
   "10 4",
   "7 4"
  ],
  "answer": "A",
  "explanation": "9 − 6 + 1 = 4 dan (3 − 1)² = 4: kedua bentuk ekuivalen."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Program   total = 0   for n in range(1, 6): total += 2*n - 1   lalu print(total). Keluarannya…",
  "options": [
   "25",
   "15",
   "30",
   "36"
  ],
  "answer": "A",
  "explanation": "1 + 3 + 5 + 7 + 9 = 25 (jumlah n bilangan ganjil pertama = n²)."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Sebuah persegi panjang berukuran (x + 7) cm × (x + 2) cm. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Koefisien x pada jabaran luasnya",
    "answer": "9"
   },
   {
    "prompt": "Konstanta pada jabaran luasnya",
    "answer": "14"
   },
   {
    "prompt": "Luasnya jika x = 3 (cm²)",
    "answer": "50"
   }
  ],
  "explanation": "(x + 7)(x + 2) = x² + 9x + 14. Untuk x = 3: 9 + 27 + 14 = 50 = 10 × 5."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Bentuk x² + 11x + 24 akan difaktorkan menjadi (x + p)(x + q) dengan p < q. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "p",
    "answer": "3"
   },
   {
    "prompt": "q",
    "answer": "8"
   },
   {
    "prompt": "Nilai bentuk itu untuk x = 2",
    "answer": "50"
   }
  ],
  "explanation": "Hasil kali 24, jumlah 11: 3 dan 8. Untuk x = 2: (5)(10) = 50."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Rina menjabarkan (x − 3)². Di baris mana ia pertama kali salah?",
  "lines": [
   "(x − 3)² = (x − 3)(x − 3)",
   "= x² − 3x − 3x + 9",
   "= x² − 6x − 9"
  ],
  "wrongIndex": 2,
  "correction": "",
  "explanation": "(−3) × (−3) = +9, jadi hasilnya x² − 6x + 9."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Doni menyederhanakan 4a − (2a − 5). Di baris mana ia pertama kali salah?",
  "lines": [
   "4a − (2a − 5)",
   "= 4a − 2a − 5",
   "= 2a − 5"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Tanda minus di depan kurung membalik semua tanda: 4a − 2a + 5 = 2a + 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 1.001² − 999²",
  "answer": 4000,
  "explanation": "a² − b² = (a + b)(a − b) = 2.000 × 2 = 4.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai x² + 1/x² jika x + 1/x = 5.",
  "answer": 23,
  "explanation": "(x + 1/x)² = x² + 2 + 1/x², jadi x² + 1/x² = 25 − 2 = 23."
 }
];

export const TESTS_BAB4: TestContent = {
  chapterTitle: "Bab 4:",
  quizzes: [
    normalTest("Ujian Bab 4 — Bentuk Aljabar", [...fromPairs(BAB4_PAIRS, 10), ...NORMAL_NEW]),
    challengeTest("Ujian Tantangan Bab 4 — Bentuk Aljabar", [...fromPairs(BAB4_PAIRS, 17), ...CHALLENGE_NEW]),
  ],
};
