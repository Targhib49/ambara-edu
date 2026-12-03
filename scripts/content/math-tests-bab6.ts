/**
 * Matematika SMP Kelas 7 — tests for Bab 6: Data dan Diagram, then the semester 2
 * pair for Bab 4–6 (format: math-tests-types.ts). Each Bab test has 44 new
 * questions plus one Uji pemahaman question per Sesi; each semester test has 32
 * new questions plus one Uji pemahaman question from every Sesi of Bab 4–6.
 * Data is written out in the prompts (no pictures). Every new answer was
 * computed or checked in Python (scratch generator b6.py).
 */
import type { Question } from "./math-types";
import { challengeTest, fromPairs, normalTest, prepSemesterTest, semesterTest, type TestContent } from "./math-tests-types";
import { BAB4_PAIRS } from "./math-bab4-pairs";
import { BAB5_PAIRS } from "./math-bab5-pairs";
import { BAB6_PAIRS } from "./math-bab6-pairs";

const SEMESTER2 = [BAB4_PAIRS, BAB5_PAIRS, BAB6_PAIRS];

const NORMAL_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang merupakan pertanyaan statistik (jawabannya berupa data yang bervariasi)?",
  "options": [
   "Berapa lama siswa kelas 7 berjalan kaki ke sekolah?",
   "Berapa lama Dina berjalan ke sekolah hari ini?",
   "Pukul berapa bel masuk berbunyi?",
   "Berapa jumlah hari dalam seminggu?"
  ],
  "answer": "A",
  "explanation": "Pertanyaan statistik mengharapkan banyak jawaban yang berbeda-beda dari banyak orang."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Tabel turus mencatat warna tas 30 siswa: hitam 15 turus, biru 10 turus, merah 5 turus. Bagian siswa bertas hitam adalah…",
  "options": [
   "1/2",
   "1/3",
   "15",
   "3/10"
  ],
  "answer": "A",
  "explanation": "15 dari 30 siswa = 1/2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Data banyak saudara 12 siswa: 1, 2, 0, 3, 1, 2, 2, 1, 4, 2, 0, 2. Berapa siswa yang punya tepat 2 saudara?",
  "answer": 5,
  "explanation": "Hitung angka 2: ada 5."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Data banyak saudara 12 siswa: 1, 2, 0, 3, 1, 2, 2, 1, 4, 2, 0, 2. Berapa siswa yang punya lebih dari 1 saudara?",
  "answer": 7,
  "explanation": "Yang bernilai 2, 3, atau 4: 5 + 1 + 1 = 7."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Data banyak saudara 12 siswa: 1, 2, 0, 3, 1, 2, 2, 1, 4, 2, 0, 2. Nilai yang paling sering muncul adalah…",
  "options": [
   "2",
   "1",
   "0",
   "4"
  ],
  "answer": "A",
  "explanation": "2 muncul 5 kali, lebih sering dari nilai lain."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram titik jam tidur 15 siswa: 6 jam (2 titik), 7 jam (4 titik), 8 jam (6 titik), 9 jam (3 titik). Berapa siswa yang tidur paling sedikit 8 jam?",
  "answer": 9,
  "explanation": "8 jam dan 9 jam: 6 + 3 = 9 siswa."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram titik jam tidur 15 siswa: 6 jam (2 titik), 7 jam (4 titik), 8 jam (6 titik), 9 jam (3 titik). Berapa persen siswa yang tidur 9 jam? Tulis angkanya saja, tanpa tanda %.",
  "answer": 20,
  "explanation": "3 dari 15 = 1/5 = 20%."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pada diagram titik, setiap titik mewakili…",
  "options": [
   "satu data (satu pengamatan)",
   "satu kategori",
   "rata-rata data",
   "seluruh data"
  ],
  "answer": "A",
  "explanation": "Satu titik di atas sebuah nilai berarti satu pengamatan bernilai itu."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang merupakan data kategorik?",
  "options": [
   "golongan darah siswa",
   "tinggi badan siswa",
   "banyak buku di tas",
   "suhu ruang kelas"
  ],
  "answer": "A",
  "explanation": "Golongan darah (A, B, AB, O) berupa kategori, bukan bilangan hasil mengukur atau membilang."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang merupakan data numerik kontinu (hasil mengukur)?",
  "options": [
   "berat badan siswa",
   "banyak saudara",
   "nomor sepatu yang dijual",
   "warna favorit"
  ],
  "answer": "A",
  "explanation": "Berat badan diukur dan bisa bernilai desimal berapa saja."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Banyak pesan yang dikirim seseorang dalam sehari termasuk data…",
  "options": [
   "numerik diskrit",
   "numerik kontinu",
   "kategorik",
   "bukan data"
  ],
  "answer": "A",
  "explanation": "Diperoleh dengan membilang, nilainya bilangan bulat: diskrit."
 },
 {
  "type": "MULTI_SELECT",
  "points": 2,
  "prompt": "Pilih SEMUA data kategorik.",
  "options": [
   "jenis transportasi ke sekolah",
   "merek sepatu",
   "waktu tempuh ke sekolah (menit)",
   "lama menonton TV (jam)"
  ],
  "answer": [
   "A",
   "B"
  ],
  "explanation": "Jenis transportasi dan merek berupa kategori; waktu dan lama adalah hasil mengukur."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Nomor punggung pemain sepak bola termasuk data…",
  "options": [
   "kategorik (hanya label)",
   "numerik kontinu",
   "numerik diskrit untuk dijumlahkan",
   "bukan data"
  ],
  "answer": "A",
  "explanation": "Nomor punggung hanya penanda; menjumlahkan atau merata-ratakannya tidak bermakna."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pertanyaan \"Kamu biasanya sarapan apa?\" menghasilkan data…",
  "options": [
   "kategorik",
   "numerik diskrit",
   "numerik kontinu",
   "numerik"
  ],
  "answer": "A",
  "explanation": "Jawabannya jenis makanan, yaitu kategori."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Untuk data numerik kontinu seperti tinggi badan, cara meringkas yang cocok adalah…",
  "options": [
   "mengelompokkan ke dalam interval, misalnya 140–144 cm",
   "menghitung tiap nilai yang persis sama",
   "memakai diagram lingkaran untuk setiap nilai",
   "mengurutkan berdasarkan abjad"
  ],
  "answer": "A",
  "explanation": "Nilai kontinu jarang persis sama, jadi dikelompokkan dalam interval."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Piktogram: setiap gambar 🚲 mewakili 4 siswa. Kelas 7A punya 6½ gambar. Berapa siswa 7A yang bersepeda?",
  "answer": 26,
  "explanation": "6,5 × 4 = 26."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Piktogram: setiap ikon mewakili 10 kotak susu terjual. Senin 3 ikon, Selasa 4½ ikon, Rabu 2 ikon. Berapa kotak terjual selama tiga hari?",
  "answer": 95,
  "explanation": "(3 + 4,5 + 2) × 10 = 95."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Untuk menampilkan perubahan suhu sebuah kota dari jam ke jam, diagram yang paling cocok adalah…",
  "options": [
   "diagram garis",
   "diagram lingkaran",
   "piktogram",
   "diagram titik"
  ],
  "answer": "A",
  "explanation": "Perubahan dari waktu ke waktu paling jelas pada diagram garis."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Untuk menampilkan bagian dari keseluruhan (misalnya pemakaian uang saku), diagram yang paling cocok adalah…",
  "options": [
   "diagram lingkaran",
   "diagram garis",
   "diagram titik",
   "tabel turus"
  ],
  "answer": "A",
  "explanation": "Diagram lingkaran menunjukkan bagian-bagian dari satu keseluruhan."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram batang penjualan dua toko, sumbu tegaknya mulai dari 90 (bukan 0). Toko A 100, toko B 110. Batang B tampak 2 kali batang A. Kesimpulan yang benar adalah…",
  "options": [
   "B hanya sekitar 10% lebih banyak dari A",
   "B dua kali A",
   "A dua kali B",
   "keduanya sama"
  ],
  "answer": "A",
  "explanation": "Sumbu yang tidak mulai dari 0 membesar-besarkan selisih. 110/100 = 1,1."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram garis tinggi tanaman: minggu 1 = 4 cm, minggu 2 = 7 cm, minggu 3 = 11 cm, minggu 4 = 14 cm. Berapa cm pertambahan tertinggi dalam satu minggu?",
  "answer": 4,
  "explanation": "Pertambahan 3, 4, 3 cm. Tertinggi 4 cm (minggu 2 ke 3)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram garis tinggi tanaman: minggu 1 = 4 cm, minggu 2 = 7 cm, minggu 3 = 11 cm, minggu 4 = 14 cm. Bagian garis yang paling curam adalah antara…",
  "options": [
   "minggu 2 dan 3",
   "minggu 1 dan 2",
   "minggu 3 dan 4",
   "semua sama curam"
  ],
  "answer": "A",
  "explanation": "Pertambahan terbesar (4 cm) terjadi antara minggu 2 dan 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang banyak buku yang dipinjam: Senin 24, Selasa 18, Rabu 30, Kamis 12, Jumat 16. Berapa total buku yang dipinjam?",
  "answer": 100,
  "explanation": "24 + 18 + 30 + 12 + 16 = 100."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang banyak buku yang dipinjam: Senin 24, Selasa 18, Rabu 30, Kamis 12, Jumat 16. Berapa selisih hari terbanyak dan tersedikit?",
  "answer": 18,
  "explanation": "30 − 12 = 18."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang banyak buku yang dipinjam: Senin 24, Selasa 18, Rabu 30, Kamis 12, Jumat 16. Berapa persen buku dipinjam pada hari Rabu? Tulis angkanya saja, tanpa tanda %.",
  "answer": 30,
  "explanation": "30 dari 100 = 30%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang ganda nilai rapor: Matematika (7A 82, 7B 78), IPA (7A 75, 7B 80), Bahasa (7A 88, 7B 85). Pada berapa mata pelajaran 7A lebih tinggi dari 7B?",
  "answer": 2,
  "explanation": "Matematika dan Bahasa: 2 mata pelajaran."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang ganda nilai rapor: Matematika (7A 82, 7B 78), IPA (7A 75, 7B 80), Bahasa (7A 88, 7B 85). Berapa selisih terbesar antara 7A dan 7B pada satu mata pelajaran?",
  "answer": 5,
  "explanation": "Selisihnya 4, 5, 3. Terbesar 5 (IPA)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram batang ganda biasanya dipakai untuk…",
  "options": [
   "membandingkan dua kelompok pada kategori yang sama",
   "menunjukkan bagian dari keseluruhan",
   "menampilkan satu data saja",
   "menunjukkan urutan abjad"
  ],
  "answer": "A",
  "explanation": "Dua batang berdampingan untuk setiap kategori memudahkan perbandingan dua kelompok."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang: skala sumbu tegak setiap garis bantu = 5 siswa. Batang \"futsal\" setinggi 7 garis bantu. Berapa siswa memilih futsal?",
  "answer": 35,
  "explanation": "7 × 5 = 35."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang ganda pengunjung perpustakaan: Januari (laki-laki 45, perempuan 60), Februari (laki-laki 50, perempuan 55). Berapa total pengunjung dua bulan itu?",
  "answer": 210,
  "explanation": "45 + 60 + 50 + 55 = 210."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dari 60 siswa, 15 memilih basket. Berapa derajat sudut pusat basket pada diagram lingkaran? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 90,
  "explanation": "15/60 × 360 = 90°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dari 40 siswa, 14 berangkat naik angkot. Berapa derajat sudut pusatnya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 126,
  "explanation": "14/40 × 360 = 126°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada diagram lingkaran, sebuah juring bersudut 72°. Berapa persen bagian juring itu? Tulis angkanya saja, tanpa tanda %.",
  "answer": 20,
  "explanation": "72/360 = 0,2 = 20%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran pemakaian uang saku Rp50.000: makan 40%, transport 25%, tabungan 20%, lain-lain 15%. Berapa rupiah untuk transport? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 12500,
  "explanation": "25% × 50.000 = 12.500."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran pemakaian uang saku: makan 40%, transport 25%, tabungan 20%, lain-lain 15%. Berapa derajat sudut juring tabungan? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 72,
  "explanation": "20% × 360 = 72°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada diagram lingkaran data 90 siswa, juring \"membaca\" bersudut 100°. Berapa siswa yang memilih membaca?",
  "answer": 25,
  "explanation": "100/360 × 90 = 25."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran empat kegiatan: A 110°, B 85°, C 95°. Berapa derajat juring D? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 70,
  "explanation": "360 − 110 − 85 − 95 = 70°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Juring yang bersudut 180° pada diagram lingkaran mewakili…",
  "options": [
   "setengah dari seluruh data",
   "seperempat data",
   "seluruh data",
   "180 data"
  ],
  "answer": "A",
  "explanation": "180/360 = 1/2."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Urutan langkah investigasi data yang tepat adalah…",
  "options": [
   "merumuskan pertanyaan → mengumpulkan data → menyajikan → menafsirkan",
   "mengumpulkan data → merumuskan pertanyaan → menafsirkan → menyajikan",
   "menyajikan → mengumpulkan data → menafsirkan → merumuskan pertanyaan",
   "menafsirkan → menyajikan → merumuskan pertanyaan → mengumpulkan data"
  ],
  "answer": "A",
  "explanation": "Mulai dari pertanyaan, lalu data, lalu diagram, lalu kesimpulan."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   data = ['teh', 'kopi', 'teh', 'jus']   lalu   print(data.count('teh'))",
  "options": [
   "2",
   "1",
   "3",
   "teh"
  ],
  "answer": "A",
  "explanation": "'teh' muncul 2 kali."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python print(9 * 360 / 36) ?",
  "options": [
   "90.0",
   "90",
   "9",
   "324.0"
  ],
  "answer": "A",
  "explanation": "9/36 × 360 = 90, dan / menghasilkan float: 90.0."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode   print('#' * 4)   mencetak…",
  "options": [
   "####",
   "4#",
   "# # # #",
   "4"
  ],
  "answer": "A",
  "explanation": "Mengalikan teks dengan 4 mengulanginya 4 kali."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Untuk menyelidiki \"Apakah siswa kelas 7 yang lebih banyak membaca juga lebih jarang bermain gawai?\", data yang perlu dikumpulkan adalah…",
  "options": [
   "lama membaca dan lama bermain gawai setiap siswa",
   "hanya lama membaca semua siswa",
   "nama buku favorit",
   "jenis gawai yang dimiliki"
  ],
  "answer": "A",
  "explanation": "Untuk melihat hubungan dua hal, setiap siswa harus dicatat kedua nilainya."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran 80 siswa: juring \"menyanyi\" 25% dan juring \"menari\" 15%. Berapa siswa lebih banyak memilih menyanyi daripada menari?",
  "answer": 8,
  "explanation": "(25% − 15%) × 80 = 10% × 80 = 8."
 }
];

