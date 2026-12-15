/**
 * CPNS course, Bab 13: Tryout SKD 3. Same blueprint as Tryout 1 (see the
 * header of cpns-bab13.ts): TWK 30, TIU 35, TKP 45, 100 minutes. Grid figures
 * are rule-checked by cpns-grid.ts; numeric keys are computed in code.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { analogy, b3, b4, grow, move, oddSym, oddTurn, series, T3, SERIES } from "./cpns-grid";
import { fig, mc, num, pct, qc, rp, tag, tkp, type CpnsTest } from "./cpns-types";

const half = (angle: number): Shape[] => [{ t: "half", angle }];

export const TRYOUT3: CpnsTest = {
  title: "Tryout SKD 3",
  minutes: 100,
  maxAttempts: 2,
  passMin: { TWK: 65, TIU: 80, TKP: 166 },
  questions: [
    // ------------------------------------------------------------ TWK 30
    ...tag("TWK", [
      // Pancasila 5
      mc(
        "Pada lambang Garuda Pancasila, sila ketiga dilambangkan dengan …",
        "pohon beringin",
        ["rantai emas", "kepala banteng", "padi dan kapas", "bintang emas"],
        "Bintang untuk sila pertama, rantai untuk sila kedua, pohon beringin untuk sila ketiga, kepala banteng untuk sila keempat, serta padi dan kapas untuk sila kelima."
      ),
      mc(
        "Tanggal 1 Juni ditetapkan sebagai Hari Lahir Pancasila sekaligus hari libur nasional melalui …",
        "Keputusan Presiden No. 24 Tahun 2016",
        ["Ketetapan MPR No. II/MPR/1978", "Undang-Undang No. 12 Tahun 2011", "Peraturan Pemerintah No. 24 Tahun 2016", "Instruksi Presiden No. 1 Tahun 1945"],
        "Keppres No. 24 Tahun 2016 menetapkan 1 Juni sebagai Hari Lahir Pancasila dan hari libur nasional."
      ),
      mc(
        "Seorang pemilik usaha membayar upah pekerjanya sesuai ketentuan dan tepat waktu walaupun usahanya sedang sepi. Sikap ini paling mencerminkan sila …",
        "kelima",
        ["pertama", "ketiga", "keempat", "kedua"],
        "Memberikan hak orang lain secara adil adalah wujud keadilan sosial bagi seluruh rakyat Indonesia."
      ),
      mc(
        "Pancasila sebagai pandangan hidup bangsa berarti Pancasila …",
        "menjadi pedoman dan arah bagi sikap serta perilaku warga dalam kehidupan sehari-hari",
        [
          "hanya berlaku bagi penyelenggara negara dalam menjalankan tugas",
          "menjadi sumber segala sumber hukum dalam pembentukan peraturan",
          "menggantikan ajaran agama dalam kehidupan bermasyarakat",
          "dipakai sebagai alat untuk menilai bangsa lain",
        ],
        "Sebagai pandangan hidup, Pancasila menjadi pedoman sikap dan perilaku sehari-hari. Sumber segala sumber hukum adalah fungsinya sebagai dasar negara."
      ),
      mc(
        "Warga sebuah kampung bergotong royong memperbaiki tempat ibadah milik pemeluk agama lain yang rusak karena banjir. Nilai Pancasila yang paling menonjol adalah …",
        "persatuan dan toleransi antarumat beragama",
        ["kerakyatan dan musyawarah", "keadilan dalam pembagian hasil", "kedaulatan rakyat dalam pemilu", "kebebasan mengeluarkan pendapat"],
        "Gotong royong lintas agama menunjukkan sikap toleran dan menjaga persatuan di tengah perbedaan."
      ),
      // UUD 1945 & lembaga negara 9
      mc(
        "Pasal 1 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa Negara Indonesia adalah …",
        "negara hukum",
        ["negara kesatuan yang berbentuk republik", "negara kepulauan berciri nusantara", "negara yang berkedaulatan rakyat", "negara yang berdasar atas kekuasaan"],
        "Pasal 1 ayat (1) tentang negara kesatuan berbentuk republik, ayat (2) tentang kedaulatan rakyat, dan ayat (3) tentang negara hukum."
      ),
      mc(
        "Menurut Pasal 20 ayat (1) UUD NRI Tahun 1945, kekuasaan membentuk undang-undang dipegang oleh …",
        "Dewan Perwakilan Rakyat",
        ["Presiden", "Majelis Permusyawaratan Rakyat", "Dewan Perwakilan Daerah", "Mahkamah Konstitusi"],
        "Setelah amandemen, DPR memegang kekuasaan membentuk undang-undang. Setiap RUU dibahas DPR bersama Presiden untuk mendapat persetujuan bersama."
      ),
      mc(
        "Hak setiap orang atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat dijamin dalam UUD NRI Tahun 1945 …",
        "Pasal 28E ayat (3)",
        ["Pasal 28A", "Pasal 28D ayat (1)", "Pasal 28H ayat (1)", "Pasal 28J ayat (2)"],
        "Pasal 28A tentang hak hidup, 28D ayat (1) tentang kepastian hukum yang adil, 28H ayat (1) tentang hidup sejahtera dan lingkungan yang baik, dan 28J ayat (2) tentang pembatasan hak oleh undang-undang."
      ),
      mc(
        "Menurut Pasal 30 ayat (2) UUD NRI Tahun 1945, dalam sistem pertahanan dan keamanan rakyat semesta, kedudukan rakyat adalah sebagai …",
        "kekuatan pendukung",
        ["kekuatan utama", "komponen cadangan wajib", "pelaksana operasi militer", "pengawas TNI dan Polri"],
        "TNI dan Polri sebagai kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung."
      ),
      mc(
        "Pasal 34 ayat (1) UUD NRI Tahun 1945 menyatakan bahwa fakir miskin dan anak-anak terlantar …",
        "dipelihara oleh negara",
        ["menjadi tanggung jawab keluarganya", "dibina oleh pemerintah daerah", "diserahkan kepada lembaga sosial", "menjadi tanggung jawab masyarakat sekitar"],
        "Bunyi Pasal 34 ayat (1): Fakir miskin dan anak-anak terlantar dipelihara oleh negara."
      ),
      mc(
        "Dewan Perwakilan Daerah dapat mengajukan kepada DPR rancangan undang-undang yang berkaitan dengan …",
        "otonomi daerah serta pembentukan, pemekaran, dan penggabungan daerah",
        ["anggaran pertahanan negara", "hubungan luar negeri", "pengangkatan hakim agung", "kebijakan moneter nasional"],
        "Pasal 22D ayat (1) membatasi RUU yang dapat diajukan DPD pada urusan daerah, antara lain otonomi daerah, hubungan pusat dan daerah, serta pembentukan dan pemekaran daerah."
      ),
      mc(
        "Mahkamah Agung berwenang mengadili pada tingkat …",
        "kasasi",
        ["pertama dan terakhir untuk sengketa pemilu", "banding", "pertama untuk perkara pidana", "pertama dan terakhir untuk pengujian undang-undang"],
        "Pasal 24A ayat (1): MA berwenang mengadili pada tingkat kasasi. Pengujian undang-undang terhadap UUD dan sengketa hasil pemilu adalah kewenangan MK."
      ),
      mc(
        "Sebelum MPR memutus usul pemberhentian Presiden, usul DPR itu harus lebih dulu diperiksa, diadili, dan diputus oleh …",
        "Mahkamah Konstitusi",
        ["Mahkamah Agung", "Komisi Yudisial", "Dewan Perwakilan Daerah", "Badan Pemeriksa Keuangan"],
        "Menurut Pasal 7B, DPR mengajukan permintaan kepada MK untuk memutus pendapat DPR bahwa Presiden melanggar hukum. Bila MK membenarkannya, DPR meneruskan usul pemberhentian kepada MPR."
      ),
      mc(
        "Pasal 29 ayat (2) UUD NRI Tahun 1945 menjamin kemerdekaan setiap penduduk untuk …",
        "memeluk agamanya masing-masing dan beribadat menurut agama dan kepercayaannya itu",
        [
          "memilih tempat tinggal di wilayah negara",
          "memperoleh pendidikan dan pengajaran",
          "berserikat dan berkumpul secara damai",
          "mendapat pekerjaan dan penghidupan yang layak",
        ],
        "Pasal 29 ayat (1) menyatakan negara berdasar atas Ketuhanan Yang Maha Esa, dan ayat (2) menjamin kemerdekaan beragama dan beribadat."
      ),
      // NKRI & wawasan nusantara 4
      mc(
        "Secara geografis, Indonesia terletak di antara dua samudra, yaitu …",
        "Samudra Hindia dan Samudra Pasifik",
        ["Samudra Atlantik dan Samudra Hindia", "Samudra Pasifik dan Samudra Arktik", "Samudra Hindia dan Samudra Atlantik", "Samudra Pasifik dan Samudra Atlantik"],
        "Indonesia berada di posisi silang: di antara Benua Asia dan Australia serta Samudra Hindia dan Samudra Pasifik."
      ),
      mc(
        "Menurut UU No. 23 Tahun 2014, urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat antara lain …",
        "moneter dan fiskal nasional",
        ["pendidikan", "kesehatan", "pekerjaan umum", "pariwisata"],
        "Urusan absolut meliputi politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Pendidikan, kesehatan, pekerjaan umum, dan pariwisata adalah urusan konkuren yang dibagi dengan daerah."
      ),
      mc(
        "Contoh ancaman nonmiliter terhadap keutuhan NKRI adalah …",
        "peredaran narkoba di kalangan generasi muda",
        ["agresi bersenjata dari negara lain", "pelanggaran wilayah udara oleh pesawat militer asing", "pemberontakan bersenjata di suatu daerah", "blokade laut oleh armada negara lain"],
        "Ancaman nonmiliter tidak memakai kekuatan senjata, misalnya ancaman di bidang ideologi, ekonomi, sosial budaya, dan narkoba. Keempat pilihan lainnya adalah ancaman militer."
      ),
      mc(
        "Wawasan nusantara bertujuan mewujudkan kesatuan dalam berbagai aspek kehidupan, yang dikenal sebagai perwujudan kepulauan nusantara sebagai satu kesatuan …",
        "politik, ekonomi, sosial budaya, serta pertahanan dan keamanan",
        ["agama, suku, ras, dan antargolongan", "darat, laut, udara, dan antariksa", "pusat, provinsi, kabupaten, dan desa", "legislatif, eksekutif, dan yudikatif"],
        "Wawasan nusantara diwujudkan sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan."
      ),
      // Sejarah kebangsaan 3
      mc(
        "Para pemuda membawa Soekarno dan Hatta ke Rengasdengklok pada tanggal …",
        "16 Agustus 1945",
        ["14 Agustus 1945", "15 Agustus 1945", "17 Agustus 1945", "18 Agustus 1945"],
        "Peristiwa Rengasdengklok terjadi pada 16 Agustus 1945, sehari sebelum proklamasi."
      ),
      mc(
        "Dalam Perundingan Linggarjati tahun 1946, Belanda mengakui secara de facto wilayah Republik Indonesia yang meliputi …",
        "Jawa, Sumatra, dan Madura",
        ["Jawa, Bali, dan Sumatra", "seluruh bekas wilayah Hindia Belanda", "Jawa dan Madura saja", "Sumatra, Kalimantan, dan Jawa"],
        "Hasil Linggarjati: Belanda mengakui kekuasaan de facto RI atas Jawa, Sumatra, dan Madura."
      ),
      mc(
        "Sarekat Islam berawal dari Sarekat Dagang Islam yang didirikan oleh …",
        "Haji Samanhudi",
        ["H.O.S. Tjokroaminoto", "K.H. Ahmad Dahlan", "Ki Hajar Dewantara", "dr. Wahidin Sudirohusodo"],
        "Sarekat Dagang Islam didirikan Haji Samanhudi di Surakarta pada 1905 (sumber lain menyebut 1911), lalu berkembang menjadi Sarekat Islam di bawah Tjokroaminoto."
      ),
      // Bahasa negara 3
      mc(
        "Kata yang baku menurut KBBI adalah …",
        "ijazah",
        ["ijasah", "hakekat", "jaman", "silahkan"],
        "Bentuk bakunya: ijazah, hakikat, zaman, dan silakan."
      ),
      mc(
        "Kalimat yang efektif adalah …",
        "Para tamu dipersilakan duduk.",
        ["Para tamu-tamu dipersilakan duduk.", "Para tamu dipersilahkan duduk.", "Para hadirin dipersilakan untuk duduk.", "Para tamu-tamu dipersilahkan duduk."],
        "Kata para sudah menyatakan jamak, jadi tidak perlu diulang (tamu-tamu) dan tidak dipasangkan dengan hadirin yang sudah jamak. Bentuk bakunya silakan, bukan silahkan."
      ),
      mc(
        "Kalimat yang penulisan tanda bacanya benar adalah …",
        "Ibu membeli sayur, buah, dan ikan di pasar.",
        [
          "Ibu membeli sayur, buah, dan, ikan di pasar.",
          "Ibu membeli: sayur, buah, dan ikan di pasar.",
          "Ibu membeli sayur buah, dan ikan di pasar.",
          "Ibu, membeli sayur, buah, dan ikan di pasar.",
        ],
        "Koma dipakai di antara unsur perincian, termasuk sebelum kata dan. Tidak ada koma setelah dan, sebelum perincian yang menjadi pelengkap, atau di antara subjek dan predikat."
      ),
      // Nasionalisme, integritas, bela negara 6
      mc(
        "Hari Bela Negara diperingati setiap tanggal 19 Desember untuk mengenang …",
        "pembentukan Pemerintahan Darurat Republik Indonesia pada 1948",
        ["pertempuran Surabaya pada 1945", "Serangan Umum 1 Maret 1949", "berdirinya Tentara Keamanan Rakyat", "penandatanganan Perjanjian Renville"],
        "Pada 19 Desember 1948, saat Agresi Militer Belanda II, PDRI dibentuk di Sumatra Barat agar pemerintahan RI tetap berjalan. Hari Bela Negara ditetapkan dengan Keppres No. 28 Tahun 2006."
      ),
      mc(
        "Seorang ASN menjadi anggota panitia pengadaan, lalu mengetahui perusahaan milik kakaknya ikut tender. Tindakan yang paling tepat adalah …",
        "menyatakan adanya konflik kepentingan dan mundur dari proses penilaian tender itu",
        [
          "tetap menilai karena ia yakin dapat bersikap objektif",
          "meminta kakaknya menarik diri dari tender",
          "memberi nilai lebih rendah kepada perusahaan kakaknya agar tidak dituduh berpihak",
          "merahasiakan hubungan itu agar tender tidak tertunda",
        ],
        "Konflik kepentingan diungkapkan dan dihindari dengan mundur dari penilaian. Memberi nilai rendah dengan sengaja juga tidak objektif."
      ),
      mc(
        "Dalam nilai dasar ASN BerAKHLAK, huruf L adalah singkatan dari …",
        "Loyal",
        ["Luhur", "Lugas", "Layak", "Lincah"],
        "BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif."
      ),
      mc(
        "Contoh sikap patriotik dalam kehidupan sehari-hari adalah …",
        "menjadi relawan membantu korban bencana di daerah lain",
        [
          "membeli barang impor agar terlihat modern",
          "menghindari kerja bakti karena merasa sudah membayar pajak",
          "memuji bangsa sendiri sambil merendahkan bangsa lain",
          "mengikuti upacara hanya ketika diwajibkan",
        ],
        "Patriotisme ditunjukkan dengan rela berkorban untuk sesama warga bangsa. Merendahkan bangsa lain adalah chauvinisme."
      ),
      mc(
        "Seorang pejabat meminta Anda memasukkan kerabatnya ke daftar penerima beasiswa daerah, padahal nilainya tidak memenuhi syarat. Tindakan yang mencerminkan integritas adalah …",
        "menolak dengan sopan dan tetap memakai kriteria yang berlaku untuk semua pelamar",
        [
          "memasukkannya karena permintaan datang dari pejabat",
          "memasukkannya asalkan kuota beasiswa masih tersisa",
          "menurunkan syarat nilai untuk semua pelamar",
          "meminta imbalan sebelum memasukkannya",
        ],
        "Integritas berarti menerapkan kriteria yang sama bagi semua orang, siapa pun yang meminta."
      ),
      mc(
        "Wujud nasionalisme dalam memakai media sosial adalah …",
        "mempromosikan budaya, wisata, dan produk lokal secara positif",
        [
          "membagikan setiap berita tentang Indonesia tanpa memeriksanya",
          "membalas komentar warganet asing dengan hinaan",
          "menyebarkan kekurangan daerah lain agar daerah sendiri tampak unggul",
          "hanya mengikuti akun dari luar negeri",
        ],
        "Nasionalisme di media sosial berarti memperkenalkan hal baik tentang bangsa tanpa menyebarkan hoaks atau merendahkan pihak lain."
      ),
    ]),
    // ------------------------------------------------------------ TIU 35
    ...tag("TIU", [
      // Verbal: analogi 4
      mc("PETANI : CANGKUL = NELAYAN : …", "JALA", ["LAUT", "IKAN", "PANTAI", "GARAM"], "Cangkul adalah alat kerja petani; jala adalah alat kerja nelayan."),
      mc("LAPAR : MAKAN = LELAH : …", "ISTIRAHAT", ["BEKERJA", "KERINGAT", "LESU", "BERLARI"], "Makan menghilangkan lapar; istirahat menghilangkan lelah."),
      mc("KAKI : SEPATU = KEPALA : …", "TOPI", ["RAMBUT", "LEHER", "OTAK", "BANTAL"], "Sepatu dipakai di kaki; topi dipakai di kepala."),
      mc(
        "Pasangan kata yang hubungannya sama dengan MAWAR : BUNGA adalah …",
        "KAKAP : IKAN",
        ["DAUN : POHON", "SAYAP : BURUNG", "KEBUN : SAYUR", "MADU : LEBAH"],
        "Mawar adalah salah satu jenis bunga; kakap adalah salah satu jenis ikan. Pasangan lain menyatakan bagian, tempat, atau hasil."
      ),
      // Silogisme 3
      mc(
        "Semua peserta yang hadir di ruang ujian membawa KTP. Andi tidak membawa KTP. Kesimpulan yang tepat adalah …",
        "Andi bukan peserta yang hadir di ruang ujian",
        ["Andi peserta yang hadir di ruang ujian", "Andi lupa membawa KTP", "Sebagian peserta tidak membawa KTP", "Andi tidak lulus ujian"],
        "Siapa pun yang hadir pasti membawa KTP. Andi tidak membawanya, jadi Andi bukan peserta yang hadir."
      ),
      mc(
        "Jika hujan turun, jalan menjadi licin. Jika jalan licin, pengendara memperlambat kendaraannya. Kesimpulan yang tepat adalah …",
        "Jika hujan turun, pengendara memperlambat kendaraannya",
        [
          "Jika pengendara memperlambat kendaraannya, hujan turun",
          "Jika hujan tidak turun, pengendara tidak memperlambat kendaraannya",
          "Jalan licin karena pengendara memperlambat kendaraannya",
          "Jika jalan licin, hujan pasti turun",
        ],
        "Dari p → q dan q → r disimpulkan p → r (silogisme hipotetis). Membalik arah atau menyangkal pendahulu tidak sah."
      ),
      mc(
        "Sebagian pegawai gemar membaca. Semua orang yang gemar membaca berwawasan luas. Kesimpulan yang tepat adalah …",
        "Sebagian pegawai berwawasan luas",
        ["Semua pegawai berwawasan luas", "Semua orang berwawasan luas gemar membaca", "Sebagian pegawai tidak gemar membaca", "Tidak ada pegawai yang berwawasan luas"],
        "Pegawai yang gemar membaca pasti berwawasan luas, jadi sebagian pegawai berwawasan luas. Bahwa sebagian tidak gemar membaca belum tentu benar."
      ),
      // Analitis 3
      mc(
        "Lima orang P, Q, R, S, dan T mengantre di loket. T paling depan. R tepat di belakang T. S tepat di belakang R. Q tidak berada di urutan keempat. Siapa yang berada di urutan keempat?",
        "P",
        ["Q", "S", "R", "Tidak dapat ditentukan"],
        "Urutan pertama sampai ketiga: T, R, S. Urutan keempat dan kelima untuk P dan Q; karena Q tidak di urutan keempat, P di urutan keempat."
      ),
      mc(
        "Jika tiga hari setelah lusa adalah hari Senin, maka hari ini adalah hari …",
        "Rabu",
        ["Kamis", "Selasa", "Jumat", "Sabtu"],
        "Lusa adalah dua hari lagi, jadi tiga hari setelah lusa adalah lima hari lagi. Lima hari sebelum Senin adalah Rabu."
      ),
      mc(
        "Ani, Budi, dan Cici memakai baju merah, hijau, dan biru, masing-masing satu warna. Ani tidak memakai baju merah. Budi memakai baju biru. Warna baju Cici adalah …",
        "merah",
        ["hijau", "biru", "hijau atau merah", "tidak dapat ditentukan"],
        "Budi memakai biru, jadi Ani dan Cici memakai merah dan hijau. Ani tidak memakai merah, maka Ani hijau dan Cici merah."
      ),
      // Numerik: berhitung 4
      num("Hasil 0,25 × 0,8 + 1,4 adalah …", 0.25 * 0.8 + 1.4, [1.2, 2.2, 1.8, 0.6], "0,25 × 0,8 = 0,2. Lalu 0,2 + 1,4 = 1,6."),
      num("Hasil 1.008 ÷ 24 adalah …", 1008 / 24, [41, 44, 32, 48], "24 × 42 = 1.008, jadi hasilnya 42."),
      num("Nilai 2/3 dari 3/4 dari 360 adalah …", (2 / 3) * (3 / 4) * 360, [120, 240, 270, 160], "3/4 dari 360 = 270, lalu 2/3 dari 270 = 180. Cara cepat: 2/3 × 3/4 = 1/2, dan 1/2 × 360 = 180."),
      num("Hasil 17² − 13² adalah …", 17 ** 2 - 13 ** 2, [16, 144, 100, 112], "Pakai a² − b² = (a + b)(a − b): (17 + 13)(17 − 13) = 30 × 4 = 120."),
      // Deret 4
      num("Suku berikutnya dari deret 3, 6, 18, 72, 360, … adalah …", 360 * 6, [1800, 2520, 720, 1440], "Pengalinya naik satu-satu: ×2, ×3, ×4, ×5, lalu ×6. 360 × 6 = 2.160."),
      num("Suku berikutnya dari deret 120, 117, 111, 102, 90, … adalah …", 90 - 15, [78, 72, 80, 60], "Pengurangnya 3, 6, 9, 12, lalu 15. 90 − 15 = 75."),
      num("Suku berikutnya dari deret 2, 3, 5, 7, 11, 13, … adalah …", 17, [15, 19, 16, 21], "Deret bilangan prima berurutan. Bilangan prima setelah 13 adalah 17."),
      num("Suku berikutnya dari deret 1, 8, 27, 64, … adalah …", 5 ** 3, [100, 81, 216, 128], "Deret bilangan pangkat tiga: 1³, 2³, 3³, 4³, lalu 5³ = 125."),
      // Perbandingan kuantitatif 3
      qc("x = 25% dari 80 dan y = 80% dari 25. Hubungan x dan y adalah …", [0.25 * 80], [0.8 * 25], "x = 20 dan y = 20, jadi x = y. Persen dari suatu bilangan dapat dibalik: a% dari b sama dengan b% dari a."),
      qc("x adalah harga Rp50.000 setelah naik 10%, dan y = Rp56.000. Hubungan x dan y adalah …", [50000 * 1.1], [56000], "x = 50.000 × 1,1 = 55.000, jadi x < y."),
      qc("x = (−2)³ dan y = (−3)². Hubungan x dan y adalah …", [(-2) ** 3], [(-3) ** 2], "x = −8 dan y = 9, jadi x < y. Pangkat ganjil bilangan negatif tetap negatif."),
      // Soal cerita 4
      num(
        "Seseorang menabung Rp2.000.000 dengan bunga tunggal 6% per tahun. Jumlah tabungannya setelah 8 bulan adalah …",
        2000000 + (2000000 * 0.06 * 8) / 12,
        [2120000, 2060000, 2096000, 2160000],
        "Bunga 8 bulan = 2.000.000 × 6% × 8/12 = 80.000. Jumlahnya 2.080.000.",
        { format: rp }
      ),
      num(
        "Uang Rp700.000 dibagi kepada A, B, dan C. Perbandingan uang A dan B adalah 2 : 3, sedangkan B dan C adalah 4 : 5. Bagian C adalah …",
        (700000 * 15) / 35,
        [240000, 160000, 280000, 350000],
        "Samakan bagian B: A : B = 8 : 12 dan B : C = 12 : 15, jadi A : B : C = 8 : 12 : 15 dengan jumlah 35. Bagian C = 15/35 × 700.000 = 300.000.",
        { format: rp }
      ),
      num(
        "Dua mobil berangkat bersamaan dari dua kota yang berjarak 360 km dan saling menuju. Kecepatannya 50 km/jam dan 70 km/jam. Keduanya bertemu setelah … jam",
        360 / (50 + 70),
        [2.5, 3.5, 4, 2],
        "Jarak keduanya berkurang 50 + 70 = 120 km setiap jam. Waktu bertemu = 360 ÷ 120 = 3 jam."
      ),
      num(
        "Seorang pedagang membeli 3 lusin pulpen seharga Rp90.000 dan menjual semuanya dengan harga Rp3.000 per buah. Persentase keuntungannya adalah …",
        ((36 * 3000 - 90000) / 90000) * 100,
        [15, 25, 18, 30],
        "Harga jual 36 × 3.000 = 108.000. Untung 18.000, dan 18.000 ÷ 90.000 = 20%.",
        { format: pct }
      ),
      // Figural 10: series 6, analogy 2, odd 2
      series([2], move(b3, -1), 5, "Kotak hitam bergerak satu langkah berlawanan arah jarum jam mengelilingi tepi grid."),
      series([0, 1, 4, 8], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah."),
      series([0], grow(T3.all), 5, "Setiap langkah satu kotak lagi dihitamkan dalam urutan membaca: dari kiri ke kanan, baris demi baris."),
      series([3], move(b4, -1), 5, "Kotak hitam bergerak satu langkah berlawanan arah jarum jam mengelilingi tepi grid.", 4),
      series([1, 4, 8], move(b3, 2), 4, "Kotak tengah tetap hitam, sedangkan kedua kotak tepi melompat dua langkah searah jarum jam."),
      fig(
        SERIES,
        stripFile([half(0), half(45), half(90), half(135)]),
        cellFile(half(180)),
        [cellFile(half(225)), cellFile(half(90)), cellFile(half(270)), cellFile(half(135))],
        "Bagian hitam lingkaran berputar 45° searah jarum jam setiap langkah, jadi gambar kelima sudah berputar 180° dari gambar pertama."
      ),
      analogy([0, 2, 3], [1, 5, 6], 1),
      analogy([0, 4, 5, 9, 15], [1, 2, 6, 11, 12], 2, 4),
      oddTurn([0, 1, 5, 7], 3),
      oddSym([[0, 1, 3], [1, 2, 5], [3, 6, 7], [5, 7, 8]], [0, 1, 5]),
    ]),
    // ------------------------------------------------------------ TKP 45
    ...tag("TKP", [
      // Pelayanan publik 8
      tkp(
        "Seorang warga datang lima menit sebelum loket tutup dengan urusan yang biasanya selesai dalam sepuluh menit. Anda …",
        [
          ["Tetap melayaninya sampai urusannya selesai", 5],
          ["Memintanya datang lagi besok pagi dan menjanjikan bahwa ia akan dilayani lebih dulu", 4],
          ["Menerima berkasnya untuk diproses besok tanpa memeriksa kelengkapannya agar loket tutup tepat waktu", 3],
          ["Menolaknya karena jam layanan hampir habis dan petugas juga berhak pulang tepat waktu", 2],
          ["Menutup loket lebih awal", 1],
        ],
        "Warga yang datang sebelum loket tutup masih berhak dilayani. Respons terbaik menuntaskan urusannya hari itu."
      ),
      tkp(
        "Seorang warga mengeluh bahwa informasi syarat layanan di papan pengumuman berbeda dengan yang diminta petugas. Anda …",
        [
          ["Memastikan syarat yang benar, melayani warga sesuai syarat itu, lalu memperbarui papan pengumuman", 5],
          ["Meminta warga mengikuti syarat yang diminta petugas karena petugas lebih tahu aturan terbaru", 3],
          ["Menyampaikan keluhan itu kepada atasan", 4],
          ["Mengatakan bahwa papan pengumuman memang jarang diperbarui sehingga sebaiknya tidak dijadikan patokan", 2],
          ["Mencopot papan pengumuman itu", 1],
        ],
        "Respons terbaik menyelesaikan urusan warga dan memperbaiki sumber kebingungan agar tidak terulang."
      ),
      tkp(
        "Di tengah pelayanan, sistem antrean elektronik mati dan warga mulai berebut. Anda …",
        [
          ["Membagikan nomor antrean manual sesuai urutan kedatangan", 5],
          ["Meminta warga menunggu sampai sistem antrean menyala lagi agar urutannya tetap tercatat oleh sistem", 3],
          ["Melayani warga yang paling dekat dengan loket lebih dulu supaya antrean cepat berkurang", 2],
          ["Melapor ke bagian TI dan meminta rekan menenangkan warga", 4],
          ["Menghentikan pelayanan sampai sistem pulih", 1],
        ],
        "Pelayanan tetap berjalan dan adil dengan cara cadangan yang sederhana."
      ),
      tkp(
        "Seorang warga meminta Anda menjelaskan ulang prosedur yang sudah Anda jelaskan dua kali. Anda …",
        [
          ["Menjelaskan sekali lagi dengan cara lain, misalnya menuliskan langkahnya", 5],
          ["Menjelaskan sekali lagi dengan kalimat yang sama", 4],
          ["Memberikan brosur prosedur dan memintanya membaca sendiri sambil menunggu di ruang tunggu", 3],
          ["Memintanya bertanya kepada keluarga yang ikut mendampinginya karena saya harus melayani warga lain", 2],
          ["Menunjukkan wajah kesal", 1],
        ],
        "Bila penjelasan belum dipahami, ubah cara menjelaskannya, bukan sekadar mengulang."
      ),
      tkp(
        "Seorang warga meminta Anda memproses dokumennya lebih cepat dengan menawarkan uang terima kasih. Anda …",
        [
          ["Menolak uang itu dan memproses dokumennya sesuai antrean", 5],
          ["Menolak uang itu dan menjelaskan bahwa semua dokumen diproses sesuai urutan", 4],
          ["Menerima uang itu lalu menyerahkannya ke kas kantor sebagai sumbangan", 2],
          ["Menolak uang itu tetapi memproses dokumennya lebih dulu karena ia tampak sangat membutuhkan", 3],
          ["Menerima uang itu dan mendahulukan dokumennya", 1],
        ],
        "Pelayanan tidak boleh dibeda-bedakan karena imbalan. Mendahulukan dokumen tanpa alasan yang sah juga tidak adil bagi warga lain."
      ),
      tkp(
        "Kantor Anda akan memindahkan lokasi layanan ke gedung baru bulan depan. Anda …",
        [
          ["Mengusulkan pengumuman di kantor lama, media sosial, dan papan petunjuk menuju gedung baru", 5],
          ["Mengumumkannya di media sosial kantor", 3],
          ["Memasang pengumuman di pintu kantor lama pada hari kepindahan", 2],
          ["Menyiapkan petugas di kantor lama selama beberapa hari pertama untuk mengarahkan warga ke gedung baru", 4],
          ["Menunggu warga bertanya sendiri", 1],
        ],
        "Warga perlu tahu sebelum kepindahan lewat berbagai saluran, termasuk yang tidak memakai media sosial."
      ),
      tkp(
        "Seorang warga penyandang disabilitas rungu datang ke loket Anda dan kesulitan berkomunikasi lisan. Anda …",
        [
          ["Berkomunikasi lewat tulisan atau layar ponsel dengan sabar", 5],
          ["Mencari rekan yang bisa berbahasa isyarat", 4],
          ["Berbicara lebih keras dan perlahan agar ia bisa membaca gerak bibir saya", 3],
          ["Memintanya datang lagi bersama pendamping yang dapat menerjemahkan percakapan untuknya", 2],
          ["Melayani warga lain lebih dulu", 1],
        ],
        "Respons terbaik langsung menyesuaikan cara berkomunikasi dengan kebutuhannya."
      ),
      tkp(
        "Hasil survei menunjukkan warga menilai waktu tunggu di unit Anda terlalu lama. Anda …",
        [
          ["Menganalisis tahap yang paling lama dan mengusulkan perbaikannya", 5],
          ["Bekerja lebih cepat agar setiap warga dilayani dalam waktu yang lebih singkat daripada biasanya", 4],
          ["Menambah kursi di ruang tunggu agar warga lebih nyaman selama menunggu giliran dilayani", 3],
          ["Menjelaskan kepada warga bahwa jumlah petugas memang terbatas", 2],
          ["Menganggap survei itu tidak mewakili", 1],
        ],
        "Perbaikan yang tepat dimulai dari mencari penyebab lamanya waktu tunggu."
      ),
      // Jejaring kerja 7
      tkp(
        "Anda mewakili kantor dalam rapat lintas instansi, tetapi belum mengenal sebagian besar peserta. Anda …",
        [
          ["Memperkenalkan diri dan bertukar kontak dengan peserta lain", 5],
          ["Mencatat isi rapat dengan teliti untuk dilaporkan kepada atasan", 4],
          ["Duduk di dekat peserta yang sudah saya kenal agar lebih nyaman berdiskusi selama rapat berlangsung", 3],
          ["Langsung pulang setelah rapat selesai", 2],
          ["Diam selama rapat", 1],
        ],
        "Rapat lintas instansi adalah kesempatan membangun jejaring kerja."
      ),
      tkp(
        "Seorang kenalan dari instansi lain meminta data internal kantor Anda untuk keperluan penelitiannya. Anda …",
        [
          ["Mengarahkannya mengajukan permintaan resmi sesuai aturan keterbukaan informasi", 5],
          ["Mengirim data yang sudah dipublikasikan dan menjelaskan cara meminta data lainnya", 4],
          ["Menanyakan kepada atasan apakah data itu boleh diberikan", 3],
          ["Mengirimkan semua data yang ia minta karena ia sudah lama saya kenal dan tujuannya penelitian", 1],
          ["Menolak tanpa penjelasan", 2],
        ],
        "Membantu mitra tetap lewat prosedur resmi. Data internal tidak boleh dibagikan hanya karena kedekatan pribadi."
      ),
      tkp(
        "Unit Anda dan unit lain sama-sama membutuhkan ruang rapat yang sama pada waktu yang sama. Anda …",
        [
          ["Berbicara dengan unit itu untuk mencari waktu atau ruang lain bersama", 5],
          ["Mengalah dan memindahkan rapat unit saya ke hari lain", 4],
          ["Meminta bagian umum memutuskan unit mana yang boleh memakai ruang rapat itu", 3],
          ["Datang lebih awal agar ruang rapat lebih dulu dipakai unit saya", 2],
          ["Memakai ruangan itu dan tidak menghiraukan unit lain", 1],
        ],
        "Bentrok jadwal diselesaikan dengan berbicara langsung dan mencari jalan keluar yang adil."
      ),
      tkp(
        "Anda diminta menjadi penghubung antara kantor dan sebuah komunitas relawan. Komunitas itu mengeluh sulit mendapat informasi. Anda …",
        [
          ["Membuat jalur komunikasi rutin dan memberi kabar perkembangan secara berkala", 5],
          ["Menjawab pertanyaan komunitas itu setiap kali mereka menghubungi saya", 4],
          ["Mengirimi mereka nomor telepon kantor agar dapat bertanya langsung kepada bagian terkait", 3],
          ["Meminta mereka bersabar karena kantor sedang sibuk", 2],
          ["Mengabaikan keluhan itu", 1],
        ],
        "Penghubung yang baik membuat informasi mengalir secara teratur, bukan hanya saat ditanya."
      ),
      tkp(
        "Rekan dari unit lain mengusulkan cara kerja baru yang menurut Anda kurang tepat untuk unit Anda. Anda …",
        [
          ["Menyampaikan alasan saya dengan data dan mengajaknya mencari cara yang cocok bagi kedua unit", 5],
          ["Mencoba cara kerja itu sebentar di unit saya agar dapat menilainya dengan adil sebelum menolak", 4],
          ["Menyetujuinya di depannya tetapi tidak menjalankannya", 1],
          ["Menyampaikan keberatan saya kepada atasan agar atasan yang memutuskannya", 3],
          ["Menolaknya tanpa memberi alasan", 2],
        ],
        "Perbedaan pendapat antarunit diselesaikan dengan dialog terbuka berbasis data."
      ),
      tkp(
        "Seorang mitra kerja dari instansi lain sering terlambat membalas pesan sehingga koordinasi terhambat. Anda …",
        [
          ["Menanyakan saluran dan waktu yang paling mudah baginya untuk berkoordinasi", 5],
          ["Mengirim ulang pesan yang sama berkali-kali sampai ia membalas", 2],
          ["Meneleponnya bila pesan tidak dibalas dalam sehari", 4],
          ["Mengadukan keterlambatannya kepada atasannya agar ia lebih cepat membalas pesan", 3],
          ["Berhenti berkoordinasi dengannya", 1],
        ],
        "Respons terbaik menyesuaikan cara koordinasi dengan mitra agar kerja sama tetap lancar."
      ),
      tkp(
        "Kantor Anda berencana mengadakan pelatihan, dan Anda tahu instansi lain pernah mengadakan pelatihan serupa dengan hasil baik. Anda …",
        [
          ["Menghubungi instansi itu untuk belajar dari pengalamannya", 5],
          ["Mencari laporan pelatihan instansi itu di internet untuk dijadikan contoh", 4],
          ["Menyusun pelatihan dari awal agar sesuai dengan kebutuhan kantor sendiri tanpa terpengaruh instansi lain", 3],
          ["Meniru seluruh materinya tanpa meminta izin", 1],
          ["Menunggu atasan menyuruh saya menghubungi instansi itu", 2],
        ],
        "Belajar langsung dari mitra yang berpengalaman menghemat waktu dan memperkuat jejaring."
      ),
      // Sosial budaya 8
      tkp(
        "Anda bertugas di daerah baru dan mendapati warga terbiasa berbicara dengan nada tinggi yang terdengar kasar bagi Anda. Anda …",
        [
          ["Memahaminya sebagai gaya bicara setempat dan tetap berkomunikasi dengan ramah", 5],
          ["Bertanya kepada rekan setempat apakah nada itu memang kebiasaan atau tanda marah", 4],
          ["Membatasi percakapan dengan warga hanya pada urusan kerja agar tidak salah paham", 3],
          ["Meminta warga berbicara lebih pelan kepada saya", 2],
          ["Membalas dengan nada yang sama", 1],
        ],
        "Adaptasi sosial berarti memahami kebiasaan setempat tanpa langsung menilainya."
      ),
      tkp(
        "Seorang rekan kerja tidak ikut makan siang bersama karena sedang berpuasa menurut agamanya. Anda …",
        [
          ["Menghormatinya dan tetap mengajaknya ke kegiatan lain", 5],
          ["Makan siang di tempat yang agak jauh darinya", 4],
          ["Menunda makan siang bersama sampai ia selesai berpuasa agar ia tetap bisa ikut", 3],
          ["Menanyakan alasan ia berpuasa di depan rekan-rekan lain", 2],
          ["Tetap memaksanya ikut makan", 1],
        ],
        "Menghormati ibadah rekan tanpa mengucilkannya dari kegiatan lain adalah wujud toleransi."
      ),
      tkp(
        "Dalam rapat RT, warga pendatang jarang dimintai pendapat oleh warga lama. Anda, sebagai warga, …",
        [
          ["Mengusulkan agar setiap warga diberi kesempatan berbicara", 5],
          ["Mengajak warga pendatang berbicara setelah rapat untuk mendengarkan pendapat mereka", 3],
          ["Menyampaikan pendapat warga pendatang yang saya kenal dalam rapat berikutnya atas nama mereka", 4],
          ["Membiarkannya karena warga lama lebih memahami lingkungan", 2],
          ["Tidak ikut rapat lagi", 1],
        ],
        "Musyawarah yang adil memberi kesempatan yang sama kepada semua warga."
      ),
      tkp(
        "Lingkungan Anda menggelar pentas seni dari berbagai daerah asal warga. Anda diminta membantu. Anda …",
        [
          ["Ikut membantu persiapan dan mengajak warga dari berbagai latar belakang terlibat", 5],
          ["Membantu menyiapkan penampilan dari daerah asal saya", 3],
          ["Menyumbang dana tetapi tidak ikut terlibat dalam persiapan karena sibuk dengan pekerjaan kantor", 2],
          ["Membantu bagian dokumentasi acara", 4],
          ["Tidak ikut karena acaranya bukan urusan kantor", 1],
        ],
        "Kegiatan budaya bersama memperkuat rasa persatuan bila semua kelompok dilibatkan."
      ),
      tkp(
        "Seorang warga di wilayah kerja Anda menyebarkan cerita bohong yang menjelekkan kelompok suku tertentu. Anda …",
        [
          ["Meluruskan cerita itu dan mengajak tokoh masyarakat menenangkan warga", 5],
          ["Menegur warga itu secara pribadi agar berhenti menyebarkannya", 4],
          ["Melaporkannya kepada ketua RW", 3],
          ["Diam saja agar tidak dianggap berpihak kepada salah satu kelompok dalam masalah itu", 2],
          ["Ikut menyebarkannya", 1],
        ],
        "Cerita bohong yang memicu kebencian antarsuku perlu diluruskan dan ditangani bersama tokoh masyarakat."
      ),
      tkp(
        "Anda diajak rekan mengikuti upacara adat pernikahan dengan tata cara yang belum Anda kenal. Anda …",
        [
          ["Datang dan bertanya kepada rekan tentang tata cara yang perlu diperhatikan", 5],
          ["Datang dan mengikuti apa yang dilakukan tamu lain", 4],
          ["Mengirim ucapan selamat dan hadiah tanpa datang karena khawatir salah bersikap di acara itu", 3],
          ["Datang terlambat agar tidak perlu mengikuti rangkaian adat", 2],
          ["Menolak datang", 1],
        ],
        "Menghormati adat rekan sekaligus mau mempelajarinya adalah sikap adaptif."
      ),
      tkp(
        "Di kantor Anda, pegawai dari daerah yang sama cenderung berkumpul dalam kelompok sendiri. Anda …",
        [
          ["Mengajak rekan dari berbagai daerah dalam kegiatan bersama", 5],
          ["Bergaul dengan semua rekan tanpa memandang daerah asal", 4],
          ["Mengusulkan agar atasan mengatur tempat duduk pegawai secara acak supaya mereka berbaur", 3],
          ["Bergabung dengan kelompok yang berasal dari daerah yang sama dengan saya", 2],
          ["Menyindir kelompok-kelompok itu", 1],
        ],
        "Respons terbaik secara aktif membangun kebersamaan lintas kelompok."
      ),
      tkp(
        "Seorang rekan bercerita bahwa keluarganya sedang kesulitan ekonomi. Anda …",
        [
          ["Mendengarkan dan menawarkan bantuan yang sesuai", 5],
          ["Memberi saran tentang cara mengatur keuangan keluarga agar kebutuhan pokok tetap terpenuhi", 4],
          ["Mengajak rekan-rekan lain mengumpulkan sumbangan untuknya tanpa menanyakan persetujuannya", 3],
          ["Menceritakan masalahnya kepada rekan lain", 1],
          ["Mengalihkan pembicaraan", 2],
        ],
        "Kepedulian dimulai dari mendengarkan dan menawarkan bantuan dengan tetap menghormati privasinya."
      ),
      // Teknologi informasi dan komunikasi 7
      tkp(
        "Anda menerima pesan berisi tautan yang mengaku dari bank dan meminta Anda memperbarui data rekening. Anda …",
        [
          ["Tidak membuka tautannya dan memastikan lewat saluran resmi bank", 5],
          ["Menghapus pesan itu", 4],
          ["Membuka tautan itu untuk melihat isinya tanpa mengisi data apa pun", 2],
          ["Menanyakan kepada pengirim pesan apakah ia benar-benar petugas bank sebelum mengisi data", 3],
          ["Mengisi data yang diminta", 1],
        ],
        "Pesan semacam ini sering merupakan phishing. Pastikan lewat saluran resmi tanpa membuka tautannya."
      ),
      tkp(
        "Kantor Anda mulai memakai tanda tangan elektronik, tetapi sebagian pegawai senior enggan memakainya. Anda …",
        [
          ["Menawarkan diri mendampingi mereka memakainya sampai terbiasa", 5],
          ["Membuat panduan singkat bergambar dan membagikannya kepada semua pegawai", 4],
          ["Menandatangani dokumen secara elektronik atas nama mereka", 1],
          ["Membiarkan mereka tetap memakai tanda tangan basah", 2],
          ["Melaporkan pegawai yang belum memakai tanda tangan elektronik kepada atasan", 3],
        ],
        "Membantu rekan beradaptasi dengan teknologi baru secara langsung adalah respons paling efektif. Menandatangani atas nama orang lain melanggar aturan."
      ),
      tkp(
        "Rekan meminjam laptop kantor Anda untuk sebentar, padahal di dalamnya ada data warga yang dilindungi. Anda …",
        [
          ["Menawarkan bantuan dengan laptop saya tetap dalam pengawasan saya", 5],
          ["Meminjamkannya setelah keluar dari akun saya dan memintanya masuk dengan akunnya sendiri", 4],
          ["Meminjamkannya dan memintanya tidak membuka folder yang berisi data warga", 2],
          ["Menyarankannya meminjam laptop dari bagian umum yang memang disediakan untuk keperluan itu", 3],
          ["Meminjamkannya dalam keadaan akun saya masih terbuka", 1],
        ],
        "Data yang dilindungi tidak boleh diakses orang lain. Respons terbaik membantu tanpa menyerahkan akses."
      ),
      tkp(
        "Anda menemukan video yang menampilkan pejabat publik mengucapkan pernyataan kontroversial, tetapi tampak tidak wajar seperti hasil rekayasa. Anda …",
        [
          ["Tidak menyebarkannya dan memeriksa kebenarannya lewat sumber tepercaya", 5],
          ["Mengabaikan video itu", 4],
          ["Membagikannya ke grup keluarga dengan pesan bahwa video itu belum tentu benar", 2],
          ["Menunggu tanggapan dari pejabat yang bersangkutan sebelum memutuskan apakah akan membagikannya", 3],
          ["Langsung membagikannya", 1],
        ],
        "Konten yang diduga rekayasa tidak disebarkan, bahkan dengan catatan. Respons terbaik juga memastikan kebenarannya."
      ),
      tkp(
        "Unit Anda masih mencatat permohonan warga di buku tulis sehingga sering ada data ganda. Anda …",
        [
          ["Mengusulkan pencatatan di lembar kerja bersama dengan format yang seragam", 5],
          ["Memeriksa buku catatan setiap akhir hari untuk mencoret data yang ganda", 4],
          ["Mencatat data di ponsel pribadi saya agar lebih mudah dicari", 2],
          ["Menyarankan rekan-rekan menulis lebih rapi agar data ganda mudah terlihat", 3],
          ["Membiarkannya karena cara itu sudah lama dipakai", 1],
        ],
        "Pencatatan digital bersama mencegah data ganda dari sumbernya. Data warga tidak disimpan di perangkat pribadi."
      ),
      tkp(
        "Rapat daring yang Anda pimpin terganggu karena banyak peserta lupa mematikan mikrofon. Anda …",
        [
          ["Mengingatkan peserta dengan sopan dan memakai fitur bisukan semua bila perlu", 5],
          ["Mengingatkan peserta untuk mematikan mikrofon", 4],
          ["Mengeluarkan peserta yang mikrofonnya berisik dari rapat", 2],
          ["Melanjutkan rapat dengan suara lebih keras agar tetap terdengar oleh semua peserta", 3],
          ["Menghentikan rapat", 1],
        ],
        "Respons terbaik memakai fitur aplikasi dengan tetap menghormati peserta."
      ),
      tkp(
        "Atasan meminta Anda mengumumkan kegiatan kantor lewat media sosial resmi, tetapi Anda belum pernah mengelola akun tersebut. Anda …",
        [
          ["Mempelajari pedoman akun resmi dan meminta rekan yang berpengalaman memeriksa unggahan saya", 5],
          ["Membuat unggahan sebisanya lalu memperbaikinya bila ada komentar dari warganet", 2],
          ["Meminta rekan yang biasa mengelola akun itu membuatkan unggahannya", 3],
          ["Menonton video tutorial pengelolaan media sosial sebelum mengunggah", 4],
          ["Menolak tugas itu", 1],
        ],
        "Mau belajar dan memastikan mutu unggahan sebelum tayang adalah sikap yang paling tepat."
      ),
      // Profesionalisme 8
      tkp(
        "Anda baru menyadari telah salah memasukkan angka dalam laporan yang sudah dikirim ke atasan. Anda …",
        [
          ["Segera memberi tahu atasan dan mengirim laporan yang sudah diperbaiki", 5],
          ["Memperbaiki laporan dan menggantinya diam-diam di folder bersama", 2],
          ["Menunggu sampai atasan menemukan kesalahannya", 1],
          ["Memberi tahu atasan bahwa ada kesalahan dan berjanji memperbaikinya minggu depan", 3],
          ["Mengirim laporan perbaikan dengan catatan singkat tentang bagian yang berubah", 4],
        ],
        "Kesalahan diakui dan diperbaiki segera dengan terbuka."
      ),
      tkp(
        "Anda mendapat dua tugas mendesak dari dua atasan berbeda dengan tenggat yang sama. Anda …",
        [
          ["Menyampaikan bentrokan itu kepada kedua atasan dan meminta mereka menentukan prioritas", 5],
          ["Mengerjakan tugas dari atasan yang jabatannya lebih tinggi lebih dulu", 2],
          ["Mengerjakan keduanya sekaligus walau hasilnya kurang maksimal", 3],
          ["Lembur agar keduanya selesai", 4],
          ["Mengerjakan tugas yang lebih mudah", 1],
        ],
        "Prioritas yang bertabrakan diselesaikan dengan komunikasi terbuka kepada pemberi tugas."
      ),
      tkp(
        "Seorang rekan meminta Anda mengisi daftar hadir atas namanya karena ia datang terlambat. Anda …",
        [
          ["Menolak dan menyarankannya mengisi sendiri sesuai jam kedatangannya", 5],
          ["Tidak mau mengisinya", 4],
          ["Mengisinya sekali ini saja dan memintanya tidak mengulanginya lagi", 2],
          ["Menyuruhnya meminta izin kepada atasan karena terlambat", 3],
          ["Mengisinya karena ia teman dekat", 1],
        ],
        "Mengisi daftar hadir orang lain adalah ketidakjujuran, walaupun hanya sekali."
      ),
      tkp(
        "Anda ditugaskan ke bidang yang sama sekali baru bagi Anda. Anda …",
        [
          ["Mempelajari aturan dan tugas bidang itu serta bertanya kepada rekan yang berpengalaman", 5],
          ["Bekerja sesuai kebiasaan di bidang lama sambil menyesuaikan diri sedikit demi sedikit", 3],
          ["Mengikuti pelatihan bila kantor menyelenggarakannya", 4],
          ["Meminta dikembalikan ke bidang lama", 2],
          ["Menunggu ditegur bila ada kesalahan", 1],
        ],
        "Profesional belajar aktif saat menghadapi tugas baru."
      ),
      tkp(
        "Atasan memuji hasil kerja tim, tetapi menyebut nama Anda saja, padahal rekan Anda banyak berkontribusi. Anda …",
        [
          ["Menyampaikan kepada atasan bahwa hasil itu kerja bersama dan menyebut kontribusi rekan", 5],
          ["Berterima kasih kepada rekan secara pribadi setelah rapat selesai", 3],
          ["Menyampaikan bahwa itu kerja tim", 4],
          ["Diam saja karena atasan yang memilih menyebut nama saya", 2],
          ["Menerima pujian itu sebagai hasil kerja saya", 1],
        ],
        "Jujur tentang kontribusi orang lain adalah bagian dari integritas dan kerja sama tim."
      ),
      tkp(
        "Anda diminta menjadi panitia seleksi pegawai, dan salah satu pelamar adalah tetangga Anda. Anda …",
        [
          ["Melaporkan hubungan itu kepada ketua panitia dan tidak ikut menilai pelamar tersebut", 5],
          ["Menilai semua pelamar dengan kriteria yang sama", 3],
          ["Memberi tahu tetangga itu soal bagian tes yang paling sulit", 1],
          ["Mundur dari panitia seleksi", 4],
          ["Memberi nilai yang lebih ketat kepada tetangga itu agar tidak dicurigai", 2],
        ],
        "Konflik kepentingan diungkapkan kepada ketua panitia dan dihindari dengan tidak ikut menilai pelamar itu."
      ),
      tkp(
        "Menjelang jam pulang, rekan mengajak Anda meninggalkan kantor lebih awal karena atasan sedang dinas luar. Anda …",
        [
          ["Tetap bekerja sampai jam pulang", 5],
          ["Pulang tepat waktu dan mengingatkan rekan itu bahwa jam kerja tetap berlaku", 4],
          ["Pulang lebih awal bila pekerjaan hari itu sudah selesai", 2],
          ["Menyelesaikan pekerjaan dulu lalu pulang sedikit lebih awal dari jam pulang", 3],
          ["Ikut pulang lebih awal", 1],
        ],
        "Disiplin waktu kerja tidak bergantung pada ada atau tidaknya atasan."
      ),
      tkp(
        "Anda menerima tugas yang menurut Anda bisa dikerjakan dengan cara lebih efisien daripada prosedur yang ada. Anda …",
        [
          ["Mengerjakan sesuai prosedur sambil mengusulkan cara yang lebih efisien kepada atasan", 5],
          ["Mengikuti prosedur yang berlaku", 4],
          ["Langsung memakai cara saya sendiri karena hasilnya pasti sama", 2],
          ["Menunda tugas sampai prosedurnya diubah", 1],
          ["Mendiskusikan cara itu dengan rekan sebelum memutuskan apakah akan mengusulkannya", 3],
        ],
        "Profesional menaati prosedur yang berlaku sambil mengusulkan perbaikan lewat jalur yang benar."
      ),
      // Anti-radikalisme 7
      tkp(
        "Di grup percakapan kantor, seorang anggota membagikan ajakan bergabung dengan kelompok yang menolak Pancasila. Anda …",
        [
          ["Mengingatkan bahwa ajakan itu bertentangan dengan Pancasila dan melaporkannya kepada atasan", 5],
          ["Keluar dari grup itu", 2],
          ["Menghubungi anggota itu secara pribadi dan memintanya menghapus pesan tersebut", 4],
          ["Membalas dengan meminta admin grup mengeluarkan anggota itu", 3],
          ["Menyukai pesan itu", 1],
        ],
        "Respons terbaik meluruskan di forum yang sama dan melapor lewat jalur kedinasan."
      ),
      tkp(
        "Anak tetangga Anda mulai mengurung diri dan menonton video yang mengajarkan kekerasan atas nama agama. Anda …",
        [
          ["Memberi tahu orang tuanya dengan hati-hati dan menyarankan bantuan tokoh agama", 5],
          ["Menasihati anak itu sendiri tanpa memberi tahu orang tuanya", 3],
          ["Menyampaikan hal itu kepada orang tuanya", 4],
          ["Menceritakannya kepada tetangga lain agar mereka waspada", 2],
          ["Tidak ikut campur", 1],
        ],
        "Keluarga dan tokoh agama moderat adalah pihak terdekat untuk mencegah radikalisasi anak."
      ),
      tkp(
        "Sebuah organisasi meminta izin memakai aula kantor untuk kegiatan yang materinya menolak keberagaman. Anda, sebagai pengelola aula, …",
        [
          ["Menolak permintaan itu dan melaporkannya kepada atasan", 5],
          ["Mengizinkan asalkan mereka berjanji tidak membahas hal sensitif", 2],
          ["Meminta mereka menyerahkan materi kegiatan lebih dulu untuk diperiksa", 4],
          ["Menyerahkan keputusan kepada atasan tanpa memberi masukan apa pun tentang isi kegiatan itu", 3],
          ["Mengizinkannya karena aula sedang kosong", 1],
        ],
        "Fasilitas negara tidak boleh dipakai untuk kegiatan yang bertentangan dengan Pancasila."
      ),
      tkp(
        "Seorang rekan menyebut bahwa hukum negara tidak perlu ditaati karena hanya buatan manusia. Anda …",
        [
          ["Mengajaknya berdiskusi bahwa hukum negara disusun untuk melindungi semua warga", 5],
          ["Tidak menanggapinya", 2],
          ["Melaporkan pernyataannya kepada atasan agar ia dibina", 4],
          ["Menyetujuinya agar tidak terjadi perdebatan", 1],
          ["Menyarankannya membaca buku tentang dasar negara", 3],
        ],
        "Respons terbaik meluruskan lewat dialog yang menghormati."
      ),
      tkp(
        "Saat berbelanja, Anda melihat stiker berisi ajakan kebencian terhadap kelompok tertentu tertempel di fasilitas umum. Anda …",
        [
          ["Melaporkannya kepada pengelola fasilitas agar segera dicopot", 5],
          ["Mencopot stiker itu sendiri", 4],
          ["Memotret stiker itu lalu mengunggahnya ke media sosial dengan kecaman", 2],
          ["Memberi tahu teman-teman agar mereka tidak percaya isi stiker itu", 3],
          ["Membiarkannya", 1],
        ],
        "Melapor kepada pengelola menghilangkan pesan kebencian tanpa menyebarkannya lebih luas."
      ),
      tkp(
        "Seorang pegawai baru tampak dikucilkan rekan-rekannya karena pakaiannya mencerminkan keyakinan yang berbeda. Anda …",
        [
          ["Merangkulnya dan mengajak rekan-rekan memperlakukannya sama", 5],
          ["Bersikap biasa saja kepadanya", 3],
          ["Mengajaknya makan siang bersama", 4],
          ["Menyarankannya berpakaian seperti rekan-rekan lain agar lebih mudah diterima", 2],
          ["Ikut menjauhinya", 1],
        ],
        "Mengucilkan orang karena keyakinannya adalah bibit intoleransi. Respons terbaik merangkul dan mengajak orang lain bersikap adil."
      ),
      tkp(
        "Kantor Anda mengadakan lomba karya tulis tentang moderasi beragama. Anda …",
        [
          ["Ikut menulis dan mengajak rekan berpartisipasi", 5],
          ["Mengirim satu tulisan", 4],
          ["Membantu menyebarkan informasi lomba itu kepada rekan-rekan dari unit lain", 3],
          ["Tidak ikut karena topiknya tidak berkaitan dengan tugas saya", 2],
          ["Menganggap lomba itu tidak penting", 1],
        ],
        "Ikut aktif dan mengajak orang lain memperluas manfaat kegiatan penguatan moderasi."
      ),
    ]),
  ],
};
