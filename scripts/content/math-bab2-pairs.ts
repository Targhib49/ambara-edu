/**
 * Intermediate Math — Bab 2: Bilangan Rasional, after-lesson pairs
 * (Pemanasan + Uji pemahaman) per Sesi. See math-pairs-types.ts and the
 * notes at the top of math-bab1-pairs.ts.
 *
 * Answer formats as in the Bab 2 quizzes: fractions typed "a/b" (FRACTION is
 * matched numerically, so ask for a simplest form only with multiple choice),
 * decimals with a dot, rupiah without thousand separators.
 */
import { BAB2 } from "./math-bab2";
import type { Question } from "./math-types";
import { byTier, type BabPairs } from "./math-pairs-types";

const NEG = "Tulis bilangan negatif dengan tanda minus, misalnya -7.";
const DEC = "Untuk desimal gunakan titik, misalnya 0.25.";
const FRAC = "Tulis sebagai pecahan a/b, misalnya 3/4 atau -5/2.";
const RP = "Tulis angkanya tanpa titik ribuan, misalnya 42000.";

const oldQuestions = (lessonTitle: string): Question[] => {
  const s = BAB2.sesi.find((x) => x.title === lessonTitle);
  if (!s) throw new Error(`no Bab 2 Sesi titled "${lessonTitle}"`);
  return s.quiz.questions;
};

const S7 = "Sesi 7 — Mengenal Bilangan Rasional";
const S8 = "Sesi 8 — Membandingkan, Mengurutkan & Menaksir Bilangan Rasional";
const S9 = "Sesi 9 — Penjumlahan & Pengurangan Bilangan Rasional";
const S10 = "Sesi 10 — Perkalian & Pembagian Bilangan Rasional";
const S11 = "Sesi 11 — Pengayaan: Persen, Pembulatan & Python";

