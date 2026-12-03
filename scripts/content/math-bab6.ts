/**
 * Intermediate Math — Bab 6: Data dan Diagram, book-style remake (Dec 2026).
 * Consumed by scripts/setup-math-bab.ts. Same lesson shape as Bab 1–3
 * (intro markdown → inline PDF from `Mid Math/Buku/<dir>` → self-check
 * markdown), but no single "Latihan Mandiri": each Sesi gets its Pemanasan +
 * Uji pemahaman pair from math-bab6-pairs.ts via scripts/setup-math-pairs.ts.
 */
import type { BookBabContent, Block } from "./math-types";
import { BAB6_PAIRS } from "./math-bab6-pairs";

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
  const pair = BAB6_PAIRS.sesi.find((p) => p.lessonTitle === lessonTitle);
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

export const BAB6: BookBabContent = {
  chapterTitle: "Bab 6: Data dan Diagram",
  pdfPrefix: "Bab6-",
  sesi: [

    // ───────────────────────────── Sesi 29 ─────────────────────────────
    {
      title: "Sesi 29 — Investigasi Data: Pertanyaan, Tabel Turus & Diagram Titik",
      blocks: [
        intro(
          "Investigasi Data: Pertanyaan, Tabel Turus & Diagram Titik",
          [
            "Apakah teman sekelasmu cukup tidur? Daftar 20 angka sulit dibaca, tetapi setelah disusun, jawabannya terlihat.",
            "",
            "Bab 6 dimulai dari **investigasi data**: merumuskan **pertanyaan statistik**, mengumpulkan data, menyusunnya dalam **tabel turus** dan **diagram titik**, mengelompokkan data yang beragam, lalu menafsirkannya.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 6 Subbab A (hal. 185–193). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab6-sesi29", fileName: "Bab6-Sesi29-Investigasi-Data.pdf" },
        closing(
          "Sesi 29 — Investigasi Data: Pertanyaan, Tabel Turus & Diagram Titik",
          [
            "membedakan pertanyaan statistik dan bukan statistik,",
            "menjalankan empat langkah investigasi data,",
            "menyusun tabel turus dan memeriksa jumlah frekuensinya,",
            "membaca nilai paling sering dan jangkauan dari diagram titik,",
            "mengelompokkan data ke dalam selang yang tidak tumpang-tindih.",
          ],
          DEC_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 30 ─────────────────────────────
    {
      title: "Sesi 30 — Jenis Data: Kategorik & Numerik",
      blocks: [
        intro(
          "Jenis Data: Kategorik & Numerik",
          [
            "Nomor absen 17 dan tinggi badan 152 cm sama-sama angka. Mengapa yang satu boleh dijumlahkan, yang lain tidak?",
            "",
            "Sesi ini membedakan **data kategorik** dan **data numerik**, mengenali angka yang hanya **label**, membedakan data **cacah** dan **ukur**, dan memilih pengolahan serta diagram yang cocok untuk setiap jenis data.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 6 Subbab B (hal. 193–199). PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab6-sesi30", fileName: "Bab6-Sesi30-Jenis-Data.pdf" },
        closing(
          "Sesi 30 — Jenis Data: Kategorik & Numerik",
          [
            "membedakan data kategorik dan data numerik,",
            "mengenali angka yang sebenarnya label,",
            "membedakan data cacah dan data ukur,",
            "merancang pertanyaan yang menghasilkan jenis data tertentu,",
            "memilih hitungan dan diagram yang cocok untuk setiap jenis data.",
          ],
          DEC_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 31 ─────────────────────────────
    {
      title: "Sesi 31 — Membaca & Memilih Diagram",
      blocks: [
        intro(
          "Membaca & Memilih Diagram",
          [
            "Batang kelas 7B dua kali lebih tinggi daripada batang 7A. Apakah hasil bazar 7B benar-benar dua kali lipat?",
            "",
            "Sesi ini melatih membaca diagram dengan teliti: **judul, label, skala, kunci, sumber**; membaca **piktogram** dan **diagram garis**; mengenali **diagram yang menyesatkan**; dan memilih diagram yang cocok untuk sebuah pertanyaan.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 6 Subbab C (hal. 199–206). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab6-sesi31", fileName: "Bab6-Sesi31-Membaca-Memilih-Diagram.pdf" },
        closing(
          "Sesi 31 — Membaca & Memilih Diagram",
          [
            "memeriksa judul, label, skala, kunci, dan sumber sebuah diagram,",
            "membaca piktogram, termasuk setengah simbol,",
            "membaca dan menaksir nilai dari diagram garis,",
            "mengenali sumbu yang dipotong atau skala yang tidak sama,",
            "memilih diagram yang cocok untuk sebuah pertanyaan.",
          ],
          DEC_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 32 ─────────────────────────────
    {
      title: "Sesi 32 — Diagram Batang & Diagram Batang Ganda",
      blocks: [
        intro(
          "Diagram Batang & Diagram Batang Ganda",
          [
            "Apakah jus pernah lebih laku daripada es teh di kantin? Satu diagram dengan batang berdampingan langsung menjawabnya.",
            "",
            "Sesi ini melatih **memilih skala**, menggambar **diagram batang** yang lengkap dan jujur, membandingkan dengan selisih, kelipatan, dan persen, membaca **diagram batang ganda**, dan menyajikan data kelompok dengan batang berimpit.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 6 Subbab D (hal. 206–213). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab6-sesi32", fileName: "Bab6-Sesi32-Diagram-Batang.pdf" },
        closing(
          "Sesi 32 — Diagram Batang & Diagram Batang Ganda",
          [
            "memilih skala dari nilai terbesar dengan sumbu mulai 0,",
            "menggambar diagram batang dengan judul, label, dan batang sama lebar,",
            "membandingkan nilai dengan selisih, kelipatan, dan persen,",
            "membaca diagram batang ganda dan legendanya,",
            "menggambar batang berimpit untuk data kelompok.",
          ],
          DEC_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 33 ─────────────────────────────
    {
      title: "Sesi 33 — Diagram Lingkaran",
      blocks: [
        intro(
          "Diagram Lingkaran",
          [
            "Potongan \"roti\" pada diagram sarapan tepat seperempat lingkaran. Berapa persen siswa itu, dan berapa orang?",
            "",
            "Sesi ini memakai sudut dari Bab 5 untuk **diagram lingkaran**: **juring** dan **sudut pusat**, mengubah frekuensi menjadi sudut, sudut menjadi persen dan sebaliknya, mencari banyak data dari persen, dan menilai kapan diagram lingkaran cocok.",
          ],
          "Selaras dengan Buku Siswa Matematika Kelas VII, Bab 6 Subbab E (hal. 213–220). PDF ini 7 halaman."
        ),
        { type: "PDF", dir: "bab6-sesi33", fileName: "Bab6-Sesi33-Diagram-Lingkaran.pdf" },
        closing(
          "Sesi 33 — Diagram Lingkaran",
          [
            "menghitung sudut pusat dari frekuensi dan total,",
            "mengubah sudut pusat menjadi persen dan sebaliknya,",
            "menghitung banyak data dari persen dan total,",
            "mencari total dari satu juring yang diketahui,",
            "menilai kapan diagram lingkaran cocok dipakai.",
          ],
          DEG_NOTE
        ),
      ],
    },

    // ───────────────────────────── Sesi 34 ─────────────────────────────
    {
      title: "Sesi 34 — Pengayaan: Proyek Investigasi Data & Python",
      blocks: [
        intro(
          "Pengayaan: Proyek Investigasi Data & Python",
          [
            "17 dari 20 anggota tim basket menjawab \"basket\". Bolehkah disimpulkan bahwa basket olahraga favorit di sekolah?",
            "",
            "Sesi ini **pengayaan**. Kamu menjalankan satu **proyek investigasi data** dari awal sampai akhir, menilai apakah **sampelnya adil**, lalu memakai **Python** untuk menghitung frekuensi, persen, sudut pusat, dan menggambar diagram batang dari teks.",
            "",
            "Baca PDF-nya dulu, lalu jalankan kode di editor di bawah PDF. Tebak hasilnya sebelum menekan *Run*!",
          ],
          "Perluasan Buku Siswa Matematika Kelas VII, Bab 6. PDF ini 8 halaman."
        ),
        { type: "PDF", dir: "bab6-sesi34", fileName: "Bab6-Sesi34-Proyek-Data-Python.pdf" },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Frekuensi",
            "",
            "Jalankan kode di bawah, lalu ganti daftar `data` dengan hasil survei kecilmu sendiri (misalnya warna favorit 10 temanmu). Jangan lupa mengganti daftar kategori di baris `for`.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "data = [\"nasi\", \"roti\", \"nasi\", \"mi\", \"nasi\",",
            "        \"roti\", \"tidak\", \"nasi\", \"mi\", \"roti\",",
            "        \"nasi\", \"nasi\", \"tidak\", \"roti\", \"nasi\",",
            "        \"mi\", \"roti\", \"nasi\", \"tidak\", \"nasi\"]",
            "",
            "for menu in [\"nasi\", \"roti\", \"mi\", \"tidak\"]:",
            "    print(menu, data.count(menu))",
            "",
          ].join("\n"),
        },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Persen dan Sudut Pusat",
            "",
            "Tambahkan empat data `\"roti\"` ke daftar. Sebelum menekan *Run*, tebak: berapa persen dan sudut pusat roti sekarang? (Kunci: 37.5 dan 135.0.)",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "data = [\"nasi\", \"roti\", \"nasi\", \"mi\", \"nasi\",",
            "        \"roti\", \"tidak\", \"nasi\", \"mi\", \"roti\",",
            "        \"nasi\", \"nasi\", \"tidak\", \"roti\", \"nasi\",",
            "        \"mi\", \"roti\", \"nasi\", \"tidak\", \"nasi\"]",
            "n = len(data)",
            "",
            "for menu in [\"nasi\", \"roti\", \"mi\", \"tidak\"]:",
            "    f = data.count(menu)",
            "    print(menu, f, f * 100 / n, f * 360 / n)",
            "",
          ].join("\n"),
        },
        {
          type: "MARKDOWN",
          markdown: [
            "## Coba Sendiri: Diagram Batang Teks",
            "",
            "Ubah `\"#\"` menjadi `\"■\"` atau simbol lain. Lalu tambahkan satu baris yang mencetak banyak siswa yang minum paling sedikit 8 gelas. Hasilnya harus 8.",
          ].join("\n"),
        },
        {
          type: "CODE_EDITOR",
          starterCode: [
            "gelas = [6, 8, 5, 7, 8, 4, 6, 9, 8, 7,",
            "         3, 8, 6, 7, 10, 8, 5, 6, 7, 8]",
            "",
            "print(\"jangkauan:\", max(gelas) - min(gelas))",
            "for g in range(3, 11):",
            "    print(g, \"#\" * gelas.count(g))",
            "",
          ].join("\n"),
        },
        closing(
          "Sesi 34 — Pengayaan: Proyek Investigasi Data & Python",
          [
            "menjalankan proyek investigasi data dan menulis batasannya,",
            "menilai apakah sampel mewakili dan tidak berat sebelah,",
            "menghitung frekuensi dengan count dan len,",
            "menghitung persen dan sudut pusat dengan Python,",
            "menggambar diagram batang teks dengan perkalian string.",
          ],
          DEC_NOTE
        ),
      ],
    },
  ],
};