const CHALLENGE_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Data banyak pesan 10 siswa: 3, 7, 5, 7, 2, 9, 7, 4, 5, 1. Jika satu siswa lagi dengan 5 pesan ditambahkan, berapa siswa yang mengirim lebih dari 4 pesan?",
  "answer": 7,
  "explanation": "Data bernilai 5, 7, 9: 5, 7, 5, 7, 9, 7, dan yang baru 5, ada 7."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Data: 3, 7, 5, 7, 2, 9, 7, 4, 5, 1. Dua data lagi ditambahkan sehingga nilai 5 menjadi yang paling sering muncul sendirian. Dua data itu adalah…",
  "options": [
   "5 dan 5",
   "5 dan 7",
   "7 dan 7",
   "5 dan 1"
  ],
  "answer": "A",
  "explanation": "Mula-mula 7 muncul 3 kali dan 5 dua kali. Dengan dua 5 lagi, 5 muncul 4 kali, lebih dari 7."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram titik nilai kuis 20 siswa: 6 (3), 7 (5), 8 (x), 9 (4), 10 (2). Berapakah x?",
  "answer": 6,
  "explanation": "3 + 5 + x + 4 + 2 = 20, jadi x = 6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Di kelas A, 12 dari 30 siswa suka membaca komik. Di kelas B, 15 dari 40 siswa. Berapa selisih persentasenya? Tulis angkanya saja, tanpa tanda %. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 2.5,
  "explanation": "A: 40%. B: 37,5%. Selisih 2,5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Di kelas A, 12 dari 30 siswa suka membaca komik; di kelas B, 15 dari 40 siswa. Pernyataan yang benar adalah…",
  "options": [
   "B punya lebih banyak penyuka komik, tetapi persentasenya lebih kecil",
   "A punya lebih banyak penyuka komik",
   "persentase B lebih besar",
   "persentasenya sama"
  ],
  "answer": "A",
  "explanation": "B: 15 orang (37,5%), A: 12 orang (40%). Banyaknya lebih besar, persentasenya lebih kecil."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Sebuah survei tentang kebiasaan olahraga remaja hanya menanyai pengunjung pusat kebugaran. Masalah utama survei ini adalah…",
  "options": [
   "sampelnya tidak mewakili semua remaja",
   "pertanyaannya terlalu pendek",
   "datanya terlalu banyak",
   "diagramnya salah"
  ],
  "answer": "A",
  "explanation": "Pengunjung pusat kebugaran cenderung rajin berolahraga, jadi hasilnya berat sebelah."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pertanyaan survei manakah yang paling netral (tidak mengarahkan)?",
  "options": [
   "Berapa jam kamu belajar di rumah setiap hari?",
   "Kamu setuju kan bahwa PR terlalu banyak?",
   "Bukankah belajar malam itu tidak efektif?",
   "Kamu pasti lebih suka belajar kelompok, bukan?"
  ],
  "answer": "A",
  "explanation": "Pertanyaan lain sudah menggiring jawaban."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jawaban pilihan \"kurang dari 1 jam / 1–2 jam / 2–3 jam / lebih dari 3 jam\" untuk pertanyaan lama belajar membuat datanya…",
  "options": [
   "dikelompokkan dalam interval",
   "menjadi kategorik tanpa urutan",
   "menjadi data kontinu yang tepat",
   "tidak bisa disajikan"
  ],
  "answer": "A",
  "explanation": "Pilihan berbentuk interval waktu."
 },
 {
  "type": "MULTI_SELECT",
  "points": 2,
  "prompt": "Pilih SEMUA data numerik diskrit.",
  "options": [
   "banyak kendaraan yang lewat dalam 1 menit",
   "banyak anggota keluarga",
   "lama perjalanan ke sekolah",
   "panjang pensil"
  ],
  "answer": [
   "A",
   "B"
  ],
  "explanation": "Membilang menghasilkan diskrit; lama dan panjang adalah hasil mengukur (kontinu)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Data \"tingkat kepuasan: sangat puas, puas, kurang puas, tidak puas\" adalah…",
  "options": [
   "kategorik yang memiliki urutan",
   "numerik kontinu",
   "numerik diskrit",
   "kategorik tanpa urutan"
  ],
  "answer": "A",
  "explanation": "Kategori, tetapi ada urutan tingkatannya."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Piktogram: setiap ikon mewakili 8 buku. Kelas A 5 ikon dan Kelas B 3¾ ikon. Berapa buku lebih banyak dibaca kelas A?",
  "answer": 10,
  "explanation": "(5 − 3,75) × 8 = 1,25 × 8 = 10."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada piktogram, 1 ikon mewakili 12 botol. Toko menjual 78 botol. Berapa ikon yang perlu digambar? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 6.5,
  "explanation": "78 : 12 = 6,5 ikon."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram garis penjualan es krim menunjukkan naik dari Januari sampai Juni lalu turun sampai Desember. Kesimpulan yang PALING beralasan adalah…",
  "options": [
   "penjualan tertinggi sekitar pertengahan tahun",
   "penjualan Desember pasti nol",
   "penjualan selalu naik",
   "Juli lebih tinggi dari Juni"
  ],
  "answer": "A",
  "explanation": "Grafik naik lalu turun berarti puncaknya di tengah (Juni)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang sumbu tegaknya mulai dari 200. Batang A tingginya 2 cm (mewakili 220) dan batang B 6 cm. Skala 1 cm = 10. Berapa nilai B?",
  "answer": 260,
  "explanation": "B = 200 + 6 × 10 = 260. (A = 200 + 2 × 10 = 220.)"
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram batang sumbu tegaknya mulai dari 200; A = 220, B = 260. Batang B tampak 3 kali batang A. Berapa kali sebenarnya nilai B dibanding A?",
  "options": [
   "sekitar 1,18 kali",
   "3 kali",
   "2 kali",
   "1,5 kali"
  ],
  "answer": "A",
  "explanation": "260/220 ≈ 1,18. Tampak 3 kali karena sumbu tidak dimulai dari 0."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang ganda tabungan (ribu rupiah): Juli (Ani 40, Budi 25), Agustus (Ani 35, Budi 45), September (Ani 50, Budi 50). Berapa ribu rupiah selisih total tabungan Ani dan Budi?",
  "answer": 5,
  "explanation": "Ani 125, Budi 120. Selisih 5 ribu."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram batang ganda tabungan (ribu rupiah): Juli (Ani 40, Budi 25), Agustus (Ani 35, Budi 45), September (Ani 50, Budi 50). Pada bulan apa tabungan Budi naik paling banyak dari bulan sebelumnya?",
  "options": [
   "Agustus",
   "September",
   "Juli",
   "sama besar"
  ],
  "answer": "A",
  "explanation": "Budi: 25 → 45 (naik 20) → 50 (naik 5)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang ganda: kelas P (20 siswa) dan Q (40 siswa) yang memilih menari: P 8, Q 12. Berapa persen siswa P yang memilih menari? Tulis angkanya saja, tanpa tanda %.",
  "answer": 40,
  "explanation": "8/20 = 40%."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kelas P (20 siswa): 8 memilih menari. Kelas Q (40 siswa): 12 memilih menari. Agar perbandingan adil, sebaiknya diagram batang ganda memakai…",
  "options": [
   "persentase, karena banyak siswanya berbeda",
   "banyak siswa, karena lebih besar",
   "sumbu tegak mulai dari 8",
   "hanya kelas yang lebih besar"
  ],
  "answer": "A",
  "explanation": "P 40%, Q 30%. Tanpa persen, Q tampak lebih suka menari padahal tidak."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Rata-rata dari diagram batang: hasil panen (kuintal) 5 petak: 12, 15, 9, 18, 16. Berapa rata-ratanya?",
  "answer": 14,
  "explanation": "Jumlah 70 dibagi 5 = 14."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran 4 kategori dengan perbandingan 1 : 2 : 3 : 4. Berapa derajat juring terbesar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 144,
  "explanation": "10 bagian = 360°, 1 bagian 36°. Terbesar 4 × 36 = 144°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada diagram lingkaran, juring A bersudut 120° dan mewakili 48 siswa. Berapa siswa seluruhnya?",
  "answer": 144,
  "explanation": "120° = 1/3 lingkaran, jadi seluruhnya 3 × 48 = 144."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada diagram lingkaran 180 responden, juring B 40° lebih besar dari juring C, dan C bersudut 50°. Berapa responden memilih B?",
  "answer": 45,
  "explanation": "B = 90°. 90/360 × 180 = 45."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pemakaian waktu 24 jam: tidur 9 jam, sekolah 7 jam, belajar 2 jam, sisanya bermain. Berapa derajat sudut juring bermain? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 90,
  "explanation": "Bermain 6 jam. Setiap jam = 15°. 6 × 15 = 90°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran: juring A 99°, B 81°, C 126°, D sisanya. Berapa persen bagian D? Tulis angkanya saja, tanpa tanda %.",
  "answer": 15,
  "explanation": "D = 360 − 306 = 54°. 54/360 = 15%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Seorang siswa menggambar diagram lingkaran dengan juring 120°, 100°, 90°, dan 70°. Berapa derajat kelebihannya dari satu lingkaran penuh?",
  "answer": 20,
  "explanation": "120 + 100 + 90 + 70 = 380°, kelebihan 20°, jadi diagramnya salah."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Data 72 siswa digambar dalam diagram lingkaran. Berapa derajat sudut pusat untuk setiap 1 siswa?",
  "answer": 5,
  "explanation": "360 : 72 = 5°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Uang kas Rp1.200.000 digambar dalam diagram lingkaran. Juring konsumsi 135°. Berapa rupiah untuk konsumsi? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 450000,
  "explanation": "135/360 × 1.200.000 = 450.000."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Data 5 jenis tanaman dengan banyak 14, 13, 13, 12, dan 12 batang. Diagram yang paling membantu membandingkan banyaknya dengan tepat adalah…",
  "options": [
   "diagram batang dengan sumbu mulai 0",
   "diagram lingkaran",
   "diagram garis",
   "piktogram dengan ikon bernilai 10"
  ],
  "answer": "A",
  "explanation": "Selisihnya kecil; juring yang hampir sama sulit dibandingkan, sedangkan batang mudah dibaca."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Data perubahan berat badan bayi setiap bulan selama setahun paling cocok ditampilkan dengan…",
  "options": [
   "diagram garis",
   "diagram lingkaran",
   "diagram batang ganda",
   "tabel turus"
  ],
  "answer": "A",
  "explanation": "Perubahan terhadap waktu."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Di diagram lingkaran, persentase olahraga favorit: sepak bola 34%, bulu tangkis 24%, voli x%, dan renang 2x%. Berapakah x? Tulis angkanya saja, tanpa tanda %.",
  "answer": 14,
  "explanation": "34 + 24 + 3x = 100, jadi 3x = 42 dan x = 14."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada diagram lingkaran, juring bulu tangkis 25% dan juring voli 10 persen lebih sedikit. Berapa derajat juring voli? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 54,
  "explanation": "Voli 15%. 15% × 360 = 54°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode Python   skor = [3, 5, 3, 4, 3]   lalu   print(max(set(skor), key=skor.count))   mencetak…",
  "options": [
   "3",
   "5",
   "4",
   "[3, 5, 4]"
  ],
  "answer": "A",
  "explanation": "Nilai yang paling sering muncul (3 kali) adalah 3."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode   data = [12, 8, 20]   lalu   for x in data: print(x * 360 // sum(data))   mencetak sudut pusat…",
  "options": [
   "108, 72, 180",
   "12, 8, 20",
   "30, 20, 50",
   "120, 80, 200"
  ],
  "answer": "A",
  "explanation": "Jumlah 40. 12 × 360 // 40 = 108, 8 × 360 // 40 = 72, 20 × 360 // 40 = 180."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode   for n in [4, 2, 5]: print('*' * n)   menggambar diagram batang mendatar. Baris kedua berisi…",
  "options": [
   "**",
   "****",
   "*****",
   "2"
  ],
  "answer": "A",
  "explanation": "Baris kedua untuk n = 2: '**'."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Kode   data = 'a b a c a b'.split()   lalu   print(data.count('a') * 100 // len(data))   mencetak berapa?",
  "answer": 50,
  "explanation": "Ada 6 data dan 3 'a'. 3 × 100 // 6 = 50."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Data 40 siswa: 16 suka sains, 10 suka bahasa, 14 suka seni. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Persen siswa suka sains",
    "answer": "40"
   },
   {
    "prompt": "Sudut juring sains (derajat)",
    "answer": "144"
   },
   {
    "prompt": "Sudut juring seni (derajat)",
    "answer": "126"
   }
  ],
  "explanation": "16/40 = 40%, sudutnya 0,4 × 360 = 144°. Seni 14/40 × 360 = 126°."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Diagram lingkaran 120 siswa: juring jalan kaki 60°, sepeda 90°, sisanya diantar. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Banyak siswa jalan kaki",
    "answer": "20"
   },
   {
    "prompt": "Banyak siswa bersepeda",
    "answer": "30"
   },
   {
    "prompt": "Banyak siswa diantar",
    "answer": "70"
   }
  ],
  "explanation": "60/360 × 120 = 20, 90/360 × 120 = 30, sisanya 120 − 50 = 70."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Rudi menghitung sudut juring untuk 18 dari 45 siswa. Di baris mana ia pertama kali salah?",
  "lines": [
   "Bagian = 18/45 = 0,4",
   "Sudut = 0,4 × 100",
   "= 40°"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Satu lingkaran 360°, bukan 100: 0,4 × 360 = 144°."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Sari membandingkan dua kelas: 7A 9 dari 20 siswa ikut lomba, 7B 12 dari 40. Di baris mana ia pertama kali salah?",
  "lines": [
   "7A: 9/20 = 45%",
   "7B: 12/40 = 30%",
   "Karena 12 > 9, kelas 7B lebih berminat ikut lomba"
  ],
  "wrongIndex": 2,
  "correction": "",
  "explanation": "Yang adil membandingkan persentase: 45% > 30%, jadi 7A lebih berminat."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram titik banyak buku dibaca 25 siswa: 0 (2), 1 (5), 2 (8), 3 (6), 4 (4). Berapa total buku yang dibaca?",
  "answer": 55,
  "explanation": "0 + 5 + 16 + 18 + 16 = 55."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram titik banyak buku dibaca 25 siswa: 0 (2), 1 (5), 2 (8), 3 (6), 4 (4). Berapa rata-ratanya? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 2.2,
  "explanation": "55 : 25 = 2,2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tabel turus: lama perjalanan ke sekolah 30 siswa: 0–9 menit 7 turus, 10–19 menit 12 turus, 20–29 menit 8 turus, 30 menit atau lebih sisanya. Berapa siswa butuh paling sedikit 20 menit?",
  "answer": 11,
  "explanation": "Sisanya 30 − 27 = 3, ditambah 8: 11 siswa."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Hasil survei menunjukkan siswa yang tidur lebih lama cenderung mendapat nilai lebih tinggi. Kesimpulan yang paling tepat adalah…",
  "options": [
   "ada kecenderungan hubungan, tetapi belum tentu tidur yang menyebabkan nilai tinggi",
   "tidur lama pasti membuat nilai tinggi",
   "nilai tinggi menyebabkan tidur lama",
   "tidak ada hubungannya"
  ],
  "answer": "A",
  "explanation": "Data survei menunjukkan hubungan; sebab-akibat perlu bukti lain."
 }
];

