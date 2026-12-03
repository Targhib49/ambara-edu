/**
 * Matematika SMP Kelas 7 — the course's last chapter, "Ujian Akhir Kelas 7"
 * (format: math-tests-types.ts):
 *  - Ujian Akhir Kelas 7: Bab 1–6, 40 new questions + 10 unused ones from the
 *    archived semester 1 tests.
 *  - Ujian Akhir Tantangan Kelas 7: minus scoring (+4 right, −1 wrong, 0 blank),
 *    so multiple choice only; 40 new + 10 unused archived Pengayaan items.
 * Every new answer was computed or checked in Python (scratch generator bf.py).
 */
import type { Question } from "./math-types";
import { finalTest, minusTest, reuse, type TestContent } from "./math-tests-types";
import { CHAPTER_QUIZZES as OLD1 } from "./math-bab1-chapter";
import { BAB2_CHAPTER } from "./math-bab2-chapter";
import { BAB3_CHAPTER } from "./math-bab3-chapter";

const OLD3 = BAB3_CHAPTER.quizzes;

const FINAL_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: −48 : (−6) − 3 × (−5) + (−20)",
  "answer": 3,
  "explanation": "8 + 15 − 20 = 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Suhu sebuah kota pukul 06.00 adalah −7 °C dan naik 3 °C setiap jam. Pukul berapa suhunya tepat 8 °C? Jawab berapa jam setelah pukul 06.00.",
  "answer": 5,
  "explanation": "Naik 15 derajat, 15 : 3 = 5 jam."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tentukan KPK dari 14, 21, dan 35.",
  "answer": 210,
  "explanation": "14 = 2 × 7, 21 = 3 × 7, 35 = 5 × 7. KPK = 2 × 3 × 5 × 7 = 210."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ada 36 buku tulis dan 54 pensil yang dibagikan sama rata ke sebanyak mungkin kelompok tanpa sisa. Berapa pensil yang diterima setiap kelompok?",
  "answer": 3,
  "explanation": "FPB(36, 54) = 18 kelompok. Pensil per kelompok 54 : 18 = 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil dari (−2)³ − (−3)² adalah…",
  "options": [
   "−17",
   "1",
   "−1",
   "17"
  ],
  "answer": "A",
  "explanation": "−8 − 9 = −17."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa sisa pembagian 7⁵⁰ oleh 10 (angka satuannya)?",
  "answer": 9,
  "explanation": "Angka satuan 7ⁿ: 7, 9, 3, 1 berulang. 50 = 4 × 12 + 2, jadi 9."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan prima di antara 40 dan 50 adalah…",
  "options": [
   "41, 43, 47",
   "41, 43, 47, 49",
   "41, 47",
   "43, 47, 49"
  ],
  "answer": "A",
  "explanation": "49 = 7 × 7 bukan prima."
 },
 {
  "type": "FRACTION",
  "points": 2,
  "prompt": "Hitung: 2/3 − 5/8 + 1/4 Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2. Pecahan campuran ditulis sebagai pecahan biasa.",
  "answer": "7/24",
  "explanation": "Penyebut 24: 16/24 − 15/24 + 6/24 = 7/24."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 1¼ × (−2,4) : 0,5 Tulis bilangan negatif dengan tanda minus, misalnya -7.",
  "answer": -6,
  "explanation": "1,25 × (−2,4) = −3, lalu −3 : 0,5 = −6."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Urutan 0,45; 4/9; 9/20; 0,4 dari yang TERBESAR adalah…",
  "options": [
   "0,45 = 9/20; 4/9; 0,4",
   "4/9; 0,45 = 9/20; 0,4",
   "0,4; 4/9; 0,45 = 9/20",
   "9/20; 0,45; 0,4; 4/9"
  ],
  "answer": "A",
  "explanation": "4/9 = 0,444…, 9/20 = 0,45. Jadi 0,45 = 9/20 > 0,444… > 0,4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Harga celana Rp180.000 didiskon 15%. Berapa rupiah harga setelah diskon? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 153000,
  "explanation": "Diskon 27.000. 180.000 − 27.000 = 153.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dari 80 siswa, 28 siswa naik sepeda ke sekolah. Berapa persennya? Tulis angkanya saja, tanpa tanda %.",
  "answer": 35,
  "explanation": "28/80 = 0,35 = 35%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bulatkan 15,6849 ke satu angka desimal. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 15.7,
  "explanation": "Angka kedua 8 ≥ 5, jadi 15,6 naik menjadi 15,7."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang Rp450.000 dibagi untuk dua anak dengan rasio 4 : 5. Berapa rupiah bagian yang lebih kecil? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 200000,
  "explanation": "9 bagian, 1 bagian 50.000. Bagian kecil 200.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Peta berskala 1 : 800.000. Jarak dua kota 56 km. Berapa cm jaraknya pada peta?",
  "answer": 7,
  "explanation": "56 km = 5.600.000 cm. 5.600.000 : 800.000 = 7 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Mobil menempuh 210 km dalam 3½ jam. Berapa km yang ditempuh dalam 5 jam dengan kecepatan yang sama?",
  "answer": 300,
  "explanation": "Kecepatan 60 km/jam. 5 × 60 = 300 km."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah pekerjaan selesai dalam 18 hari oleh 10 orang. Berapa hari jika dikerjakan 15 orang?",
  "answer": 12,
  "explanation": "10 × 18 = 180 hari-orang, 180 : 15 = 12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kemasan susu manakah yang paling murah per liter?",
  "options": [
   "2 L seharga Rp36.000",
   "1 L seharga Rp19.000",
   "250 mL seharga Rp5.000",
   "1,5 L seharga Rp28.500"
  ],
  "answer": "A",
  "explanation": "Per liter: Rp18.000; Rp19.000; Rp20.000; Rp19.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ubah 54 km/jam menjadi m/detik.",
  "answer": 15,
  "explanation": "54.000 m : 3.600 detik = 15 m/detik."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Misalkan kurs 1 EUR = Rp17.500. Berapa rupiah untuk 40 EUR? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 700000,
  "explanation": "40 × 17.500 = 700.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk sederhana dari 5p − 2(p − 3q) + q adalah…",
  "options": [
   "3p + 7q",
   "3p + 5q",
   "3p − 5q",
   "7p + 7q"
  ],
  "answer": "A",
  "explanation": "5p − 2p + 6q + q = 3p + 7q."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai x² − 3x + 2 untuk x = −4.",
  "answer": 30,
  "explanation": "16 + 12 + 2 = 30."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari x² + 9x + 20 adalah…",
  "options": [
   "(x + 4)(x + 5)",
   "(x + 2)(x + 10)",
   "(x + 1)(x + 20)",
   "(x − 4)(x − 5)"
  ],
  "answer": "A",
  "explanation": "Hasil kali 20, jumlah 9: 4 dan 5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari (x + 7)(x − 3) adalah…",
  "options": [
   "x² + 4x − 21",
   "x² − 4x − 21",
   "x² + 10x − 21",
   "x² + 4x + 21"
  ],
  "answer": "A",
  "explanation": "x² − 3x + 7x − 21."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Taksi online: Rp10.000 biaya awal + Rp3.500 per km. Berapa km perjalanan jika ongkosnya Rp45.000?",
  "answer": 10,
  "explanation": "45.000 − 10.000 = 35.000, dibagi 3.500 = 10 km."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola 2, 9, 16, 23, … Berapakah suku ke-30?",
  "answer": 205,
  "explanation": "Suku ke-n = 7n − 5. Suku ke-30 = 205."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kalimat \"lima lebihnya dari dua kali sebuah bilangan\" ditulis…",
  "options": [
   "2n + 5",
   "5n + 2",
   "2(n + 5)",
   "5 − 2n"
  ],
  "answer": "A",
  "explanation": "Dua kali bilangan, ditambah lima."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pelurus sebuah sudut 4 kali penyikunya. Berapa derajat sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 60,
  "explanation": "180 − x = 4(90 − x), 3x = 180, x = 60°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut sehadap besarnya (4x − 10)° dan (2x + 30)°. Berapa derajat sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 70,
  "explanation": "4x − 10 = 2x + 30, x = 20. Sudutnya 70°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut-sudut sebuah segitiga berbanding 1 : 2 : 6. Berapa derajat sudut terbesar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 120,
  "explanation": "9 bagian = 180°, 1 bagian 20°. Terbesar 120°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tiga sudut sebuah segi empat 75°, 105°, dan 2 kali sudut keempat. Berapa derajat sudut keempat? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 60,
  "explanation": "180 + 3x = 360, x = 60°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persegi panjang 15 cm × 9 cm sebangun dengan persegi panjang yang lebarnya 6 cm. Berapa cm panjangnya?",
  "answer": 10,
  "explanation": "Faktor skala 6/9 = 2/3. 15 × 2/3 = 10 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC dengan D di AB dan E di AC. AD = 8, DB = 4, AE = 10. Berapa panjang EC?",
  "answer": 5,
  "explanation": "8 : 4 = 10 : EC, EC = 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tongkat 2 m berbayangan 2,5 m; pada saat yang sama, bayangan pohon 15 m. Berapa meter tinggi pohon?",
  "answer": 12,
  "explanation": "t = 15 × 2 : 2,5 = 12 m."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang merupakan data numerik diskrit?",
  "options": [
   "banyak pengunjung perpustakaan per hari",
   "tinggi badan",
   "suhu udara",
   "jenis buku"
  ],
  "answer": "A",
  "explanation": "Diperoleh dengan membilang."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dari 45 siswa, 18 suka bermain musik. Berapa derajat sudut juringnya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 144,
  "explanation": "18/45 × 360 = 144°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang tabungan 4 minggu (ribu rupiah): 15, 20, 15, 30. Berapa persen tabungan minggu ke-4 dari total? Tulis angkanya saja, tanpa tanda %. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 37.5,
  "explanation": "Total 80 ribu. 30/80 = 37,5%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran 200 responden: juring A 54°. Berapa responden memilih A?",
  "answer": 30,
  "explanation": "54/360 × 200 = 30."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Untuk menunjukkan perkembangan berat badan seorang bayi setiap bulan, diagram yang paling cocok adalah…",
  "options": [
   "diagram garis",
   "diagram lingkaran",
   "piktogram",
   "tabel turus"
  ],
  "answer": "A",
  "explanation": "Perubahan terhadap waktu."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode Python   nilai = [7, 8, 8, 6, 8]   lalu   print(nilai.count(8), len(nilai))   mencetak…",
  "options": [
   "3 5",
   "8 5",
   "5 3",
   "3 8"
  ],
  "answer": "A",
  "explanation": "8 muncul 3 kali, dan ada 5 data."
 }
];

