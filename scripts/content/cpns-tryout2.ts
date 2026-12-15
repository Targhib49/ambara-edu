/**
 * CPNS course, Bab 13: Tryout SKD 2. Same blueprint as Tryout 1 (see the
 * header of cpns-bab13.ts): TWK 30, TIU 35, TKP 45, 100 minutes. Grid figures
 * are rule-checked by cpns-grid.ts; numeric keys are computed in code.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { analogy, b3, b4, move, oddSym, oddTurn, series, T3, SERIES } from "./cpns-grid";
import { fig, mc, num, qc, rp, tag, tkp, type CpnsTest } from "./cpns-types";

const half = (angle: number): Shape[] => [{ t: "half", angle }];

export const TRYOUT2: CpnsTest = {
  title: "Tryout SKD 2",
  minutes: 100,
  maxAttempts: 2,
  passMin: { TWK: 65, TIU: 80, TKP: 166 },
  questions: [
    // ------------------------------------------------------------ TWK 30
    ...tag("TWK", [
      // Pancasila 5
      mc(
        "Dalam sidang BPUPKI, tokoh yang pertama kali mengusulkan nama Pancasila untuk dasar negara adalah …",
        "Ir. Soekarno",
        ["Mr. Muhammad Yamin", "Prof. Dr. Soepomo", "Drs. Mohammad Hatta", "Ki Bagus Hadikusumo"],
        "Soekarno menyampaikan usulan dasar negara bernama Pancasila dalam pidatonya pada 1 Juni 1945."
      ),
      mc(
        "Warga sebuah desa bermusyawarah menentukan lokasi pos ronda. Warga yang usulannya tidak terpilih tetap ikut menjalankan keputusan bersama. Sikap ini paling mencerminkan sila …",
        "keempat",
        ["kedua", "ketiga", "kelima", "pertama"],
        "Musyawarah untuk mengambil keputusan bersama dan menaatinya adalah wujud kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan."
      ),
      mc(
        "Pancasila disebut ideologi terbuka karena …",
        "nilai dasarnya tetap, tetapi penjabarannya dapat dikembangkan sesuai perkembangan zaman",
        [
          "nilai dasarnya boleh diganti bila masyarakat menghendaki",
          "Pancasila terbuka untuk dipadukan dengan ideologi apa saja",
          "setiap warga bebas menafsirkan sila-silanya sendiri",
          "Pancasila tidak mengikat penyelenggara negara",
        ],
        "Ideologi terbuka mempertahankan nilai dasar, sedangkan nilai instrumental dan praksisnya dapat berkembang mengikuti zaman."
      ),
      mc(
        "Ketentuan bahwa Pancasila merupakan sumber segala sumber hukum negara tercantum dalam …",
        "UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan",
        [
          "UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara",
          "UU No. 5 Tahun 2014 tentang Aparatur Sipil Negara",
          "UU No. 39 Tahun 1999 tentang Hak Asasi Manusia",
          "UU No. 25 Tahun 2009 tentang Pelayanan Publik",
        ],
        "Pasal 2 UU No. 12 Tahun 2011 menyatakan bahwa Pancasila merupakan sumber segala sumber hukum negara."
      ),
      mc(
        "Seorang pegawai melayani warga yang berbeda keyakinan dengannya sama baiknya dengan warga lain. Sikap ini terutama mencerminkan sila …",
        "kedua",
        ["pertama", "ketiga", "keempat", "kelima"],
        "Memperlakukan setiap orang sama dalam harkat dan martabatnya adalah wujud kemanusiaan yang adil dan beradab."
      ),
      // UUD 1945 & lembaga negara 9
      mc(
        "Menurut UU No. 12 Tahun 2011, jenis peraturan yang kedudukannya tepat di bawah UUD NRI Tahun 1945 adalah …",
        "Ketetapan MPR",
        ["Undang-Undang", "Peraturan Pemerintah", "Peraturan Presiden", "Peraturan Daerah Provinsi"],
        "Hierarkinya: UUD NRI Tahun 1945, Ketetapan MPR, UU/Perppu, Peraturan Pemerintah, Peraturan Presiden, Perda Provinsi, lalu Perda Kabupaten/Kota."
      ),
      mc(
        "Hak dan kewajiban setiap warga negara untuk ikut serta dalam upaya pembelaan negara tercantum dalam UUD NRI Tahun 1945 …",
        "Pasal 27 ayat (3)",
        ["Pasal 28 ayat (1)", "Pasal 29 ayat (2)", "Pasal 31 ayat (1)", "Pasal 33 ayat (3)"],
        "Pasal 27 ayat (3): Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."
      ),
      mc(
        "Anggota Dewan Perwakilan Daerah dipilih melalui pemilihan umum dari setiap …",
        "provinsi",
        ["kabupaten", "kota", "daerah pemilihan DPR", "kecamatan"],
        "Pasal 22C ayat (1): Anggota DPD dipilih dari setiap provinsi melalui pemilihan umum."
      ),
      mc(
        "Menurut Pasal 7C UUD NRI Tahun 1945, Presiden tidak dapat …",
        "membekukan dan/atau membubarkan Dewan Perwakilan Rakyat",
        [
          "mengajukan rancangan undang-undang kepada DPR",
          "menyatakan perang dengan persetujuan DPR",
          "memberi grasi dengan memperhatikan pertimbangan MA",
          "mengangkat duta dengan memperhatikan pertimbangan DPR",
        ],
        "Pasal 7C melarang Presiden membekukan atau membubarkan DPR. Keempat kewenangan lainnya memang dimiliki Presiden."
      ),
      mc(
        "Peraturan pemerintah pengganti undang-undang (Perppu) yang ditetapkan Presiden dalam kegentingan yang memaksa harus …",
        "mendapat persetujuan DPR dalam persidangan yang berikut",
        [
          "disahkan MPR dalam sidang tahunan",
          "diuji terlebih dahulu oleh Mahkamah Konstitusi",
          "disetujui DPD sebelum berlaku",
          "diumumkan melalui referendum",
        ],
        "Pasal 22 ayat (2): Perppu harus mendapat persetujuan DPR dalam persidangan yang berikut. Jika tidak disetujui, Perppu itu harus dicabut."
      ),
      mc(
        "Kewenangan memutus pembubaran partai politik dimiliki oleh …",
        "Mahkamah Konstitusi",
        ["Mahkamah Agung", "Komisi Pemilihan Umum", "Dewan Perwakilan Rakyat", "Badan Pengawas Pemilu"],
        "Pasal 24C ayat (1): MK berwenang antara lain memutus pembubaran partai politik."
      ),
      mc(
        "Pasal 33 ayat (3) UUD NRI Tahun 1945 menyatakan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya …",
        "dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat",
        [
          "dimiliki oleh pemerintah daerah tempat kekayaan itu berada",
          "dikelola sepenuhnya oleh badan usaha swasta",
          "menjadi milik masyarakat adat setempat",
          "dikuasai negara untuk menambah pendapatan pegawai",
        ],
        "Bunyi Pasal 33 ayat (3): Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat."
      ),
      mc(
        "Menurut Pasal 28I ayat (1) UUD NRI Tahun 1945, salah satu hak yang tidak dapat dikurangi dalam keadaan apa pun adalah hak …",
        "untuk tidak dituntut atas dasar hukum yang berlaku surut",
        ["untuk berserikat dan berkumpul", "atas pekerjaan dan penghidupan yang layak", "untuk memperoleh pendidikan tinggi", "untuk mengeluarkan pendapat di muka umum"],
        "Pasal 28I ayat (1) menyebut hak hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak tidak dituntut atas dasar hukum yang berlaku surut."
      ),
      mc(
        "Lembaga negara yang berwenang melantik Presiden dan/atau Wakil Presiden adalah …",
        "Majelis Permusyawaratan Rakyat",
        ["Mahkamah Agung", "Dewan Perwakilan Rakyat", "Mahkamah Konstitusi", "Komisi Pemilihan Umum"],
        "Pasal 3 ayat (2): MPR melantik Presiden dan/atau Wakil Presiden."
      ),
      // NKRI & wawasan nusantara 4
      mc(
        "Semboyan Bhinneka Tunggal Ika diambil dari kitab …",
        "Sutasoma karya Mpu Tantular",
        ["Negarakertagama karya Mpu Prapanca", "Arjunawiwaha karya Mpu Kanwa", "Pararaton", "Bharatayuddha karya Mpu Sedah"],
        "Ungkapan Bhinneka tunggal ika tan hana dharma mangrwa terdapat dalam kitab Sutasoma karya Mpu Tantular pada masa Majapahit."
      ),
      mc(
        "Ketentuan bahwa lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika terdapat dalam UUD NRI Tahun 1945 …",
        "Pasal 36A",
        ["Pasal 35", "Pasal 36", "Pasal 36B", "Pasal 36C"],
        "Pasal 35 tentang bendera, Pasal 36 tentang bahasa negara, Pasal 36A tentang lambang negara, Pasal 36B tentang lagu kebangsaan, dan Pasal 36C tentang pengaturannya dengan undang-undang."
      ),
      mc(
        "Dalam ketahanan nasional, aspek trigatra (aspek alamiah) terdiri atas …",
        "letak geografis, kekayaan alam, dan kependudukan",
        ["ideologi, politik, dan ekonomi", "sosial budaya, pertahanan, dan keamanan", "politik, ekonomi, dan kependudukan", "letak geografis, ideologi, dan politik"],
        "Astagatra terdiri atas trigatra (geografi, kekayaan alam, kependudukan) dan pancagatra (ideologi, politik, ekonomi, sosial budaya, pertahanan dan keamanan)."
      ),
      mc(
        "Lebar Zona Ekonomi Eksklusif Indonesia diukur dari garis pangkal adalah …",
        "200 mil laut",
        ["12 mil laut", "24 mil laut", "100 mil laut", "350 mil laut"],
        "Menurut UNCLOS 1982 dan UU No. 5 Tahun 1983, ZEE selebar 200 mil laut dari garis pangkal. Laut teritorial selebar 12 mil laut."
      ),
      // Sejarah kebangsaan 3
      mc(
        "Ketua Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI) adalah …",
        "dr. K.R.T. Radjiman Wedyodiningrat",
        ["Ir. Soekarno", "Drs. Mohammad Hatta", "Mr. Achmad Soebardjo", "Mr. Muhammad Yamin"],
        "BPUPKI diketuai dr. Radjiman Wedyodiningrat. PPKI diketuai Soekarno dengan wakil Hatta."
      ),
      mc(
        "Hasil sidang PPKI pada 18 Agustus 1945 adalah …",
        "mengesahkan UUD 1945 serta memilih Soekarno dan Hatta sebagai presiden dan wakil presiden",
        [
          "membentuk delapan provinsi dan dua belas kementerian",
          "membentuk Badan Keamanan Rakyat",
          "merumuskan naskah Piagam Jakarta",
          "membacakan teks proklamasi kemerdekaan",
        ],
        "Pada 18 Agustus PPKI mengesahkan UUD dan memilih presiden serta wakil presiden. Pembagian provinsi dan kementerian terjadi pada 19 Agustus; Piagam Jakarta dirumuskan pada 22 Juni 1945."
      ),
      mc(
        "Konferensi Meja Bundar tahun 1949 menghasilkan …",
        "pengakuan kedaulatan dari Belanda kepada Republik Indonesia Serikat",
        [
          "gencatan senjata pertama antara Indonesia dan Belanda",
          "pembentukan Negara Kesatuan Republik Indonesia",
          "penyerahan Irian Barat kepada Indonesia",
          "berdirinya Perserikatan Bangsa-Bangsa",
        ],
        "KMB di Den Haag menghasilkan pengakuan kedaulatan kepada RIS, yang dilaksanakan pada 27 Desember 1949. Irian Barat baru diserahkan melalui PBB pada 1963."
      ),
      // Bahasa negara 3
      mc(
        "Kata yang baku menurut KBBI adalah …",
        "nasihat",
        ["nasehat", "jadual", "kwitansi", "sekedar"],
        "Bentuk bakunya: nasihat, jadwal, kuitansi, dan sekadar."
      ),
      mc(
        "Kalimat yang penulisan huruf kapitalnya benar adalah …",
        "Kami berkunjung ke rumah adat suku Toraja pada hari Sabtu.",
        [
          "Kami berkunjung ke rumah adat Suku Toraja pada hari Sabtu.",
          "Kami berkunjung ke rumah adat suku Toraja pada hari sabtu.",
          "Kami berkunjung ke Rumah Adat suku Toraja pada hari Sabtu.",
          "kami berkunjung ke rumah adat suku Toraja pada hari Sabtu.",
        ],
        "Nama suku dan nama hari diawali huruf kapital, tetapi kata suku sendiri tidak. Kata pertama kalimat diawali huruf kapital, dan rumah adat bukan nama diri."
      ),
      mc(
        "Bahasa Indonesia ditetapkan sebagai bahasa negara dalam UUD NRI Tahun 1945 …",
        "Pasal 36",
        ["Pasal 35", "Pasal 36A", "Pasal 32 ayat (2)", "Pasal 31 ayat (3)"],
        "Pasal 36: Bahasa Negara ialah Bahasa Indonesia. Pasal 32 ayat (2) tentang penghormatan dan pemeliharaan bahasa daerah."
      ),
      // Nasionalisme, integritas, bela negara 6
      mc(
        "Bentuk bela negara yang paling sesuai bagi seorang pelajar adalah …",
        "belajar dengan sungguh-sungguh dan mengharumkan nama bangsa lewat prestasi",
        [
          "mengikuti latihan militer wajib setiap akhir pekan",
          "menolak semua budaya asing yang masuk ke Indonesia",
          "ikut berdemonstrasi setiap ada kebijakan baru",
          "menunggu sampai dewasa untuk ikut bela negara",
        ],
        "Bela negara tidak hanya bersifat militer. Bagi pelajar, wujudnya antara lain belajar sungguh-sungguh dan berprestasi."
      ),
      mc(
        "Seorang ASN mengetahui rekannya memalsukan bukti pertanggungjawaban perjalanan dinas. Tindakan yang paling mencerminkan integritas adalah …",
        "menolak ikut serta dan melaporkannya melalui saluran pengaduan resmi instansi",
        [
          "diam karena itu bukan urusannya",
          "meminta bagian dari uang tersebut agar tidak melapor",
          "menyebarkan kejadian itu di media sosial",
          "menunggu sampai ada pemeriksaan dari BPK",
        ],
        "Integritas berarti menolak terlibat dan melapor lewat jalur resmi, misalnya whistleblowing system, bukan diam, memeras, atau menghakimi lewat media sosial."
      ),
      mc(
        "Sikap yang mencerminkan nasionalisme di era globalisasi adalah …",
        "bangga memakai produk dalam negeri tanpa menutup diri dari kerja sama dengan bangsa lain",
        [
          "menganggap bangsa sendiri paling unggul dari bangsa lain",
          "menolak semua produk dan teknologi dari luar negeri",
          "lebih mengutamakan kepentingan daerah sendiri",
          "meniru gaya hidup bangsa lain agar dianggap modern",
        ],
        "Nasionalisme yang sehat mencintai bangsa sendiri tanpa merendahkan bangsa lain (bukan chauvinisme) dan tetap terbuka bekerja sama."
      ),
      mc(
        "Berikut ini yang bukan termasuk nilai dasar bela negara adalah …",
        "mengutamakan kepentingan golongan",
        ["cinta tanah air", "sadar berbangsa dan bernegara", "setia kepada Pancasila sebagai ideologi negara", "rela berkorban untuk bangsa dan negara"],
        "Nilai dasar bela negara meliputi cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara. Mengutamakan golongan justru bertentangan dengannya."
      ),
      mc(
        "Penerima gratifikasi wajib melaporkannya kepada KPK paling lambat …",
        "30 hari kerja sejak gratifikasi diterima",
        ["7 hari kerja sejak gratifikasi diterima", "14 hari kerja sejak gratifikasi diterima", "60 hari kerja sejak gratifikasi diterima", "3 bulan sejak gratifikasi diterima"],
        "Pasal 12C UU Tindak Pidana Korupsi: laporan gratifikasi disampaikan paling lambat 30 hari kerja sejak tanggal gratifikasi diterima."
      ),
      mc(
        "Di sebuah daerah perbatasan, sebagian pedagang lebih suka menerima mata uang negara tetangga. Sikap yang paling mencerminkan nasionalisme adalah …",
        "mengutamakan penggunaan rupiah dalam transaksi di wilayah Indonesia",
        [
          "menerima mata uang mana pun yang paling menguntungkan",
          "melarang warga negara tetangga berbelanja di pasar setempat",
          "menukar seluruh tabungan ke mata uang negara tetangga",
          "membiarkannya karena perdagangan adalah urusan pribadi",
        ],
        "Rupiah adalah alat pembayaran yang sah dan wajib digunakan dalam transaksi di wilayah NKRI. Memakainya juga menunjukkan kedaulatan di wilayah perbatasan."
      ),
    ]),
    // ------------------------------------------------------------ TIU 35
    ...tag("TIU", [
      // Verbal: analogi 4
      mc("GURU : SEKOLAH = HAKIM : …", "PENGADILAN", ["PALU", "HUKUM", "TERDAKWA", "JAKSA"], "Sekolah adalah tempat guru bekerja; pengadilan adalah tempat hakim bekerja."),
      mc("BENIH : POHON = TELUR : …", "AYAM", ["SARANG", "CANGKANG", "KUNING", "DADAR"], "Benih tumbuh menjadi pohon; telur menetas menjadi ayam. Dadar adalah olahan telur, bukan hasil pertumbuhannya."),
      mc("KOMPOR : PANAS = KULKAS : …", "DINGIN", ["LISTRIK", "MAKANAN", "DAPUR", "PINTU"], "Kompor dipakai untuk menghasilkan panas; kulkas dipakai untuk menghasilkan dingin."),
      mc(
        "Pasangan kata yang hubungannya sama dengan JARUM : MENJAHIT adalah …",
        "GUNTING : MEMOTONG",
        ["BENANG : KAIN", "PISAU : DAPUR", "PENSIL : KERTAS", "SAPU : LANTAI"],
        "Jarum adalah alat untuk menjahit; gunting adalah alat untuk memotong. Pasangan lain bukan alat dan kegiatannya."
      ),
      // Silogisme 3
      mc(
        "Semua pegawai yang lulus pelatihan mendapat sertifikat. Sebagian pegawai bagian keuangan lulus pelatihan. Kesimpulan yang tepat adalah …",
        "Sebagian pegawai bagian keuangan mendapat sertifikat",
        [
          "Semua pegawai bagian keuangan mendapat sertifikat",
          "Semua yang mendapat sertifikat adalah pegawai bagian keuangan",
          "Tidak ada pegawai bagian keuangan yang mendapat sertifikat",
          "Sebagian pegawai bagian keuangan tidak lulus pelatihan",
        ],
        "Pegawai keuangan yang lulus pelatihan pasti mendapat sertifikat, jadi sebagian pegawai keuangan mendapat sertifikat. Bahwa sebagian tidak lulus belum tentu benar: bisa saja semuanya lulus."
      ),
      mc(
        "Jika kantor menerapkan layanan daring, antrean berkurang. Ternyata antrean tidak berkurang. Kesimpulannya …",
        "Kantor tidak menerapkan layanan daring",
        ["Kantor menerapkan layanan daring", "Antrean bertambah panjang", "Layanan daring tidak efektif", "Kantor menerapkan layanan manual"],
        "Bentuknya: jika p maka q; bukan q; maka bukan p (modus tollens)."
      ),
      mc(
        "Tidak ada atlet yang merokok. Sebagian mahasiswa adalah atlet. Kesimpulan yang tepat adalah …",
        "Sebagian mahasiswa tidak merokok",
        ["Semua mahasiswa tidak merokok", "Sebagian mahasiswa merokok", "Semua atlet adalah mahasiswa", "Tidak ada mahasiswa yang merokok"],
        "Mahasiswa yang atlet pasti tidak merokok, jadi sebagian mahasiswa tidak merokok. Tentang mahasiswa yang bukan atlet tidak ada keterangan."
      ),
      // Analitis 3
      mc(
        "Rina, Sari, Tono, dan Udin menempati lantai 1 sampai 4 sebuah gedung, masing-masing satu lantai. Udin di lantai 1. Rina tepat di atas Udin. Tono tidak di lantai 3. Siapa yang menempati lantai 3?",
        "Sari",
        ["Tono", "Rina", "Udin", "Tidak dapat ditentukan"],
        "Udin di lantai 1 dan Rina di lantai 2. Lantai 3 dan 4 untuk Sari dan Tono; karena Tono tidak di lantai 3, Tono di lantai 4 dan Sari di lantai 3."
      ),
      mc(
        "Gedung A lebih tinggi daripada gedung B. Gedung C lebih rendah daripada gedung D. Gedung B lebih tinggi daripada gedung D. Gedung yang paling rendah adalah …",
        "C",
        ["D", "B", "A", "Tidak dapat ditentukan"],
        "Urutan dari yang tertinggi: A > B > D > C. Yang paling rendah adalah C."
      ),
      mc(
        "Lima pelatihan P, Q, R, S, dan T diadakan Senin sampai Jumat, satu pelatihan per hari. P pada hari Rabu dan T pada hari Jumat. Q diadakan tepat sehari sebelum R. Pelatihan yang diadakan pada hari Kamis adalah …",
        "S",
        ["Q", "R", "T", "P"],
        "Hari yang tersisa: Senin, Selasa, Kamis. Pasangan hari berurutan di antaranya hanya Senin–Selasa, jadi Q Senin dan R Selasa. Kamis untuk S."
      ),
      // Numerik: berhitung 4
      num("Hasil 2,4 × 125 adalah …", 2.4 * 125, [250, 320, 280, 3000], "2,4 × 125 = 2,4 × 1.000 ÷ 8 = 2.400 ÷ 8 = 300."),
      mc("Hasil 3/8 + 5/12 adalah …", "19/24", ["8/20", "2/5", "17/24", "5/8"], "Samakan penyebut menjadi 24: 9/24 + 10/24 = 19/24. Menjumlahkan pembilang dan penyebut langsung (8/20) keliru."),
      num("Hasil 15% dari 240 ditambah 25% dari 160 adalah …", 0.15 * 240 + 0.25 * 160, [72, 80, 66, 86], "15% × 240 = 36 dan 25% × 160 = 40, jumlahnya 76."),
      num("Hasil √1.225 + 3³ adalah …", Math.sqrt(1225) + 27, [54, 64, 58, 70], "√1.225 = 35 dan 3³ = 27, jumlahnya 62."),
      // Deret 4
      num("Suku berikutnya dari deret 2, 6, 12, 20, 30, … adalah …", 6 * 7, [40, 44, 36, 48], "Selisihnya 4, 6, 8, 10, lalu 12: 30 + 12 = 42. Bisa juga dilihat sebagai 1×2, 2×3, 3×4, 4×5, 5×6, lalu 6×7."),
      num("Suku berikutnya dari deret 5, 7, 11, 19, 35, … adalah …", 35 + 32, [51, 65, 69, 70], "Selisihnya berlipat dua: 2, 4, 8, 16, lalu 32. 35 + 32 = 67."),
      num("Suku berikutnya dari deret 81, 27, 9, 3, … adalah …", 3 / 3, [0, 2, 1.5, 6], "Setiap suku dibagi 3: 3 ÷ 3 = 1."),
      num("Suku berikutnya dari deret 1, 20, 3, 18, 5, 16, … adalah …", 7, [14, 9, 6, 15], "Dua deret berselang-seling: 1, 3, 5, … naik 2 dan 20, 18, 16, … turun 2. Suku ketujuh milik deret pertama: 7."),
      // Perbandingan kuantitatif 3
      qc("x = 3/4 dari 84 dan y = 4/5 dari 80. Hubungan x dan y adalah …", [(3 / 4) * 84], [(4 / 5) * 80], "x = 63 dan y = 64, jadi x < y."),
      qc("x = 2⁵ dan y = 5². Hubungan x dan y adalah …", [2 ** 5], [5 ** 2], "x = 32 dan y = 25, jadi x > y."),
      qc("x² = 49 dan y = 7. Hubungan x dan y adalah …", [7, -7], [7], "x bisa 7 (sama dengan y) atau −7 (lebih kecil dari y), jadi hubungannya tidak dapat ditentukan."),
      // Soal cerita 4
      num(
        "Sebuah baju berharga Rp240.000 diberi diskon 25%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Harga akhirnya adalah …",
        240000 * 0.75 * 0.9,
        [156000, 168000, 180000, 150000],
        "240.000 × 0,75 = 180.000, lalu 180.000 × 0,9 = 162.000. Diskon bertingkat tidak sama dengan diskon 35% (yang menghasilkan 156.000).",
        { format: rp }
      ),
      num(
        "Rata-rata nilai 8 siswa adalah 75. Setelah seorang siswa baru bergabung, rata-ratanya menjadi 76. Nilai siswa baru itu adalah …",
        9 * 76 - 8 * 75,
        [76, 80, 85, 82],
        "Jumlah nilai awal 8 × 75 = 600. Jumlah sesudahnya 9 × 76 = 684. Nilai siswa baru 684 − 600 = 84."
      ),
      num(
        "Umur ayah sekarang tiga kali umur anaknya. Dua belas tahun lagi, umur ayah menjadi dua kali umur anaknya. Umur ayah sekarang adalah … tahun",
        3 * 12,
        [24, 48, 30, 42],
        "Misalkan umur anak a. Maka 3a + 12 = 2(a + 12), sehingga a = 12 dan umur ayah 36 tahun."
      ),
      num(
        "Delapan pekerja dapat menyelesaikan sebuah pekerjaan dalam 15 hari. Jika dikerjakan oleh 12 pekerja dengan kemampuan sama, pekerjaan itu selesai dalam … hari",
        (8 * 15) / 12,
        [12, 9, 18, 22.5],
        "Pekerjaan itu setara 8 × 15 = 120 hari-orang. Dengan 12 pekerja: 120 ÷ 12 = 10 hari."
      ),
      // Figural 10: series 6, analogy 2, odd 2
      series([3], move(b3, 1), 5, "Kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid."),
      series([0, 4], move(b3, 2), 4, "Kotak tengah tetap hitam, sedangkan kotak tepi melompat dua langkah searah jarum jam."),
      series([0, 1, 2, 3], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah."),
      series([0], move(b4, 2), 5, "Kotak hitam melompat dua langkah searah jarum jam mengelilingi tepi grid.", 4),
      series([1, 6], move(b3, 1), 4, "Kedua kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid."),
      fig(
        SERIES,
        stripFile([half(0), half(90), half(180), half(270)]),
        cellFile(half(0)),
        [cellFile(half(90)), cellFile(half(180)), cellFile(half(270)), cellFile(half(45))],
        "Bagian hitam lingkaran berputar 90° searah jarum jam setiap langkah: atas, kanan, bawah, kiri, lalu kembali ke atas."
      ),
      analogy([0, 1, 3, 6], [1, 2, 5], 5),
      analogy([0, 1, 5, 6, 10], [2, 3, 7, 11, 14], 3, 4),
      oddTurn([0, 1, 2, 3], 2),
      oddSym([[0, 1, 2, 7], [0, 3, 6, 5], [1, 6, 7, 8], [2, 5, 8, 3]], [0, 1, 2, 5]),
    ]),
    // ------------------------------------------------------------ TKP 45
    ...tag("TKP", [
      // Pelayanan publik 8
      tkp(
        "Seorang warga menyerahkan berkas yang tulisannya sulit dibaca karena ditulis tangan dengan terburu-buru. Anda …",
        [
          ["Membacakan bagian yang meragukan bersamanya dan memperbaikinya saat itu juga", 5],
          ["Memintanya mengisi ulang formulir di meja tulis agar data yang masuk benar-benar terbaca", 4],
          ["Menebak isinya agar warga tidak perlu menunggu", 2],
          ["Menerima berkasnya dan mengonfirmasi lewat telepon bila nanti ada yang tidak terbaca", 3],
          ["Menolak berkasnya karena tidak terbaca", 1],
        ],
        "Respons terbaik memastikan data benar tanpa membuat warga bolak-balik. Menebak isi data berisiko salah, dan menolak tidak menyelesaikan urusan."
      ),
      tkp(
        "Seorang warga tunanetra datang mengurus layanan bersama anjing pemandunya, dan petugas keamanan melarang anjing itu masuk. Anda …",
        [
          ["Meluruskan petugas bahwa itu anjing pemandu, lalu melayani warga itu", 5],
          ["Keluar menemui warga itu dan melayaninya di teras kantor agar aturan kantor tetap dipatuhi", 3],
          ["Meminta warga itu menitipkan anjingnya kepada petugas keamanan", 2],
          ["Melaporkan kejadian itu kepada atasan agar aturan masuk kantor ditinjau", 4],
          ["Mendukung petugas karena hewan dilarang masuk", 1],
        ],
        "Anjing pemandu adalah alat bantu disabilitas, bukan hewan peliharaan biasa. Respons terbaik meluruskan kekeliruan itu dan langsung melayani warga."
      ),
      tkp(
        "Warga sering menelepon kantor Anda di luar jam layanan untuk menanyakan hal yang sama. Anda …",
        [
          ["Mengusulkan pesan suara otomatis berisi informasi yang paling sering ditanyakan", 5],
          ["Menjawab telepon di luar jam layanan selama saya masih di kantor agar warga terbantu", 4],
          ["Mencatat pertanyaan yang sering muncul dan menyampaikannya dalam rapat bulanan kantor", 3],
          ["Mencabut kabel telepon setelah jam layanan", 1],
          ["Membiarkan telepon berdering", 2],
        ],
        "Respons terbaik menjawab kebutuhan warga secara berkelanjutan, tidak bergantung pada siapa yang kebetulan masih di kantor."
      ),
      tkp(
        "Seorang warga menangis karena berkasnya hilang di kantor Anda, padahal ia sudah menyerahkannya minggu lalu. Anda …",
        [
          ["Meminta maaf, menelusuri berkas itu sekarang, dan bila tidak ketemu membantunya menyusun ulang", 5],
          ["Meminta maaf dan berjanji mencarinya", 3],
          ["Memintanya membuktikan bahwa ia memang sudah menyerahkan berkas itu minggu lalu", 2],
          ["Menyerahkan masalah itu kepada petugas yang menerima berkasnya minggu lalu agar ia yang menelusuri", 4],
          ["Mengatakan bahwa berkas yang hilang bukan tanggung jawab saya", 1],
        ],
        "Kesalahan kantor adalah tanggung jawab kantor. Respons terbaik bertindak saat itu juga dan menyiapkan jalan keluar bila berkas tidak ditemukan."
      ),
      tkp(
        "Anda bertugas di loket ketika seorang warga meminta dilayani dalam bahasa daerah yang Anda pahami, sementara warga lain berbahasa Indonesia. Anda …",
        [
          ["Melayaninya dengan bahasa yang paling ia pahami tanpa membedakan mutu layanan", 5],
          ["Tetap memakai bahasa Indonesia karena itu bahasa resmi pelayanan", 3],
          ["Memakai bahasa daerah hanya untuk menjelaskan bagian yang sulit, lalu kembali ke bahasa Indonesia", 4],
          ["Memintanya membawa kerabat yang lebih lancar berbahasa Indonesia agar pelayanan tidak terhambat", 2],
          ["Menolak melayani dalam bahasa daerah", 1],
        ],
        "Tujuan pelayanan adalah warga memahami urusannya. Memakai bahasa yang ia pahami tidak melanggar apa pun selama mutu layanan sama bagi semua."
      ),
      tkp(
        "Sebuah layanan di kantor Anda mensyaratkan fotokopi dokumen yang sebenarnya sudah tersedia di sistem. Anda …",
        [
          ["Mengusulkan syarat itu dihapus karena datanya sudah ada di sistem", 5],
          ["Tetap meminta fotokopi karena masih tercantum dalam persyaratan resmi", 3],
          ["Menyediakan mesin fotokopi di kantor agar warga tidak perlu keluar", 4],
          ["Diam-diam tidak meminta fotokopi kepada warga yang saya kenal", 1],
          ["Membiarkannya karena persyaratan itu bukan buatan saya dan sudah berlaku bertahun-tahun", 2],
        ],
        "Menyederhanakan persyaratan lewat jalur resmi memperbaiki layanan untuk semua warga. Membebaskan kenalan saja adalah perlakuan tidak adil."
      ),
      tkp(
        "Seorang warga marah karena tidak mendapat bantuan sosial, padahal datanya memang tidak memenuhi kriteria. Anda …",
        [
          ["Menjelaskan kriteria dan cara mengajukan sanggahan bila datanya keliru", 5],
          ["Menjelaskan kriteria penerima bantuan dengan sabar", 4],
          ["Memintanya bertanya kepada kepala desa karena data penerima diusulkan dari desa", 2],
          ["Mengatakan bahwa keputusan itu ditetapkan pusat sehingga kantor tidak dapat mengubahnya", 3],
          ["Memasukkannya sebagai penerima agar ia tidak marah", 1],
        ],
        "Respons terbaik menjelaskan dan memberi jalan yang sah bila ada kekeliruan data. Memasukkan warga yang tidak memenuhi kriteria melanggar aturan."
      ),
      tkp(
        "Seorang warga berterima kasih atas pelayanan Anda dan memberi nilai sangat baik di survei kepuasan. Anda …",
        [
          ["Berterima kasih dan tetap meminta sarannya agar layanan bisa lebih baik", 5],
          ["Berterima kasih kepadanya", 4],
          ["Menunjukkan hasil survei itu kepada atasan agar penilaian kinerja saya naik", 2],
          ["Memintanya menuliskan ulasan baik juga di media sosial kantor agar dibaca banyak orang", 3],
          ["Memintanya mengisi survei lagi dengan nama lain", 1],
        ],
        "Pujian tetap dipakai untuk mencari perbaikan. Memanipulasi survei paling tidak tepat."
      ),
      // Jejaring kerja 7
      tkp(
        "Kantor Anda dan puskesmas setempat sama-sama mendata warga lanjut usia, tetapi datanya sering berbeda. Anda …",
        [
          ["Mengajak petugas puskesmas mencocokkan data dan menyepakati cara pendataan bersama", 5],
          ["Meminta data puskesmas untuk dipakai sebagai pembanding data kantor saya setiap bulan", 4],
          ["Memakai data kantor saya karena lebih saya percayai", 2],
          ["Melaporkan perbedaan data itu kepada atasan agar diputuskan data mana yang dipakai", 3],
          ["Membiarkannya karena setiap instansi punya data sendiri", 1],
        ],
        "Kolaborasi antarinstansi menyelesaikan perbedaan dari akarnya: cara pendataan yang disepakati bersama."
      ),
      tkp(
        "Anda menjadi anggota baru sebuah forum koordinasi antarkecamatan. Anggota lama tampak sudah akrab satu sama lain. Anda …",
        [
          ["Menyapa para anggota, memperkenalkan tugas saya, dan menawarkan bantuan dalam kegiatan forum", 5],
          ["Mendengarkan dulu selama beberapa pertemuan agar memahami cara kerja forum sebelum berbicara", 3],
          ["Mendekati anggota yang berasal dari kecamatan tetangga", 4],
          ["Hadir hanya bila diundang secara khusus", 2],
          ["Menunggu anggota lama yang menyapa", 1],
        ],
        "Jejaring dibangun dengan inisiatif memperkenalkan diri dan memberi kontribusi."
      ),
      tkp(
        "Rekan dari instansi lain meminta Anda menjadi narasumber dadakan karena pembicaranya berhalangan. Topiknya Anda kuasai. Anda …",
        [
          ["Menerimanya dan menyiapkan materi singkat secepat mungkin", 5],
          ["Menerimanya setelah meminta izin atasan, walaupun waktu persiapan menjadi sangat sedikit", 4],
          ["Menolak karena tidak ada waktu menyiapkan materi dan khawatir hasilnya kurang baik", 2],
          ["Menyarankan rekan lain di kantor saya yang lebih sering menjadi narasumber", 3],
          ["Meminta honor tambahan karena permintaannya mendadak", 1],
        ],
        "Membantu mitra saat dibutuhkan memperkuat jejaring. Dalam situasi ini kesediaan dan kesiapan bernilai tertinggi."
      ),
      tkp(
        "Seorang rekan dari bagian lain sering mengirim data yang formatnya berbeda-beda sehingga Anda harus merapikannya ulang. Anda …",
        [
          ["Membuat templat bersama dan menyepakatinya dengan rekan itu", 5],
          ["Merapikan data itu setiap kali datang tanpa mengeluh karena sudah menjadi bagian pekerjaan", 3],
          ["Mengirim contoh format yang saya butuhkan kepadanya", 4],
          ["Mengembalikan data yang formatnya tidak sesuai tanpa penjelasan", 1],
          ["Mengeluhkan rekan itu kepada atasannya agar ia ditegur", 2],
        ],
        "Kesepakatan cara kerja bersama menyelesaikan masalah untuk seterusnya dan menjaga hubungan baik."
      ),
      tkp(
        "Sebuah universitas menawarkan mahasiswa magang untuk membantu kantor Anda. Atasan meminta Anda mengatur kerja samanya. Anda …",
        [
          ["Menyusun bersama kampus rencana tugas yang bermanfaat bagi kedua pihak", 5],
          ["Menerima mahasiswa magang terlebih dahulu dan membagikan tugas setelah melihat kemampuan mereka", 3],
          ["Meminta kampus mengirim mahasiswa sebanyak mungkin agar pekerjaan kantor cepat selesai", 2],
          ["Menyusun rencana tugas magang untuk kantor", 4],
          ["Menolak karena mahasiswa magang merepotkan", 1],
        ],
        "Kerja sama yang baik menguntungkan kedua pihak dan direncanakan bersama sejak awal."
      ),
      tkp(
        "Anda mendengar bahwa unit lain kesulitan memakai aplikasi yang sudah lama dipakai unit Anda. Anda …",
        [
          ["Menawarkan sesi berbagi pengalaman kepada unit itu", 5],
          ["Mengirimkan panduan pemakaian aplikasi itu kepada unit tersebut melalui surel dinas", 4],
          ["Menunggu mereka meminta bantuan secara resmi kepada atasan saya terlebih dahulu", 3],
          ["Menertawakan kesulitan mereka di depan rekan-rekan", 1],
          ["Membiarkannya karena mereka akan belajar sendiri", 2],
        ],
        "Berbagi pengalaman secara langsung adalah cara paling efektif membantu unit lain dan memperkuat hubungan kerja."
      ),
      tkp(
        "Dalam kerja sama antarinstansi, mitra Anda terlambat menyelesaikan bagiannya sehingga jadwal terancam mundur. Anda …",
        [
          ["Menanyakan kendalanya dan mencari cara membantu agar jadwal tetap terkejar", 5],
          ["Mengingatkan mitra itu tentang tenggat yang sudah disepakati", 4],
          ["Mengerjakan bagian mitra itu sendiri tanpa memberi tahu mereka agar jadwal tidak mundur", 2],
          ["Melaporkan keterlambatan itu kepada pimpinan kedua instansi supaya ada teguran resmi", 3],
          ["Menyalahkan mitra itu di rapat bersama", 1],
        ],
        "Mitra yang terlambat dihadapi dengan mencari tahu kendala dan solusi bersama, bukan menyalahkan atau mengambil alih diam-diam."
      ),
      // Sosial budaya 8
      tkp(
        "Anda ditempatkan di daerah yang warganya terbiasa makan bersama dengan tangan dari satu wadah besar. Anda diundang ikut. Anda …",
        [
          ["Ikut makan bersama dan bertanya tata caranya bila belum tahu", 5],
          ["Ikut hadir tetapi meminta piring sendiri agar lebih nyaman", 3],
          ["Makan bersama mereka", 4],
          ["Datang setelah acara makan selesai agar tidak canggung tetapi tetap terlihat hadir", 2],
          ["Menolak undangan itu karena tidak terbiasa", 1],
        ],
        "Menghormati kebiasaan setempat dan mau mempelajarinya adalah inti adaptasi sosial budaya."
      ),
      tkp(
        "Seorang rekan sering mengucapkan stereotip tentang daerah asal Anda, walaupun dengan nada bercanda. Anda …",
        [
          ["Menyampaikan dengan santai bahwa candaan itu membuat saya kurang nyaman", 5],
          ["Membalas dengan candaan tentang daerah asalnya agar ia merasakan hal yang sama", 1],
          ["Diam saja agar hubungan kerja tetap baik dan tidak ada yang tersinggung", 3],
          ["Menghindarinya selama beberapa hari", 2],
          ["Menceritakan hal-hal baik tentang daerah saya agar pandangannya berubah", 4],
        ],
        "Menyampaikan keberatan secara santun dan langsung menghentikan stereotip tanpa merusak hubungan."
      ),
      tkp(
        "Di desa tempat Anda bertugas, warga kurang mampu sering tidak hadir di musyawarah karena harus bekerja. Anda …",
        [
          ["Mengusulkan musyawarah diadakan pada waktu yang memungkinkan mereka hadir", 5],
          ["Mendatangi mereka setelah musyawarah untuk menyampaikan hasil keputusan bersama", 3],
          ["Menitipkan pertanyaan kepada tetangga mereka sebelum musyawarah dan membacakan jawabannya di forum", 4],
          ["Menganggap mereka setuju dengan semua keputusan", 1],
          ["Melanjutkan musyawarah seperti biasa", 2],
        ],
        "Kesetaraan berarti memastikan semua kelompok punya kesempatan nyata untuk ikut menentukan keputusan."
      ),
      tkp(
        "Seorang warga lanjut usia di lingkungan Anda tinggal sendirian dan jarang keluar rumah. Anda …",
        [
          ["Sesekali menjenguknya dan mengajak tetangga ikut memperhatikannya", 5],
          ["Menjenguknya bila sedang tidak sibuk", 3],
          ["Memberi tahu ketua RT agar warga lanjut usia itu didata sebagai penerima perhatian khusus", 4],
          ["Menunggu keluarganya yang mengurus", 2],
          ["Tidak mempedulikannya karena bukan keluarga saya", 1],
        ],
        "Kepedulian sosial yang nyata melibatkan diri sendiri sekaligus menggerakkan lingkungan."
      ),
      tkp(
        "Tim Anda akan membuat poster kampanye kesehatan. Seorang anggota mengusulkan gambar yang menampilkan hanya satu kelompok etnis. Anda …",
        [
          ["Mengusulkan gambar yang menampilkan keragaman warga", 5],
          ["Menyetujui usulan itu karena gambarnya paling menarik dan sudah siap dipakai", 2],
          ["Bertanya kepada atasan apakah gambar itu boleh dipakai untuk kampanye", 3],
          ["Menambahkan tulisan bahwa kampanye ini untuk seluruh warga, tanpa mengganti gambar yang ada", 4],
          ["Membiarkan anggota itu memutuskan sendiri", 1],
        ],
        "Materi publik sebaiknya mencerminkan keragaman warga yang dilayani."
      ),
      tkp(
        "Warga desa tempat Anda bertugas mengadakan ritual adat tolak bala yang tidak sesuai dengan keyakinan Anda. Anda diundang sebagai tamu. Anda …",
        [
          ["Hadir sebagai tamu yang hormat tanpa ikut ritualnya", 5],
          ["Mengucapkan terima kasih dan tidak hadir agar tidak terlihat menolak ritualnya", 3],
          ["Hadir dan ikut semua rangkaian ritual agar warga merasa dihormati dan senang", 2],
          ["Hadir sebentar lalu pulang", 4],
          ["Mengkritik ritual itu di depan warga", 1],
        ],
        "Menghormati adat dapat dilakukan dengan hadir sebagai tamu tanpa melanggar keyakinan sendiri."
      ),
      tkp(
        "Seorang rekan kerja yang berasal dari daerah lain mengaku kesepian karena jauh dari keluarga. Anda …",
        [
          ["Mengajaknya ikut kegiatan bersama rekan-rekan", 5],
          ["Menyarankannya lebih sering menelepon keluarganya agar rasa rindunya berkurang", 3],
          ["Mendengarkan ceritanya dan menghiburnya sebentar saat jam istirahat siang", 4],
          ["Menyarankannya mengajukan pindah ke daerah asalnya", 2],
          ["Menganggapnya berlebihan", 1],
        ],
        "Melibatkannya dalam kegiatan bersama membantu ia merasa menjadi bagian dari lingkungan barunya."
      ),
      tkp(
        "Dua kelompok pemuda di wilayah Anda berselisih soal penggunaan lapangan desa. Anda diminta membantu. Anda …",
        [
          ["Mempertemukan perwakilan kedua kelompok untuk menyepakati jadwal pemakaian lapangan", 5],
          ["Meminta kepala desa memutuskan siapa yang berhak memakai lapangan", 3],
          ["Mengusulkan pembangunan lapangan baru agar masing-masing kelompok memiliki lapangan sendiri", 4],
          ["Memberikan lapangan kepada kelompok yang lebih besar", 2],
          ["Menutup lapangan sampai perselisihan reda", 1],
        ],
        "Perselisihan antarkelompok diselesaikan dengan dialog dan kesepakatan yang adil bagi kedua pihak."
      ),
      // Teknologi informasi dan komunikasi 7
      tkp(
        "Anda diminta memakai aplikasi rapat daring baru, padahal Anda lebih terbiasa dengan aplikasi lama. Anda …",
        [
          ["Mempelajari aplikasi baru sebelum rapat", 5],
          ["Memakai aplikasi baru dan bertanya kepada rekan setiap kali ada fitur yang belum saya pahami", 4],
          ["Mengusulkan agar rapat tetap memakai aplikasi lama karena semua peserta sudah terbiasa", 2],
          ["Ikut rapat lewat ponsel rekan", 3],
          ["Tidak ikut rapat", 1],
        ],
        "Kesiapan mempelajari teknologi baru sebelum dibutuhkan bernilai tertinggi."
      ),
      tkp(
        "Seorang warga mengirim foto KTP lewat aplikasi pesan ke nomor pribadi Anda untuk keperluan layanan. Anda …",
        [
          ["Mengarahkannya mengirim lewat kanal resmi dan menghapus foto itu dari ponsel saya", 5],
          ["Memproses layanannya memakai foto itu karena warga sudah mengirimkannya dan urusannya mendesak", 2],
          ["Meneruskan foto itu ke petugas yang menangani", 3],
          ["Menyimpan foto itu di ponsel untuk berjaga-jaga", 1],
          ["Memintanya datang ke kantor membawa KTP asli", 4],
        ],
        "Data pribadi warga diproses lewat kanal resmi yang aman. Menyimpan atau meneruskannya lewat aplikasi pribadi berisiko bocor."
      ),
      tkp(
        "Kantor Anda menerima banyak komentar warganet yang menanyakan hal yang sama di media sosial resmi. Anda, sebagai pengelola akun, …",
        [
          ["Membuat unggahan penjelasan yang disematkan, lalu menjawab komentar dengan menautkannya", 5],
          ["Menjawab setiap komentar satu per satu", 4],
          ["Menonaktifkan kolom komentar sementara", 2],
          ["Menunggu atasan memberi arahan tentang jawaban yang harus diberikan kepada warganet", 3],
          ["Menghapus komentar yang berulang", 1],
        ],
        "Respons terbaik menjawab semua warga dengan efisien dan konsisten."
      ),
      tkp(
        "Anda menyadari bahwa ponsel kantor yang berisi data pegawai hilang. Anda …",
        [
          ["Segera melapor ke atasan dan bagian TI agar data di ponsel diamankan", 5],
          ["Mencari ponsel itu ke semua tempat yang tadi saya datangi sebelum memberi tahu siapa pun", 3],
          ["Membeli ponsel pengganti dengan uang sendiri agar pekerjaan tidak terganggu", 2],
          ["Melapor ke atasan", 4],
          ["Tidak memberi tahu siapa pun", 1],
        ],
        "Kehilangan perangkat berisi data harus segera dilaporkan agar data bisa diamankan. Menunda laporan untuk mencari sendiri memperbesar risiko."
      ),
      tkp(
        "Unit Anda masih menyimpan arsip surat secara fisik sehingga sulit dicari. Anda …",
        [
          ["Mengusulkan pemindaian arsip penting dan penamaan berkas yang seragam", 5],
          ["Menyusun ulang lemari arsip berdasarkan tahun dan jenis surat agar lebih mudah dicari", 4],
          ["Memindai arsip sendiri dan menyimpannya di akun penyimpanan pribadi saya", 1],
          ["Mencari arsip seperti biasa", 2],
          ["Membuat daftar isi lemari arsip di buku catatan", 3],
        ],
        "Digitalisasi lewat sistem kantor memudahkan semua orang. Menyimpan arsip di akun pribadi melanggar keamanan data."
      ),
      tkp(
        "Seorang rekan membagikan tautan aplikasi pinjaman daring yang menjanjikan pencairan cepat bagi ASN. Anda …",
        [
          ["Memeriksa apakah aplikasi itu terdaftar di OJK dan mengingatkan rekan-rekan bila tidak", 5],
          ["Tidak mengunduhnya", 3],
          ["Mengunduhnya untuk mencoba karena siapa tahu suatu saat butuh dana mendadak", 1],
          ["Menanyakan pengalaman rekan yang pernah memakainya sebelum memutuskan", 2],
          ["Mengingatkan rekan-rekan agar berhati-hati dengan pinjaman daring", 4],
        ],
        "Literasi digital termasuk memeriksa legalitas layanan keuangan daring dan melindungi orang lain dari penipuan."
      ),
      tkp(
        "Atasan meminta Anda menyiapkan data untuk rapat dalam waktu satu jam. Datanya tersebar di beberapa berkas lembar kerja. Anda …",
        [
          ["Menggabungkan data dengan rumus atau fitur pengolah data agar cepat dan akurat", 5],
          ["Menyalin data satu per satu secara manual dengan teliti", 3],
          ["Meminta rekan yang mahir mengerjakannya", 2],
          ["Menyiapkan sebagian data saja dan menjelaskan kepada atasan bahwa waktunya tidak cukup untuk semuanya", 4],
          ["Mengarang angka yang mendekati", 1],
        ],
        "Memanfaatkan fitur teknologi membuat pekerjaan cepat dan akurat."
      ),
      // Profesionalisme 8
      tkp(
        "Anda ditugaskan membuat laporan, tetapi petunjuk dari atasan kurang jelas. Anda …",
        [
          ["Menanyakan bagian yang belum jelas kepada atasan sebelum mulai mengerjakan", 5],
          ["Mengerjakan sesuai pemahaman saya lalu menunjukkannya kepada atasan untuk diperbaiki bila keliru", 4],
          ["Mengikuti format laporan tahun lalu", 3],
          ["Bertanya kepada rekan apa kira-kira maksud atasan, lalu mengerjakannya sesuai tebakan itu", 2],
          ["Menunda sampai atasan menanyakannya", 1],
        ],
        "Profesional memastikan pemahaman sejak awal sehingga hasil kerja tepat sasaran."
      ),
      tkp(
        "Rekan Anda mengajak memakai kendaraan dinas untuk mengantar keluarga ke bandara pada akhir pekan. Anda …",
        [
          ["Menolak dan mengingatkannya bahwa kendaraan dinas hanya untuk keperluan kedinasan", 5],
          ["Menolak ikut", 4],
          ["Ikut asalkan bensinnya dibayar sendiri", 2],
          ["Menyarankannya meminta izin atasan terlebih dahulu sebelum memakai kendaraan itu", 3],
          ["Ikut karena kendaraannya sedang tidak dipakai", 1],
        ],
        "Fasilitas negara hanya untuk kedinasan. Membayar bensin sendiri tidak mengubah pelanggarannya."
      ),
      tkp(
        "Anda sedang mengerjakan tugas penting ketika rekan mengajak mengobrol lama tentang hal di luar pekerjaan. Anda …",
        [
          ["Meminta waktu dengan sopan dan mengajaknya mengobrol saat istirahat", 5],
          ["Meladeni obrolannya sebentar sambil tetap mengerjakan tugas agar ia tidak tersinggung", 3],
          ["Memakai penyuara telinga agar ia mengerti bahwa saya sedang tidak ingin diganggu", 2],
          ["Mengobrol sampai ia selesai", 1],
          ["Pindah ke ruangan lain", 4],
        ],
        "Mengelola waktu kerja dengan komunikasi yang sopan menjaga produktivitas sekaligus hubungan baik."
      ),
      tkp(
        "Anda ditunjuk menjadi bendahara kegiatan. Seorang rekan meminta meminjam uang kegiatan sebentar untuk keperluan pribadinya. Anda …",
        [
          ["Menolak karena uang kegiatan tidak boleh dipakai untuk keperluan pribadi", 5],
          ["Meminjamkan uang pribadi saya sendiri agar ia tetap terbantu tanpa memakai uang kegiatan", 4],
          ["Meminjamkannya asalkan ia mengembalikannya sebelum laporan keuangan disusun", 1],
          ["Menyarankannya meminjam ke koperasi kantor", 3],
          ["Menyuruhnya bertanya kepada ketua panitia", 2],
        ],
        "Uang kegiatan adalah uang negara yang wajib dipertanggungjawabkan; tidak boleh dipinjamkan untuk keperluan pribadi dalam bentuk apa pun."
      ),
      tkp(
        "Hasil kerja Anda dikritik tajam oleh atasan dalam rapat. Sebagian kritik itu tepat. Anda …",
        [
          ["Memperbaiki bagian yang tepat dan menjelaskan sisanya dengan data", 5],
          ["Menerima semua kritik tanpa menjelaskan apa pun agar rapat segera selesai", 3],
          ["Memperbaiki bagian yang dikritik", 4],
          ["Membela diri di rapat itu juga dan menunjukkan bahwa sebagian kritik keliru", 2],
          ["Merasa tersinggung dan bekerja setengah hati", 1],
        ],
        "Profesional memisahkan kritik yang tepat dan yang perlu diluruskan, lalu menanggapinya dengan perbaikan dan data."
      ),
      tkp(
        "Seorang calon anggota DPRD meminta Anda, sebagai ASN, menjadi pembicara di acara sosialisasi programnya. Anda …",
        [
          ["Menolak dengan sopan karena ASN wajib netral", 5],
          ["Bersedia asalkan tidak menyebut nama calon itu", 2],
          ["Meminta izin atasan terlebih dahulu", 3],
          ["Menolak dan menyarankan pembicara lain yang bukan ASN karena acara itu berkaitan dengan kampanye", 4],
          ["Bersedia karena programnya bagus", 1],
        ],
        "Kegiatan yang mendukung calon dalam pemilihan melanggar netralitas ASN, apa pun isinya."
      ),
      tkp(
        "Anda mendapat kesempatan mengikuti pendidikan lanjutan, tetapi beban kerja unit sedang tinggi. Anda …",
        [
          ["Membicarakannya dengan atasan dan menyusun rencana serah terima tugas sebelum berangkat", 5],
          ["Menolak kesempatan itu demi unit", 3],
          ["Menerimanya dan menyerahkan urusan tugas kepada atasan", 2],
          ["Menunda keputusan sampai beban kerja turun, walaupun pendaftaran mungkin sudah ditutup", 4],
          ["Berangkat tanpa memberi tahu siapa pun", 1],
        ],
        "Pengembangan diri dan tanggung jawab tugas bisa dijalankan bersama lewat perencanaan dan komunikasi."
      ),
      tkp(
        "Anda menemukan bahwa peraturan baru membuat sebagian prosedur di unit Anda tidak lagi berlaku. Anda …",
        [
          ["Mempelajari peraturan itu dan mengusulkan pembaruan prosedur kepada atasan", 5],
          ["Memberi tahu rekan-rekan tentang peraturan baru itu", 4],
          ["Tetap memakai prosedur lama sampai ada perintah tertulis dari atasan untuk mengubahnya", 3],
          ["Mengubah prosedur sendiri tanpa memberi tahu siapa pun", 1],
          ["Menyimpan informasinya untuk saya sendiri", 2],
        ],
        "Profesional mengikuti perkembangan aturan dan menyesuaikan prosedur lewat jalur yang benar."
      ),
      // Anti-radikalisme 7
      tkp(
        "Seorang kenalan mengirimi Anda buku elektronik yang mengajarkan bahwa demokrasi adalah sistem yang harus dihancurkan dengan cara apa pun. Anda …",
        [
          ["Tidak menyebarkannya dan menegur kenalan itu", 5],
          ["Menghapus buku itu tanpa membacanya", 3],
          ["Membacanya sampai habis agar tahu isinya, lalu menyimpannya untuk bahan diskusi", 2],
          ["Melaporkan penyebaran buku itu kepada pihak berwenang tanpa berbicara dengan kenalan itu", 4],
          ["Meneruskannya ke grup diskusi", 1],
        ],
        "Respons terbaik menghentikan penyebaran dan meluruskan orang yang mengirimnya."
      ),
      tkp(
        "Di sebuah acara kampus, seorang pembicara mengajak mahasiswa membenci kelompok yang berbeda keyakinan. Anda hadir sebagai undangan. Anda …",
        [
          ["Menyampaikan keberatan kepada panitia dan melaporkannya kepada pihak kampus", 5],
          ["Meninggalkan acara itu", 3],
          ["Mendebat pembicara itu dengan keras di depan peserta sampai ia berhenti berbicara", 2],
          ["Tetap mendengarkan sampai selesai agar tidak dianggap tidak sopan oleh panitia", 1],
          ["Berbicara dengan beberapa mahasiswa setelah acara untuk meluruskan isi ceramah itu", 4],
        ],
        "Ajakan kebencian dihentikan lewat jalur yang tepat, yaitu penyelenggara dan pihak kampus."
      ),
      tkp(
        "Seorang warga melaporkan bahwa tetangganya menyimpan bahan kimia mencurigakan dan sering menerima tamu tertutup malam hari. Anda …",
        [
          ["Meneruskan laporannya kepada aparat keamanan dan memintanya tidak bertindak sendiri", 5],
          ["Mendatangi rumah tetangga itu bersama warga untuk memeriksanya", 1],
          ["Menyarankannya mengawasi rumah itu diam-diam sambil mengumpulkan bukti", 2],
          ["Mencatat laporannya untuk disampaikan kepada ketua RT dalam pertemuan bulanan berikutnya", 3],
          ["Melapor kepada ketua RT", 4],
        ],
        "Dugaan bahaya keamanan diteruskan kepada aparat yang berwenang, tanpa main hakim sendiri."
      ),
      tkp(
        "Seorang pegawai mengajak rekan-rekannya tidak mengikuti upacara karena menganggapnya sia-sia. Anda …",
        [
          ["Mengajaknya berdiskusi tentang makna upacara dan tetap mengikuti upacara", 5],
          ["Tetap mengikuti upacara tanpa menanggapinya", 4],
          ["Ikut tidak mengikuti upacara karena banyak rekan lain yang juga tidak ikut", 1],
          ["Melaporkannya kepada atasan agar ia dikenai sanksi disiplin", 3],
          ["Menyindirnya di grup percakapan kantor", 2],
        ],
        "Respons terbaik memberi teladan sekaligus mengajak berdialog."
      ),
      tkp(
        "Sebuah akun media sosial menyebarkan peta yang menggambarkan sebagian wilayah Indonesia sebagai negara terpisah. Anda …",
        [
          ["Melaporkan akun itu ke platform dan tidak ikut menyebarkannya", 5],
          ["Membagikannya dengan komentar kecaman agar banyak orang tahu", 2],
          ["Mengabaikannya", 3],
          ["Membalas unggahan itu dengan peta resmi dan penjelasan tentang batas wilayah Indonesia", 4],
          ["Menyukai unggahannya", 1],
        ],
        "Melaporkan tanpa ikut menyebarkan memutus jangkauan propaganda separatis."
      ),
      tkp(
        "Seorang anggota keluarga Anda mulai menyebut orang-orang di luar kelompoknya sebagai musuh yang boleh dimusuhi. Anda …",
        [
          ["Mengajaknya berbicara dari hati ke hati dan mencari bantuan tokoh agama moderat bila perlu", 5],
          ["Memutus hubungan dengannya", 2],
          ["Menegurnya keras di depan keluarga besar agar ia malu", 1],
          ["Membiarkannya karena keyakinan adalah urusan pribadi", 3],
          ["Memberi tahu anggota keluarga lain agar mereka ikut memperhatikan perubahan sikapnya", 4],
        ],
        "Keluarga adalah lingkaran terdekat untuk mencegah radikalisme. Dialog dan bantuan tokoh moderat lebih efektif daripada memutus hubungan."
      ),
      tkp(
        "Anda diminta menyusun materi sosialisasi pencegahan radikalisme untuk warga desa. Anda …",
        [
          ["Menyusun materi sederhana dengan contoh sehari-hari dan melibatkan tokoh setempat", 5],
          ["Memakai materi dari internet apa adanya", 2],
          ["Menyusun materi berisi daftar kelompok yang harus dijauhi agar warga waspada", 1],
          ["Menyusun materi lengkap berisi definisi, sejarah, dan dasar hukum radikalisme di Indonesia", 4],
          ["Meminta rekan lain menyusunnya", 3],
        ],
        "Sosialisasi efektif bila bahasanya dekat dengan warga dan disampaikan bersama tokoh yang mereka percayai. Daftar kelompok untuk dijauhi bisa memicu stigma."
      ),
    ]),
  ],
};