const PREP_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk sederhana dari 3(2x − 4) − 2(x − 5) adalah…",
  "options": [
   "4x − 2",
   "4x − 22",
   "8x − 2",
   "4x + 2"
  ],
  "answer": "A",
  "explanation": "6x − 12 − 2x + 10 = 4x − 2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung nilai 2a² − 3ab untuk a = −3 dan b = 2.",
  "answer": 36,
  "explanation": "2 × 9 − 3 × (−3) × 2 = 18 + 18 = 36."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk faktor dari x² + 2x − 15 adalah…",
  "options": [
   "(x + 5)(x − 3)",
   "(x − 5)(x + 3)",
   "(x + 15)(x − 1)",
   "(x + 5)(x + 3)"
  ],
  "answer": "A",
  "explanation": "Hasil kali −15, jumlah 2: 5 dan −3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut-sudut sebuah segitiga (2x + 10)°, (3x − 5)°, dan (x + 25)°. Berapa derajat sudut terbesar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 70,
  "explanation": "6x + 30 = 180, x = 25. Sudutnya 60°, 70°, 50°. Terbesar 70°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut dalam sepihak besarnya (3a)° dan (a + 40)°. Berapa derajat sudut yang lebih kecil? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 75,
  "explanation": "4a + 40 = 180, a = 35. Sudutnya 105° dan 75°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persegi panjang (x + 2) cm × 5 cm sebangun dengan persegi panjang 12 cm × 10 cm (panjang bersesuaian dengan panjang). Berapakah x?",
  "answer": 4,
  "explanation": "(x + 2)/12 = 5/10, jadi x + 2 = 6 dan x = 4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC, D di AB, E di AC. AD = 6, AB = 15, DE = 8. Berapa panjang BC?",
  "answer": 20,
  "explanation": "DE/BC = AD/AB = 6/15 = 2/5. BC = 8 × 5/2 = 20."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Data 30 siswa: 12 memilih menggambar. Berapa derajat sudut juringnya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 144,
  "explanation": "12/30 × 360 = 144°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Ongkos parkir motor: Rp2.000 untuk jam pertama dan Rp1.000 untuk setiap jam berikutnya. Biaya untuk t jam adalah 2.000 + 1.000(t − 1). Berapa rupiah untuk 6 jam? Tulis angkanya tanpa titik ribuan, misalnya 42000.",
  "answer": 7000,
  "explanation": "2.000 + 1.000 × 5 = 7.000."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tinggi tiang dihitung dari bayangan: tongkat 1 m berbayangan 0,8 m, bayangan tiang 6,4 m. Berapa meter tinggi tiang?",
  "answer": 8,
  "explanation": "6,4 : 0,8 = 8 kali, tinggi 8 m."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pola 3, 8, 13, 18, … Rumus suku ke-n-nya adalah…",
  "options": [
   "5n − 2",
   "5n + 3",
   "3n + 5",
   "n + 5"
  ],
  "answer": "A",
  "explanation": "Beda 5: 5n + c, 5 + c = 3, c = −2."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola 3, 8, 13, 18, … Suku ke berapa yang bernilai 98?",
  "answer": 20,
  "explanation": "5n − 2 = 98, n = 20."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut terkecil antara jarum jam pukul 02.30 adalah… Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 105,
  "explanation": "Jarum jam 75°, jarum menit 180°. Selisih 105°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Setiap sudut dalam segi-n beraturan 150°. Berapakah n? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 12,
  "explanation": "Sudut luar 30°, n = 360 : 30 = 12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang merupakan data kategorik?",
  "options": [
   "jenis hewan peliharaan",
   "banyak hewan peliharaan",
   "berat hewan peliharaan",
   "umur hewan peliharaan"
  ],
  "answer": "A",
  "explanation": "Jenis hewan berupa kategori."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang penjualan roti: Senin 45, Selasa 30, Rabu 55, Kamis 40, Jumat 30. Berapa persen penjualan hari Rabu dari total? Tulis angkanya saja, tanpa tanda %. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 27.5,
  "explanation": "Total 200. 55/200 = 27,5%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Di diagram lingkaran data 60 siswa, juring futsal 108°. Berapa siswa memilih futsal?",
  "answer": 18,
  "explanation": "108/360 × 60 = 18."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Umur kakak 5 tahun lebih dari 2 kali umur adik. Jumlah umur mereka 26 tahun. Berapa tahun umur kakak?",
  "answer": 19,
  "explanation": "a + 2a + 5 = 26, a = 7, kakak 19."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung dengan cara cepat: 38² − 2 × 38 × 8 + 8²",
  "answer": 900,
  "explanation": "a² − 2ab + b² = (a − b)² = 30² = 900."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua segitiga sebangun dengan faktor skala 1,5. Keliling segitiga kecil 24 cm. Berapa cm keliling segitiga besar?",
  "answer": 36,
  "explanation": "24 × 1,5 = 36 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua segitiga sebangun dengan faktor skala 1,5. Luas segitiga kecil 20 cm². Berapa cm² luas segitiga besar?",
  "answer": 45,
  "explanation": "20 × 1,5² = 20 × 2,25 = 45 cm²."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram mana yang paling cocok untuk menunjukkan bagian waktu sehari yang dipakai untuk setiap kegiatan?",
  "options": [
   "diagram lingkaran",
   "diagram garis",
   "diagram titik",
   "diagram batang ganda"
  ],
  "answer": "A",
  "explanation": "Bagian dari 24 jam: diagram lingkaran."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang ganda hasil panen (ton): 2023 (padi 12, jagung 8), 2024 (padi 15, jagung 6). Berapa ton total panen 2024 lebih banyak dari 2023?",
  "answer": 1,
  "explanation": "2023: 20 ton. 2024: 21 ton. Selisih 1 ton."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   x = -2   lalu   print(3*x**2 - x + 1)",
  "options": [
   "15",
   "-9",
   "11",
   "39"
  ],
  "answer": "A",
  "explanation": "3 × 4 − (−2) + 1 = 12 + 2 + 1 = 15. (x**2 dihitung dulu: 4.)"
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode   for n in range(1, 4): print(n * (n + 1))   mencetak…",
  "options": [
   "2, 6, 12",
   "1, 2, 3",
   "2, 6, 12, 20",
   "2, 4, 6"
  ],
  "answer": "A",
  "explanation": "1 × 2, 2 × 3, 3 × 4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram titik banyak hewan peliharaan 16 siswa: 0 (5), 1 (6), 2 (3), 3 (2). Berapa total hewan peliharaan?",
  "answer": 18,
  "explanation": "6 × 1 + 3 × 2 + 2 × 3 = 18."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jasa cetak A: Rp20.000 + Rp500 per lembar. Jasa B: Rp900 per lembar tanpa biaya awal. Untuk berapa lembar biaya keduanya sama?",
  "answer": 50,
  "explanation": "20.000 + 500n = 900n, jadi 400n = 20.000 dan n = 50."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Segitiga ABC sebangun dengan segitiga DEF. AB = 4, BC = 6, AC = 5, dan DE = 10. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Faktor skala dari ABC ke DEF (tulis desimal)",
    "answer": "2.5"
   },
   {
    "prompt": "Panjang EF",
    "answer": "15"
   },
   {
    "prompt": "Keliling DEF",
    "answer": "37.5"
   }
  ],
  "explanation": "10/4 = 2,5. EF = 6 × 2,5 = 15. Keliling ABC 15, jadi DEF 37,5."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Data 50 siswa: 20 memilih biru, 15 hijau, sisanya merah. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Banyak siswa memilih merah",
    "answer": "15"
   },
   {
    "prompt": "Persen yang memilih biru",
    "answer": "40"
   },
   {
    "prompt": "Sudut juring hijau (derajat)",
    "answer": "108"
   }
  ],
  "explanation": "50 − 35 = 15. 20/50 = 40%. 15/50 × 360 = 108°."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Tia menyederhanakan 2(3a − 1) − (a + 4). Di baris mana ia pertama kali salah?",
  "lines": [
   "= 6a − 2 − (a + 4)",
   "= 6a − 2 − a + 4",
   "= 5a + 2"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "−(a + 4) = −a − 4, jadi 6a − 2 − a − 4 = 5a − 6."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Budi mencari sudut ketiga segitiga dengan sudut 45° dan 70°. Di baris mana ia pertama kali salah?",
  "lines": [
   "Jumlah sudut segitiga 360°",
   "Sudut ketiga = 360 − 45 − 70",
   "= 245°"
  ],
  "wrongIndex": 0,
  "correction": "",
  "explanation": "Jumlah sudut segitiga 180°, jadi sudut ketiganya 65°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Survei \"Berapa liter air yang kamu minum sehari?\" menghasilkan data…",
  "options": [
   "numerik kontinu",
   "numerik diskrit",
   "kategorik",
   "bukan data"
  ],
  "answer": "A",
  "explanation": "Volume air hasil mengukur, bisa desimal."
 }
];

