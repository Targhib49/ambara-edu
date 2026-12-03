/**
 * Intermediate Math — Bab 5: Kesebangunan, book-style remake (Dec 2026).
 * Consumed by scripts/setup-math-bab.ts. Same lesson shape as Bab 1–3
 * (intro markdown → inline PDF from `Mid Math/Buku/<dir>` → self-check
 * markdown), but no single "Latihan Mandiri": each Sesi gets its Pemanasan +
 * Uji pemahaman pair from math-bab5-pairs.ts via scripts/setup-math-pairs.ts.
 */
import type { BookBabContent, Block } from "./math-types";
import { BAB5_PAIRS } from "./math-bab5-pairs";

const intro = (title: string, lines: string[], book: string): Block => ({
  type: "MARKDOWN",
  markdown: [
    `## ${title}`,
    "",
    ...lines,
    "",
    "**Cara belajar sesi ini**",
    "1. Kerjakan kotak *Coba Tebak Dulu* di halaman pertama **sebelum** membaca lebih jauh.",
    "2. Baca setiap bagian. Setiap kali ada *Cek Cepat*, berhenti dan kerjakan dulu.",
    "3. Kerjakan Latihan, lalu cocokkan dengan kunci jawaban di halaman terakhir.",
    "",
    `> 📘 ${book}`,
  ].join("\n"),
});

/** The closing text names the lesson's quiz pair, with its real question counts. */
const closing = (lessonTitle: string, items: string[], formatNote = ""): Block => {
  const pair = BAB5_PAIRS.sesi.find((p) => p.lessonTitle === lessonTitle);
  if (!pair) throw new Error(`no quiz pair for "${lessonTitle}"`);
  return {
    type: "MARKDOWN",
    markdown: [
      "## Cek Diri",
      "Sebelum lanjut, jujurlah pada dirimu sendiri. Apakah kamu sudah bisa…",
      "",
      ...items.map((i) => `- [ ] ${i}`),
      "",
      "Ada yang belum? Buka lagi bagian PDF yang sesuai dan coba ulang soal latihannya. Kunci jawaban ada di halaman terakhir PDF.",
      "",
      "---",
      "",
      `Lanjut ke **Pemanasan** (${pair.warmup.questions.length} soal, ada petunjuk langkah), lalu **Uji pemahaman** (${pair.check.questions.length} soal, dinilai).${formatNote ? ` ${formatNote}` : ""} 💪`,
    ].join("\n"),
  };
};

const DEG_NOTE = "Besar sudut ditulis angkanya saja, tanpa tanda derajat: `72`, bukan `72°`.";
const DEC_NOTE = "Desimal memakai titik, misalnya `7.5`.";