const FINAL_CHALLENGE_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Nilai dari 1 − 3 + 5 − 7 + 9 − 11 + … + 97 − 99 adalah…",
  "options": [
   "−50",
   "50",
   "−49",
   "0"
  ],
  "answer": "A",
  "explanation": "Pasangkan (1 − 3) + (5 − 7) + …: 25 pasang, masing-masing −2. Hasilnya −50."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Banyak bilangan bulat n sehingga (n + 6)/n juga bilangan bulat adalah…",
  "options": [
   "8",
   "4",
   "6",
   "12"
  ],
  "answer": "A",
  "explanation": "(n + 6)/n = 1 + 6/n, jadi n membagi 6: ±1, ±2, ±3, ±6, ada 8."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Angka satuan dari 3²⁰²⁶ + 7²⁰²⁶ adalah…",
  "options": [
   "8",
   "0",
   "4",
   "6"
  ],
  "answer": "A",
  "explanation": "2026 = 4 × 506 + 2. Angka satuan 3ⁿ berulang 3, 9, 7, 1 dan 7ⁿ berulang 7, 9, 3, 1, jadi keduanya berakhir 9. 9 + 9 = 18, angka satuannya 8."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bilangan asli terkecil yang habis dibagi 2, 3, 4, 5, dan 6 tetapi bersisa 1 jika dibagi 7 adalah…",
  "options": [
   "120",
   "60",
   "300",
   "420"
  ],
  "answer": "A",
  "explanation": "Kelipatan KPK = 60: 60, 120, … Yang bersisa 1 jika dibagi 7 adalah 120 (7 × 17 = 119)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "FPB(a, 36) = 12 dan KPK(a, 36) = 180. Nilai a adalah…",
  "options": [
   "60",
   "48",
   "72",
   "30"
  ],
  "answer": "A",
  "explanation": "a × 36 = 12 × 180 = 2.160, jadi a = 60. Cek: FPB(60, 36) = 12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Banyak faktor positif dari 360 adalah…",
  "options": [
   "24",
   "12",
   "18",
   "36"
  ],
  "answer": "A",
  "explanation": "360 = 2³ × 3² × 5, banyak faktor 4 × 3 × 2 = 24."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika a, b, c bilangan bulat negatif, manakah yang PASTI positif?",
  "options": [
   "a × b × c × (−1)",
   "a + b + c",
   "a × b × c",
   "a − b"
  ],
  "answer": "A",
  "explanation": "a × b × c negatif (tiga faktor negatif), dikali −1 menjadi positif. a − b bisa negatif."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hari ini Rabu. Hari apakah 2⁶ hari lagi?",
  "options": [
   "Kamis",
   "Rabu",
   "Jumat",
   "Selasa"
  ],
  "answer": "A",
  "explanation": "2⁶ = 64 = 7 × 9 + 1, jadi maju 1 hari: Kamis."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Nilai dari (1 + 1/2)(1 + 1/3)(1 + 1/4)…(1 + 1/9) adalah…",
  "options": [
   "5",
   "10",
   "9/2",
   "45/2"
  ],
  "answer": "A",
  "explanation": "= 3/2 × 4/3 × … × 10/9 = 10/2 = 5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Nilai dari 1/(1 × 2) + 1/(2 × 3) + … + 1/(9 × 10) adalah…",
  "options": [
   "9/10",
   "1",
   "1/10",
   "10/9"
  ],
  "answer": "A",
  "explanation": "Teleskopik: 1 − 1/10 = 9/10."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pecahan x/12 terletak di antara 1/3 dan 3/4 dan sudah paling sederhana. Banyak nilai x bulat yang mungkin adalah…",
  "options": [
   "2",
   "4",
   "3",
   "1"
  ],
  "answer": "A",
  "explanation": "4/12 < x/12 < 9/12, jadi x = 5, 6, 7, 8. Yang FPB-nya dengan 12 sama dengan 1 hanya 5 dan 7: ada 2."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Harga barang dinaikkan 20%, lalu diturunkan 20%. Harga akhirnya…",
  "options": [
   "4% lebih murah dari harga awal",
   "sama dengan harga awal",
   "4% lebih mahal",
   "2% lebih murah"
  ],
  "answer": "A",
  "explanation": "1,2 × 0,8 = 0,96, jadi turun 4%."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Setelah dua kali diskon 10% berturut-turut, harga sebuah tas Rp162.000. Harga awalnya adalah…",
  "options": [
   "Rp200.000",
   "Rp180.000",
   "Rp196.000",
   "Rp202.500"
  ],
  "answer": "A",
  "explanation": "0,9 × 0,9 = 0,81. 162.000 : 0,81 = 200.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Angka ke-2026 di belakang koma dari 1/7 = 0,142857142857… adalah…",
  "options": [
   "8",
   "1",
   "2",
   "7"
  ],
  "answer": "A",
  "explanation": "Pola 6 angka. 2026 = 6 × 337 + 4, jadi angka ke-4 pola: 8."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "0,2333… (angka 3 berulang) sama dengan…",
  "options": [
   "7/30",
   "23/99",
   "7/3",
   "233/1000"
  ],
  "answer": "A",
  "explanation": "10x = 2,333…, 100x = 23,333…, 90x = 21, x = 21/90 = 7/30."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Rasio uang A : B = 3 : 2 dan B : C = 4 : 5. Jika selisih uang A dan C Rp10.000, jumlah uang ketiganya adalah…",
  "options": [
   "Rp150.000",
   "Rp210.000",
   "Rp105.000",
   "Rp60.000"
  ],
  "answer": "A",
  "explanation": "A : B : C = 6 : 4 : 5. A − C = 1 bagian = 10.000, jadi jumlahnya 15 bagian = 150.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Umur ayah sekarang 4 kali umur anaknya. Lima tahun lalu, umur ayah 7 kali umur anaknya. Umur ayah sekarang adalah…",
  "options": [
   "40 tahun",
   "36 tahun",
   "44 tahun",
   "28 tahun"
  ],
  "answer": "A",
  "explanation": "4a − 5 = 7(a − 5), jadi 3a = 30 dan a = 10. Ayah 40."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Keran A mengisi bak dalam 3 jam dan keran B dalam 6 jam. Keduanya dibuka bersama selama 1 jam, lalu A ditutup. Berapa jam lagi B harus mengalir agar bak penuh?",
  "options": [
   "3 jam",
   "2 jam",
   "4 jam",
   "1,5 jam"
  ],
  "answer": "A",
  "explanation": "1 jam bersama = 1/3 + 1/6 = 1/2 bak. Sisa 1/2 oleh B: 1/2 × 6 = 3 jam."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Peta berskala 1 : 250.000. Luas sebuah danau pada peta 4 cm². Luas sebenarnya adalah…",
  "options": [
   "25 km²",
   "1 km²",
   "100 km²",
   "2,5 km²"
  ],
  "answer": "A",
  "explanation": "1 cm mewakili 2,5 km, jadi 1 cm² mewakili 6,25 km². 4 × 6,25 = 25 km²."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pergi dengan kecepatan 30 km/jam dan pulang lewat jalan yang sama dengan 20 km/jam. Kecepatan rata-rata pulang-pergi adalah…",
  "options": [
   "24 km/jam",
   "25 km/jam",
   "50 km/jam",
   "26 km/jam"
  ],
  "answer": "A",
  "explanation": "Misal jarak 60 km: 2 jam + 3 jam = 5 jam untuk 120 km, jadi 24 km/jam."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika x + 1/x = 3, nilai x² + 1/x² adalah…",
  "options": [
   "7",
   "9",
   "11",
   "5"
  ],
  "answer": "A",
  "explanation": "(x + 1/x)² = x² + 2 + 1/x² = 9, jadi 7."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika a − b = 3 dan a² − b² = 33, nilai a + b adalah…",
  "options": [
   "11",
   "30",
   "36",
   "9"
  ],
  "answer": "A",
  "explanation": "a² − b² = (a − b)(a + b), jadi a + b = 33 : 3 = 11."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Nilai dari 2.026² − 2.025² adalah…",
  "options": [
   "4.051",
   "1",
   "2.026",
   "4.050"
  ],
  "answer": "A",
  "explanation": "(2.026 + 2.025)(2.026 − 2.025) = 4.051."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari x² − 10x + 21 adalah…",
  "options": [
   "(x − 3)(x − 7)",
   "(x + 3)(x + 7)",
   "(x − 3)(x + 7)",
   "(x − 1)(x − 21)"
  ],
  "answer": "A",
  "explanation": "Hasil kali 21, jumlah −10: −3 dan −7."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Untuk setiap bilangan bulat n, n³ − n selalu habis dibagi…",
  "options": [
   "6",
   "4",
   "5",
   "9"
  ],
  "answer": "A",
  "explanation": "n³ − n = (n − 1)n(n + 1), hasil kali tiga bilangan berurutan, selalu habis dibagi 2 dan 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jumlah 20 suku pertama pola 3, 7, 11, 15, … adalah…",
  "options": [
   "820",
   "780",
   "800",
   "840"
  ],
  "answer": "A",
  "explanation": "Suku ke-20 = 79. Jumlah = 20 × (3 + 79) : 2 = 820."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Ada berapa persegi (segala ukuran) pada papan catur 4 × 4?",
  "options": [
   "30",
   "16",
   "20",
   "25"
  ],
  "answer": "A",
  "explanation": "16 + 9 + 4 + 1 = 30."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk (x + 3)² − (x − 3)² sama dengan…",
  "options": [
   "12x",
   "18",
   "6x",
   "2x² + 18"
  ],
  "answer": "A",
  "explanation": "(x² + 6x + 9) − (x² − 6x + 9) = 12x."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Sudut terkecil antara jarum jam dan jarum menit pada pukul 09.40 adalah…",
  "options": [
   "50°",
   "40°",
   "60°",
   "30°"
  ],
  "answer": "A",
  "explanation": "Jarum jam 9 × 30 + 40 × 0,5 = 290°, jarum menit 240°. Selisih 50°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Setiap sudut dalam segi-n beraturan 4 kali sudut luarnya. Nilai n adalah…",
  "options": [
   "10",
   "8",
   "9",
   "12"
  ],
  "answer": "A",
  "explanation": "Dalam + luar = 180, 5 × luar = 180, luar 36°, n = 360 : 36 = 10."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pada segitiga ABC, sudut A = 50°. Garis bagi sudut B dan sudut C berpotongan di I. Besar sudut BIC adalah…",
  "options": [
   "115°",
   "130°",
   "100°",
   "65°"
  ],
  "answer": "A",
  "explanation": "BIC = 90° + A/2 = 115°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong dua transversal yang berpotongan di antara kedua garis, membentuk dua segitiga. Sudut-sudut segitiga pertama 40° dan 75°. Sudut-sudut segitiga kedua adalah…",
  "options": [
   "40°, 75°, dan 65°",
   "40°, 65°, dan 85°",
   "50°, 75°, dan 55°",
   "sama sekali berbeda"
  ],
  "answer": "A",
  "explanation": "Sudut dalam berseberangan sama dan sudut bertolak belakang sama: segitiganya sebangun, sudutnya 40°, 75°, 65°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC dan AD : DB = 2 : 3. Perbandingan luas segitiga ADE dengan luas trapesium DBCE adalah…",
  "options": [
   "4 : 21",
   "4 : 25",
   "2 : 3",
   "4 : 9"
  ],
  "answer": "A",
  "explanation": "Faktor skala 2 : 5, rasio luas 4 : 25. Trapesium 25 − 4 = 21 bagian."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Segitiga siku-siku bersisi 6, 8, 10. Garis tinggi ke sisi miring panjangnya…",
  "options": [
   "4,8",
   "5",
   "4",
   "6"
  ],
  "answer": "A",
  "explanation": "Luas 24 = ½ × 10 × t, t = 4,8."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Seorang anak setinggi 1,6 m berdiri 4 m dari tiang lampu setinggi 4 m. Panjang bayangannya adalah…",
  "options": [
   "2⅔ m",
   "1,6 m",
   "2,5 m",
   "4 m"
  ],
  "answer": "A",
  "explanation": "b/1,6 = (b + 4)/4, jadi 4b = 1,6b + 6,4, 2,4b = 6,4, b = 2⅔ m."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram lingkaran data 5 kategori, sudutnya berbanding 1 : 2 : 3 : 4 : 5. Sudut juring terbesar adalah…",
  "options": [
   "120°",
   "150°",
   "100°",
   "72°"
  ],
  "answer": "A",
  "explanation": "15 bagian = 360°, 1 bagian 24°. Terbesar 5 × 24 = 120°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Di kelas A, 45% dari 40 siswa memilih bulu tangkis. Di kelas B, 40% dari 45 siswa. Pernyataan yang benar adalah…",
  "options": [
   "banyak siswanya sama, 18 orang",
   "kelas A lebih banyak",
   "kelas B lebih banyak",
   "persentasenya sama"
  ],
  "answer": "A",
  "explanation": "0,45 × 40 = 18 dan 0,4 × 45 = 18."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Rata-rata nilai 8 siswa 75. Dua siswa dengan nilai 90 dan 84 keluar. Rata-rata nilai siswa yang tersisa adalah…",
  "options": [
   "71",
   "70",
   "72",
   "73"
  ],
  "answer": "A",
  "explanation": "Jumlah 600, sisa 600 − 174 = 426, dibagi 6 = 71."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode Python   x = 0   lalu   for k in range(1, 101): x = x + (-1) ** k   lalu print(x). Keluarannya…",
  "options": [
   "0",
   "-1",
   "1",
   "100"
  ],
  "answer": "A",
  "explanation": "Ada 50 nilai −1 dan 50 nilai +1, jumlahnya 0."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode   n = 84   lalu   faktor = [d for d in range(1, n + 1) if n % d == 0]   lalu   print(len(faktor)). Keluarannya…",
  "options": [
   "12",
   "6",
   "84",
   "10"
  ],
  "answer": "A",
  "explanation": "84 = 2² × 3 × 7, banyak faktor 3 × 2 × 2 = 12."
 }
];

export const TESTS_FINAL: TestContent = {
  chapterTitle: "Ujian Akhir Kelas 7",
  quizzes: [
    finalTest("Ujian Akhir Kelas 7", [
      ...reuse(OLD3, "Persiapan UAS — Semester 1 (Bab 1–3)", [8, 25, 29, 31, 33]),
      ...reuse(OLD3, "Ujian Akhir Semester — Semester 1 (Bab 1–3)", [18, 25, 27, 29, 33]),
      ...FINAL_NEW,
    ]),
    minusTest("Ujian Akhir Tantangan Kelas 7", [
      ...reuse(OLD1, "Try Out Pengayaan — Bab 1: Bilangan Bulat", [1, 7, 9]),
      ...reuse(BAB2_CHAPTER.quizzes, "Try Out Pengayaan — Bab 2: Bilangan Rasional", [2, 5, 8]),
      ...reuse(OLD3, "Try Out Pengayaan — Bab 3: Rasio", [3, 5, 8, 9]),
      ...FINAL_CHALLENGE_NEW,
    ]),
  ],
};
