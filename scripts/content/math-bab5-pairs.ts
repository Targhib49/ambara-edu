/**
 * Intermediate Math — Bab 5: Kesebangunan, after-lesson pairs (Pemanasan +
 * Uji pemahaman) per Sesi. See math-pairs-types.ts and the notes at the top of
 * math-bab1-pairs.ts. Like Bab 4, these Sesi were remade with the pair from
 * the start: no `replaces`, every question new.
 *
 * Questions carry no pictures, so every figure is described in words. Angles
 * are typed as plain numbers (NUMERIC), without the degree sign.
 */
import { byTier, type BabPairs } from "./math-pairs-types";

const DEG = "Tulis angkanya saja, tanpa tanda derajat.";
const DEC = "Untuk desimal gunakan titik, misalnya 7.5.";

const S24 = "Sesi 24 — Garis Sejajar & Garis Transversal";
const S25 = "Sesi 25 — Sudut dalam Segitiga & Segi Empat";
const S26 = "Sesi 26 — Arti Kesebangunan";
const S27 = "Sesi 27 — Kesebangunan Segitiga";
const S28 = "Sesi 28 — Pengayaan: Mengukur yang Tak Terjangkau & Python";
const S23 = "Sesi 23 — Sudut: Penyiku, Pelurus & Bertolak Belakang";

