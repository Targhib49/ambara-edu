/**
 * Matematika SMP Kelas 7 — tests for Bab 5: Kesebangunan (format: math-tests-types.ts).
 * 44 new questions each plus one Uji pemahaman question per Sesi. There are no
 * pictures, so every figure is described in words. Every new answer was
 * computed or checked in Python (scratch generator b5.py).
 */
import type { Question } from "./math-types";
import { challengeTest, fromPairs, normalTest, type TestContent } from "./math-tests-types";
import { BAB5_PAIRS } from "./math-bab5-pairs";

const NORMAL_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat penyiku dari sudut 38°? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 52,
  "explanation": "Penyiku berjumlah 90°: 90 − 38 = 52°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat pelurus dari sudut 117°? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 63,
  "explanation": "Pelurus berjumlah 180°: 180 − 117 = 63°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua sudut saling berpelurus dan yang satu 4 kali yang lain. Berapa derajat sudut yang lebih kecil? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 36,
  "explanation": "x + 4x = 180, x = 36°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua sudut saling berpenyiku dan selisihnya 24°. Berapa derajat sudut yang lebih besar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 57,
  "explanation": "x + (x − 24) = 90, 2x = 114, x = 57°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis berpotongan. Salah satu sudut yang terbentuk 74°. Berapa derajat sudut yang bertolak belakang dengannya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 74,
  "explanation": "Sudut bertolak belakang sama besar: 74°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis berpotongan membentuk sudut (3x + 15)° dan sudut bertolak belakangnya (5x − 25)°. Berapa nilai x? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 20,
  "explanation": "3x + 15 = 5x − 25, jadi 2x = 40 dan x = 20."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat sudut antara jarum jam dan jarum menit pada pukul 04.00? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 120,
  "explanation": "Setiap jam = 30°. Pukul 4: 4 × 30 = 120°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Sudut 135° termasuk jenis sudut…",
  "options": [
   "tumpul",
   "lancip",
   "siku-siku",
   "refleks"
  ],
  "answer": "A",
  "explanation": "Sudut tumpul besarnya antara 90° dan 180°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong sebuah garis transversal. Salah satu sudut sehadap besarnya 68°. Berapa derajat pasangan sehadapnya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 68,
  "explanation": "Sudut sehadap pada garis sejajar sama besar."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong garis transversal. Sudut dalam berseberangan yang satu 112°. Berapa derajat yang lain? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 112,
  "explanation": "Sudut dalam berseberangan sama besar."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong garis transversal. Sudut dalam sepihak yang satu 75°. Berapa derajat yang lain? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 105,
  "explanation": "Sudut dalam sepihak berjumlah 180°: 180 − 75 = 105°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Dua sudut luar sepihak besarnya (2x + 30)° dan (x + 60)°. Berapa nilai x? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 30,
  "explanation": "Luar sepihak berjumlah 180°: 3x + 90 = 180, x = 30."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Dua sudut dalam berseberangan besarnya (5y − 10)° dan (3y + 30)°. Berapa besar sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 90,
  "explanation": "5y − 10 = 3y + 30, y = 20. Sudutnya 5 × 20 − 10 = 90°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Dua garis dipotong transversal. Sudut sehadapnya 70° dan 72°. Kesimpulannya…",
  "options": [
   "kedua garis tidak sejajar",
   "kedua garis sejajar",
   "kedua garis tegak lurus",
   "tidak bisa disimpulkan apa pun"
  ],
  "answer": "A",
  "explanation": "Jika garisnya sejajar, sudut sehadap pasti sama besar. 70° ≠ 72°, jadi tidak sejajar."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Pasangan sudut yang berjumlah 180° pada dua garis sejajar yang dipotong transversal adalah…",
  "options": [
   "sudut dalam sepihak",
   "sudut sehadap",
   "sudut dalam berseberangan",
   "sudut luar berseberangan"
  ],
  "answer": "A",
  "explanation": "Sudut dalam sepihak (dan luar sepihak) berjumlah 180°; yang lain sama besar."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua sudut sebuah segitiga 48° dan 67°. Berapa derajat sudut ketiganya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 65,
  "explanation": "180 − 48 − 67 = 65°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut puncak sebuah segitiga sama kaki 40°. Berapa derajat setiap sudut alasnya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 70,
  "explanation": "(180 − 40) : 2 = 70°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut-sudut sebuah segitiga berbanding 2 : 3 : 4. Berapa derajat sudut terbesar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 80,
  "explanation": "9 bagian = 180°, 1 bagian = 20°. Terbesar 4 × 20 = 80°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah sudut luar segitiga besarnya 125°. Salah satu sudut dalam yang tidak bersebelahan dengannya 50°. Berapa derajat sudut dalam tak bersebelahan yang lain? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 75,
  "explanation": "Sudut luar = jumlah dua sudut dalam yang tidak bersebelahan: 125 − 50 = 75°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tiga sudut sebuah segi empat 85°, 95°, dan 110°. Berapa derajat sudut keempat? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 70,
  "explanation": "Jumlah sudut segi empat 360°: 360 − 290 = 70°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah jajargenjang punya satu sudut 64°. Berapa derajat sudut yang bersebelahan dengannya? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 116,
  "explanation": "Sudut bersebelahan pada jajargenjang berjumlah 180°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat jumlah sudut dalam segi lima? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 540,
  "explanation": "(5 − 2) × 180 = 540°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Segitiga dengan sudut 30°, 60°, dan 90° adalah segitiga…",
  "options": [
   "siku-siku",
   "tumpul",
   "sama sisi",
   "sama kaki"
  ],
  "answer": "A",
  "explanation": "Salah satu sudutnya 90°."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Dua bangun disebut sebangun jika…",
  "options": [
   "sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian sebanding",
   "luasnya sama",
   "kelilingnya sama",
   "sisi-sisinya sama panjang"
  ],
  "answer": "A",
  "explanation": "Sebangun: bentuknya sama, ukurannya boleh beda, dengan sisi sebanding dan sudut sama."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persegi panjang 8 cm × 5 cm sebangun dengan persegi panjang yang panjangnya 20 cm. Berapa cm lebarnya? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 12.5,
  "explanation": "Faktor skala 20 : 8 = 2,5. Lebar 5 × 2,5 = 12,5 cm."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah pasangan persegi panjang yang sebangun?",
  "options": [
   "6 × 4 dan 9 × 6",
   "6 × 4 dan 8 × 6",
   "5 × 3 dan 7 × 5",
   "10 × 4 dan 12 × 6"
  ],
  "answer": "A",
  "explanation": "6 : 9 = 4 : 6 = 2 : 3. Pasangan lain tidak sebanding."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah yang PASTI sebangun?",
  "options": [
   "dua persegi",
   "dua persegi panjang",
   "dua belah ketupat",
   "dua segitiga sama kaki"
  ],
  "answer": "A",
  "explanation": "Semua persegi bersudut 90° dan sisinya sebanding. Persegi panjang atau belah ketupat bisa berbeda perbandingan sisi atau sudut."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Foto 4 cm × 6 cm diperbesar sebangun menjadi lebar 10 cm. Berapa cm panjangnya?",
  "answer": 15,
  "explanation": "Faktor skala 2,5. 6 × 2,5 = 15 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua persegi panjang sebangun dengan faktor skala 3. Keliling yang kecil 14 cm. Berapa cm keliling yang besar?",
  "answer": 42,
  "explanation": "Keliling juga dikali faktor skala: 14 × 3 = 42 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua persegi panjang sebangun dengan faktor skala 2. Luas yang kecil 15 cm². Berapa cm² luas yang besar?",
  "answer": 60,
  "explanation": "Luas dikali faktor skala kuadrat: 15 × 4 = 60 cm²."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Jika dua bangun sebangun dengan faktor skala 1, maka keduanya…",
  "options": [
   "kongruen (sama bentuk dan ukuran)",
   "tidak sebangun",
   "berbeda ukuran",
   "pasti persegi"
  ],
  "answer": "A",
  "explanation": "Faktor skala 1 berarti semua sisi sama panjang: kongruen."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Segitiga ABC sebangun dengan segitiga PQR (A↔P, B↔Q, C↔R). AB = 6 cm, BC = 8 cm, PQ = 9 cm. Berapa cm QR?",
  "answer": 12,
  "explanation": "Faktor skala 9 : 6 = 1,5. QR = 8 × 1,5 = 12 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, titik D di AB dan E di AC dengan DE sejajar BC. AD = 4 cm, AB = 10 cm, BC = 15 cm. Berapa cm DE?",
  "answer": 6,
  "explanation": "Segitiga ADE sebangun dengan ABC: DE/BC = AD/AB = 4/10. DE = 15 × 0,4 = 6 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC dengan D di AB dan E di AC. AD = 3 cm, DB = 6 cm, AE = 4 cm. Berapa cm EC?",
  "answer": 8,
  "explanation": "AD : DB = AE : EC, jadi 3 : 6 = 4 : EC, EC = 8 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Segmen AE dan BD berpotongan di C, dengan AB sejajar DE. AC = 6, CE = 9, AB = 8. Berapa panjang DE?",
  "answer": 12,
  "explanation": "Segitiga ABC sebangun dengan EDC: DE/AB = CE/AC = 9/6. DE = 8 × 1,5 = 12."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Dua segitiga sebangun jika…",
  "options": [
   "dua pasang sudut yang bersesuaian sama besar",
   "satu pasang sisi sama panjang",
   "kelilingnya sama",
   "keduanya segitiga siku-siku"
  ],
  "answer": "A",
  "explanation": "Jika dua pasang sudut sama, pasangan ketiga pasti sama (jumlahnya 180°), jadi sebangun (sd-sd)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Segitiga bersisi 3, 4, 5 sebangun dengan segitiga yang sisi terpanjangnya 20. Berapa keliling segitiga yang besar?",
  "answer": 48,
  "explanation": "Faktor skala 4: sisinya 12, 16, 20. Keliling 48."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Segitiga dengan sudut 50° dan 60° sebangun dengan segitiga yang sudutnya…",
  "options": [
   "60° dan 70°",
   "50° dan 80°",
   "40° dan 60°",
   "50° dan 50°"
  ],
  "answer": "A",
  "explanation": "Sudut ketiganya 70°, jadi segitiga 50°-60°-70°. Pilihan 60° dan 70° sudut ketiganya 50°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tongkat setinggi 1,5 m memiliki bayangan 2 m. Pada saat yang sama, bayangan sebuah tiang 12 m. Berapa meter tinggi tiang?",
  "answer": 9,
  "explanation": "Tinggi/bayangan sama: 1,5/2 = t/12, t = 9 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bayangan gedung 30 m saat bayangan anak setinggi 1,6 m panjangnya 2,4 m. Berapa meter tinggi gedung?",
  "answer": 20,
  "explanation": "t/30 = 1,6/2,4, jadi t = 30 × 2/3 = 20 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Cara cermin: matamu 1,5 m di atas tanah, kamu berdiri 2 m dari cermin, dan cermin 16 m dari pohon. Berapa meter tinggi pohon?",
  "answer": 12,
  "explanation": "Segitiga sebangun: t/16 = 1,5/2, t = 12 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Untuk mengukur lebar sungai, Ani membuat dua segitiga sebangun di tepi sungai. Pada segitiga kecil, sisi 2 m bersesuaian dengan sisi 5 m. Pada segitiga besar, sisi yang bersesuaian dengan 5 m panjangnya 40 m, dan sisi yang bersesuaian dengan 2 m adalah lebar sungai. Berapa meter lebar sungai?",
  "answer": 16,
  "explanation": "2/5 = x/40, jadi x = 16 m."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Fungsi Python   def sebangun(p, l, a, b): return p * b == l * a   memeriksa persegi panjang p × l dan a × b. Hasil sebangun(6, 4, 9, 6) adalah…",
  "options": [
   "True",
   "False",
   "Error",
   "6"
  ],
  "answer": "A",
  "explanation": "6 × 6 = 36 dan 4 × 9 = 36, sama, jadi True."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Apa keluaran kode Python print(180 - 65 - 48) ?",
  "options": [
   "67",
   "113",
   "65",
   "-67"
  ],
  "answer": "A",
  "explanation": "180 − 65 − 48 = 67."
 }
];

