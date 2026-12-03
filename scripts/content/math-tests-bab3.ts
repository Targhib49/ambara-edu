/**
 * Matematika SMP Kelas 7 — tests for Bab 3: Rasio, then the semester 1 pair
 * (format: math-tests-types.ts). Bab tests take 20 questions each from the
 * archived Bab 3 tests; the semester tests take 30 each from the archived
 * Persiapan UAS / UAS, which already combine Bab 1–3. Every new answer was
 * computed in Python (scratch generator b3.py).
 */
import type { Question } from "./math-types";
import { challengeTest, normalTest, prepSemesterTest, reuse, semesterTest, type TestContent } from "./math-tests-types";
import { BAB3_CHAPTER } from "./math-bab3-chapter";

const OLD = BAB3_CHAPTER.quizzes;

const NORMAL_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk paling sederhana dari rasio 56 : 84 adalah…",
  "options": [
   "2 : 3",
   "3 : 2",
   "4 : 6",
   "7 : 12"
  ],
  "answer": "A",
  "explanation": "FPB(56, 84) = 28. 56 : 28 = 2 dan 84 : 28 = 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk paling sederhana dari rasio 45 menit : 2 jam adalah…",
  "options": [
   "3 : 8",
   "45 : 2",
   "3 : 4",
   "8 : 3"
  ],
  "answer": "A",
  "explanation": "Samakan satuan: 45 menit : 120 menit = 3 : 8."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Di sebuah kebun, rasio pohon mangga : rambutan = 4 : 7. Banyak pohon rambutan 63. Berapa banyak pohon mangga?",
  "answer": 36,
  "explanation": "Satu bagian = 63 : 7 = 9, jadi mangga 4 × 9 = 36."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Kelereng merah dan biru berbanding 5 : 3, jumlahnya 96 butir. Berapa butir kelereng merah?",
  "answer": 60,
  "explanation": "5 + 3 = 8 bagian, 1 bagian = 12. Merah 5 × 12 = 60."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Rasio siswa yang ikut basket : voli = 2 : 3. Bagian siswa yang ikut voli dari keduanya adalah…",
  "options": [
   "3/5",
   "3/2",
   "2/5",
   "2/3"
  ],
  "answer": "A",
  "explanation": "2 + 3 = 5 bagian, voli 3 bagian: 3/5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang Rp270.000 dibagi untuk Ana, Bima, dan Cita dengan rasio 2 : 3 : 4. Berapa rupiah bagian Bima? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 90000,
  "explanation": "9 bagian, 1 bagian = 30.000. Bima 3 × 30.000 = 90.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Isi kotaknya:  4 : 7 = □ : 49",
  "answer": 28,
  "explanation": "7 menjadi 49 berarti dikali 7, jadi 4 × 7 = 28."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Isi kotaknya:  2,5 : 4 = 10 : □",
  "answer": 16,
  "explanation": "2,5 menjadi 10 berarti dikali 4, jadi 4 × 4 = 16."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga 5 buku tulis Rp17.500. Berapa rupiah harga 8 buku tulis? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 28000,
  "explanation": "1 buku Rp3.500. 8 × 3.500 = 28.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pasangan rasio yang ekuivalen adalah…",
  "options": [
   "6 : 9 dan 10 : 15",
   "6 : 9 dan 9 : 6",
   "4 : 5 dan 8 : 9",
   "3 : 4 dan 6 : 9"
  ],
  "answer": "A",
  "explanation": "6 : 9 = 2 : 3 dan 10 : 15 = 2 : 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Adonan A: 3 gelas tepung untuk 2 telur. Adonan B: 5 gelas tepung untuk 3 telur. Mana yang lebih banyak tepung per telurnya?",
  "options": [
   "B",
   "A",
   "sama"
  ],
  "answer": "A",
  "explanation": "A: 1,5 gelas per telur, B: 1,67 gelas per telur. B lebih banyak."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Resep untuk 6 porsi memakai 450 g daging. Berapa gram daging untuk 10 porsi?",
  "answer": 750,
  "explanation": "1 porsi 75 g, 10 porsi 750 g."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Peta berskala 1 : 400.000. Jarak dua kota pada peta 6 cm. Berapa km jarak sebenarnya?",
  "answer": 24,
  "explanation": "6 × 400.000 = 2.400.000 cm = 24 km."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jarak sebenarnya 35 km. Pada peta berskala 1 : 500.000, berapa cm jaraknya?",
  "answer": 7,
  "explanation": "35 km = 3.500.000 cm. 3.500.000 : 500.000 = 7 cm."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pada peta, 3 cm mewakili 12 km. Skala peta itu adalah…",
  "options": [
   "1 : 400.000",
   "1 : 4",
   "1 : 40.000",
   "1 : 4.000.000"
  ],
  "answer": "A",
  "explanation": "12 km = 1.200.000 cm. 1.200.000 : 3 = 400.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Denah berskala 1 : 200. Panjang kamar pada denah 2,5 cm. Berapa meter panjang kamar sebenarnya?",
  "answer": 5,
  "explanation": "2,5 × 200 = 500 cm = 5 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Gambar persegi panjang 4 cm × 6 cm diperbesar dengan faktor skala 3. Berapa cm keliling gambar barunya?",
  "answer": 60,
  "explanation": "Ukuran baru 12 cm × 18 cm, keliling 2 × (12 + 18) = 60 cm."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Foto 10 cm × 15 cm diperkecil menjadi lebar 4 cm. Panjang barunya adalah…",
  "options": [
   "6 cm",
   "9 cm",
   "10 cm",
   "3 cm"
  ],
  "answer": "A",
  "explanation": "Faktor skala 4/10 = 0,4. 15 × 0,4 = 6 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah motor menempuh 150 km dalam 2½ jam. Berapa km/jam kecepatan rata-ratanya?",
  "answer": 60,
  "explanation": "150 : 2,5 = 60 km/jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ubah 20 m/detik menjadi km/jam.",
  "answer": 72,
  "explanation": "20 m/detik × 3.600 detik = 72.000 m per jam = 72 km/jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah mobil melaju 80 km/jam. Berapa km jarak yang ditempuh dalam 45 menit?",
  "answer": 60,
  "explanation": "45 menit = ¾ jam. 80 × ¾ = 60 km."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kemasan teh manakah yang paling murah per kantong?",
  "options": [
   "50 kantong Rp22.500",
   "25 kantong Rp12.000",
   "10 kantong Rp5.000",
   "100 kantong Rp48.000"
  ],
  "answer": "A",
  "explanation": "Per kantong: Rp450; Rp480; Rp500; Rp480. Paling murah 50 kantong."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Keran mengalirkan 12 liter air per menit. Berapa menit untuk mengisi bak 300 liter?",
  "answer": 25,
  "explanation": "300 : 12 = 25 menit."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jantung berdetak 18 kali dalam 15 detik. Berapa detak per menit?",
  "answer": 72,
  "explanation": "15 detik × 4 = 1 menit, jadi 18 × 4 = 72."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persediaan makanan cukup untuk 30 ekor ayam selama 12 hari. Jika ayamnya 40 ekor, berapa hari persediaan itu cukup?",
  "answer": 9,
  "explanation": "Berbalik nilai: 30 × 12 = 360, lalu 360 : 40 = 9 hari."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Perjalanan dengan kecepatan 60 km/jam memerlukan 4 jam. Berapa jam jika kecepatannya 80 km/jam?",
  "answer": 3,
  "explanation": "Jarak 240 km. 240 : 80 = 3 jam."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pasangan besaran manakah yang berbalik nilai?",
  "options": [
   "banyak pekerja dan lama pekerjaan selesai",
   "banyak buku dan harga totalnya",
   "jarak tempuh dan bensin yang dipakai",
   "banyak porsi dan banyak bahan"
  ],
  "answer": "A",
  "explanation": "Makin banyak pekerja, makin cepat selesai: hasil kalinya tetap."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Grafik hubungan banyak barang dan harga totalnya berupa garis lurus melalui titik (0, 0) dan (4, 20.000). Harga 7 barang adalah…",
  "options": [
   "Rp35.000",
   "Rp28.000",
   "Rp27.000",
   "Rp140.000"
  ],
  "answer": "A",
  "explanation": "Harga per barang 20.000 : 4 = 5.000, jadi 7 barang Rp35.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Misalkan kurs 1 USD = Rp16.000. Berapa USD yang didapat dari Rp400.000?",
  "answer": 25,
  "explanation": "400.000 : 16.000 = 25 USD."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python print(150 / 2.5) ?",
  "options": [
   "60.0",
   "60",
   "375.0",
   "6.0"
  ],
  "answer": "A",
  "explanation": "150 : 2,5 = 60, dan pembagian / selalu menghasilkan float: 60.0."
 }
];

