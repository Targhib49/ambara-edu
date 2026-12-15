/**
 * CPNS course, Bab 1: the orientation. What the SKD is, how it is scored,
 * how to work a CAT session, and a 30-question diagnostic (10 per subtest)
 * so a student sees where they stand before Bab 2.
 */
import { mc, num, tag, tkp, type CpnsBab } from "./cpns-types";

const formatLesson = [
  `## Apa itu SKD?

**Seleksi Kompetensi Dasar (SKD)** adalah tahap pertama seleksi CPNS. Tes ini dikerjakan di komputer dengan sistem **CAT BKN** (*Computer Assisted Test*). Hasilnya langsung tampil di layar begitu waktu habis atau kamu menekan tombol selesai.

SKD terdiri atas tiga subtes yang dikerjakan dalam **satu sesi 100 menit**:

| Subtes | Kepanjangan | Jumlah soal | Nilai maksimal |
|---|---|---|---|
| **TWK** | Tes Wawasan Kebangsaan | 30 | 150 |
| **TIU** | Tes Intelegensia Umum | 35 | 175 |
| **TKP** | Tes Karakteristik Pribadi | 45 | 225 |
| **Total** | | **110** | **550** |

Setiap soal punya **lima pilihan jawaban** (A–E). Di dalam sesi kamu bebas pindah soal, melewati soal, lalu kembali lagi.`,

  `## Cara penilaiannya

**TWK dan TIU** dinilai benar–salah:

- jawaban benar: **5 poin**;
- jawaban salah atau kosong: **0 poin**.

Tidak ada nilai minus. Menebak tidak pernah merugikan, jadi **jangan biarkan satu soal pun kosong**.

**TKP** berbeda: tidak ada jawaban yang salah. Kelima pilihan bernilai **1 sampai 5**. Respons yang paling tepat bernilai 5 dan yang paling kurang tepat bernilai 1. Soal yang tidak dijawab bernilai 0.

> Catatan penting tentang TKP: BKN tidak menerbitkan kunci TKP. Nilai 1–5 pada setiap soal TKP di kursus ini adalah **penilaian kami sendiri**, disusun dari definisi tiap aspek TKP. Penjelasan setiap soal menyebutkan alasannya, supaya kamu belajar *cara berpikirnya*, bukan menghafal kunci.`,

  `## Nilai ambang batas (passing grade)

Untuk formasi umum, kamu harus mencapai **ketiga** ambang batas sekaligus:

| Subtes | Ambang batas | Setara dengan |
|---|---|---|
| TWK | **65** | 13 soal benar dari 30 |
| TIU | **80** | 16 soal benar dari 35 |
| TKP | **166** | rata-rata ±3,7 per soal |

Nilai tinggi di satu subtes **tidak menutup** kekurangan di subtes lain. TWK 140 dengan TIU 75 tetap tidak lolos.

Beberapa formasi khusus memakai aturan lain:

- **lulusan cumlaude dan diaspora**: nilai total minimal **311** dan TIU minimal **85**;
- **penyandang disabilitas**: nilai total minimal **286** dan TIU minimal **60**.

**Lolos ambang batas belum berarti lolos ke SKB.** Peserta yang melewati ambang batas diurutkan menurut nilai total, dan hanya peringkat teratas (sampai **tiga kali** jumlah formasi) yang lanjut ke SKB. Jadi targetkan nilai yang jauh di atas batas.

*Sumber angka: Keputusan MenPANRB No. 321 Tahun 2024. Pemberitaan tentang Keputusan MenPANRB No. 674 Tahun 2026 menyebut angka yang sama untuk seleksi 2026. Selalu cek pengumuman resmi instansi dan BKN untuk seleksi yang kamu ikuti.*`,

  `## Ringkasan

- 110 soal, 100 menit, lima pilihan per soal.
- TWK dan TIU: benar 5, salah atau kosong 0. TKP: setiap pilihan 1–5, kosong 0.
- Ambang batas umum: TWK 65, TIU 80, TKP 166, dan ketiganya harus tercapai.
- Lolos ambang batas lalu bersaing peringkat untuk masuk SKB.

Berikutnya, **Pemanasan** (6 soal dengan petunjuk), lalu **Uji pemahaman** (10 soal, dinilai) tentang cara menghitung nilai.`,
];