const CHALLENGE_NEW: Question[] = [
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut A dan B berpenyiku, sudut B dan C berpelurus. Jika A = 35°, berapa derajat C? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 125,
  "explanation": "B = 90 − 35 = 55°, C = 180 − 55 = 125°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pelurus sebuah sudut 3 kali penyikunya. Berapa derajat sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 45,
  "explanation": "180 − x = 3(90 − x), jadi 180 − x = 270 − 3x, 2x = 90, x = 45°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat sudut terkecil antara kedua jarum jam pada pukul 08.20? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 130,
  "explanation": "Jarum jam: 8 × 30 + 20 × 0,5 = 250°. Jarum menit: 20 × 6 = 120°. Selisih 130°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat sudut terkecil antara kedua jarum jam pada pukul 10.15? Tulis angkanya saja, tanpa tanda derajat. Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 142.5,
  "explanation": "Jarum jam 10 × 30 + 7,5 = 307,5°, jarum menit 90°. Selisih 217,5°, sudut terkecil 360 − 217,5 = 142,5°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Empat sinar dari satu titik membentuk empat sudut berurutan x°, (x + 20)°, (2x)°, dan (2x + 40)° yang mengelilingi titik itu. Berapa nilai x? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 50,
  "explanation": "Jumlahnya 360: 6x + 60 = 360, x = 50."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Tiga garis berpotongan di satu titik, membentuk enam sudut. Tiga sudut berurutan besarnya x°, 2x°, dan 3x°. Berapa nilai x? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 30,
  "explanation": "Tiga sudut berurutan dari enam sudut di sekeliling titik membentuk setengah putaran: 6x = 180, x = 30."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut dalam sepihak besarnya (3x + 12)° dan (2x + 18)°. Berapa derajat sudut yang lebih besar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 102,
  "explanation": "5x + 30 = 180, x = 30. Sudutnya 102° dan 78°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut sehadap besarnya (2x + 40)° dan (5x − 20)°. Berapa derajat sudut pelurus dari sudut itu? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 100,
  "explanation": "2x + 40 = 5x − 20, x = 20. Sudutnya 80°, pelurusnya 100°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Salah satu sudutnya 4 kali sudut yang bersebelahan dengannya (berpelurus). Berapa derajat sudut luar berseberangan dari sudut yang besar? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 144,
  "explanation": "x + 4x = 180, x = 36. Sudut besar 144°, dan sudut luar berseberangannya sama besar."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Dua garis dipotong transversal. Di satu sisi transversal, sudut dalam sepihaknya 98° dan 84°. Kesimpulan yang benar adalah…",
  "options": [
   "kedua garis tidak sejajar",
   "kedua garis sejajar",
   "kedua garis tegak lurus terhadap transversal",
   "sudut sehadapnya sama besar"
  ],
  "answer": "A",
  "explanation": "Pada garis sejajar, sudut dalam sepihak berjumlah 180°. 98 + 84 = 182, jadi garisnya tidak sejajar (dan sudut sehadapnya tidak sama)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, sudut A = 2 × sudut B dan sudut C = sudut B + 20°. Berapa derajat sudut A? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 80,
  "explanation": "2B + B + B + 20 = 180, 4B = 160, B = 40. A = 80°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sudut luar sebuah segitiga di titik C besarnya 130°. Sudut A : sudut B = 6 : 7. Berapa derajat sudut A? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 60,
  "explanation": "A + B = 130 (sudut luar), 13 bagian = 130, A = 60°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Berapa derajat setiap sudut dalam segi delapan beraturan? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 135,
  "explanation": "(8 − 2) × 180 : 8 = 135°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Setiap sudut luar sebuah segi-n beraturan 24°. Berapakah n? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 15,
  "explanation": "Jumlah sudut luar 360°: n = 360 : 24 = 15."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Jumlah sudut dalam sebuah segi-n adalah 1.260°. Berapakah n? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 9,
  "explanation": "(n − 2) × 180 = 1.260, n − 2 = 7, n = 9."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada layang-layang ABCD, AB = AD dan CB = CD. Sudut A = 70° dan sudut C = 110°. Berapa derajat sudut B? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 90,
  "explanation": "B = D (sumbu simetri AC). 2B = 360 − 180 = 180, B = 90°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada trapesium ABCD dengan AB sejajar DC, sudut A = 65° dan sudut B = 3 × sudut C. Berapa derajat sudut C? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 45,
  "explanation": "B + C = 180 (sudut dalam sepihak), 4C = 180, C = 45°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Segitiga ABC sama kaki dengan AB = AC. Sudut luar di B besarnya 112°. Berapa derajat sudut A? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 44,
  "explanation": "Sudut B = 180 − 112 = 68° = sudut C. A = 180 − 136 = 44°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, garis bagi sudut B dan sudut C berpotongan di I. Jika sudut A = 60°, berapa derajat sudut BIC? Tulis angkanya saja, tanpa tanda derajat.",
  "answer": 120,
  "explanation": "B + C = 120, setengahnya 60. Sudut BIC = 180 − 60 = 120°."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Persegi panjang A berukuran 12 × 8. Persegi panjang B sebangun dengan A dan kelilingnya 100. Berapa luas B?",
  "answer": 600,
  "explanation": "Keliling A = 40, faktor skala 2,5. B = 30 × 20 = 600."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua segitiga sebangun dengan luas 16 cm² dan 100 cm². Sisi terpendek segitiga kecil 6 cm. Berapa cm sisi terpendek segitiga besar?",
  "answer": 15,
  "explanation": "Rasio luas 16 : 100, jadi rasio sisi 4 : 10 = 2 : 5. 6 × 2,5 = 15 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah peta berskala 1 : 50.000. Luas sebuah danau pada peta 8 cm². Berapa hektare luas danau sebenarnya? (1 hektare = 10.000 m²)",
  "answer": 200,
  "explanation": "Luas dikali 50.000²: 8 × 2.500.000.000 cm² = 2 × 10¹⁰ cm² = 2.000.000 m² = 200 hektare."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Persegi panjang 10 × 6 dipotong menjadi persegi 6 × 6 dan sisa persegi panjang 6 × 4. Apakah sisa itu sebangun dengan persegi panjang awal?",
  "options": [
   "Tidak, karena 10 : 6 ≠ 6 : 4",
   "Ya, karena keduanya persegi panjang",
   "Ya, karena sisinya 6",
   "Tidak, karena luasnya berbeda"
  ],
  "answer": "A",
  "explanation": "10/6 ≈ 1,67 dan 6/4 = 1,5. Perbandingan sisinya beda, jadi tidak sebangun."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Persegi panjang berukuran p × 1 dipotong persegi 1 × 1, dan sisanya 1 × (p − 1) sebangun dengan semula. Persamaan yang dipenuhi p adalah…",
  "options": [
   "p × (p − 1) = 1",
   "p − 1 = 1",
   "p = 2(p − 1)",
   "p² = 1"
  ],
  "answer": "A",
  "explanation": "Sebangun: p/1 = 1/(p − 1), jadi p(p − 1) = 1 (bilangan emas, p ≈ 1,618)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC dengan D di AB dan E di AC. AD : DB = 2 : 3 dan BC = 20 cm. Berapa cm DE?",
  "answer": 8,
  "explanation": "AD : AB = 2 : 5, jadi DE = 20 × 2/5 = 8 cm."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC, D di AB, E di AC. AD = x, DB = x + 2, AE = 4, EC = 6. Berapakah x?",
  "answer": 4,
  "explanation": "x : (x + 2) = 4 : 6, jadi 6x = 4x + 8 dan x = 4."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC dan AD : DB = 1 : 2. Luas segitiga ADE 5 cm². Berapa cm² luas segitiga ABC?",
  "answer": 45,
  "explanation": "Faktor skala ADE ke ABC adalah 3 (AD : AB = 1 : 3). Luas dikali 9: 45 cm²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC dan AD : DB = 1 : 2. Luas segitiga ADE 5 cm². Berapa cm² luas trapesium DBCE?",
  "answer": 40,
  "explanation": "Luas ABC = 9 × 5 = 45 cm², jadi trapesium 45 − 5 = 40 cm²."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Segitiga siku-siku ABC dengan sudut siku di C, AC = 6 dan BC = 8 (AB = 10). Garis tinggi dari C memotong AB di D. Berapa panjang CD? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 4.8,
  "explanation": "Luas = ½ × 6 × 8 = 24 = ½ × 10 × CD, jadi CD = 4,8."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Segitiga siku-siku ABC dengan sudut siku di C, AC = 6, BC = 8, AB = 10. Garis tinggi CD ke AB. Segitiga ACD sebangun dengan ABC. Berapa panjang AD? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 3.6,
  "explanation": "AD/AC = AC/AB, jadi AD = 6 × 6 : 10 = 3,6."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "AE dan BD berpotongan di C, AB sejajar DE. AB = 10, DE = 15, dan AE = 20. Berapa panjang AC?",
  "answer": 8,
  "explanation": "AC : CE = AB : DE = 2 : 3. AC = 20 × 2/5 = 8."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Dua tiang tegak berdiri 12 m dan 6 m, berjarak 9 m. Tali dari puncak tiang tinggi ke kaki tiang pendek, dan tali dari puncak tiang pendek ke kaki tiang tinggi. Pada ketinggian berapa meter kedua tali bersilangan?",
  "answer": 4,
  "explanation": "Tinggi titik silang = (12 × 6)/(12 + 6) = 4 m (tidak tergantung jaraknya)."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Seorang anak setinggi 1,5 m berdiri 3 m dari tiang lampu setinggi 6 m. Berapa meter panjang bayangannya?",
  "answer": 1,
  "explanation": "Segitiga sebangun: b/1,5 = (b + 3)/6, 6b = 1,5b + 4,5, b = 1 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Bayangan tiang bendera 7,5 m. Pada saat yang sama, tongkat 1,2 m berbayangan 1,8 m. Berapa meter tinggi tiang bendera?",
  "answer": 5,
  "explanation": "t = 7,5 × 1,2 : 1,8 = 5 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Cara cermin: tinggi mata Budi 1,6 m, jarak Budi ke cermin 2,4 m, dan jarak cermin ke dinding gedung 36 m. Berapa meter tinggi gedung?",
  "answer": 24,
  "explanation": "t/36 = 1,6/2,4, t = 24 m."
 },
 {
  "type": "NUMERIC",
  "points": 2,
  "prompt": "Sebuah foto diperbesar sebangun sehingga luasnya menjadi 6,25 kali. Berapa kali panjangnya menjadi? Untuk desimal gunakan titik, misalnya 0.25.",
  "answer": 2.5,
  "explanation": "Faktor skala k memenuhi k² = 6,25, jadi k = 2,5."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Segitiga I bersisi 4, 6, 8. Manakah segitiga yang sebangun dengannya?",
  "options": [
   "6, 9, 12",
   "5, 7, 9",
   "8, 10, 12",
   "4, 6, 9"
  ],
  "answer": "A",
  "explanation": "Dikali 1,5: 6, 9, 12. Yang lain tidak sebanding."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Manakah pernyataan yang SALAH?",
  "options": [
   "Dua segitiga sama kaki pasti sebangun",
   "Dua segitiga sama sisi pasti sebangun",
   "Dua lingkaran pasti sebangun",
   "Dua persegi pasti sebangun"
  ],
  "answer": "A",
  "explanation": "Segitiga sama kaki bisa bersudut puncak berbeda, misalnya 40° dan 100°, jadi tidak pasti sebangun."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Fungsi Python   def sudut_ketiga(a, b): return 180 - a - b   dipanggil dengan print(sudut_ketiga(90, 35)). Keluarannya…",
  "options": [
   "55",
   "125",
   "35",
   "235"
  ],
  "answer": "A",
  "explanation": "180 − 90 − 35 = 55."
 },
 {
  "type": "MULTIPLE_CHOICE",
  "points": 2,
  "prompt": "Program ini:   for n in range(3, 7): print((n - 2) * 180)   mencetak jumlah sudut dalam segi-n untuk n = …",
  "options": [
   "3, 4, 5, 6",
   "3, 4, 5, 6, 7",
   "4, 5, 6, 7",
   "1, 2, 3, 4"
  ],
  "answer": "A",
  "explanation": "range(3, 7) berisi 3, 4, 5, 6 (7 tidak ikut): 180, 360, 540, 720."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Dua garis sejajar dipotong transversal. Sudut dalam berseberangan besarnya (7x − 20)° dan (4x + 25)°. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Nilai x",
    "answer": "15"
   },
   {
    "prompt": "Besar sudut itu (derajat)",
    "answer": "85"
   },
   {
    "prompt": "Besar sudut dalam sepihaknya (derajat)",
    "answer": "95"
   }
  ],
  "explanation": "7x − 20 = 4x + 25, x = 15. Sudutnya 85°, dan sudut dalam sepihaknya 180 − 85 = 95°."
 },
 {
  "type": "STEPS",
  "points": 2,
  "prompt": "Tongkat 2 m berbayangan 1,6 m. Pada saat yang sama, bayangan pohon 10 m. Kerjakan langkah demi langkah.",
  "steps": [
   {
    "prompt": "Perbandingan tinggi : bayangan (tulis desimal)",
    "answer": "1.25"
   },
   {
    "prompt": "Tinggi pohon (m)",
    "answer": "12.5"
   }
  ],
  "explanation": "2 : 1,6 = 1,25. Tinggi pohon 10 × 1,25 = 12,5 m."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Pada segitiga ABC, DE sejajar BC, AD = 2, DB = 3, BC = 10. Dodi mencari DE. Di baris mana ia pertama kali salah?",
  "lines": [
   "Segitiga ADE sebangun dengan ABC",
   "DE/BC = AD/DB = 2/3",
   "DE = 10 × 2/3 ≈ 6,67"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Perbandingan yang benar AD/AB = 2/5, karena DE bersesuaian dengan BC di segitiga ABC. DE = 4."
 },
 {
  "type": "FIND_MISTAKE",
  "points": 2,
  "prompt": "Ani menghitung luas bayangan foto yang diperbesar dengan faktor skala 3 dari foto 4 cm × 5 cm. Di baris mana ia pertama kali salah?",
  "lines": [
   "Luas foto awal = 4 × 5 = 20 cm²",
   "Faktor skala 3, jadi luas baru = 20 × 3",
   "= 60 cm²"
  ],
  "wrongIndex": 1,
  "correction": "",
  "explanation": "Luas dikali faktor skala kuadrat: 20 × 9 = 180 cm² (12 cm × 15 cm)."
 }
];

export const TESTS_BAB5: TestContent = {
  chapterTitle: "Bab 5:",
  quizzes: [
    normalTest("Ujian Bab 5 — Kesebangunan", [...fromPairs(BAB5_PAIRS, 10), ...NORMAL_NEW]),
    challengeTest("Ujian Tantangan Bab 5 — Kesebangunan", [...fromPairs(BAB5_PAIRS, 17), ...CHALLENGE_NEW]),
  ],
};
