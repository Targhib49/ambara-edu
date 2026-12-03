/**
 * Intermediate Math — Bab 3: Rasio, after-lesson pairs (Pemanasan + Uji
 * pemahaman) per Sesi. See math-pairs-types.ts and the notes at the top of
 * math-bab1-pairs.ts.
 *
 * Answer formats as in the Bab 3 quizzes: a ratio is never typed as "a:b"
 * (ask with multiple choice, or for one missing number), decimals with a dot,
 * rupiah without thousand separators.
 */
import { BAB3 } from "./math-bab3";
import type { Question } from "./math-types";
import { byTier, type BabPairs } from "./math-pairs-types";

const DEC = "Untuk desimal gunakan titik, misalnya 0.25.";
const RP = "Tulis angkanya tanpa titik ribuan, misalnya 42000.";

const oldQuestions = (lessonTitle: string): Question[] => {
  const s = BAB3.sesi.find((x) => x.title === lessonTitle);
  if (!s) throw new Error(`no Bab 3 Sesi titled "${lessonTitle}"`);
  return s.quiz.questions;
};

const S12 = "Sesi 12 — Mengenal Rasio";
const S13 = "Sesi 13 — Rasio Ekuivalen & Proporsi";
const S14 = "Sesi 14 — Skala & Faktor Skala";
const S15 = "Sesi 15 — Laju Perubahan Satuan";
const S16 = "Sesi 16 — Pengayaan: Berbalik Nilai, Grafik, Kurs & Python";