const CHALLENGE_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rasio uang Ani : Budi = 5 : 3. Setelah Ani memberi Budi Rp8.000, rasionya menjadi 1 : 1. Berapa rupiah uang Ani mula-mula? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 40000,
  "explanation": "Selisihnya 2 bagian = 16.000 (Ani memberi 8.000 agar sama), jadi 1 bagian 8.000 dan Ani 5 × 8.000 = 40.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rasio umur kakak : adik sekarang 5 : 2. Enam tahun lagi rasionya 2 : 1. Berapa tahun umur kakak sekarang?",
  "answer": 30,
  "explanation": "Misal umur 5k dan 2k. 5k + 6 = 2(2k + 6), jadi k = 6. Kakak 30 tahun."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diketahui a : b = 3 : 4 dan b : c = 6 : 5. Rasio a : b : c adalah…",
  "options": [
   "9 : 12 : 10",
   "3 : 4 : 5",
   "18 : 24 : 25",
   "9 : 12 : 15"
  ],
  "answer": "A",
  "explanation": "Samakan b: a : b = 9 : 12 dan b : c = 12 : 10. Jadi 9 : 12 : 10."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diketahui p : q = 2 : 5 dan q : r = 3 : 4. Jika r = 40, berapakah p?",
  "answer": 12,
  "explanation": "p : q : r = 6 : 15 : 20. r = 40 berarti 1 bagian 2, jadi p = 12."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Campuran 24 liter berisi sirup dan air dengan rasio 1 : 5. Berapa liter sirup harus ditambahkan agar rasionya menjadi 1 : 4?",
  "answer": 1,
  "explanation": "Sirup 4 L dan air 20 L. Agar 1 : 4, sirup harus 20 : 4 = 5 L, jadi ditambah 1 L."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jarak dua kota pada peta berskala 1 : 250.000 adalah 18 cm. Mobil berangkat pukul 07.15 dengan kecepatan rata-rata 60 km/jam. Mobil tiba pukul…",
  "options": [
   "08.00",
   "07.45",
   "08.15",
   "09.30"
  ],
  "answer": "A",
  "explanation": "18 × 250.000 cm = 45 km. 45 : 60 = ¾ jam = 45 menit. 07.15 + 45 menit = 08.00."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Luas sebuah taman pada denah berskala 1 : 500 adalah 24 cm². Berapa m² luas taman sebenarnya?",
  "answer": 600,
  "explanation": "Luas berskala kuadrat: 24 × 500² cm² = 6.000.000 cm² = 600 m²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah foto diperbesar sehingga kelilingnya menjadi 3 kali semula. Berapa kali luasnya menjadi?",
  "answer": 9,
  "explanation": "Faktor skala 3 untuk panjang, jadi luas menjadi 3² = 9 kali."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Peta pertama berskala 1 : 600.000. Peta itu difotokopi diperbesar dengan faktor skala 1,5. Skala peta baru adalah 1 : n. Berapakah n?",
  "answer": 400000,
  "explanation": "Jarak di peta jadi 1,5 kali, jadi 1,5 cm mewakili 600.000 cm, atau 1 cm mewakili 400.000 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Andi bersepeda 12 km/jam dan Budi 18 km/jam dari dua tempat berjarak 45 km, saling mendekat, berangkat bersamaan. Setelah berapa jam mereka bertemu? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 1.5,
  "explanation": "Mereka mendekat 12 + 18 = 30 km setiap jam. 45 : 30 = 1,5 jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Doni berangkat pukul 06.00 bersepeda 15 km/jam. Pukul 07.00 kakaknya menyusul dengan motor 45 km/jam lewat jalan yang sama. Berapa jam setelah kakak berangkat ia menyusul Doni? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 0.5,
  "explanation": "Saat kakak berangkat, Doni sudah 15 km di depan. Selisih kecepatan 30 km/jam, jadi 15 : 30 = 0,5 jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pergi sejauh 120 km dengan kecepatan 60 km/jam, pulang lewat jalan yang sama dengan 40 km/jam. Berapa km/jam kecepatan rata-rata seluruh perjalanan?",
  "answer": 48,
  "explanation": "Waktu 2 jam + 3 jam = 5 jam untuk 240 km. 240 : 5 = 48 km/jam (bukan 50)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Keran A mengisi bak dalam 4 jam, keran B dalam 12 jam. Jika keduanya dibuka bersama, berapa jam bak penuh?",
  "answer": 3,
  "explanation": "Setiap jam A mengisi 1/4 dan B 1/12, bersama 1/3 bak. Jadi 3 jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Keran mengisi kolam dalam 6 jam, sedangkan lubang di dasarnya mengosongkan kolam penuh dalam 10 jam. Jika keran dibuka saat kolam kosong dan lubang tidak ditutup, berapa jam kolam penuh?",
  "answer": 15,
  "explanation": "Setiap jam bertambah 1/6 − 1/10 = 1/15 kolam, jadi 15 jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "12 pekerja dapat menyelesaikan sebuah rumah dalam 30 hari. Setelah 10 hari bekerja, 4 pekerja berhenti. Berapa hari lagi sisa pekerjaan selesai?",
  "answer": 30,
  "explanation": "Sisa pekerjaan setara 12 × 20 = 240 hari-orang. Dengan 8 pekerja: 240 : 8 = 30 hari."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persediaan beras cukup untuk 40 orang selama 15 hari. Setelah 3 hari, datang 8 orang lagi. Berapa hari lagi persediaan itu habis?",
  "answer": 10,
  "explanation": "Sisa cukup untuk 40 orang selama 12 hari = 480 hari-orang. Untuk 48 orang: 480 : 48 = 10 hari."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga 1 kg daging naik 20% menjadi Rp144.000. Berapa rupiah harga 750 g daging sebelum naik? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 90000,
  "explanation": "Harga lama 144.000 : 1,2 = 120.000 per kg. 0,75 × 120.000 = 90.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Kurs beli 1 SGD = Rp11.800 dan kurs jual 1 SGD = Rp12.000 (bank menjual SGD ke kita dengan kurs jual). Rina menukar Rp600.000 menjadi SGD, lalu langsung menukarnya kembali ke rupiah. Berapa rupiah uangnya sekarang? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 590000,
  "explanation": "Rp600.000 : 12.000 = 50 SGD. Dijual kembali ke bank: 50 × 11.800 = 590.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "x dan y berbalik nilai. Jika x dijadikan 4 kali semula, y menjadi…",
  "options": [
   "1/4 kali semula",
   "4 kali semula",
   "tetap",
   "16 kali semula"
  ],
  "answer": "A",
  "explanation": "x × y tetap, jadi jika x dikali 4, y harus dibagi 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "x dan y senilai (proporsional). Jika x naik 30%, maka y…",
  "options": [
   "naik 30%",
   "turun 30%",
   "naik 3%",
   "tetap"
  ],
  "answer": "A",
  "explanation": "y = k × x, jadi y berubah dengan faktor yang sama, 1,3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Dua roda gigi saling berkait. Roda A bergigi 24 dan roda B bergigi 36. Jika A berputar 60 kali, B berputar…",
  "options": [
   "40 kali",
   "90 kali",
   "60 kali",
   "36 kali"
  ],
  "answer": "A",
  "explanation": "Banyak gigi × putaran sama: 24 × 60 = 1.440, dan 1.440 : 36 = 40."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bensin 1 liter cukup untuk 12 km. Harga bensin Rp10.000 per liter. Berapa rupiah biaya bensin untuk perjalanan pulang-pergi ke kota yang berjarak 90 km? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 150000,
  "explanation": "Pulang-pergi 180 km. 180 : 12 = 15 liter. 15 × 10.000 = 150.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang paling cepat?",
  "options": [
   "25 m/detik",
   "80 km/jam",
   "1.400 m/menit",
   "0,4 km/menit"
  ],
  "answer": "A",
  "explanation": "Ubah ke km/jam: 25 m/detik = 90; 1.400 m/menit = 84; 0,4 km/menit = 24; 80 km/jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Model pesawat berskala 1 : 72 memiliki rentang sayap 50 cm. Berapa meter rentang sayap pesawat aslinya?",
  "answer": 36,
  "explanation": "50 × 72 = 3.600 cm = 36 m."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   a, b = 48, 80   lalu   import math; g = math.gcd(a, b); print(a // g, b // g)",
  "options": [
   "3 5",
   "16 16",
   "6 10",
   "5 3"
  ],
  "answer": "A",
  "explanation": "FPB(48, 80) = 16. 48 : 16 = 3, 80 : 16 = 5."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Peta berskala 1 : 300.000. Jarak rumah ke pantai pada peta 10 cm. Ayah mengemudi 45 km/jam. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Jarak sebenarnya dalam km",
    "answer": "30"
   },
   {
    "prompt": "Waktu tempuh dalam menit",
    "answer": "40"
   }
  ],
  "explanation": "10 × 300.000 = 3.000.000 cm = 30 km. 30 : 45 = ⅔ jam = 40 menit."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Uang Rp1.200.000 dibagi untuk A, B, C dengan rasio ½ : ⅓ : ⅙. Kerjakan langkah demi langkah (tulis angka tanpa titik ribuan).",
  "steps": [
   {
    "prompt": "Rasio bilangan bulat a : b : c, berapa a (dengan c = 1)?",
    "answer": "3"
   },
   {
    "prompt": "Bagian A",
    "answer": "600000"
   },
   {
    "prompt": "Bagian C",
    "answer": "200000"
   }
  ],
  "explanation": "Kalikan 6: 3 : 2 : 1, total 6 bagian. 1 bagian = 200.000. A = 600.000, C = 200.000."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Rina menghitung kecepatan rata-rata: pergi 60 km dengan 30 km/jam, pulang 60 km dengan 60 km/jam. Di baris mana ia pertama kali salah?",
  "lines": [
   "Waktu pergi = 60 : 30 = 2 jam",
   "Waktu pulang = 60 : 60 = 1 jam",
   "Kecepatan rata-rata = (30 + 60) : 2",
   "= 45 km/jam"
  ],
  "wrongIndex": 2,
  "correction": "",
  "explanation": "Kecepatan rata-rata = jarak total : waktu total = 120 : 3 = 40 km/jam, bukan rata-rata kedua kecepatan."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Toni menghitung luas sebenarnya dari denah berskala 1 : 100 dengan luas 12 cm². Di baris mana ia pertama kali salah?",
  "lines": [
   "Skala 1 : 100, jadi 1 cm mewakili 100 cm",
   "Luas sebenarnya = 12 × 100 cm²",
   "= 1.200 cm²"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Luas memakai faktor skala kuadrat: 12 × 100² = 120.000 cm² = 12 m²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tiga pekerja A, B, C dibayar sebanding dengan lama kerjanya: 4 hari, 6 hari, dan 5 hari. Upah totalnya Rp2.250.000. Berapa rupiah upah B? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 900000,
  "explanation": "Total 15 hari, 1 hari = 150.000. B: 6 × 150.000 = 900.000."
 }
];

