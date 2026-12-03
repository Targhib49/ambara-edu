/**
 * Intermediate Math — Bab 4: Bentuk Aljabar, book-style remake (Dec 2026).
 * Consumed by scripts/setup-math-bab.ts. Same lesson shape as Bab 1–3
 * (intro markdown → inline PDF from `Mid Math/Buku/<dir>` → self-check
 * markdown), but no single "Latihan Mandiri": each Sesi gets its Pemanasan +
 * Uji pemahaman pair from math-bab4-pairs.ts via scripts/setup-math-pairs.ts.
 */
import type { BookBabContent, Block } from "./math-types";
import { BAB4_PAIRS } from "./math-bab4-pairs";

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
  const pair = BAB4_PAIRS.sesi.find((p) => p.lessonTitle === lessonTitle);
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

const NEG_NOTE = "Bilangan negatif ditulis dengan tanda minus biasa, misalnya `-3`.";

export const BAB4: BookBabContent = {
  chapterTitle: "Bab 4: Bentuk Aljabar",
  pdfPrefix: "Bab4-",
  sesi: [
    // ───────────────────────────── Sesi 17 ─────────────────────────────
    {
      title: "Sesi 17 — Mengenal Bentuk Aljabar",
      blocks: [
        intro(
          "Mengenal Bentuk Aljabar",
          [
            "Berapa kursi untuk 25 meja kantin yang disusun berderet? Daripada menggambar 25 meja, kita bisa memakai satu huruf untuk \"banyak meja\" dan menulis satu rumus untuk semua ukuran deretan.",
            "",
            "Sesi ini memperkenalkan **variabel** dan **bentuk aljabar**: cara mengubah pola menjadi rumus, nama setiap bagian (suku, koefisien, variabel, konstanta), aturan menulisnya, dan arti setiap bagian dalam sebuah konteks.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 4 Subbab A (hal. 125–131). PDF ini 9 halaman."
        ),
        { type: "PDF", dir: "bab4-sesi17", fileName: "Bab4-Sesi17-Mengenal-Bentuk-Aljabar.pdf" },
        closing(
          "Sesi 17 — Mengenal Bentuk Aljabar",
          [
            "mengubah pola menjadi bentuk aljabar dengan memisahkan bagian yang tetap dan yang berubah,",
            "menunjuk suku, koefisien, variabel, dan konstanta, termasuk tandanya,",
            "menulis bentuk aljabar dengan aturan yang benar (3n, x, −x, ab, y²),",
            "memakai dua variabel untuk dua kuantitas yang berbeda,",
            "menjelaskan arti koefisien dan konstanta dalam sebuah konteks.",
          ],
          NEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 18 ─────────────────────────────
    {
      title: "Sesi 18 — Substitusi & Menulis Bentuk Aljabar",
      blocks: [
        intro(
          "Substitusi & Menulis Bentuk Aljabar",
          [
            "Jika x = −3, berapa x²? Jawaban \"−9\" sangat sering muncul, dan salah. Sesi ini tentang **substitusi**: mengganti variabel dengan bilangan untuk menghitung nilai bentuk aljabar, termasuk bilangan negatif dan pecahan.",
            "",
            "Kamu juga belajar menerjemahkan kalimat seperti \"4 kurang dari umur Sinta\" menjadi bentuk aljabar, dan memeriksa apakah hasil hitunganmu masuk akal.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 4 Subbab A (hal. 129–135). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab4-sesi18", fileName: "Bab4-Sesi18-Substitusi-Menulis-Bentuk-Aljabar.pdf" },
        closing(
          "Sesi 18 — Substitusi & Menulis Bentuk Aljabar",
          [
            "menghitung nilai bentuk aljabar untuk bilangan positif, negatif, dan pecahan,",
            "membedakan (−3)², −3², 2x², dan (2x)²,",
            "membuat tabel nilai dan membaca perubahannya,",
            "menerjemahkan \"lebih dari\", \"kurang dari\", dan \"dikurangkan dari\" dengan benar,",
            "menilai apakah hasil substitusi masuk akal dalam konteksnya.",
          ],
          NEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 19 ─────────────────────────────
    {
      title: "Sesi 19 — Suku Sejenis & Sifat-Sifat Aljabar",
      blocks: [
        intro(
          "Suku Sejenis & Sifat-Sifat Aljabar",
          [
            "3x + 2x = 5x, tetapi apakah 3x + 2y = 5xy? Dan jika x² dan 2x sama-sama bernilai 4 untuk x = 2, apakah keduanya \"sama\"?",
            "",
            "Sesi ini membahas bentuk aljabar yang **ekuivalen**, sifat **komutatif** dan **asosiatif**, dan cara menyederhanakan bentuk aljabar dengan menggabungkan **suku sejenis**, termasuk yang berkoefisien pecahan. Kamu juga belajar membuktikan bahwa dua bentuk ekuivalen.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 4 Subbab B (hal. 136–142). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab4-sesi19", fileName: "Bab4-Sesi19-Suku-Sejenis-Sifat-Aljabar.pdf" },
        closing(
          "Sesi 19 — Suku Sejenis & Sifat-Sifat Aljabar",
          [
            "menunjukkan dengan satu bilangan bahwa dua bentuk tidak ekuivalen,",
            "menyebut sifat komutatif atau asosiatif yang dipakai pada sebuah langkah,",
            "mengenali suku sejenis, termasuk x² yang tidak sejenis dengan x,",
            "menyederhanakan bentuk aljabar, juga yang berkoefisien pecahan atau desimal,",
            "membuktikan dua bentuk ekuivalen langkah demi langkah dengan alasannya.",
          ],
          "Koefisien desimal memakai **titik** (misalnya `2.5`), bilangan negatif ditulis `-3`."
        ),
      ],
    },

    // ───────────────────────────── Sesi 20 ─────────────────────────────
    {
      title: "Sesi 20 — Sifat Distributif: Menjabarkan & Memfaktorkan",
      blocks: [
        intro(
          "Sifat Distributif: Menjabarkan & Memfaktorkan",
          [
            "Apakah 3(x + 4) = 3x + 4? Apakah persegi bersisi (x + 2) luasnya x² + 4? Keduanya salah, dan diagram luas memperlihatkan alasannya.",
            "",
            "Sesi ini membahas **sifat distributif**: cara **menjabarkan** bentuk berkurung (termasuk pengali negatif dan perkalian dua kurung seperti (x + 2)(x + 3)), dan cara **memfaktorkan** dengan faktor sekutu terbesar dan bentuk sederhana seperti x² + 5x + 6.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 4 Subbab B (hal. 137–145). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab4-sesi20", fileName: "Bab4-Sesi20-Menjabarkan-Memfaktorkan.pdf" },
        closing(
          "Sesi 20 — Sifat Distributif: Menjabarkan & Memfaktorkan",
          [
            "menjelaskan a(b + c) = ab + ac dengan diagram luas,",
            "menjabarkan bentuk berkurung, termasuk pengali negatif dan tanda minus di depan kurung,",
            "memfaktorkan dengan faktor sekutu terbesar, lalu mengecek dengan menjabarkan,",
            "menjabarkan perkalian dua kurung seperti (x + 2)(x + 3) dan (x + 2)²,",
            "memfaktorkan x² + bx + c dengan mencari dua bilangan yang tepat.",
          ],
          NEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 21 ─────────────────────────────
    {
      title: "Sesi 21 — Pemodelan dengan Bentuk Aljabar",
      blocks: [
        intro(
          "Pemodelan dengan Bentuk Aljabar",
          [
            "Tarif taksi Rp10.000 untuk 2 km pertama lalu Rp5.000 per km: berapa biaya 7 km? Dan mengapa teka-teki \"pikirkan sebuah bilangan…\" selalu berakhir di angka yang sama?",
            "",
            "Sesi ini memakai semua yang sudah kamu pelajari di Bab 4 untuk **memodelkan** situasi nyata: lima langkah memodelkan, satu variabel untuk banyak kuantitas, aturan bertahap, membandingkan dua model dengan tabel, dan membuktikan teka-teki bilangan.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 4 Subbab C (hal. 146–151). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab4-sesi21", fileName: "Bab4-Sesi21-Pemodelan-Bentuk-Aljabar.pdf" },
        closing(
          "Sesi 21 — Pemodelan dengan Bentuk Aljabar",
          [
            "memodelkan situasi dengan lima langkah, termasuk menyebut batas berlakunya model,",
            "menyatakan beberapa kuantitas yang saling terkait dengan satu variabel,",
            "memodelkan tarif bertahap tanpa menghitung bagian pertama dua kali,",
            "membandingkan dua model dengan tabel dan menentukan kapan keduanya sama,",
            "membuktikan teka-teki bilangan dengan bentuk aljabar.",
          ],
          "Rupiah ditulis tanpa titik ribuan, misalnya `42000`."
        ),
      ],
    },

    // ───────────────────────────── Sesi 22 ─────────────────────────────
    {
      title: "Sesi 22 — Pengayaan: Pola, Teka-Teki Bilangan & Python",
      blocks: [
        {
          type: "MARKDOWN",
          markdown: [
            "## Pengayaan: Pola, Teka-Teki Bilangan & Python",
            "",
            "Sesi ini **pengayaan**. Kamu menulis **suku ke-n** sebuah pola, **merancang** teka-teki bilanganmu sendiri, lalu memakai **Python** untuk menghitung bentuk aljabar dan menguji apakah dua bentuk benar-benar sama.",
            "",
            "Baca PDF-nya dulu, lalu jalankan kode di editor di bawah PDF. Tebak hasilnya sebelum menekan *Run*!",
            "",
            "> 📘 Perluasan Buku Siswa Matematika Kelas VII, Bab 4. PDF ini 8 halaman.",
          ].join("\n"),
        },
        { type: "PDF", dir: "bab4-pengayaan", fileName: "Bab4-Pengayaan-Pola-Teka-Teki-Python.pdf" },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Suku ke-n",
            "",
            "Fungsi `suku` di bawah adalah pola 5, 8, 11, 14, … Jalankan, lalu ubah supaya mencetak pola **7, 11, 15, 19, …** Cek: suku ke-10 harus 43.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "def suku(n):",
            "    return 3 * n + 2",
            "",
            "for n in range(1, 11):",
            "    print(n, suku(n))",
            "",
          ].join("\n"),
        },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Apakah Dua Bentuk Setara?",
            "",
            "Kode ini menghitung berapa nilai n (dari −10 sampai 10) yang membuat kedua bentuk sama. Coba ganti `kanan` dengan `2 * n + 3`, lalu dengan `n * n`. Berapa nilai yang cocok sekarang, dan apa artinya?",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "cocok = 0",
            "for n in range(-10, 11):",
            "    kiri = 2 * (n + 3)",
            "    kanan = 2 * n + 6",
            "    if kiri == kanan:",
            "        cocok = cocok + 1",
            "print(cocok, 'dari 21 nilai cocok')",
            "",
          ].join("\n"),
        },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Rancang Teka-Tekimu",
            "",
            "Ubah langkah-langkah di dalam perulangan supaya hasilnya **selalu 10**, untuk setiap bilangan di daftar. Lalu buktikan dengan bentuk aljabar di kertas.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "for n in [4, 9, 25, 100, 2026]:",
            "    hasil = n * 2",
            "    hasil = hasil + 14",
            "    hasil = hasil // 2",
            "    hasil = hasil - n",
            "    print(n, hasil)",
            "",
          ].join("\n"),
        },
        closing(
          "Sesi 22 — Pengayaan: Pola, Teka-Teki Bilangan & Python",
          [
            "menulis suku ke-n pola dengan beda tetap dan mengeceknya dengan n = 1,",
            "mencari suku ke berapa yang bernilai tertentu, atau menunjukkan bahwa bilangan itu tidak muncul,",
            "merancang teka-teki bilangan yang hasilnya selalu sama dan membuktikannya,",
            "menulis bentuk aljabar sebagai fungsi Python dengan tanda *,",
            "menjelaskan mengapa satu nilai yang tidak cocok membantah kesetaraan, tetapi nilai yang cocok bukan bukti.",
          ],
          NEG_NOTE
        ),
      ],
    },
  ],
};
