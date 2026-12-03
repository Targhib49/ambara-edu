/**
 * Intermediate Math — Bab 6: Data dan Diagram, after-lesson pairs (Pemanasan +
 * Uji pemahaman) per Sesi. See math-pairs-types.ts and the notes at the top of
 * math-bab1-pairs.ts. Like Bab 4 and 5, these Sesi were remade with the pair from
 * the start: no `replaces`, every question new.
 *
 * Questions carry no pictures, so every figure is described in words. Data sets
 * are written out in the prompt; angles are typed as plain numbers.
 */
import { byTier, type BabPairs } from "./math-pairs-types";

const DEG = "Tulis angkanya saja, tanpa tanda derajat.";
const DEC = "Untuk desimal gunakan titik, misalnya 7.5.";
const PCT = "Tulis angkanya saja, tanpa tanda %.";


const S29 = "Sesi 29 — Investigasi Data: Pertanyaan, Tabel Turus & Diagram Titik";

const S30 = "Sesi 30 — Jenis Data: Kategorik & Numerik";

const S31 = "Sesi 31 — Membaca & Memilih Diagram";

const S32 = "Sesi 32 — Diagram Batang & Diagram Batang Ganda";

const S33 = "Sesi 33 — Diagram Lingkaran";

const S34 = "Sesi 34 — Pengayaan: Proyek Investigasi Data & Python";

