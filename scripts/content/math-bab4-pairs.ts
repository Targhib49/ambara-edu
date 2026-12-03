/**
 * Intermediate Math — Bab 4: Bentuk Aljabar, after-lesson pairs (Pemanasan +
 * Uji pemahaman) per Sesi. See math-pairs-types.ts and the notes at the top of
 * math-bab1-pairs.ts.
 *
 * Unlike Bab 1–3 these Sesi were remade with the pair from the start, so there
 * is no old "Latihan Mandiri" to fold in or archive (`replaces` is left out)
 * and every Uji pemahaman question is new.
 *
 * An algebraic expression is never typed as an answer: the grader compares
 * text exactly, so "2n+3" would fail against "2n + 3". Expressions are asked
 * as multiple choice; numbers (values, coefficients, counts) as NUMERIC.
 */
import { byTier, type BabPairs } from "./math-pairs-types";

const NEG = "Tulis bilangan negatif dengan tanda minus, misalnya -7.";

const S17 = "Sesi 17 — Mengenal Bentuk Aljabar";
const S18 = "Sesi 18 — Substitusi & Menulis Bentuk Aljabar";
const S19 = "Sesi 19 — Suku Sejenis & Sifat-Sifat Aljabar";
const S20 = "Sesi 20 — Sifat Distributif: Menjabarkan & Memfaktorkan";
const S21 = "Sesi 21 — Pemodelan dengan Bentuk Aljabar";
const S22 = "Sesi 22 — Pengayaan: Pola, Teka-Teki Bilangan & Python";
const DEC = "Untuk desimal gunakan titik, misalnya 0.25.";
const RP = "Tulis angkanya tanpa titik ribuan, misalnya 42000.";

