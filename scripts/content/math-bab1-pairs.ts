/**
 * Intermediate Math — Bab 1: Bilangan Bulat, after-lesson pairs
 * (Pemanasan + Uji pemahaman) per Sesi. See math-pairs-types.ts.
 *
 * New items never repeat the practice questions printed in the Sesi PDFs, and
 * avoid the Buku Siswa's own contexts. Prompts, step prompts and mistake lines
 * use Unicode maths (−, ×, ≤), not LaTeX. Students type a minus as "-".
 */
import { SESI } from "./math-bab1";
import type { Question } from "./math-types";
import { byTier, type BabPairs } from "./math-pairs-types";

const NEG = "Tulis bilangan negatif dengan tanda minus, misalnya -7.";

/** The old Latihan Mandiri questions of a Sesi, kept inside its new Uji pemahaman. */
const oldQuestions = (lessonTitle: string): Question[] => {
  const s = SESI.find((x) => x.title === lessonTitle);
  if (!s) throw new Error(`no Bab 1 Sesi titled "${lessonTitle}"`);
  return s.quiz.questions as Question[];
};

const S1 = "Sesi 1 — Memahami Bilangan Bulat";
const S2 = "Sesi 2 — Penjumlahan & Pengurangan Bilangan Bulat";
const S3 = "Sesi 3 — Perkalian & Pembagian Bilangan Bulat";
const S4 = "Sesi 4 — Faktor, Bilangan Prima & Faktorisasi Prima";
const S5 = "Sesi 5 — FPB & KPK";
const S6 = "Sesi 6 — Pengayaan: Perpangkatan, Sisa Pembagian & Python";

