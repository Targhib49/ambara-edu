/**
 * Matematika SMP Kelas 7 — tests for Bab 2: Bilangan Rasional (format: math-tests-types.ts).
 * 20 questions each come from the archived Bab 2 tests; the rest are new, and
 * every new answer was computed in Python (scratch generator b2.py).
 */
import type { Question } from "./math-types";
import { challengeTest, normalTest, reuse, type TestContent } from "./math-tests-types";
import { BAB2_CHAPTER } from "./math-bab2-chapter";

const OLD = BAB2_CHAPTER.quizzes;

const NORMAL_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk desimal dari 7/20 adalah…",
  "options": [
   "0,35",
   "0,7",
   "0,20",
   "3,5"
  ],
  "answer": "A",
  "explanation": "7/20 = 35/100 = 0,35."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk pecahan paling sederhana dari 0,48 adalah…",
  "options": [
   "12/25",
   "48/10",
   "24/100",
   "4/8"
  ],
  "answer": "A",
  "explanation": "0,48 = 48/100 = 12/25 (dibagi FPB 4)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pecahan yang bentuk desimalnya TERBATAS adalah…",
  "options": [
   "9/40",
   "5/12",
   "2/15",
   "4/9"
  ],
  "answer": "A",
  "explanation": "40 = 2³ × 5 hanya memuat faktor 2 dan 5, jadi desimalnya terbatas (0,225). Penyebut lain memuat faktor 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pecahan campuran −2⅗ sama dengan…",
  "options": [
   "−13/5",
   "−7/5",
   "−10/5",
   "−11/5"
  ],
  "answer": "A",
  "explanation": "2⅗ = (2 × 5 + 3)/5 = 13/5, jadi −13/5."
 },
 {
  "type": "MULTI_SELECT",
  "points": 2,
  "prompt": "Pilih SEMUA bilangan yang sama dengan 3/4.",
  "options": [
   "0,75",
   "75%",
   "6/8",
   "0,34"
  ],
  "answer": [
   "A",
   "B",
   "C"
  ],
  "explanation": "3/4 = 0,75 = 75% = 6/8. 0,34 tidak sama."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Tanda yang tepat untuk  5/6 … 7/9  adalah…",
  "options": [
   ">",
   "<",
   "="
  ],
  "answer": "A",
  "explanation": "Samakan penyebut 18: 15/18 dan 14/18. Jadi 5/6 > 7/9."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Urutan 0,6; 5/8; 3/5; 0,58 dari yang TERKECIL adalah…",
  "options": [
   "0,58; 0,6 = 3/5; 5/8",
   "5/8; 0,6 = 3/5; 0,58",
   "0,6; 0,58; 3/5; 5/8",
   "0,58; 5/8; 0,6 = 3/5"
  ],
  "answer": "A",
  "explanation": "Desimalkan: 0,6; 0,625; 0,6; 0,58. Terkecil 0,58, lalu 0,6 dan 3/5 (sama), lalu 5/8."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan yang terletak di antara −1/2 dan −1/3 adalah…",
  "options": [
   "−5/12",
   "−7/12",
   "−1/4",
   "−2/3"
  ],
  "answer": "A",
  "explanation": "−1/2 = −6/12 dan −1/3 = −4/12. Di antaranya −5/12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Taksiran terbaik untuk 4,92 × 3,05 adalah…",
  "options": [
   "15",
   "12",
   "20",
   "1,5"
  ],
  "answer": "A",
  "explanation": "4,92 ≈ 5 dan 3,05 ≈ 3, jadi kira-kira 15."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada berapa bilangan bulat di antara −7/2 dan 9/4?",
  "answer": 6,
  "explanation": "−7/2 = −3,5 dan 9/4 = 2,25. Bilangan bulatnya −3, −2, −1, 0, 1, 2: ada 6."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: 3/4 + 5/6 Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "19/12",
  "explanation": "Penyebut 12: 9/12 + 10/12 = 19/12."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: 2/5 − 7/10 Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "-3/10",
  "explanation": "4/10 − 7/10 = −3/10."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 3½ − 1¾ + 0,25",
  "answer": 2,
  "explanation": "3,5 − 1,75 + 0,25 = 2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 5,6 − 8,25 + 1,4 Tulis bilangan negatif dengan tanda minus, misalnya -7. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": -1.25,
  "explanation": "5,6 + 1,4 = 7, lalu 7 − 8,25 = −1,25."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dari seutas tali 5 m, dipotong 1⅖ m dan 2,35 m. Berapa meter sisanya? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 1.25,
  "explanation": "5 − 1,4 − 2,35 = 1,25 m."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: 5/6 × (−9/10) Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "-3/4",
  "explanation": "(5 × −9)/(6 × 10) = −45/60 = −3/4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 3¾ : 1¼",
  "answer": 3,
  "explanation": "15/4 × 4/5 = 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 0,6 × 0,15 Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 0.09,
  "explanation": "6 × 15 = 90, dengan 3 angka di belakang koma: 0,090 = 0,09."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 4,8 : 0,12",
  "answer": 40,
  "explanation": "4,8 : 0,12 = 480 : 12 = 40."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Satu botol berisi 1½ liter jus. Jus itu dituang ke gelas yang masing-masing berisi ¼ liter. Berapa gelas yang terisi penuh?",
  "answer": 6,
  "explanation": "1½ : ¼ = 3/2 × 4 = 6 gelas."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil dari (−2/3) × (−3/4) : (−1/2) adalah…",
  "options": [
   "−1",
   "1",
   "−1/4",
   "1/4"
  ],
  "answer": "A",
  "explanation": "(−2/3) × (−3/4) = 1/2. 1/2 : (−1/2) = −1."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa 15% dari 360?",
  "answer": 54,
  "explanation": "0,15 × 360 = 54."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga sepatu Rp250.000 didiskon 30%. Berapa rupiah harga setelah diskon? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 175000,
  "explanation": "Diskon 0,3 × 250.000 = 75.000. 250.000 − 75.000 = 175.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dari 40 siswa, 14 siswa membawa bekal. Berapa persen siswa yang membawa bekal? Tulis angkanya saja, tanpa tanda %.",
  "answer": 35,
  "explanation": "14/40 = 0,35 = 35%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bulatkan 7,4863 ke dua angka desimal. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 7.49,
  "explanation": "Angka ketiga 6 ≥ 5, jadi 7,48 dibulatkan ke atas menjadi 7,49."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil 2/3 dibulatkan ke satu angka desimal adalah…",
  "options": [
   "0,7",
   "0,6",
   "0,67",
   "0,66"
  ],
  "answer": "A",
  "explanation": "2/3 = 0,666…, angka kedua 6 ≥ 5, jadi 0,7."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tabungan Rp800.000 mendapat bunga 5% per tahun (bunga tunggal). Berapa rupiah total tabungan setelah 1 tahun? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 840000,
  "explanation": "Bunga 0,05 × 800.000 = 40.000. Total 840.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran dari kode Python print(round(3.14159, 2)) ?",
  "options": [
   "3.14",
   "3.1",
   "3.15",
   "3.142"
  ],
  "answer": "A",
  "explanation": "round(…, 2) membulatkan ke dua angka desimal: 3,14."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran dari kode Python print(3 / 4 + 1 / 4) ?",
  "options": [
   "1.0",
   "1",
   "0.1",
   "4/4"
  ],
  "answer": "A",
  "explanation": "Pembagian / di Python menghasilkan desimal (float): 0.75 + 0.25 = 1.0."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang nilainya paling besar?",
  "options": [
   "0,7 dari 90",
   "60% dari 100",
   "3/4 dari 80",
   "0,25 dari 240"
  ],
  "answer": "A",
  "explanation": "0,7 × 90 = 63; 60% × 100 = 60; 3/4 × 80 = 60; 0,25 × 240 = 60."
 }
];