export const BAB5: BookBabContent = {
  chapterTitle: "Bab 5: Kesebangunan",
  pdfPrefix: "Bab5-",
  sesi: [

    // ───────────────────────────── Sesi 23 ─────────────────────────────
    {
      title: "Sesi 23 — Sudut: Penyiku, Pelurus & Bertolak Belakang",
      blocks: [
        intro(
          "Sudut: Penyiku, Pelurus & Bertolak Belakang",
          [
            "Pukul 04.00, berapa derajat sudut antara kedua jarum jam? Dan kalau gunting dibuka 35°, berapa sudut di antara pegangannya?",
            "",
            "Bab 5 dimulai dari **sudut**: cara menamai dan menaksirnya, pasangan **penyiku** dan **pelurus**, sudut **bertolak belakang** pada dua garis yang berpotongan, sudut di sekeliling satu titik, dan soal sudut yang diselesaikan dengan aljabar.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 5 Subbab A (hal. 163–167). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab5-sesi23", fileName: "Bab5-Sesi23-Penyiku-Pelurus-Bertolak-Belakang.pdf" },
        closing(
          "Sesi 23 — Sudut: Penyiku, Pelurus & Bertolak Belakang",
          [
            "menamai sudut dengan titik sudut di tengah dan menaksir besarnya,",
            "menentukan penyiku dan pelurus sebuah sudut,",
            "menjelaskan mengapa sudut bertolak belakang sama besar,",
            "memakai jumlah 360° untuk sudut di sekeliling satu titik,",
            "menyusun dan menyelesaikan persamaan dari hubungan sudut.",
          ],
          DEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 24 ─────────────────────────────
    {
      title: "Sesi 24 — Garis Sejajar & Garis Transversal",
      blocks: [
        intro(
          "Garis Sejajar & Garis Transversal",
          [
            "Anak tangga yang sejajar, garis parkir yang miring: satu garis memotong dua garis sejajar dan membentuk delapan sudut. Berapa yang perlu diukur supaya kedelapannya diketahui?",
            "",
            "Sesi ini mengenalkan pasangan **sehadap**, **berseberangan** (dalam dan luar), dan **sepihak**, menghitung kedelapan sudut dari satu sudut, menyusun persamaan dari pasangan sudut, dan memeriksa apakah dua garis benar-benar sejajar.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 5 Subbab A (hal. 167–170). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab5-sesi24", fileName: "Bab5-Sesi24-Garis-Sejajar-Transversal.pdf" },
        closing(
          "Sesi 24 — Garis Sejajar & Garis Transversal",
          [
            "mengenali sudut dalam, sudut luar, dan pasangan sehadap, berseberangan, serta sepihak,",
            "menghitung kedelapan sudut dari satu sudut yang diketahui,",
            "menyusun persamaan dari pasangan sudut yang sama besar atau berjumlah 180°,",
            "memeriksa apakah dua garis sejajar dari sepasang sudut,",
            "memakai garis bantu sejajar untuk sudut zig-zag.",
          ],
          DEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 25 ─────────────────────────────
    {
      title: "Sesi 25 — Sudut dalam Segitiga & Segi Empat",
      blocks: [
        intro(
          "Sudut dalam Segitiga & Segi Empat",
          [
            "Sobek ketiga pojok segitiga kertas dan susun berdampingan: selalu jadi garis lurus. Mengapa, untuk segitiga apa pun?",
            "",
            "Sesi ini membuktikan **jumlah sudut segitiga 180°** dengan garis bantu sejajar, lalu memakainya untuk segitiga sama kaki dan sama sisi, **sudut luar** segitiga, sudut **segi empat** dan jajargenjang, serta soal sudut yang berbanding.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 5 Subbab A, Latihan 5.1 (hal. 168–170). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab5-sesi25", fileName: "Bab5-Sesi25-Sudut-Segitiga-Segi-Empat.pdf" },
        closing(
          "Sesi 25 — Sudut dalam Segitiga & Segi Empat",
          [
            "membuktikan dan memakai jumlah sudut segitiga 180°,",
            "menghitung sudut segitiga sama kaki, sama sisi, dan siku-siku,",
            "memakai sudut luar = jumlah dua sudut dalam yang jauh,",
            "memakai jumlah sudut segi empat 360° dan sifat sudut jajargenjang,",
            "menyelesaikan soal sudut yang berbanding atau memakai variabel.",
          ],
          DEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 26 ─────────────────────────────
    {
      title: "Sesi 26 — Arti Kesebangunan",
      blocks: [
        intro(
          "Arti Kesebangunan",
          [
            "Bendera upacara 120 × 180 cm dan bendera meja yang tingginya 10 cm: berapa panjang bendera meja supaya bentuknya persis sama?",
            "",
            "Sesi ini mendefinisikan **sebangun** lewat dua syarat (sudut bersesuaian sama besar dan sisi bersesuaian sebanding), mengenalkan **faktor skala**, mencari sisi yang belum diketahui dengan perbandingan senilai, dan membedakan sebangun dengan **kongruen**.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 5 Subbab B (hal. 170–174). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab5-sesi26", fileName: "Bab5-Sesi26-Arti-Kesebangunan.pdf" },
        closing(
          "Sesi 26 — Arti Kesebangunan",
          [
            "memeriksa kedua syarat kesebangunan,",
            "menentukan sisi dan sudut yang bersesuaian dari urutan huruf,",
            "menghitung faktor skala perbesaran atau perkecilan,",
            "mencari sisi yang belum diketahui dengan perbandingan senilai,",
            "membedakan sebangun dan kongruen.",
          ],
          DEC_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 27 ─────────────────────────────
    {
      title: "Sesi 27 — Kesebangunan Segitiga",
      blocks: [
        intro(
          "Kesebangunan Segitiga",
          [
            "Penyangga papan tulis berbentuk A dengan palang mendatar: apakah segitiga kecil di atas palang sebangun dengan segitiga besar? Berapa panjang palangnya?",
            "",
            "Sesi ini memberi jalan pintas untuk segitiga: **dua sudut sama** sudah cukup, atau **ketiga sisi sebanding**. Lalu kita mencari pasangan sisi lewat sudut di depannya, dan menghitung sisi pada **segitiga bersarang** dan bentuk **dasi kupu-kupu**.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 5 Subbab C (hal. 174–181). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab5-sesi27", fileName: "Bab5-Sesi27-Kesebangunan-Segitiga.pdf" },
        closing(
          "Sesi 27 — Kesebangunan Segitiga",
          [
            "memakai syarat sudut–sudut untuk segitiga sebangun,",
            "memeriksa kesebangunan dari ketiga sisi,",
            "memasangkan sisi yang berhadapan dengan sudut yang sama,",
            "menghitung sisi segitiga bersarang dengan AB = AD + DB,",
            "menghitung sisi pada bentuk dasi kupu-kupu.",
          ],
          DEC_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 28 ─────────────────────────────
    {
      title: "Sesi 28 — Pengayaan: Mengukur yang Tak Terjangkau & Python",
      blocks: [
        intro(
          "Pengayaan: Mengukur yang Tak Terjangkau & Python",
          [
            "Berapa tinggi tiang bendera sekolah, tanpa memanjat? Berapa lebar sungai, tanpa menyeberang?",
            "",
            "Sesi ini **pengayaan**. Segitiga sebangun dipakai untuk mengukur tinggi dari **bayangan** dan dengan **cermin**, dan lebar sungai dengan pasak. Lalu kita menulis program **Python** yang memeriksa kesebangunan dan menghitung banyak ukuran sekaligus.",
            "",
            "Baca PDF-nya dulu, lalu jalankan kode di editor di bawah PDF. Tebak hasilnya sebelum menekan *Run*!",
          ],
          "Perluasan Buku Siswa Matematika Kelas VII, Bab 5 Subbab C. PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab5-sesi28", fileName: "Bab5-Sesi28-Mengukur-Tak-Terjangkau-Python.pdf" },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Sebangun atau Tidak?",
            "",
            "Jalankan kode di bawah. Lalu tambahkan baris `print(sebangun([5, 12, 13], [15, 36, 39]))` dan tebak hasilnya dulu. Coba juga dua segitiga buatanmu sendiri.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "def sebangun(s1, s2):",
            "    a, b, c = sorted(s1)",
            "    p, q, r = sorted(s2)",
            "    return p * b == q * a and p * c == r * a",
            "",
            "print(sebangun([3, 4, 5], [10, 6, 8]))",
            "print(sebangun([2, 3, 4], [4, 6, 9]))",
            "",
          ].join("\n"),
        },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Tinggi dari Bayangan",
            "",
            "Ganti tongkatnya menjadi 1 m dengan bayangan 1.25 m, dan tambahkan bendamu sendiri ke daftar. Ingat: desimal di Python memakai **titik**.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "tongkat = 1.5",
            "bayangan_tongkat = 2",
            "k = tongkat / bayangan_tongkat",
            "",
            "for nama, bayangan in [(\"tiang\", 12), (\"pohon\", 8), (\"gedung\", 20)]:",
            "    print(nama, bayangan * k)",
            "",
          ].join("\n"),
        },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Cara Cermin",
            "",
            "Program ini menghitung tinggi gedung dengan cara cermin. Ubah angkanya untuk mata setinggi 1.6 m, jarak ke cermin 2 m, dan jarak cermin ke pohon 10 m. Hasilnya harus 8.0.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "mata = 1.5",
            "ke_cermin = 2",
            "cermin_ke_gedung = 16",
            "print(cermin_ke_gedung * mata / ke_cermin)",
            "",
          ].join("\n"),
        },
        closing(
          "Sesi 28 — Pengayaan: Mengukur yang Tak Terjangkau & Python",
          [
            "menghitung tinggi benda dari bayangannya,",
            "menghitung tinggi dengan cermin datar,",
            "menghitung lebar sungai dengan dua segitiga sebangun,",
            "memeriksa kesebangunan dengan perkalian silang di Python,",
            "menghitung banyak ukuran sekaligus dengan perulangan.",
          ],
          DEC_NOTE
        ),
      ],
    },
  ],
};