export const BAB2_PAIRS: BabPairs = {
  chapterMatch: /^bab\s*2\b/i,
  sesi: [
    // ───────────────────────────── Sesi 7 ─────────────────────────────
    {
      lessonTitle: S7,
      replaces: "Sesi 7 — Latihan Mandiri",
      warmup: {
        title: "Sesi 7 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bilangan rasional adalah bilangan yang dapat ditulis sebagai a/b dengan…",
            options: ["a dan b bilangan bulat, dan b ≠ 0", "a dan b bilangan asli saja", "a dan b boleh bilangan apa saja", "b = 0"], answer: "A",
            hints: ["Ingat contoh −5 = −5/1. Apakah a boleh negatif?", "Pembagian dengan nol tidak terdefinisi, jadi penyebutnya tidak boleh 0."],
            explanation: "Rasional = dapat ditulis a/b dengan a, b bilangan bulat dan b ≠ 0.",
          },
          {
            type: "MULTI_SELECT", points: 1, prompt: "Pilih SEMUA bilangan rasional.",
            options: ["−5", "0,75", "√2", "2⅓"], answer: ["A", "B", "D"],
            hints: ["Coba tulis setiap bilangan sebagai a/b. Contoh: −5 = −5/1.", "0,75 = 75/100 dan 2⅓ = 7/3.", "√2 = 1,41421356… desimalnya tidak berhenti dan tidak berulang."],
            explanation: "−5 = −5/1, 0,75 = 3/4, 2⅓ = 7/3 rasional. √2 irasional.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk paling sederhana dari 20/28 adalah…",
            options: ["10/14", "5/7", "4/7", "2/3"], answer: "B",
            hints: ["Bagi pembilang dan penyebut dengan FPB-nya.", "FPB(20, 28) = 4."],
            explanation: "20 : 4 = 5 dan 28 : 4 = 7, jadi 5/7.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Ubah 4/5 ke bentuk desimal. ${DEC}`, answer: 0.8,
            hints: ["Ubah penyebutnya menjadi 10: kalikan pembilang dan penyebut dengan 2.", "4/5 = 8/10. Delapan per sepuluh ditulis 0,8."],
            explanation: "4/5 = 8/10 = 0,8.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Pecahan 3/4 sama dengan berapa persen? Tulis angkanya saja.", answer: 75,
            hints: ["Persen berarti per seratus. Ubah penyebutnya menjadi 100.", "3/4 = 75/100."],
            explanation: "3/4 = 75/100 = 75%.",
          },
          {
            type: "FRACTION", points: 1, prompt: `Tulis 1¾ sebagai pecahan biasa. ${FRAC}`, answer: "7/4",
            hints: ["1¾ = 1 + ¾.", "1 = 4/4, jadi 1 + ¾ = 4/4 + 3/4."],
            explanation: "1¾ = 4/4 + 3/4 = 7/4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk desimal dari 2/3 adalah…",
            options: ["0,23", "0,666… (angka 6 berulang)", "tepat 0,67", "1,5"], answer: "B",
            hints: ["Bagi 2 dengan 3 secara bersusun.", "Setiap langkah sisanya 2 lagi, jadi angka 6 muncul terus."],
            explanation: "2 : 3 = 0,666…, desimal berulang. 0,67 hanya pembulatannya.",
          },
          {
            type: "FRACTION", points: 1, prompt: `Tulis 0,45 sebagai pecahan. ${FRAC}`, answer: "9/20",
            hints: ["Baca nilai tempatnya: 0,45 dibaca \"empat puluh lima perseratus\".", "45/100, lalu boleh disederhanakan dengan FPB 5."],
            explanation: "0,45 = 45/100 = 9/20.",
          },
        ],
      },
      check: {
        title: "Sesi 7 — Uji pemahaman",
        questions: byTier(oldQuestions(S7), [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pecahan yang senilai dengan 3/4 adalah…",
            options: ["6/8", "4/3", "3/8", "7/8"], answer: "A",
            explanation: "Pembilang dan penyebut 3/4 dikali 2: 6/8.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Pecahan 9/25 sama dengan berapa persen? Tulis angkanya saja.", answer: 36, explanation: "9/25 = 36/100 = 36%." },
          { type: "FRACTION", points: 1, prompt: `[Dasar] Tulis −1,2 sebagai pecahan. ${FRAC}`, answer: "-6/5", explanation: "−1,2 = −12/10 = −6/5." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] −7/3 sama dengan…",
            options: ["−2⅓", "2⅓", "−3⅐", "−7,3"], answer: "A",
            explanation: "7/3 = 2⅓, dan tandanya tetap negatif: −2⅓.",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Pilih SEMUA bilangan irasional.",
            options: ["√16", "π", "0,121212… (12 berulang)", "√7"], answer: ["B", "D"],
            explanation: "√16 = 4 dan desimal berulang itu rasional. π dan √7 desimalnya tidak berhenti dan tidak berulang.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Ubah 5/16 ke bentuk desimal. ${DEC}`, answer: 0.3125, explanation: "5/16 = 3125/10000 = 0,3125 (16 = 2⁴, jadi desimalnya terbatas)." },
          { type: "FRACTION", points: 2, prompt: `[Menengah] Bilangan yang tepat di tengah-tengah 1/3 dan 1/2 adalah… ${FRAC}`, answer: "5/12", explanation: "Rata-ratanya: (4/12 + 6/12) : 2 = 10/12 : 2 = 5/12." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Pecahan manakah yang bentuk desimalnya BERULANG?",
            options: ["7/40", "11/12", "3/50", "13/20"], answer: "B",
            explanation: "Desimal terbatas jika penyebut (sederhana) hanya punya faktor 2 dan 5. 12 = 2² × 3 punya faktor 3, jadi 11/12 berulang.",
          },
          { type: "FRACTION", points: 3, prompt: `[Tantangan] Ubah 0,272727… (angka 27 berulang terus) menjadi pecahan. ${FRAC}`, answer: "3/11", explanation: "Misalkan x = 0,2727…, maka 100x = 27,2727…. 100x − x = 27, jadi x = 27/99 = 3/11." },
          {
            type: "NUMERIC", points: 3,
            prompt: "[Tantangan] Ada berapa pecahan n/40, dengan n bilangan asli dari 1 sampai 39, yang bentuk desimalnya TERBATAS?",
            answer: 39, explanation: "40 = 2³ × 5. Setelah disederhanakan, penyebutnya tetap hanya punya faktor 2 dan 5, jadi semua 39 pecahan desimalnya terbatas.",
          },
          {
            type: "MULTI_PART", points: 3, prompt: "[Tantangan] Tulis 3,125 dalam bentuk lain.",
            parts: [
              { prompt: "Sebagai pecahan a/b", marks: 1, answer: "25/8" },
              { prompt: "Sebagai persen (angkanya saja, desimal pakai titik)", marks: 1, answer: "312.5" },
            ],
            explanation: "3,125 = 3125/1000 = 25/8, dan 3,125 × 100% = 312,5%.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 8 ─────────────────────────────
    {
      lessonTitle: S8,
      replaces: "Sesi 8 — Latihan Mandiri",
      warmup: {
        title: "Sesi 8 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Pakai patokan ½: pecahan 3/8 itu…",
            options: ["kurang dari ½", "lebih dari ½", "sama dengan ½", "tidak bisa ditentukan"], answer: "A",
            hints: ["Setengah dari penyebut 8 adalah 4. Jadi ½ = 4/8.", "Bandingkan pembilangnya: 3 dan 4."],
            explanation: "½ = 4/8 dan 3/8 < 4/8, jadi 3/8 kurang dari ½.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Mana yang lebih besar: 2/7 atau 2/5?",
            options: ["2/7", "2/5", "Sama besar", "Tidak bisa dibandingkan"], answer: "B",
            hints: ["Pembilangnya sama (2 potong). Bandingkan ukuran potongannya.", "Dibagi 5 potongannya lebih besar daripada dibagi 7."],
            explanation: "Pembilang sama: penyebut lebih kecil, pecahan lebih besar. 2/5 > 2/7.",
          },
          {
            type: "STEPS", points: 1, prompt: "Bandingkan 3/4 dan 5/6 dengan menyamakan penyebutnya menjadi 12.",
            steps: [
              { prompt: "3/4 = …/12 (tulis pembilangnya)", answer: "9" },
              { prompt: "5/6 = …/12 (tulis pembilangnya)", answer: "10" },
              { prompt: "Pecahan yang lebih besar (tulis a/b)", answer: "5/6" },
            ],
            hints: ["12 : 4 = 3, jadi pembilang 3/4 dikali 3.", "12 : 6 = 2, jadi pembilang 5/6 dikali 2.", "Setelah penyebutnya sama, bandingkan pembilangnya."],
            explanation: "3/4 = 9/12 dan 5/6 = 10/12, jadi 5/6 lebih besar.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Mana yang lebih besar: 0,7 atau 0,65?",
            options: ["0,7", "0,65", "Sama besar"], answer: "A",
            hints: ["Samakan banyak angka di belakang koma: 0,7 = 0,70.", "Bandingkan 0,70 dan 0,65."],
            explanation: "0,70 > 0,65. Angka yang lebih banyak di belakang koma tidak berarti lebih besar.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Mana yang lebih besar: −1/2 atau −3/4?",
            options: ["−1/2", "−3/4", "Sama besar"], answer: "A",
            hints: ["Keduanya negatif. Ingat Sesi 1: yang lebih dekat ke nol lebih besar.", "1/2 = 2/4, jadi −1/2 lebih dekat ke nol daripada −3/4."],
            explanation: "−1/2 = −2/4 lebih dekat ke nol, jadi −1/2 > −3/4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Tanda yang tepat untuk  3/5 … 60%  adalah…",
            options: ["<", ">", "="], answer: "C",
            hints: ["Ubah keduanya ke bentuk yang sama, misalnya per seratus.", "3/5 = 60/100."],
            explanation: "3/5 = 60/100 = 60%, jadi sama.",
          },
          {
            type: "STEPS", points: 1, prompt: `Urutkan 0,5; 2/5; 0,45 dari yang TERKECIL. Tulis setiap bilangan dalam bentuk desimal. ${DEC}`,
            steps: [
              { prompt: "Bilangan ke-1 (terkecil)", answer: "0.4" },
              { prompt: "Bilangan ke-2", answer: "0.45" },
              { prompt: "Bilangan ke-3 (terbesar)", answer: "0.5" },
            ],
            hints: ["Ubah 2/5 ke desimal dulu: 2/5 = 4/10.", "Samakan angka di belakang koma: 0,50; 0,40; 0,45."],
            explanation: "2/5 = 0,40 < 0,45 < 0,50.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bilangan yang paling KECIL adalah…",
            options: ["−0,2", "−1/4", "0", "−0,15"], answer: "B",
            hints: ["Ubah −1/4 ke desimal: −0,25.", "Untuk bilangan negatif, yang paling jauh dari nol paling kecil."],
            explanation: "−1/4 = −0,25 paling jauh di kiri nol, jadi paling kecil.",
          },
        ],
      },
      check: {
        title: "Sesi 8 — Uji pemahaman",
        questions: byTier(oldQuestions(S8), [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pecahan yang KURANG dari ½ adalah…",
            options: ["4/7", "5/9", "6/13", "7/12"], answer: "C",
            explanation: "Setengah dari 13 adalah 6,5, dan 6 < 6,5. Yang lain pembilangnya lebih dari setengah penyebut.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Perbandingan desimal yang BENAR adalah…",
            options: ["0,09 > 0,1", "0,3 < 0,29", "0,45 > 0,405", "1,2 < 1,02"], answer: "C",
            explanation: "0,450 > 0,405. Yang lain terbalik: 0,09 < 0,10, 0,30 > 0,29, 1,20 > 1,02.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Mana yang lebih KECIL: −2,5 atau −2,45?",
            options: ["−2,5", "−2,45", "Sama besar"], answer: "A",
            explanation: "−2,50 lebih jauh dari nol daripada −2,45, jadi lebih kecil.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Tanda yang tepat untuk  5/8 … 0,6  adalah…",
            options: ["<", ">", "="], answer: "B",
            explanation: "5/8 = 0,625 > 0,600.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Urutan 0,8; 3/4; 7/9; 81% dari yang TERBESAR adalah…",
            options: ["81%; 0,8; 7/9; 3/4", "0,8; 81%; 3/4; 7/9", "7/9; 81%; 0,8; 3/4", "3/4; 7/9; 0,8; 81%"], answer: "A",
            explanation: "Dalam desimal: 0,81 > 0,80 > 0,777… > 0,75.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Ada berapa bilangan bulat x sehingga x/10 terletak di antara 1/4 dan 4/5 (batasnya tidak termasuk)?", answer: 5, explanation: "1/4 = 2,5/10 dan 4/5 = 8/10, jadi 2,5 < x < 8: x = 3, 4, 5, 6, 7." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Urutan −0,6; −2/3; −0,66; −5/8 dari yang TERKECIL adalah…",
            options: ["−2/3; −0,66; −5/8; −0,6", "−0,6; −5/8; −0,66; −2/3", "−0,66; −2/3; −0,6; −5/8", "−5/8; −0,6; −2/3; −0,66"], answer: "A",
            explanation: "Dalam desimal: −0,666… < −0,660 < −0,625 < −0,600.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2,
            prompt: "[Menengah] Empat pemain basket berlatih menembak. Ayu memasukkan 18 dari 30 tembakan, Bela 55%, Caca 5/8 bagian, dan Dita 0,58 bagian. Siapa yang paling akurat?",
            options: ["Ayu", "Bela", "Caca", "Dita"], answer: "C",
            explanation: "Ayu 0,6; Bela 0,55; Caca 0,625; Dita 0,58. Caca paling besar.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Berapakah bilangan bulat n TERBESAR sehingga n/8 lebih kecil dari 5/7?", answer: 5, explanation: "n/8 < 5/7 berarti 7n < 40, jadi n < 5,7… dan n terbesar 5." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Pecahan yang paling DEKAT dengan 1 adalah…",
            options: ["7/8", "9/10", "11/12", "5/6"], answer: "C",
            explanation: "Jaraknya ke 1: 1/8, 1/10, 1/12, 1/6. Yang terkecil 1/12, jadi 11/12.",
          },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Bilangan bulat k memenuhi −1/2 < k/12 < −1/3. Berapakah k? ${NEG}`, answer: -5, explanation: "−1/2 = −6/12 dan −1/3 = −4/12, jadi −6 < k < −4 dan k = −5." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 9 ─────────────────────────────
    {
      lessonTitle: S9,
      replaces: "Sesi 9 — Latihan Mandiri",
      warmup: {
        title: "Sesi 9 — Pemanasan",
        questions: [
          {
            type: "FRACTION", points: 1, prompt: `Hitung: 3/7 + 2/7. ${FRAC}`, answer: "5/7",
            hints: ["Penyebutnya sama: ukuran potongannya sama.", "Jumlahkan pembilangnya saja. Penyebut tetap 7."],
            explanation: "3/7 + 2/7 = 5/7.",
          },
          {
            type: "STEPS", points: 1, prompt: "Hitung 1/3 + 1/4 dengan menyamakan penyebut.",
            steps: [
              { prompt: "Penyebut bersama (KPK dari 3 dan 4)", answer: "12" },
              { prompt: "1/3 = …/12 (tulis pembilangnya)", answer: "4" },
              { prompt: "1/4 = …/12 (tulis pembilangnya)", answer: "3" },
              { prompt: "Hasil penjumlahan (tulis a/b)", answer: "7/12" },
            ],
            hints: ["KPK dari 3 dan 4 adalah 12.", "1/3 = 4/12 dan 1/4 = 3/12.", "Sekarang jumlahkan pembilangnya: 4 + 3."],
            explanation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Taksiran terbaik untuk 2⅞ + 1⅙ adalah…",
            options: ["2", "3", "4", "5"], answer: "C",
            hints: ["Bulatkan setiap bilangan ke bilangan bulat terdekat.", "2⅞ hampir 3, dan 1⅙ hampir 1."],
            explanation: "2⅞ + 1⅙ ≈ 3 + 1 = 4 (tepatnya 4 1/24).",
          },
          {
            type: "FRACTION", points: 1, prompt: `Hitung: 5/6 − 1/2. ${FRAC}`, answer: "1/3",
            hints: ["Samakan penyebut: 1/2 = 3/6.", "5/6 − 3/6 = 2/6. Boleh disederhanakan."],
            explanation: "5/6 − 3/6 = 2/6 = 1/3.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung: 3,6 + 1,45. ${DEC}`, answer: 5.05,
            hints: ["Sejajarkan komanya. Tulis 3,6 sebagai 3,60.", "3,60 + 1,45, lalu jumlahkan seperti biasa."],
            explanation: "3,60 + 1,45 = 5,05.",
          },
          {
            type: "FRACTION", points: 1, prompt: `Hitung: −3/4 + 1/2. ${FRAC}`, answer: "-1/4",
            hints: ["Samakan penyebut: 1/2 = 2/4.", "−3/4 + 2/4: tandanya berbeda. Kurangkan jaraknya dan pakai tanda yang jaraknya lebih besar."],
            explanation: "−3/4 + 2/4 = −1/4.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Doni menghitung 2/3 + 1/5. Di baris mana ia pertama kali salah?",
            lines: ["2/3 + 1/5", "= (2 + 1)/(3 + 5)", "= 3/8"],
            wrongIndex: 1, correction: "",
            hints: ["Bolehkah penyebutnya ikut dijumlahkan?", "Penyebut harus disamakan dulu: 2/3 = 10/15 dan 1/5 = 3/15."],
            explanation: "Penyebut tidak dijumlahkan. Yang benar 10/15 + 3/15 = 13/15. Cek: 3/8 bahkan lebih kecil dari 2/3, padahal kita menambah.",
          },
          {
            type: "STEPS", points: 1, prompt: "Hitung 2½ + 1⅓ dengan memisahkan bagian bulatnya.",
            steps: [
              { prompt: "Jumlah bagian bulat (2 + 1)", answer: "3" },
              { prompt: "½ + ⅓ (tulis a/b)", answer: "5/6" },
              { prompt: "Hasil akhir sebagai pecahan biasa (tulis a/b)", answer: "23/6" },
            ],
            hints: ["Bagian bulat: 2 + 1.", "Bagian pecahan: ½ + ⅓ = 3/6 + 2/6.", "3 + 5/6 = 18/6 + 5/6."],
            explanation: "2½ + 1⅓ = 3 + 5/6 = 3⅚ = 23/6.",
          },
        ],
      },
      check: {
        title: "Sesi 9 — Uji pemahaman",
        questions: byTier(oldQuestions(S9), [
          { type: "FRACTION", points: 1, prompt: `[Dasar] Hitung: 5/8 − 3/8. ${FRAC}`, answer: "1/4", explanation: "5/8 − 3/8 = 2/8 = 1/4." },
          { type: "FRACTION", points: 1, prompt: `[Dasar] Hitung: 2/3 + 1/6. ${FRAC}`, answer: "5/6", explanation: "2/3 = 4/6, jadi 4/6 + 1/6 = 5/6." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung: 7 − 2,35. ${DEC}`, answer: 4.65, explanation: "7,00 − 2,35 = 4,65." },
          { type: "FRACTION", points: 1, prompt: `[Dasar] Hitung: −1/3 − 1/3. ${FRAC}`, answer: "-2/3", explanation: "−1/3 + (−1/3) = −2/3." },
          { type: "FRACTION", points: 2, prompt: `[Menengah] Hitung: 2¼ + 1⅚. ${FRAC}`, answer: "49/12", explanation: "9/4 + 11/6 = 27/12 + 22/12 = 49/12 = 4 1/12." },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Hitung: −2,4 + 3,15 − 0,5. ${DEC}`, answer: 0.25, explanation: "−2,40 + 3,15 = 0,75, lalu 0,75 − 0,50 = 0,25." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Taksiran terbaik untuk 6,9 − 2⅛ adalah…",
            options: ["4", "5", "3", "9"], answer: "B",
            explanation: "6,9 ≈ 7 dan 2⅛ ≈ 2, jadi ≈ 5 (tepatnya 4,775).",
          },
          {
            type: "MULTI_PART", points: 2,
            prompt: "[Menengah] Bu Rina punya 3 cangkir tepung. Ia memakai 1½ cangkir untuk kue dan ¾ cangkir untuk roti. Tulis jawaban sebagai pecahan a/b.",
            parts: [
              { prompt: "Tepung yang terpakai", marks: 1, answer: "9/4" },
              { prompt: "Sisa tepung", marks: 1, answer: "3/4" },
            ],
            explanation: "1½ + ¾ = 6/4 + 3/4 = 9/4 cangkir. Sisa: 12/4 − 9/4 = 3/4 cangkir.",
          },
          { type: "FRACTION", points: 3, prompt: `[Tantangan] Isi kotaknya: 3/5 − □ = −1/10. ${FRAC}`, answer: "7/10", explanation: "□ = 3/5 − (−1/10) = 6/10 + 1/10 = 7/10. Cek: 6/10 − 7/10 = −1/10." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Seutas tali panjangnya 5 m. Dipotong 1¾ m, lalu dipotong lagi 2,15 m. Berapa CENTIMETER sisa tali itu?", answer: 110, explanation: "5 − 1,75 − 2,15 = 1,10 m = 110 cm." },
          { type: "FRACTION", points: 3, prompt: `[Tantangan] Hitung: 1 − 1/2 + 1/3 − 1/4. ${FRAC}`, answer: "7/12", explanation: "Penyebut 12: 12/12 − 6/12 + 4/12 − 3/12 = 7/12." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 10 ─────────────────────────────
    {
      lessonTitle: S10,
      replaces: "Sesi 10 — Latihan Mandiri",
      warmup: {
        title: "Sesi 10 — Pemanasan",
        questions: [
          {
            type: "FRACTION", points: 1, prompt: `Hitung: 2/3 × 3/5. ${FRAC}`, answer: "2/5",
            hints: ["Kalikan pembilang dengan pembilang, penyebut dengan penyebut.", "2 × 3 = 6 dan 3 × 5 = 15. Sederhanakan 6/15."],
            explanation: "2/3 × 3/5 = 6/15 = 2/5.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "½ dari 3/4 sama dengan…",
            options: ["3/8", "3/4", "1/4", "5/4"], answer: "A",
            hints: ["\"Dari\" berarti kali: ½ × 3/4.", "1 × 3 = 3 dan 2 × 4 = 8."],
            explanation: "½ × 3/4 = 3/8.",
          },
          {
            type: "FRACTION", points: 1, prompt: `Kebalikan dari 4/9 adalah… ${FRAC}`, answer: "9/4",
            hints: ["Kebalikan sebuah pecahan: tukar pembilang dan penyebutnya.", "Cek: bilangan × kebalikannya = 1."],
            explanation: "4/9 × 9/4 = 1, jadi kebalikannya 9/4.",
          },
          {
            type: "STEPS", points: 1, prompt: "Hitung 3/4 : 3/8 dengan mengalikan kebalikannya.",
            steps: [
              { prompt: "Kebalikan dari pembagi 3/8 (tulis a/b)", answer: "8/3" },
              { prompt: "Hasil 3/4 × 8/3", answer: "2" },
            ],
            hints: ["Yang dibalik adalah PEMBAGI, yaitu 3/8.", "3/4 × 8/3 = 24/12."],
            explanation: "3/4 : 3/8 = 3/4 × 8/3 = 2. Artinya 3/8 muat 2 kali di dalam 3/4.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung: 0,3 × 0,4. ${DEC}`, answer: 0.12,
            hints: ["Kalikan tanpa koma dulu: 3 × 4 = 12.", "Banyak angka di belakang koma: 1 + 1 = 2."],
            explanation: "3 × 4 = 12, dengan 2 angka di belakang koma: 0,12.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Hitung: 2,4 : 0,3", answer: 8,
            hints: ["Geser koma pada kedua bilangan sampai pembaginya bulat.", "2,4 : 0,3 = 24 : 3."],
            explanation: "24 : 3 = 8.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Tanpa menghitung, hasil 50 × 0,8 adalah…",
            options: ["kurang dari 50", "lebih dari 50", "sama dengan 50"], answer: "A",
            hints: ["0,8 kurang dari 1.", "Mengalikan dengan bilangan antara 0 dan 1 memperkecil."],
            explanation: "0,8 < 1, jadi 50 × 0,8 < 50 (hasilnya 40).",
          },
          {
            type: "FRACTION", points: 1, prompt: `Hitung: −2/3 × 9/4. ${FRAC}`, answer: "-3/2",
            hints: ["Tanda berbeda, jadi hasilnya negatif.", "Sederhanakan silang dulu: 3 dan 9 dibagi 3, 2 dan 4 dibagi 2."],
            explanation: "−2/3 × 9/4 = −(1 × 3)/(1 × 2) = −3/2.",
          },
        ],
      },
      check: {
        title: "Sesi 10 — Uji pemahaman",
        questions: byTier(oldQuestions(S10), [
          { type: "FRACTION", points: 1, prompt: `[Dasar] Hitung: 4/9 × 3/8. ${FRAC}`, answer: "1/6", explanation: "4/9 × 3/8 = 12/72 = 1/6." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung: 7/8 : 7/16", answer: 2, explanation: "7/8 × 16/7 = 16/8 = 2." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung: 0,25 × 0,8. ${DEC}`, answer: 0.2, explanation: "25 × 8 = 200, dengan 3 angka di belakang koma: 0,200 = 0,2." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Kebalikan dari 0,2 adalah…",
            options: ["5", "2", "0,5", "−0,2"], answer: "A",
            explanation: "0,2 = 1/5, kebalikannya 5. Cek: 0,2 × 5 = 1.",
          },
          { type: "FRACTION", points: 2, prompt: `[Menengah] Hitung: 1⅔ × 2¼. ${FRAC}`, answer: "15/4", explanation: "5/3 × 9/4 = 45/12 = 15/4 = 3¾." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Hitung: 3,15 : 0,05", answer: 63, explanation: "Geser koma 2 tempat: 315 : 5 = 63." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Tanpa menghitung semuanya, manakah yang hasilnya LEBIH DARI 30?",
            options: ["30 × 0,75", "30 : 1,5", "30 : 0,6", "30 × 2/3"], answer: "C",
            explanation: "Membagi dengan bilangan antara 0 dan 1 memperbesar: 30 : 0,6 = 50. Yang lain 22,5; 20; 20.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Beras 12½ kg dibagi ke dalam kantong-kantong berisi ⅝ kg. Berapa kantong yang terisi?", answer: 20, explanation: "12½ : ⅝ = 25/2 × 8/5 = 200/10 = 20 kantong." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Hitung: −2/5 : (−4/15) + 1/2 × (−3)", answer: 0, explanation: "−2/5 × (−15/4) = 30/20 = 3/2. 1/2 × (−3) = −3/2. Jumlahnya 0." },
          {
            type: "NUMERIC", points: 3,
            prompt: `[Tantangan] Rina memakai 2/3 uangnya untuk membeli buku, lalu 1/4 dari SISANYA untuk alat tulis. Uangnya tinggal Rp30.000. Berapa uang Rina mula-mula? ${RP}`,
            answer: 120000,
            explanation: "Setelah buku tersisa 1/3. Lalu tersisa 3/4 × 1/3 = 1/4 dari uang mula-mula. 1/4 = Rp30.000, jadi mula-mula Rp120.000.",
          },
          {
            type: "MULTI_PART", points: 3, prompt: "[Tantangan] Kawat sepanjang 9,4 m dipotong-potong menjadi potongan sepanjang 1,5 m.",
            parts: [
              { prompt: "Banyak potongan utuh", marks: 1, answer: "6" },
              { prompt: "Sisa kawat (dalam m, desimal pakai titik)", marks: 1, answer: "0.4" },
            ],
            explanation: "9,4 : 1,5 = 6,26…, jadi 6 potongan utuh. 6 × 1,5 = 9 m, sisanya 0,4 m.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 11 ─────────────────────────────
    {
      lessonTitle: S11,
      replaces: "Sesi 11 — Latihan Mandiri",
      warmup: {
        title: "Sesi 11 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: "Berapa 10% dari 250?", answer: 25,
            hints: ["10% = 10/100 = 1/10.", "Sepersepuluh dari 250: 250 : 10."],
            explanation: "10% dari 250 = 250 : 10 = 25.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Berapa 25% dari Rp60.000? ${RP}`, answer: 15000,
            hints: ["25% = 1/4.", "Seperempat dari 60.000: 60.000 : 4."],
            explanation: "60.000 : 4 = 15.000.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Harga naik 20% berarti harga lama dikalikan dengan…",
            options: ["1,2", "0,8", "20", "0,2"], answer: "A",
            hints: ["Harga baru = harga lama + 20% harga lama.", "100% + 20% = 120% = 1,2."],
            explanation: "Naik 20%: kali (1 + 0,2) = 1,2.",
          },
          {
            type: "STEPS", points: 1, prompt: `Sebuah baju seharga Rp120.000 didiskon 15%. ${RP}`,
            steps: [
              { prompt: "Besar diskonnya (rupiah)", answer: "18000" },
              { prompt: "Harga setelah diskon (rupiah)", answer: "102000" },
            ],
            hints: ["15% dari 120.000 = 15/100 × 120.000.", "Harga akhir = harga awal − diskon. Atau langsung: 120.000 × 0,85."],
            explanation: "Diskon 15% × 120.000 = 18.000. Harga akhir 120.000 − 18.000 = 102.000.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Bulatkan 5,374 ke satu angka desimal. ${DEC}`, answer: 5.4,
            hints: ["Lihat angka kedua di belakang koma: 7.", "7 ≥ 5, jadi angka pertama di belakang koma naik satu."],
            explanation: "5,374 → 5,4 karena angka berikutnya 7.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Diskon 10%, lalu diskon 10% lagi dari harga setelah diskon pertama, sama dengan diskon total…",
            options: ["20%", "19%", "21%", "10%"], answer: "B",
            hints: ["Dua perubahan berturut-turut: kalikan faktornya, jangan jumlahkan persennya.", "0,9 × 0,9 = 0,81. Berarti harga akhir 81% dari harga awal."],
            explanation: "0,9 × 0,9 = 0,81, jadi diskon totalnya 100% − 81% = 19%.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Jumlah anggota klub naik dari 40 menjadi 50 orang. Berapa persen kenaikannya? Tulis angkanya saja.", answer: 25,
            hints: ["Hitung dulu besar kenaikannya: 50 − 40.", "Persen perubahan dibagi dengan nilai LAMA: 10/40."],
            explanation: "10/40 = 0,25 = 25%.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Apa keluaran kode Python ini?  from fractions import Fraction; print(Fraction(1, 2) + Fraction(1, 3))",
            options: ["5/6", "2/5", "0.8333333333333334", "1/5"], answer: "A",
            hints: ["Fraction menghitung pecahan secara persis, dan hasilnya juga ditampilkan sebagai pecahan.", "1/2 + 1/3 = 3/6 + 2/6."],
            explanation: "Fraction menjumlahkan seperti di kertas: 5/6. Tidak ada pembulatan desimal.",
          },
        ],
      },
      check: {
        title: "Sesi 11 — Uji pemahaman",
        questions: byTier(oldQuestions(S11), [
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Berapa 30% dari 450?", answer: 135, explanation: "0,3 × 450 = 135." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Bulatkan 12,0583 ke dua angka desimal. ${DEC}`, answer: 12.06, explanation: "Angka ketiga di belakang koma 8 ≥ 5, jadi 12,05 naik menjadi 12,06." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Harga sebuah sepeda Rp1.500.000 didiskon 10%. Berapa harganya setelah diskon? ${RP}`, answer: 1350000, explanation: "1.500.000 × 0,9 = 1.350.000." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Harga sebuah barang naik 10%, lalu turun 10%. Harga akhirnya berapa persen dari harga awal? Tulis angkanya saja.", answer: 99, explanation: "1,1 × 0,9 = 0,99 = 99%. Turun 10% dihitung dari harga yang sudah naik." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Anggota klub pramuka turun dari 40 menjadi 34 orang. Berapa persen penurunannya? Tulis angkanya saja.", answer: 15, explanation: "Turun 6 orang. 6/40 = 0,15 = 15%." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Apa keluaran kode Python ini?  print(0.1 + 0.2 == 0.3)",
            options: ["True", "False", "0.3", "Error"], answer: "B",
            explanation: "0.1 + 0.2 di Python menghasilkan 0.30000000000000004 karena float tidak selalu persis, jadi tidak sama dengan 0.3.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Tabungan Rp2.400.000 mendapat bunga tunggal 5% per tahun. Berapa bunga yang diperoleh selama 6 bulan? ${RP}`, answer: 60000, explanation: "Bunga setahun 5% × 2.400.000 = 120.000. Enam bulan = setengahnya: 60.000." },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Setelah didiskon 35%, harga sebuah jaket menjadi Rp156.000. Berapa harga sebelum diskon? ${RP}`, answer: 240000, explanation: "Harga akhir = 65% harga awal. 156.000 : 0,65 = 240.000." },
          {
            type: "NUMERIC", points: 3,
            prompt: `[Tantangan] Promo X: diskon 30%. Promo Y: diskon 20%, lalu potongan 15% dari harga setelah diskon. Untuk barang seharga Rp200.000, berapa selisih harga akhir kedua promo? ${RP}`,
            answer: 4000,
            explanation: "X: 200.000 × 0,7 = 140.000. Y: 200.000 × 0,8 × 0,85 = 136.000. Selisihnya 4.000 (Promo Y lebih murah).",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Harga sebuah barang naik 25%. Agar kembali ke harga awal, harga baru itu harus diturunkan sebesar…",
            options: ["25%", "20%", "30%", "15%"], answer: "B",
            explanation: "Harga baru 1,25 kali harga awal. Agar kembali: kali 1/1,25 = 0,8, yaitu turun 20%.",
          },
        ]),
      },
    },
  ],
};