const CHALLENGE_NEW: Question[] = [
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: 1/2 + 1/6 + 1/12 + 1/20 + 1/30 Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "5/6",
  "explanation": "1/(n(n+1)) = 1/n − 1/(n+1), jadi jumlahnya 1 − 1/6 = 5/6."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: (1 − 1/2) × (1 − 1/3) × (1 − 1/4) × … × (1 − 1/50) Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "1/50",
  "explanation": "= 1/2 × 2/3 × 3/4 × … × 49/50. Hampir semua saling menghabiskan, sisa 1/50."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 2/3 × 4,5 − 1¼ : 0,5 + (−0,5)² Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 0.75,
  "explanation": "2/3 × 4,5 = 3. 1¼ : 0,5 = 2,5. (−0,5)² = 0,25. 3 − 2,5 + 0,25 = 0,75."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: (−3/4)² − (2/3)² : (−8/9) Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "17/16",
  "explanation": "(−3/4)² = 9/16. (2/3)² = 4/9, lalu 4/9 : (−8/9) = −1/2. 9/16 − (−1/2) = 17/16."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika a = −1/2 dan b = 1/3, nilai (a − b) : (a × b) adalah…",
  "options": [
   "5",
   "−5",
   "1/5",
   "−1/5"
  ],
  "answer": "A",
  "explanation": "a − b = −5/6, a × b = −1/6. (−5/6) : (−1/6) = 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga barang naik 25%, lalu turun 20% dari harga baru. Berapa persen perubahan harga dibanding harga awal? (Tulis 0 jika tidak berubah.) Tulis angkanya saja, tanpa tanda %.",
  "answer": 0,
  "explanation": "1,25 × 0,8 = 1. Harga kembali ke harga awal."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Setelah dinaikkan 20%, harga sebuah tas menjadi Rp180.000. Berapa rupiah harga sebelum naik? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 150000,
  "explanation": "Harga baru = 1,2 × harga lama, jadi harga lama = 180.000 : 1,2 = 150.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jumlah siswa sebuah sekolah tahun ini 630 orang, naik 5% dari tahun lalu. Berapa siswa tahun lalu?",
  "answer": 600,
  "explanation": "630 : 1,05 = 600."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah toko memberi diskon 20% lalu diskon tambahan 15% dari harga setelah diskon pertama. Berapa persen diskon totalnya? Tulis angkanya saja, tanpa tanda %.",
  "answer": 32,
  "explanation": "Yang dibayar 0,8 × 0,85 = 0,68 dari harga awal, jadi diskon total 32%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Seorang pedagang membeli 50 kg jeruk seharga Rp600.000. 4 kg busuk, sisanya dijual Rp15.000 per kg. Berapa persen keuntungannya? Tulis angkanya saja, tanpa tanda %.",
  "answer": 15,
  "explanation": "Hasil jual 46 × 15.000 = 690.000. Untung 90.000; 90.000/600.000 = 15%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Setengah dari sebuah bilangan sama dengan sepertiga dari 27. Berapakah bilangan itu?",
  "answer": 18,
  "explanation": "1/3 × 27 = 9, jadi setengah bilangan itu 9 dan bilangannya 18."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah tangki berisi 2/5 bagian. Setelah ditambah 24 liter, tangki terisi 7/10 bagian. Berapa liter kapasitas tangki?",
  "answer": 80,
  "explanation": "7/10 − 2/5 = 3/10 bagian sama dengan 24 liter, jadi kapasitas 24 : 3/10 = 80 liter."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang saku Dika: 1/3 untuk makan, 1/4 untuk transportasi, dan 1/6 untuk ditabung. Sisanya Rp15.000. Berapa rupiah uang saku Dika? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 60000,
  "explanation": "Sisa 1 − 1/3 − 1/4 − 1/6 = 1/4 bagian = 15.000, jadi uang saku 60.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Angka ke-100 di belakang koma dari 3/7 = 0,428571428571… adalah…",
  "answer": 5,
  "explanation": "Pola 428571 berulang setiap 6 angka. 100 = 6 × 16 + 4, jadi angka ke-4 dari pola: 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Angka ke-25 di belakang koma dari 1/13 = 0,076923076923… adalah…",
  "answer": 0,
  "explanation": "Pola 076923 berulang setiap 6 angka. 25 = 6 × 4 + 1, jadi angka pertama pola: 0."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Ubah 0,363636… (angka 36 berulang) menjadi pecahan paling sederhana. Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "4/11",
  "explanation": "x = 0,3636…, 100x = 36,3636…, 99x = 36, x = 36/99 = 4/11."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Ubah 0,1666… (angka 6 berulang) menjadi pecahan paling sederhana. Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "1/6",
  "explanation": "x = 0,1666…, 10x = 1,666…, 100x = 16,666…; 90x = 15, x = 15/90 = 1/6."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan n bulat positif terkecil sehingga 1/n < 0,03 adalah…",
  "options": [
   "34",
   "33",
   "30",
   "3"
  ],
  "answer": "A",
  "explanation": "1/n < 0,03 berarti n > 33,33…, jadi n = 34."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika 0 < x < 1, manakah yang PASTI benar?",
  "options": [
   "x² < x",
   "x² > x",
   "1/x < x",
   "x : 2 > x"
  ],
  "answer": "A",
  "explanation": "Mengalikan dengan bilangan antara 0 dan 1 memperkecil: x × x < x. Contoh x = 0,5: x² = 0,25."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Urutan (−1/2)², (−1/2)³, −1/2, dan 1/2 dari yang TERBESAR adalah…",
  "options": [
   "1/2; (−1/2)²; (−1/2)³; −1/2",
   "(−1/2)²; 1/2; −1/2; (−1/2)³",
   "1/2; (−1/2)³; (−1/2)²; −1/2",
   "−1/2; (−1/2)³; (−1/2)²; 1/2"
  ],
  "answer": "A",
  "explanation": "Nilainya 1/4, −1/8, −1/2, 1/2. Dari terbesar: 1/2, 1/4, −1/8, −1/2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rata-rata lima bilangan adalah 2,4. Empat di antaranya 1,5; 3; −0,8; dan 2,3. Berapakah bilangan kelima?",
  "answer": 6,
  "explanation": "Jumlah lima bilangan 12. Jumlah empat bilangan 6. Bilangan kelima 12 − 6 = 6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung dengan cara cepat: 0,25 × 37 × 4 − 3,7 × 9 Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 3.7,
  "explanation": "0,25 × 4 = 1, jadi suku pertama 37. 3,7 × 9 = 33,3. 37 − 33,3 = 3,7."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung dengan cara cepat: 5/9 × 4,5 + 5/9 × 4,5",
  "answer": 5,
  "explanation": "5/9 × (4,5 + 4,5) = 5/9 × 9 = 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Seorang pelari menempuh ⅔ lintasan dalam 4½ menit. Dengan kecepatan yang sama, berapa menit untuk seluruh lintasan? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 6.75,
  "explanation": "Satu lintasan = 4½ : ⅔ = 9/2 × 3/2 = 27/4 = 6,75 menit."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga 3¼ kg gula Rp52.000. Berapa rupiah harga 1¾ kg gula? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 28000,
  "explanation": "Harga 1 kg = 52.000 : 3¼ = 16.000. 1¾ × 16.000 = 28.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   from fractions import Fraction   lalu   print(Fraction(1, 3) + Fraction(1, 6))",
  "options": [
   "1/2",
   "2/9",
   "0.5",
   "3/6"
  ],
  "answer": "A",
  "explanation": "Fraction menjumlahkan pecahan tepat dan menyederhanakannya: 1/3 + 1/6 = 1/2."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python print(0.1 + 0.2 == 0.3) ?",
  "options": [
   "False",
   "True",
   "0.3",
   "Error"
  ],
  "answer": "A",
  "explanation": "0.1 dan 0.2 tidak bisa disimpan tepat sebagai float, jumlahnya 0.30000000000000004, jadi perbandingannya False."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Sebuah jaket seharga Rp400.000 didiskon 15%, lalu dikenai pajak 10% dari harga setelah diskon. Kerjakan langkah demi langkah (tulis angka tanpa titik ribuan).",
  "steps": [
   {
    "prompt": "Besar diskon",
    "answer": "60000"
   },
   {
    "prompt": "Harga setelah diskon",
    "answer": "340000"
   },
   {
    "prompt": "Harga yang dibayar setelah pajak",
    "answer": "374000"
   }
  ],
  "explanation": "15% × 400.000 = 60.000. 400.000 − 60.000 = 340.000. Pajak 34.000, jadi 374.000."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Rudi menghitung 1/2 + 2/3 × 3/4. Di baris mana ia pertama kali salah?",
  "lines": [
   "1/2 + 2/3 × 3/4",
   "= 7/6 × 3/4",
   "= 21/24",
   "= 7/8"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Perkalian dikerjakan dulu: 2/3 × 3/4 = 1/2, jadi hasilnya 1/2 + 1/2 = 1. Rudi menjumlahkan dulu."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Sari mengubah 1,2% menjadi desimal lalu menghitung 1,2% dari 500. Di baris mana ia pertama kali salah?",
  "lines": [
   "1,2% = 1,2/100",
   "= 0,12",
   "0,12 × 500 = 60"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "1,2/100 = 0,012, bukan 0,12. Jadi 1,2% dari 500 = 6."
 }
];

export const TESTS_BAB2: TestContent = {
  chapterTitle: "Bab 2:",
  quizzes: [
    normalTest("Ujian Bab 2 — Bilangan Rasional", [
      ...reuse(OLD, "Try Out Standar — Bab 2: Bilangan Rasional", [0, 1, 2, 4, 5, 6, 7, 9, 10, 12, 13, 14, 16, 17, 21, 23]),
      ...reuse(OLD, "Latihan Penguasaan — Bab 2: Bilangan Rasional", [5, 10, 13, 14]),
      ...NORMAL_NEW,
    ]),
    challengeTest("Ujian Tantangan Bab 2 — Bilangan Rasional", [
      ...reuse(OLD, "Try Out Pengayaan — Bab 2: Bilangan Rasional", [0, 1, 3, 4, 7, 9, 11, 13, 15, 19]),
      ...reuse(OLD, "Latihan Terpadu — Bab 2: Bilangan Rasional", [0, 5, 8, 9, 11]),
      ...reuse(OLD, "Ujian — Bab 2: Bilangan Rasional", [12, 14, 15, 16, 17]),
      ...CHALLENGE_NEW,
    ]),
  ],
};