export const BAB6_PAIRS: BabPairs = {
  chapterMatch: /^bab\s*6\b/i,
  sesi: [

    // ───────────────────────────── Sesi 29 ─────────────────────────────
    {
      lessonTitle: S29,
      warmup: {
        title: "Sesi 29 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Manakah pertanyaan statistik?",
            options: ["Berapa lama siswa kelas 7 bermain di luar rumah setiap hari?", "Berapa lama aku bermain di luar kemarin?", "Berapa menit dalam satu jam?", "Pukul berapa sekolahku pulang?"], answer: "A",
            hints: ["Apakah jawabannya bervariasi?", "Pertanyaan statistik butuh data dari banyak orang atau benda."],
            explanation: "Jawabannya berbeda-beda untuk setiap siswa, jadi perlu kumpulan data.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Urutan empat langkah investigasi data yang benar adalah…",
            options: ["rumuskan pertanyaan → kumpulkan data → olah → tafsirkan", "kumpulkan data → rumuskan pertanyaan → tafsirkan → olah", "olah → kumpulkan data → tafsirkan → rumuskan pertanyaan", "tafsirkan → olah → kumpulkan data → rumuskan pertanyaan"], answer: "A",
            hints: ["Apa yang harus ada sebelum mengumpulkan data?", "Tafsiran adalah langkah terakhir."],
            explanation: "Semua dimulai dari pertanyaan, dan diakhiri dengan menjawabnya.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Data hewan peliharaan 12 siswa: kucing, ikan, kucing, burung, kucing, ikan, kucing, anjing, ikan, kucing, burung, kucing. Berapa frekuensi kucing?", answer: 6,
            hints: ["Beri turus untuk setiap kucing.", "Cek: kucing 6, ikan 3, burung 2, anjing 1, jumlah 12."],
            explanation: "Hitung satu per satu: ada 6 kucing.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram titik lama perjalanan (menit) siswa: 10 menit 3 titik, 15 menit 5 titik, 20 menit 4 titik, 25 menit 2 titik. Berapa banyak siswa yang didata?", answer: 14,
            hints: ["Satu titik = satu siswa.", "Jumlahkan semua titik."],
            explanation: "3 + 5 + 4 + 2 = 14.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Data: 4, 9, 6, 12, 7, 5. Berapa jangkauannya?", answer: 8,
            hints: ["Jangkauan = terbesar − terkecil.", "Cari dulu nilai terbesar dan terkecil."],
            explanation: "Terbesar 12, terkecil 4: 12 − 4 = 8.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Selang pengelompokan mana yang BENAR untuk data 0 sampai 29?",
            options: ["0–9, 10–19, 20–29", "0–10, 10–20, 20–30", "0–9, 9–19, 19–29", "0–15, 10–29"], answer: "A",
            hints: ["Apakah ada nilai yang masuk dua selang?", "Coba nilai 10."],
            explanation: "Selang tidak boleh tumpang-tindih dan harus menutup semua data.",
          },
          {
            type: "STEPS", points: 1, prompt: "Tabel frekuensi banyak gol per pertandingan dalam 20 pertandingan: 0 gol (4), 1 gol (7), 2 gol (5), 3 gol (4).",
            steps: [
              { prompt: "Banyak pertandingan dengan paling sedikit 2 gol", answer: "9" },
              { prompt: "Persennya (tanpa tanda %)", answer: "45" },
            ],
            hints: ["Paling sedikit 2 berarti 2 atau 3.", "9/20 × 100%."],
            explanation: "5 + 4 = 9 pertandingan; 9/20 = 45%.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Dari 25 siswa, 10 lebih suka belajar pagi. Berapa persen? ${PCT}`, answer: 40,
            hints: ["Bagi bagian dengan keseluruhan.", "10/25 = 0,4."],
            explanation: "10/25 = 40%.",
          },
        ],
      },
      check: {
        title: "Sesi 29 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Manakah yang BUKAN pertanyaan statistik?",
            options: ["Berapa jumlah kursi di kelasku?", "Berapa lama siswa kelas 7 mengerjakan PR?", "Buah apa yang paling sering dibawa siswa sebagai bekal?", "Berapa tinggi pohon-pohon di halaman sekolah?"], answer: "A",
            explanation: "Jumlah kursi di satu kelas adalah satu nilai pasti.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Seorang siswa ingin tahu berapa lama teman sekelasnya menonton televisi. Langkah pertamanya adalah…",
            options: ["merumuskan pertanyaan statistik yang jelas", "menggambar diagram titik", "menghitung persen", "menafsirkan hasil"], answer: "A",
            explanation: "Investigasi dimulai dari pertanyaan.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Data ukuran sepatu 10 siswa: 37, 38, 38, 39, 37, 38, 40, 38, 39, 37. Berapa frekuensi ukuran 38?", answer: 4,
            explanation: "Ada 4 angka 38.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Data ukuran sepatu 10 siswa: 37, 38, 38, 39, 37, 38, 40, 38, 39, 37. Berapa jangkauannya?", answer: 3,
            explanation: "40 − 37 = 3.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram titik nilai kuis (skala 0–5): nilai 2 (1 titik), 3 (4 titik), 4 (6 titik), 5 (3 titik). Nilai berapa yang paling sering?", answer: 4,
            explanation: "Kolom tertinggi: 6 titik di nilai 4.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram titik nilai kuis (skala 0–5): nilai 2 (1 titik), 3 (4 titik), 4 (6 titik), 5 (3 titik). Berapa siswa yang mendapat nilai 4 atau lebih?", answer: 9,
            explanation: "6 + 3 = 9.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Tabel turus warna tas: hitam ditulis dengan dua kelompok lima turus ditambah tiga turus. Berapa frekuensinya?", answer: 13,
            explanation: "5 + 5 + 3 = 13.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Jumlah frekuensi pada sebuah tabel ternyata 29, padahal data yang dikumpulkan 30. Artinya…",
            options: ["ada satu data yang terlewat", "tabelnya pasti benar", "ada data yang terhitung dua kali", "frekuensi tidak perlu sama dengan banyak data"], answer: "A",
            explanation: "Jumlah frekuensi harus sama dengan banyak data; kurang satu berarti satu data terlewat.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Lama mandi pagi (menit) 16 siswa: 5, 8, 12, 7, 15, 10, 6, 9, 11, 14, 4, 13, 8, 10, 16, 7. Berapa banyak data dalam selang 10–14?", answer: 6,
            explanation: "12, 10, 11, 14, 13, 10: ada 6.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Lama mandi pagi (menit) 16 siswa: 5, 8, 12, 7, 15, 10, 6, 9, 11, 14, 4, 13, 8, 10, 16, 7. Berapa banyak data dalam selang 5–9?", answer: 7,
            explanation: "5, 8, 7, 6, 9, 8, 7: ada 7.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Diagram titik banyak adik 20 siswa: 0 (6 titik), 1 (8), 2 (4), 3 (2). Berapa persen siswa yang punya adik? ${PCT}`, answer: 70,
            explanation: "Yang punya adik: 8 + 4 + 2 = 14. 14/20 = 70%.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Data: 6, 11, 3, 9, 14, 8. Doni menghitung jangkauan. Di baris mana ia pertama kali salah?",
            lines: ["Nilai pertama 6 dan nilai terakhir 8", "Jangkauan = 8 − 6 = 2", "Jadi datanya hampir tidak menyebar"],
            wrongIndex: 0, correction: "",
            explanation: "Jangkauan memakai nilai terbesar dan terkecil, bukan pertama dan terakhir: 14 − 3 = 11.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Tabel frekuensi 40 siswa: suka pagi 14, suka siang 6, suka sore ?, suka malam 8. Berapa yang suka sore?", answer: 12,
            explanation: "40 − 14 − 6 − 8 = 12.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Data waktu lari 100 meter (detik) 30 siswa sangat beragam: 13,2; 14,8; 15,1; 16,7; … Cara penyajian yang paling cocok adalah…",
            options: ["mengelompokkan ke dalam selang, misalnya 13–13,9; 14–14,9; …", "diagram titik untuk setiap nilai persis", "menulis ulang daftar datanya", "tabel turus untuk setiap nilai persis"], answer: "A",
            explanation: "Nilainya terlalu beragam; dikelompokkan supaya polanya terlihat.",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Manakah yang merupakan pertanyaan statistik? Pilih semua yang benar.",
            options: ["Berapa uang saku mingguan siswa kelas 7?", "Berapa hari libur sekolah tahun ini?", "Berapa jam siswa memakai gawai pada hari Minggu?", "Berapa tinggi tiang bendera sekolahku?"], answer: ["A", "C"],
            explanation: "A dan C bervariasi antarsiswa. B dan D hanya punya satu jawaban.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Tabel frekuensi 26 siswa: suka sepak bola s, suka voli v, suka badminton 6. Penyuka sepak bola tiga kali penyuka voli. Berapa penyuka sepak bola?", answer: 15,
            explanation: "s + v = 20 dan s = 3v, jadi 4v = 20, v = 5, s = 15.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Data 7 siswa: 5, 8, 6, 10, 7, 9, dan x. Jangkauannya 8, dan x lebih kecil daripada semua data lain. Berapa x?", answer: 2,
            explanation: "Terbesar 10, jangkauan 8, jadi terkecil 2.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Di kelas A, 9 dari 20 siswa ikut ekstrakurikuler. Di kelas B, 12 dari 32 siswa. Berapa selisih persennya (dalam poin persen)? ${DEC}`, answer: 7.5,
            explanation: "Kelas A 45%, kelas B 37,5%. Selisihnya 7,5 poin persen.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Data diagram titik lama tidur: 7 jam (8 titik), 8 jam (2), 9 jam (8 titik), dan lainnya kosong. Pernyataan mana yang paling tepat?",
            options: ["Ada dua nilai yang paling sering, 7 dan 9 jam", "Kebanyakan siswa tidur 8 jam karena 8 di tengah", "Jangkauannya 8", "Datanya tidak bisa dibaca"], answer: "A",
            explanation: "7 dan 9 jam sama-sama 8 titik. Nilai tengah garis bilangan belum tentu yang paling sering; jangkauan 9 − 7 = 2.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Sebuah tabel turus ditulis dengan kelompok lima. Ada 7 kelompok lima utuh dan 4 turus lepas. Lalu 6 data baru ditambahkan. Berapa kelompok lima utuh sekarang?", answer: 9,
            explanation: "7 × 5 + 4 = 39, ditambah 6 menjadi 45 = 9 × 5.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 30 ─────────────────────────────
    {
      lessonTitle: S30,
      warmup: {
        title: "Sesi 30 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Data \"merek ponsel\" termasuk data…",
            options: ["kategorik", "numerik", "cacah", "ukur"], answer: "A",
            hints: ["Apakah jawabannya bilangan?", "Merek adalah nama."],
            explanation: "Merek adalah nama kategori.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Data \"tinggi lompatan (cm)\" termasuk data…",
            options: ["numerik", "kategorik", "label", "berurutan"], answer: "A",
            hints: ["Apakah bisa dijumlahkan atau dibandingkan besarnya?", "Ini hasil mengukur."],
            explanation: "Tinggi lompatan adalah ukuran yang bisa dihitung.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Nomor kursi bioskop termasuk data…",
            options: ["kategorik, karena hanya label", "numerik, karena berupa angka", "numerik cacah", "numerik ukur"], answer: "A",
            hints: ["Coba jumlahkan dua nomor kursi. Apa artinya?", "Angka yang hanya label adalah kategorik."],
            explanation: "Menjumlahkan dua nomor kursi tidak bermakna.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Banyak kelereng di dalam toples adalah data…",
            options: ["cacah", "ukur", "kategorik", "berurutan"], answer: "A",
            hints: ["Dihitung atau diukur dengan alat?", "Tidak ada setengah kelereng."],
            explanation: "Didapat dengan menghitung satu per satu.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Lama berlari 1 km adalah data…",
            options: ["ukur", "cacah", "kategorik", "label"], answer: "A",
            hints: ["Pakai alat apa untuk mendapatkannya?", "Waktu bisa 6,4 menit."],
            explanation: "Diukur dengan stopwatch; bisa berupa desimal.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Pertanyaan mana yang menghasilkan data numerik?",
            options: ["Berapa kali kamu ke perpustakaan bulan ini?", "Buku apa yang terakhir kamu baca?", "Siapa penulis favoritmu?", "Apakah kamu suka komik?"], answer: "A",
            hints: ["Jawabannya bilangan atau nama?", "Cari yang dijawab dengan angka yang bermakna."],
            explanation: "Jawabannya banyak kunjungan: bilangan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Untuk data kategorik \"warna favorit\", yang BISA dihitung adalah…",
            options: ["frekuensi setiap warna", "jangkauan warna", "jumlah warna", "selisih warna"], answer: "A",
            hints: ["Warna tidak bisa dikurangkan.", "Hitung berapa yang memilih setiap warna."],
            explanation: "Data kategorik diolah dengan frekuensi dan persen.",
          },
          {
            type: "STEPS", points: 1, prompt: "20 siswa memilih mapel favorit: IPA 6, Matematika 8, Bahasa 4, Seni 2.",
            steps: [
              { prompt: "Banyak siswa pemilih mapel yang paling sering dipilih", answer: "8" },
              { prompt: "Persennya (tanpa tanda %)", answer: "40" },
            ],
            hints: ["Cari frekuensi terbesar.", "8/20 × 100%."],
            explanation: "Matematika 8 siswa; 8/20 = 40%.",
          },
        ],
      },
      check: {
        title: "Sesi 30 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] \"Jenis alat musik yang dimainkan\" adalah data…",
            options: ["kategorik", "numerik", "cacah", "ukur"], answer: "A",
            explanation: "Jawabannya nama alat musik.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] \"Berat buah semangka (kg)\" adalah data…",
            options: ["numerik ukur", "numerik cacah", "kategorik", "kategorik berurutan"], answer: "A",
            explanation: "Ditimbang, bisa desimal.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] \"Banyak jendela di kelas\" adalah data…",
            options: ["numerik cacah", "numerik ukur", "kategorik", "kategorik berurutan"], answer: "A",
            explanation: "Dihitung satu per satu.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Manakah yang merupakan data kategorik walaupun berupa angka?",
            options: ["nomor plat kendaraan", "umur", "banyak saudara", "suhu badan"], answer: "A",
            explanation: "Nomor plat hanya label.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Ukuran sepatu menurut toko \"kecil, sedang, besar\" adalah data…",
            options: ["kategorik berurutan", "numerik ukur", "numerik cacah", "bukan data"], answer: "A",
            explanation: "Kategori yang punya urutan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram titik cocok untuk data…",
            options: ["banyak gol per pertandingan", "klub sepak bola favorit", "warna kostum", "posisi pemain"], answer: "A",
            explanation: "Diagram titik butuh garis bilangan: data numerik.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Pertanyaan mana yang menghasilkan data kategorik?",
            options: ["Ke kota mana kamu terakhir berlibur?", "Berapa hari kamu berlibur?", "Berapa kilometer perjalanan liburanmu?", "Berapa kali kamu berlibur tahun ini?"], answer: "A",
            explanation: "Jawabannya nama kota.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] 40 siswa memilih jajanan: gorengan 14, roti 10, buah 9, lainnya 7. Berapa persen yang memilih gorengan? ${PCT}`, answer: 35,
            explanation: "14/40 = 35%.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Jarak rumah ke sekolah (km) 7 siswa: 1,5; 4; 2,5; 0,8; 6; 3; 2. Berapa jangkauannya? ${DEC}`, answer: 5.2,
            explanation: "6 − 0,8 = 5,2 km.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Data \"jenis kendaraan ke sekolah\" dari 30 siswa. Hitungan mana yang bermakna?",
            options: ["persen siswa yang naik sepeda", "jangkauan jenis kendaraan", "jumlah semua jenis kendaraan", "jenis kendaraan rata-rata"], answer: "A",
            explanation: "Data kategorik: frekuensi dan persen.",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Manakah yang data numerik? Pilih semua yang benar.",
            options: ["banyak like pada sebuah unggahan", "nomor antrean di klinik", "tinggi tanaman cabai (cm)", "golongan darah"], answer: ["A", "C"],
            explanation: "Nomor antrean adalah label; golongan darah kategori.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Data nomor punggung 5 pemain: 7, 10, 3, 23, 11. Andi mengolahnya. Di baris mana ia pertama kali salah?",
            lines: ["Nomor punggung adalah data numerik", "Jangkauannya 23 − 3 = 20", "Jadi tim ini datanya sangat menyebar"],
            wrongIndex: 0, correction: "",
            explanation: "Nomor punggung hanya label: kategorik. Jangkauan nomor punggung tidak bermakna.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Seorang guru ingin melihat seberapa beragam lama siswa belajar di rumah. Pertanyaan survei terbaik adalah…",
            options: ["Berapa menit kamu belajar di rumah kemarin?", "Apakah kamu belajar di rumah?", "Mapel apa yang kamu pelajari di rumah?", "Di ruang mana kamu belajar?"], answer: "A",
            explanation: "Hanya pertanyaan numerik yang memberi jangkauan dan sebaran lama belajar.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Banyak halaman dibaca 5 siswa: 12, 30, 8, 25, 15. Berapa jumlah halaman yang mereka baca?", answer: 90,
            explanation: "12 + 30 + 8 + 25 + 15 = 90.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Saat menggambar diagram batang data kategorik \"buah favorit\", urutan batangnya…",
            options: ["boleh bebas, misalnya dari terbanyak", "harus urut abjad", "harus urut seperti garis bilangan", "harus dari yang paling sedikit"], answer: "A",
            explanation: "Kategori tidak punya urutan bilangan, jadi urutannya bebas.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Nilai rapor ditulis dengan predikat A, B, C, D. Data ini…",
            options: ["kategorik berurutan: urutan bermakna, selisih tidak", "numerik ukur", "numerik cacah", "kategorik tanpa urutan"], answer: "A",
            explanation: "A lebih tinggi dari B, tetapi \"A − C\" tidak punya nilai bilangan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Seseorang menulis \"umur rata-rata\" dan \"nomor induk rata-rata\" sebuah kelas. Mana yang bermakna?",
            options: ["hanya umur rata-rata", "hanya nomor induk rata-rata", "keduanya", "tidak keduanya"], answer: "A",
            explanation: "Umur numerik; nomor induk hanya label.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Pertanyaan \"Berapa jam kamu tidur?\" dijawab dengan pilihan \"kurang dari 7 / 7–9 / lebih dari 9\". Data yang dihasilkan adalah…",
            options: ["kategorik berurutan, karena jawabannya berupa kelompok", "numerik cacah", "numerik ukur dengan nilai persis", "kategorik tanpa urutan"], answer: "A",
            explanation: "Pilihan jawaban mengubah data ukur menjadi kelompok yang berurutan; nilai persisnya hilang.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Dari 32 siswa, 12,5% naik angkot dan 25% bersepeda. Sisanya diantar. Berapa siswa yang diantar?", answer: 20,
            explanation: "Angkot 4, sepeda 8, diantar 32 − 12 = 20.",
          },
          {
            type: "MULTI_SELECT", points: 3, prompt: "[Tantangan] Seorang siswa mendata 10 teman: nama, kelas (7A/7B), tinggi (cm), dan banyak hewan peliharaan. Manakah yang bisa dihitung jangkauannya? Pilih semua yang benar.",
            options: ["tinggi", "banyak hewan peliharaan", "kelas", "nama"], answer: ["A", "B"],
            explanation: "Jangkauan hanya untuk data numerik: tinggi (ukur) dan banyak hewan (cacah).",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 31 ─────────────────────────────
    {
      lessonTitle: S31,
      warmup: {
        title: "Sesi 31 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: "Kunci piktogram: 1 simbol = 3 orang. Sebuah baris punya 7 simbol. Berapa orang?", answer: 21,
            hints: ["Banyak simbol × nilai kunci.", "7 × 3."],
            explanation: "7 × 3 = 21.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Kunci piktogram: 1 simbol = 10 kg. Sebuah baris punya 3½ simbol. Berapa kg?", answer: 35,
            hints: ["Setengah simbol = setengah nilai kunci.", "3 × 10 + 5."],
            explanation: "3,5 × 10 = 35.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Bagian diagram yang menjelaskan arti setiap warna atau simbol disebut…",
            options: ["kunci atau legenda", "judul", "skala", "sumber"], answer: "A",
            hints: ["Bagian mana yang menjelaskan simbol?", "Pada piktogram ditulis 'Kunci'."],
            explanation: "Kunci/legenda memberi arti simbol dan warna.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Diagram yang paling cocok untuk melihat perubahan berat badan bayi setiap bulan adalah…",
            options: ["diagram garis", "diagram lingkaran", "piktogram", "tabel turus"], answer: "A",
            hints: ["Datanya berurutan menurut waktu.", "Diagram mana yang menunjukkan naik-turun?"],
            explanation: "Perubahan dari waktu ke waktu: diagram garis.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram garis banyak pengunjung UKS: Senin 4, Selasa 9, Rabu 7, Kamis 15, Jumat 6. Berapa pengunjung terbanyak dalam satu hari?", answer: 15,
            hints: ["Cari titik paling atas.", "Kamis."],
            explanation: "Titik tertinggi: Kamis, 15 orang.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram garis banyak pengunjung UKS: Senin 4, Selasa 9, Rabu 7, Kamis 15, Jumat 6. Berapa kenaikan dari Rabu ke Kamis?", answer: 8,
            hints: ["Kurangi nilai Rabu dari nilai Kamis.", "15 − 7."],
            explanation: "15 − 7 = 8.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Diagram batang hasil panen dua kebun, sumbu tegak mulai dari 80 kg. Batang A tampak tiga kali batang B. Apa kesimpulan yang tepat?",
            options: ["Belum tentu A tiga kali B; sumbunya tidak mulai dari nol", "A pasti tiga kali B", "B lebih banyak dari A", "Diagramnya pasti salah data"], answer: "A",
            hints: ["Lihat dari mana sumbu dimulai.", "Bandingkan angka, bukan tinggi batang."],
            explanation: "Sumbu yang dipotong membesar-besarkan selisih; baca angkanya.",
          },
          {
            type: "STEPS", points: 1, prompt: "Piktogram, kunci 1 simbol = 8 buah: baris pertama 3 simbol, baris kedua 1½ simbol.",
            steps: [
              { prompt: "Nilai baris pertama", answer: "24" },
              { prompt: "Nilai baris kedua", answer: "12" },
            ],
            hints: ["Kalikan banyak simbol dengan 8.", "Setengah simbol = 4."],
            explanation: "3 × 8 = 24 dan 1,5 × 8 = 12.",
          },
        ],
      },
      check: {
        title: "Sesi 31 — Uji pemahaman",
        questions: byTier([
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Piktogram botol minum yang dibawa siswa, kunci 1 simbol = 6 botol: Senin 4 simbol, Selasa 2½ simbol, Rabu 5 simbol. Berapa botol hari Senin?", answer: 24,
            explanation: "4 × 6 = 24.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Piktogram botol minum yang dibawa siswa, kunci 1 simbol = 6 botol: Senin 4 simbol, Selasa 2½ simbol, Rabu 5 simbol. Berapa botol hari Selasa?", answer: 15,
            explanation: "2,5 × 6 = 15.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Piktogram botol minum yang dibawa siswa, kunci 1 simbol = 6 botol: Senin 4 simbol, Selasa 2½ simbol, Rabu 5 simbol. Berapa total botol ketiga hari?", answer: 69,
            explanation: "24 + 15 + 30 = 69.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram garis banyak pengunjung UKS: Senin 4, Selasa 9, Rabu 7, Kamis 15, Jumat 6. Berapa penurunan dari Kamis ke Jumat?", answer: 9,
            explanation: "15 − 6 = 9.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram garis banyak pengunjung UKS: Senin 4, Selasa 9, Rabu 7, Kamis 15, Jumat 6. Antara dua hari mana kenaikan terbesar?",
            options: ["Rabu ke Kamis", "Senin ke Selasa", "Selasa ke Rabu", "Kamis ke Jumat"], answer: "A",
            explanation: "Rabu→Kamis naik 8; Senin→Selasa naik 5.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram yang cocok untuk membandingkan banyak siswa di setiap ekstrakurikuler adalah…",
            options: ["diagram batang", "diagram garis", "diagram titik", "tidak perlu diagram"], answer: "A",
            explanation: "Membandingkan kategori: diagram batang.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram tanpa angka pada sumbu tegak tidak memberi tahu…",
            options: ["nilai setiap batang", "urutan batang dari tertinggi", "batang mana yang lebih panjang", "banyak kategori"], answer: "A",
            explanation: "Tanpa skala, nilainya tidak bisa dibaca.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram yang cocok untuk menunjukkan bagian uang belanja keluarga (makan, listrik, sekolah, lainnya) dari total adalah…",
            options: ["diagram lingkaran", "diagram garis", "diagram titik", "piktogram"], answer: "A",
            explanation: "Bagian dari keseluruhan: diagram lingkaran.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Kunci piktogram terhapus. Satu baris 5 simbol bernilai 40. Berapa nilai satu simbol?", answer: 8,
            explanation: "40 : 5 = 8.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Kunci piktogram 1 simbol = 12. Hari Kamis tercatat 42. Berapa simbol yang harus digambar? ${DEC}`, answer: 3.5,
            explanation: "42 : 12 = 3,5 simbol.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Survei: kegiatan A dipilih 64 siswa, B dipilih 60. Sumbu tegak diagram batangnya mulai dari 58. Batang A tampak berapa kali tinggi batang B?", answer: 3,
            explanation: "Di atas garis dasar: A 6, B 2. Tampak 3 kali, padahal selisihnya hanya 4 siswa.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Piktogram kunci 1 simbol = 5 liter. Hari Senin 4½ simbol. Lina menghitung. Di baris mana ia pertama kali salah?",
            lines: ["Banyak simbol 4½", "Setengah simbol dianggap 1 liter", "Jadi 4 × 5 + 1 = 21 liter"],
            wrongIndex: 1, correction: "",
            explanation: "Setengah simbol = setengah kunci = 2,5 liter. Jadi 22,5 liter.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Diagram garis suhu: pukul 13.00 30°C dan pukul 15.00 26°C. Berapa taksiran suhu pukul 14.00 jika suhu turun merata? ${DEG}`, answer: 28,
            explanation: "Di tengah 30 dan 26: 28.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Sebuah diagram garis tinggi air sungai tiap jam tidak punya titik pada pukul 10.30. Nilai pada pukul 10.30 yang dibaca dari garisnya adalah…",
            options: ["taksiran", "data pasti", "nilai terbesar", "tidak bisa dibaca sama sekali"], answer: "A",
            explanation: "Nilai di antara dua titik ukur hanya taksiran.",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Sebuah diagram batang memakai skala sumbu 0, 10, 20, 40, 80. Apa masalahnya? Pilih semua yang benar.",
            options: ["jarak garis bantu tidak menyatakan selisih yang sama", "batang yang tinggi terlihat kurang tinggi dari seharusnya", "diagram itu tidak punya judul", "sumbunya tidak mulai dari nol"], answer: ["A", "B"],
            explanation: "Skala harus berjarak sama. Kenaikan 40→80 dan 0→10 digambar sama panjang, sehingga nilai besar tampak kecil.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Kunci piktogram terhapus. Senin 4 simbol, Selasa 2½ simbol, total kedua hari 78. Berapa nilai Selasa?", answer: 30,
            explanation: "6,5 simbol = 78, jadi 1 simbol = 12. Selasa 2,5 × 12 = 30.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Diagram garis banyak pengunjung: Senin 12, Selasa 18, Rabu 15, Kamis 24. Berapa total kenaikan (jumlahkan setiap kenaikan saja, tanpa penurunan)?", answer: 15,
            explanation: "Naik 6 (Senin–Selasa) dan 9 (Rabu–Kamis): 15.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Dua diagram batang menampilkan data yang sama. Diagram P sumbunya mulai 0, diagram Q mulai 90. Data: 95 dan 100. Mana yang memberi kesan lebih jujur tentang selisihnya?",
            options: ["P, karena panjang batang sebanding dengan nilainya", "Q, karena selisihnya lebih terlihat", "Keduanya sama", "Tidak ada yang jujur"], answer: "A",
            explanation: "Di P, batang 95 dan 100 hampir sama panjang, sesuai kenyataan (selisih 5%).",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Kunci piktogram 1 simbol = 20. Sebuah baris digambar 3¼ simbol (satu simbol hanya seperempat). Berapa nilainya?", answer: 65,
            explanation: "3,25 × 20 = 65.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Diagram garis \"jumlah tabungan kelas\" naik terus setiap minggu. Kesimpulan mana yang TIDAK bisa diambil dari diagram itu saja?",
            options: ["siswa mana yang menabung paling banyak", "tabungan minggu ke-4 lebih besar dari minggu ke-1", "tabungan tidak pernah turun", "minggu dengan kenaikan terbesar"], answer: "A",
            explanation: "Diagram total kelas tidak memberi tahu tabungan setiap siswa.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 32 ─────────────────────────────
    {
      lessonTitle: S32,
      warmup: {
        title: "Sesi 32 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Sumbu tegak diagram batang harus dimulai dari…",
            options: ["0", "nilai terkecil data", "1", "nilai terbesar data"], answer: "A",
            hints: ["Batang dibandingkan dari panjangnya.", "Sumbu yang dipotong menyesatkan (Sesi 31)."],
            explanation: "Panjang batang harus sebanding dengan nilainya, jadi mulai dari 0.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Data terbesar 73. Skala dan batas sumbu yang paling cocok adalah…",
            options: ["skala 10, sampai 80", "skala 1, sampai 73", "skala 50, sampai 100", "skala 25, sampai 75"], answer: "A",
            hints: ["Pilih kelipatan yang mudah.", "Sumbunya harus lebih dari 73."],
            explanation: "Kelipatan 10 sampai 80 mudah dibaca dan memuat 73.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Berapa selisih tomat dan cabai?", answer: 18,
            hints: ["Selisih = besar − kecil.", "30 − 12."],
            explanation: "30 − 12 = 18.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Tomat berapa kali bayam?", answer: 5,
            hints: ["\"Berapa kali\" berarti membagi.", "30 : 6."],
            explanation: "30 : 6 = 5.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Berapa total hasil panen?", answer: 90,
            hints: ["Jumlahkan semua batang.", "Cek: 90."],
            explanation: "12 + 30 + 18 + 24 + 6 = 90.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Pada diagram batang ganda, bagian yang menjelaskan warna mana kelompok mana disebut…",
            options: ["legenda", "judul", "skala", "sumbu"], answer: "A",
            hints: ["Tanpa bagian ini, warna tidak punya arti.", "Sesi 31: kunci/legenda."],
            explanation: "Legenda memberi arti setiap warna.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Batang untuk data kelompok (misalnya 0–9, 10–19, …) digambar…",
            options: ["berimpit tanpa celah dan urut", "dengan celah dan urutan bebas", "dengan lebar berbeda", "sebagai titik"], answer: "A",
            hints: ["Apakah selangnya bersambung?", "Data numerik harus urut."],
            explanation: "Selangnya bersambung pada garis bilangan.",
          },
          {
            type: "STEPS", points: 1, prompt: "Diagram batang ganda banyak pengunjung perpustakaan. Kelas 7A: Senin 8, Selasa 14, Rabu 11, Kamis 9. Kelas 7B: Senin 12, Selasa 10, Rabu 11, Kamis 15.",
            steps: [
              { prompt: "Total 7A", answer: "42" },
              { prompt: "Total 7B", answer: "48" },
            ],
            hints: ["Jumlahkan setiap warna.", "Hati-hati: hanya empat hari."],
            explanation: "7A: 8 + 14 + 11 + 9 = 42. 7B: 12 + 10 + 11 + 15 = 48.",
          },
        ],
      },
      check: {
        title: "Sesi 32 — Uji pemahaman",
        questions: byTier([
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Berapa kg kangkung?", answer: 24,
            explanation: "Batang kangkung: 24.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Berapa selisih kangkung dan terong?", answer: 6,
            explanation: "24 − 18 = 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Berapa persen tomat dari total panen? Bulatkan ke satuan. ${PCT}`, answer: 33,
            explanation: "30/90 ≈ 33%.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram batang hasil panen kebun sekolah (kg): cabai 12, tomat 30, terong 18, kangkung 24, bayam 6. Sayur mana yang hasilnya separuh kangkung?",
            options: ["cabai", "terong", "bayam", "tomat"], answer: "A",
            explanation: "24 : 2 = 12, yaitu cabai.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram batang ganda banyak pengunjung perpustakaan. Kelas 7A: Senin 8, Selasa 14, Rabu 11, Kamis 9. Kelas 7B: Senin 12, Selasa 10, Rabu 11, Kamis 15. Berapa selisih 7A dan 7B pada hari Kamis?", answer: 6,
            explanation: "15 − 9 = 6.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram batang ganda banyak pengunjung perpustakaan. Kelas 7A: Senin 8, Selasa 14, Rabu 11, Kamis 9. Kelas 7B: Senin 12, Selasa 10, Rabu 11, Kamis 15. Pada hari apa kedua kelas sama banyak?",
            options: ["Rabu", "Senin", "Selasa", "Kamis"], answer: "A",
            explanation: "Rabu: 11 dan 11.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Skala yang cocok untuk data 4, 9, 13, 7 adalah…",
            options: ["skala 2 atau 5, sampai 14 atau 15", "skala 50, sampai 50", "skala 13, sampai 13", "skala 0,1, sampai 13"], answer: "A",
            explanation: "Kelipatan kecil yang mudah, sedikit di atas 13.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Mengapa semua batang harus sama lebar?",
            options: ["Karena mata membandingkan luas batang; hanya tinggi yang boleh berbeda", "Supaya diagram terlihat penuh", "Karena lebar menyatakan nilai", "Tidak harus sama lebar"], answer: "A",
            explanation: "Batang yang lebih lebar tampak lebih besar walau nilainya sama.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Diagram batang ganda banyak pengunjung perpustakaan. Kelas 7A: Senin 8, Selasa 14, Rabu 11, Kamis 9. Kelas 7B: Senin 12, Selasa 10, Rabu 11, Kamis 15. Pada berapa hari 7B lebih banyak daripada 7A?", answer: 2,
            explanation: "Senin (12 > 8) dan Kamis (15 > 9).",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Diagram batang ganda banyak pengunjung perpustakaan. Kelas 7A: Senin 8, Selasa 14, Rabu 11, Kamis 9. Kelas 7B: Senin 12, Selasa 10, Rabu 11, Kamis 15. Pada hari apa selisihnya terbesar?",
            options: ["Kamis", "Senin", "Selasa", "Rabu"], answer: "A",
            explanation: "Selisih: Senin 4, Selasa 4, Rabu 0, Kamis 6.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Diagram batang: data kelompok tinggi badan 30 siswa: 140–144 (4), 145–149 (9), 150–154 (11), 155–159 (?), 160–164 (2). Berapa frekuensi 155–159?", answer: 4,
            explanation: "30 − 4 − 9 − 11 − 2 = 4.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Data: 18, 42, 27. Rudi membuat diagram batang. Di baris mana ia pertama kali salah?",
            lines: ["Nilai terbesar 42, jadi sumbu sampai 45", "Sumbu dimulai dari 15 supaya batang terlihat jelas", "Skala 5, garis bantu berjarak sama"],
            wrongIndex: 1, correction: "",
            explanation: "Sumbu diagram batang harus mulai dari 0.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Batang ganda nilai rata-rata dua kelas: Matematika 7A 78, 7B 84; IPA 7A 81, 7B 76. Berapa selisih terbesar pada satu mapel?", answer: 6,
            explanation: "Matematika 6, IPA 5.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Dua diagram batang terpisah: diagram kelas A sumbunya sampai 20, diagram kelas B sampai 50. Batang \"Senin\" tampak sama tinggi di kedua diagram. Artinya…",
            options: ["nilai B pada Senin lebih besar daripada A", "nilai keduanya sama", "nilai A lebih besar", "tidak bisa dibaca sama sekali"], answer: "A",
            explanation: "Tinggi sama pada skala yang lebih besar berarti nilai lebih besar. Itulah kelebihan batang ganda: skalanya sama.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Batang \"Biografi\" bernilai 9, batang \"Komik\" bernilai 36. Jika batang Biografi digambar 1,5 cm, berapa cm batang Komik?", answer: 6,
            explanation: "36 : 9 = 4 kali, jadi 4 × 1,5 = 6 cm.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Batang ganda dua kelas selama 5 hari. Total kelas A 120. Kelas B setiap hari 3 lebih banyak daripada A. Berapa total kelas B?", answer: 135,
            explanation: "120 + 5 × 3 = 135.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Diagram batang: total 80 data dalam 4 kategori. Batang A dua kali batang B, batang C sama dengan B, dan batang D 20. Berapa nilai A?", answer: 30,
            explanation: "2b + b + b + 20 = 80, jadi 4b = 60, b = 15, A = 30.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Dua kelompok berbeda banyak anggotanya: kelompok P 20 siswa, Q 40 siswa. Untuk membandingkan \"kegiatan favorit\" secara adil dengan batang ganda, sebaiknya batang menyatakan…",
            options: ["persen di setiap kelompok", "banyak siswa", "jumlah kedua kelompok", "selisih kedua kelompok"], answer: "A",
            explanation: "Kelompok yang lebih besar tentu lebih banyak anggotanya; persen menyamakan dasar perbandingan.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Kelompok P (20 siswa): 8 suka membaca. Kelompok Q (40 siswa): 14 suka membaca. Berapa poin persen P lebih tinggi daripada Q?", answer: 5,
            explanation: "P 40%, Q 35%: selisih 5 poin persen.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Pada diagram batang berskala, batang 25 digambar 5 cm. Sumbunya sampai 60. Berapa cm tinggi sumbu tegak itu?", answer: 12,
            explanation: "1 cm = 5 satuan, jadi 60 satuan = 12 cm.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 33 ─────────────────────────────
    {
      lessonTitle: S33,
      warmup: {
        title: "Sesi 33 — Pemanasan",
        questions: [
          {
            type: "NUMERIC", points: 1, prompt: `Berapa jumlah semua sudut pusat pada diagram lingkaran? ${DEG}`, answer: 360,
            hints: ["Ingat Bab 5: sudut sekeliling satu titik.", "Satu putaran penuh."],
            explanation: "Sudut di sekeliling titik pusat berjumlah 360°.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Juring bersudut 90° mewakili berapa persen? ${PCT}`, answer: 25,
            hints: ["Bagi sudut dengan 360.", "90/360 = 1/4."],
            explanation: "90/360 = 1/4 = 25%.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Data 20%. Berapa sudut pusatnya? ${DEG}`, answer: 72,
            hints: ["Persen × 360°.", "10% = 36°."],
            explanation: "0,2 × 360 = 72.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Dari 30 siswa, 10 suka membaca. Berapa sudut pusat juring "membaca"? ${DEG}`, answer: 120,
            hints: ["Frekuensi/total × 360°.", "10/30 = 1/3."],
            explanation: "10/30 × 360 = 120.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Satu siswa mewakili berapa derajat jika total 60 siswa? ${DEG}`, answer: 6,
            hints: ["Bagi 360 dengan banyak data.", "360 : 60."],
            explanation: "360 : 60 = 6.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `Tiga juring bersudut 150°, 120°, dan x°. Berapa x? ${DEG}`, answer: 90,
            hints: ["Jumlah sudut pusat 360°.", "360 − 270."],
            explanation: "360 − 150 − 120 = 90.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Diagram lingkaran 200 siswa: 30% bersepeda. Berapa siswa bersepeda?", answer: 60,
            hints: ["Persen × total.", "10% dari 200 = 20."],
            explanation: "0,3 × 200 = 60.",
          },
          {
            type: "STEPS", points: 1, prompt: `Survei 24 siswa: suka nasi goreng 8, mi ayam 10, bakso 6. ${DEG}`,
            steps: [
              { prompt: "Sudut pusat nasi goreng", answer: "120" },
              { prompt: "Sudut pusat mi ayam", answer: "150" },
            ],
            hints: ["Hitung dulu derajat per siswa.", "360 : 24 = 15."],
            explanation: "360 : 24 = 15° per siswa. Nasi goreng 8 × 15 = 120°, mi ayam 10 × 15 = 150°.",
          },
        ],
      },
      check: {
        title: "Sesi 33 — Uji pemahaman",
        questions: byTier([
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Juring 180° mewakili berapa persen? ${PCT}`, answer: 50,
            explanation: "Setengah lingkaran = 50%.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Juring 54° mewakili berapa persen? ${PCT}`, answer: 15,
            explanation: "54/360 = 0,15 = 15%.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Berapa sudut pusat untuk 40%? ${DEG}`, answer: 144,
            explanation: "0,4 × 360 = 144.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Data 45 siswa: 15 suka voli. Berapa sudut pusat juring voli? ${DEG}`, answer: 120,
            explanation: "15/45 = 1/3, jadi 120°.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Empat juring: 100°, 80°, 110°, dan x°. Berapa x? ${DEG}`, answer: 70,
            explanation: "360 − 290 = 70.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Diagram lingkaran 150 orang: 20% memilih teh. Berapa orang?", answer: 30,
            explanation: "0,2 × 150 = 30.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Diagram lingkaran paling cocok untuk…",
            options: ["bagian-bagian anggaran kelas dari total", "suhu setiap jam", "tinggi badan dari tahun ke tahun", "perubahan jumlah pengunjung tiap minggu"], answer: "A",
            explanation: "Bagian dari satu keseluruhan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Juring 30% bersudut…",
            options: ["108°", "30°", "120°", "90°"], answer: "A",
            explanation: "0,3 × 360 = 108.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Juring bersudut 60° mewakili 15 siswa. Berapa seluruh siswa?", answer: 90,
            explanation: "60/360 = 1/6, jadi 15 × 6 = 90.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Uang kas kelas Rp400.000: 35% untuk kebersihan. Berapa rupiah untuk kebersihan? Tulis angkanya saja.", answer: 140000,
            explanation: "0,35 × 400.000 = 140.000.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Data 72 siswa: 20 suka melukis. Berapa sudut pusatnya? ${DEG}`, answer: 100,
            explanation: "360 : 72 = 5° per siswa, jadi 20 × 5 = 100°.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Data 25%, 35%, 40%. Tika menghitung sudut pusat. Di baris mana ia pertama kali salah?",
            lines: ["Sudut juring 25% adalah 25°", "Sudut juring 35% adalah 35°", "Jumlahnya 100°, jadi lingkarannya tidak penuh"],
            wrongIndex: 0, correction: "",
            explanation: "Persen harus dikali 360°: 90°, 126°, 144°.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Juring "tabungan" bersudut 63°. Berapa persen? ${DEC}`, answer: 17.5,
            explanation: "63/360 = 0,175 = 17,5%.",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Kapan diagram lingkaran TIDAK cocok? Pilih semua yang benar.",
            options: ["data berubah dari bulan ke bulan", "responden boleh memilih lebih dari satu jawaban", "ada 3 kategori yang berjumlah 100%", "ada 25 kategori kecil"], answer: ["A", "B", "D"],
            explanation: "Lingkaran cocok untuk sedikit kategori dari satu keseluruhan yang berjumlah 100%.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Juring A 135° dan juring B 45° dari 80 data. Berapa selisih banyak data A dan B?", answer: 20,
            explanation: "A 30, B 10: selisih 20 (atau 90/360 × 80).",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Kelas P (24 siswa) punya juring \"suka musik\" 150°. Kelas Q (40 siswa) punya juring \"suka musik\" 99°. Berapa selisih banyak penyuka musik di kedua kelas?", answer: 1,
            explanation: "P: 150/360 × 24 = 10. Q: 99/360 × 40 = 11. Selisih 1, dan Q lebih banyak walau juringnya lebih kecil.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Tiga juring berbanding 2 : 3 : 4. Berapa sudut pusat juring terbesar? ${DEG}`, answer: 160,
            explanation: "9 bagian = 360°, 1 bagian = 40°, terbesar 4 × 40 = 160°.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Pemakaian waktu 24 jam: tidur 8 jam, sekolah 7 jam, sisanya lain-lain. Berapa sudut pusat lain-lain? ${DEG}`, answer: 135,
            explanation: "Lain-lain 9 jam: 9/24 × 360 = 135°.",
          },
          {
            type: "NUMERIC", points: 3, prompt: "[Tantangan] Juring \"jalan kaki\" bersudut 84° dan mewakili 14 siswa. Juring \"sepeda\" bersudut 126°. Berapa siswa bersepeda?", answer: 21,
            explanation: "1 siswa = 6°, jadi 126 : 6 = 21.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Survei: \"Olahraga apa saja yang kamu sukai? (boleh lebih dari satu)\". Hasilnya: sepak bola 60%, renang 45%, lari 30%. Mengapa data ini tidak bisa digambar sebagai diagram lingkaran?",
            options: ["Jumlahnya 135%, lebih dari satu keseluruhan", "Karena hanya ada tiga kategori", "Karena persennya bukan bilangan bulat", "Karena sepak bola lebih dari 50%"], answer: "A",
            explanation: "Satu orang bisa masuk beberapa kategori, jadi bagian-bagiannya tidak membentuk 100%.",
          },
        ]),
      },
    },

    // ───────────────────────────── Sesi 34 ─────────────────────────────
    {
      lessonTitle: S34,
      warmup: {
        title: "Sesi 34 — Pemanasan",
        questions: [
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Seorang siswa ingin tahu jajanan favorit di sekolah, lalu hanya bertanya kepada penjual gorengan. Masalahnya adalah…",
            options: ["sampelnya berat sebelah", "pertanyaannya bukan statistik", "datanya numerik", "tidak ada masalah"], answer: "A",
            hints: ["Siapa yang ditanya?", "Apakah mereka mewakili seluruh siswa?"],
            explanation: "Penjual gorengan tentu memihak gorengan; sampel tidak mewakili siswa.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Cara memilih sampel yang paling adil adalah…",
            options: ["mengundi beberapa nama dari daftar absen setiap kelas", "bertanya kepada teman dekat", "bertanya kepada siswa yang lewat di depan kantin pukul 10", "bertanya kepada satu klub"], answer: "A",
            hints: ["Cari cara yang tidak memihak.", "Undian memberi setiap siswa peluang yang sama."],
            explanation: "Undian dari setiap kelas tidak memihak kelompok tertentu.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Program: data = [3, 5, 3, 3, 8] lalu print(data.count(3)). Apa keluarannya?", answer: 3,
            hints: ["count menghitung kemunculan.", "Hitung angka 3 di daftar."],
            explanation: "Angka 3 muncul tiga kali.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Program: data = [3, 5, 3, 3, 8] lalu print(len(data)). Apa keluarannya?", answer: 5,
            hints: ["len memberi banyak data.", "Hitung semua anggota daftar."],
            explanation: "Ada 5 data.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "Apa keluaran print(\"#\" * 3)?",
            options: ["###", "#3", "3#", "# # #"], answer: "A",
            hints: ["String bisa dikalikan.", "\"#\" diulang 3 kali."],
            explanation: "String yang dikali 3 diulang tiga kali.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "range(2, 6) menghasilkan angka…",
            options: ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5, 6", "2, 6"], answer: "A",
            hints: ["Mulai dari 2.", "Angka 6 tidak ikut."],
            explanation: "Batas akhir tidak ikut.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "Program: f = 6, n = 24, lalu print(f * 360 / n). Apa keluarannya? Tulis sebagai bilangan.", answer: 90,
            hints: ["Ini rumus sudut pusat.", "6/24 = 1/4."],
            explanation: "6 × 360 / 24 = 90 (Python menulis 90.0).",
          },
          {
            type: "STEPS", points: 1, prompt: "Program: data = [4, 9, 6, 2, 7].",
            steps: [
              { prompt: "Keluaran print(max(data))", answer: "9" },
              { prompt: "Keluaran print(max(data) - min(data))", answer: "7" },
            ],
            hints: ["max = terbesar, min = terkecil.", "9 − 2."],
            explanation: "Terbesar 9, terkecil 2, jangkauan 7.",
          },
        ],
      },
      check: {
        title: "Sesi 34 — Uji pemahaman",
        questions: byTier([
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Untuk mengetahui lama belajar siswa kelas 7, sampel mana yang paling adil?",
            options: ["4 siswa dari setiap kelas 7, dipilih dengan undian", "semua anggota klub sains", "siswa yang paling rajin", "10 siswa yang pulang paling akhir"], answer: "A",
            explanation: "Undian dari setiap kelas mewakili seluruh kelas 7.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Urutan proyek investigasi data adalah…",
            options: ["pertanyaan → kumpulkan → olah → tafsirkan", "olah → tafsirkan → pertanyaan → kumpulkan", "kumpulkan → olah → pertanyaan → tafsirkan", "tafsirkan → pertanyaan → kumpulkan → olah"], answer: "A",
            explanation: "Dimulai dari pertanyaan, diakhiri dengan jawabannya.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Program: data = ['kucing', 'ikan', 'kucing', 'burung', 'kucing', 'ikan'] lalu print(data.count('kucing')). Apa keluarannya?", answer: 3,
            explanation: "kucing muncul 3 kali.",
          },
          {
            type: "NUMERIC", points: 1, prompt: "[Dasar] Program: data = ['kucing', 'ikan', 'kucing', 'burung', 'kucing', 'ikan'] lalu print(len(data)). Apa keluarannya?", answer: 6,
            explanation: "Ada 6 data.",
          },
          {
            type: "NUMERIC", points: 1, prompt: `[Dasar] Program: data = ['kucing', 'ikan', 'kucing', 'burung', 'kucing', 'ikan'] lalu print(data.count('ikan') * 100 / len(data)). Berapa nilainya? Bulatkan dua angka di belakang koma. ${DEC}`, answer: 33.33,
            explanation: "2 × 100 / 6 ≈ 33,33.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Apa keluaran print(\"*\" * 4)?",
            options: ["****", "*4", "4*", "* * * *"], answer: "A",
            explanation: "String diulang 4 kali.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Untuk mencetak angka 1 sampai 5 dengan for, kita menulis…",
            options: ["for i in range(1, 6):", "for i in range(1, 5):", "for i in range(0, 5):", "for i in range(5, 1):"], answer: "A",
            explanation: "Batas akhir range tidak ikut, jadi pakai 6.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 1, prompt: "[Dasar] Program menulis data.count(Teh) padahal datanya \"teh\". Apa masalahnya?",
            options: ["string harus dalam tanda kutip dan huruf kecil sama: data.count(\"teh\")", "count tidak bisa menghitung string", "harus ditulis count.data", "tidak ada masalah"], answer: "A",
            explanation: "Tanpa tanda kutip, Python mencari variabel bernama Teh.",
          },
          {
            type: "NUMERIC", points: 2, prompt: `[Menengah] Program: data berisi 40 kategori, dan data.count('plastik') bernilai 18. Berapa keluaran print(18 * 360 / 40)? Tulis sebagai bilangan. ${DEG}`, answer: 162,
            explanation: "18 × 9 = 162.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Program: nilai = [70, 85, 90, 70, 60, 85, 70] lalu print(nilai.count(70) + nilai.count(85)). Apa keluarannya?", answer: 5,
            explanation: "70 muncul 3 kali, 85 dua kali.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 2, prompt: "[Menengah] Program: skor = [2, 4, 4, 5] lalu for s in range(2, 6): print(s, \"#\" * skor.count(s)). Baris untuk s = 3 adalah…",
            options: ["3 (diikuti tanpa #)", "3 #", "3 ##", "baris itu tidak dicetak"], answer: "A",
            explanation: "skor.count(3) = 0, dan \"#\" * 0 adalah string kosong, jadi hanya \"3\" yang tercetak.",
          },
          {
            type: "FIND_MISTAKE", points: 2, prompt: "[Menengah] Seorang siswa menyimpulkan \"80% siswa sekolah suka voli\". Di baris mana alasannya pertama kali salah?",
            lines: ["Saya bertanya kepada 10 anggota tim voli", "8 dari 10 menjawab voli", "Jadi 80% siswa sekolah suka voli"],
            wrongIndex: 0, correction: "",
            explanation: "Sampelnya berat sebelah: anggota tim voli tidak mewakili seluruh siswa. Hitungan 8/10 = 80% benar, tetapi kesimpulannya tidak.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Data 20 siswa: 6 minum teh. Program: print(6 * 100 / 20). Apa keluarannya? Tulis sebagai bilangan.", answer: 30,
            explanation: "6 × 100 / 20 = 30 (Python menulis 30.0).",
          },
          {
            type: "MULTI_SELECT", points: 2, prompt: "[Menengah] Laporan proyek yang baik memuat… Pilih semua yang benar.",
            options: ["pertanyaan statistiknya", "cara memilih sampel", "kesimpulan yang menjawab pertanyaan, dengan batasannya", "hanya diagram tanpa penjelasan"], answer: ["A", "B", "C"],
            explanation: "Diagram tanpa pertanyaan, sampel, dan kesimpulan tidak menjawab apa-apa.",
          },
          {
            type: "NUMERIC", points: 2, prompt: "[Menengah] Program: gelas = [8, 5, 9, 8, 6, 10, 7] lalu print(gelas.count(8) + gelas.count(9) + gelas.count(10)). Apa keluarannya?", answer: 4,
            explanation: "8 dua kali, 9 sekali, 10 sekali.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Tiga kategori masing-masing 1 dari 3 data. Persen yang dibulatkan satu angka di belakang koma dijumlahkan. Berapa hasilnya? ${DEC}`, answer: 99.9,
            explanation: "33,3 × 3 = 99,9; kurang 0,1 karena pembulatan.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Program mencari kategori terbanyak memakai \"if data.count(x) > data.count(terbaik)\". Jika diganti menjadi \">=\", apa yang berubah untuk data \"a b a b\"?",
            options: ["hasilnya menjadi b, karena b yang terakhir ikut mengganti", "hasilnya tetap a", "program error", "hasilnya a b"], answer: "A",
            explanation: "Dengan >=, kategori yang sama banyak tetapi muncul belakangan ikut mengganti terbaik.",
          },
          {
            type: "NUMERIC", points: 3, prompt: `[Tantangan] Sudut pusat dari program: 7 dari 21 data. print(7 * 360 / 21) mencetak berapa? Tulis sebagai bilangan. ${DEG}`, answer: 120,
            explanation: "7/21 = 1/3, sepertiga dari 360.",
          },
          {
            type: "MULTIPLE_CHOICE", points: 3, prompt: "[Tantangan] Survei 200 siswa dari semua kelas, dipilih acak, menunjukkan 30% suka membaca. Kesimpulan mana yang paling tepat?",
            options: ["sekitar 30% siswa sekolah itu suka membaca", "tepat 30% siswa sekolah suka membaca", "hanya 200 siswa yang suka membaca", "70% siswa membenci membaca"], answer: "A",
            explanation: "Sampel yang adil memberi perkiraan untuk seluruh sekolah, bukan nilai pasti. Tidak suka membaca juga tidak sama dengan membenci.",
          },
          {
            type: "CODE", points: 3,
            prompt:
              "[Tantangan] Tulis program yang membaca satu baris input berisi data kategori yang dipisah spasi, misalnya `teh jus teh air teh`. Cetak kategori yang paling sering muncul dan frekuensinya, dipisah spasi. Jika beberapa kategori sama-sama paling sering, cetak yang muncul paling awal di data.\n\nContoh: input `teh jus teh air teh` → keluaran `teh 3`.",
            tests: [
              { input: "teh jus teh air teh", expectedOutput: "teh 3" },
              { input: "merah biru biru hijau merah biru", expectedOutput: "biru 3" },
              { input: "a b a b", expectedOutput: "a 2" },
              { input: "kucing", expectedOutput: "kucing 1" },
              { input: "x y z z y z", expectedOutput: "z 3" },
              { input: "bola bola raket raket raket bola", expectedOutput: "bola 3" },
            ],
            explanation:
              "data = input().split()\nterbaik = data[0]\nfor x in data:\n    if data.count(x) > data.count(terbaik):\n        terbaik = x\nprint(terbaik, data.count(terbaik))\n\nTanda > (bukan >=) membuat kategori yang muncul lebih awal tetap dipilih jika frekuensinya sama.",
          },
        ]),
      },
    },
  ],
};