export const BAB1_PAIRS: BabPairs = {
  chapterMatch: /^bab\s*1\b/i,
  sesi: [
    // ───────────────────────────── Sesi 1 ─────────────────────────────
    {
      lessonTitle: S1,
      replaces: "Sesi 1 — Latihan Mandiri",
      warmup: {
        title: "Sesi 1 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE",
            points: 1,
            prompt: "Kamu berada di lobi sebuah mal (lantai 0), lalu naik lift dan TURUN 4 lantai. Bilangan bulat untuk posisimu sekarang adalah…",
            options: ["4", "−4", "0", "−0,4"],
            answer: "B",
            hints: [
              "Tentukan dulu titik acuannya. Di sini titik acuannya lobi, yaitu 0.",
              "\"Turun\" berarti ke arah di bawah titik acuan, jadi tandanya negatif.",
              "Arahnya ke bawah (−) dan jaraknya 4 lantai, jadi posisimu −4.",
            ],
            explanation: "Lobi = 0. Turun = arah negatif, jaraknya 4. Jadi posisimu −4.",
          },
          {
            type: "MULTI_SELECT",
            points: 1,
            prompt: "Pilih SEMUA kejadian yang ditulis dengan bilangan NEGATIF.",
            options: ["Tabungan bertambah Rp10.000", "Suhu 6 derajat di bawah nol", "Pesawat terbang 900 m di atas permukaan laut", "Toko rugi Rp20.000"],
            answer: ["B", "D"],
            hints: [
              "Cari kata petunjuk arah di setiap kalimat.",
              "Kata seperti \"di bawah\", \"turun\", \"rugi\", dan \"berkurang\" menunjuk arah negatif.",
              "\"Bertambah\" dan \"di atas\" itu arah positif. Yang tersisa adalah suhu di bawah nol dan rugi.",
            ],
            explanation: "\"Di bawah nol\" menjadi −6 dan \"rugi\" menjadi −20.000. Bertambah dan di atas bernilai positif.",
          },
          {
            type: "NUMERIC",
            points: 1,
            prompt: `Pada garis bilangan, titik A terletak 5 satuan di sebelah KIRI nol. Bilangan berapakah A? ${NEG}`,
            answer: -5,
            hints: [
              "Di garis bilangan, sebelah kanan nol positif dan sebelah kiri nol negatif.",
              "Tandanya negatif karena A ada di kiri nol. Jaraknya 5.",
            ],
            explanation: "Kiri nol = negatif, jaraknya 5, jadi A = −5.",
          },
          {
            type: "MULTI_SELECT",
            points: 1,
            prompt: "Pilih SEMUA pernyataan yang benar.",
            options: ["7 adalah bilangan cacah", "−1 adalah bilangan cacah", "Bilangan bulat terkecil adalah 0", "Setiap bilangan cacah juga bilangan bulat"],
            answer: ["A", "D"],
            hints: [
              "Ingat lagi: bilangan cacah adalah 0, 1, 2, 3, … (tanpa bilangan negatif).",
              "Bilangan bulat terdiri dari bilangan cacah ditambah bilangan negatif: …, −2, −1, 0, 1, 2, …",
              "Apakah ada bilangan bulat yang lebih kecil dari 0? Ada, misalnya −1, −2, dan seterusnya. Jadi tidak ada bilangan bulat yang terkecil.",
            ],
            explanation: "7 bilangan cacah, dan semua bilangan cacah termasuk bilangan bulat. −1 bukan bilangan cacah, dan bilangan bulat tidak punya anggota terkecil.",
          },
          {
            type: "MULTIPLE_CHOICE",
            points: 1,
            prompt: "Manakah yang lebih BESAR: −11 atau −2?",
            options: ["−11", "−2", "Sama besar", "Tidak bisa dibandingkan"],
            answer: "B",
            hints: [
              "Bayangkan kedua bilangan pada garis bilangan. Yang letaknya lebih ke KANAN lebih besar.",
              "−2 hanya 2 langkah di kiri nol, sedangkan −11 sebelas langkah di kiri nol.",
              "Untuk dua bilangan negatif, yang lebih DEKAT ke nol lebih besar.",
            ],
            explanation: "−2 lebih dekat ke nol, jadi letaknya lebih ke kanan: −2 > −11.",
          },
          {
            type: "FIND_MISTAKE",
            points: 1,
            prompt: "Dimas membandingkan −15 dan −8. Di baris mana ia pertama kali salah?",
            lines: [
              "Kedua bilangan negatif, jadi keduanya di kiri nol.",
              "Jarak −15 ke nol adalah 15, jarak −8 ke nol adalah 8.",
              "Karena 15 > 8, −15 terletak lebih jauh ke kiri.",
              "Jadi −15 > −8.",
            ],
            wrongIndex: 3,
            correction: "",
            hints: [
              "Periksa baris satu per satu. Tiga baris pertama hanya menyebut letak dan jarak. Apakah semuanya benar?",
              "Di garis bilangan, yang lebih ke kiri justru lebih KECIL.",
              "Baris 3 benar (−15 lebih jauh ke kiri). Jadi kesimpulan yang benar adalah −15 < −8.",
            ],
            explanation: "Lebih jauh ke kiri berarti lebih kecil, jadi kesimpulannya seharusnya −15 < −8. Ini kesalahan yang paling sering terjadi: membandingkan angkanya saja tanpa melihat tandanya.",
          },
          {
            type: "STEPS",
            points: 1,
            prompt: "Urutkan −3, 7, 0, −9, 2 dari yang TERKECIL. Isi satu bilangan di setiap langkah (pakai tanda minus -).",
            steps: [
              { prompt: "Bilangan ke-1 (terkecil)", answer: "-9" },
              { prompt: "Bilangan ke-2", answer: "-3" },
              { prompt: "Bilangan ke-3", answer: "0" },
              { prompt: "Bilangan ke-4", answer: "2" },
              { prompt: "Bilangan ke-5 (terbesar)", answer: "7" },
            ],
            hints: [
              "Pisahkan ke tiga kelompok: negatif (−3, −9) | nol (0) | positif (7, 2).",
              "Di kelompok negatif, yang jaraknya ke nol PALING BESAR ditulis paling depan: −9, lalu −3.",
              "Gabungkan: negatif, lalu nol, lalu positif yang diurutkan biasa (2, 7).",
            ],
            explanation: "Urutannya −9, −3, 0, 2, 7. Periksa juga bahwa ada 5 bilangan, sama dengan soal.",
          },
          {
            type: "NUMERIC",
            points: 1,
            prompt: "Ada berapa bilangan bulat yang lebih besar dari −3 dan lebih kecil dari 2?",
            answer: 4,
            hints: [
              "Tuliskan bilangan bulat dari −3 sampai 2 berurutan: −3, −2, −1, 0, 1, 2.",
              "\"Lebih besar dari −3\" berarti −3 tidak ikut. \"Lebih kecil dari 2\" berarti 2 juga tidak ikut.",
              "Sisanya −2, −1, 0, 1. Hitung banyaknya.",
            ],
            explanation: "Bilangannya −2, −1, 0, 1, jadi ada 4. Kedua ujung (−3 dan 2) tidak dihitung.",
          },
        ],
      },
      check: {
        title: "Sesi 1 — Uji pemahaman",
        questions: byTier(oldQuestions(S1), [
          // ── Dasar (1 poin)
          {
            type: "MULTIPLE_CHOICE",
            points: 1,
            prompt: "[Dasar] Kejadian yang ditulis dengan bilangan +15 adalah…",
            options: ["Turun 15 m", "Mundur 15 langkah", "Naik 15 lantai", "Utang Rp15.000"],
            answer: "C",
            explanation: "Naik termasuk arah positif. Turun, mundur, dan utang termasuk arah negatif.",
          },
          {
            type: "MULTIPLE_CHOICE",
            points: 1,
            prompt: "[Dasar] Jika \"maju 3 langkah\" ditulis +3, maka \"mundur 3 langkah\" ditulis…",
            options: ["+3", "−3", "3", "0"],
            answer: "B",
            explanation: "Jaraknya sama (3) tetapi arahnya berlawanan, jadi tandanya negatif: −3.",
          },
          {
            type: "MULTI_SELECT",
            points: 1,
            prompt: "[Dasar] Pilih SEMUA bilangan yang lebih kecil dari −6.",
            options: ["−7", "−5", "−20", "0"],
            answer: ["A", "C"],
            explanation: "Yang lebih kecil dari −6 terletak di kiri −6: −7 dan −20. −5 dan 0 ada di kanannya.",
          },
          {
            type: "MULTIPLE_CHOICE",
            points: 1,
            prompt: "[Dasar] Pada garis bilangan, bilangan yang terletak tepat 1 satuan di sebelah kiri 0 adalah…",
            options: ["1", "−1", "0", "−10"],
            answer: "B",
            explanation: "Satu langkah ke kiri dari nol adalah −1.",
          },
          // ── Menengah (2 poin)
          {
            type: "NUMERIC",
            points: 2,
            prompt: "[Menengah] Bilangan −2, 9, −17, 4, 0, −6 diurutkan dari yang TERBESAR. Bilangan pada urutan KETIGA adalah…",
            answer: 0,
            explanation: "Dari yang terbesar: 9, 4, 0, −2, −6, −17. Urutan ketiga adalah 0.",
          },
          {
            type: "MULTI_PART",
            points: 2,
            prompt: "[Menengah] Ketinggian empat titik dibandingkan permukaan laut (0 m): titik A −28 m, titik B 140 m, titik C −5 m, titik D 0 m.",
            parts: [
              { prompt: "Ketinggian titik yang paling rendah (dalam m, pakai tanda minus -)", marks: 1, answer: "-28" },
              { prompt: "Banyak titik yang berada di BAWAH permukaan laut", marks: 1, answer: "2" },
            ],
            explanation: "Paling rendah = bilangan terkecil, yaitu −28. Di bawah permukaan laut berarti negatif: A dan C, jadi 2 titik. D tepat di permukaan laut.",
          },
          {
            type: "FIND_MISTAKE",
            points: 2,
            prompt: "[Menengah] Sinta mengurutkan −4, 6, −10, 0, −1 dari yang terkecil. Di baris mana ia pertama kali salah?",
            lines: [
              "Negatif: −4, −10, −1. Nol: 0. Positif: 6.",
              "Urutkan yang negatif: −1, −4, −10.",
              "Gabungkan: −1, −4, −10, 0, 6.",
            ],
            wrongIndex: 1,
            correction: "",
            explanation: "Bilangan negatif yang jaraknya ke nol paling besar justru paling kecil, jadi urutannya −10, −4, −1. Hasil akhirnya −10, −4, −1, 0, 6.",
          },
          {
            type: "MULTIPLE_CHOICE",
            points: 2,
            prompt: "[Menengah] Suhu sebuah ruang pendingin −5 °C. Suhu yang LEBIH DINGIN daripada −5 °C adalah…",
            options: ["−2 °C", "0 °C", "−9 °C", "3 °C"],
            answer: "C",
            explanation: "Lebih dingin berarti lebih kecil, jadi terletak di kiri −5. Hanya −9 yang memenuhi.",
          },
          // ── Tantangan (3 poin)
          {
            type: "NUMERIC",
            points: 3,
            prompt: `[Tantangan] Bilangan bulat x memenuhi −7 < x < −2. Berapakah nilai x yang paling BESAR? ${NEG}`,
            answer: -3,
            explanation: "Nilai x yang mungkin adalah −6, −5, −4, −3 (−2 tidak ikut). Yang paling besar −3.",
          },
          {
            type: "MULTI_SELECT",
            points: 3,
            prompt: "[Tantangan] a adalah sebuah bilangan bulat negatif. Pilih SEMUA pernyataan yang PASTI benar.",
            options: ["a < 0", "a < 1", "a > −100", "a ≤ −1"],
            answer: ["A", "B", "D"],
            explanation: "Bilangan bulat negatif paling besar −1, jadi a ≤ −1, a < 0, dan a < 1 selalu benar. a > −100 belum tentu benar, misalnya a = −250.",
          },
          {
            type: "STEPS",
            points: 3,
            prompt: "[Tantangan] Pada garis bilangan, titik P terletak 4 satuan di sebelah kiri −3, dan titik Q terletak 9 satuan di sebelah kanan P. Pakai tanda minus - untuk bilangan negatif.",
            steps: [
              { prompt: "Bilangan pada titik P", answer: "-7" },
              { prompt: "Bilangan pada titik Q", answer: "2" },
              { prompt: "Banyak bilangan bulat di ANTARA P dan Q (P dan Q tidak dihitung)", answer: "8" },
            ],
            explanation: "P = −3 − 4 = −7, dan Q = −7 + 9 = 2. Di antara keduanya ada −6, −5, −4, −3, −2, −1, 0, 1, yaitu 8 bilangan.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 2 ─────────────────────────────
    {
      lessonTitle: S2,
      replaces: "Sesi 2 — Latihan Mandiri",
      warmup: {
        title: "Sesi 2 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1,
            prompt: "Lawan dari −14 adalah…",
            options: ["14", "−14", "0", "41"], answer: "A",
            hints: [
              "Lawan sebuah bilangan jaraknya ke nol sama, tetapi arahnya berlawanan.",
              "−14 ada 14 langkah di kiri nol. Lawannya ada 14 langkah di kanan nol.",
              "Cek: bilangan + lawannya = 0. Jadi −14 + 14 = 0.",
            ],
            explanation: "Lawan dari −14 adalah 14, karena −14 + 14 = 0.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: `Isi kotaknya: 25 + □ = 0. ${NEG}`, answer: -25,
            hints: [
              "Bilangan yang ditambahkan agar hasilnya 0 adalah lawannya.",
              "Lawan dari 25 jaraknya juga 25, tetapi tandanya negatif.",
            ],
            explanation: "25 + (−25) = 0, jadi □ = −25.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: `Hitung: −7 + 3. ${NEG}`, answer: -4,
            hints: [
              "Tandanya berbeda (−7 negatif, 3 positif). Kurangkan jaraknya: 7 − 3.",
              "Jaraknya 4. Pakai tanda bilangan yang jaraknya lebih besar, yaitu −7.",
              "Dengan keping: 7 keping negatif dan 3 keping positif membentuk 3 pasangan nol, sisa 4 keping negatif.",
            ],
            explanation: "7 − 3 = 4, dan tandanya ikut −7, jadi hasilnya −4.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: `Hitung: −5 + (−6). ${NEG}`, answer: -11,
            hints: [
              "Kedua bilangan negatif: tandanya sama.",
              "Untuk tanda sama, jumlahkan jaraknya (5 + 6) dan tandanya tetap.",
            ],
            explanation: "5 + 6 = 11 dan tandanya tetap negatif: −11.",
          },
          {
            type: "STEPS", points: 1,
            prompt: "Hitung 3 − (−8) dengan mengubahnya menjadi penjumlahan.",
            steps: [
              { prompt: "Mengurangi −8 sama dengan menambah bilangan berapa?", answer: "8" },
              { prompt: "Hasil 3 − (−8)", answer: "11" },
            ],
            hints: [
              "Aturan pengurangan: mengurangi sebuah bilangan sama dengan menambah lawannya.",
              "Lawan dari −8 adalah 8, jadi 3 − (−8) = 3 + 8.",
            ],
            explanation: "3 − (−8) = 3 + 8 = 11.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: `Hitung: −2 − 7. ${NEG}`, answer: -9,
            hints: [
              "Ubah dulu menjadi penjumlahan: −2 − 7 = −2 + (−7).",
              "Sekarang tandanya sama (keduanya negatif). Jumlahkan jaraknya.",
            ],
            explanation: "−2 − 7 = −2 + (−7) = −9.",
          },
          {
            type: "FIND_MISTAKE", points: 1,
            prompt: "Rio menghitung −4 − (−10). Di baris mana ia pertama kali salah?",
            lines: ["−4 − (−10)", "= −4 − 10", "= −14"],
            wrongIndex: 1, correction: "",
            hints: [
              "Ingat aturannya: mengurangi bilangan negatif berarti menambah lawannya.",
              "Lawan dari −10 adalah 10. Jadi baris kedua seharusnya −4 + 10.",
            ],
            explanation: "Baris kedua seharusnya −4 + 10, sehingga hasilnya 6, bukan −14.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: `Suhu sebuah kota pada pukul 05.00 adalah −3 °C. Sampai pukul 10.00 suhunya naik 8 derajat. Berapa suhunya pukul 10.00 (dalam °C)? ${NEG}`,
            answer: 5,
            hints: [
              "\"Naik\" berarti ditambah. Tulis kalimat matematikanya: −3 + 8.",
              "Tandanya berbeda: 8 − 3 = 5, dan tandanya ikut 8 (positif).",
            ],
            explanation: "−3 + 8 = 5, jadi suhunya 5 °C.",
          },
        ],
      },
      check: {
        title: "Sesi 2 — Uji pemahaman",
        questions: byTier(oldQuestions(S2), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung: −12 + 20", answer: 8, explanation: "Tanda berbeda: 20 − 12 = 8, tandanya ikut 20 (positif)." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung: −3 − 5. ${NEG}`, answer: -8, explanation: "−3 − 5 = −3 + (−5) = −8." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung: 0 − (−9)", answer: 9, explanation: "Mengurangi −9 sama dengan menambah 9: 0 + 9 = 9." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Lawan dari 0 adalah…",
            options: ["0", "1", "−1", "Tidak ada"], answer: "A",
            explanation: "0 + 0 = 0, jadi lawan dari 0 adalah 0 sendiri.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Hitung dengan cara cerdas: 47 + (−18) + 53 + (−82)", answer: 0, explanation: "Kelompokkan: (47 + 53) + (−18 + (−82)) = 100 + (−100) = 0." },
          {
            type: "MULTI_PART", points: 2,
            prompt: "[Menengah] Seorang penyelam berada di kedalaman −18 m. Ia naik 7 m, lalu turun lagi 12 m. Pakai tanda minus - untuk posisi di bawah permukaan laut.",
            parts: [
              { prompt: "Posisinya setelah naik 7 m (dalam m)", marks: 1, answer: "-11" },
              { prompt: "Posisi akhirnya (dalam m)", marks: 1, answer: "-23" },
            ],
            explanation: "−18 + 7 = −11, lalu −11 − 12 = −23. Posisi akhirnya 23 m di bawah permukaan laut.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Manakah yang hasilnya POSITIF?",
            options: ["−9 + 4", "−3 − (−8)", "5 − 11", "−2 + (−1)"], answer: "B",
            explanation: "−3 − (−8) = −3 + 8 = 5. Yang lain: −5, −6, dan −3.",
          },
          {
            type: "FIND_MISTAKE", points: 2,
            prompt: "[Menengah] Nia menghitung −15 + 6 − (−4). Di baris mana ia pertama kali salah?",
            lines: ["−15 + 6 − (−4)", "= −9 − (−4)", "= −9 − 4", "= −13"],
            wrongIndex: 2, correction: "",
            explanation: "Mengurangi −4 berarti menambah 4, jadi baris ketiga seharusnya −9 + 4. Hasil yang benar −5.",
          },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Isi kotaknya: −14 − □ = 6. Berapa nilai □? ${NEG}`, answer: -20, explanation: "−14 − □ = 6 berarti −14 + (lawan □) = 6, jadi lawan □ = 20 dan □ = −20. Cek: −14 − (−20) = 6." },
          {
            type: "NUMERIC", points: 3,
            prompt: "[Tantangan] Dalam seminggu, suhu terendah kota A −13 °C dan suhu tertingginya 9 °C. Di kota B suhu terendahnya −4 °C, dan selisih suhu tertinggi dan terendahnya sama dengan kota A. Berapa suhu tertinggi kota B (dalam °C)?",
            answer: 18,
            explanation: "Selisih di kota A: 9 − (−13) = 22. Di kota B: −4 + 22 = 18 °C.",
          },
          {
            type: "STEPS", points: 3,
            prompt: "[Tantangan] Dalam sebuah permainan, Raka mulai dengan skor 0. Ronde 1: +15, ronde 2: −22, ronde 3: −8, ronde 4: +11. Pakai tanda minus - untuk skor negatif.",
            steps: [
              { prompt: "Skor setelah ronde 2", answer: "-7" },
              { prompt: "Skor setelah ronde 3", answer: "-15" },
              { prompt: "Skor akhir", answer: "-4" },
            ],
            explanation: "15 + (−22) = −7; −7 + (−8) = −15; −15 + 11 = −4.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 3 ─────────────────────────────
    {
      lessonTitle: S3,
      replaces: "Sesi 3 — Latihan Mandiri",
      warmup: {
        title: "Sesi 3 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "3 × (−5) artinya…",
            options: ["(−5) + (−5) + (−5)", "3 + (−5)", "(−3) + (−3)", "5 + 5 + 5"], answer: "A",
            hints: ["Perkalian adalah penjumlahan berulang.", "3 × (−5) berarti menjumlahkan −5 sebanyak 3 kali."],
            explanation: "3 × (−5) = (−5) + (−5) + (−5) = −15.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung: 4 × (−6). ${NEG}`, answer: -24,
            hints: ["Tandanya berbeda (positif × negatif), jadi hasilnya negatif.", "Kalikan angkanya: 4 × 6 = 24, lalu beri tanda negatif."],
            explanation: "Tanda berbeda → negatif. 4 × 6 = 24, jadi −24.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Hitung: (−7) × (−3)", answer: 21,
            hints: ["Tandanya sama (negatif × negatif), jadi hasilnya positif.", "Kalikan angkanya: 7 × 3."],
            explanation: "Tanda sama → positif. 7 × 3 = 21.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Tanpa menghitung, tanda hasil dari (−2) × 5 × (−1) × (−3) adalah…",
            options: ["positif", "negatif", "nol", "tidak bisa ditentukan"], answer: "B",
            hints: ["Hitung ada berapa faktor yang negatif.", "Ada 3 faktor negatif: −2, −1, dan −3.", "Banyak faktor negatif genap → positif, ganjil → negatif."],
            explanation: "Ada 3 faktor negatif (ganjil), jadi hasilnya negatif. Hasilnya −30.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung: −36 : 4. ${NEG}`, answer: -9,
            hints: ["Aturan tanda pembagian sama dengan perkalian: tanda berbeda → negatif.", "36 : 4 = 9. Cek: 4 × (−9) = −36."],
            explanation: "Tanda berbeda → negatif, 36 : 4 = 9, jadi −9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "0 : (−8) = …",
            options: ["0", "−8", "8", "tidak terdefinisi"], answer: "A",
            hints: ["Pembagian bisa dicek dengan perkalian: (−8) × □ = 0.", "Bilangan apa yang dikali −8 hasilnya 0?"],
            explanation: "(−8) × 0 = 0, jadi 0 : (−8) = 0. Yang tidak terdefinisi adalah membagi DENGAN nol.",
          },
          {
            type: "STEPS", points: 1, prompt: "Hitung −4 + 3 × (−2) mengikuti urutan operasi. Pakai tanda minus -.",
            steps: [
              { prompt: "Hasil 3 × (−2)", answer: "-6" },
              { prompt: "Hasil akhir", answer: "-10" },
            ],
            hints: ["Urutan operasi: perkalian dan pembagian dikerjakan sebelum penjumlahan.", "Hitung dulu 3 × (−2), lalu tambahkan ke −4."],
            explanation: "3 × (−2) = −6, lalu −4 + (−6) = −10.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Andi menghitung (−20) : (−4) × 2. Di baris mana ia pertama kali salah?",
            lines: ["(−20) : (−4) × 2", "= (−20) : (−8)", "= 2,5"],
            wrongIndex: 1, correction: "",
            hints: ["Perkalian dan pembagian setingkat, jadi dikerjakan dari kiri ke kanan.", "Yang paling kiri adalah (−20) : (−4). Hitung itu dulu, baru dikali 2."],
            explanation: "Seharusnya (−20) : (−4) = 5 dulu, lalu 5 × 2 = 10. Andi mengalikan (−4) × 2 lebih dulu.",
          },
        ],
      },
      check: {
        title: "Sesi 3 — Uji pemahaman",
        questions: byTier(oldQuestions(S3), [
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung: (−9) × 6. ${NEG}`, answer: -54, explanation: "Tanda berbeda → negatif. 9 × 6 = 54, jadi −54." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung: 72 : (−8). ${NEG}`, answer: -9, explanation: "Tanda berbeda → negatif. 72 : 8 = 9, jadi −9." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] (−1) × (−1) × (−1) × (−1) = …",
            options: ["4", "−4", "1", "−1"], answer: "C",
            explanation: "Empat faktor negatif (genap) → positif, dan 1 × 1 × 1 × 1 = 1.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung: (−5) × 0 × (−12)", answer: 0, explanation: "Apa pun yang dikali 0 hasilnya 0." },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Hitung: (−3) × (−4) − 20. ${NEG}`, answer: -8, explanation: "(−3) × (−4) = 12, lalu 12 − 20 = −8." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Hitung: 18 − (−24) : 6", answer: 22, explanation: "Bagi dulu: (−24) : 6 = −4. Lalu 18 − (−4) = 18 + 4 = 22." },
          {
            type: "NUMERIC", points: 2,
            prompt: `[Menengah] Sebuah robot penyelam mulai dari permukaan laut (0 m) dan turun 12 m setiap menit. Di mana posisinya setelah 7 menit (dalam m)? ${NEG}`,
            answer: -84, explanation: "Turun 12 m setiap menit selama 7 menit: 7 × (−12) = −84.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Isi kotaknya: □ × (−7) = 56",
            options: ["8", "−8", "63", "−63"], answer: "B",
            explanation: "Hasilnya positif dan −7 negatif, jadi □ harus negatif. 56 : 7 = 8, jadi □ = −8.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Hitung: (−2) × (−3) × (−4) : (−6) − (−5)", answer: 9, explanation: "(−2) × (−3) × (−4) = −24; −24 : (−6) = 4; 4 − (−5) = 9." },
          {
            type: "NUMERIC", points: 3,
            prompt: "[Tantangan] Sebuah kuis berisi 20 soal. Jawaban benar bernilai +5, salah −2, dan tidak dijawab 0. Lia menjawab 12 soal dengan benar dan nilainya 46. Berapa soal yang TIDAK ia jawab?",
            answer: 1,
            explanation: "12 × 5 = 60. Nilai salah total 46 − 60 = −14, jadi ada 7 soal salah. Tidak dijawab: 20 − 12 − 7 = 1.",
          },
          {
            type: "STEPS", points: 3,
            prompt: "[Tantangan] Pada pukul 18.00 suhu di puncak sebuah gunung 7 °C. Setiap jam suhunya turun 2 derajat. Pakai tanda minus - untuk bilangan negatif.",
            steps: [
              { prompt: "Perubahan suhu selama 5 jam (dalam derajat)", answer: "-10" },
              { prompt: "Suhu pada pukul 23.00 (dalam °C)", answer: "-3" },
              { prompt: "Setelah berapa jam (dari pukul 18.00) suhunya tepat −5 °C?", answer: "6" },
            ],
            explanation: "5 × (−2) = −10; 7 + (−10) = −3; 7 − 2 × 6 = −5, jadi setelah 6 jam.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 4 ─────────────────────────────
    {
      lessonTitle: S4,
      replaces: "Sesi 4 — Latihan Mandiri",
      warmup: {
        title: "Sesi 4 — Pemanasan",
        questions: [
          {
            type: "MULTI_SELECT", points: 1, prompt: "Pilih SEMUA faktor dari 24.",
            options: ["5", "6", "8", "9"], answer: ["B", "C"],
            hints: ["Faktor 24 adalah bilangan yang membagi 24 tanpa sisa.", "Cari berpasangan: 1 × 24, 2 × 12, 3 × 8, 4 × 6."],
            explanation: "Faktor 24: 1, 2, 3, 4, 6, 8, 12, 24. Jadi 6 dan 8.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Pasangan faktor dari 45 adalah 1 × 45, 3 × 15, dan 5 × □. Berapa nilai □?", answer: 9,
            hints: ["Pasangan faktor: dua bilangan yang hasil kalinya 45.", "45 : 5 = ?"],
            explanation: "45 : 5 = 9, jadi pasangannya 5 × 9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bilangan prima adalah bilangan asli yang…",
            options: ["mempunyai tepat dua faktor, yaitu 1 dan dirinya sendiri", "ganjil", "tidak habis dibagi 2", "mempunyai lebih dari dua faktor"], answer: "A",
            hints: ["Ingat: 9 itu ganjil, tetapi 9 = 3 × 3. Apakah 9 prima?", "Prima ditentukan oleh BANYAK faktornya."],
            explanation: "Prima = tepat dua faktor. Tidak semua bilangan ganjil prima (9, 15, 21), dan 2 prima walaupun genap.",
          },
          {
            type: "MULTI_SELECT", points: 1, prompt: "Pilih SEMUA bilangan komposit.",
            options: ["17", "21", "2", "25"], answer: ["B", "D"],
            hints: ["Komposit = mempunyai lebih dari dua faktor.", "Coba cari faktor selain 1 dan dirinya: 21 = 3 × ?, 25 = 5 × ?"],
            explanation: "21 = 3 × 7 dan 25 = 5 × 5 komposit. 17 dan 2 prima.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Sebuah bilangan habis dibagi 3 jika jumlah angka-angkanya habis dibagi 3. Manakah yang habis dibagi 3?",
            options: ["412", "507", "1.001", "82"], answer: "B",
            hints: ["Jumlahkan angka-angka setiap bilangan. Contoh 412: 4 + 1 + 2 = 7.", "507: 5 + 0 + 7 = 12. Apakah 12 habis dibagi 3?"],
            explanation: "5 + 0 + 7 = 12 habis dibagi 3, jadi 507 habis dibagi 3 (507 = 3 × 169). Yang lain jumlah angkanya 7, 2, dan 10.",
          },
          {
            type: "STEPS", points: 1, prompt: "Tulis 60 sebagai faktorisasi prima 2ᵃ × 3ᵇ × 5ᶜ. Isi pangkatnya.",
            steps: [
              { prompt: "Nilai a (pangkat dari 2)", answer: "2" },
              { prompt: "Nilai b (pangkat dari 3)", answer: "1" },
              { prompt: "Nilai c (pangkat dari 5)", answer: "1" },
            ],
            hints: ["Bagi 60 dengan 2 terus sampai tidak bisa: 60 → 30 → 15. Berapa kali membagi 2?", "Sekarang bagi 15 dengan 3: 15 → 5. Lalu 5 sudah prima."],
            explanation: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Faktorisasi prima dari 36 adalah…",
            options: ["2² × 3²", "4 × 9", "6²", "2 × 18"], answer: "A",
            hints: ["Pada faktorisasi PRIMA, semua faktornya harus bilangan prima.", "4, 9, 6, dan 18 bukan bilangan prima."],
            explanation: "36 = 2 × 2 × 3 × 3 = 2² × 3². Pilihan lain benar hasilnya, tetapi faktornya bukan prima.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Ada berapa banyak faktor positif dari 16?", answer: 5,
            hints: ["Cari berpasangan dari 1: 1 × 16, 2 × 8, 4 × 4.", "4 × 4 memakai bilangan yang sama, jadi 4 hanya dihitung sekali."],
            explanation: "Faktor 16: 1, 2, 4, 8, 16. Ada 5.",
          },
        ],
      },
      check: {
        title: "Sesi 4 — Uji pemahaman",
        questions: byTier(oldQuestions(S4), [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Manakah yang BUKAN faktor dari 48?",
            options: ["6", "8", "9", "12"], answer: "C",
            explanation: "48 : 9 = 5 sisa 3, jadi 9 bukan faktor 48. 48 = 6 × 8 = 4 × 12.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Berapakah bilangan prima terkecil yang lebih besar dari 30?", answer: 31, explanation: "31 hanya habis dibagi 1 dan 31." },
          {
            type: "MULTI_SELECT", points: 1, prompt: "[Dasar] Pilih SEMUA bilangan yang habis dibagi 5.",
            options: ["135", "502", "940", "1.051"], answer: ["A", "C"],
            explanation: "Habis dibagi 5 jika angka satuannya 0 atau 5: 135 dan 940.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Banyak bilangan prima yang genap adalah…",
            options: ["tidak ada", "satu, yaitu 2", "dua, yaitu 2 dan 4", "tak terhingga"], answer: "B",
            explanation: "2 satu-satunya prima genap. Bilangan genap lain habis dibagi 2, jadi punya lebih dari dua faktor.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Bilangan berapakah yang faktorisasi primanya 2³ × 5 × 7?", answer: 280, explanation: "8 × 5 × 7 = 280." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Faktorisasi prima dari 126 adalah…",
            options: ["2 × 3² × 7", "2 × 3 × 21", "2² × 3 × 7", "3² × 14"], answer: "A",
            explanation: "126 = 2 × 63 = 2 × 9 × 7 = 2 × 3² × 7. Pilihan C bernilai 84; B dan D memuat faktor yang bukan prima.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Ada berapa bilangan prima di antara 40 dan 60?", answer: 5, explanation: "41, 43, 47, 53, 59." },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Pilih SEMUA pasangan bilangan bulat yang hasil kalinya 18.",
            options: ["(−2) × (−9)", "(−3) × 6", "(−6) × (−3)", "1 × 18"], answer: ["A", "C", "D"],
            explanation: "(−2) × (−9) = 18, (−6) × (−3) = 18, 1 × 18 = 18. Tetapi (−3) × 6 = −18.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] 72 = 2ᵃ × 3ᵇ. Berapakah a + b?", answer: 5, explanation: "72 = 8 × 9 = 2³ × 3², jadi a + b = 3 + 2 = 5." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Ada berapa banyak faktor positif dari 72?", answer: 12, explanation: "Pasangan: 1×72, 2×36, 3×24, 4×18, 6×12, 8×9. Ada 12 faktor." },
          {
            type: "MULTIPLE_CHOICE", points: 3,
            prompt: "[Tantangan] n buah kue akan ditata dalam bentuk persegi panjang, paling sedikit 2 baris dan 2 kolom. Untuk nilai n mana susunan seperti itu MUSTAHIL?",
            options: ["21", "39", "41", "51"], answer: "C",
            explanation: "Susunan mustahil jika n prima. 41 prima, sedangkan 21 = 3 × 7, 39 = 3 × 13, 51 = 3 × 17.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 5 ─────────────────────────────
    {
      lessonTitle: S5,
      replaces: "Sesi 5 — Latihan Mandiri",
      warmup: {
        title: "Sesi 5 — Pemanasan",
        questions: [
          {
            type: "MULTI_SELECT", points: 1, prompt: "Pilih SEMUA faktor persekutuan dari 12 dan 18.",
            options: ["2", "4", "6", "9"], answer: ["A", "C"],
            hints: ["Faktor persekutuan = faktor yang dimiliki KEDUA bilangan.", "Faktor 12: 1, 2, 3, 4, 6, 12. Faktor 18: 1, 2, 3, 6, 9, 18."],
            explanation: "Faktor persekutuan 12 dan 18: 1, 2, 3, 6. Dari pilihan: 2 dan 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "FPB dari 12 dan 18 adalah…", answer: 6,
            hints: ["FPB = faktor persekutuan yang TERBESAR.", "Faktor persekutuannya 1, 2, 3, 6. Ambil yang terbesar."],
            explanation: "Faktor persekutuan terbesar dari 12 dan 18 adalah 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Kelipatan 4: 4, 8, 12, 16, 20, 24, … Kelipatan 6: 6, 12, 18, 24, … KPK dari 4 dan 6 adalah…", answer: 12,
            hints: ["KPK = kelipatan persekutuan yang TERKECIL.", "Bilangan pertama yang muncul di kedua daftar."],
            explanation: "12 muncul pertama kali di kedua daftar, jadi KPK(4, 6) = 12.",
          },
          {
            type: "STEPS", points: 1, prompt: "Tentukan FPB dan KPK dari 2² × 3 dan 2 × 3² lewat faktorisasi prima.",
            steps: [
              { prompt: "FPB", answer: "6" },
              { prompt: "KPK", answer: "36" },
            ],
            hints: ["FPB: ambil prima yang ada di KEDUA bilangan, dengan pangkat TERKECIL: 2¹ dan 3¹.", "KPK: ambil SEMUA prima, dengan pangkat TERBESAR: 2² dan 3²."],
            explanation: "FPB = 2 × 3 = 6. KPK = 2² × 3² = 36. (Bilangannya 12 dan 18.)",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Masalah \"dibagi rata ke sebanyak mungkin kelompok, tanpa sisa\" diselesaikan dengan…",
            options: ["FPB", "KPK", "penjumlahan", "pengurangan"], answer: "A",
            hints: ["Banyak kelompok harus membagi habis setiap jenis barang, jadi berupa FAKTOR.", "Kita mencari faktor yang sama dan sebesar mungkin."],
            explanation: "Membagi rata sebanyak mungkin = faktor persekutuan terbesar = FPB.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Masalah \"kapan dua kejadian berulang terjadi bersamaan lagi\" diselesaikan dengan…",
            options: ["FPB", "KPK", "penjumlahan", "pengurangan"], answer: "B",
            hints: ["Setiap kejadian berulang setiap sekian menit, jadi waktunya berupa KELIPATAN.", "Kita mencari kelipatan yang sama dan sekecil mungkin."],
            explanation: "Bersamaan lagi = kelipatan persekutuan terkecil = KPK.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: "Bus A lewat di sebuah halte setiap 15 menit dan bus B setiap 20 menit. Keduanya baru saja lewat bersamaan. Berapa menit lagi keduanya lewat bersamaan?",
            answer: 60,
            hints: ["Ini masalah \"bersamaan lagi\", jadi pakai KPK.", "Kelipatan 15: 15, 30, 45, 60, … Kelipatan 20: 20, 40, 60, …"],
            explanation: "KPK(15, 20) = 60, jadi 60 menit lagi.",
          },
          {
            type: "NUMERIC", points: 1,
            prompt: "Ada 30 roti dan 45 susu kotak. Semuanya dimasukkan ke dalam kantong sebanyak mungkin dengan isi setiap kantong sama, tanpa sisa. Berapa kantong yang dibuat?",
            answer: 15,
            hints: ["Ini masalah \"dibagi rata sebanyak mungkin\", jadi pakai FPB.", "Faktor 30: 1, 2, 3, 5, 6, 10, 15, 30. Faktor 45: 1, 3, 5, 9, 15, 45."],
            explanation: "FPB(30, 45) = 15 kantong, masing-masing 2 roti dan 3 susu.",
          },
        ],
      },
      check: {
        title: "Sesi 5 — Uji pemahaman",
        questions: byTier(oldQuestions(S5), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Tentukan FPB dari 28 dan 42.", answer: 14, explanation: "28 = 2² × 7, 42 = 2 × 3 × 7. FPB = 2 × 7 = 14." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Tentukan KPK dari 6 dan 15.", answer: 30, explanation: "6 = 2 × 3, 15 = 3 × 5. KPK = 2 × 3 × 5 = 30." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Tentukan KPK dari 2³ × 5 dan 2 × 3 × 5².", answer: 600, explanation: "Semua prima dengan pangkat terbesar: 2³ × 3 × 5² = 8 × 3 × 25 = 600." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] FPB dari 13 dan 26 adalah…",
            options: ["1", "2", "13", "26"], answer: "C",
            explanation: "26 = 2 × 13, jadi 13 membagi keduanya dan tidak ada faktor persekutuan yang lebih besar.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Tiga lonceng berbunyi setiap 6, 10, dan 15 menit. Ketiganya baru saja berbunyi bersamaan. Berapa menit lagi ketiganya berbunyi bersamaan?", answer: 30, explanation: "KPK(6, 10, 15) = 2 × 3 × 5 = 30." },
          {
            type: "MULTI_PART", points: 2,
            prompt: "[Menengah] Lantai berukuran 360 cm × 240 cm akan ditutup ubin persegi sebesar mungkin, tanpa ada ubin yang dipotong.",
            parts: [
              { prompt: "Panjang sisi ubin (dalam cm)", marks: 1, answer: "120" },
              { prompt: "Banyak ubin yang diperlukan", marks: 1, answer: "6" },
            ],
            explanation: "Sisi ubin = FPB(360, 240) = 120 cm. Satu sisi muat 3 ubin, sisi lain 2 ubin, jadi 6 ubin.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Untuk dua bilangan asli a dan b, pernyataan yang SELALU benar adalah…",
            options: ["FPB(a, b) tidak lebih besar dari bilangan yang lebih kecil", "FPB(a, b) lebih besar dari a dan b", "KPK(a, b) selalu sama dengan a × b", "FPB(a, b) selalu bilangan prima"], answer: "A",
            explanation: "FPB membagi kedua bilangan, jadi tidak mungkin melebihi yang terkecil. KPK = a × b hanya jika FPB-nya 1, dan FPB(12, 18) = 6 bukan prima.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Lia berlari satu putaran lapangan dalam 4 menit, Mira dalam 6 menit. Mereka mulai bersamaan dari garis start. Setelah berapa menit mereka pertama kali bersamaan lagi di garis start?", answer: 12, explanation: "KPK(4, 6) = 12 menit." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Hasil kali dua bilangan adalah 432 dan FPB-nya 6. Berapa KPK-nya?", answer: 72, explanation: "FPB × KPK = hasil kali kedua bilangan, jadi KPK = 432 : 6 = 72." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Berapakah bilangan asli terkecil yang lebih dari 1 dan jika dibagi 4, 6, atau 9 selalu bersisa 1?", answer: 37, explanation: "Bilangan itu dikurangi 1 harus kelipatan 4, 6, dan 9. KPK(4, 6, 9) = 36, jadi bilangannya 37." },
          {
            type: "MULTIPLE_CHOICE", points: 3,
            prompt: "[Tantangan] Hari ini hari Senin dan Andi serta Budi piket bersama. Andi piket setiap 6 hari, Budi setiap 8 hari. Pada hari apa mereka pertama kali piket bersama lagi?",
            options: ["Rabu", "Kamis", "Jumat", "Senin"], answer: "B",
            explanation: "KPK(6, 8) = 24 hari. 24 = 3 × 7 + 3, jadi 3 hari setelah Senin: Kamis.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 6 ─────────────────────────────
    {
      lessonTitle: S6,
      replaces: "Sesi 6 — Latihan Mandiri",
      warmup: {
        title: "Sesi 6 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "2⁵ artinya…",
            options: ["2 × 2 × 2 × 2 × 2", "2 × 5", "5 × 5", "2 + 2 + 2 + 2 + 2"], answer: "A",
            hints: ["Pangkat adalah perkalian berulang.", "Bilangan pokoknya 2, pangkatnya 5: 2 dikali dirinya sendiri sebanyak 5 faktor."],
            explanation: "2⁵ = 2 × 2 × 2 × 2 × 2 = 32.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung: (−2)³. ${NEG}`, answer: -8,
            hints: ["(−2)³ = (−2) × (−2) × (−2).", "(−2) × (−2) = 4. Lalu 4 × (−2) = ?"],
            explanation: "(−2) × (−2) × (−2) = 4 × (−2) = −8. Pangkat ganjil dari bilangan negatif hasilnya negatif.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Manakah yang hasilnya −16?",
            options: ["(−4)²", "−4²", "(−2)⁴", "4²"], answer: "B",
            hints: ["Perhatikan kurungnya. (−4)² berarti (−4) × (−4).", "−4² tanpa kurung berarti −(4 × 4): yang dipangkatkan hanya 4."],
            explanation: "−4² = −(4 × 4) = −16. Pilihan lain semuanya 16.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Hitung: 9⁰", answer: 1,
            hints: ["Lihat polanya: 9³ = 729, 9² = 81, 9¹ = 9. Setiap turun satu pangkat, hasilnya dibagi 9.", "9¹ : 9 = ?"],
            explanation: "Bilangan (selain 0) pangkat nol hasilnya 1.",
          },
          {
            type: "STEPS", points: 1, prompt: "53 dibagi 8. Tulis 53 = 8 × q + r dengan 0 ≤ r < 8.",
            steps: [
              { prompt: "Hasil bagi q", answer: "6" },
              { prompt: "Sisa r", answer: "5" },
            ],
            hints: ["Cari kelipatan 8 terbesar yang tidak lebih dari 53: 8 × 6 = 48, 8 × 7 = 56.", "Sisanya 53 − 48."],
            explanation: "53 = 8 × 6 + 5.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Hari ini hari Senin. Hari apakah 10 hari lagi?",
            options: ["Rabu", "Kamis", "Jumat", "Sabtu"], answer: "B",
            hints: ["Setiap 7 hari, harinya kembali sama. Jadi yang penting sisa pembagian 10 oleh 7.", "10 = 7 × 1 + 3. Maju 3 hari dari Senin."],
            explanation: "Sisa 10 : 7 adalah 3. Senin + 3 hari = Kamis.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Apa keluaran kode Python ini?  print(29 % 6)", answer: 5,
            hints: ["Di Python, % menghasilkan SISA pembagian.", "29 = 6 × 4 + 5."],
            explanation: "29 dibagi 6 hasilnya 4 sisa 5, jadi 29 % 6 = 5.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Apa keluaran kode Python ini?  print(3 ** 2 - 17 // 5)", answer: 6,
            hints: ["** adalah pangkat, // adalah hasil bagi (dibulatkan ke bawah).", "3 ** 2 = 9, dan 17 // 5 = 3."],
            explanation: "9 − 3 = 6.",
          },
        ],
      },
      check: {
        title: "Sesi 6 — Uji pemahaman",
        questions: byTier(oldQuestions(S6), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung: 5³", answer: 125, explanation: "5 × 5 × 5 = 125." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung: (−1)⁷. ${NEG}`, answer: -1, explanation: "Pangkat ganjil dari −1 hasilnya −1." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Berapa hasil bagi (bukan sisa) dari 75 dibagi 8?", answer: 9, explanation: "75 = 8 × 9 + 3, jadi hasil baginya 9." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Hitung: (−3)³ + 3³", answer: 0, explanation: "(−3)³ = −27 dan 3³ = 27, jumlahnya 0." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Apa keluaran kode Python ini?  print(100 // 7 * 7 + 100 % 7)", answer: 100, explanation: "100 // 7 = 14, 14 * 7 = 98, 100 % 7 = 2, jadi 98 + 2 = 100. Selalu berlaku a = b × q + r." },
          {
            type: "NUMERIC", points: 2,
            prompt: "[Menengah] Sebuah pesan berantai: setiap jam, setiap orang yang baru menerima pesan meneruskannya ke 3 orang baru. Pada jam ke-0 hanya 1 orang yang menerima. Berapa orang yang menerima pesan pada jam ke-4?",
            answer: 81, explanation: "Jam ke-1: 3, ke-2: 9, ke-3: 27, ke-4: 3⁴ = 81.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Sekarang pukul 09.00. Pukul berapa 100 jam lagi?",
            options: ["11.00", "13.00", "15.00", "09.00"], answer: "B",
            explanation: "100 = 24 × 4 + 4, jadi sama dengan maju 4 jam: pukul 13.00.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Berapakah angka satuan (angka terakhir) dari 7¹⁴?", answer: 9, explanation: "Angka satuan 7¹, 7², 7³, 7⁴: 7, 9, 3, 1, lalu berulang setiap 4. 14 = 4 × 3 + 2, jadi sama dengan 7²: angka satuannya 9." },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Hitung: −3² + (−2)³ × (−1)⁵. ${NEG}`, answer: -1, explanation: "−3² = −9; (−2)³ = −8; (−1)⁵ = −1; −8 × (−1) = 8; −9 + 8 = −1." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Berapakah bilangan asli n terkecil sehingga 2ⁿ lebih dari 1.000?", answer: 10, explanation: "2⁹ = 512 dan 2¹⁰ = 1.024, jadi n = 10." },
        ]),
      },
    },
  ],
};