const PREP_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (−2)³ × ¾ − (−1,5)²  Tulis bilangan negatif dengan tanda minus, misalnya -7. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": -8.25,
  "explanation": "(−2)³ = −8, −8 × ¾ = −6. (−1,5)² = 2,25. −6 − 2,25 = −8,25."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rasio FPB(24, 40) : KPK(24, 40) = 1 : n. Berapakah n?",
  "answer": 15,
  "explanation": "FPB = 8 dan KPK = 120. 8 : 120 = 1 : 15."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Suhu di dataran tinggi −3,5 °C pada pukul 05.00 dan naik teratur 1,5 °C setiap jam. Berapa suhunya pukul 09.00 (dalam °C)? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 2.5,
  "explanation": "Naik 4 × 1,5 = 6 derajat. −3,5 + 6 = 2,5 °C."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang Rp540.000 dibagi untuk tiga anak dengan rasio 0,5 : ¾ : 1. Berapa rupiah bagian yang terbesar? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 240000,
  "explanation": "Kalikan 4: 2 : 3 : 4, total 9 bagian, 1 bagian 60.000. Terbesar 4 × 60.000 = 240.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan prima p dan q memenuhi p × q = 77 dan p < q. Rasio p : q adalah…",
  "options": [
   "7 : 11",
   "1 : 77",
   "11 : 7",
   "7 : 77"
  ],
  "answer": "A",
  "explanation": "77 = 7 × 11, jadi p = 7, q = 11."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga 2½ kg anggur Rp95.000. Harga anggur naik 10%. Berapa rupiah harga 1,5 kg anggur sekarang? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 62700,
  "explanation": "Per kg 38.000, naik 10% menjadi 41.800. 1,5 × 41.800 = 62.700."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada peta berskala 1 : 200.000, sebuah jalan lurus panjangnya 4,5 cm. Pelari menempuhnya dengan kecepatan 10 km/jam. Berapa menit waktunya?",
  "answer": 54,
  "explanation": "4,5 × 200.000 = 900.000 cm = 9 km. 9 : 10 = 0,9 jam = 54 menit."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang nilainya bilangan bulat negatif?",
  "options": [
   "(−12) : (½ − 2)  × (−1)",
   "(−⅔) × (−9)",
   "−0,5 × (−0,5)",
   "(−3)² : 4,5"
  ],
  "answer": "A",
  "explanation": "½ − 2 = −1,5; (−12) : (−1,5) = 8; 8 × (−1) = −8. Yang lain 6; 0,25; 2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua bilangan berbanding 4 : 9 dan FPB-nya 6. Berapa KPK kedua bilangan itu?",
  "answer": 216,
  "explanation": "Bilangannya 24 dan 54 (FPB 4 dan 9 adalah 1). KPK = 6 × 4 × 9 = 216."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rata-rata nilai 5 siswa adalah 7,4. Jika ditambah nilai Dika, rata-ratanya menjadi 7,5. Berapa nilai Dika?",
  "answer": 8,
  "explanation": "Jumlah 5 nilai 37; jumlah 6 nilai 45. Nilai Dika 45 − 37 = 8."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persediaan makanan cukup untuk 24 kucing selama 10 hari. Setelah 4 hari, 6 kucing diadopsi. Berapa hari lagi sisa persediaan habis?",
  "answer": 8,
  "explanation": "Sisa cukup untuk 24 kucing selama 6 hari = 144 hari-kucing. Untuk 18 kucing: 144 : 18 = 8 hari."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika x = −⅔, nilai dari x² − x adalah…",
  "options": [
   "10/9",
   "−2/9",
   "2/9",
   "−10/9"
  ],
  "answer": "A",
  "explanation": "x² = 4/9, −x = ⅔ = 6/9. 4/9 + 6/9 = 10/9."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa angka satuan dari 9¹⁰¹ + 4¹⁰¹?",
  "answer": 3,
  "explanation": "9 pangkat ganjil berakhir 9, 4 pangkat ganjil berakhir 4. 9 + 4 = 13, angka satuan 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diskon 25% membuat harga sebuah buku menjadi Rp63.000. Berapa rupiah yang dihemat? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 21000,
  "explanation": "Harga awal 63.000 : 0,75 = 84.000. Hemat 84.000 − 63.000 = 21.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah lampu berkedip setiap ¾ detik dan lampu lain setiap 1¼ detik. Keduanya baru saja berkedip bersamaan. Setelah berapa detik keduanya berkedip bersamaan lagi? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 3.75,
  "explanation": "¾ = 3/4 dan 1¼ = 5/4. KPK dalam perempat detik: KPK(3, 5) = 15, jadi 15/4 = 3,75 detik."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Rasio laki-laki : perempuan di kelas A 3 : 5 (32 siswa) dan di kelas B 2 : 3 (30 siswa). Jika kedua kelas digabung, rasio laki-laki : perempuan adalah…",
  "options": [
   "12 : 19",
   "5 : 8",
   "3 : 5",
   "24 : 31"
  ],
  "answer": "A",
  "explanation": "A: 12 laki-laki, 20 perempuan. B: 12 laki-laki, 18 perempuan. Gabungan 24 : 38 = 12 : 19."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Kolam 3,6 m³ diisi keran 30 liter per menit dan bocor 6 liter per menit. Berapa jam kolam penuh? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 2.5,
  "explanation": "Bertambah 24 liter per menit. 3.600 : 24 = 150 menit = 2,5 jam."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python print(-7 // 2, (-7) % 2, 7 / 2) ?",
  "options": [
   "-4 1 3.5",
   "-3 -1 3.5",
   "-4 1 3",
   "-3 1 3.5"
  ],
  "answer": "A",
  "explanation": "// membulatkan ke bawah: −3,5 → −4. Sisa −7 − 2 × (−4) = 1. 7 / 2 = 3.5."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Eka menghitung ⅖ dari 35% dari Rp200.000. Di baris mana ia pertama kali salah?",
  "lines": [
   "35% dari 200.000 = 70.000",
   "⅖ dari 70.000 = 70.000 : 2 × 5",
   "= 175.000"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "⅖ dari 70.000 = 70.000 : 5 × 2 = 28.000. Eka membalik pembilang dan penyebut."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Pak Rudi membeli 4 kg kopi seharga Rp360.000, lalu menjualnya dalam kemasan 250 g seharga Rp27.000. Kerjakan langkah demi langkah (tulis angka tanpa titik ribuan).",
  "steps": [
   {
    "prompt": "Banyak kemasan",
    "answer": "16"
   },
   {
    "prompt": "Hasil penjualan",
    "answer": "432000"
   },
   {
    "prompt": "Persen keuntungan",
    "answer": "20"
   }
  ],
  "explanation": "4 kg : 0,25 kg = 16 kemasan. 16 × 27.000 = 432.000. Untung 72.000 : 360.000 = 20%."
 }
];