export const BAB3_PAIRS: BabPairs = {
  chapterMatch: /^bab\s*3\b/i,
  sesi: [
    // ───────────────────────────── Sesi 12 ─────────────────────────────
    {
      lessonTitle: S12,
      replaces: "Sesi 12 — Latihan Mandiri",
      warmup: {
        title: "Sesi 12 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Di keranjang ada 4 apel dan 7 jeruk. Rasio apel : jeruk adalah…",
            options: ["4 : 7", "7 : 4", "4 : 11", "7 : 11"], answer: "A",
            hints: ["Urutan rasio mengikuti urutan kata: apel dulu, baru jeruk.", "Rasio membandingkan bagian dengan bagian, bukan dengan jumlah semuanya."],
            explanation: "Apel : jeruk = 4 : 7. 4 : 11 membandingkan apel dengan semua buah.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Rasio pensil : pulpen di kotak 3 : 5. Bagian benda di kotak yang berupa pensil adalah…",
            options: ["3/8", "3/5", "5/8", "5/3"], answer: "A",
            hints: ["Rasio 3 : 5 berarti ada 3 + 5 bagian seluruhnya.", "Pensil = 3 bagian dari 8 bagian."],
            explanation: "Seluruhnya 3 + 5 = 8 bagian, pensil 3 bagian, jadi 3/8. 3/5 adalah pensil dibanding pulpen, bukan dibanding seluruhnya.",
          },
          {
            type: "STEPS", points: 1, prompt: "Sederhanakan rasio 24 : 36.",
            steps: [
              { prompt: "FPB dari 24 dan 36", answer: "12" },
              { prompt: "Bagian pertama dibagi FPB", answer: "2" },
              { prompt: "Bagian kedua dibagi FPB", answer: "3" },
            ],
            hints: ["Cari bilangan terbesar yang membagi habis 24 dan 36.", "24 = 2 × 12 dan 36 = 3 × 12."],
            explanation: "FPB(24, 36) = 12, jadi 24 : 36 = 2 : 3.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sebuah kue dibagi untuk Andi dan Budi dengan rasio 2 : 3. Kue itu dipotong menjadi berapa bagian yang sama besar?", answer: 5,
            hints: ["Andi mendapat 2 bagian, Budi 3 bagian.", "Jumlahkan bagian-bagiannya."],
            explanation: "2 + 3 = 5 bagian sama besar.",
          },
          {
            type: "STEPS", points: 1, prompt: "Bagikan 45 kelereng untuk Cici dan Dodi dengan rasio 4 : 5.",
            steps: [
              { prompt: "Banyak bagian seluruhnya", answer: "9" },
              { prompt: "Banyak kelereng dalam satu bagian", answer: "5" },
              { prompt: "Kelereng Cici", answer: "20" },
              { prompt: "Kelereng Dodi", answer: "25" },
            ],
            hints: ["Seluruhnya ada 4 + 5 bagian.", "Satu bagian = 45 : 9.", "Cici 4 bagian, Dodi 5 bagian."],
            explanation: "9 bagian, satu bagian 5 kelereng. Cici 4 × 5 = 20, Dodi 5 × 5 = 25. Cek: 20 + 25 = 45.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk paling sederhana dari rasio 50 cm : 1 m adalah…",
            options: ["1 : 2", "50 : 1", "1 : 50", "2 : 1"], answer: "A",
            hints: ["Samakan satuannya dulu: 1 m = 100 cm.", "50 : 100, lalu sederhanakan."],
            explanation: "50 cm : 100 cm = 1 : 2.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Tinggi Ani 150 cm dan tinggi adiknya 100 cm. Pernyataan yang memakai RASIO dengan benar adalah…",
            options: ["Tinggi Ani 1,5 kali tinggi adiknya", "Ani 50 kali lebih tinggi dari adiknya", "Ani 1,5 cm lebih tinggi dari adiknya", "Tinggi adiknya 1,5 kali tinggi Ani"], answer: "A",
            hints: ["Rasio menjawab \"berapa kali\", selisih menjawab \"berapa lebih banyak\".", "150 : 100 = 1,5."],
            explanation: "150 : 100 = 1,5, jadi Ani 1,5 kali tinggi adiknya. Selisihnya 50 cm, bukan \"50 kali\".",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Raka menyederhanakan 0,6 : 1,5. Di baris mana ia pertama kali salah?",
            lines: ["0,6 : 1,5", "= 6 : 15", "= 2 : 3"],
            wrongIndex: 2, correction: "",
            hints: ["Baris kedua: kedua bagian dikali 10. Boleh?", "Baris ketiga: kedua bagian dibagi 3. Berapa 15 : 3?"],
            explanation: "6 : 3 = 2 tetapi 15 : 3 = 5, jadi hasilnya 2 : 5, bukan 2 : 3.",
          },
        ],
      },
      check: {
        title: "Sesi 12 — Uji pemahaman",
        questions: byTier(oldQuestions(S12), [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Di kebun ada 12 pohon mangga dan 8 pohon jambu. Rasio jambu : mangga dalam bentuk paling sederhana adalah…",
            options: ["2 : 3", "3 : 2", "8 : 12", "2 : 5"], answer: "A",
            explanation: "Jambu : mangga = 8 : 12 = 2 : 3 (dibagi FPB 4). Perhatikan urutannya: jambu dulu.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Rasio anggota laki-laki : perempuan di sebuah klub 3 : 4. Anggotanya 28 orang. Berapa anggota perempuan?", answer: 16, explanation: "7 bagian = 28, satu bagian 4. Perempuan 4 × 4 = 16." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk paling sederhana dari rasio 2,5 : 1 adalah…",
            options: ["5 : 2", "25 : 1", "2 : 5", "5 : 1"], answer: "A",
            explanation: "Kalikan kedua bagian dengan 2: 2,5 : 1 = 5 : 2.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Minuman dibuat dari air dan sirup dengan rasio 5 : 1. Bagian minuman yang berupa sirup adalah…",
            options: ["1/6", "1/5", "5/6", "1/4"], answer: "A",
            explanation: "Seluruhnya 5 + 1 = 6 bagian, sirup 1 bagian: 1/6.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Rasio uang Tia : Uli = 5 : 3. Uang Tia Rp20.000 lebih banyak daripada uang Uli. Berapa rupiah uang Uli? ${RP}`, answer: 30000, explanation: "Selisihnya 5 − 3 = 2 bagian = Rp20.000, jadi satu bagian Rp10.000. Uli 3 × Rp10.000 = Rp30.000." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk paling sederhana dari rasio 30 menit : 2 jam adalah…",
            options: ["1 : 4", "15 : 1", "1 : 2", "4 : 1"], answer: "A",
            explanation: "2 jam = 120 menit. 30 : 120 = 1 : 4.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Rasio panjang : lebar sebuah persegi panjang 5 : 2, dan kelilingnya 56 cm. Berapa cm panjangnya?", answer: 20, explanation: "Keliling = 2 × (5 + 2) bagian = 14 bagian = 56 cm, jadi satu bagian 4 cm. Panjang 5 × 4 = 20 cm." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Uang Rp150.000 dibagi untuk A, B, dan C dengan rasio 2 : 3 : 5. Berapa ribu rupiah selisih bagian C dan bagian A? Tulis angkanya saja, misalnya 12.", answer: 45, explanation: "10 bagian = 150 ribu, satu bagian 15 ribu. C − A = 3 bagian = 45 ribu rupiah." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Rasio umur ayah : anak sekarang 7 : 2, dan jumlah umur mereka 45 tahun. Berapa tahun lagi rasio umur mereka menjadi 2 : 1?", answer: 15, explanation: "9 bagian = 45, satu bagian 5: ayah 35, anak 10. (35 + t) = 2 × (10 + t) memberi t = 15. Cek: 50 : 25 = 2 : 1." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Jika p : q = 5 : 3, maka (p + q) : (p − q) = …",
            options: ["4 : 1", "8 : 3", "5 : 3", "2 : 1"], answer: "A",
            explanation: "Ambil p = 5k dan q = 3k. (p + q) : (p − q) = 8k : 2k = 4 : 1.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Rasio kelereng merah : biru dalam kantong 3 : 5. Setelah 10 kelereng merah ditambahkan, banyak kelereng merah dan biru menjadi sama. Berapa kelereng biru?", answer: 25, explanation: "Merah 3k, biru 5k. 3k + 10 = 5k, jadi k = 5 dan biru 25. Cek: merah 15 + 10 = 25." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 13 ─────────────────────────────
    {
      lessonTitle: S13,
      replaces: "Sesi 13 — Latihan Mandiri",
      warmup: {
        title: "Sesi 13 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Rasio yang ekuivalen dengan 2 : 5 adalah…",
            options: ["6 : 15", "4 : 7", "5 : 2", "3 : 6"], answer: "A",
            hints: ["Rasio ekuivalen didapat dengan mengalikan KEDUA bagian dengan bilangan yang sama.", "Coba kalikan 2 dan 5 dengan 3."],
            explanation: "2 × 3 = 6 dan 5 × 3 = 15, jadi 6 : 15. 4 : 7 didapat dengan menambah 2, dan menambah tidak menjaga rasio.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Isi kotaknya:  3 : 4 = 15 : □", answer: 20,
            hints: ["Dari 3 ke 15 dikali berapa?", "3 × 5 = 15, jadi 4 juga dikali 5."],
            explanation: "Faktornya 5: 4 × 5 = 20.",
          },
          {
            type: "STEPS", points: 1, prompt: `Harga 4 roti Rp10.000. Berapa harga 6 roti? Cari dulu harga satu roti. ${RP}`,
            steps: [
              { prompt: "Harga 1 roti (rupiah)", answer: "2500" },
              { prompt: "Harga 6 roti (rupiah)", answer: "15000" },
            ],
            hints: ["Harga 1 roti = 10.000 : 4.", "Kalikan harga satu roti dengan 6."],
            explanation: "Satu roti Rp2.500, enam roti 6 × Rp2.500 = Rp15.000.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Apakah 4 : 6 dan 10 : 15 ekuivalen?",
            options: ["Ya, karena 4 × 15 = 6 × 10", "Tidak, karena 4 + 15 ≠ 6 + 10", "Ya, karena 10 − 4 = 15 − 6", "Tidak, karena 15 lebih besar dari 6"], answer: "A",
            hints: ["Pakai perkalian silang: a : b = c : d jika a × d = b × c.", "Hitung 4 × 15 dan 6 × 10."],
            explanation: "4 × 15 = 60 dan 6 × 10 = 60, sama, jadi ekuivalen. Keduanya juga sederhana menjadi 2 : 3.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Teh A dibuat dengan 2 sendok gula untuk 3 gelas air. Teh B dengan 3 sendok gula untuk 5 gelas air. Mana yang lebih manis?",
            options: ["Teh A", "Teh B", "Sama manisnya"], answer: "A",
            hints: ["Hitung gula per satu gelas air untuk masing-masing teh.", "Teh A: 2/3 sendok per gelas. Teh B: 3/5 sendok per gelas. Mana yang lebih besar?"],
            explanation: "2/3 ≈ 0,67 dan 3/5 = 0,6. Teh A punya lebih banyak gula per gelas, jadi lebih manis.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Tabel rasio susu : kopi = 3 : 1.\nSusu: 3, 6, □\nKopi: 1, 2, 5\nBerapa isi kotaknya?", answer: 15,
            hints: ["Pada setiap kolom, susu selalu 3 kali kopi.", "Kopinya 5, jadi susunya 3 × 5."],
            explanation: "Susu = 3 × kopi = 3 × 5 = 15.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Pasangan besaran mana yang PROPORSIONAL?",
            options: ["Banyak tiket konser dan harga total tiketnya", "Umur dan tinggi badan seorang anak", "Tarif ojek Rp5.000 ditambah Rp2.000 per km, dan jaraknya", "Nilai ulangan dan lama belajar"], answer: "A",
            hints: ["Proporsional berarti rasionya selalu tetap, dan 0 berpasangan dengan 0.", "Tarif ojek untuk 0 km sudah Rp5.000. Apakah itu proporsional?"],
            explanation: "Harga total = harga satu tiket × banyak tiket, rasionya tetap. Tarif ojek punya biaya awal, jadi tidak proporsional.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Harga 3 pensil Rp6.000. Sinta mencari harga 7 pensil. Di baris mana ia pertama kali salah?",
            lines: ["3 pensil → Rp6.000", "1 pensil → Rp6.000 × 3 = Rp18.000", "7 pensil → Rp18.000 × 7 = Rp126.000"],
            wrongIndex: 1, correction: "",
            hints: ["Apakah harga 1 pensil lebih mahal dari harga 3 pensil?", "Dari 3 pensil ke 1 pensil, harganya harus dibagi 3."],
            explanation: "1 pensil = Rp6.000 : 3 = Rp2.000, jadi 7 pensil Rp14.000.",
          },
        ],
      },
      check: {
        title: "Sesi 13 — Uji pemahaman",
        questions: byTier(oldQuestions(S13), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Isi kotaknya:  □ : 9 = 20 : 36", answer: 5, explanation: "36 : 9 = 4, jadi □ = 20 : 4 = 5." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Rasio manakah yang TIDAK ekuivalen dengan 3 : 5?",
            options: ["9 : 20", "6 : 10", "12 : 20", "15 : 25"], answer: "A",
            explanation: "9 : 20 → 9 = 3 × 3 tetapi 20 = 5 × 4. Faktornya berbeda, jadi tidak ekuivalen.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Sebuah mobil menghabiskan 6 liter bensin untuk 90 km. Berapa liter untuk 150 km?", answer: 10, explanation: "1 liter untuk 15 km, jadi 150 km butuh 150 : 15 = 10 liter." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] 2 kg beras cukup untuk 16 porsi nasi. Berapa porsi dari 5 kg beras?", answer: 40, explanation: "1 kg = 8 porsi, jadi 5 kg = 40 porsi." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Kelas A: 18 dari 24 siswa lulus. Kelas B: 21 dari 28 siswa lulus. Kelas C: 20 dari 25 siswa lulus. Kelas mana yang bagian siswa lulusnya paling besar?",
            options: ["Kelas A", "Kelas B", "Kelas C"], answer: "C",
            explanation: "18/24 = 0,75, 21/28 = 0,75, 20/25 = 0,8. Kelas C paling besar.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Isi kotaknya:  1,5 : 4 = □ : 10. ${DEC}`, answer: 3.75, explanation: "Faktornya 10 : 4 = 2,5, jadi □ = 1,5 × 2,5 = 3,75." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Pada saat yang sama, tongkat setinggi 1,5 m punya bayangan 2 m dan sebuah gedung punya bayangan 24 m. Berapa meter tinggi gedung itu?", answer: 18, explanation: "Tinggi : bayangan = 1,5 : 2. Bayangan dikali 12 (2 → 24), jadi tinggi 1,5 × 12 = 18 m." },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Rasio tabungan Rani : Sari = 4 : 7. Tabungan Rani Rp36.000. Berapa rupiah tabungan Sari? ${RP}`, answer: 63000, explanation: "Satu bagian Rp36.000 : 4 = Rp9.000. Sari 7 × Rp9.000 = Rp63.000." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Dua bilangan berbanding 3 : 7. Jika masing-masing ditambah 4, perbandingannya menjadi 1 : 2. Berapa jumlah kedua bilangan mula-mula?", answer: 40, explanation: "Bilangannya 3k dan 7k. 2 × (3k + 4) = 7k + 4 memberi k = 4: 12 dan 28, jumlahnya 40. Cek: 16 : 32 = 1 : 2." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Resep untuk 20 kue memakai 250 g mentega dan 400 g tepung. Tini punya 600 g mentega dan 1 kg tepung. Berapa kue paling banyak yang bisa ia buat dengan resep itu?", answer: 48, explanation: "Mentega cukup untuk 600/250 × 20 = 48 kue, tepung untuk 1000/400 × 20 = 50 kue. Mentega habis lebih dulu: 48 kue." },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Tarif parkir: Rp3.000 untuk jam pertama, lalu Rp2.000 untuk setiap jam berikutnya. Doni menghitung tarif 5 jam secara proporsional: 5 × Rp3.000. Berapa rupiah selisih hitungan Doni dengan tarif yang sebenarnya? ${RP}`, answer: 4000, explanation: "Sebenarnya Rp3.000 + 4 × Rp2.000 = Rp11.000. Hitungan Doni Rp15.000. Selisihnya Rp4.000; tarif ini tidak proporsional." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 14 ─────────────────────────────
    {
      lessonTitle: S14,
      replaces: "Sesi 14 — Latihan Mandiri",
      warmup: {
        title: "Sesi 14 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: "Peta berskala 1 : 100.000. Jarak 1 cm pada peta mewakili berapa km sebenarnya?", answer: 1,
            hints: ["1 cm di peta = 100.000 cm sebenarnya.", "1 km = 100.000 cm."],
            explanation: "100.000 cm = 1 km.",
          },
          {
            type: "STEPS", points: 1, prompt: "Peta berskala 1 : 300.000. Jarak dua desa di peta 5 cm. Berapa km jarak sebenarnya?",
            steps: [
              { prompt: "1 cm pada peta mewakili … km", answer: "3" },
              { prompt: "Jarak sebenarnya … km", answer: "15" },
            ],
            hints: ["300.000 cm = 3 km.", "5 cm di peta berarti 5 kali jarak yang diwakili 1 cm."],
            explanation: "1 cm = 3 km, jadi 5 cm = 15 km.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Gambar persegi panjang 4 cm × 6 cm diperbesar dengan faktor skala 3. Sisi 6 cm menjadi berapa cm?", answer: 18,
            hints: ["Faktor skala 3 berarti setiap panjang dikali 3.", "6 × 3."],
            explanation: "6 × 3 = 18 cm.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Garis 12 cm pada gambar asli menjadi 4 cm pada gambar baru. Faktor skalanya adalah…",
            options: ["1/3", "3", "8", "1/8"], answer: "A",
            hints: ["Faktor skala = panjang baru : panjang asli.", "4 : 12. Gambarnya mengecil, jadi faktornya kurang dari 1."],
            explanation: "4 : 12 = 1/3. Faktor kurang dari 1 berarti pengecilan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Jarak sebenarnya 8 km digambar 2 cm pada peta. Skala peta itu adalah…",
            options: ["1 : 400.000", "1 : 4", "1 : 40.000", "1 : 4.000.000"], answer: "A",
            hints: ["Samakan satuannya: 8 km = 800.000 cm.", "Skala = 2 cm : 800.000 cm, lalu bagi kedua bagian dengan 2."],
            explanation: "2 : 800.000 = 1 : 400.000.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Denah berskala 1 : 50. Panjang meja pada denah 2,4 cm. Berapa meter panjang meja sebenarnya? ${DEC}`, answer: 1.2,
            hints: ["Panjang sebenarnya = 2,4 × 50 cm.", "120 cm = … m."],
            explanation: "2,4 × 50 = 120 cm = 1,2 m.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Skala mana yang paling cocok untuk menggambar denah sebuah rumah (sekitar 10 m × 12 m) di kertas A4?",
            options: ["1 : 100", "1 : 1.000.000", "1 : 2", "1 : 50.000"], answer: "A",
            hints: ["Kertas A4 berukuran sekitar 21 cm × 30 cm.", "Dengan 1 : 100, rumah 10 m menjadi 10 cm. Bagaimana dengan skala lain?"],
            explanation: "1 : 100 membuat rumah 10 cm × 12 cm, pas di A4. 1 : 2 terlalu besar, 1 : 50.000 dan 1 : 1.000.000 terlalu kecil.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Foto 6 cm × 9 cm diperbesar proporsional sehingga sisi 6 cm menjadi 10 cm. Lutfi mencari sisi yang lain. Di baris mana ia pertama kali salah?",
            lines: ["Sisi 6 cm menjadi 10 cm", "Jadi sisi itu bertambah 4 cm", "Sisi 9 cm menjadi 9 + 4 = 13 cm"],
            wrongIndex: 2, correction: "",
            hints: ["Perbesaran proporsional memakai perkalian, bukan penambahan.", "Faktor skalanya 10 : 6. Sisi 9 cm harus dikali faktor itu."],
            explanation: "Baris kedua memang benar, tetapi sisi lain tidak ikut ditambah 4. Faktornya 10/6, jadi 9 × 10/6 = 15 cm.",
          },
        ],
      },
      check: {
        title: "Sesi 14 — Uji pemahaman",
        questions: byTier(oldQuestions(S14), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Peta berskala 1 : 2.500.000. Jarak dua kota pada peta 4 cm. Berapa km jarak sebenarnya?", answer: 100, explanation: "1 cm = 25 km, jadi 4 cm = 100 km." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Model mobil berskala 1 : 20 panjangnya 21 cm. Berapa meter panjang mobil sebenarnya? ${DEC}`, answer: 4.2, explanation: "21 × 20 = 420 cm = 4,2 m." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Sebuah gambar diperkecil dengan faktor skala ½. Sisi 14 cm menjadi…",
            options: ["7 cm", "28 cm", "13,5 cm", "14,5 cm"], answer: "A",
            explanation: "14 × ½ = 7 cm.",
          },
          {
            type: "MULTI_SELECT", points: 1, prompt: "[Dasar] Pilih SEMUA ukuran cetakan yang proporsional dengan foto 4 cm × 6 cm.",
            options: ["8 cm × 12 cm", "6 cm × 8 cm", "10 cm × 15 cm", "5 cm × 7 cm"], answer: ["A", "C"],
            explanation: "4 : 6 = 2 : 3. 8 : 12 = 2 : 3 dan 10 : 15 = 2 : 3. 6 : 8 = 3 : 4 dan 5 : 7 tidak sama.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Jarak dua kota 36 km. Berapa cm jarak itu pada peta berskala 1 : 600.000?", answer: 6, explanation: "1 cm = 6 km, jadi 36 km = 6 cm." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Maket gedung berskala 1 : 400 tingginya 15 cm. Berapa meter tinggi gedung sebenarnya?", answer: 60, explanation: "15 × 400 = 6.000 cm = 60 m." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Jarak sebenarnya dua kota 75 km, dan pada peta 5 cm. Skala peta itu adalah…",
            options: ["1 : 1.500.000", "1 : 15.000", "1 : 375.000", "1 : 150.000"], answer: "A",
            explanation: "75 km = 7.500.000 cm. 5 : 7.500.000 = 1 : 1.500.000.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Sebuah persegi bersisi 3 cm diperbesar dengan faktor skala 4. Luas persegi baru berapa kali luas persegi semula?", answer: 16, explanation: "Sisi baru 12 cm. Luas 144 : 9 = 16 kali, yaitu 4². Luas berubah dengan faktor k²." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Jarak dua kota pada peta berskala 1 : 300.000 adalah 8 cm. Berapa cm jarak itu pada peta berskala 1 : 800.000?", answer: 3, explanation: "Jarak sebenarnya 8 × 3 km = 24 km. Pada peta 1 : 800.000, 1 cm = 8 km, jadi 24 : 8 = 3 cm." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Pada denah berskala 1 : 250, lantai aula berukuran 6 cm × 4 cm. Lantai itu dipasang ubin 50 cm × 50 cm. Berapa banyak ubin yang dibutuhkan?", answer: 600, explanation: "Ukuran sebenarnya 15 m × 10 m. Ubin per baris 15 : 0,5 = 30, banyak baris 10 : 0,5 = 20, jadi 30 × 20 = 600 ubin." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Dua kota berjarak 45 km, dan pada sebuah peta jaraknya 9 cm. Peta itu dicetak ulang lebih kecil sehingga jarak kedua kota menjadi 6 cm. Skala peta baru adalah 1 : □. Berapa isi kotaknya? Tulis angkanya tanpa titik ribuan.", answer: 750000, explanation: "45 km = 4.500.000 cm. 6 : 4.500.000 = 1 : 750.000." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 15 ─────────────────────────────
    {
      lessonTitle: S15,
      replaces: "Sesi 15 — Latihan Mandiri",
      warmup: {
        title: "Sesi 15 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: "Sebuah kereta menempuh 240 km dalam 4 jam. Berapa km/jam kecepatan rata-ratanya?", answer: 60,
            hints: ["Kecepatan = jarak : waktu.", "240 : 4."],
            explanation: "240 : 4 = 60 km/jam.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Mana yang merupakan LAJU (membandingkan dua besaran dengan satuan berbeda)?",
            options: ["60 km per jam", "3 apel : 5 jeruk", "2 m : 5 m", "15 laki-laki : 20 perempuan"], answer: "A",
            hints: ["Lihat satuan kedua besaran yang dibandingkan.", "km dan jam adalah satuan yang berbeda."],
            explanation: "km per jam membandingkan jarak dengan waktu, jadi laju. Yang lain membandingkan besaran sejenis.",
          },
          {
            type: "STEPS", points: 1, prompt: `Beras 5 kg seharga Rp65.000. Berapa harga 3 kg beras? ${RP}`,
            steps: [
              { prompt: "Harga 1 kg (rupiah)", answer: "13000" },
              { prompt: "Harga 3 kg (rupiah)", answer: "39000" },
            ],
            hints: ["Laju satuan: harga per 1 kg = 65.000 : 5.", "Kalikan harga per kg dengan 3."],
            explanation: "Rp13.000 per kg, jadi 3 kg = Rp39.000.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Ubah 72 km/jam menjadi m/detik.", answer: 20,
            hints: ["1 km = 1.000 m dan 1 jam = 3.600 detik.", "Jadi km/jam ke m/detik cukup dibagi 3,6."],
            explanation: "72 : 3,6 = 20 m/detik.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Sabun dijual dalam dua paket: 3 batang Rp12.000 atau 5 batang Rp19.000. Mana yang lebih hemat per batang?",
            options: ["Paket 5 batang Rp19.000", "Paket 3 batang Rp12.000", "Sama saja"], answer: "A",
            hints: ["Hitung harga per batang untuk setiap paket.", "12.000 : 3 dan 19.000 : 5."],
            explanation: "Rp4.000 per batang dibanding Rp3.800 per batang. Paket 5 batang lebih hemat.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sebuah keran mengalirkan 8 liter air per menit. Berapa liter air yang keluar dalam 10 menit?", answer: 80,
            hints: ["Debit 8 liter per menit berarti setiap menit 8 liter.", "8 × 10."],
            explanation: "8 × 10 = 80 liter.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sebuah bus melaju 45 km/jam selama 2 jam 20 menit. Berapa km jarak yang ditempuhnya?", answer: 105,
            hints: ["Jarak = kecepatan × waktu.", "2 jam 20 menit = 2⅓ jam. 45 × 2 = 90, dan 45 × ⅓ = 15."],
            explanation: "45 × 2⅓ = 90 + 15 = 105 km.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Jarak rumah ke pantai 60 km. Pergi dengan 60 km/jam, pulang dengan 30 km/jam. Bima menghitung kecepatan rata-ratanya. Di baris mana ia pertama kali salah?",
            lines: ["Waktu pergi = 60 : 60 = 1 jam", "Waktu pulang = 60 : 30 = 2 jam", "Kecepatan rata-rata = (60 + 30) : 2 = 45 km/jam"],
            wrongIndex: 2, correction: "",
            hints: ["Kecepatan rata-rata = jarak total : waktu total.", "Jarak total 120 km, waktu total 3 jam."],
            explanation: "Yang benar 120 : 3 = 40 km/jam, bukan rata-rata kedua kecepatan.",
          },
        ],
      },
      check: {
        title: "Sesi 15 — Uji pemahaman",
        questions: byTier(oldQuestions(S15), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Seorang pelari menempuh 1.500 m dalam 5 menit. Berapa meter per menit kecepatannya?", answer: 300, explanation: "1.500 : 5 = 300 m/menit." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Ubah 20 m/detik menjadi km/jam.", answer: 72, explanation: "m/detik ke km/jam dikali 3,6: 20 × 3,6 = 72 km/jam." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Sebuah mesin mencetak 1.800 lembar dalam 1 jam. Berapa lembar per menit?", answer: 30, explanation: "1 jam = 60 menit. 1.800 : 60 = 30 lembar per menit." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Desa Sukamaju berpenduduk 2.400 orang dengan luas 6 km². Berapa orang per km² kepadatannya?", answer: 400, explanation: "2.400 : 6 = 400 orang/km²." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Minyak goreng dijual dalam tiga ukuran. Mana yang paling hemat per liter?",
            options: ["1 liter Rp18.000", "2 liter Rp34.000", "5 liter Rp87.500"], answer: "B",
            explanation: "Per liter: Rp18.000, Rp17.000, dan Rp17.500. Kemasan 2 liter paling hemat, walaupun bukan yang terbesar.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Sebuah mobil melaju 80 km/jam. Berapa menit yang dibutuhkan untuk menempuh 100 km?", answer: 75, explanation: "Waktu = 100 : 80 = 1,25 jam = 75 menit." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Sebuah mobil dapat menempuh 12 km dengan 1 liter bensin. Berapa liter bensin untuk menempuh 180 km?", answer: 15, explanation: "180 : 12 = 15 liter." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Jantung Raka berdetak 18 kali dalam 15 detik. Berapa kali per menit?", answer: 72, explanation: "1 menit = 4 × 15 detik, jadi 18 × 4 = 72 kali per menit." },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Bak 450 liter diisi keran yang mengalirkan 15 liter per menit, tetapi baknya bocor 3 liter per menit. Berapa menit sampai bak penuh? ${DEC}`, answer: 37.5, explanation: "Bertambah 15 − 3 = 12 liter per menit. 450 : 12 = 37,5 menit." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Dua mobil berangkat bersamaan dari dua kota yang berjarak 210 km dan saling mendekat, dengan kecepatan 40 km/jam dan 30 km/jam. Setelah berapa jam mereka bertemu?", answer: 3, explanation: "Jarak berkurang 40 + 30 = 70 km setiap jam. 210 : 70 = 3 jam." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Kereta sepanjang 200 m melaju 72 km/jam melewati terowongan sepanjang 400 m. Berapa detik sejak ujung depan kereta masuk sampai ujung belakangnya keluar terowongan?", answer: 30, explanation: "72 km/jam = 20 m/detik. Kereta harus menempuh 400 + 200 = 600 m, jadi 600 : 20 = 30 detik." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 16 ─────────────────────────────
    {
      lessonTitle: S16,
      replaces: "Sesi 16 — Latihan Mandiri",
      warmup: {
        title: "Sesi 16 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Banyak pekerja dan waktu menyelesaikan pekerjaan berbalik nilai. Jika pekerjanya menjadi dua kali lipat, waktunya menjadi…",
            options: ["setengahnya", "dua kali lipat", "tetap", "bertambah 2 hari"], answer: "A",
            hints: ["Pada perbandingan berbalik nilai, hasil kali kedua besaran tetap.", "Jika satu dikali 2, yang lain harus dibagi 2 supaya hasil kalinya tetap."],
            explanation: "Hasil kali tetap, jadi pekerja × 2 membuat waktu : 2, yaitu setengahnya.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Dengan kecepatan 40 km/jam, sebuah perjalanan butuh 3 jam. Berapa jam jika kecepatannya 60 km/jam?", answer: 2,
            hints: ["Jaraknya tetap: 40 × 3 km.", "Waktu baru = jarak : 60."],
            explanation: "Jarak 120 km, jadi 120 : 60 = 2 jam.",
          },
          {
            type: "STEPS", points: 1, prompt: "6 keran yang sama mengisi kolam dalam 10 jam. Berapa jam jika hanya 4 keran yang dibuka?",
            steps: [
              { prompt: "Hasil kali yang tetap: 6 × 10", answer: "60" },
              { prompt: "Waktu dengan 4 keran (jam)", answer: "15" },
            ],
            hints: ["Banyak keran dan waktu berbalik nilai, jadi keran × waktu tetap.", "4 × waktu = 60."],
            explanation: "6 × 10 = 60, dan 60 : 4 = 15 jam. Keran lebih sedikit, waktunya lebih lama.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Tabel x dan y:\nx: 1, 2, 3, 4\ny: 12, 6, 4, 3\nJenis perbandingannya adalah…",
            options: ["Berbalik nilai", "Senilai", "Bukan keduanya"], answer: "A",
            hints: ["Senilai: y : x tetap. Berbalik nilai: x × y tetap.", "Hitung 1 × 12, 2 × 6, 3 × 4, 4 × 3."],
            explanation: "x × y selalu 12, jadi berbalik nilai.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Misalkan kurs 1 USD = Rp16.000. Berapa rupiah untuk 50 USD? ${RP}`, answer: 800000,
            hints: ["Kurs adalah laju: rupiah per 1 USD.", "50 × 16.000."],
            explanation: "50 × Rp16.000 = Rp800.000.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Misalkan kurs 1 SGD = Rp12.000. Uang Rp480.000 bisa ditukar menjadi berapa SGD?", answer: 40,
            hints: ["Dari rupiah ke SGD dibagi kurs.", "480.000 : 12.000."],
            explanation: "480.000 : 12.000 = 40 SGD.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Grafik perbandingan senilai berbentuk…",
            options: ["garis lurus yang melalui titik (0, 0)", "kurva turun yang tidak menyentuh sumbu", "garis lurus yang tidak melalui (0, 0)", "garis mendatar"], answer: "A",
            hints: ["Pada perbandingan senilai, y = k × x untuk suatu k tetap.", "Jika x = 0, berapa y?"],
            explanation: "y = kx adalah garis lurus melalui (0, 0). Kurva turun adalah grafik berbalik nilai.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Apa keluaran baris terakhir dari kode Python berikut?\n\n```python\nharga = 2500\nfor n in [2, 4]:\n    print(n * harga)\n```",
            options: ["10000", "5000", "2500", "4"], answer: "A",
            hints: ["Perulangan berjalan dua kali: n = 2, lalu n = 4.", "Baris terakhir dicetak saat n = 4."],
            explanation: "Saat n = 4, dicetak 4 × 2500 = 10000.",
          },
        ],
      },
      check: {
        title: "Sesi 16 — Uji pemahaman",
        questions: byTier(oldQuestions(S16), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Persediaan beras untuk 12 orang cukup untuk 10 hari. Untuk 15 orang, persediaan itu cukup untuk berapa hari?", answer: 8, explanation: "12 × 10 = 120 porsi-hari. 120 : 15 = 8 hari." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Banyak kue yang dibeli dan total harganya (harga per kue tetap) adalah perbandingan…",
            options: ["Senilai", "Berbalik nilai", "Bukan keduanya"], answer: "A",
            explanation: "Total harga = harga satu kue × banyak kue. Hasil baginya tetap, jadi senilai.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Misalkan kurs 1 EUR = Rp17.500. Uang Rp350.000 bisa ditukar menjadi berapa EUR?", answer: 20, explanation: "350.000 : 17.500 = 20 EUR." },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Ani dan Budi membuka usaha dengan modal Rp3.000.000 dan Rp4.500.000. Keuntungan Rp1.500.000 dibagi sesuai rasio modal. Berapa rupiah bagian Ani? ${RP}`, answer: 600000, explanation: "Rasio modal 3.000.000 : 4.500.000 = 2 : 3. Ani mendapat 2/5 × Rp1.500.000 = Rp600.000." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Pasangan (x, y) mana yang menunjukkan perbandingan BERBALIK NILAI?",
            options: ["(2, 30), (3, 20), (5, 12)", "(2, 6), (3, 9), (5, 15)", "(2, 10), (3, 11), (5, 13)", "(2, 4), (3, 9), (5, 25)"], answer: "A",
            explanation: "2 × 30 = 3 × 20 = 5 × 12 = 60, hasil kalinya tetap. Pilihan (2, 6), (3, 9), (5, 15) senilai.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Apa keluaran baris kedua dari kode Python berikut?\n\n```python\nfor v in [20, 40, 60]:\n    print(v, 120 / v)\n```",
            options: ["40 3.0", "40 3", "40 80", "20 6.0"], answer: "A",
            explanation: "Baris kedua saat v = 40: 120 / 40 = 3.0. Operator / di Python selalu menghasilkan desimal, jadi tercetak 40 3.0.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Dengan kecepatan 60 km/jam, sebuah perjalanan butuh 4 jam. Berapa km/jam kecepatan yang dibutuhkan supaya sampai dalam 3 jam?", answer: 80, explanation: "Jarak 60 × 4 = 240 km. 240 : 3 = 80 km/jam." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Persediaan makanan untuk 40 orang cukup untuk 30 hari. Setelah 10 hari, datang 10 orang lagi. Sisa persediaan itu cukup untuk berapa hari lagi?", answer: 16, explanation: "Sisa untuk 40 orang selama 20 hari: 40 × 20 = 800 porsi-hari. Untuk 50 orang: 800 : 50 = 16 hari." },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Sebuah money changer memakai kurs jual Rp12.000/SGD dan kurs beli Rp11.800/SGD. Lia menukar Rp3.240.000 menjadi SGD, berbelanja 200 SGD, lalu menjual sisanya kembali. Berapa rupiah yang ia terima? ${RP}`, answer: 826000, explanation: "Ia mendapat 3.240.000 : 12.000 = 270 SGD. Sisa 70 SGD dijual dengan kurs beli: 70 × Rp11.800 = Rp826.000." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] x dan y berbalik nilai. Jika x dinaikkan 25%, y turun berapa persen? Tulis angkanya saja.", answer: 20, explanation: "x menjadi 1,25x. Supaya hasil kali tetap, y menjadi y : 1,25 = 0,8y. Jadi y turun 20%." },
        ]),
      },
    },
  ],
};
