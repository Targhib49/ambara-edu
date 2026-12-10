/**
 * Persiapan Olimpiade Matematika SMP — Bab 1: Berhitung Cerdas, after-lesson
 * pairs. The lessons are the Kelas 7 competition book's Bab 1 and Bab 2 PDFs;
 * the questions follow those chapters' sections and never repeat an item from
 * the book, the chapter's Playground "Latihan" sets, or the Simulasi tests.
 * Every answer is recomputed in scripts/check-olim-pairs.py.
 *
 * "Buku Lengkap" (the whole book as a download) gets no pair.
 */
import type { OlimBabPairs } from "./olim-pairs-types";

const r = String.raw;
const NEG = "Tulis bilangan negatif dengan tanda minus, misalnya -7.";
const FRAC = "Tulis pecahan sebagai a/b, misalnya 3/4.";

const OPERASI = "Operasi Hitung Bilangan";
const ALPHA = "Alphametics dan Cryptarithm";

export const BAB1_PAIRS: OlimBabPairs = {
  bab: 1,
  pairs: [
    // ───────────────────────────── Operasi Hitung Bilangan ─────────────────────────────
    {
      lessonTitle: OPERASI,
      latihan: "Latihan — Operasi Hitung Bilangan",
      warmup: {
        title: `Pemanasan — ${OPERASI}`,
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: r`Hitung $-6 + 18 : (-3)$. ${NEG}`, answer: -12,
            hints: [r`Pembagian dikerjakan sebelum penjumlahan. Hitung $18 : (-3)$ dulu.`, r`$18 : (-3) = -6$, jadi tinggal $-6 + (-6)$.`],
            explanation: r`$18 : (-3) = -6$, lalu $-6 + (-6) = -12$. Kalau dikerjakan dari kiri ($-6 + 18 = 12$, lalu $12 : (-3)$) hasilnya salah.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: r`Nilai $-3^2 + (-3)^2$ adalah…`,
            options: ["0", "18", "-18", "9"], answer: "A",
            hints: [r`Tanpa kurung, pangkat hanya mengenai angka 3: $-3^2 = -(3^2)$.`, r`$-3^2 = -9$ dan $(-3)^2 = 9$.`],
            explanation: r`$-3^2 = -9$ dan $(-3)^2 = 9$, jumlahnya $0$.`,
          },
          {
            type: "STEPS", points: 1, prompt: r`Hitung $25 \times 37 \times 4$ dalam kepala.`,
            steps: [
              { prompt: r`Tukar urutannya. Berapa $25 \times 4$?`, answer: "100" },
              { prompt: r`Kalikan hasilnya dengan 37.`, answer: "3700" },
            ],
            hints: [r`Cari pasangan bulat: $25 \times 4 = 100$.`, "Perkalian boleh ditukar dan dikelompokkan ulang (komutatif dan asosiatif)."],
            explanation: r`$25 \times 37 \times 4 = (25 \times 4) \times 37 = 100 \times 37 = 3700$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`Hitung $43 \times 58 + 43 \times 42$.`, answer: 4300,
            hints: ["Kedua suku punya faktor yang sama, yaitu 43.", r`$43 \times (58 + 42)$.`],
            explanation: r`Faktorkan 43: $43 \times (58 + 42) = 43 \times 100 = 4300$.`,
          },
          {
            type: "FRACTION", points: 1, prompt: r`Nyatakan $0{,}\overline{36}$ sebagai pecahan paling sederhana. ${FRAC}`, answer: "4/11",
            hints: [r`Bagian yang berulang panjangnya 2 angka, jadi $0{,}\overline{36} = \frac{36}{99}$.`, r`Sederhanakan $\frac{36}{99}$ dengan membagi pembilang dan penyebut dengan 9.`],
            explanation: r`Misalkan $x = 0{,}3636\ldots$ Maka $100x - x = 36$, jadi $x = \frac{36}{99} = \frac{4}{11}$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`Hitung $103 \times 97$.`, answer: 9991,
            hints: [r`Tulis sebagai $(100 + 3)(100 - 3)$.`, r`$(a + b)(a - b) = a^2 - b^2$.`],
            explanation: r`$(100 + 3)(100 - 3) = 100^2 - 3^2 = 10\,000 - 9 = 9991$.`,
          },
          {
            type: "FRACTION", points: 1, prompt: r`Hitung $\dfrac{1}{1 \cdot 3} + \dfrac{1}{3 \cdot 5} + \dfrac{1}{5 \cdot 7} + \cdots + \dfrac{1}{19 \cdot 21}$. ${FRAC}`, answer: "10/21",
            hints: [r`Faktor-faktor penyebut berselisih 2, jadi $\frac{1}{n(n+2)} = \frac12\left(\frac1n - \frac1{n+2}\right)$.`, r`Suku tengah saling meniadakan; tersisa $\frac12\left(1 - \frac1{21}\right)$.`],
            explanation: r`$\frac12\left(1 - \frac13 + \frac13 - \frac15 + \cdots + \frac1{19} - \frac1{21}\right) = \frac12 \cdot \frac{20}{21} = \frac{10}{21}$. Jangan lupa faktor $\frac12$.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: r`Mana yang lebih besar, $5^{30}$ atau $3^{45}$?`,
            options: [r`$3^{45}$`, r`$5^{30}$`, "Keduanya sama besar", "Tidak bisa ditentukan tanpa kalkulator"], answer: "A",
            hints: ["Samakan pangkatnya. FPB dari 30 dan 45 adalah 15.", r`$5^{30} = (5^2)^{15} = 25^{15}$ dan $3^{45} = (3^3)^{15}$.`],
            explanation: r`$5^{30} = 25^{15}$ dan $3^{45} = 27^{15}$. Pangkatnya sama dan $27 > 25$, jadi $3^{45}$ lebih besar.`,
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Seorang siswa menghitung −2⁴ + 10 : 2 × 5. Pilih baris pertama yang salah.",
            lines: ["−2⁴ + 10 : 2 × 5", "= 16 + 10 : 2 × 5", "= 16 + 5 × 5", "= 16 + 25", "= 41"],
            wrongIndex: 1, correction: "",
            hints: [r`Tanpa kurung, pangkat hanya mengenai angka 2: $-2^4 = -(2^4)$.`, r`$-2^4 = -16$, bukan $16$.`],
            explanation: r`Baris kedua salah: $-2^4 = -16$. Yang benar $-16 + 10 : 2 \times 5 = -16 + 5 \times 5 = -16 + 25 = 9$.`,
          },
        ],
      },
      check: {
        title: `Uji pemahaman — ${OPERASI}`,
        questions: [
          // Dasar
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Hitung $(-1)^{2026} - (-1)^{2027} + (-2)^2$.`, answer: 6,
            explanation: r`$(-1)^{2026} = 1$ (pangkat genap), $(-1)^{2027} = -1$ (pangkat ganjil), $(-2)^2 = 4$. Jadi $1 - (-1) + 4 = 6$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Hitung $-48 : 4 \times (-2)$. ${NEG}`, answer: 24,
            explanation: r`Kali dan bagi setara, dikerjakan dari kiri: $-48 : 4 = -12$, lalu $-12 \times (-2) = 24$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Hitung $125 \times 19 \times 8$.`, answer: 19000,
            explanation: r`$(125 \times 8) \times 19 = 1000 \times 19 = 19\,000$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Hitung $67 \times 101 - 67$.`, answer: 6700,
            explanation: r`$67 \times 101 - 67 \times 1 = 67 \times 100 = 6700$.`,
          },
          {
            type: "FRACTION", points: 1, prompt: r`[Dasar] Nyatakan $0{,}\overline{81}$ sebagai pecahan paling sederhana. ${FRAC}`, answer: "9/11",
            explanation: r`$0{,}\overline{81} = \frac{81}{99} = \frac{9}{11}$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Hitung $55^2 - 45^2$.`, answer: 1000,
            explanation: r`$(55 - 45)(55 + 45) = 10 \times 100 = 1000$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Hitung $2^5 \cdot 2^3 : 2^6$.`, answer: 4,
            explanation: r`$2^{5 + 3 - 6} = 2^2 = 4$.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Manakah yang bernilai negatif?",
            options: [r`$(-3)^5$`, r`$(-3)^4$`, r`$-(-3)^3$`, r`$(-1) \times (-3)^2 \times (-1)$`], answer: "A",
            explanation: r`$(-3)^5 = -243$ (pangkat ganjil). Yang lain positif: $(-3)^4 = 81$, $-(-3)^3 = -(-27) = 27$, dan $(-1) \times 9 \times (-1) = 9$.`,
          },
          // Menengah
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Hitung $1 + 2 - 3 - 4 + 5 + 6 - 7 - 8 + \cdots + 97 + 98 - 99 - 100$. ${NEG}`, answer: -100,
            explanation: r`Kelompokkan per empat suku: $(4k+1) + (4k+2) - (4k+3) - (4k+4) = -4$. Ada $100 : 4 = 25$ kelompok, jadi jumlahnya $25 \times (-4) = -100$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Hitung $49 \times 51 - 48 \times 52$.`, answer: 3,
            explanation: r`$49 \times 51 = 50^2 - 1$ dan $48 \times 52 = 50^2 - 4$. Selisihnya $-1 - (-4) = 3$.`,
          },
          {
            type: "FRACTION", points: 2, prompt: r`[Menengah] Nyatakan $0{,}2\overline{7} = 0{,}2777\ldots$ sebagai pecahan paling sederhana. ${FRAC}`, answer: "5/18",
            explanation: r`Misalkan $x = 0{,}2777\ldots$ Maka $10x = 2{,}777\ldots$ dan $100x = 27{,}777\ldots$ Kurangkan: $90x = 25$, jadi $x = \frac{25}{90} = \frac{5}{18}$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Hitung $(2^{12} + 2^{12}) : 2^{10}$.`, answer: 8,
            explanation: r`$2^{12} + 2^{12} = 2 \cdot 2^{12} = 2^{13}$, lalu $2^{13} : 2^{10} = 2^3 = 8$.`,
          },
          {
            type: "FRACTION", points: 2, prompt: r`[Menengah] Hitung $\dfrac{1}{2 \cdot 4} + \dfrac{1}{4 \cdot 6} + \dfrac{1}{6 \cdot 8} + \cdots + \dfrac{1}{18 \cdot 20}$. ${FRAC}`, answer: "9/40",
            explanation: r`Selisih faktor penyebut 2, jadi setiap suku $= \frac12\left(\frac1n - \frac1{n+2}\right)$. Jumlahnya $\frac12\left(\frac12 - \frac1{20}\right) = \frac12 \cdot \frac{9}{20} = \frac{9}{40}$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Hitung $1^2 - 2^2 + 3^2 - 4^2 + \cdots + 39^2 - 40^2$. ${NEG}`, answer: -820,
            explanation: r`Setiap pasangan $k^2 - (k+1)^2 = -\bigl(k + (k+1)\bigr)$. Jadi jumlahnya $-(1 + 2 + \cdots + 40) = -\frac{40 \cdot 41}{2} = -820$.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: r`[Menengah] Urutan dari yang terkecil untuk $2^{50}$, $3^{30}$, dan $5^{20}$ adalah…`,
            options: [r`$5^{20} < 3^{30} < 2^{50}$`, r`$2^{50} < 3^{30} < 5^{20}$`, r`$3^{30} < 5^{20} < 2^{50}$`, r`$5^{20} < 2^{50} < 3^{30}$`], answer: "A",
            explanation: r`Samakan pangkatnya menjadi 10: $2^{50} = 32^{10}$, $3^{30} = 27^{10}$, $5^{20} = 25^{10}$. Karena $25 < 27 < 32$, urutannya $5^{20} < 3^{30} < 2^{50}$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Hitung $2026^2 - 2025 \times 2027$.`, answer: 1,
            explanation: r`$2025 \times 2027 = (2026 - 1)(2026 + 1) = 2026^2 - 1$, jadi selisihnya $1$.`,
          },
          // Tantangan
          {
            type: "FRACTION", points: 3, prompt: r`[Tantangan] Hitung $\left(1 - \dfrac{1}{2^2}\right)\left(1 - \dfrac{1}{3^2}\right)\left(1 - \dfrac{1}{4^2}\right)\cdots\left(1 - \dfrac{1}{10^2}\right)$. ${FRAC}`, answer: "11/20",
            explanation: r`$1 - \frac1{k^2} = \frac{(k-1)(k+1)}{k \cdot k}$. Hasil kalinya $\frac{1 \cdot 3}{2 \cdot 2} \cdot \frac{2 \cdot 4}{3 \cdot 3} \cdots \frac{9 \cdot 11}{10 \cdot 10}$; hampir semua faktor meniadakan dan tersisa $\frac12 \cdot \frac{11}{10} = \frac{11}{20}$.`,
          },
          {
            type: "FRACTION", points: 3, prompt: r`[Tantangan] Hitung $\dfrac{1}{1 + 2} + \dfrac{1}{1 + 2 + 3} + \dfrac{1}{1 + 2 + 3 + 4} + \cdots + \dfrac{1}{1 + 2 + \cdots + 10}$. ${FRAC}`, answer: "9/11",
            explanation: r`$1 + 2 + \cdots + n = \frac{n(n+1)}{2}$, jadi setiap suku $= \frac{2}{n(n+1)} = 2\left(\frac1n - \frac1{n+1}\right)$ untuk $n = 2, \ldots, 10$. Jumlahnya $2\left(\frac12 - \frac1{11}\right) = 2 \cdot \frac{9}{22} = \frac{9}{11}$.`,
          },
          {
            type: "NUMERIC", points: 3, prompt: r`[Tantangan] Jika $4^n + 4^n + 4^n + 4^n = 2^{30}$, berapa $n$?`, answer: 14,
            explanation: r`Ruas kiri $= 4 \cdot 4^n = 4^{n+1} = 2^{2n+2}$. Jadi $2n + 2 = 30$ dan $n = 14$.`,
          },
          {
            type: "FRACTION", points: 3, prompt: r`[Tantangan] Hitung $0{,}\overline{12} + 0{,}\overline{3} \times 0{,}\overline{6}$. ${FRAC}`, answer: "34/99",
            explanation: r`$0{,}\overline{12} = \frac{12}{99} = \frac{4}{33}$, $0{,}\overline{3} = \frac13$, $0{,}\overline{6} = \frac23$. Jadi $\frac{4}{33} + \frac29 = \frac{12}{99} + \frac{22}{99} = \frac{34}{99}$.`,
          },
        ],
      },
    },

    // ───────────────────────────── Alphametics dan Cryptarithm ─────────────────────────────
    {
      lessonTitle: ALPHA,
      latihan: "Latihan — Alphametics / Cryptarithm",
      warmup: {
        title: `Pemanasan — ${ALPHA}`,
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: r`Angka $a$ dan $b$ memenuhi $a + b = 7$. Berapa $\overline{ab} + \overline{ba}$?`, answer: 77,
            hints: [r`Tulis dengan nilai tempat: $\overline{ab} = 10a + b$ dan $\overline{ba} = 10b + a$.`, r`Jumlahnya $11a + 11b = 11(a + b)$.`],
            explanation: r`$\overline{ab} + \overline{ba} = 11(a + b) = 11 \times 7 = 77$. Contoh: $16 + 61 = 77$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`Pada $\overline{AB} - \overline{BA} = 54$, berapa $A - B$?`, answer: 6,
            hints: [r`$\overline{AB} - \overline{BA} = (10A + B) - (10B + A)$.`, r`Hasilnya $9(A - B)$, jadi $9(A - B) = 54$.`],
            explanation: r`$9(A - B) = 54$, jadi $A - B = 6$. Contoh: $71 - 17 = 54$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`Angka $a$, $b$, $c$ memenuhi $a + b + c = 14$. Berapa $\overline{abc} + \overline{bca} + \overline{cab}$?`, answer: 1554,
            hints: ["Setiap angka muncul sekali sebagai ratusan, sekali sebagai puluhan, dan sekali sebagai satuan.", r`Jumlahnya $111(a + b + c)$.`],
            explanation: r`$111(a + b + c) = 111 \times 14 = 1554$.`,
          },
          {
            type: "STEPS", points: 1, prompt: r`Pada penjumlahan $\text{IT} + \text{IT} = \text{TOO}$, huruf berbeda mewakili angka berbeda. Tentukan angkanya satu per satu.`,
            steps: [
              { prompt: r`Hasilnya tiga angka dari jumlah dua bilangan dua angka. Berapa $T$?`, answer: "1" },
              { prompt: r`Kolom satuan: $T + T$ memberi angka $O$. Berapa $O$?`, answer: "2" },
              { prompt: r`Kolom puluhan: $I + I = O + 10T$. Berapa $I$?`, answer: "6" },
            ],
            hints: [r`Jumlah dua bilangan dua angka kurang dari 200, jadi angka pertama hasilnya hanya bisa 1.`, r`$T + T = 1 + 1 = 2$ tanpa simpanan.`, r`$2I = 2 + 10 = 12$.`],
            explanation: r`$T = 1$, lalu $O = 2$, lalu $2I = 12$ sehingga $I = 6$. Periksa: $61 + 61 = 122$.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: r`Jumlah dua bilangan tiga angka adalah bilangan empat angka $\overline{ABCD}$. Angka $A$ pasti…`,
            options: ["1", "1 atau 2", "9", "bisa angka berapa saja"], answer: "A",
            hints: [r`Jumlah terbesar yang mungkin adalah $999 + 999$.`, r`$999 + 999 = 1998 < 2000$.`],
            explanation: r`Jumlahnya paling besar $1998$, jadi bilangan empat angka itu selalu diawali 1: angka itu adalah simpanan dari kolom ratusan.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`Bilangan tiga angka $N$ dikurangi jumlah angka-angkanya hasilnya $\overline{2D5}$. Berapa $D$?`, answer: 2,
            hints: [r`$N$ dikurangi jumlah angkanya selalu habis dibagi 9.`, r`Jadi $2 + D + 5$ harus habis dibagi 9.`],
            explanation: r`$2 + D + 5 = 7 + D$ habis dibagi 9, jadi $D = 2$. Misalnya $N = 230$: $230 - 5 = 225$.`,
          },
          {
            type: "FIND_MISTAKE", points: 1, prompt: "Seorang siswa ingin mencari bilangan dua angka AB yang jika dikali 4 menjadi BA.",
            lines: ["4 × (10A + B) = 10B + A", "40A + 4B = 10B + A", "41A = 6B", "Jadi B = 41A : 6"],
            wrongIndex: 2, correction: "",
            hints: ["Pindahkan semua suku A ke kiri dan semua suku B ke kanan.", "40A − A = 39A, bukan 41A."],
            explanation: r`Dari $40A + 4B = 10B + A$ diperoleh $39A = 6B$, yaitu $13A = 2B$. Karena $B \le 9$, maka $13A \le 18$, jadi $A \le 1$; $A = 1$ memberi $B = 6{,}5$, bukan angka. Bilangan seperti itu tidak ada.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: r`Untuk setiap angka $a$, $b$, $c$, bilangan $\overline{abc} - \overline{cba}$ selalu habis dibagi…`,
            options: ["99", "100", "101", "111"], answer: "A",
            hints: [r`Tulis dengan nilai tempat: $(100a + 10b + c) - (100c + 10b + a)$.`, "Angka tengah saling meniadakan."],
            explanation: r`$\overline{abc} - \overline{cba} = 99a - 99c = 99(a - c)$.`,
          },
        ],
      },
      check: {
        title: `Uji pemahaman — ${ALPHA}`,
        questions: [
          // Dasar
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Angka $a$ dan $b$ memenuhi $\overline{ab} + \overline{ba} = 143$. Berapa $a + b$?`, answer: 13,
            explanation: r`$\overline{ab} + \overline{ba} = 11(a + b) = 143$, jadi $a + b = 13$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Diketahui $\overline{abc} + \overline{bca} + \overline{cab} = 2109$. Berapa $a + b + c$?`, answer: 19,
            explanation: r`$111(a + b + c) = 2109$, jadi $a + b + c = 2109 : 111 = 19$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Pada $\overline{abc} - \overline{cba} = 594$, berapa $a - c$?`, answer: 6,
            explanation: r`$99(a - c) = 594$, jadi $a - c = 6$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Pada $\text{BAD} + \text{BAD} = \text{ADD}$, huruf berbeda mewakili angka berbeda dan huruf pertama tidak nol. Berapa bilangan BAD?`, answer: 250,
            explanation: r`Satuan: $D + D$ berakhir $D$, jadi $D = 0$. Puluhan: $A + A = 0 + 10c$ dengan $A \ne 0$, jadi $A = 5$ dan simpanan 1. Ratusan: $2B + 1 = A = 5$, jadi $B = 2$. Periksa: $250 + 250 = 500$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Pada $\text{SO} + \text{SO} + \text{SO} = \text{TOO}$, huruf berbeda mewakili angka berbeda. Berapa bilangan TOO?`, answer: 255,
            explanation: r`Satuan: $3O$ berakhir $O$, jadi $2O$ berakhir 0: $O = 0$ atau $5$. Dengan $O = 0$: $3S = 10T$, tidak ada angka yang cocok. Dengan $O = 5$ (simpanan 1): $3S + 1 = 5 + 10T$, yaitu $3S = 4 + 10T$, sehingga $S = 8$, $T = 2$. Periksa: $85 \times 3 = 255$.`,
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: r`[Dasar] Jika $\overline{ABCD} \times 5$ masih bilangan empat angka, maka $A$ adalah…`,
            options: ["1", "2", "4", "5"], answer: "A",
            explanation: r`$\overline{ABCD} \times 5 < 10\,000$ berarti $\overline{ABCD} < 2000$, jadi $A = 1$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Angka berapa yang harus menggantikan $\square$ agar $\overline{4\square7}$ habis dibagi 9?`, answer: 7,
            explanation: r`Jumlah angkanya $4 + \square + 7 = 11 + \square$ harus kelipatan 9, jadi $\square = 7$: $477 = 9 \times 53$.`,
          },
          {
            type: "NUMERIC", points: 1, prompt: r`[Dasar] Pada $\text{AA} + \text{BB} = \text{CBC}$, huruf berbeda mewakili angka berbeda. Berapa bilangan CBC?`, answer: 121,
            explanation: r`$\text{AA} + \text{BB} = 11(A + B)$ adalah bilangan tiga angka, jadi $C = 1$ dan hasilnya $\overline{1B1}$. Kelipatan 11 berbentuk $\overline{1B1}$ hanya $121$ ($B = 2$), sehingga $A + B = 11$ dan $A = 9$: $99 + 22 = 121$.`,
          },
          // Menengah
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Pada $\text{TOO} + \text{TOO} = \text{FOUR}$, huruf berbeda mewakili angka berbeda dan huruf pertama tidak nol. Berapa bilangan FOUR?`, answer: 1754,
            explanation: r`$F = 1$. Satuan dan puluhan sama-sama $O + O$: satuan memberi $R$, puluhan memberi $U$ (ditambah simpanan). Ratusan: $2T + c = O + 10$. Mencoba $T = 5, \ldots, 9$ dengan semua huruf berbeda hanya menyisakan $T = 8$, $O = 7$: $877 + 877 = 1754$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Pada $\text{BA} \times \text{BA} = \text{ACA}$, huruf berbeda mewakili angka berbeda. Berapa bilangan ACA?`, answer: 676,
            explanation: r`Kuadrat $\text{BA}$ harus berakhir $A$, jadi $A \in \{0, 1, 5, 6\}$; hasil tiga angka berarti $\text{BA} \le 31$. Bilangan dengan angka depan $A$ dan angka akhir $A$: $A = 6$ dengan $26^2 = 676$. Periksa yang lain: $11^2 = 121$ ($B = A$), $15^2 = 225$, $21^2 = 441$, $25^2 = 625$ — tidak berbentuk $\overline{ACA}$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Bilangan tiga angka $N$ dikurangi jumlah angka-angkanya hasilnya $\overline{7D1}$. Berapa $N$ terkecil yang mungkin?`, answer: 720,
            explanation: r`$N - S(N)$ habis dibagi 9, jadi $7 + D + 1$ kelipatan 9 dan $D = 1$. Dengan $N = \overline{ABC}$: $99A + 9B = 711$, yaitu $11A + B = 79$, jadi $A = 7$, $B = 2$, dan $C$ bebas. $N$ terkecil $720$: $720 - 9 = 711$.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Ada berapa bilangan dua angka yang sama dengan 7 kali jumlah angka-angkanya?`, answer: 4,
            explanation: r`$10a + b = 7(a + b)$ memberi $3a = 6b$, yaitu $a = 2b$. Dengan $a \le 9$: $b = 1, 2, 3, 4$, jadi $21, 42, 63, 84$ — ada 4.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] $A$ dan $B$ angka bukan nol. Ada berapa bilangan $\overline{AB}$ sehingga $\overline{AB} - \overline{BA}$ adalah bilangan kuadrat positif?`, answer: 13,
            explanation: r`$\overline{AB} - \overline{BA} = 9(A - B)$ kuadrat positif berarti $A - B$ kuadrat positif: $1$ atau $4$ ($9$ tidak mungkin karena $B \ge 1$). $A - B = 1$: $21, 32, \ldots, 98$ (8 bilangan). $A - B = 4$: $51, 62, 73, 84, 95$ (5 bilangan). Totalnya 13.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Pada $\text{WE} + \text{WE} = \text{MEN}$, huruf berbeda mewakili angka berbeda dan huruf pertama tidak nol. Ada berapa penyelesaian?`, answer: 4,
            explanation: r`$M = 1$. Satuan: $2E = N + 10c$. Puluhan: $2W + c = E + 10$. Mencoba setiap $E$: $62 + 62 = 124$, $74 + 74 = 148$, $75 + 75 = 150$, $87 + 87 = 174$. Yang lain gugur karena ada huruf yang bernilai sama. Ada 4 penyelesaian.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] Pada perkalian $\overline{3\square} \times \square = \overline{\square 4 8}$, setiap kotak berisi satu angka (boleh sama). Ada berapa kemungkinan perkalian yang benar?`, answer: 2,
            explanation: r`Angka satuan hasil kali harus 8, lalu angka puluhan harus 4. Mencoba pasangan yang satuannya 8: hanya $31 \times 8 = 248$ dan $37 \times 4 = 148$ yang cocok. Ada 2.`,
          },
          {
            type: "NUMERIC", points: 2, prompt: r`[Menengah] $a$ dan $b$ angka bukan nol dengan $\overline{ab} + \overline{ba} = 99$. Berapa jumlah semua bilangan $\overline{ab}$ yang mungkin?`, answer: 396,
            explanation: r`$11(a + b) = 99$, jadi $a + b = 9$: $18, 27, 36, 45, 54, 63, 72, 81$. Jumlahnya $8 \times \frac{18 + 81}{2} = 4 \times 99 = 396$.`,
          },
          // Tantangan
          {
            type: "NUMERIC", points: 3, prompt: r`[Tantangan] Angka $1, 2, \ldots, 9$ masing-masing dipakai tepat sekali dalam penjumlahan $\overline{ABC} + \overline{DEF} = \overline{GHI}$. Berapa $G + H + I$?`, answer: 18,
            explanation: r`Tulis $S(\cdot)$ untuk jumlah angka dan $k$ untuk banyaknya simpanan. Setiap simpanan mengurangi jumlah angka sebesar 9, jadi $S(\overline{ABC}) + S(\overline{DEF}) = S(\overline{GHI}) + 9k$. Semua angka terpakai: $2\,S(\overline{GHI}) + 9k = 45$. Hasilnya tetap tiga angka, jadi $k \le 2$; agar ruas kiri ganjil, $k = 1$ dan $S(\overline{GHI}) = 18$. Contoh: $218 + 349 = 567$.`,
          },
          {
            type: "NUMERIC", points: 3, prompt: r`[Tantangan] Pada $\text{AB} + \text{AB} + \text{AB} = \text{CDD}$, huruf berbeda mewakili angka berbeda dan huruf pertama tidak nol. Ada berapa penyelesaian?`, answer: 2,
            explanation: r`$3 \cdot \overline{AB} = \overline{CDD} = 100C + 11D$. Mencoba bilangan tiga angka berbentuk $\overline{CDD}$ yang habis dibagi 3 dan hasil baginya punya angka berbeda dari $C$ dan $D$: $177 = 3 \times 59$ dan $288 = 3 \times 96$. Yang lain gugur (misalnya $111 = 3 \times 37$ memberi $C = D$). Ada 2.`,
          },
          {
            type: "NUMERIC", points: 3, prompt: r`[Tantangan] Ada berapa bilangan tiga angka yang sama dengan 37 kali jumlah angka-angkanya?`, answer: 15,
            explanation: r`$100a + 10b + c = 37(a + b + c)$ memberi $63a = 27b + 36c$, yaitu $7a = 3b + 4c$. Menghitung pasangan $(b, c)$ untuk setiap $a$: $111, 222, \ldots, 999$ (9 bilangan berangka kembar) ditambah $370, 407, 481, 518, 592, 629$. Totalnya 15.`,
          },
          {
            type: "NUMERIC", points: 3, prompt: r`[Tantangan] Pada $\text{ON} + \text{ON} + \text{ON} = \text{GO}$, huruf berbeda mewakili angka berbeda dan huruf pertama tidak nol. Ada berapa penyelesaian?`, answer: 3,
            explanation: r`Hasilnya masih dua angka, jadi $\text{ON} \le 33$ dan $O \in \{1, 2, 3\}$. Kolom satuan: $3N$ harus berakhir $O$. $O = 1$: $N = 7$, dan $17 \times 3 = 51$. $O = 2$: $N = 4$, dan $24 \times 3 = 72$. $O = 3$: $N = 1$, dan $31 \times 3 = 93$. Ketiganya memakai huruf berbeda, jadi ada 3 penyelesaian.`,
          },
        ],
      },
    },
  ],
};