const UAS_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: −1½ × (−2)² + 18 : (−⅔) Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -33,
  "explanation": "−1½ × 4 = −6. 18 : (−⅔) = −27. −6 − 27 = −33."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rasio banyak faktor positif dari 48 terhadap banyak faktor positif dari 18 adalah 5 : n. Berapakah n?",
  "answer": 3,
  "explanation": "48 = 2⁴ × 3 punya 10 faktor; 18 = 2 × 3² punya 6 faktor. 10 : 6 = 5 : 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Saldo kas kelas −Rp35.000. Setiap minggu, 20 siswa masing-masing membayar Rp2.500. Setelah berapa minggu saldo kas tepat Rp115.000?",
  "answer": 3,
  "explanation": "Setiap minggu bertambah 50.000. Dari −35.000 ke 115.000 naik 150.000, yaitu 3 minggu."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang Rp720.000 dibagi untuk A, B, C dengan rasio ⅓ : ¼ : ⅙. Berapa rupiah bagian B? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 240000,
  "explanation": "Kalikan 12: 4 : 3 : 2, total 9 bagian, 1 bagian 80.000. B = 3 × 80.000 = 240.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang nilainya paling dekat dengan 1?",
  "options": [
   "11/12",
   "1,1",
   "0,88",
   "9/8"
  ],
  "answer": "A",
  "explanation": "Selisih dengan 1: 1/12 ≈ 0,083; 0,1; 0,12; 0,125. Paling dekat 11/12."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga 6 buku Rp48.000 dan harga 4 pensil Rp14.000. Ani membeli 3 buku dan 5 pensil, lalu mendapat diskon 10%. Berapa rupiah yang ia bayar? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 37350,
  "explanation": "Buku Rp8.000, pensil Rp3.500. 24.000 + 17.500 = 41.500. Diskon 10%: 41.500 × 0,9 = 37.350."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada peta berskala 1 : 150.000, sebuah danau berbentuk persegi panjang 2 cm × 4 cm. Berapa km² luas danau sebenarnya?",
  "answer": 18,
  "explanation": "2 cm mewakili 3 km dan 4 cm mewakili 6 km. Luas 3 × 6 = 18 km²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada berapa bilangan bulat n yang memenuhi −3 < 2n ≤ 9?",
  "answer": 6,
  "explanation": "−1,5 < n ≤ 4,5, jadi n = −1, 0, 1, 2, 3, 4: ada 6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah pekerjaan selesai dalam 15 hari oleh 8 orang. Supaya selesai dalam 10 hari, berapa orang TAMBAHAN yang diperlukan?",
  "answer": 4,
  "explanation": "8 × 15 = 120 hari-orang. 120 : 10 = 12 orang, jadi tambah 4."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan rasional di antara ⅗ dan ⅔ adalah…",
  "options": [
   "0,63",
   "0,59",
   "0,67",
   "0,7"
  ],
  "answer": "A",
  "explanation": "⅗ = 0,6 dan ⅔ = 0,666… Hanya 0,63 di antaranya."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rasio umur ibu : anak sekarang 4 : 1. Lima tahun lagi rasionya 3 : 1. Berapa tahun umur ibu sekarang?",
  "answer": 40,
  "explanation": "Misal umur 4k dan k. 4k + 5 = 3(k + 5), jadi k = 10. Ibu 40 tahun, anak 10 tahun."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: (½ + ⅓) : (½ − ⅓)",
  "answer": 5,
  "explanation": "½ + ⅓ = 5/6 dan ½ − ⅓ = 1/6. 5/6 : 1/6 = 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah barang dijual Rp96.000 dan pedagang untung 20%. Berapa rupiah harga belinya? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 80000,
  "explanation": "Harga jual = 1,2 × harga beli, jadi beli 96.000 : 1,2 = 80.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah bilangan jika dibagi 6 bersisa 4 dan jika dibagi 8 bersisa 6. Bilangan asli terkecil yang memenuhi adalah…",
  "answer": 22,
  "explanation": "Bilangan + 2 habis dibagi 6 dan 8, jadi kelipatan KPK = 24. Bilangannya 22."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kecepatan A : B = 3 : 4. A menempuh sebuah jarak dalam 1 jam 20 menit. B menempuh jarak yang sama dalam…",
  "options": [
   "60 menit",
   "1 jam 47 menit",
   "1 jam 20 menit",
   "45 menit"
  ],
  "answer": "A",
  "explanation": "Waktu berbalik nilai dengan kecepatan: 80 menit × 3/4 = 60 menit."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Seutas pita 4,8 m dipotong menjadi beberapa potong sepanjang ⅗ m. Setiap potong dijual Rp1.250. Berapa rupiah hasil penjualannya? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 10000,
  "explanation": "4,8 : 0,6 = 8 potong. 8 × 1.250 = 10.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Gambar persegi dengan sisi 8 cm diperkecil dengan faktor skala 0,75. Berapa cm² luas gambar barunya?",
  "answer": 36,
  "explanation": "Sisi baru 6 cm, luas 36 cm²."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   from fractions import Fraction   lalu   print(Fraction(2, 3) * Fraction(9, 4) - 1)",
  "options": [
   "1/2",
   "3/2",
   "6/12",
   "0.5"
  ],
  "answer": "A",
  "explanation": "⅔ × 9/4 = 3/2, dikurangi 1 menjadi 1/2."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Gilang mencari bilangan bulat terbesar yang kurang dari −2,4. Di baris mana ia pertama kali salah?",
  "lines": [
   "Pada garis bilangan, −2,4 terletak di antara −3 dan −2",
   "Bilangan bulat yang kurang dari −2,4 ada di kiri −2,4",
   "Yang terbesar di antaranya adalah −2"
  ],
  "wrongIndex": 2,
  "correction": "",
  "explanation": "−2 ada di kanan −2,4, jadi lebih besar. Yang terbesar di kiri −2,4 adalah −3."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Bus berangkat pukul 13.40. Jarak pada peta berskala 1 : 400.000 adalah 15 cm, dan bus melaju 48 km/jam. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Jarak sebenarnya dalam km",
    "answer": "60"
   },
   {
    "prompt": "Waktu tempuh dalam menit",
    "answer": "75"
   },
   {
    "prompt": "Bus tiba pukul (tulis seperti 15.10)",
    "answer": "14.55"
   }
  ],
  "explanation": "15 × 400.000 cm = 60 km. 60 : 48 = 1,25 jam = 75 menit. 13.40 + 1 jam 15 menit = 14.55."
 }
];