export const BAB4_PAIRS: BabPairs = {
  chapterMatch: /^bab\s*4\b/i,
  sesi: [
    // ───────────────────────────── Sesi 17 ─────────────────────────────
    {
      lessonTitle: S17,
      warmup: {
        title: "Sesi 17 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Pada bentuk aljabar 5x + 3, koefisien x adalah…",
            options: ["5", "3", "x", "8"], answer: "A",
            hints: ["Koefisien adalah bilangan yang dikalikan dengan variabel.", "5x berarti 5 × x."],
            explanation: "5x = 5 × x, jadi koefisien x adalah 5. Angka 3 adalah konstanta.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Konstanta pada bentuk aljabar 2a − 9 adalah…",
            options: ["−9", "9", "2", "a"], answer: "A",
            hints: ["Konstanta adalah suku yang tidak memuat huruf.", "Tanda di depan suku ikut sukunya."],
            explanation: "Suku tanpa huruf adalah −9 (tandanya ikut), jadi konstantanya −9.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Berapa banyak suku pada bentuk aljabar 3p − q + 4r − 1?", answer: 4,
            hints: ["Suku dipisahkan oleh tanda + dan −.", "Tulis satu per satu: 3p, lalu −q, lalu …"],
            explanation: "Sukunya 3p, −q, 4r, dan −1: ada 4 suku.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Berapa koefisien y pada bentuk aljabar 6 − y? ${NEG}`, answer: -1,
            hints: ["y sama dengan 1y.", "Di depan y ada tanda minus, dan tanda itu ikut sukunya: −y = −1 × y."],
            explanation: "−y = −1 × y, jadi koefisien y adalah −1. Angka 6 adalah konstanta.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk m × 7 ditulis dalam bentuk aljabar sebagai…",
            options: ["7m", "m7", "7 + m", "77m"], answer: "A",
            hints: ["Tanda × dihilangkan.", "Bilangan ditulis di depan huruf."],
            explanation: "m × 7 = 7 × m = 7m.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Misalkan k = banyak kelereng Ali. Bentuk aljabar untuk \"5 kelereng lebih banyak dari kelereng Ali\" adalah…",
            options: ["k + 5", "5k", "k − 5", "5 − k"], answer: "A",
            hints: ["\"Lebih banyak\" berarti ditambah.", "Mulai dari kelereng Ali, k, lalu tambahkan 5."],
            explanation: "5 lebih banyak dari k adalah k + 5. Bentuk 5k berarti 5 kali lipat.",
          },
          {
            type: "STEPS", points: 1, prompt: "Segitiga disusun berderet dari sedotan. 1 segitiga memakai 3 sedotan, 2 segitiga 5 sedotan, 3 segitiga 7 sedotan.",
            steps: [
              { prompt: "Setiap segitiga baru menambah berapa sedotan?", answer: "2" },
              { prompt: "Banyak sedotan untuk 10 segitiga", answer: "21" },
            ],
            hints: ["Lihat selisihnya: 3, 5, 7, …", "Bentuk aljabarnya 2n + 1: satu sedotan awal, lalu 2 sedotan untuk setiap segitiga.", "Untuk n = 10: 2 × 10 + 1."],
            explanation: "Setiap segitiga menambah 2 sedotan, jadi banyak sedotan = 2n + 1. Untuk 10 segitiga: 21 sedotan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Manakah yang BUKAN bentuk aljabar?",
            options: ["12 + 5", "3n − 1", "ab", "x² + 2"], answer: "A",
            hints: ["Bentuk aljabar memuat variabel.", "Cari pilihan yang tidak memuat huruf sama sekali."],
            explanation: "12 + 5 hanya berisi bilangan, tidak ada variabelnya, jadi bukan bentuk aljabar.",
          },
        ],
      },
      check: {
        title: "Sesi 17 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Koefisien x pada bentuk aljabar x − 8 adalah…",
            options: ["1", "−8", "0", "x"], answer: "A",
            explanation: "x = 1x, jadi koefisiennya 1. −8 adalah konstanta.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Suku-suku dari bentuk aljabar 4m − 2n + 7 adalah…",
            options: ["4m, −2n, dan 7", "4m, 2n, dan 7", "4, m, 2, n, dan 7", "4m − 2n dan 7"], answer: "A",
            explanation: "Potong di setiap tanda + dan −, dan tandanya ikut: 4m, −2n, 7.",
          },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Berapa konstanta pada bentuk aljabar 3t − 15? ${NEG}`, answer: -15, explanation: "Suku tanpa huruf adalah −15." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk a × b × 4 ditulis dalam bentuk aljabar sebagai…",
            options: ["4ab", "ab4", "4 + ab", "a4b"], answer: "A",
            explanation: "Bilangan di depan, lalu variabel-variabelnya berdempet: 4ab.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk p × p ditulis dalam bentuk aljabar sebagai…",
            options: ["p²", "2p", "pp2", "p + p"], answer: "A",
            explanation: "Perkalian variabel yang sama ditulis dengan pangkat: p × p = p². Bentuk 2p berarti p + p.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Misalkan h = harga satu buku (rupiah). Harga 7 buku adalah…",
            options: ["7h", "h + 7", "7 − h", "h/7"], answer: "A",
            explanation: "7 buku dengan harga h masing-masing: 7 × h = 7h.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Banyak pensil di sebuah toko ditulis 12k + 3, dengan k = banyak kotak pensil yang masing-masing berisi 12 pensil, dan 3 pensil lepas. Berapa pensil jika ada 4 kotak?", answer: 51, explanation: "12 × 4 + 3 = 48 + 3 = 51 pensil." },
          {
            type: "MULTI_SELECT", points: 1, prompt: "[Dasar] Pilih SEMUA bentuk aljabar yang memuat konstanta (selain nol).",
            options: ["2x + 1", "5y", "a − 3", "4pq"], answer: ["A", "C"],
            explanation: "2x + 1 punya konstanta 1 dan a − 3 punya konstanta −3. 5y dan 4pq hanya berisi suku bervariabel.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Koefisien x² pada bentuk aljabar 7 − x² + 2x adalah…",
            options: ["−1", "7", "2", "1"], answer: "A",
            explanation: "Suku x²-nya adalah −x² = −1 × x², jadi koefisiennya −1. 2 adalah koefisien x, dan 7 konstanta.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Umur adik u tahun. Umur kakak 3 tahun lebih tua dari 2 kali umur adik. Bentuk aljabar umur kakak adalah…",
            options: ["2u + 3", "2(u + 3)", "3u + 2", "2u − 3"], answer: "A",
            explanation: "2 kali umur adik = 2u, lalu 3 tahun lebih tua: 2u + 3. Bentuk 2(u + 3) berarti umur adik ditambah 3 dulu, baru dikali 2.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Harga satu roti r rupiah dan satu kotak susu s rupiah. Arti dari 3r + s adalah…",
            options: ["harga 3 roti dan 1 kotak susu", "harga 3 roti dan 3 kotak susu", "harga 4 roti", "harga 3 roti saja"], answer: "A",
            explanation: "3r = harga 3 roti, s = harga 1 kotak susu (koefisien 1).",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Biaya sewa papan selancar ditulis 15.000 + 5.000j rupiah, dengan j = lama sewa (jam). Apa arti 5.000?",
            options: ["biaya untuk setiap jam sewa", "biaya tetap yang dibayar sekali", "total biaya sewa", "lama sewa"], answer: "A",
            explanation: "5.000 adalah koefisien j: biaya bertambah Rp5.000 untuk setiap jam. 15.000 adalah biaya tetapnya.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Pada bentuk aljabar 2a − 5b + ab − 3, berapa jumlah semua koefisien dan konstantanya? ${NEG}`, answer: -5, explanation: "Koefisien a: 2, koefisien b: −5, koefisien ab: 1, konstanta: −3. Jumlahnya 2 − 5 + 1 − 3 = −5." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Segi enam disusun berderet dari stik, dan dua segi enam yang bersebelahan berbagi satu stik. 1 segi enam memakai 6 stik, 2 segi enam 11 stik, 3 segi enam 16 stik. Bentuk aljabar banyak stik untuk n segi enam adalah…",
            options: ["5n + 1", "6n", "n + 5", "5n + 6"], answer: "A",
            explanation: "Setiap segi enam baru menambah 5 stik, ditambah 1 stik awal: 5n + 1. Cek: n = 3 memberi 16.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Dina menentukan unsur-unsur bentuk aljabar 8 − 3y. Di baris mana ia pertama kali salah?",
            lines: ["Suku-sukunya: 8 dan −3y", "Variabelnya: y", "Koefisien y: 3", "Konstanta: 8"],
            wrongIndex: 2, correction: "",
            explanation: "Tanda minus ikut suku −3y, jadi koefisien y adalah −3, bukan 3.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Pak Tono memelihara k ekor kambing dan a ekor ayam. Bentuk aljabar banyak kaki semua hewannya adalah…",
            options: ["4k + 2a", "2k + 4a", "6ka", "4k + a"], answer: "A",
            explanation: "Kambing berkaki 4 (4k) dan ayam berkaki 2 (2a), jadi 4k + 2a.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Huruf L disusun dari persegi kecil. Kaki tegak dan kaki mendatarnya masing-masing terdiri atas n persegi, dan persegi di sudut dipakai oleh keduanya. Berapa persegi untuk n = 15?", answer: 29, explanation: "Dua kaki masing-masing n persegi, tetapi persegi sudut terhitung dua kali: 2n − 1. Untuk n = 15: 29." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Token listrik dijual Rp1.500 per kWh, dan setiap pembelian dikenai biaya admin Rp2.500. Bentuk aljabar biaya sekali membeli b kWh adalah…",
            options: ["1.500b + 2.500", "2.500b + 1.500", "4.000b", "1.500 + 2.500b"], answer: "A",
            explanation: "Yang berubah adalah banyak kWh (1.500 per kWh: 1.500b). Admin dibayar sekali, jadi konstanta 2.500.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Kas kelas berisi Rp40.000. Setiap siswa lalu membayar Rp15.000, dan kas dipakai Rp100.000 untuk membeli spidol. Jika n = banyak siswa yang membayar, saldo kas sekarang adalah…",
            options: ["40.000 + 15.000n − 100.000", "15.000n − 40.000 + 100.000", "40.000n + 15.000 − 100.000", "100.000 − 15.000n + 40.000"], answer: "A",
            explanation: "Mulai dari 40.000, tambah 15.000 untuk setiap siswa (15.000n), lalu kurangi 100.000.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Pada bentuk aljabar 6p − 4q + c, konstanta c sama dengan jumlah koefisien p dan koefisien q. Berapa c?", answer: 2, explanation: "Koefisien p = 6 dan koefisien q = −4. Jumlahnya 6 + (−4) = 2." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 18 ─────────────────────────────
    {
      lessonTitle: S18,
      warmup: {
        title: "Sesi 18 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: "Hitung nilai 3n + 4 untuk n = 6.", answer: 22,
            hints: ["Ganti n dengan 6: 3 × 6 + 4.", "Kali dulu, baru tambah."],
            explanation: "3 × 6 + 4 = 18 + 4 = 22.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung nilai 10 − 2k untuk k = 7. ${NEG}`, answer: -4,
            hints: ["Ganti k dengan 7: 10 − 2 × 7.", "2 × 7 = 14, lalu 10 − 14."],
            explanation: "10 − 14 = −4.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung nilai x² untuk x = −4. ${NEG}`, answer: 16,
            hints: ["Bungkus bilangan negatif dengan kurung: (−4)².", "(−4)² = (−4) × (−4). Negatif kali negatif hasilnya…"],
            explanation: "(−4) × (−4) = 16.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Hitung nilai −x² untuk x = −4. ${NEG}`, answer: -16,
            hints: ["Yang dipangkatkan hanya x, bukan tanda minusnya.", "Hitung (−4)² dulu, lalu beri tanda minus di depannya."],
            explanation: "−(−4)² = −(16) = −16.",
          },
          {
            type: "STEPS", points: 1, prompt: `Hitung 2a + 3b untuk a = 5 dan b = −2. ${NEG}`,
            steps: [
              { prompt: "Nilai 2a", answer: "10" },
              { prompt: "Nilai 3b", answer: "-6" },
              { prompt: "Nilai 2a + 3b", answer: "4" },
            ],
            hints: ["2a = 2 × 5.", "3b = 3 × (−2).", "Jumlahkan: 10 + (−6)."],
            explanation: "2 × 5 + 3 × (−2) = 10 − 6 = 4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk aljabar dari \"6 kurang dari t\" adalah…",
            options: ["t − 6", "6 − t", "6t", "t + 6"], answer: "A",
            hints: ["Mulai dari t, lalu kurangi 6.", "Cek dengan t = 10: 6 kurang dari 10 adalah 4."],
            explanation: "6 kurang dari t berarti t dikurangi 6: t − 6. Untuk t = 10 hasilnya 4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk aljabar dari \"dua kali jumlah m dan 5\" adalah…",
            options: ["2(m + 5)", "2m + 5", "m + 10", "2 + m + 5"], answer: "A",
            hints: ["Yang dikali dua adalah jumlahnya, bukan m saja.", "Jumlah m dan 5 ditulis dalam kurung: (m + 5)."],
            explanation: "Jumlahkan dulu (m + 5), lalu kali dua: 2(m + 5). Bentuk 2m + 5 berarti hanya m yang dikali dua.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Raka menghitung 3x² untuk x = −2. Di baris mana ia pertama kali salah?",
            lines: ["3x² = 3 × (−2)²", "= (3 × (−2))²", "= (−6)² = 36"],
            wrongIndex: 1, correction: "",
            hints: ["Pada 3x², apa yang dipangkatkan: 3x atau x saja?", "Pangkat dulu: (−2)² = 4, baru kali 3."],
            explanation: "Hanya x yang dipangkatkan. Yang benar 3 × (−2)² = 3 × 4 = 12.",
          },
        ],
      },
      check: {
        title: "Sesi 18 — Uji pemahaman",
        questions: byTier([
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung nilai 7p − 5 untuk p = 3.", answer: 16, explanation: "7 × 3 − 5 = 21 − 5 = 16." },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Hitung nilai 4 + 5y untuk y = −2. ${NEG}`, answer: -6, explanation: "4 + 5 × (−2) = 4 − 10 = −6." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung nilai m² + 2m untuk m = 4.", answer: 24, explanation: "4² + 2 × 4 = 16 + 8 = 24." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Hitung nilai x/3 + 1 untuk x = 12.", answer: 5, explanation: "12 : 3 + 1 = 4 + 1 = 5." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk aljabar dari \"9 lebih dari tiga kali k\" adalah…",
            options: ["3k + 9", "9k + 3", "3(k + 9)", "3k − 9"], answer: "A",
            explanation: "Tiga kali k = 3k, lalu 9 lebih dari itu: 3k + 9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk aljabar dari \"n dikurangkan dari 20\" adalah…",
            options: ["20 − n", "n − 20", "20n", "n + 20"], answer: "A",
            explanation: "Mulai dari 20, lalu n dikurangkan darinya: 20 − n.",
          },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Biaya parkir sebuah mal adalah 3.000 + 2.000j rupiah, dengan j = lama parkir (jam). Berapa rupiah biaya parkir 5 jam? ${RP}`, answer: 13000, explanation: "3.000 + 2.000 × 5 = 3.000 + 10.000 = 13.000." },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Luas persegi panjang L = pl. Berapa luasnya jika p = 9 cm dan l = 6 cm? Tulis angkanya saja.", answer: 54, explanation: "L = 9 × 6 = 54 cm²." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Hitung nilai 2x² − 1 untuk x = −3.", answer: 17, explanation: "Pangkat dulu: (−3)² = 9. Lalu 2 × 9 − 1 = 17." },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Hitung nilai 3a − 2b + ab untuk a = −1 dan b = 5. ${NEG}`, answer: -18, explanation: "3(−1) − 2(5) + (−1)(5) = −3 − 10 − 5 = −18." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Suhu dalam Fahrenheit dihitung dengan F = 9/5 × C + 32. Berapa °F untuk suhu C = −10 °C? Tulis angkanya saja.", answer: 14, explanation: "9/5 × (−10) + 32 = −18 + 32 = 14 °F." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Hitung nilai 6x + 2 untuk x = ⅓.", answer: 4, explanation: "6 × ⅓ + 2 = 2 + 2 = 4." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Umur ayah a tahun. Umur ibu 4 tahun kurang dari umur ayah, dan umur Raka sepertiga umur ibu. Bentuk aljabar umur Raka adalah…",
            options: ["(a − 4)/3", "a/3 − 4", "(4 − a)/3", "3(a − 4)"], answer: "A",
            explanation: "Umur ibu: a − 4. Sepertiganya: (a − 4)/3. Kurungnya penting, karena yang dibagi tiga adalah umur ibu seluruhnya.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Buat tabel nilai 5 − 2x untuk x = 0, 1, 2, 3, 4. Setiap kali x naik 1, nilainya berubah berapa? ${NEG}`, answer: -2, explanation: "Nilainya 5, 3, 1, −1, −3: setiap kali x naik 1, nilainya berubah −2 (turun 2), yaitu koefisien x." },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Jarak tempuh dihitung dengan s = vt. Berapa km jarak yang ditempuh dengan kecepatan v = 72 km/jam selama t = 2,5 jam? Tulis angkanya saja.", answer: 180, explanation: "s = 72 × 2,5 = 180 km." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Persegi disusun berderet dari stik, dan banyak stik untuk n persegi adalah 3n + 1. Banyak stik manakah yang TIDAK mungkin untuk deretan persegi itu?",
            options: ["50", "31", "61", "100"], answer: "A",
            explanation: "3n + 1 = 31 untuk n = 10, 61 untuk n = 20, dan 100 untuk n = 33. Untuk 50, n = 49/3, bukan bilangan cacah.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Setiap bus mini mengangkut 14 siswa, jadi b bus mengangkut 14b siswa. Berapa bus paling sedikit yang dibutuhkan untuk 100 siswa?", answer: 8, explanation: "7 bus hanya mengangkut 98 siswa, 8 bus mengangkut 112. Banyak bus harus bilangan cacah, jadi dibulatkan ke atas: 8 bus." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Hitung nilai a² − b² untuk a = −5 dan b = 3.", answer: 16, explanation: "(−5)² − 3² = 25 − 9 = 16." },
          { type: "NUMERIC", points: 3, prompt: `[Tantangan] Hitung nilai x³ − x² + x − 1 untuk x = −1. ${NEG}`, answer: -4, explanation: "(−1)³ = −1 dan (−1)² = 1. Jadi −1 − 1 + (−1) − 1 = −4." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Jika n bilangan ganjil, bentuk aljabar mana yang nilainya SELALU genap?",
            options: ["n + 1", "2n + 1", "n + 2", "3n"], answer: "A",
            explanation: "Ganjil + 1 selalu genap. 2n + 1 dan n + 2 selalu ganjil, dan 3n juga ganjil (misalnya n = 1 memberi 3).",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 19 ─────────────────────────────
    {
      lessonTitle: S19,
      warmup: {
        title: "Sesi 19 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Suku yang sejenis dengan 5y adalah…",
            options: ["−2y", "5y²", "5x", "5"], answer: "A",
            hints: ["Suku sejenis punya variabel yang sama dengan pangkat yang sama.", "Koefisiennya boleh berbeda. Variabelnya harus y, tanpa pangkat."],
            explanation: "−2y punya variabel y berpangkat 1, sama seperti 5y. y² berpangkat 2, jadi tidak sejenis.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sederhanakan 4m + 7m. Hasilnya …m. Tulis koefisiennya saja.", answer: 11,
            hints: ["Suku sejenis digabung dengan menjumlahkan koefisiennya.", "4 + 7."],
            explanation: "4m + 7m = (4 + 7)m = 11m.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sederhanakan 9a − a. Hasilnya …a. Tulis koefisiennya saja.", answer: 8,
            hints: ["Berapa koefisien a pada suku −a?", "−a = −1a, jadi hitung 9 − 1."],
            explanation: "9a − a = (9 − 1)a = 8a.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk paling sederhana dari 3x + 4 + 2x adalah…",
            options: ["5x + 4", "9x", "5x + 4x", "3x + 6"], answer: "A",
            hints: ["Kumpulkan suku yang sejenis: 3x dan 2x.", "Konstanta 4 tidak sejenis dengan suku x, jadi ia tetap."],
            explanation: "3x + 2x = 5x, dan 4 tetap: 5x + 4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Sifat apa yang dipakai pada 2 + k = k + 2?",
            options: ["Komutatif penjumlahan", "Asosiatif penjumlahan", "Komutatif perkalian", "Distributif"], answer: "A",
            hints: ["Apa yang berubah: urutannya atau pengelompokannya?", "Menukar urutan disebut komutatif."],
            explanation: "Urutan suku ditukar pada penjumlahan: komutatif penjumlahan.",
          },
          {
            type: "STEPS", points: 1, prompt: "Sederhanakan 6p − 2q − p + 5q menjadi bentuk …p + …q.",
            steps: [
              { prompt: "Koefisien p setelah digabung", answer: "5" },
              { prompt: "Koefisien q setelah digabung", answer: "3" },
            ],
            hints: ["Suku p: 6p dan −p. Suku q: −2q dan 5q.", "6 − 1 dan −2 + 5."],
            explanation: "6p − p = 5p dan −2q + 5q = 3q, jadi 5p + 3q.",
          },
          {
            type: "STEPS", points: 1, prompt: "Sederhanakan ⅓x + ⅙x.",
            steps: [
              { prompt: "⅓ = …/6 (tulis pembilangnya)", answer: "2" },
              { prompt: "Koefisien x pada hasilnya (tulis a/b)", answer: "1/2" },
            ],
            hints: ["Samakan penyebutnya menjadi 6.", "2/6 + 1/6 = 3/6, lalu sederhanakan."],
            explanation: "⅓x + ⅙x = (2/6 + 1/6)x = 3/6 x = ½x.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Kita ingin menunjukkan bahwa x² + 1 dan 2x TIDAK ekuivalen. Substitusi mana yang sudah cukup?",
            options: ["x = 0", "x = 1", "tidak ada yang cukup", "harus dicoba untuk semua bilangan"], answer: "A",
            hints: ["Satu bilangan yang memberi hasil berbeda sudah cukup.", "Hitung keduanya untuk x = 1, lalu untuk x = 0."],
            explanation: "Untuk x = 0: x² + 1 = 1, tetapi 2x = 0. Berbeda, jadi tidak ekuivalen. Untuk x = 1 keduanya sama-sama 2, jadi itu tidak membuktikan apa-apa.",
          },
        ],
      },
      check: {
        title: "Sesi 19 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pasangan mana yang merupakan suku sejenis?",
            options: ["3ab dan −ba", "2x dan 2x²", "4p dan 4q", "7 dan 7m"], answer: "A",
            explanation: "ab = ba (komutatif), jadi 3ab dan −ba sejenis. Pasangan lainnya berbeda variabel atau pangkat.",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Sederhanakan 12n − 5n + 2n. Hasilnya …n. Tulis koefisiennya saja.", answer: 9, explanation: "12 − 5 + 2 = 9, jadi 9n." },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk paling sederhana dari 5a + 3 − 2a + 4 adalah…",
            options: ["3a + 7", "3a − 1", "7a + 7", "10a"], answer: "A",
            explanation: "5a − 2a = 3a dan 3 + 4 = 7: 3a + 7.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk paling sederhana dari 2x + 3y + 4x − y adalah…",
            options: ["6x + 2y", "6x + 4y", "8xy", "2x + 7y"], answer: "A",
            explanation: "2x + 4x = 6x dan 3y − y = 2y.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Sifat apa yang dipakai pada (3 + m) + 6 = 3 + (m + 6)?",
            options: ["Asosiatif penjumlahan", "Komutatif penjumlahan", "Asosiatif perkalian", "Komutatif perkalian"], answer: "A",
            explanation: "Urutannya tetap; yang berubah pengelompokannya. Itu sifat asosiatif penjumlahan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Langkah 5(2t) = (5 × 2)t = 10t memakai sifat…",
            options: ["Asosiatif perkalian", "Komutatif penjumlahan", "Asosiatif penjumlahan", "bukan sifat apa pun"], answer: "A",
            explanation: "5 × (2 × t) = (5 × 2) × t: pengelompokan perkalian diubah, yaitu asosiatif perkalian.",
          },
          { type: "NUMERIC", points: 1, prompt: `[Dasar] Sederhanakan −4k + k. Hasilnya …k. Tulis koefisiennya saja. ${NEG}`, answer: -3, explanation: "−4 + 1 = −3, jadi −3k." },
          {
            type: "MULTI_SELECT", points: 1, prompt: "[Dasar] Pilih SEMUA bentuk yang sudah paling sederhana.",
            options: ["3x + 2y", "4a − a", "x² + x", "5m + 2m − 1"], answer: ["A", "C"],
            explanation: "3x + 2y dan x² + x tidak punya suku sejenis. 4a − a = 3a dan 5m + 2m − 1 = 7m − 1 masih bisa disederhanakan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk paling sederhana dari 4x² − 3x + x² + 5x adalah…",
            options: ["5x² + 2x", "7x²", "5x² − 8x", "3x² + 2x"], answer: "A",
            explanation: "4x² + x² = 5x² dan −3x + 5x = 2x. x² dan x tidak sejenis, jadi berhenti di 5x² + 2x.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk paling sederhana dari ¾y − ⅓y adalah…",
            options: ["(5/12)y", "(1/2)y", "(13/12)y", "(2/7)y"], answer: "A",
            explanation: "¾ − ⅓ = 9/12 − 4/12 = 5/12, jadi (5/12)y.",
          },
          { type: "NUMERIC", points: 2, prompt: `[Menengah] Sederhanakan 2,4m − 0,9m + m. Hasilnya …m. Tulis koefisiennya saja. ${DEC}`, answer: 2.5, explanation: "2,4 − 0,9 + 1 = 2,5, jadi 2,5m." },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk mana yang TIDAK ekuivalen dengan 3n − 6?",
            options: ["6 − 3n", "−6 + 3n", "n + 2n − 6", "5n − 2n − 6"], answer: "A",
            explanation: "Untuk n = 0, 3n − 6 = −6 tetapi 6 − 3n = 6. Ketiga bentuk lainnya disederhanakan menjadi 3n − 6.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Panjang sebuah persegi panjang (3x + 2) cm dan lebarnya (x − 1) cm. Sederhanakan kelilingnya, lalu hitung kelilingnya untuk x = 4. Tulis angkanya saja.", answer: 34, explanation: "K = (3x + 2) + (x − 1) + (3x + 2) + (x − 1) = 8x + 2. Untuk x = 4: 34 cm. (Cek: 14 cm dan 3 cm.)" },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Rina menyederhanakan 5a − 2b − 3a − b. Di baris mana ia pertama kali salah?",
            lines: ["= 5a − 3a − 2b − b", "= 2a − 2b − b", "= 2a − b"],
            wrongIndex: 2, correction: "",
            explanation: "−2b − b = (−2 − 1)b = −3b. Hasil yang benar 2a − 3b.",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Sederhanakan (2k + 5) + (3k − 8), lalu hitung nilainya untuk k = 2.", answer: 7, explanation: "(2k + 3k) + (5 − 8) = 5k − 3. Untuk k = 2: 10 − 3 = 7." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Lima bilangan bulat berurutan dimulai dari n. Bentuk paling sederhana dari jumlah kelimanya adalah…",
            options: ["5n + 10", "5n + 5", "5n + 15", "n + 10"], answer: "A",
            explanation: "n + (n + 1) + (n + 2) + (n + 3) + (n + 4) = 5n + (1 + 2 + 3 + 4) = 5n + 10.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Bentuk 3x + 4y − x + ay disederhanakan menjadi 2x + 9y. Berapa nilai a?", answer: 5, explanation: "Koefisien y: 4 + a = 9, jadi a = 5. (Koefisien x: 3 − 1 = 2, cocok.)" },
          {
            type: "MULTI_SELECT", points: 3, prompt: "[Tantangan] Pilih SEMUA bentuk yang ekuivalen dengan 2a + 2b.",
            options: ["a + b + a + b", "b + 2a + b", "4ab", "2b + 2a"], answer: ["A", "B", "D"],
            explanation: "a + a + b + b = 2a + 2b; b + b + 2a = 2a + 2b; 2b + 2a = 2a + 2b (komutatif). 4ab tidak: untuk a = b = 1 nilainya 4, sama, tetapi untuk a = 1, b = 2 nilainya 8, sedangkan 2a + 2b = 6.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Sisi-sisi sebuah segitiga panjangnya (x + 3) cm, (2x − 1) cm, dan 4x cm. Kelilingnya 30 cm. Berapa x?", answer: 4, explanation: "Keliling = 7x + 2 = 30, jadi 7x = 28 dan x = 4. (Cek: 7 + 7 + 16 = 30.)" },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Sinta menulis x² + x² = x⁴. Pernyataan yang benar adalah…",
            options: ["Salah, hasilnya 2x²", "Benar", "Salah, hasilnya 2x⁴", "Salah, hasilnya x²"], answer: "A",
            explanation: "Menjumlahkan suku sejenis menjumlahkan koefisien, pangkatnya tetap: x² + x² = 2x². Cek x = 2: 4 + 4 = 8 = 2 × 4, bukan 2⁴ = 16.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 20 ─────────────────────────────
    {
      lessonTitle: S20,
      warmup: {
        title: "Sesi 20 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Jabaran dari 4(x + 2) adalah…",
            options: ["4x + 8", "4x + 2", "x + 8", "4x + 6"], answer: "A",
            hints: ["Pengali 4 dikalikan ke SETIAP suku di dalam kurung.", "4 × x = 4x dan 4 × 2 = …"],
            explanation: "4(x + 2) = 4 × x + 4 × 2 = 4x + 8.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Jabaran dari −3(y − 5) adalah…",
            options: ["−3y + 15", "−3y − 15", "−3y − 5", "3y + 15"], answer: "A",
            hints: ["Pengalinya −3, termasuk tandanya.", "(−3) × (−5): negatif kali negatif hasilnya positif."],
            explanation: "(−3) × y = −3y dan (−3) × (−5) = +15, jadi −3y + 15.",
          },
          {
            type: "STEPS", points: 1, prompt: "Faktorkan 15a + 10 dengan faktor sekutu terbesar.",
            steps: [
              { prompt: "FPB dari 15 dan 10", answer: "5" },
              { prompt: "15a + 10 = 5(…a + 2). Isi koefisien a", answer: "3" },
            ],
            hints: ["Faktor sekutu terbesar dari koefisien adalah FPB-nya.", "Bagi setiap suku dengan 5: 15a : 5 = …"],
            explanation: "FPB(15, 10) = 5, jadi 15a + 10 = 5(3a + 2). Cek: 5 × 3a + 5 × 2 = 15a + 10.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bentuk faktor dari y² + 3y adalah…",
            options: ["y(y + 3)", "3y(y + 1)", "y(y + 3y)", "y²(1 + 3)"], answer: "A",
            hints: ["Variabel apa yang ada di kedua suku?", "y² : y = y dan 3y : y = 3."],
            explanation: "y ada di kedua suku: y² + 3y = y(y + 3). Cek dengan menjabarkan.",
          },
          {
            type: "STEPS", points: 1, prompt: "Jabarkan (x + 4)(x + 2) menjadi x² + …x + … .",
            steps: [
              { prompt: "Koefisien x pada hasilnya", answer: "6" },
              { prompt: "Konstanta pada hasilnya", answer: "8" },
            ],
            hints: ["Kalikan setiap suku dengan setiap suku: x·x, x·2, 4·x, 4·2.", "x² + 2x + 4x + 8. Gabungkan suku x."],
            explanation: "(x + 4)(x + 2) = x² + 2x + 4x + 8 = x² + 6x + 8.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sederhanakan 2(x + 3) + 4x. Hasilnya …x + 6. Berapa koefisien x?", answer: 6,
            hints: ["Jabarkan dulu: 2(x + 3) = 2x + 6.", "Lalu gabungkan 2x dan 4x."],
            explanation: "2x + 6 + 4x = 6x + 6.",
          },
          {
            type: "STEPS", points: 1, prompt: "Faktorkan x² + 5x + 4 menjadi (x + p)(x + q).",
            steps: [
              { prompt: "p (bilangan yang lebih kecil)", answer: "1" },
              { prompt: "q (bilangan yang lebih besar)", answer: "4" },
            ],
            hints: ["Cari dua bilangan yang hasil kalinya 4 dan jumlahnya 5.", "Pasangan yang hasil kalinya 4: 1 dan 4, atau 2 dan 2."],
            explanation: "1 × 4 = 4 dan 1 + 4 = 5, jadi (x + 1)(x + 4).",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Doni menjabarkan −2(3x − 4). Di baris mana ia pertama kali salah?",
            lines: ["= (−2)(3x) + (−2)(−4)", "= −6x − 8"],
            wrongIndex: 1, correction: "",
            hints: ["Baris pertama: pengali −2 dikalikan ke setiap suku. Benar?", "(−2) × (−4) = ?"],
            explanation: "(−2) × (−4) = +8, jadi hasilnya −6x + 8.",
          },
        ],
      },
      check: {
        title: "Sesi 20 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Jabaran dari 6(a + 4) adalah…",
            options: ["6a + 24", "6a + 4", "a + 24", "6a + 10"], answer: "A",
            explanation: "6 × a + 6 × 4 = 6a + 24.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Jabaran dari 3(2m − 5) adalah…",
            options: ["6m − 15", "6m − 5", "5m − 15", "6m + 15"], answer: "A",
            explanation: "3 × 2m = 6m dan 3 × (−5) = −15.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Jabaran dari −(k + 7) adalah…",
            options: ["−k − 7", "−k + 7", "k − 7", "−7k"], answer: "A",
            explanation: "Tanda minus di depan kurung berarti pengali −1: −k − 7.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Jabaran dari x(x − 3) adalah…",
            options: ["x² − 3x", "x² − 3", "2x − 3", "x − 3x"], answer: "A",
            explanation: "x × x = x² dan x × (−3) = −3x.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk faktor dengan faktor sekutu TERBESAR dari 8n + 20 adalah…",
            options: ["4(2n + 5)", "2(4n + 10)", "4(2n + 20)", "8(n + 20)"], answer: "A",
            explanation: "FPB(8, 20) = 4, jadi 4(2n + 5). 2(4n + 10) juga benar, tetapi di dalam kurung masih ada faktor sekutu 2.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Bentuk faktor dari p² − 6p adalah…",
            options: ["p(p − 6)", "p(p − 6p)", "6p(p − 1)", "p²(1 − 6)"], answer: "A",
            explanation: "p ada di kedua suku: p² − 6p = p(p − 6).",
          },
          { type: "NUMERIC", points: 1, prompt: "[Dasar] Sederhanakan 5(x + 2) − 2x. Hasilnya …x + 10. Berapa koefisien x?", answer: 3, explanation: "5x + 10 − 2x = 3x + 10." },
          {
            type: "MULTI_SELECT", points: 1, prompt: "[Dasar] Pilih SEMUA bentuk yang ekuivalen dengan 12y − 18.",
            options: ["6(2y − 3)", "3(4y − 6)", "2(6y − 9)", "6(2y − 18)"], answer: ["A", "B", "C"],
            explanation: "Jabarkan masing-masing: tiga yang pertama memberi 12y − 18. 6(2y − 18) = 12y − 108.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk paling sederhana dari 3(2x + 1) − 2(x − 4) adalah…",
            options: ["4x + 11", "4x − 5", "4x + 5", "8x + 11"], answer: "A",
            explanation: "6x + 3 − 2x + 8 = 4x + 11. Ingat (−2) × (−4) = +8.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Jabaran dari (x + 5)(x + 3) adalah…",
            options: ["x² + 8x + 15", "x² + 15", "x² + 8x + 8", "x² + 15x + 8"], answer: "A",
            explanation: "x² + 3x + 5x + 15 = x² + 8x + 15.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Jabaran dari (x + 6)(x − 2) adalah…",
            options: ["x² + 4x − 12", "x² − 4x − 12", "x² + 8x − 12", "x² − 12"], answer: "A",
            explanation: "x² − 2x + 6x − 12 = x² + 4x − 12.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk faktor dari x² + 8x + 12 adalah…",
            options: ["(x + 2)(x + 6)", "(x + 3)(x + 4)", "(x + 1)(x + 12)", "(x + 4)(x + 4)"], answer: "A",
            explanation: "Cari dua bilangan dengan hasil kali 12 dan jumlah 8: 2 dan 6. (3 dan 4 berjumlah 7.)",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Bentuk faktor dengan faktor sekutu terbesar dari 10ab − 15b adalah…",
            options: ["5b(2a − 3)", "5(2ab − 3b)", "b(10a − 15)", "5ab(2 − 3)"], answer: "A",
            explanation: "FPB(10, 15) = 5 dan b ada di kedua suku: 5b(2a − 3).",
          },
          { type: "NUMERIC", points: 2, prompt: "[Menengah] Jabarkan (x + 3)². Hasilnya x² + …x + 9. Berapa koefisien x?", answer: 6, explanation: "(x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9." },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Sinta menyederhanakan 4(a + 2) − 3(a − 1). Di baris mana ia pertama kali salah?",
            lines: ["= 4a + 8 − 3a − 3", "= a + 5"],
            wrongIndex: 0, correction: "",
            explanation: "(−3) × (−1) = +3, jadi baris pertama seharusnya 4a + 8 − 3a + 3, dan hasilnya a + 11.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Pakai (n + 1)(n − 1) = n² − 1 untuk menghitung 51 × 49.", answer: 2499, explanation: "51 × 49 = (50 + 1)(50 − 1) = 50² − 1 = 2500 − 1 = 2499." },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Sebuah persegi panjang berukuran (x + 5) cm × (x + 2) cm, dan luasnya 40 cm². Berapa x, jika x bilangan bulat positif?", answer: 3, explanation: "Luas = x² + 7x + 10. Coba x = 3: 9 + 21 + 10 = 40 cm². (Ukurannya 8 cm × 5 cm.)" },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Diketahui (x + a)(x + 4) = x² + 9x + 20. Berapa a?", answer: 5, explanation: "a + 4 = 9 dan 4a = 20, keduanya memberi a = 5." },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Sebuah foto persegi bersisi x cm dipasang di bingkai selebar 2 cm di setiap sisinya. Luas bingkainya saja (tanpa foto) adalah…",
            options: ["8x + 16", "16", "4x + 4", "x² + 16"], answer: "A",
            explanation: "Sisi luar x + 4. Luas bingkai = (x + 4)² − x² = x² + 8x + 16 − x² = 8x + 16.",
          },
          { type: "NUMERIC", points: 3, prompt: "[Tantangan] Bentuk 3(2x − k) + 5 dijabarkan dan disederhanakan menjadi 6x − 7. Berapa k?", answer: 4, explanation: "3(2x − k) + 5 = 6x − 3k + 5. Jadi −3k + 5 = −7, sehingga 3k = 12 dan k = 4." },
        ]),
      },
    },

    // ───────────────────────────── Sesi 21 ─────────────────────────────
    {
      lessonTitle: S21,
      warmup: {
        title: "Sesi 21 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Harga 1 kg gula g rupiah. Bu Sari membeli 3 kg gula dan mendapat potongan Rp2.000 untuk seluruh belanjaannya. Model harga yang dibayar adalah…",
            options: ["3g − 2.000", "3(g − 2.000)", "2.000 − 3g", "3g + 2.000"], answer: "A",
            hints: ["Hitung dulu harga 3 kg gula.", "Potongan Rp2.000 berlaku sekali untuk semuanya, bukan untuk setiap kg."],
            explanation: "Harga 3 kg: 3g. Potongannya untuk seluruh belanjaan, jadi dikurangkan sekali: 3g − 2.000.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Sisa jarak seorang pelari ke garis finis adalah 900 − 2t meter, dengan t = waktu (detik). Berapa meter sisa jaraknya setelah 120 detik?", answer: 660,
            hints: ["Substitusikan t = 120.", "2 × 120 = 240."],
            explanation: "900 − 2 × 120 = 900 − 240 = 660 m.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Umur ibu i tahun. Umur anaknya 25 tahun lebih muda. Model umur anaknya adalah…",
            options: ["i − 25", "25 − i", "i + 25", "25i"], answer: "A",
            hints: ["Lebih muda berarti lebih kecil.", "Cek dengan i = 40: anaknya 15 tahun."],
            explanation: "Lebih muda 25 tahun: kurangi 25 dari umur ibu, i − 25.",
          },
          {
            type: "STEPS", points: 1, prompt: `Biaya cetak spanduk Rp50.000 untuk 1 meter pertama, lalu Rp30.000 untuk setiap meter berikutnya. Berapa biaya spanduk 4 meter? ${RP}`,
            steps: [
              { prompt: "Banyak meter setelah 1 meter pertama", answer: "3" },
              { prompt: "Biaya total (rupiah)", answer: "140000" },
            ],
            hints: ["Hanya meter SETELAH meter pertama yang dihargai Rp30.000.", "50.000 + 30.000 × 3."],
            explanation: "4 − 1 = 3 meter berikutnya. Biaya = 50.000 + 30.000 × 3 = 140.000.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Paket A berbiaya 20.000 + 5.000x dan paket B berbiaya 10.000x rupiah, dengan x = banyak hari. Untuk x berapa biaya keduanya sama?", answer: 4,
            hints: ["Buat tabel untuk x = 1, 2, 3, …", "Setiap hari, B bertambah 5.000 lebih banyak daripada A."],
            explanation: "Buat tabel: x = 4 memberi 40.000 untuk keduanya. Selisih awal 20.000 menyusut 5.000 per hari: 20.000 : 5.000 = 4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Pikirkan bilangan n, tambah 7, lalu kurangi bilangan awal. Hasilnya selalu…",
            options: ["7", "n", "n + 7", "0"], answer: "A",
            hints: ["Tulis langkahnya: n, lalu n + 7, lalu n + 7 − n.", "n dan −n saling menghapus."],
            explanation: "n + 7 − n = 7, berapa pun n-nya.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Air di tandon 500 liter dan dipakai 20 liter per menit, jadi sisanya 500 − 20m liter setelah m menit. Untuk m berapa saja model ini berlaku?",
            options: ["0 sampai 25", "semua bilangan", "0 sampai 500", "25 sampai 500"], answer: "A",
            hints: ["Kapan airnya habis?", "500 : 20 = …"],
            explanation: "Tandon kosong saat 500 − 20m = 0, yaitu m = 25. Setelah itu sisanya akan negatif.",
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Sewa sepeda listrik Rp15.000 untuk 1 jam pertama, lalu Rp10.000 untuk setiap jam berikutnya. Tio menghitung biaya sewa 4 jam. Di baris mana ia pertama kali salah?",
            lines: ["Jam setelah jam pertama: 4 − 1 = 3", "Biaya = 15.000 + 10.000 × 4", "= 55.000"],
            wrongIndex: 1, correction: "",
            hints: ["Jam pertama sudah dibayar dengan Rp15.000.", "Berapa jam yang dihargai Rp10.000?"],
            explanation: "Hanya 3 jam yang dihargai Rp10.000: 15.000 + 10.000 × 3 = 45.000.",
          },
        ],
      },
      check: {
        title: "Sesi 21 — Uji pemahaman",
        questions: byTier([
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Tabungan Ani setelah m minggu adalah 50.000 + 8.000m rupiah. Berapa rupiah tabungannya setelah 5 minggu? ${RP}`, answer: 90000,
            explanation: "50.000 + 8.000 × 5 = 50.000 + 40.000 = 90.000.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Panjang pita merah p cm. Pita biru 12 cm lebih pendek dari 2 kali panjang pita merah. Model panjang pita biru adalah…",
            options: ["2p − 12", "2(p − 12)", "12 − 2p", "p − 24"], answer: "A",
            explanation: "2 kali pita merah = 2p, lalu 12 cm lebih pendek: 2p − 12.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Tinggi sebuah lilin yang menyala adalah 24 − 1,5t cm setelah t jam. Berapa cm tingginya setelah 6 jam?", answer: 15,
            explanation: "24 − 1,5 × 6 = 24 − 9 = 15 cm.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Tinggi sebuah lilin yang menyala adalah 24 − 1,5t cm setelah t jam. Setelah berapa jam lilin itu habis?", answer: 16,
            explanation: "Habis saat tingginya 0: 24 : 1,5 = 16 jam.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Harga satu tiket bioskop t rupiah dan satu popcorn p rupiah. Tiga sahabat masing-masing membeli 1 tiket, lalu berbagi 2 popcorn. Model biaya mereka bersama adalah…",
            options: ["3t + 2p", "3(t + p)", "5tp", "3t + p"], answer: "A",
            explanation: "3 tiket: 3t, 2 popcorn: 2p. Jumlahnya 3t + 2p.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Ongkos kirim paket Rp9.000 untuk 1 kg pertama, lalu Rp4.000 untuk setiap kg berikutnya. Berapa rupiah ongkos kirim paket 6 kg? ${RP}`, answer: 29000,
            explanation: "9.000 + 4.000 × (6 − 1) = 9.000 + 20.000 = 29.000.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Baterai ponsel terisi 100% dan berkurang 8% setiap jam pemakaian. Model sisa baterai (%) setelah j jam adalah…",
            options: ["100 − 8j", "100 + 8j", "8j − 100", "100j − 8"], answer: "A",
            explanation: "Mulai dari 100, berkurang 8 setiap jam: 100 − 8j.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Pikirkan sebuah bilangan, kalikan 2, tambah 10, bagi 2, lalu kurangi bilangan awal. Hasilnya selalu berapa?", answer: 5,
            explanation: "n → 2n → 2n + 10 → n + 5 → n + 5 − n = 5.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Gym A memungut biaya pendaftaran Rp150.000 lalu Rp50.000 per bulan. Gym B memungut Rp80.000 per bulan tanpa pendaftaran. Setelah berapa bulan total biaya keduanya sama?", answer: 5,
            explanation: "A: 150.000 + 50.000b, B: 80.000b. Selisih 150.000 menyusut 30.000 per bulan: 150.000 : 30.000 = 5 bulan (keduanya 400.000).",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Gym A memungut biaya pendaftaran Rp150.000 lalu Rp50.000 per bulan. Gym B memungut Rp80.000 per bulan tanpa pendaftaran. Untuk keanggotaan 3 bulan, mana yang lebih murah?",
            options: ["Gym B", "Gym A", "Sama saja"], answer: "A",
            explanation: "A: 150.000 + 150.000 = 300.000. B: 240.000. Gym B lebih murah untuk waktu singkat.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Umur si bungsu a tahun, kakaknya 2 kali umur si bungsu, dan ayahnya 4 tahun lebih dari 3 kali umur si bungsu. Jumlah umur ketiganya 64 tahun. Berapa umur si bungsu?", answer: 10,
            explanation: "Jumlahnya a + 2a + (3a + 4) = 6a + 4 = 64, jadi 6a = 60 dan a = 10. (Cek: 10 + 20 + 34 = 64.)",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Ongkos kirim Rp9.000 untuk 1 kg pertama, lalu Rp4.000 untuk setiap kg berikutnya. Untuk k ≥ 1, bentuk paling sederhana dari model ongkos kirim k kg adalah…",
            options: ["4.000k + 5.000", "9.000k", "4.000k + 9.000", "13.000k"], answer: "A",
            explanation: "9.000 + 4.000(k − 1) = 9.000 + 4.000k − 4.000 = 4.000k + 5.000.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Ani dan Budi berjalan saling mendekat dari dua tempat yang berjarak 2.400 m, dengan kecepatan 80 m/menit dan 70 m/menit. Jarak di antara mereka setelah t menit adalah 2.400 − 150t meter. Setelah berapa menit mereka bertemu?", answer: 16,
            explanation: "Bertemu saat jaraknya 0: 2.400 : 150 = 16 menit.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Riko membuktikan teka-teki: pikirkan bilangan, tambah 4, kalikan 3, lalu kurangi tiga kali bilangan awal. Di baris mana ia pertama kali salah?",
            lines: ["n", "n + 4", "3(n + 4) = 3n + 4", "3n + 4 − 3n = 4"],
            wrongIndex: 2, correction: "",
            explanation: "3(n + 4) = 3n + 12, karena 4 juga dikali 3. Hasil teka-teki itu selalu 12, bukan 4.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Saldo kartu bus Rani Rp75.000 dan berkurang Rp6.000 setiap hari sekolah. Paling banyak berapa hari sekolah yang bisa ia bayar penuh dengan saldo itu?", answer: 12,
            explanation: "75.000 − 6.000h harus tetap ≥ 0. Setelah 12 hari saldonya 3.000, tidak cukup untuk hari ke-13. Jadi 12 hari.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Tangki A berisi 500 liter dan diisi 15 liter per menit. Tangki B berisi 800 liter dan dikuras 10 liter per menit. Setelah berapa menit isi kedua tangki sama?", answer: 12,
            explanation: "500 + 15t dan 800 − 10t. Selisih 300 liter menyusut 25 liter per menit: 300 : 25 = 12 menit (keduanya 680 liter).",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Jasa kirim A: Rp9.000 untuk 1 kg pertama, lalu Rp4.000 untuk setiap kg berikutnya. Jasa kirim B: Rp6.000 per kg. Berat paket dihitung dalam kg bulat. Mulai berapa kg jasa A lebih murah?", answer: 3,
            explanation: "A = 4.000k + 5.000, B = 6.000k. Untuk 2 kg: A 13.000, B 12.000. Untuk 3 kg: A 17.000, B 18.000. Mulai 3 kg A lebih murah.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Pikirkan bilangan, kalikan 4, tambah 8, bagi 4, lalu kurangi 2. Hasilnya selalu…",
            options: ["bilangan yang dipikirkan tadi", "2", "4", "0"], answer: "A",
            explanation: "n → 4n → 4n + 8 → n + 2 → n + 2 − 2 = n. Hasilnya kembali ke bilangan awal.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Keliling sebuah persegi panjang 54 cm. Panjangnya 3 cm lebih dari 2 kali lebarnya. Berapa cm lebarnya?", answer: 8,
            explanation: "Lebar l, panjang 2l + 3. Keliling 2(l + 2l + 3) = 6l + 6 = 54, jadi l = 8 cm. (Panjang 19 cm.)",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Sebuah kolam berisi 40 ikan. Setiap bulan lahir 15 ikan baru, dan setiap bulan 3 ikan dijual. Setelah berapa bulan banyak ikan untuk pertama kali lebih dari 150?", answer: 10,
            explanation: "Bertambah 15 − 3 = 12 per bulan: 40 + 12m. Bulan ke-9: 148, bulan ke-10: 160. Jadi 10 bulan.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 22 ─────────────────────────────
    {
      lessonTitle: S22,
      warmup: {
        title: "Sesi 22 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Suku ke-n dari pola 3, 7, 11, 15, … adalah…",
            options: ["4n − 1", "n + 4", "4n + 3", "3n + 4"], answer: "A",
            hints: ["Berapa beda dua suku yang berurutan?", "Beda 4 berarti 4n. Lalu cek n = 1: hasilnya harus 3."],
            explanation: "Beda tetap 4, jadi 4n. Suku pertama 3 = 4 − 1, jadi 4n − 1. Cek: n = 2 memberi 7.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Suku ke-n sebuah pola adalah 6n − 1. Berapa suku ke-10?", answer: 59,
            hints: ["Substitusikan n = 10.", "6 × 10 = 60."],
            explanation: "6 × 10 − 1 = 60 − 1 = 59.",
          },
          {
            type: "STEPS", points: 1, prompt: "Pola bilangan 2, 9, 16, 23, … Tentukan suku ke-20.",
            steps: [
              { prompt: "Beda tetap pola itu", answer: "7" },
              { prompt: "Suku ke-20", answer: "135" },
            ],
            hints: ["Kurangi dua suku yang berurutan: 9 − 2.", "Suku ke-n = 7n − 5. Cek dengan n = 1."],
            explanation: "Beda 7, suku pertama 2 = 7 − 5, jadi suku ke-n = 7n − 5. Suku ke-20: 140 − 5 = 135.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Suku ke-n sebuah pola adalah 4n + 1. Suku ke berapa yang bernilai 45?", answer: 11,
            hints: ["Tulis 4n + 1 = 45.", "Kurangi 1 dulu, lalu bagi 4."],
            explanation: "4n + 1 = 45, jadi 4n = 44 dan n = 11. Cek: 4 × 11 + 1 = 45.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Pikirkan sebuah bilangan, kalikan 2, tambah 8, bagi 2, lalu kurangi bilangan awal. Hasilnya selalu berapa?", answer: 4,
            hints: ["Mulai dari n dan tulis setiap langkah sebagai bentuk aljabar.", "(2n + 8) : 2 = n + 4."],
            explanation: "n → 2n → 2n + 8 → n + 4 → n + 4 − n = 4.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Apa keluaran program Python berikut?\n\n```python\ndef g(n):\n    return 3 * n - 1\n\nprint(g(5))\n```",
            options: ["14", "15", "3 * 5 - 1", "12"], answer: "A",
            hints: ["g(5) berarti n diganti 5.", "3 × 5 − 1 = …"],
            explanation: "g(5) menghitung 3 × 5 − 1 = 14, dan print mencetak hasilnya.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Cara menulis bentuk aljabar 4n + 1 di Python yang benar adalah…",
            options: ["4 * n + 1", "4n + 1", "n4 + 1", "4 × n + 1"], answer: "A",
            hints: ["Python tidak mengerti perkalian yang ditulis berdempetan.", "Tanda kali di Python adalah bintang."],
            explanation: "Di Python perkalian harus ditulis dengan *. Menulis 4n membuat program error.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Dua bentuk aljabar diuji dengan Python untuk n = 0, 1, dan 2. Ketiganya menghasilkan True. Kesimpulan yang tepat adalah…",
            options: ["Belum terbukti setara; buktinya harus dengan aljabar", "Pasti setara", "Pasti tidak setara", "Programnya salah"], answer: "A",
            hints: ["Bagaimana jika ada nilai n lain yang belum dicoba?", "Menguji bukan membuktikan."],
            explanation: "Beberapa nilai yang cocok bukan bukti. Hanya satu nilai yang tidak cocok yang sudah cukup untuk membantah.",
          },
        ],
      },
      check: {
        title: "Sesi 22 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Suku ke-n dari pola 9, 14, 19, 24, … adalah…",
            options: ["5n + 4", "n + 5", "5n + 9", "4n + 5"], answer: "A",
            explanation: "Beda 5, jadi 5n. Suku pertama 9 = 5 + 4, jadi 5n + 4. Cek: n = 3 memberi 19.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Pola bilangan 8, 11, 14, 17, … Berapa suku ke-30?", answer: 95,
            explanation: "Beda 3, suku ke-n = 3n + 5. Suku ke-30: 90 + 5 = 95.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Pola bilangan 30, 26, 22, 18, … Berapa suku ke-6?", answer: 10,
            explanation: "Beda −4, suku ke-n = 34 − 4n. Suku ke-6: 34 − 24 = 10. (Lanjutkan polanya: 30, 26, 22, 18, 14, 10.)",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Pikirkan sebuah bilangan, kalikan 5, tambah 15, bagi 5, lalu kurangi bilangan awal. Hasilnya selalu berapa?", answer: 3,
            explanation: "n → 5n → 5n + 15 → n + 3 → n + 3 − n = 3.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Apa keluaran program Python berikut?\n\n```python\ndef h(x):\n    return 2 * x + 7\n\nprint(h(3))\n```",
            options: ["13", "27", "2 * 3 + 7", "12"], answer: "A",
            explanation: "h(3) = 2 × 3 + 7 = 13.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Apa keluaran program Python berikut?\n\n```python\nprint(2 * (5 + 1) == 2 * 5 + 2)\n```",
            options: ["True", "False", "12", "Error"], answer: "A",
            explanation: "Kiri: 2 × 6 = 12. Kanan: 10 + 2 = 12. Keduanya sama, jadi == menghasilkan True.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pola mana yang suku ke-n-nya 2n + 5?",
            options: ["7, 9, 11, 13, …", "5, 7, 9, 11, …", "2, 5, 8, 11, …", "7, 12, 17, 22, …"], answer: "A",
            explanation: "Substitusikan n = 1, 2, 3, 4: 7, 9, 11, 13.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Trik membaca pikiran: pikirkan sebuah bilangan, tambah 9, kalikan 2, lalu kurangi 18. Temanmu menyebut hasil 46. Bilangan berapa yang ia pikirkan?", answer: 23,
            explanation: "n → n + 9 → 2n + 18 → 2n. Hasilnya dua kali bilangan awal, jadi 46 : 2 = 23.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Pola bilangan 7, 13, 19, 25, … Suku ke berapa yang bernilai 121?", answer: 20,
            explanation: "Suku ke-n = 6n + 1. 6n + 1 = 121, jadi 6n = 120 dan n = 20.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Apakah 100 termasuk suku pola 4, 9, 14, 19, …?",
            options: ["Tidak, karena 5n − 1 = 100 tidak punya n bulat", "Ya, suku ke-20", "Ya, suku ke-21", "Ya, suku ke-19"], answer: "A",
            explanation: "Suku ke-n = 5n − 1. 5n − 1 = 100 memberi 5n = 101, dan 101 tidak habis dibagi 5. (Suku ke-20 = 99, suku ke-21 = 104.)",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Pola bilangan 75, 68, 61, 54, … Suku ke berapa yang pertama kali bernilai negatif?", answer: 12,
            explanation: "Suku ke-n = 82 − 7n. Suku ke-11 = 5, suku ke-12 = −2. Jadi suku ke-12.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Program ini mencetak True, True, lalu False.\n\n```python\nfor n in [1, 2, 3]:\n    print(n * n == 3 * n - 2)\n```\n\nKesimpulan yang tepat adalah…",
            options: ["n × n dan 3n − 2 tidak setara", "keduanya setara", "keduanya setara untuk n mulai 3", "belum bisa disimpulkan apa-apa"], answer: "A",
            explanation: "Untuk n = 3: 9 dan 7 berbeda. Satu nilai yang tidak cocok sudah cukup untuk membantah kesetaraan, walaupun n = 1 dan n = 2 cocok.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Di sebuah stadion mini, baris pertama tribun berisi 20 kursi, dan setiap baris berikutnya berisi 3 kursi lebih banyak. Berapa kursi di baris ke-12?", answer: 53,
            explanation: "Suku ke-n = 3n + 17. Baris ke-12: 36 + 17 = 53.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Dimas mencari suku ke-n pola 4, 10, 16, 22, … Di baris mana ia pertama kali salah?",
            lines: ["Beda tetap: 10 − 4 = 6", "Suku ke-n: 6n + 4", "Suku ke-10: 6 × 10 + 4 = 64"],
            wrongIndex: 1, correction: "",
            explanation: "Suku pertama 4 = 6 − 2, jadi suku ke-n = 6n − 2. Cek n = 1: 6n + 4 memberi 10, bukan 4. Suku ke-10 = 58.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Teka-teki mana yang hasilnya selalu 6?",
            options: ["kalikan 3, tambah 18, bagi 3, kurangi bilangan awal", "kalikan 3, tambah 6, bagi 3, kurangi bilangan awal", "tambah 6, kalikan 3, kurangi bilangan awal", "kalikan 6, kurangi bilangan awal"], answer: "A",
            explanation: "(3n + 18) : 3 − n = n + 6 − n = 6. Pilihan kedua selalu 2, pilihan ketiga 2n + 18, dan pilihan keempat 5n.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Pola A: 3, 8, 13, 18, … dan pola B: 52, 50, 48, 46, … Suku ke berapa yang nilainya sama pada kedua pola?", answer: 8,
            explanation: "A: 5n − 2, B: 54 − 2n. Selisihnya mula-mula 49 dan menyusut 7 setiap suku: 49 : 7 = 7 langkah, jadi suku ke-8 (keduanya 38).",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Pikirkan sebuah bilangan, kalikan 10, kurangi tiga kali bilangan awal, tambah 21, lalu bagi 7. Temanmu menyebut hasil 40. Bilangan berapa yang ia pikirkan?", answer: 37,
            explanation: "10n − 3n + 21 = 7n + 21, dibagi 7 menjadi n + 3. Jadi bilangannya 40 − 3 = 37.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Sebuah dinding bata bertingkat: lapisan paling bawah berisi 25 bata, dan setiap lapisan di atasnya berisi 3 bata lebih sedikit. Lapisan ke berapa yang menjadi lapisan terakhir yang masih berisi bata?", answer: 9,
            explanation: "Lapisan ke-n berisi 28 − 3n bata. Lapisan ke-9 berisi 1 bata, lapisan ke-10 akan −2. Jadi lapisan ke-9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Pasangan bentuk mana yang setara?",
            options: ["2(n + 5) − n dan n + 10", "3(n − 2) dan 3n − 2", "4n − n dan 4", "2(n + 5) − n dan n + 5"], answer: "A",
            explanation: "2(n + 5) − n = 2n + 10 − n = n + 10. Untuk 3(n − 2) = 3n − 6 dan 4n − n = 3n, cukup satu nilai, misalnya n = 1, untuk menunjukkan tidak setara.",
          },
          {
            type: "CODE", points: 3,
            prompt:
              "[Tantangan] Tulis program yang membaca tiga bilangan bulat dari input, masing-masing di barisnya sendiri: suku pertama a, beda b, dan n. Cetak suku ke-n pola itu.\n\nContoh: input 2, 5, 10 → keluaran 47 (pola 2, 7, 12, …)",
            tests: [
              { input: "2\n5\n10", expectedOutput: "47" },
              { input: "40\n-3\n10", expectedOutput: "13" },
              { input: "100\n-7\n15", expectedOutput: "2" },
              { input: "1\n1\n1000", expectedOutput: "1000" },
              { input: "9\n0\n5", expectedOutput: "9" },
            ],
            explanation:
              "a = int(input())\nb = int(input())\nn = int(input())\nprint(a + (n - 1) * b)\n\nDari suku pertama, beda b ditambahkan (n − 1) kali. Bentuk ini sama dengan b × n + (a − b) dari PDF.",
          },
        ]),
      },
    },
  ],
};