const strategyLesson = [
  `## Waktu adalah lawan utamamu

100 menit untuk 110 soal berarti rata-rata **sekitar 55 detik per soal**. Tidak semua soal butuh waktu yang sama:

| Subtes | Perkiraan waktu | Alasan |
|---|---|---|
| TKP (45 soal) | 20–25 menit | Dibaca, dipahami, dipilih; tidak ada hitungan |
| TWK (30 soal) | 20–25 menit | Banyak soal hafalan dan soal kasus |
| TIU (35 soal) | 45–50 menit | Hitungan, deret, dan figural paling memakan waktu |

Banyak peserta mengerjakan **TKP lebih dulu**, lalu TWK, lalu TIU. Alasannya: TKP cepat dan nilainya besar, jadi nilai yang "aman" sudah terkumpul sebelum masuk ke soal hitungan. Urutan ini tidak wajib. Coba di tryout dan pilih yang paling cocok untukmu.`,

  `## Lima kebiasaan di dalam sesi CAT

1. **Lewati soal yang macet.** Jika dalam 1 menit belum ada arah, tandai lalu pindah. Kembali setelah soal lain selesai.
2. **Jangan tinggalkan jawaban kosong.** Tidak ada nilai minus, jadi lima menit terakhir dipakai untuk mengisi semua soal yang tersisa.
3. **Baca pertanyaan terakhir dulu** pada soal cerita panjang. Kamu jadi tahu informasi apa yang dicari.
4. **Di TKP, pilih respons seorang ASN yang ideal**, bukan apa yang biasanya kamu lakukan. Respons terbaik biasanya: bertindak sendiri secara aktif, sesuai aturan, mengutamakan kepentingan publik dan tim, serta mencari solusi.
5. **Hemat hitungan di TIU.** Sering kali pilihan jawaban bisa dieliminasi dengan perkiraan (angka satuan, kisaran, ganjil-genap) tanpa menghitung sampai habis.`,

  `## Cara belajar dengan kursus ini

- Setiap Bab membahas satu kelompok materi. Setelah setiap pelajaran ada **Pemanasan** (tidak dinilai, ada petunjuk) dan **Uji pemahaman** (dinilai, berwaktu).
- Setiap Bab diakhiri **Ujian Bab** dengan tempo seperti ujian asli.
- Bab terakhir, **Simulasi SKD**, berisi tryout lengkap: 110 soal, 100 menit, nilai per subtes dan ambang batas seperti CAT.
- Di **Playground** ada latihan kilat (deret angka, persen, hitung cepat) yang soalnya dibuat baru setiap putaran.

Sebelum mulai Bab 2, kerjakan **Tes Diagnostik** di akhir Bab ini: 30 soal (10 per subtes) dalam 30 menit. Hasilnya menunjukkan subtes mana yang perlu kamu dahulukan.`,
];