export const TESTS_BAB3: TestContent = {
  chapterTitle: "Bab 3:",
  quizzes: [
    normalTest("Ujian Bab 3 — Rasio", [
      ...reuse(OLD, "Try Out Standar — Bab 3: Rasio", [1, 2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 20, 22]),
      ...reuse(OLD, "Latihan Penguasaan — Bab 3: Rasio", [5, 10, 13]),
      ...NORMAL_NEW,
    ]),
    challengeTest("Ujian Tantangan Bab 3 — Rasio", [
      ...reuse(OLD, "Try Out Pengayaan — Bab 3: Rasio", [0, 1, 2, 4, 6, 7, 12, 15, 17, 19]),
      ...reuse(OLD, "Latihan Terpadu — Bab 3: Rasio", [1, 2, 7, 8, 11]),
      ...reuse(OLD, "Ujian — Bab 3: Rasio", [14, 15, 16, 17, 19]),
      ...CHALLENGE_NEW,
    ]),
    prepSemesterTest("Persiapan UAS — Semester 1 (Bab 1–3)", [
      ...reuse(OLD, "Persiapan UAS — Semester 1 (Bab 1–3)", [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 26, 27, 28, 30, 32, 34, 36, 38]),
      ...PREP_NEW,
    ]),
    semesterTest("Ujian Akhir Semester 1 (Bab 1–3)", [
      ...reuse(OLD, "Ujian Akhir Semester — Semester 1 (Bab 1–3)", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 26, 28, 30, 31, 34, 35, 37]),
      ...UAS_NEW,
    ]),
  ],
};