const UAS_NEW: Question[] = [
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Bentuk sederhana dari (4x² − 3x + 2) − (x² + 2x − 5) adalah…",
  "options": [
   "3x² − 5x + 7",
   "3x² − x − 3",
   "5x² − 5x + 7",
   "3x² − 5x − 3"
  ],
  "answer": "A",
  "explanation": "4x² − x² = 3x², −3x − 2x = −5x, 2 + 5 = 7."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jabaran dari (2x + 1)(x − 3) adalah…",
  "options": [
   "2x² − 5x − 3",
   "2x² + 5x − 3",
   "2x² − 7x − 3",
   "2x² − 5x + 3"
  ],
  "answer": "A",
  "explanation": "2x² − 6x + x − 3 = 2x² − 5x − 3."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jika x + y = 7 dan xy = 10, berapakah x² + y²?",
  "answer": 29,
  "explanation": "49 − 2 × 10 = 29."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jumlah tiga bilangan kelipatan 5 berurutan adalah 165. Berapa bilangan terbesar?",
  "answer": 60,
  "explanation": "n + (n + 5) + (n + 10) = 3n + 15 = 165, n = 50. Terbesar 60."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Penyiku sebuah sudut sama dengan 2/7 dari pelurusnya. Berapa derajat sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 54,
  "explanation": "90 − x = 2/7 (180 − x). 630 − 7x = 360 − 2x, 5x = 270, x = 54°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut luar berseberangan besarnya (6x − 12)° dan (4x + 18)°. Berapa derajat sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 78,
  "explanation": "6x − 12 = 4x + 18, x = 15. Sudutnya 78°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, sudut luar di A = 110° dan sudut luar di B = 130°. Berapa derajat sudut C? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 60,
  "explanation": "Sudut dalam A = 70°, B = 50°. C = 60°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jumlah sudut dalam sebuah segi-n beraturan 1.080°. Berapa derajat setiap sudutnya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 135,
  "explanation": "(n − 2) × 180 = 1.080, n = 8. 1.080 : 8 = 135°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC. AD = 5, DB = 10, DE = 7. Berapa panjang BC?",
  "answer": 21,
  "explanation": "AD : AB = 5 : 15 = 1 : 3. BC = 3 × 7 = 21."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bayangan sebuah menara 45 m, dan pada saat yang sama tongkat 2 m berbayangan 3 m. Berapa meter tinggi menara?",
  "answer": 30,
  "explanation": "t/45 = 2/3, t = 30 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah peta berskala 1 : 20.000 dan sebuah lapangan pada peta berukuran 1,5 cm × 2 cm. Berapa m² luas lapangan sebenarnya?",
  "answer": 120000,
  "explanation": "1,5 cm → 300 m dan 2 cm → 400 m. Luas 120.000 m²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang banyak siswa per ekskul: Pramuka 28, PMR 16, Paskibra 12, Rohis 24. Berapa persen siswa memilih Rohis? Tulis angkanya saja, tanpa tanda %.",
  "answer": 30,
  "explanation": "Total 80. 24/80 = 30%."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram batang banyak siswa per ekskul: Pramuka 28, PMR 16, Paskibra 12, Rohis 24. Jika dibuat diagram lingkaran, berapa derajat juring Pramuka? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 126,
  "explanation": "28/80 × 360 = 126°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram lingkaran: juring A 25%, juring B 3 kali juring C, juring D 15%. Berapa persen juring B? Tulis angkanya saja, tanpa tanda %.",
  "answer": 45,
  "explanation": "B + C = 60%, 4C = 60, C = 15%, B = 45%."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Tabel turus warna sepatu 25 siswa: hitam 11, putih 8, sisanya biru. Bagian siswa bersepatu biru adalah…",
  "options": [
   "6/25",
   "6",
   "1/4",
   "19/25"
  ],
  "answer": "A",
  "explanation": "Biru 25 − 19 = 6, jadi 6/25."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah pasangan yang PASTI sebangun?",
  "options": [
   "dua segitiga yang sudutnya 40°, 60°, dan 80°",
   "dua segitiga siku-siku",
   "dua jajargenjang",
   "dua segitiga yang satu sisinya 5 cm"
  ],
  "answer": "A",
  "explanation": "Sudut-sudutnya sama, jadi sebangun."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pola titik: 1, 3, 6, 10, 15, … (bilangan segitiga). Berapakah suku ke-12?",
  "answer": 78,
  "explanation": "Suku ke-n = n(n + 1)/2 = 12 × 13 : 2 = 78."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kalimat \"kuadrat selisih a dan b\" ditulis…",
  "options": [
   "(a − b)²",
   "a² − b²",
   "a − b²",
   "2(a − b)"
  ],
  "answer": "A",
  "explanation": "Selisih dulu, lalu dikuadratkan."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah kotak berisi x kelereng merah dan (2x − 3) kelereng biru. Total 33 kelereng. Berapa kelereng biru?",
  "answer": 21,
  "explanation": "3x − 3 = 33, x = 12. Biru 21."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Hitung: 25 × 37 + 25 × 63 − 25 × 40",
  "answer": 1500,
  "explanation": "25 × (37 + 63 − 40) = 25 × 60 = 1.500."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Data hasil pengukuran panjang daun (cm) termasuk data…",
  "options": [
   "numerik kontinu",
   "numerik diskrit",
   "kategorik",
   "kategorik berurutan"
  ],
  "answer": "A",
  "explanation": "Hasil mengukur panjang."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Diagram garis jumlah pengunjung taman baca: Senin 20, Selasa 26, Rabu 22, Kamis 30, Jumat 35. Penurunan terjadi pada…",
  "options": [
   "Selasa ke Rabu",
   "Senin ke Selasa",
   "Rabu ke Kamis",
   "Kamis ke Jumat"
  ],
  "answer": "A",
  "explanation": "26 → 22 adalah satu-satunya penurunan."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Diagram garis jumlah pengunjung taman baca: Senin 20, Selasa 26, Rabu 22, Kamis 30, Jumat 35. Berapa rata-rata pengunjung per hari? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 26.6,
  "explanation": "Jumlah 133, dibagi 5 = 26,6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua persegi panjang sebangun. Yang kecil 6 cm × 4 cm, yang besar luasnya 216 cm². Berapa cm panjang yang besar?",
  "answer": 18,
  "explanation": "Luas kecil 24, rasio luas 9, faktor skala 3. Panjang 18 cm."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python berikut?   data = [5, 3, 5, 2, 5, 3]   lalu   print(data.count(5) / len(data) * 100)",
  "options": [
   "50.0",
   "3",
   "50",
   "0.5"
  ],
  "answer": "A",
  "explanation": "3/6 × 100 = 50.0 (float)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Kode   a = 7   lalu   print((a + 3) * (a - 3) == a**2 - 9)   mencetak…",
  "options": [
   "True",
   "False",
   "40",
   "49"
  ],
  "answer": "A",
  "explanation": "(a + 3)(a − 3) = a² − 9 untuk semua a: 10 × 4 = 40 dan 49 − 9 = 40."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut dalam sepihak besarnya (5x + 10)° dan (3x + 10)°. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Nilai x",
    "answer": "20"
   },
   {
    "prompt": "Sudut yang lebih besar (derajat)",
    "answer": "110"
   },
   {
    "prompt": "Penyiku dari sudut yang lebih kecil (derajat)",
    "answer": "20"
   }
  ],
  "explanation": "8x + 20 = 180, x = 20. Sudutnya 110° dan 70°. Penyiku 70° adalah 20°."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Biaya sewa sepeda: Rp10.000 + Rp6.000 per jam. Kerjakan langkah demi langkah (tulis angka tanpa titik ribuan).",
  "steps": [
   {
    "prompt": "Biaya untuk 3 jam",
    "answer": "28000"
   },
   {
    "prompt": "Lama sewa (jam) jika biayanya 58000",
    "answer": "8"
   }
  ],
  "explanation": "10.000 + 18.000 = 28.000. 58.000 − 10.000 = 48.000, dibagi 6.000 = 8 jam."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Dina menghitung sudut juring untuk 30% data. Di baris mana ia pertama kali salah?",
  "lines": [
   "30% = 0,3",
   "Sudut = 0,3 × 180",
   "= 54°"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Satu lingkaran 360°: 0,3 × 360 = 108°."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Agus memfaktorkan x² − 5x + 6. Di baris mana ia pertama kali salah?",
  "lines": [
   "Cari dua bilangan: hasil kali 6, jumlah −5",
   "Bilangannya 2 dan 3",
   "x² − 5x + 6 = (x + 2)(x + 3)"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Jumlahnya −5, jadi bilangannya −2 dan −3: (x − 2)(x − 3)."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Sebuah survei tentang makanan favorit siswa SMP hanya menanyai 10 siswa dari satu kelas. Saran perbaikan terbaik adalah…",
  "options": [
   "menanyai lebih banyak siswa dari berbagai kelas",
   "mengganti diagram menjadi diagram garis",
   "menanyai guru saja",
   "membuat pertanyaan lebih panjang"
  ],
  "answer": "A",
  "explanation": "Sampel harus cukup besar dan mewakili seluruh siswa."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut terkecil antara jarum jam pada pukul 07.30? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 45,
  "explanation": "Jarum jam 225°, jarum menit 180°. Selisih 45°."
 }
];

export const TESTS_BAB6: TestContent = {
  chapterTitle: "Bab 6:",
  quizzes: [
    normalTest("Ujian Bab 6 — Data dan Diagram", [...fromPairs(BAB6_PAIRS, 10), ...NORMAL_NEW]),
    challengeTest("Ujian Tantangan Bab 6 — Data dan Diagram", [...fromPairs(BAB6_PAIRS, 17), ...CHALLENGE_NEW]),
    prepSemesterTest("Persiapan UAS — Semester 2 (Bab 4–6)", [...SEMESTER2.flatMap((b) => fromPairs(b, 12)), ...PREP_NEW]),
    semesterTest("Ujian Akhir Semester 2 (Bab 4–6)", [...SEMESTER2.flatMap((b) => fromPairs(b, 15)), ...UAS_NEW]),
  ],
};