export const CPNS_BAB1: CpnsBab = {
  title: "Bab 1: Mengenal SKD & Strategi CAT",
  lessons: [
    {
      title: "1.1 Format dan Penilaian SKD",
      blocks: formatLesson,
      warmup: [
        num("Berapa jumlah seluruh soal SKD (TWK + TIU + TKP)?", 30 + 35 + 45, [100, 120, 105, 115], "TWK 30, TIU 35, TKP 45, jadi totalnya 110 soal.", {
          hints: ["Jumlahkan banyak soal ketiga subtes.", "TWK 30 soal, TIU 35 soal, TKP 45 soal."],
        }),
        num("Seorang peserta menjawab benar 15 soal TWK. Berapa nilai TWK-nya?", 15 * 5, [65, 15, 80, 70], "Setiap jawaban benar di TWK bernilai 5, jadi 15 × 5 = 75.", {
          hints: ["Berapa poin untuk satu jawaban benar di TWK?", "Kalikan banyak soal benar dengan 5."],
        }),
        mc(
          "Di TWK dan TIU, berapa nilai sebuah soal yang dijawab salah?",
          "0",
          ["−1", "1", "−5", "2"],
          "Jawaban salah dan jawaban kosong sama-sama bernilai 0. SKD tidak memakai nilai minus.",
          ["Apakah SKD mengurangi nilai untuk jawaban salah?", "Bandingkan dengan jawaban kosong: keduanya diperlakukan sama."]
        ),
        mc(
          "Mana pernyataan yang benar tentang penilaian TKP?",
          "Setiap pilihan bernilai 1–5; soal yang kosong bernilai 0",
          [
            "Jawaban benar bernilai 5, jawaban salah bernilai 0",
            "Setiap pilihan bernilai 0–4",
            "Jawaban yang paling tidak tepat bernilai −1",
            "Hanya ada dua pilihan yang mendapat nilai",
          ],
          "Di TKP tidak ada jawaban yang salah. Kelima pilihan bernilai 1 sampai 5, dan hanya soal yang tidak dijawab yang bernilai 0.",
          ["TKP tidak dinilai benar–salah.", "Nilai terendah untuk pilihan yang dijawab adalah 1."]
        ),
        num("Berapa nilai maksimal TIU?", 35 * 5, [150, 225, 165, 180], "TIU punya 35 soal, masing-masing bernilai 5, jadi maksimal 35 × 5 = 175.", {
          hints: ["Berapa banyak soal TIU?", "Kalikan 35 dengan nilai satu soal benar."],
        }),
        mc(
          "Nilai seorang peserta: TWK 70, TIU 75, TKP 180. Apakah ia memenuhi ambang batas formasi umum?",
          "Tidak, karena TIU di bawah 80",
          ["Ya, karena totalnya di atas 311", "Ya, karena TKP di atas 166", "Tidak, karena TWK di bawah 75", "Tidak, karena TKP di bawah 200"],
          "Ambang batas formasi umum: TWK 65, TIU 80, TKP 166, dan ketiganya harus tercapai. TWK dan TKP lolos, tetapi TIU 75 < 80, jadi peserta ini tidak memenuhi ambang batas.",
          ["Cek ketiga subtes satu per satu.", "Ambang batas TIU adalah 80."]
        ),
      ],
      check: [
        num("Seorang peserta menjawab benar 22 soal TIU. Berapa nilai TIU-nya?", 22 * 5, [100, 105, 120, 88], "22 × 5 = 110."),
        num(
          "Berapa soal TWK paling sedikit yang harus dijawab benar agar nilai TWK mencapai ambang batas 65?",
          Math.ceil(65 / 5),
          [12, 14, 15, 11],
          "65 ÷ 5 = 13, jadi minimal 13 soal benar."
        ),
        num(
          "Berapa soal TIU paling sedikit yang harus dijawab benar agar nilai TIU mencapai ambang batas 80?",
          Math.ceil(80 / 5),
          [15, 17, 18, 14],
          "80 ÷ 5 = 16, jadi minimal 16 soal benar."
        ),
        num(
          "Di TKP, seorang peserta memilih respons bernilai 5 pada 20 soal, bernilai 4 pada 15 soal, dan bernilai 3 pada 10 soal. Berapa nilai TKP-nya?",
          20 * 5 + 15 * 4 + 10 * 3,
          [180, 200, 225, 175],
          "20 × 5 + 15 × 4 + 10 × 3 = 100 + 60 + 30 = 190."
        ),
        num(
          "Nilai TKP minimal 166 dari 45 soal. Kira-kira berapa rata-rata nilai per soal yang dibutuhkan? (bulatkan ke satu desimal)",
          Math.round((166 / 45) * 10) / 10,
          [3.3, 4, 4.2, 3.5],
          "166 ÷ 45 ≈ 3,69, dibulatkan menjadi 3,7. Artinya sebagian besar jawaban TKP harus bernilai 4 atau 5."
        ),
        mc(
          "Nilai seorang peserta: TWK 60, TIU 125, TKP 200. Apa kesimpulannya untuk formasi umum?",
          "Tidak memenuhi ambang batas, karena TWK di bawah 65",
          [
            "Memenuhi ambang batas, karena totalnya 385",
            "Memenuhi ambang batas, karena TIU dan TKP jauh di atas batas",
            "Tidak memenuhi ambang batas, karena TKP di bawah 210",
            "Memenuhi ambang batas, karena hanya total yang dinilai",
          ],
          "Setiap subtes punya ambang batas sendiri. Nilai TIU dan TKP yang tinggi tidak menutup TWK 60 yang kurang dari 65."
        ),
        num(
          "Peserta formasi umum mendapat TWK 85, TIU 95, TKP 172. Berapa nilai totalnya?",
          85 + 95 + 172,
          [342, 362, 350, 345],
          "85 + 95 + 172 = 352."
        ),
        mc(
          "Seorang lulusan cumlaude mendapat TWK 60, TIU 90, TKP 170. Bagaimana hasilnya menurut aturan formasi cumlaude (total minimal 311, TIU minimal 85)?",
          "Memenuhi: total 320 dan TIU 90",
          [
            "Tidak memenuhi, karena TWK di bawah 65",
            "Tidak memenuhi, karena total di bawah 350",
            "Memenuhi hanya jika TKP di atas 180",
            "Tidak memenuhi, karena TIU di bawah 100",
          ],
          "Formasi cumlaude memakai nilai total (minimal 311) dan TIU (minimal 85). Totalnya 60 + 90 + 170 = 320 dan TIU 90, jadi keduanya terpenuhi. Ambang batas TWK per subtes tidak dipakai di formasi ini."
        ),
        mc(
          "Mengapa sebaiknya semua soal TWK dan TIU tetap dijawab walaupun ragu?",
          "Karena jawaban salah bernilai 0, sama dengan jawaban kosong, sehingga menebak tidak merugikan",
          [
            "Karena soal kosong dikurangi 1 poin",
            "Karena sistem CAT menolak sesi yang masih ada soal kosong",
            "Karena jawaban salah tetap mendapat 1 poin",
            "Karena soal kosong membuat seluruh subtes bernilai 0",
          ],
          "Tidak ada nilai minus di SKD. Tebakan punya peluang benar, sedangkan soal kosong pasti bernilai 0."
        ),
        mc(
          "Setelah lolos ambang batas, apa yang menentukan apakah peserta lanjut ke SKB?",
          "Peringkat nilai total di antara peserta formasi yang sama, sampai tiga kali jumlah formasi",
          [
            "Semua peserta yang lolos ambang batas otomatis lanjut ke SKB",
            "Nilai TKP saja",
            "Urutan waktu menyelesaikan tes",
            "Nilai TWK saja",
          ],
          "Peserta yang lolos ambang batas diurutkan menurut nilai total. Yang lanjut ke SKB paling banyak tiga kali jumlah kebutuhan formasi."
        ),
      ],
      checkMinutes: 12,
    },
    {
      title: "1.2 Strategi Mengerjakan CAT",
      blocks: strategyLesson,
      warmup: [
        num("Jika 110 soal dikerjakan dalam 100 menit, berapa detik rata-rata waktu untuk satu soal? (bulatkan ke satuan)", Math.round((100 * 60) / 110), [60, 50, 45, 65], "100 menit = 6.000 detik. 6.000 ÷ 110 ≈ 54,5, dibulatkan menjadi 55 detik.", {
          hints: ["Ubah 100 menit menjadi detik.", "Bagi 6.000 detik dengan 110 soal."],
        }),
        mc(
          "Kamu sudah 2 menit memikirkan satu soal deret dan belum menemukan polanya. Apa langkah terbaik?",
          "Tandai soal itu, pindah ke soal lain, dan kembali nanti",
          [
            "Terus memikirkannya sampai ketemu",
            "Biarkan kosong dan jangan kembali lagi",
            "Pilih jawaban acak lalu jangan kembali lagi",
            "Ulangi dari soal pertama",
          ],
          "Waktu rata-rata hanya sekitar 55 detik per soal. Menandai lalu kembali menyelamatkan waktu untuk soal lain yang lebih mudah. Sebelum waktu habis, semua soal tetap diisi.",
          ["Berapa lama rata-rata waktu per soal?", "Apakah sistem CAT mengizinkan kembali ke soal sebelumnya?"]
        ),
        mc(
          "Lima menit sebelum waktu habis, masih ada 6 soal TIU yang belum dijawab. Apa yang sebaiknya dilakukan?",
          "Isi keenamnya, walaupun dengan tebakan terbaik",
          [
            "Biarkan kosong agar tidak mendapat nilai minus",
            "Kerjakan satu soal dengan teliti dan biarkan sisanya",
            "Periksa ulang soal TKP yang sudah dijawab",
            "Tekan selesai agar waktu tidak terbuang",
          ],
          "Tidak ada nilai minus, jadi soal kosong pasti 0 sedangkan tebakan masih berpeluang benar.",
          ["Apakah ada nilai minus di TIU?", "Bandingkan peluang nilai jawaban kosong dan tebakan."]
        ),
        tkp(
          "Saat mengerjakan TKP, kamu menemukan situasi kerja yang belum pernah kamu alami. Cara memilih jawaban yang paling sesuai dengan penilaian TKP adalah …",
          [
            ["Memilih respons ASN yang ideal: aktif, sesuai aturan, dan mengutamakan kepentingan publik", 5],
            ["Memilih respons yang paling sering dilakukan orang di sekitar saya", 2],
            ["Memilih respons yang paling aman bagi diri sendiri", 1],
            ["Memilih respons yang meminta pendapat atasan dulu sebelum berbuat apa pun", 3],
            ["Memilih respons yang paling cepat menyelesaikan masalah walaupun sedikit melanggar prosedur", 4],
          ],
          "TKP menilai karakter ASN yang diharapkan. Respons terbaik bertindak aktif, sesuai aturan, dan berorientasi pada publik. Menyelesaikan masalah dengan cepat itu baik, tetapi tidak dengan melanggar prosedur. Menunggu atasan untuk segala hal kurang inisiatif, dan memilih yang aman bagi diri sendiri paling jauh dari karakter yang dinilai.",
          ["TKP menilai karakter ASN yang ideal, bukan kebiasaan sehari-hari.", "Respons terbaik biasanya aktif, sesuai aturan, dan berorientasi publik."]
        ),
        mc(
          "Soal cerita TIU yang panjang lebih cepat dikerjakan jika …",
          "pertanyaannya dibaca lebih dulu, baru ceritanya",
          [
            "semua angka di cerita dihitung dulu satu per satu",
            "ceritanya dibaca dua kali sebelum melihat pertanyaan",
            "langsung memilih pilihan dengan angka terbesar",
            "dilewati dan tidak pernah dijawab",
          ],
          "Dengan tahu apa yang ditanyakan, kamu bisa langsung mencari informasi yang diperlukan dan mengabaikan sisanya.",
          ["Informasi apa yang paling kamu butuhkan sebelum membaca cerita?", "Tidak semua angka di cerita diperlukan."]
        ),
      ],
      check: [],
    },
  ],
  tests: [
    {
      title: "Tes Diagnostik SKD",
      minutes: 30,
      maxAttempts: 2,
      questions: [
        ...tag("TWK", [
          mc(
            "Rumusan dasar negara yang disahkan PPKI pada 18 Agustus 1945 tercantum dalam …",
            "Pembukaan UUD 1945 alinea keempat",
            ["Batang Tubuh UUD 1945 Pasal 1", "Piagam Jakarta alinea ketiga", "Pembukaan UUD 1945 alinea pertama", "Penjelasan UUD 1945"],
            "Rumusan Pancasila yang sah tercantum dalam alinea keempat Pembukaan UUD 1945, yang disahkan PPKI pada 18 Agustus 1945."
          ),
          mc(
            "Semboyan Bhinneka Tunggal Ika diambil dari kitab …",
            "Sutasoma karya Mpu Tantular",
            ["Negarakertagama karya Mpu Prapanca", "Arjunawiwaha karya Mpu Kanwa", "Pararaton", "Bharatayuddha karya Mpu Sedah dan Mpu Panuluh"],
            "Ungkapan Bhinneka Tunggal Ika berasal dari kakawin Sutasoma karya Mpu Tantular pada masa Majapahit."
          ),
          mc(
            "Menurut UUD NRI Tahun 1945 Pasal 1 ayat (3), Indonesia adalah negara …",
            "hukum",
            ["kesatuan yang berbentuk republik", "kekuasaan", "federasi", "monarki konstitusional"],
            "Pasal 1 ayat (3) berbunyi: Negara Indonesia adalah negara hukum. Bentuk negara kesatuan yang berbentuk republik ada di Pasal 1 ayat (1)."
          ),
          mc(
            "Bahasa negara Republik Indonesia ditetapkan dalam UUD NRI Tahun 1945 pada …",
            "Pasal 36",
            ["Pasal 35", "Pasal 36A", "Pasal 32", "Pasal 28"],
            "Pasal 36 berbunyi: Bahasa Negara ialah Bahasa Indonesia. Pasal 35 tentang bendera dan Pasal 36A tentang lambang negara."
          ),
          mc(
            "Seorang pegawai menolak pemberian uang dari pemohon izin yang ingin urusannya didahulukan. Sikap ini paling mencerminkan nilai …",
            "integritas",
            ["nasionalisme", "bela negara", "toleransi", "gotong royong"],
            "Integritas berarti jujur dan konsisten menjalankan aturan, termasuk menolak gratifikasi yang dapat memengaruhi keputusan."
          ),
          mc(
            "Lambang sila ketiga Pancasila adalah …",
            "pohon beringin",
            ["rantai", "kepala banteng", "padi dan kapas", "bintang"],
            "Bintang untuk sila pertama, rantai sila kedua, pohon beringin sila ketiga, kepala banteng sila keempat, serta padi dan kapas sila kelima."
          ),
          mc(
            "Upaya bela negara oleh warga sipil di masa damai dapat dilakukan dengan …",
            "bekerja dengan sungguh-sungguh dan menaati hukum sesuai profesi masing-masing",
            ["mengikuti wajib militer bagi semua warga", "membentuk kelompok bersenjata di lingkungan", "menolak semua produk dari luar negeri", "hanya mengikuti upacara bendera"],
            "Bela negara tidak hanya angkat senjata. Di masa damai, bela negara diwujudkan lewat pengabdian sesuai profesi, ketaatan pada hukum, dan kesadaran berbangsa."
          ),
          mc(
            "Sidang pertama BPUPKI (29 Mei – 1 Juni 1945) terutama membahas …",
            "dasar negara",
            ["rancangan batang tubuh UUD", "pemilihan presiden", "pembentukan kabinet", "pembagian wilayah provinsi"],
            "Sidang pertama BPUPKI membahas dasar negara. Rancangan UUD dibahas pada sidang kedua (10–17 Juli 1945)."
          ),
          mc(
            "Di lingkungan RT yang warganya berbeda-beda agama, tindakan yang paling mencerminkan nasionalisme dan Bhinneka Tunggal Ika adalah …",
            "bergotong royong menjaga keamanan saat warga lain merayakan hari raya",
            [
              "hanya bergaul dengan warga yang seagama",
              "menolak warga baru yang berbeda suku",
              "membiarkan urusan hari raya menjadi tanggung jawab pemeluknya saja",
              "meminta semua warga merayakan hari raya yang sama",
            ],
            "Persatuan dalam keberagaman diwujudkan dengan saling menghormati dan bekerja sama tanpa memaksakan keseragaman."
          ),
          mc(
            "Lembaga negara yang berwenang mengubah dan menetapkan UUD menurut UUD NRI Tahun 1945 adalah …",
            "MPR",
            ["DPR", "Presiden", "Mahkamah Konstitusi", "DPD"],
            "Pasal 3 ayat (1): MPR berwenang mengubah dan menetapkan Undang-Undang Dasar."
          ),
        ]),
        ...tag("TIU", [
          num("Berapa 15% dari 480?", 0.15 * 480, [62, 68, 75, 82], "15% × 480 = 0,15 × 480 = 72. Cara cepat: 10% = 48 dan 5% = 24, jadi 48 + 24 = 72."),
          num("Suku berikutnya dari deret 3, 7, 11, 15, 19, … adalah …", 19 + 4, [21, 22, 24, 25], "Setiap suku bertambah 4, jadi 19 + 4 = 23."),
          num("Suku berikutnya dari deret 2, 6, 18, 54, … adalah …", 54 * 3, [108, 148, 156, 172], "Setiap suku dikali 3, jadi 54 × 3 = 162."),
          mc(
            "MERAH : WARNA = MELATI : …",
            "BUNGA",
            ["HARUM", "PUTIH", "TAMAN", "DAUN"],
            "Merah adalah salah satu jenis warna. Melati adalah salah satu jenis bunga. Hubungannya: anggota dengan kelompoknya."
          ),
          mc(
            "Semua pegawai Dinas X mengikuti pelatihan. Sebagian peserta pelatihan mendapat sertifikat. Kesimpulan yang pasti benar adalah …",
            "Tidak dapat dipastikan apakah ada pegawai Dinas X yang mendapat sertifikat",
            [
              "Semua pegawai Dinas X mendapat sertifikat",
              "Sebagian pegawai Dinas X pasti mendapat sertifikat",
              "Tidak ada pegawai Dinas X yang mendapat sertifikat",
              "Semua yang mendapat sertifikat adalah pegawai Dinas X",
            ],
            "Sebagian peserta pelatihan mendapat sertifikat, tetapi peserta itu bisa saja bukan pegawai Dinas X (pelatihan mungkin juga diikuti orang lain). Jadi tidak ada kesimpulan pasti tentang sertifikat pegawai Dinas X."
          ),
          num(
            "Sebuah baju dijual Rp240.000 setelah diskon 20%. Berapa harga sebelum diskon?",
            240000 / 0.8,
            [288000, 260000, 320000, 280000],
            "Harga setelah diskon = 80% harga awal. Harga awal = 240.000 ÷ 0,8 = 300.000.",
            { format: (n) => `Rp${n.toLocaleString("id-ID")}` }
          ),
          num("Hasil dari 1,25 × 64 adalah …", 1.25 * 64, [75, 82, 72, 90], "1,25 = 5/4, jadi 64 × 5/4 = 16 × 5 = 80."),
          num(
            "Sebuah pekerjaan selesai dalam 12 hari oleh 6 orang. Jika dikerjakan 9 orang dengan kecepatan yang sama, pekerjaan itu selesai dalam … hari",
            (12 * 6) / 9,
            [6, 9, 10, 18],
            "Ini perbandingan berbalik nilai: jumlah kerja = 12 × 6 = 72 hari-orang. Dengan 9 orang: 72 ÷ 9 = 8 hari."
          ),
          mc(
            "Jika x = 3/8 dan y = 0,4, maka …",
            "x < y",
            ["x > y", "x = y", "2x = y", "Hubungan x dan y tidak dapat ditentukan"],
            "3/8 = 0,375, sedangkan y = 0,4. Jadi x < y."
          ),
          num("Suku berikutnya dari deret 1, 4, 9, 16, 25, … adalah …", 6 * 6, [30, 32, 34, 49], "Deret bilangan kuadrat: 1², 2², 3², 4², 5², jadi berikutnya 6² = 36."),
        ]),
        ...tag("TKP", [
          tkp(
            "Seorang warga datang ke loket saat jam layanan tinggal lima menit lagi, sedangkan berkasnya butuh 15 menit untuk diproses. Sikap Anda …",
            [
              ["Menerima dan memproses berkasnya sampai selesai, karena ia datang dalam jam layanan", 5],
              ["Menerima berkasnya, lalu meminta ia kembali besok pagi untuk mengambil hasil yang sudah diproses", 4],
              ["Memintanya mengambil nomor antrean untuk besok pagi", 3],
              ["Memintanya datang lagi besok pagi karena waktu layanan sudah hampir habis hari ini", 2],
              ["Menutup loket lebih cepat agar bisa pulang tepat waktu", 1],
            ],
            "Warga datang dalam jam layanan, jadi pelayanan terbaik adalah memprosesnya sampai selesai. Menerima berkas dan menyelesaikannya besok masih melayani. Menolak atau menutup loket lebih awal paling jauh dari semangat pelayanan publik."
          ),
          tkp(
            "Anda ditugaskan dalam tim lintas bidang yang anggotanya belum Anda kenal. Pada rapat pertama, Anda …",
            [
              ["Memperkenalkan diri, menanyakan keahlian anggota, dan mengusulkan pembagian tugas", 5],
              ["Memperkenalkan diri dan menunggu ketua tim membagi tugas", 4],
              ["Mendengarkan saja dan mengerjakan tugas yang diberikan", 3],
              ["Mengajak rekan dari bidang sendiri untuk mengerjakan bagian kita secara terpisah agar lebih cepat", 2],
              ["Meminta atasan memindahkan saya ke tim yang anggotanya sudah saya kenal agar kerja lebih lancar", 1],
            ],
            "Aspek jejaring kerja menilai kemampuan membangun kerja sama. Respons terbaik aktif membangun hubungan dan mengoordinasikan tugas. Menunggu ketua masih kooperatif, sedangkan menghindari tim baru paling tidak tepat."
          ),
          tkp(
            "Rekan kerja Anda berasal dari daerah dengan kebiasaan dan logat yang berbeda, dan beberapa teman sering menertawakan logatnya. Sikap Anda …",
            [
              ["Mengingatkan teman-teman dengan baik agar menghargai perbedaan, dan tetap akrab dengannya", 5],
              ["Tetap bergaul akrab dengannya tanpa ikut menertawakan", 4],
              ["Diam saja karena itu hanya bercanda", 2],
              ["Menyarankan rekan itu belajar logat setempat agar tidak lagi ditertawakan dan lebih cepat diterima", 3],
              ["Ikut tertawa agar suasana tetap akrab", 1],
            ],
            "Aspek sosial budaya menilai sikap menghargai keberagaman. Respons terbaik menghargai rekan dan mengajak lingkungan untuk ikut menghargai. Ikut menertawakan paling tidak tepat."
          ),
          tkp(
            "Kantor Anda mulai memakai aplikasi persuratan elektronik. Anda belum mahir menggunakannya. Anda …",
            [
              ["Mempelajari panduannya, berlatih, dan bertanya kepada rekan yang mahir bila perlu", 5],
              ["Meminta rekan yang mahir mengajari saya", 4],
              ["Memakai aplikasi itu hanya untuk surat yang wajib sambil menunggu pelatihan resmi dari kantor", 3],
              ["Meminta rekan mengerjakan surat elektronik saya", 2],
              ["Tetap memakai surat kertas karena lebih saya kuasai dan belum ada larangan memakainya", 1],
            ],
            "Aspek TIK menilai kemauan memanfaatkan teknologi untuk bekerja. Respons terbaik belajar mandiri dan aktif. Menolak teknologi baru paling tidak tepat."
          ),
          tkp(
            "Atasan meminta laporan selesai hari Jumat, tetapi Anda baru menyadari datanya belum lengkap pada hari Rabu. Anda …",
            [
              ["Segera meminta data yang kurang ke pihak terkait dan melaporkan perkembangannya kepada atasan", 5],
              ["Meminta data yang kurang ke pihak terkait hari itu juga", 4],
              ["Menyelesaikan laporan dengan data yang ada lalu memberi catatan bahwa sebagian data belum masuk", 2],
              ["Memberi tahu atasan bahwa laporan akan terlambat karena datanya belum lengkap dari pihak terkait", 3],
              ["Menunggu atasan menanyakan laporannya", 1],
            ],
            "Profesionalisme berarti bertanggung jawab atas mutu dan tenggat kerja. Respons terbaik bergerak cepat melengkapi data sambil menjaga komunikasi dengan atasan. Menunggu ditanya paling tidak tepat."
          ),
          tkp(
            "Di grup percakapan alumni, seorang anggota membagikan ajakan untuk menolak Pancasila dan mengganti dasar negara. Sikap Anda …",
            [
              ["Menanggapi dengan sopan bahwa Pancasila adalah kesepakatan bangsa, lalu melapor ke admin", 5],
              ["Melaporkannya ke admin grup agar dihapus", 4],
              ["Keluar dari grup tersebut", 2],
              ["Mengabaikan pesan itu", 3],
              ["Ikut membagikan pesan itu ke grup lain agar bisa didiskusikan bersama apakah ajakannya masuk akal", 1],
            ],
            "Aspek anti-radikalisme menilai sikap menolak paham yang bertentangan dengan Pancasila. Respons terbaik menanggapi dengan bijak dan mencegah penyebarannya. Ikut menyebarkan paling tidak tepat."
          ),
          tkp(
            "Seorang warga marah-marah di loket karena merasa dipersulit. Anda …",
            [
              ["Mendengarkan keluhannya dengan tenang, menjelaskan prosedurnya, lalu membantu menyelesaikan urusannya", 5],
              ["Mendengarkan keluhannya dengan tenang lalu menjelaskan prosedurnya", 4],
              ["Memanggil petugas keamanan agar ia tenang", 2],
              ["Memintanya menulis keluhan di kotak saran", 3],
              ["Membalas dengan nada tinggi agar ia mengerti", 1],
            ],
            "Pelayanan publik yang baik tetap tenang, menjelaskan, dan menyelesaikan masalah warga. Membalas dengan marah paling tidak tepat."
          ),
          tkp(
            "Anda ditawari rekan untuk ikut grup belajar bersama pegawai dari instansi lain yang menangani bidang serupa. Anda …",
            [
              ["Ikut aktif dan berbagi pengalaman dengan peserta dari instansi lain", 5],
              ["Ikut bergabung dan menyimak materinya", 4],
              ["Ikut bila tidak mengganggu jam kerja dan tidak menambah beban pekerjaan saya", 3],
              ["Menolak karena sudah cukup belajar di kantor sendiri", 2],
              ["Menolak karena khawatir informasi kantor bocor kepada pegawai instansi lain", 1],
            ],
            "Jejaring kerja mencakup membangun hubungan dengan pihak di luar unit sendiri untuk tujuan kerja. Respons terbaik ikut aktif dan berbagi. Menolak dengan prasangka paling tidak tepat."
          ),
          tkp(
            "Anda menemukan kesalahan kecil dalam laporan yang sudah Anda kirim ke atasan. Anda …",
            [
              ["Segera memperbaikinya, mengirim versi yang benar, dan memberi tahu atasan apa yang diubah", 5],
              ["Segera mengirim versi yang benar tanpa penjelasan", 4],
              ["Memperbaikinya hanya jika atasan menemukannya", 2],
              ["Mencatat kesalahan itu untuk diperbaiki di laporan berikutnya agar atasan tidak perlu membaca ulang", 3],
              ["Membiarkannya karena kesalahannya kecil", 1],
            ],
            "Profesionalisme mencakup kejujuran dan tanggung jawab atas hasil kerja. Respons terbaik memperbaiki dan terbuka kepada atasan."
          ),
          tkp(
            "Seorang warga lanjut usia kesulitan mengisi formulir daring di kantor Anda. Anda …",
            [
              ["Membantunya mengisi formulir sambil menjelaskan langkahnya", 5],
              ["Mengisikan formulir itu untuknya", 4],
              ["Memberinya panduan tertulis cara mengisi formulir agar ia bisa mencobanya sendiri", 3],
              ["Memintanya datang lagi bersama anggota keluarga yang lebih muda", 2],
              ["Memintanya mengantre di loket lain", 1],
            ],
            "Pelayanan publik yang baik memastikan semua warga terlayani, termasuk yang kesulitan dengan teknologi. Membantu sambil menjelaskan menyelesaikan urusannya hari itu dan membuatnya lebih mandiri."
          ),
        ]),
      ],
    },
  ],
};