export const BAB5_PAIRS: BabPairs = {
  chapterMatch: /^bab\s*5\b/i,
  sesi: [

    // ───────────────────────────── Sesi 23 ─────────────────────────────
    {
      lessonTitle: S23,
      warmup: {
        title: "Sesi 23 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Sudut 120° termasuk sudut…",
            options: ["tumpul", "lancip", "siku-siku", "refleks"], answer: "A",
            hints: ["Bandingkan dengan 90° dan 180°.", "Lancip < 90° < tumpul < 180°."],
            explanation: "120° lebih dari 90° dan kurang dari 180°, jadi tumpul.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Berapa penyiku sudut 34°? ${DEG}`, answer: 56,
            hints: ["Dua sudut berpenyiku berjumlah 90°.", "90 − 34 = …"],
            explanation: "Penyiku: jumlahnya 90°. 90 − 34 = 56.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Berapa pelurus sudut 58°? ${DEG}`, answer: 122,
            hints: ["Dua sudut berpelurus berjumlah 180°.", "180 − 58 = …"],
            explanation: "Pelurus: jumlahnya 180°. 180 − 58 = 122.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Dua garis berpotongan. Salah satu sudutnya 70°. Berapa besar sudut yang bertolak belakang dengannya? ${DEG}`, answer: 70,
            hints: ["Bertolak belakang = berhadapan.", "Sudut yang berhadapan besarnya sama."],
            explanation: "Sudut bertolak belakang (berhadapan) sama besar: 70°.",
          },
          {
            type: "STEPS", points: 1, prompt: `Dua garis berpotongan. Salah satu sudutnya 41°. Tentukan sudut-sudut lainnya. ${DEG}`,
            steps: [
              { prompt: "Sudut yang bertolak belakang dengan 41°", answer: "41" },
              { prompt: "Sudut yang bersebelahan dengan 41°", answer: "139" },
            ],
            hints: ["Berhadapan: sama besar.", "Bersebelahan pada satu garis lurus: jumlahnya 180°."],
            explanation: "Yang berhadapan sama: 41°. Yang bersebelahan berpelurus: 180 − 41 = 139°.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Tiga sudut mengelilingi satu titik: 120°, 100°, dan p°. Berapa p? ${DEG}`, answer: 140,
            hints: ["Sudut di sekeliling satu titik berjumlah 360°.", "360 − 220 = …"],
            explanation: "Sekeliling titik 360°: 360 − 120 − 100 = 140.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Berapa derajat sudut terkecil antara jarum jam dan jarum menit pada pukul 01.00? ${DEG}`, answer: 30,
            hints: ["Ada 12 angka dalam satu putaran 360°.", "360 : 12 = 30."],
            explanation: "Satu jarak angka = 360° : 12 = 30°. Dari 12 ke 1 ada satu jarak angka.",
          },
          {
            type: "STEPS", points: 1, prompt: `Dua sudut berpelurus besarnya x° dan (x + 20)°. ${DEG}`,
            steps: [
              { prompt: "Nilai x", answer: "80" },
              { prompt: "Sudut yang lebih besar", answer: "100" },
            ],
            hints: ["Berpelurus: jumlahnya 180.", "2x + 20 = 180. Kurangi 20 dulu."],
            explanation: "x + x + 20 = 180, jadi 2x = 160 dan x = 80. Sudut yang lebih besar 100°. Cek: 80 + 100 = 180.",
          },
        ],
      },
      check: {
        title: "Sesi 23 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Sudut 205° termasuk sudut…",
            options: ["refleks", "tumpul", "lurus", "lancip"], answer: "A",
            explanation: "Lebih dari 180° dan kurang dari 360°: refleks.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Berapa penyiku sudut 61°? ${DEG}`, answer: 29,
            explanation: "90 − 61 = 29.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Berapa pelurus sudut 99°? ${DEG}`, answer: 81,
            explanation: "180 − 99 = 81.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pasangan sudut mana yang saling berpenyiku?",
            options: ["25° dan 65°", "25° dan 155°", "45° dan 55°", "90° dan 90°"], answer: "A",
            explanation: "25 + 65 = 90. Pasangan 25° dan 155° berpelurus (jumlahnya 180°).",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua garis berpotongan. Salah satu sudutnya 128°. Berapa besar sudut yang bersebelahan dengannya? ${DEG}`, answer: 52,
            explanation: "Sudut bersebelahan pada satu garis lurus berpelurus: 180 − 128 = 52.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Berapa derajat sudut terkecil antara kedua jarum jam pada pukul 08.00? ${DEG}`, answer: 120,
            explanation: "Dari 8 ke 12 ada 4 jarak angka: 4 × 30° = 120°.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pada sudut ∠PQR, titik sudutnya adalah…",
            options: ["Q", "P", "R", "PR"], answer: "A",
            explanation: "Huruf tengah selalu titik sudutnya, jadi Q. Kaki sudutnya QP dan QR.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Sebuah kipas angin punya 6 baling-baling yang berjarak sama. Berapa sudut antara dua baling-baling yang berdekatan? ${DEG}`, answer: 60,
            explanation: "360 : 6 = 60.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sebuah sudut besarnya 2 kali pelurusnya. Berapa besar sudut itu? ${DEG}`, answer: 120,
            explanation: "Pelurus p, sudut 2p: 3p = 180, p = 60. Sudutnya 120°. Cek: 120 + 60 = 180.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Penyiku sebuah sudut 20° lebih besar daripada sudut itu. Berapa besar sudut itu? ${DEG}`, answer: 35,
            explanation: "x + (x + 20) = 90, jadi 2x = 70 dan x = 35. Penyikunya 55°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Dua sudut bertolak belakang besarnya (4a + 10)° dan (6a − 30)°. Berapa besar sudutnya? ${DEG}`, answer: 90,
            explanation: "Bertolak belakang sama besar: 4a + 10 = 6a − 30, jadi 2a = 40 dan a = 20. Sudutnya 4 × 20 + 10 = 90°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Empat sudut mengelilingi satu titik: x°, 2x°, 3x°, dan 90°. Berapa besar sudut yang terbesar? ${DEG}`, answer: 135,
            explanation: "x + 2x + 3x + 90 = 360, jadi 6x = 270 dan x = 45. Sudut terbesar 3x = 135°.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Dua garis berpotongan dan salah satu sudutnya 65°. Rani menghitung sudut-sudut lainnya. Di baris mana ia pertama kali salah?",
            lines: ["Sudut yang bertolak belakang dengan 65° besarnya 65°", "Sudut yang bersebelahan dengan 65° juga 65°", "Jumlah keempat sudut 65 + 65 + 65 + 65 = 260"],
            wrongIndex: 1, correction: "",
            explanation: "Sudut yang bersebelahan berpelurus, jadi 180 − 65 = 115°. Keempat sudut 65°, 115°, 65°, 115°, jumlahnya 360°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Pukul 05.00, berapa derajat sudut refleks (sudut yang besar) antara kedua jarum jam? ${DEG}`, answer: 210,
            explanation: "Sudut kecilnya 5 × 30° = 150°. Sudut refleksnya 360 − 150 = 210°.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] x adalah sudut lancip. Jumlah penyiku dan pelurus x adalah…",
            options: ["270 − 2x", "270", "90", "2x − 270"], answer: "A",
            explanation: "Penyiku 90 − x, pelurus 180 − x. Jumlahnya 270 − 2x. Cek x = 30: 60 + 150 = 210 = 270 − 60.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Pelurus sebuah sudut sama dengan 3 kali penyikunya. Berapa besar sudut itu? ${DEG}`, answer: 45,
            explanation: "180 − x = 3(90 − x) = 270 − 3x, jadi 2x = 90 dan x = 45. Cek: pelurus 135 = 3 × 45.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Berapa derajat sudut terkecil antara kedua jarum jam pada pukul 03.30? ${DEG}`, answer: 75,
            explanation: "Jarum menit di angka 6 (180° dari angka 12). Jarum jam di 90° + 30 × 0,5° = 105°. Selisihnya 180 − 105 = 75°.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Tiga garis lurus berpotongan di satu titik dan membentuk enam sudut. Dua sudut yang bersebelahan besarnya 50° dan 70°. Berapa sudut ketiga yang bersebelahan dengan keduanya, sehingga ketiganya membentuk setengah putaran? ${DEG}`, answer: 60,
            explanation: "Tiga sudut bersebelahan pada enam sudut itu membentuk garis lurus: 180 − 50 − 70 = 60.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Berapa derajat sudut terkecil antara kedua jarum jam pada pukul 06.20? ${DEG}`, answer: 70,
            explanation: "Jarum menit di angka 4: 120°. Jarum jam di 180° + 20 × 0,5° = 190°. Selisihnya 70°.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Sebuah sudut lebih besar daripada penyikunya, dan selisih keduanya 24°. Berapa besar sudut itu? ${DEG}`, answer: 57,
            explanation: "x − (90 − x) = 24, jadi 2x − 90 = 24 dan x = 57. Penyikunya 33°; selisihnya 24 ✓.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 24 ─────────────────────────────
    {
      lessonTitle: S24,
      warmup: {
        title: "Sesi 24 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua sudut sehadap pada dua garis sejajar selalu…",
            options: ["sama besar", "berjumlah 180°", "berjumlah 90°", "berselisih 90°"], answer: "A",
            hints: ["Bayangkan garis atas digeser turun sepanjang transversal.", "Sudutnya jatuh tepat di atas pasangannya."],
            explanation: "Sehadap: posisinya sama di kedua titik potong, dan besarnya sama.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua sudut dalam sepihak pada dua garis sejajar selalu…",
            options: ["berjumlah 180°", "sama besar", "berjumlah 360°", "berjumlah 90°"], answer: "A",
            hints: ["Sepihak = di sisi transversal yang sama.", "Ingat bentuk huruf U."],
            explanation: "Dalam sepihak (bentuk U) berjumlah 180°.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 4 dan sudut 6 adalah pasangan…",
            options: ["dalam berseberangan", "sehadap", "dalam sepihak", "luar sepihak"], answer: "A",
            hints: ["Apakah keduanya di antara kedua garis?", "Di sisi t yang sama atau berlawanan?"],
            explanation: "4 dan 6 sama-sama di antara kedua garis, di sisi t yang berlawanan: dalam berseberangan (bentuk Z).",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Dua garis sejajar dipotong transversal. Salah satu sudut sehadap besarnya 54°. Berapa pasangannya? ${DEG}`, answer: 54,
            hints: ["Sehadap: sama besar atau berjumlah 180°?", "Sehadap sama besar."],
            explanation: "Sehadap sama besar: 54°.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Dua garis sejajar dipotong transversal. Salah satu sudut dalam sepihak besarnya 54°. Berapa pasangannya? ${DEG}`, answer: 126,
            hints: ["Sepihak berjumlah 180°.", "180 − 54 = …"],
            explanation: "Dalam sepihak berjumlah 180°: 180 − 54 = 126.",
          },
          {
            type: "STEPS", points: 1, prompt: `Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Diketahui sudut 1 = 75°. ${DEG}`,
            steps: [
              { prompt: "Sudut 5", answer: "75" },
              { prompt: "Sudut 6", answer: "105" },
            ],
            hints: ["1 dan 5 di posisi yang sama.", "5 dan 6 bersebelahan pada satu garis."],
            explanation: "Sudut 5 sehadap dengan 1: 75°. Sudut 6 berpelurus dengan 5: 105°.",
          },
          {
            type: "STEPS", points: 1, prompt: `Dua sudut dalam berseberangan pada dua garis sejajar besarnya (2x + 20)° dan 80°. ${DEG}`,
            steps: [
              { prompt: "Nilai x", answer: "30" },
              { prompt: "Pelurus sudut 80° itu", answer: "100" },
            ],
            hints: ["Dalam berseberangan: sama besar.", "2x + 20 = 80, kurangi 20 dulu."],
            explanation: "Berseberangan sama besar: 2x + 20 = 80, jadi x = 30. Pelurusnya 180 − 80 = 100.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Sebuah transversal memotong garis a dan b. Sepasang sudut sehadapnya 70° dan 70°. Apa kesimpulannya?",
            options: ["a sejajar b", "a tegak lurus b", "a dan b pasti berpotongan", "tidak bisa disimpulkan"], answer: "A",
            hints: ["Hubungan sudut juga berlaku terbalik.", "Sehadap sama besar → …"],
            explanation: "Jika sepasang sehadap sama besar, kedua garis pasti sejajar.",
          },
        ],
      },
      check: {
        title: "Sesi 24 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 2 dan sudut 8 adalah pasangan…",
            options: ["luar berseberangan", "sehadap", "luar sepihak", "dalam berseberangan"], answer: "A",
            explanation: "2 dan 8 sama-sama di luar kedua garis, di sisi t yang berlawanan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 3 dan sudut 6 adalah pasangan…",
            options: ["dalam sepihak", "dalam berseberangan", "sehadap", "luar sepihak"], answer: "A",
            explanation: "3 dan 6 di antara kedua garis, di sisi kiri t: dalam sepihak.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 3 = 81°. Berapa sudut 5? ${DEG}`, answer: 81,
            explanation: "3 dan 5 dalam berseberangan, sama besar.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 4 = 112°. Berapa sudut 5? ${DEG}`, answer: 68,
            explanation: "4 dan 5 dalam sepihak: 180 − 112 = 68.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 7 = 44°. Berapa sudut 1? ${DEG}`, answer: 44,
            explanation: "1 dan 7 luar berseberangan, sama besar.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 2 = 139°. Berapa sudut 7? ${DEG}`, answer: 41,
            explanation: "2 dan 7 luar sepihak: 180 − 139 = 41.",
          },
          {
            type: "MULTI_SELECT", points: 1, prompt: "[Dasar] Pada dua garis sejajar yang dipotong transversal, pasangan mana yang SAMA BESAR? Pilih semua yang benar.",
            options: ["sehadap", "dalam berseberangan", "luar berseberangan", "dalam sepihak"], answer: ["A", "B", "C"],
            explanation: "Sehadap dan kedua jenis berseberangan sama besar. Dalam sepihak berjumlah 180°.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Ada berapa sudut yang besarnya sama dengan sudut 1, termasuk sudut 1 sendiri?", answer: 4,
            explanation: "Sudut 1, 3, 5, 7 sama besar; 2, 4, 6, 8 adalah pelurusnya.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Dua sudut luar berseberangan pada dua garis sejajar besarnya (7x − 12)° dan (4x + 24)°. Berapa besar sudutnya? ${DEG}`, answer: 72,
            explanation: "7x − 12 = 4x + 24, jadi 3x = 36 dan x = 12. Sudutnya 7 × 12 − 12 = 72°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Dua sudut luar sepihak pada dua garis sejajar besarnya (3p + 10)° dan (2p − 5)°. Berapa besar sudut yang lebih besar? ${DEG}`, answer: 115,
            explanation: "Luar sepihak berjumlah 180°: 5p + 5 = 180, jadi p = 35. Sudutnya 115° dan 65°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 1 = (x + 30)° dan sudut 6 = (2x + 15)°. Berapa nilai x?", answer: 45,
            explanation: "Sudut 5 = sudut 1 (sehadap), dan 5 berpelurus dengan 6: (x + 30) + (2x + 15) = 180, jadi 3x = 135 dan x = 45.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Dua sudut dalam sepihak pada dua garis sejajar besarnya (4y)° dan (y + 30)°. Dimas menghitung y. Di baris mana ia pertama kali salah?",
            lines: ["Dalam sepihak sama besar, jadi 4y = y + 30", "3y = 30", "y = 10, sudutnya 40° dan 40°"],
            wrongIndex: 0, correction: "",
            explanation: "Dalam sepihak berjumlah 180°: 4y + y + 30 = 180, jadi 5y = 150 dan y = 30. Sudutnya 120° dan 60°.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Sebuah transversal memotong garis p dan q. Sepasang sudut dalam sepihaknya 104° dan 76°. Apa kesimpulannya?",
            options: ["p sejajar q", "p tidak sejajar q", "p tegak lurus q", "tidak bisa disimpulkan"], answer: "A",
            explanation: "104 + 76 = 180, jadi kedua garis pasti sejajar.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Titik X berada di antara dua garis sejajar dan dihubungkan ke keduanya (bentuk zig-zag). Sudut lancip di garis atas 28° dan di garis bawah 51°. Berapa sudut di X? ${DEG}`, answer: 79,
            explanation: "Garis bantu sejajar melalui X membagi sudut di X menjadi dua sudut dalam berseberangan: 28 + 51 = 79.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 4 = 72°. Berapa sudut 1? ${DEG}`, answer: 108,
            explanation: "4 dan 1 berpelurus di titik potong atas: 180 − 72 = 108.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Titik X di antara dua garis sejajar dihubungkan ke keduanya (zig-zag). Sudut yang menghadap ke X adalah sudut tumpul: 145° di garis atas dan 150° di garis bawah. Berapa sudut di X? ${DEG}`, answer: 65,
            explanation: "Pelurusnya 35° dan 30°. Dengan garis bantu sejajar, sudut di X = 35 + 30 = 65.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 1 besarnya 4 kali sudut 2. Berapa sudut 5? ${DEG}`, answer: 144,
            explanation: "1 + 2 = 180 dan 1 = 4 × 2, jadi 5 × sudut 2 = 180, sudut 2 = 36 dan sudut 1 = 144. Sudut 5 sehadap dengan 1: 144°.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Sudut 3 = (5a)° dan sudut 8 = (3a + 20)°. Berapa sudut 3? ${DEG}`, answer: 100,
            explanation: "Sudut 3 sama dengan sudut 5 (berseberangan), dan 5 berpelurus dengan 8: 5a + 3a + 20 = 180, jadi a = 20. Sudut 3 = 100°.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Garis t memotong garis a dan b. Di garis a, sudut kanan atasnya 70°. Di garis b, sudut kiri atasnya 115°. Apakah a sejajar b?",
            options: ["Tidak, karena sudut kanan atas di b adalah 65°, bukan 70°", "Ya, karena 70 + 115 kira-kira 180", "Ya, karena sudutnya berbeda kurang dari 10°", "Tidak bisa ditentukan tanpa gambar"], answer: "A",
            explanation: "Di b, sudut kanan atas adalah pelurus 115°, yaitu 65°. Sehadap 70° ≠ 65°, jadi a tidak sejajar b.",
          },
          {
            type: "MULTI_SELECT", points: 3, prompt: "[Tantangan] Dua garis sejajar ℓ dan m dipotong garis t. Di titik potong atas ada sudut 1 (kanan atas), 2 (kiri atas), 3 (kiri bawah), 4 (kanan bawah); di titik potong bawah ada sudut 5–8 dengan urutan yang sama. Ternyata sudut 2 sama besar dengan sudut 3. Pernyataan mana yang benar? Pilih semua yang benar.",
            options: ["Kedelapan sudut besarnya 90°", "t tegak lurus ℓ", "ℓ tidak sejajar m", "sudut 5 = 45°"], answer: ["A", "B"],
            explanation: "2 dan 3 berpelurus, jadi masing-masing 90°. Semua sudut 90° dan t tegak lurus kedua garis; ℓ tetap sejajar m.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 25 ─────────────────────────────
    {
      lessonTitle: S25,
      warmup: {
        title: "Sesi 25 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: `Dua sudut sebuah segitiga 70° dan 45°. Berapa sudut ketiga? ${DEG}`, answer: 65,
            hints: ["Jumlah sudut segitiga 180°.", "180 − 115 = …"],
            explanation: "180 − 70 − 45 = 65.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Segitiga siku-siku punya satu sudut lancip 27°. Berapa sudut lancip yang lain? ${DEG}`, answer: 63,
            hints: ["Sudut siku-siku sudah 90°.", "Sisa 90° untuk dua sudut lancip."],
            explanation: "Dua sudut lancip segitiga siku-siku berpenyiku: 90 − 27 = 63.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Berapa besar setiap sudut segitiga sama sisi? ${DEG}`, answer: 60,
            hints: ["Ketiga sudutnya sama.", "Bagi 180 dengan 3."],
            explanation: "180 : 3 = 60.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Sudut alas sebuah segitiga sama kaki 72°. Berapa sudut puncaknya? ${DEG}`, answer: 36,
            hints: ["Pada segitiga sama kaki, kedua sudut alas sama.", "180 − 144 = …"],
            explanation: "Kedua sudut alas 72°: 180 − 72 − 72 = 36.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Dua sudut dalam sebuah segitiga 38° dan 57°. Berapa sudut luar di titik sudut ketiga? ${DEG}`, answer: 95,
            hints: ["Sudut luar sama dengan jumlah dua sudut dalam yang jauh.", "Tidak perlu mencari sudut ketiga dulu."],
            explanation: "Sudut luar = jumlah dua sudut dalam yang tidak bersebelahan: 38 + 57 = 95.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Tiga sudut sebuah segi empat 90°, 90°, dan 120°. Berapa sudut keempat? ${DEG}`, answer: 60,
            hints: ["Segi empat = dua segitiga.", "360 − 300 = …"],
            explanation: "Jumlah sudut segi empat 360°: 360 − 300 = 60.",
          },
          {
            type: "STEPS", points: 1, prompt: `Satu sudut sebuah jajargenjang 75°. ${DEG}`,
            steps: [
              { prompt: "Sudut yang berhadapan dengannya", answer: "75" },
              { prompt: "Sudut yang bersebelahan dengannya", answer: "105" },
            ],
            hints: ["Sudut berhadapan pada jajargenjang sama besar.", "Sudut bersebelahan adalah sudut dalam sepihak."],
            explanation: "Berhadapan sama besar; bersebelahan berjumlah 180°.",
          },
          {
            type: "STEPS", points: 1, prompt: `Sudut-sudut sebuah segitiga adalah x°, x°, dan 2x°. ${DEG}`,
            steps: [
              { prompt: "Nilai x", answer: "45" },
              { prompt: "Sudut terbesar", answer: "90" },
            ],
            hints: ["Jumlahkan ketiga sudut.", "x + x + 2x = 4x."],
            explanation: "4x = 180, jadi x = 45 dan sudut terbesar 90°: segitiga siku-siku sama kaki.",
          },
        ],
      },
      check: {
        title: "Sesi 25 — Uji pemahaman",
        questions: byTier([
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua sudut segitiga 81° dan 44°. Berapa sudut ketiga? ${DEG}`, answer: 55,
            explanation: "180 − 81 − 44 = 55.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Segitiga siku-siku punya sudut lancip 61°. Berapa sudut lancip yang lain? ${DEG}`, answer: 29,
            explanation: "90 − 61 = 29.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Sudut puncak segitiga sama kaki 80°. Berapa setiap sudut alasnya? ${DEG}`, answer: 50,
            explanation: "(180 − 80) : 2 = 50.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Dua sudut dalam segitiga 52° dan 73°. Berapa sudut luar di titik sudut ketiga? ${DEG}`, answer: 125,
            explanation: "52 + 73 = 125.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Tiga sudut segi empat 75°, 105°, dan 100°. Berapa sudut keempat? ${DEG}`, answer: 80,
            explanation: "360 − 280 = 80.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Segitiga dengan sudut 30°, 50°, dan 100° termasuk segitiga…",
            options: ["tumpul", "lancip", "siku-siku", "sama sisi"], answer: "A",
            explanation: "Ada satu sudut tumpul (100°).",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Manakah yang TIDAK mungkin menjadi ketiga sudut sebuah segitiga?",
            options: ["50°, 60°, 80°", "40°, 60°, 80°", "90°, 45°, 45°", "20°, 20°, 140°"], answer: "A",
            explanation: "50 + 60 + 80 = 190, bukan 180.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Satu sudut jajargenjang 124°. Berapa sudut yang bersebelahan dengannya? ${DEG}`, answer: 56,
            explanation: "Sudut bersebelahan pada jajargenjang berjumlah 180°: 180 − 124 = 56.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sudut-sudut sebuah segitiga berbanding 1 : 2 : 6. Berapa sudut terbesar? ${DEG}`, answer: 120,
            explanation: "k + 2k + 6k = 180, jadi k = 20. Sudut terbesar 6k = 120.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sudut luar sebuah segitiga 110°. Salah satu sudut dalam yang tidak bersebelahan dengannya 46°. Berapa sudut dalam jauh yang lain? ${DEG}`, answer: 64,
            explanation: "110 − 46 = 64.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sudut-sudut sebuah segitiga (x + 10)°, (2x)°, dan (3x − 10)°. Berapa sudut terbesar? ${DEG}`, answer: 80,
            explanation: "6x = 180, jadi x = 30. Sudutnya 40°, 60°, 80°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sudut alas sebuah segitiga sama kaki 2 kali sudut puncaknya. Berapa sudut puncaknya? ${DEG}`, answer: 36,
            explanation: "p + 2p + 2p = 180, jadi p = 36. Sudut alas 72°.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Sudut puncak segitiga sama kaki 30°. Nia menghitung sudut alasnya. Di baris mana ia pertama kali salah?",
            lines: ["Jumlah sudut segitiga 180°", "Sudut alas sama dengan sudut puncak, yaitu 30°", "Sudut ketiga 180 − 30 − 30 = 120°"],
            wrongIndex: 1, correction: "",
            explanation: "Yang sama adalah kedua sudut alas: (180 − 30) : 2 = 75°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sudut-sudut sebuah segi empat x°, 2x°, 3x°, dan 4x°. Berapa sudut terbesar? ${DEG}`, answer: 144,
            explanation: "10x = 360, jadi x = 36. Sudut terbesar 4x = 144.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Sebuah layang-layang punya dua sudut samping yang sama, masing-masing 110°. Sudut atasnya 60°. Berapa sudut bawahnya? ${DEG}`, answer: 80,
            explanation: "360 − 110 − 110 − 60 = 80.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Berapa jumlah sudut dalam sebuah segi enam? ${DEG}`, answer: 720,
            explanation: "Dari satu titik sudut, diagonal membagi segi enam menjadi 4 segitiga: 4 × 180 = 720.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Berapa besar setiap sudut dalam segi enam beraturan? ${DEG}`, answer: 120,
            explanation: "720 : 6 = 120.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Pada segitiga ABC, sudut luar di A, di B, dan di C (satu di setiap titik sudut) dijumlahkan. Berapa hasilnya? ${DEG}`, answer: 360,
            explanation: "Setiap sudut luar = 180 − sudut dalam. Jumlahnya 3 × 180 − 180 = 360.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Segitiga ABC sama kaki dengan AB = AC dan sudut A = 40°. Garis bagi sudut B (membagi sudut B menjadi dua sama besar) memotong AC di D. Berapa sudut BDC? ${DEG}`, answer: 75,
            explanation: "Sudut B = C = 70°. Sudut DBC = 35°. Pada segitiga BDC: 180 − 35 − 70 = 75.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Mengapa segitiga tidak mungkin punya dua sudut siku-siku?",
            options: ["Dua sudut 90° saja sudah 180°, jadi sudut ketiga 0° dan tidak ada segitiga", "Karena sisi-sisinya harus sama panjang", "Karena sudut siku-siku hanya ada pada persegi", "Sebenarnya mungkin, asalkan sisinya panjang"], answer: "A",
            explanation: "90 + 90 = 180, sisa 0° untuk sudut ketiga: kedua sisi tegak akan sejajar dan tidak pernah bertemu.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 26 ─────────────────────────────
    {
      lessonTitle: S26,
      warmup: {
        title: "Sesi 26 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua bangun sebangun jika…",
            options: ["sudut bersesuaian sama besar dan sisi bersesuaian sebanding", "kelilingnya sama", "luasnya sama", "sisinya sama panjang"], answer: "A",
            hints: ["Ada dua syarat.", "Satu tentang sudut, satu tentang sisi."],
            explanation: "Dua syarat: sudut bersesuaian sama besar DAN sisi bersesuaian sebanding.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Persegi panjang 2 × 3 diperbesar menjadi sebangun. Manakah ukuran yang benar?",
            options: ["4 × 6", "4 × 5", "5 × 6", "3 × 4"], answer: "A",
            hints: ["Setiap sisi dikali bilangan yang sama.", "2 → 4 berarti dikali 2."],
            explanation: "Kedua sisi dikali 2: 4 × 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Persegi bersisi 4 cm diperbesar menjadi persegi bersisi 12 cm. Berapa faktor skalanya?", answer: 3,
            hints: ["Faktor skala = sisi baru : sisi asal.", "12 : 4 = …"],
            explanation: "k = 12 : 4 = 3.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Persegi panjang 5 × 8 sebangun dengan persegi panjang yang sisi pendeknya 10. Berapa sisi panjangnya?", answer: 16,
            hints: ["Cari faktor skala dari sisi pendek.", "Kalikan sisi panjang dengan faktor itu."],
            explanation: "k = 10 : 5 = 2, jadi 8 × 2 = 16.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Persegi bersisi 6 dan persegi panjang 6 × 9. Apakah sebangun?",
            options: ["Tidak, sisinya tidak sebanding", "Ya, sudutnya sama", "Ya, ada sisi yang sama", "Tidak, sudutnya berbeda"], answer: "A",
            hints: ["Periksa kedua syarat.", "Hitung hasil bagi kedua pasang sisi."],
            explanation: "Semua sudut 90°, tetapi 6/6 = 1 sedangkan 9/6 = 1,5.",
          },
          {
            type: "STEPS", points: 1, prompt: "Segitiga PQR sebangun dengan segitiga STU. PQ = 3, QR = 5, dan ST = 6.",
            steps: [
              { prompt: "Faktor skala dari PQR ke STU", answer: "2" },
              { prompt: "Panjang TU", answer: "10" },
            ],
            hints: ["PQ bersesuaian dengan ST.", "QR bersesuaian dengan TU."],
            explanation: "k = 6 : 3 = 2. TU bersesuaian dengan QR: 5 × 2 = 10.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua bangun yang sebangun dan ukurannya sama disebut…",
            options: ["kongruen", "simetris", "sejajar", "sama kaki"], answer: "A",
            hints: ["Faktor skalanya 1.", "Bisa ditumpuk tepat menutupi."],
            explanation: "Kongruen = sebangun dengan faktor skala 1.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Persegi panjang 12 × 18 diperkecil menjadi sebangun dengan sisi pendek 4. Berapa sisi panjangnya?", answer: 6,
            hints: ["Faktor skalanya kurang dari 1.", "18 dibagi 3."],
            explanation: "k = 4 : 12 = 1/3, jadi 18 : 3 = 6.",
          },
        ],
      },
      check: {
        title: "Sesi 26 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Manakah pasangan persegi panjang yang sebangun?",
            options: ["3 × 4 dan 9 × 12", "3 × 4 dan 5 × 6", "3 × 4 dan 6 × 7", "3 × 4 dan 4 × 5"], answer: "A",
            explanation: "9/3 = 12/4 = 3.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Persegi bersisi 2 cm diperbesar menjadi 9 cm. Berapa faktor skalanya? ${DEC}`, answer: 4.5,
            explanation: "9 : 2 = 4,5.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Persegi panjang 4 × 7 sebangun dengan persegi panjang yang sisi pendeknya 12. Berapa sisi panjangnya?", answer: 21,
            explanation: "k = 3, jadi 7 × 3 = 21.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Segitiga bersisi 6, 8, 10 diperkecil dengan faktor skala 0,5. Berapa sisi terpanjang segitiga baru?", answer: 5,
            explanation: "10 × 0,5 = 5.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pasangan bangun mana yang SELALU sebangun?",
            options: ["dua persegi", "dua persegi panjang", "dua segitiga siku-siku", "dua belah ketupat"], answer: "A",
            explanation: "Dua persegi hanya bisa berbeda ukuran; bangun lain bisa berbeda bentuk.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Belah ketupat bersisi 4 dengan sudut 50° dan persegi bersisi 8. Apakah sebangun?",
            options: ["Tidak, sudutnya berbeda", "Ya, sisinya sebanding", "Ya, keduanya segi empat", "Tidak, sisinya tidak sebanding"], answer: "A",
            explanation: "Sisinya sebanding (k = 2), tetapi sudutnya 50° dan 90°.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Segi empat ABCD sebangun dengan PQRS. Sudut B = 75°. Berapa sudut Q? ${DEG}`, answer: 75,
            explanation: "Sudut bersesuaian sama besar.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Persegi panjang 15 × 25 diperkecil dengan faktor skala 1/5. Berapa sisi panjangnya sekarang?", answer: 5,
            explanation: "25 : 5 = 5.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Segitiga ABC sebangun dengan DEF. AB = 8, BC = 12, AC = 10, DE = 6. Berapa EF?", answer: 9,
            explanation: "k = 6/8 = 0,75. EF = 12 × 0,75 = 9.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Segitiga ABC sebangun dengan DEF. AB = 8, BC = 12, AC = 10, DE = 6. Berapa DF? ${DEC}`, answer: 7.5,
            explanation: "DF = 10 × 0,75 = 7,5.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Persegi panjang 9 × 6 sebangun dengan persegi panjang yang panjangnya 15. Berapa lebarnya?", answer: 10,
            explanation: "15/9 = ℓ/6, jadi 9ℓ = 90 dan ℓ = 10.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Persegi panjang 4 × 6 diperbesar menjadi sebangun dengan panjang 9. Tono menghitung lebarnya. Di baris mana ia pertama kali salah?",
            lines: ["Panjang bertambah 9 − 6 = 3", "Jadi lebar juga ditambah 3: 4 + 3 = 7", "Ukuran barunya 7 × 9"],
            wrongIndex: 0, correction: "",
            explanation: "Diperbesar berarti dikali, bukan ditambah. k = 9/6 = 1,5, lebar 4 × 1,5 = 6.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Persegi panjang 6 × 10 dan 9 × 15. Manakah pernyataan yang benar?",
            options: ["Sebangun dengan faktor skala 1,5", "Sebangun dengan faktor skala 3", "Tidak sebangun", "Kongruen"], answer: "A",
            explanation: "9/6 = 15/10 = 1,5.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Sebuah poster 40 cm × 60 cm dicetak ulang sebangun sebagai kartu yang sisi pendeknya 10 cm. Berapa sisi panjang kartu?", answer: 15,
            explanation: "k = 10/40 = 1/4, jadi 60 : 4 = 15.",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Persegi panjang A berukuran 2 × 5. Manakah yang sebangun dengan A? Pilih semua yang benar.",
            options: ["6 × 15", "4 × 10", "3 × 6", "5 × 12"], answer: ["A", "B"],
            explanation: "6/2 = 15/5 = 3 dan 4/2 = 10/5 = 2. Yang lain: 6/3 ≠ 5/2, 12/5 ≠ 5/2.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Persegi panjang 4 × 5 diperbesar dengan faktor skala 3. Berapa kali lipat luasnya?", answer: 9,
            explanation: "Luas 20 menjadi 12 × 15 = 180: 9 kali (3 × 3).",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Persegi panjang 2 × 7 diperbesar dengan faktor skala 4. Berapa keliling persegi panjang baru?", answer: 72,
            explanation: "Ukuran baru 8 × 28, keliling 2 × (8 + 28) = 72 (atau 18 × 4).",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Dua persegi sebangun. Luasnya 9 cm² dan 49 cm². Berapa faktor skala dari yang kecil ke yang besar? Bulatkan sampai dua angka di belakang koma. ${DEC}`, answer: 2.33,
            explanation: "Sisinya 3 dan 7, jadi k = 7/3 ≈ 2,33.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Setiap sisi sebuah persegi panjang 6 × 8 ditambah 2 cm. Apakah hasilnya sebangun dengan semula?",
            options: ["Tidak, karena 8/6 ≠ 10/8", "Ya, karena semua sisi ditambah sama", "Ya, karena sudutnya tetap 90°", "Tidak, karena sudutnya berubah"], answer: "A",
            explanation: "Hasilnya 8 × 10: 8/6 ≈ 1,33 tetapi 10/8 = 1,25. Menambah merusak perbandingan.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Sebuah persegi panjang dan perbesarannya sebangun. Sisi pendek dan sisi panjang aslinya 3 dan 5; keliling perbesarannya 48. Berapa sisi panjang perbesarannya?", answer: 15,
            explanation: "Keliling asli 16, jadi k = 48/16 = 3. Sisi panjang 5 × 3 = 15.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 27 ─────────────────────────────
    {
      lessonTitle: S27,
      warmup: {
        title: "Sesi 27 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua segitiga pasti sebangun jika…",
            options: ["dua sudutnya sama besar", "satu sisinya sama panjang", "kelilingnya sama", "satu sudutnya sama besar"], answer: "A",
            hints: ["Berapa sudut yang perlu sama?", "Sudut ketiga adalah sisa dari 180°."],
            explanation: "Dua sudut sama → sudut ketiga ikut sama → sebangun.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Segitiga pertama bersudut 35° dan 80°. Segitiga kedua sebangun dengannya dan punya sudut 35°. Berapa sudut terbesar segitiga kedua? ${DEG}`, answer: 80,
            hints: ["Hitung sudut ketiga segitiga pertama.", "Sudut bersesuaian sama besar."],
            explanation: "Sudut segitiga pertama 35°, 80°, 65°. Segitiga sebangun punya sudut yang sama.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Segitiga bersisi 3, 5, 6 dan segitiga bersisi 9, 15, 18. Sebangun?",
            options: ["Ya, faktor skala 3", "Ya, faktor skala 2", "Tidak", "Kongruen"], answer: "A",
            hints: ["Urutkan sisi, lalu bagi.", "Apakah ketiga hasil baginya sama?"],
            explanation: "9/3 = 15/5 = 18/6 = 3.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. AD = 2, AB = 6, DE = 3. Berapa BC?", answer: 9,
            hints: ["Bandingkan dengan sisi segitiga besar AB.", "k = 6 : 2."],
            explanation: "k = AB/AD = 3, jadi BC = 3 × 3 = 9.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. AD = 5, DB = 5, DE = 4. Berapa BC?", answer: 8,
            hints: ["AB = AD + DB.", "k = 10 : 5."],
            explanation: "AB = 10, k = 2, BC = 8.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Segmen AE dan BD berpotongan di C, dengan AB sejajar DE (bentuk dasi kupu-kupu). AC = 2, CE = 6, AB = 3. Berapa DE?", answer: 9,
            hints: ["AC bersesuaian dengan CE.", "AB bersesuaian dengan DE."],
            explanation: "k = CE/AC = 3, DE = 3 × 3 = 9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Segitiga ABC sebangun dengan PQR (ditulis △ABC ∼ △PQR). Sisi AC bersesuaian dengan…",
            options: ["PR", "PQ", "QR", "RQ"], answer: "A",
            hints: ["Ikuti urutan huruf.", "Huruf pertama dan ketiga."],
            explanation: "A ↔ P dan C ↔ R, jadi AC ↔ PR.",
          },
          {
            type: "STEPS", points: 1, prompt: "Segitiga bersisi 4, 5, 7 sebangun dengan segitiga yang sisi terpendeknya 8.",
            steps: [
              { prompt: "Faktor skala", answer: "2" },
              { prompt: "Sisi terpanjang segitiga kedua", answer: "14" },
            ],
            hints: ["Terpendek berpasangan dengan terpendek.", "Kalikan 7 dengan faktor skala."],
            explanation: "k = 8/4 = 2. Sisi terpanjang 7 × 2 = 14.",
          },
        ],
      },
      check: {
        title: "Sesi 27 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Segitiga bersudut 30° dan 70°, dan segitiga bersudut 70° dan 80°. Sebangun?",
            options: ["Ya, sudutnya 30, 70, 80 pada keduanya", "Tidak, sudutnya berbeda", "Tidak bisa ditentukan tanpa sisi", "Ya, tetapi hanya jika sisinya sama"], answer: "A",
            explanation: "Sudut ketiga: 80° dan 30°. Sudut-sudutnya sama: sebangun.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Segitiga bersudut 55° dan 60°, dan segitiga bersudut 55° dan 70°. Sebangun?",
            options: ["Tidak", "Ya", "Ya, kongruen", "Tidak bisa ditentukan"], answer: "A",
            explanation: "Sudut ketiga 65° dan 55°: 55, 60, 65 dan 55, 55, 70. Tidak sama.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Segitiga bersisi 2, 3, 4 dan segitiga bersisi 6, 8, 4. Sebangun?",
            options: ["Ya, faktor skala 2", "Tidak", "Ya, faktor skala 3", "Ya, faktor skala 4"], answer: "A",
            explanation: "Urutkan: 4, 6, 8. Hasil bagi 2, 2, 2.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. AD = 4, AB = 12, DE = 5. Berapa BC?", answer: 15,
            explanation: "k = 3, BC = 15.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. AD = 3, DB = 6, DE = 2. Berapa BC?", answer: 6,
            explanation: "AB = 9, k = 3, BC = 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Segmen AE dan BD berpotongan di C, dengan AB sejajar DE (bentuk dasi kupu-kupu). AC = 5, CE = 10, AB = 4. Berapa DE?", answer: 8,
            explanation: "k = 2, DE = 8.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Segitiga bersisi 6, 9, 12 sebangun dengan segitiga yang sisi terpanjangnya 8. Berapa sisi terpendeknya?", answer: 4,
            explanation: "k = 8/12 = 2/3, jadi 6 × 2/3 = 4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] △KLM ∼ △XYZ. Sudut L = 72°. Sudut mana yang juga 72°?",
            options: ["sudut Y", "sudut X", "sudut Z", "tidak ada"], answer: "A",
            explanation: "L ↔ Y (huruf kedua).",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. DE = 4, BC = 10, AD = 6. Berapa AB?", answer: 15,
            explanation: "k = 10/4 = 2,5, AB = 6 × 2,5 = 15.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. DE = 4, BC = 10, AD = 6. Berapa DB?", answer: 9,
            explanation: "AB = 15, DB = 15 − 6 = 9.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Segmen AE dan BD berpotongan di C, dengan AB sejajar DE (bentuk dasi kupu-kupu). AB = 6, DE = 9, CE = 4,5. Berapa AC?", answer: 3,
            explanation: "k = 9/6 = 1,5, AC = 4,5 : 1,5 = 3.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. AD = 2, DB = 4, DE = 3. Rina mencari BC. Di baris mana ia pertama kali salah?",
            lines: ["Faktor skala = DB/AD = 4/2 = 2", "BC = 3 × 2 = 6", "Jadi BC = 6"],
            wrongIndex: 0, correction: "",
            explanation: "Segitiga besar memakai AB = 2 + 4 = 6, jadi k = 6/2 = 3 dan BC = 9.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] △PQR ∼ △STU. PQ = 6, QR = 8, PR = 10, dan SU = 15. Berapa TU?", answer: 12,
            explanation: "PR ↔ SU: k = 15/10 = 1,5. QR ↔ TU: 8 × 1,5 = 12.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] △ABC punya sudut A = 40° dan B = 65°. △DEF punya sudut E = 40° dan F = 65°. Sisi BC = 9 dan sisi DF = 6. Faktor skala dari ABC ke DEF berapa? Tulis dalam desimal, dibulatkan dua angka di belakang koma. ${DEC}`, answer: 0.67,
            explanation: "A ↔ E, B ↔ F, C ↔ D. BC (di depan A) ↔ FD (di depan E). k = 6/9 ≈ 0,67.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Manakah yang PASTI sebangun?",
            options: ["dua segitiga sama sisi", "dua segitiga sama kaki", "dua segitiga siku-siku", "dua segitiga tumpul"], answer: "A",
            explanation: "Segitiga sama sisi selalu bersudut 60°, 60°, 60°.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Segitiga siku-siku ABC dengan sudut siku-siku di C. Sisi AC = 6, BC = 8, AB = 10. Garis tinggi dari C memotong AB di D. △ACD sebangun dengan △ABC. Berapa AD? ${DEC}`, answer: 3.6,
            explanation: "△ACD ∼ △ABC (sudut A bersama, sudut siku-siku). AD/AC = AC/AB, jadi AD = 36/10 = 3,6.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Pada segitiga ABC, titik D di AB dan titik E di AC, dengan DE sejajar BC. Perbandingan AD : DB = 2 : 3 dan BC = 20. Berapa DE?", answer: 8,
            explanation: "AD : AB = 2 : 5, jadi DE = 20 × 2/5 = 8.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Segitiga bersisi 5, 7, 9 sebangun dengan segitiga yang kelilingnya 63. Berapa sisi terpanjang segitiga kedua?", answer: 27,
            explanation: "Keliling asal 21, k = 3, sisi terpanjang 27.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Dua segitiga siku-siku masing-masing punya satu sudut 25°. Apakah pasti sebangun?",
            options: ["Ya, sudutnya 90°, 25°, 65° pada keduanya", "Tidak, sisinya bisa berbeda", "Hanya jika sisi miringnya sama", "Hanya jika keduanya sama kaki"], answer: "A",
            explanation: "Dua sudut sama (90° dan 25°), jadi sebangun.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Segmen AE dan BD berpotongan di C, dengan AB sejajar DE (bentuk dasi kupu-kupu). AC = 3, CE = 7, dan AB + DE = 15. Berapa DE? ${DEC}`, answer: 10.5,
            explanation: "DE = AB × 7/3. AB + 7AB/3 = 10AB/3 = 15, jadi AB = 4,5 dan DE = 10,5.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 28 ─────────────────────────────
    {
      lessonTitle: S28,
      warmup: {
        title: "Sesi 28 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: "Pada saat yang sama, tongkat 2 m berbayangan 3 m dan sebuah tiang berbayangan 15 m. Berapa tinggi tiang (meter)?", answer: 10,
            hints: ["Tinggi : bayangan sama untuk semua benda.", "t/15 = 2/3."],
            explanation: "Tinggi : bayangan = 2 : 3. Tiang = 15 × 2/3 = 10.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Mengapa bayangan tongkat dan bayangan tiang harus diukur pada saat yang sama?",
            options: ["Sudut sinar matahari berubah sepanjang hari", "Tongkat bisa memanjang", "Tanahnya bisa miring", "Supaya cepat selesai"], answer: "A",
            hints: ["Apa yang berubah dari pagi ke sore?", "Sudut sinar dengan tanah."],
            explanation: "Segitiganya sebangun hanya jika sudut sinarnya sama.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Mata setinggi 1,5 m, jarak ke cermin 3 m, jarak cermin ke tiang 12 m. Berapa tinggi tiang (meter)?", answer: 6,
            hints: ["Pakai jarak dari cermin.", "Perbandingan tinggi : jarak sama."],
            explanation: "t/12 = 1,5/3, jadi t = 12 × 0,5 = 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Cara pasak di tepi sungai: AB = 24 m, BC = 4 m, CD = 3 m. Berapa lebar sungai (meter)?", answer: 18,
            hints: ["Segitiga PAB sebangun dengan DCB.", "Faktor skala = 24 : 4."],
            explanation: "AB/BC = 6, lebar = 3 × 6 = 18.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Apa keluaran print(sorted([8, 3, 5]))?",
            options: ["[3, 5, 8]", "[8, 5, 3]", "[8, 3, 5]", "3 5 8"], answer: "A",
            hints: ["sorted = mengurutkan.", "Urutan naik."],
            explanation: "sorted mengurutkan dari terkecil ke terbesar dan menghasilkan daftar.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Fungsi sebangun dari PDF dijalankan: print(sebangun([2, 2, 3], [4, 4, 6])). Apa keluarannya?",
            options: ["True", "False", "2", "Error"], answer: "A",
            hints: ["Cek perkalian silang.", "Faktor skalanya 2."],
            explanation: "Urut: 2, 2, 3 dan 4, 4, 6. 4 × 2 = 4 × 2 dan 4 × 3 = 6 × 2: True.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bagaimana menulis satu setengah di Python?",
            options: ["1.5", "1,5", "1 1/2", "1:5"], answer: "A",
            hints: ["Python berbahasa Inggris.", "Pemisah desimalnya titik."],
            explanation: "Python memakai titik untuk desimal. Koma memisahkan dua nilai.",
          },
          {
            type: "STEPS", points: 1, prompt: "Pada saat yang sama, tongkat 1 m berbayangan 0,5 m.",
            steps: [
              { prompt: "Tinggi pohon yang bayangannya 4 m", answer: "8" },
              { prompt: "Panjang bayangan gedung setinggi 20 m", answer: "10" },
            ],
            hints: ["Tinggi : bayangan = 1 : 0,5 = 2 : 1.", "Tinggi dua kali bayangan."],
            explanation: "Tinggi = 2 × bayangan. Pohon 8 m; bayangan gedung 20 : 2 = 10 m.",
          },
        ],
      },
      check: {
        title: "Sesi 28 — Uji pemahaman",
        questions: byTier([
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Pada saat yang sama, tongkat 1 m berbayangan 1,2 m dan sebuah tiang berbayangan 9 m. Berapa tinggi tiang (meter)? ${DEC}`, answer: 7.5,
            explanation: "t = 9 : 1,2 = 7,5.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Sebuah menara setinggi 40 m berbayangan 25 m. Pada saat yang sama, berapa panjang bayangan tongkat 2 m (meter)? ${DEC}`, answer: 1.25,
            explanation: "Bayangan : tinggi = 25 : 40 = 0,625. 2 × 0,625 = 1,25.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Mata setinggi 1,4 m, jarak ke cermin 2 m, jarak cermin ke pohon 15 m. Berapa tinggi pohon (meter)? ${DEC}`, answer: 10.5,
            explanation: "15 × 1,4/2 = 10,5.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Cara pasak: AB = 40 m, BC = 8 m, CD = 7 m. Berapa lebar sungai (meter)?", answer: 35,
            explanation: "40/8 = 5, lebar = 7 × 5 = 35.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pada cara cermin, dua segitiga siku-siku sebangun karena…",
            options: ["sudut datang sama dengan sudut pantul", "cerminnya datar dan bersih", "jaraknya sama", "matanya setinggi cermin"], answer: "A",
            explanation: "Sudut datang = sudut pantul, plus siku-siku: dua sudut sama.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Apa keluaran print(sorted([12, 5, 13]))?",
            options: ["[5, 12, 13]", "[13, 12, 5]", "[12, 5, 13]", "5"], answer: "A",
            explanation: "sorted mengurutkan naik.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Fungsi sebangun dari PDF: print(sebangun([1, 2, 2], [3, 6, 6])). Apa keluarannya?",
            options: ["True", "False", "3", "Error"], answer: "A",
            explanation: "Faktor skala 3 untuk ketiga sisi.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Fungsi sebangun dari PDF: print(sebangun([2, 4, 5], [4, 8, 9])). Apa keluarannya?",
            options: ["False", "True", "2", "Error"], answer: "A",
            explanation: "4 × 4 = 8 × 2, tetapi 4 × 5 = 20 ≠ 9 × 2 = 18.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Pada saat yang sama, bayanganmu (tinggimu 1,6 m) 2 m dan bayangan sebuah gedung 30 m. Berapa tinggi gedung (meter)?", answer: 24,
            explanation: "30 × 1,6/2 = 24.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Pukul 09.00, tongkat 1 m berbayangan 1,5 m dan bayangan pohon 6 m. Berapa panjang bayangan pohon itu pukul 11.00, saat tongkat yang sama berbayangan 0,5 m?", answer: 2,
            explanation: "Tinggi pohon 6 : 1,5 = 4 m. Pukul 11.00 bayangannya 4 × 0,5 = 2 m.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Cara cermin: tinggi pohon 9 m, matamu 1,5 m di atas tanah, dan cermin 18 m dari pohon. Berapa jarakmu ke cermin (meter)?", answer: 3,
            explanation: "Jarak = 18 × 1,5/9 = 3.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Mata setinggi 1,5 m, jarak ke cermin 2 m, jarak cermin ke tiang 10 m. Sari menghitung tinggi tiang. Di baris mana ia pertama kali salah?",
            lines: ["Jarak mata ke tiang = 2 + 10 = 12 m", "Tinggi/12 = 1,5/2", "Tinggi = 12 × 0,75 = 9 m"],
            wrongIndex: 0, correction: "",
            explanation: "Pakai jarak dari cermin, bukan dari mata: tinggi/10 = 1,5/2, jadi tinggi 7,5 m.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Program berikut dijalankan:\n\nk = 1 / 1.25\nprint(10 * k)\n\nApa keluarannya?",
            options: ["8.0", "8", "12.5", "0.8"], answer: "A",
            explanation: "k = 0.8, dan 10 * 0.8 = 8.0 (Python menulis hasil desimal dengan .0).",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Cara pasak: lebar sungai ternyata 30 m. AB = 45 m dan CD = 6 m. Berapa BC (meter)?", answer: 9,
            explanation: "AP/CD = AB/BC: 30/6 = 5 = 45/BC, jadi BC = 9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Mengapa fungsi sebangun mengurutkan sisi dengan sorted dulu?",
            options: ["Supaya sisi terpendek dipasangkan dengan sisi terpendek, dan seterusnya", "Supaya program lebih cepat", "Karena perkalian hanya bisa untuk bilangan urut", "Supaya hasilnya selalu True"], answer: "A",
            explanation: "Sisi yang bersesuaian harus dipasangkan; urutan masukan bisa acak.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Pada saat yang sama, bayangan tiang A 8 m dan bayangan tiang B 14 m. Tiang B 4,5 m lebih tinggi daripada tiang A. Berapa tinggi tiang A (meter)?", answer: 6,
            explanation: "Tinggi : bayangan sama, katakan r. 14r − 8r = 4,5, jadi r = 0,75 dan tiang A = 8 × 0,75 = 6.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Sebuah tongkat 1,2 m berdiri 4 m dari tiang lampu setinggi 3 m di malam hari. Berapa panjang bayangan tongkat yang dibuat oleh lampu (meter)? Bulatkan sampai dua angka di belakang koma. ${DEC}`, answer: 2.67,
            explanation: "Lampu di puncak tiang. Bayangan x: 1,2/x = 3/(4 + x), jadi 1,2(4 + x) = 3x, 4,8 = 1,8x, x ≈ 2,67.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Mengapa fungsi sebangun memakai perkalian silang p * b == q * a, bukan p / a == q / b?",
            options: ["Perkalian bilangan bulat selalu tepat, sedangkan pembagian desimal bisa dibulatkan komputer", "Pembagian tidak ada di Python", "Perkalian silang memberi hasil yang berbeda", "Supaya bisa memakai bilangan negatif"], answer: "A",
            explanation: "Contoh: 0.1 * 3 di Python menghasilkan 0.30000000000000004. Perkalian bilangan bulat tidak punya masalah itu.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Cara pasak dengan AB = 50 m: kamu ingin CD sama dengan lebar sungai supaya mudah diukur. Lebar sungai sekitar 20 m. Berapa BC yang harus dipilih (meter) supaya CD = AP?", answer: 50,
            explanation: "AP/CD = AB/BC. Jika CD = AP, maka AB/BC = 1, jadi BC = AB = 50 m: kedua segitiga kongruen.",
          },
          {
            type: "CODE", points: 3,
            prompt:
              "[Tantangan] Tulis program yang membaca dua baris dari input. Setiap baris berisi tiga bilangan bulat yang dipisah spasi: sisi-sisi sebuah segitiga, dalam urutan apa pun. Cetak `sebangun` jika kedua segitiga sebangun, dan `tidak` jika tidak.\n\nContoh: input `3 4 5` lalu `10 6 8` → keluaran `sebangun`.",
            tests: [
              { input: "3 4 5\n10 6 8", expectedOutput: "sebangun" },
              { input: "2 3 4\n4 6 9", expectedOutput: "tidak" },
              { input: "7 7 7\n2 2 2", expectedOutput: "sebangun" },
              { input: "5 12 13\n39 15 36", expectedOutput: "sebangun" },
              { input: "3 3 5\n6 6 9", expectedOutput: "tidak" },
              { input: "4 6 8\n4 6 8", expectedOutput: "sebangun" },
            ],
            explanation:
              "a, b, c = sorted(map(int, input().split()))\np, q, r = sorted(map(int, input().split()))\nif p * b == q * a and p * c == r * a:\n    print(\"sebangun\")\nelse:\n    print(\"tidak\")\n\nSisi diurutkan supaya sisi yang bersesuaian berpasangan, lalu dua perkalian silang memeriksa ketiga hasil bagi tanpa pembulatan.",
          },
        ]),
      },
    },
  ],
};
