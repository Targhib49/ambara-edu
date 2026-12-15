/**
 * CPNS course, Bab 13: Tryout SKD 5. Same blueprint as Tryout 1 (see the
 * header of cpns-bab13.ts): TWK 30, TIU 35, TKP 45, 100 minutes. Grid figures
 * are rule-checked by cpns-grid.ts; numeric keys are computed in code.
 */
import { analogy, b3, move, oddCount, oddTurn, series, T3, T4 } from "./cpns-grid";
import { mc, num, qc, tag, tkp, type CpnsTest } from "./cpns-types";

export const TRYOUT5: CpnsTest = {
  title: "Tryout SKD 5",
  minutes: 100,
  maxAttempts: 2,
  passMin: { TWK: 65, TIU: 80, TKP: 166 },
  questions: [
    // ------------------------------------------------------------ TWK 30
    ...tag("TWK", [
      // Pancasila 5
      mc(
        "Dalam pidatonya di sidang BPUPKI pada 29 Mei 1945, Mr. Muhammad Yamin menempatkan sebagai asas pertama dasar negara …",
        "Peri Kebangsaan",
        ["Ketuhanan Yang Maha Esa", "Peri Kemanusiaan", "Kesejahteraan Rakyat", "Peri Kerakyatan"],
        "Usulan lisan Yamin: Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, dan Kesejahteraan Rakyat."
      ),
      mc(
        "Dalam pidato 1 Juni 1945, Soekarno menyebut bahwa kelima sila dapat diperas menjadi satu sila (Ekasila), yaitu …",
        "gotong royong",
        ["ketuhanan", "kebangsaan", "keadilan sosial", "musyawarah"],
        "Pancasila dapat diperas menjadi Trisila (sosio-nasionalisme, sosio-demokrasi, ketuhanan), lalu menjadi Ekasila: gotong royong."
      ),
      mc(
        "Seorang siswa membela teman sekelas yang dirundung, walaupun teman itu bukan sahabat dekatnya. Sikap ini paling mencerminkan sila …",
        "kedua",
        ["pertama", "ketiga", "keempat", "kelima"],
        "Membela orang yang direndahkan martabatnya adalah wujud kemanusiaan yang adil dan beradab."
      ),
      mc(
        "Sebelum membahas rancangan peraturan daerah, anggota DPRD mengadakan pertemuan untuk menampung aspirasi warga. Tindakan ini paling mencerminkan sila …",
        "keempat",
        ["kedua", "ketiga", "kelima", "pertama"],
        "Menyerap aspirasi rakyat sebelum mengambil keputusan adalah wujud kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan."
      ),
      mc(
        "Pancasila disebut sebagai perjanjian luhur bangsa Indonesia karena …",
        "disepakati para pendiri negara yang mewakili seluruh rakyat Indonesia",
        [
          "dirumuskan oleh satu orang tokoh bangsa",
          "berasal dari perjanjian dengan negara lain",
          "ditetapkan melalui referendum seluruh rakyat",
          "isinya dapat diubah kapan saja oleh MPR",
        ],
        "Pancasila disepakati oleh para pendiri negara dalam PPKI, yang mewakili berbagai golongan dan daerah, sehingga mengikat seluruh bangsa."
      ),
      // UUD 1945 & lembaga negara 9
      mc(
        "Menurut Pasal 3 ayat (1) UUD NRI Tahun 1945, Majelis Permusyawaratan Rakyat berwenang …",
        "mengubah dan menetapkan Undang-Undang Dasar",
        ["menetapkan Garis-Garis Besar Haluan Negara", "memilih Presiden dan Wakil Presiden", "membentuk undang-undang bersama Presiden", "menguji undang-undang terhadap UUD"],
        "Setelah amandemen, MPR tidak lagi memilih Presiden atau menetapkan GBHN. Kewenangannya antara lain mengubah dan menetapkan UUD."
      ),
      mc(
        "Menurut Pasal 5 ayat (1) UUD NRI Tahun 1945, Presiden berhak …",
        "mengajukan rancangan undang-undang kepada DPR",
        ["membentuk undang-undang tanpa persetujuan DPR", "mengubah UUD bersama DPR", "membubarkan DPR dalam keadaan darurat", "mengesahkan APBN tanpa pembahasan DPR"],
        "Presiden berhak mengajukan RUU kepada DPR. Kekuasaan membentuk UU dipegang DPR, dan setiap RUU dibahas bersama untuk mendapat persetujuan bersama."
      ),
      mc(
        "Menurut Pasal 14 ayat (2) UUD NRI Tahun 1945, Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan …",
        "Dewan Perwakilan Rakyat",
        ["Mahkamah Agung", "Mahkamah Konstitusi", "Majelis Permusyawaratan Rakyat", "Dewan Pertimbangan Presiden"],
        "Grasi dan rehabilitasi diberikan dengan memperhatikan pertimbangan MA (Pasal 14 ayat 1), sedangkan amnesti dan abolisi dengan memperhatikan pertimbangan DPR (ayat 2)."
      ),
      mc(
        "Menurut Pasal 22E ayat (5) UUD NRI Tahun 1945, pemilihan umum diselenggarakan oleh suatu komisi pemilihan umum yang bersifat …",
        "nasional, tetap, dan mandiri",
        ["nasional, sementara, dan independen", "daerah, tetap, dan netral", "nasional, tetap, dan di bawah Presiden", "terbuka, adil, dan bergilir"],
        "Bunyi Pasal 22E ayat (5): Pemilihan umum diselenggarakan oleh suatu komisi pemilihan umum yang bersifat nasional, tetap, dan mandiri."
      ),
      mc(
        "Ketentuan bahwa negara memiliki suatu bank sentral yang susunan, kedudukan, kewenangan, dan independensinya diatur dengan undang-undang terdapat dalam …",
        "Pasal 23D",
        ["Pasal 23", "Pasal 23A", "Pasal 23B", "Pasal 33 ayat (4)"],
        "Pasal 23A tentang pajak, Pasal 23B tentang macam dan harga mata uang, dan Pasal 23D tentang bank sentral."
      ),
      mc(
        "Mahkamah Konstitusi mempunyai sembilan hakim konstitusi yang diajukan masing-masing tiga orang oleh …",
        "Mahkamah Agung, DPR, dan Presiden",
        ["MPR, DPR, dan DPD", "Presiden, Komisi Yudisial, dan DPR", "Mahkamah Agung, DPD, dan Presiden", "DPR, DPD, dan Komisi Yudisial"],
        "Pasal 24C ayat (3): sembilan hakim konstitusi ditetapkan Presiden, masing-masing tiga diajukan MA, tiga oleh DPR, dan tiga oleh Presiden."
      ),
      mc(
        "Menurut Pasal 26 ayat (2) UUD NRI Tahun 1945, yang termasuk penduduk Indonesia adalah …",
        "warga negara Indonesia dan orang asing yang bertempat tinggal di Indonesia",
        [
          "hanya warga negara Indonesia yang tinggal di Indonesia",
          "orang bangsa Indonesia asli saja",
          "semua orang yang sedang berada di wilayah Indonesia",
          "warga negara Indonesia di dalam maupun di luar negeri",
        ],
        "Penduduk mencakup WNI dan orang asing yang bertempat tinggal di Indonesia. Wisatawan yang sedang berkunjung tidak termasuk penduduk."
      ),
      mc(
        "Hak setiap warga negara atas pekerjaan dan penghidupan yang layak bagi kemanusiaan dijamin dalam …",
        "Pasal 27 ayat (2)",
        ["Pasal 27 ayat (1)", "Pasal 28D ayat (2)", "Pasal 33 ayat (1)", "Pasal 34 ayat (3)"],
        "Pasal 27 ayat (1) tentang kesamaan kedudukan di dalam hukum dan pemerintahan; ayat (2) tentang pekerjaan dan penghidupan yang layak."
      ),
      mc(
        "Presiden mengangkat duta dan menerima penempatan duta negara lain dengan memperhatikan pertimbangan …",
        "Dewan Perwakilan Rakyat",
        ["Menteri Luar Negeri", "Mahkamah Agung", "Dewan Perwakilan Daerah", "Majelis Permusyawaratan Rakyat"],
        "Pasal 13 ayat (2) dan (3): pengangkatan duta dan penerimaan duta negara lain dilakukan dengan memperhatikan pertimbangan DPR."
      ),
      // NKRI & wawasan nusantara 4
      mc(
        "Jumlah provinsi di Indonesia saat ini, setelah pemekaran wilayah Papua pada 2022, adalah …",
        "38 provinsi",
        ["34 provinsi", "35 provinsi", "36 provinsi", "37 provinsi"],
        "Pada 2022 dibentuk Papua Selatan, Papua Tengah, Papua Pegunungan, dan Papua Barat Daya, sehingga jumlah provinsi bertambah dari 34 menjadi 38."
      ),
      mc(
        "Landasan idiil wawasan nusantara adalah …",
        "Pancasila",
        ["UUD NRI Tahun 1945", "ketahanan nasional", "Deklarasi Djuanda", "Garis-Garis Besar Haluan Negara"],
        "Landasan idiil wawasan nusantara adalah Pancasila dan landasan konstitusionalnya UUD NRI Tahun 1945."
      ),
      mc(
        "Garis yang menghubungkan titik-titik terluar pulau-pulau terluar Indonesia, yang menjadi dasar pengukuran laut teritorial, disebut …",
        "garis pangkal kepulauan",
        ["garis pantai", "garis batas ZEE", "garis landas kontinen", "garis khatulistiwa"],
        "Lebar laut teritorial, zona tambahan, dan ZEE semuanya diukur dari garis pangkal kepulauan."
      ),
      mc(
        "Pulau terluar Indonesia di ujung barat laut yang berbatasan dengan perairan India adalah Pulau …",
        "Rondo",
        ["Miangas", "Rote", "Sebatik", "Nipa"],
        "Pulau Rondo di Aceh adalah titik terluar di barat. Miangas di utara, Rote di selatan, Sebatik berbatasan dengan Malaysia, dan Nipa dengan Singapura."
      ),
      // Sejarah kebangsaan 3
      mc(
        "Konferensi Asia Afrika tahun 1955 diselenggarakan di kota …",
        "Bandung",
        ["Jakarta", "Yogyakarta", "Bogor", "Surabaya"],
        "KAA diadakan di Gedung Merdeka, Bandung, pada April 1955 dan menghasilkan Dasasila Bandung."
      ),
      mc(
        "Perundingan Renville pada 1948 diadakan di atas kapal perang milik …",
        "Amerika Serikat",
        ["Belanda", "Inggris", "Australia", "India"],
        "USS Renville adalah kapal Angkatan Laut Amerika Serikat yang berlabuh di Teluk Jakarta."
      ),
      mc(
        "Hari Pahlawan yang diperingati setiap 10 November mengenang pertempuran besar melawan pasukan Sekutu di kota …",
        "Surabaya",
        ["Semarang", "Bandung", "Ambarawa", "Medan"],
        "Pertempuran 10 November 1945 di Surabaya menjadi salah satu pertempuran terbesar dalam mempertahankan kemerdekaan."
      ),
      // Bahasa negara 3
      mc("Kata yang baku menurut KBBI adalah …", "karier", ["karir", "antri", "sistim", "merubah"], "Bentuk bakunya: karier, antre, sistem, dan mengubah."),
      mc(
        "Penulisan gabungan kata yang benar adalah …",
        "pertanggungjawaban",
        ["pertanggung jawaban", "bertanggungjawab", "tanggungjawab", "di pertanggungjawabkan"],
        "Gabungan kata ditulis serangkai bila mendapat awalan dan akhiran sekaligus (pertanggungjawaban), tetapi tetap terpisah bila hanya mendapat awalan (bertanggung jawab) atau tanpa imbuhan (tanggung jawab)."
      ),
      mc(
        "Kalimat yang efektif adalah …",
        "Buku itu sudah kami baca.",
        ["Buku itu sudah dibaca oleh kami.", "Buku itu kami sudah baca.", "Buku itu sudah kami membaca.", "Buku itu oleh kami sudah dibaca."],
        "Dalam kalimat pasif dengan pelaku kata ganti, keterangan aspek (sudah) diletakkan sebelum pelaku, dan pelaku langsung diikuti kata kerja dasar: sudah kami baca."
      ),
      // Nasionalisme, integritas, bela negara 6
      mc(
        "Hari Kesaktian Pancasila diperingati setiap tanggal …",
        "1 Oktober",
        ["1 Juni", "30 September", "17 Agustus", "18 Agustus"],
        "1 Oktober memperingati gagalnya upaya mengganti Pancasila pada peristiwa G30S 1965. 1 Juni adalah Hari Lahir Pancasila dan 18 Agustus Hari Konstitusi."
      ),
      mc(
        "Seorang pejabat pengadaan diajak makan malam mewah oleh calon penyedia barang yang sedang mengikuti tender. Sikap yang tepat adalah …",
        "menolak ajakan itu karena dapat memengaruhi objektivitasnya",
        [
          "menerima karena hanya makan malam",
          "menerima asalkan membayar makanannya sendiri",
          "menerima lalu melaporkannya setelah tender selesai",
          "mengajak rekan lain agar tidak dicurigai",
        ],
        "Pertemuan pribadi dengan peserta tender selama proses pengadaan berpotensi konflik kepentingan, siapa pun yang membayar."
      ),
      mc(
        "Contoh sikap cinta tanah air di bidang ekonomi adalah …",
        "mengutamakan membeli produk usaha kecil dalam negeri",
        ["menyimpan seluruh tabungan dalam mata uang asing", "membeli barang selundupan karena lebih murah", "menghindari membayar pajak", "hanya berbelanja di toko luar negeri"],
        "Membeli produk dalam negeri ikut menggerakkan ekonomi nasional."
      ),
      mc(
        "Gerakan yang bertujuan memisahkan suatu wilayah dari NKRI disebut …",
        "separatisme",
        ["primordialisme", "liberalisme", "chauvinisme", "pluralisme"],
        "Separatisme adalah upaya memisahkan diri dari negara. Primordialisme adalah sikap terlalu mengutamakan ikatan asal seperti suku atau daerah."
      ),
      mc(
        "Integritas paling tepat diartikan sebagai …",
        "kesesuaian antara ucapan dan tindakan, termasuk ketika tidak diawasi",
        ["kepatuhan penuh kepada perintah atasan", "kemampuan menyelesaikan pekerjaan dengan cepat", "kesediaan bekerja lembur tanpa dibayar", "keahlian di bidang pekerjaan tertentu"],
        "Integritas berarti jujur dan konsisten, apakah ada yang melihat atau tidak."
      ),
      mc(
        "Saluran resmi bagi pegawai untuk melaporkan dugaan pelanggaran di instansinya secara rahasia disebut …",
        "whistleblowing system",
        ["e-procurement", "e-budgeting", "Sistem Akuntabilitas Kinerja Instansi Pemerintah", "e-office"],
        "Whistleblowing system melindungi identitas pelapor dugaan pelanggaran seperti korupsi dan penyalahgunaan wewenang."
      ),
    ]),
    // ------------------------------------------------------------ TIU 35
    ...tag("TIU", [
      // Verbal: analogi 4
      mc("MATA : MELIHAT = TELINGA : …", "MENDENGAR", ["SUARA", "MUSIK", "BERBICARA", "TULI"], "Mata adalah alat untuk melihat; telinga adalah alat untuk mendengar."),
      mc("SUTRADARA : FILM = ARSITEK : …", "BANGUNAN", ["GAMBAR", "TUKANG", "SEMEN", "KONTRAKTOR"], "Sutradara merancang dan memimpin pembuatan film; arsitek merancang bangunan."),
      mc("MURAH : MAHAL = RAJIN : …", "MALAS", ["TEKUN", "PINTAR", "BODOH", "LELAH"], "Pasangan pertama berlawanan arti; lawan kata rajin adalah malas."),
      mc(
        "Pasangan kata yang hubungannya sama dengan TERMOMETER : SUHU adalah …",
        "BAROMETER : TEKANAN UDARA",
        ["JAM : DINDING", "PENGGARIS : PENSIL", "TIMBANGAN : PASAR", "KOMPAS : PETA"],
        "Termometer adalah alat untuk mengukur suhu; barometer adalah alat untuk mengukur tekanan udara."
      ),
      // Silogisme 3
      mc(
        "Semua anggota tim inti adalah atlet senior. Tidak ada atlet senior yang berusia di bawah 18 tahun. Kesimpulan yang tepat adalah …",
        "Tidak ada anggota tim inti yang berusia di bawah 18 tahun",
        [
          "Sebagian anggota tim inti berusia di bawah 18 tahun",
          "Semua atlet senior adalah anggota tim inti",
          "Semua atlet berusia 18 tahun ke atas",
          "Sebagian atlet senior bukan anggota tim inti",
        ],
        "Setiap anggota tim inti adalah atlet senior, dan tidak ada atlet senior yang di bawah 18 tahun."
      ),
      mc(
        "Jika lampu menyala, ada aliran listrik. Ternyata lampu tidak menyala. Kesimpulan yang tepat adalah …",
        "Tidak dapat dipastikan ada atau tidaknya aliran listrik",
        ["Tidak ada aliran listrik", "Ada aliran listrik", "Lampunya pasti rusak", "Listrik pasti padam"],
        "Menyangkal pendahulu (bukan p, maka bukan q) tidak sah. Lampu bisa padam karena rusak walaupun listrik mengalir."
      ),
      mc(
        "Semua ASN wajib menjaga netralitas dalam pemilu. Rudi adalah ASN. Kesimpulan yang tepat adalah …",
        "Rudi wajib menjaga netralitas dalam pemilu",
        ["Rudi tidak boleh memilih dalam pemilu", "Semua yang netral dalam pemilu adalah ASN", "Rudi boleh berkampanye di luar jam kerja", "Sebagian ASN tidak wajib netral"],
        "Bentuknya modus ponens: semua ASN wajib netral, Rudi ASN, jadi Rudi wajib netral. Netral bukan berarti kehilangan hak memilih."
      ),
      // Analitis 3
      mc(
        "Jika KUDA disandikan menjadi LVEB, maka SAPI disandikan menjadi …",
        "TBQJ",
        ["RZOH", "TBPJ", "UCRK", "TAQJ"],
        "Setiap huruf diganti huruf sesudahnya dalam abjad: K→L, U→V, D→E, A→B. Maka S→T, A→B, P→Q, I→J."
      ),
      mc(
        "Nilai Dina lebih tinggi daripada Eka. Nilai Fajar lebih rendah daripada Eka tetapi lebih tinggi daripada Gita. Nilai Hana lebih tinggi daripada Dina. Siapa yang berada di peringkat ketiga?",
        "Eka",
        ["Dina", "Fajar", "Hana", "Gita"],
        "Urutan dari tertinggi: Hana, Dina, Eka, Fajar, Gita."
      ),
      mc(
        "Andi, Beni, Cahya, dan Dedi mendapat jadwal piket Senin sampai Kamis, satu orang per hari. Beni tidak piket pada Senin atau Kamis. Cahya piket tepat sehari setelah Beni. Andi piket pada hari Kamis. Dedi piket pada hari …",
        "Senin",
        ["Selasa", "Rabu", "Kamis", "Tidak dapat ditentukan"],
        "Beni piket Selasa atau Rabu. Jika Rabu, Cahya harus Kamis, padahal Kamis milik Andi. Jadi Beni Selasa, Cahya Rabu, dan Dedi Senin."
      ),
      // Numerik: berhitung 4
      num("Hasil 7,5 × 0,4 + 2,25 ÷ 0,5 adalah …", 7.5 * 0.4 + 2.25 / 0.5, [5.25, 6.5, 3.6, 8], "7,5 × 0,4 = 3 dan 2,25 ÷ 0,5 = 4,5. Jumlahnya 7,5."),
      mc("Hasil 5/6 − 3/8 adalah …", "11/24", ["1/3", "1/12", "13/24", "7/24"], "Samakan penyebut menjadi 24: 20/24 − 9/24 = 11/24."),
      num("Nilai 12,5% dari 640 adalah …", 0.125 * 640, [64, 72, 125, 160], "12,5% = 1/8, dan 640 ÷ 8 = 80."),
      num("Hasil 2³ × 3² ÷ 6 adalah …", (8 * 9) / 6, [18, 9, 24, 36], "2³ × 3² = 8 × 9 = 72, lalu 72 ÷ 6 = 12."),
      // Deret 4
      num("Suku berikutnya dari deret 1, 4, 13, 40, … adalah …", 40 * 3 + 1, [120, 81, 160, 124], "Setiap suku dikali 3 lalu ditambah 1: 40 × 3 + 1 = 121."),
      num("Suku berikutnya dari deret 2, 5, 10, 17, 26, … adalah …", 6 * 6 + 1, [35, 36, 39, 50], "Setiap suku adalah bilangan kuadrat ditambah 1: 1+1, 4+1, 9+1, 16+1, 25+1, lalu 36+1 = 37."),
      num("Suku berikutnya dari deret 10, 12, 9, 11, 8, 10, … adalah …", 10 - 3, [9, 6, 12, 13], "Polanya bergantian +2 lalu −3: 10 → 12 → 9 → 11 → 8 → 10 → 7."),
      num("Suku berikutnya dari deret 81, 80, 76, 67, 51, … adalah …", 51 - 25, [35, 31, 25, 16], "Pengurangnya bilangan kuadrat: 1, 4, 9, 16, lalu 25. 51 − 25 = 26."),
      // Perbandingan kuantitatif 3
      qc("x adalah jumlah sudut dalam sebuah segitiga, dan y adalah setengah dari jumlah sudut dalam sebuah segi empat. Hubungan x dan y adalah …", [180], [360 / 2], "x = 180° dan y = 360° ÷ 2 = 180°, jadi x = y."),
      qc("x = 1 ÷ 0,2 dan y = 0,2 × 20. Hubungan x dan y adalah …", [1 / 0.2], [0.2 * 20], "x = 5 dan y = 4, jadi x > y."),
      qc("Diketahui x bilangan bulat yang memenuhi 1 < x < 5, sedangkan y = 3. Hubungan x dan y adalah …", [2, 3, 4], [3], "x bisa 2, 3, atau 4, sehingga x bisa lebih kecil, sama dengan, atau lebih besar daripada y. Hubungannya tidak dapat ditentukan."),
      // Soal cerita 4
      num(
        "Sebuah mobil menghabiskan 8 liter bensin untuk menempuh 96 km. Untuk menempuh 150 km, bensin yang dibutuhkan adalah … liter",
        (150 / 96) * 8,
        [12, 13.5, 15, 10.5],
        "Mobil itu menempuh 96 ÷ 8 = 12 km per liter. Untuk 150 km dibutuhkan 150 ÷ 12 = 12,5 liter."
      ),
      num(
        "Rata-rata berat badan 5 orang adalah 60 kg. Setelah seorang dari mereka keluar, rata-rata berat 4 orang sisanya menjadi 58 kg. Berat orang yang keluar adalah … kg",
        5 * 60 - 4 * 58,
        [58, 62, 64, 70],
        "Jumlah berat 5 orang 300 kg dan 4 orang 232 kg. Selisihnya 68 kg."
      ),
      num(
        "Jarak dua kota pada peta berskala 1 : 250.000 adalah 6 cm. Jarak sebenarnya adalah … km",
        (6 * 250000) / 100000,
        [1.5, 150, 25, 60],
        "6 × 250.000 = 1.500.000 cm. Karena 1 km = 100.000 cm, jaraknya 15 km."
      ),
      num(
        "Sebuah taman berbentuk persegi panjang berukuran 24 m × 15 m dikelilingi jalan selebar 2 m di bagian luarnya. Luas jalan itu adalah … m²",
        28 * 19 - 24 * 15,
        [156, 78, 164, 532],
        "Ukuran luar menjadi 28 m × 19 m = 532 m². Luas taman 360 m², jadi luas jalan 532 − 360 = 172 m²."
      ),
      // Figural 10: series 6, analogy 2, odd 2
      series([0, 2], move(b3, 1), 4, "Kedua kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid."),
      series([0, 1, 2, 3, 5], T3.r3, 3, "Pola diputar 90° berlawanan arah jarum jam setiap langkah."),
      series([6], move(b3, -2), 5, "Kotak hitam melompat dua langkah berlawanan arah jarum jam mengelilingi tepi grid."),
      series([0, 5, 10], move(T4.all, 1), 4, "Ketiga kotak hitam bergeser satu kotak dalam urutan membaca; kotak di ujung kanan sebuah baris pindah ke awal baris berikutnya.", 4),
      series([1, 2, 6], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah."),
      series([4, 0], move(b3, 3), 4, "Kotak tengah tetap hitam, sedangkan kotak tepi melompat tiga langkah searah jarum jam."),
      analogy([0, 1, 4], [3, 7, 8], 2),
      analogy([1, 4, 5, 6, 15], [0, 3, 9, 10, 14], 3, 4),
      oddTurn([1, 2, 3, 4], 0),
      oddCount([[0, 1], [4, 8], [2, 5], [6, 7]], [0, 4, 8], "Empat gambar memuat dua kotak hitam, sedangkan satu gambar memuat tiga kotak hitam."),
    ]),
    // ------------------------------------------------------------ TKP 45
    ...tag("TKP", [
      // Pelayanan publik 8
      tkp(
        "Seorang warga datang dengan membawa anak kecil yang terus menangis, sementara antrean masih panjang. Anda …",
        [
          ["Menawarkan ruang tunggu yang lebih tenang dan memastikan gilirannya tetap terjaga", 5],
          ["Mendahulukan pelayanannya tanpa memberi penjelasan kepada warga lain yang sedang mengantre", 3],
          ["Meminta petugas lain menanyakan kebutuhan warga itu dan membantunya menyiapkan berkas", 4],
          ["Memintanya menenangkan anaknya di luar ruangan", 2],
          ["Membiarkannya karena semua warga harus menunggu", 1],
        ],
        "Respons terbaik membantu kenyamanan warga tanpa mengorbankan keadilan antrean."
      ),
      tkp(
        "Anda menyadari telah memberi informasi yang keliru kepada seorang warga kemarin, sehingga ia harus datang lagi. Anda …",
        [
          ["Meminta maaf dan menuntaskan urusannya saat itu juga", 5],
          ["Meminta maaf dan menjelaskan bahwa informasi kemarin memang membingungkan karena aturannya baru berubah", 3],
          ["Mendahulukan pelayanannya sebagai ganti rugi", 4],
          ["Melayaninya seperti biasa tanpa menyinggung kesalahan kemarin", 2],
          ["Menyalahkan rekan yang memberi informasi kepada saya", 1],
        ],
        "Kesalahan petugas diakui dan ditebus dengan menuntaskan urusan warga."
      ),
      tkp(
        "Seorang warga menolak antre karena merasa sebagai kerabat pejabat. Anda …",
        [
          ["Menjelaskan dengan sopan bahwa semua warga dilayani sesuai urutan", 5],
          ["Melayaninya lebih dulu agar tidak terjadi keributan di ruang layanan", 2],
          ["Meminta petugas keamanan mengarahkannya kembali ke antrean", 3],
          ["Menghubungi pejabat yang disebutnya untuk memastikan kebenaran pengakuannya", 1],
          ["Menyampaikan bahwa ia dapat dilayani lebih dulu hanya bila termasuk kelompok prioritas", 4],
        ],
        "Pelayanan publik tidak membedakan warga berdasarkan kedekatan dengan pejabat."
      ),
      tkp(
        "Unit Anda sering menerima berkas yang salah karena formulirnya sulit dipahami. Anda …",
        [
          ["Mengusulkan penyederhanaan formulir dan contoh pengisiannya", 5],
          ["Memeriksa setiap berkas dengan teliti dan mengembalikan yang salah", 3],
          ["Menempelkan contoh pengisian yang sudah ada di dekat meja tulis agar warga dapat mencontohnya", 4],
          ["Mengisi ulang sendiri berkas yang salah tanpa memberi tahu warga", 1],
          ["Membiarkannya karena formulir itu dari kantor pusat", 2],
        ],
        "Perbaikan pada sumber masalah mengurangi kesalahan untuk seterusnya."
      ),
      tkp(
        "Seorang warga meminta salinan dokumen milik orang lain dengan alasan masih kerabat. Anda …",
        [
          ["Menolak dan menjelaskan bahwa dokumen hanya diberikan kepada pemiliknya atau kuasanya yang sah", 5],
          ["Memberikannya bila ia dapat menunjukkan kartu keluarga yang memuat nama pemilik dokumen", 2],
          ["Meminta izin atasan terlebih dahulu", 3],
          ["Memberikannya karena ia mengaku kerabat dekat", 1],
          ["Menyarankannya membawa surat kuasa dari pemilik dokumen", 4],
        ],
        "Data pribadi warga dilindungi dan hanya diberikan kepada yang berhak."
      ),
      tkp(
        "Seorang warga tidak memiliki ponsel sehingga tidak bisa mengambil nomor antrean daring. Anda …",
        [
          ["Memberinya nomor antrean dari loket", 5],
          ["Mengambilkan nomor antrean daring memakai ponsel saya dan mencatatnya untuk warga itu", 4],
          ["Memintanya meminjam ponsel warga lain yang sedang mengantre di ruang tunggu", 2],
          ["Memintanya datang lagi bersama kerabat yang memiliki ponsel", 3],
          ["Menolak melayaninya", 1],
        ],
        "Setiap sistem daring perlu jalur pengganti agar tidak ada warga yang tertinggal."
      ),
      tkp(
        "Seorang warga mengeluh bahwa petugas di loket sebelah bersikap kasar kepadanya. Anda …",
        [
          ["Meminta maaf, membantu urusannya, dan menyampaikan keluhan itu kepada atasan", 5],
          ["Membela rekan saya karena mungkin ia sedang lelah", 2],
          ["Menyarankan warga mengisi kotak pengaduan", 3],
          ["Menegur rekan itu di depan warga agar warga merasa keluhannya ditanggapi dengan serius", 1],
          ["Meminta maaf dan membantu urusannya", 4],
        ],
        "Keluhan warga ditangani dengan menyelesaikan urusannya dan menindaklanjuti lewat jalur yang tepat."
      ),
      tkp(
        "Menjelang hari libur panjang, jumlah warga yang datang meningkat tajam. Anda …",
        [
          ["Mengusulkan penambahan petugas loket sementara", 5],
          ["Bekerja lebih cepat tanpa mengurangi ketelitian dan menunda waktu istirahat bila diperlukan", 4],
          ["Membatasi jumlah warga yang dilayani per hari dan meminta sisanya datang setelah libur", 2],
          ["Meminta warga bersabar", 3],
          ["Menutup layanan lebih awal", 1],
        ],
        "Lonjakan layanan diantisipasi dengan menambah kapasitas, bukan membatasi warga."
      ),
      // Jejaring kerja 7
      tkp(
        "Anda bertemu pegawai instansi lain yang ahli di bidang yang sedang dikerjakan unit Anda. Anda …",
        [
          ["Bertukar kontak dan menawarkan kerja sama", 5],
          ["Meminta bahan presentasinya untuk dipelajari unit saya tanpa melibatkannya lebih jauh", 3],
          ["Menyampaikan informasi tentang orang itu kepada atasan agar atasan yang menghubunginya", 4],
          ["Mengobrol sebentar lalu berpisah", 2],
          ["Tidak menghiraukannya", 1],
        ],
        "Jejaring dibangun dengan inisiatif menjalin hubungan dengan orang yang dapat saling membantu."
      ),
      tkp(
        "Tim lintas instansi yang Anda ikuti berbeda pendapat tentang target program. Anda …",
        [
          ["Mengusulkan target yang disusun dari data semua pihak", 5],
          ["Mendukung target yang diusulkan instansi saya agar kepentingan kantor terlindungi", 2],
          ["Mengikuti suara terbanyak", 4],
          ["Menyerahkan keputusan sepenuhnya kepada instansi yang memimpin tim lintas instansi itu", 3],
          ["Keluar dari tim", 1],
        ],
        "Kesepakatan berbasis data dari semua pihak menghasilkan target yang realistis dan didukung bersama."
      ),
      tkp(
        "Mitra kerja dari luar negeri berkunjung ke kantor Anda dan berbahasa Inggris, sedangkan kemampuan bahasa Inggris Anda terbatas. Anda …",
        [
          ["Tetap berkomunikasi semampunya dan dibantu penerjemah bila perlu", 5],
          ["Menghindari percakapan dan menyerahkan semua komunikasi kepada rekan yang lancar berbahasa Inggris", 2],
          ["Menyiapkan catatan istilah penting dalam bahasa Inggris sebelum pertemuan dimulai", 4],
          ["Berbicara dalam bahasa Indonesia saja", 1],
          ["Meminta rekan mendampingi saya selama kunjungan", 3],
        ],
        "Keterbatasan bahasa tidak menjadi alasan untuk menghindari mitra kerja."
      ),
      tkp(
        "Rekan dari instansi lain meminta Anda mengirim data yang sebenarnya sudah tersedia di situs resmi kantor. Anda …",
        [
          ["Mengirim tautannya dan menawarkan bantuan bila ada yang belum jelas", 5],
          ["Mengirim berkas data itu lewat surel", 4],
          ["Menyuruhnya mencari sendiri di situs resmi kantor karena datanya sudah tersedia untuk umum", 2],
          ["Mengabaikan permintaannya", 1],
          ["Menjelaskan letak data itu di situs kantor agar ia dapat mengunduhnya kapan saja", 3],
        ],
        "Respons terbaik memudahkan mitra sekaligus membuka kesempatan membantu lebih jauh."
      ),
      tkp(
        "Anda diminta mewakili kantor dalam acara jejaring, padahal pada hari itu ada pekerjaan rutin yang harus diselesaikan. Anda …",
        [
          ["Menghadiri acara itu dan mengatur agar pekerjaan rutin ditangani atau diselesaikan sebelumnya", 5],
          ["Menghadiri acara itu sebentar lalu kembali ke kantor", 3],
          ["Menolak karena pekerjaan rutin lebih penting", 2],
          ["Mengirim rekan lain tanpa memberi tahu atasan", 1],
          ["Meminta atasan mempertimbangkan wakil lain", 4],
        ],
        "Tugas mewakili kantor dijalankan dengan mengatur pekerjaan lain sebelumnya."
      ),
      tkp(
        "Sebuah instansi mitra meminta bantuan tenaga dari unit Anda untuk kegiatan mendadak, padahal unit Anda juga sibuk. Anda …",
        [
          ["Membicarakannya dengan atasan dan mencari bantuan yang masih memungkinkan", 5],
          ["Membantu sendiri sepulang kerja", 4],
          ["Menolak tanpa membicarakannya dengan atasan karena unit saya juga sedang menghadapi tenggat", 2],
          ["Mengirim rekan yang sedang tidak sibuk tanpa bertanya kepadanya lebih dulu", 3],
          ["Mengabaikan permintaan itu", 1],
        ],
        "Permintaan mitra ditimbang bersama atasan agar bantuan tetap diberikan tanpa mengorbankan tugas unit."
      ),
      tkp(
        "Anda mendapat informasi pelatihan gratis yang bermanfaat bagi pegawai instansi mitra. Anda …",
        [
          ["Membagikan informasinya kepada kontak di instansi mitra", 5],
          ["Mengikuti pelatihan itu sendiri lalu berbagi materinya kepada instansi mitra setelah selesai", 4],
          ["Menyimpan informasinya untuk unit saya saja agar kuotanya tidak habis", 1],
          ["Menunggu instansi mitra mengetahuinya sendiri", 2],
          ["Menyampaikannya bila mereka bertanya", 3],
        ],
        "Berbagi informasi yang bermanfaat memperkuat jejaring kerja."
      ),
      // Sosial budaya 8
      tkp(
        "Di kantor baru Anda, rekan-rekan terbiasa saling membantu urusan keluarga, misalnya saat ada yang menikah atau berduka. Anda …",
        [
          ["Ikut terlibat sesuai kemampuan saya", 5],
          ["Menyumbang uang tetapi tidak datang ke acara karena belum begitu mengenal keluarga rekan-rekan", 3],
          ["Mengamati dulu kebiasaan itu sebelum memutuskan ikut terlibat dalam kegiatan rekan-rekan", 4],
          ["Tidak ikut karena urusan keluarga adalah urusan pribadi", 2],
          ["Menyindir kebiasaan itu sebagai pemborosan", 1],
        ],
        "Ikut dalam kebiasaan saling membantu mempererat hubungan sosial di tempat kerja."
      ),
      tkp(
        "Seorang rekan dari daerah lain sering salah memahami candaan dalam bahasa daerah yang dipakai rekan-rekan. Anda …",
        [
          ["Menjelaskan maksud candaan itu dan mengajak rekan-rekan memakai bahasa yang dipahami semua", 5],
          ["Menjelaskan maksud candaan itu kepadanya setiap kali ia terlihat bingung", 4],
          ["Menyarankannya segera belajar bahasa daerah itu", 3],
          ["Membiarkannya karena lama-lama ia akan terbiasa", 2],
          ["Ikut menertawakan kebingungannya", 1],
        ],
        "Memakai bahasa yang dipahami semua orang membuat rekan pendatang tidak tersisih."
      ),
      tkp(
        "Warga desa tempat Anda bertugas menolak program kesehatan karena bertentangan dengan kepercayaan setempat. Anda …",
        [
          ["Berdialog dengan tokoh adat dan mencari cara menjalankan program yang dapat diterima warga", 5],
          ["Tetap menjalankan program sesuai jadwal karena program itu bermanfaat bagi kesehatan warga desa", 2],
          ["Melaporkan penolakan itu kepada atasan", 3],
          ["Menunda program sambil memberi penyuluhan", 4],
          ["Membatalkan program itu", 1],
        ],
        "Program berjalan baik bila melibatkan tokoh setempat dan menghormati budaya warga."
      ),
      tkp(
        "Tetangga Anda yang berbeda agama mengundang Anda ke acara syukuran di rumahnya. Anda …",
        [
          ["Datang dan memberi selamat", 5],
          ["Datang sebentar dan pulang sebelum doa dimulai", 4],
          ["Mengirim ucapan selamat lewat pesan singkat dan tidak datang ke acaranya karena berbeda keyakinan", 3],
          ["Tidak datang tanpa memberi kabar", 1],
          ["Menitipkan bingkisan lewat tetangga lain", 2],
        ],
        "Menghadiri undangan tetangga yang berbeda agama mempererat kerukunan."
      ),
      tkp(
        "Di lingkungan Anda, warga penyandang disabilitas jarang dilibatkan dalam kegiatan bersama. Anda …",
        [
          ["Mengusulkan agar kegiatan dirancang supaya mereka dapat ikut", 5],
          ["Mengajak mereka hadir di kegiatan berikutnya", 4],
          ["Menyediakan tugas yang tidak terlalu berat bagi mereka bila mereka ingin ikut kegiatan", 3],
          ["Membiarkannya karena khawatir kegiatan itu justru merepotkan dan melelahkan mereka", 2],
          ["Menganggap mereka tidak perlu dilibatkan", 1],
        ],
        "Kegiatan yang inklusif dirancang sejak awal agar semua warga dapat ikut."
      ),
      tkp(
        "Seorang rekan menyebarkan gosip tentang kehidupan pribadi rekan lain yang berasal dari daerah tertentu. Anda …",
        [
          ["Tidak menanggapi gosip itu dan mengingatkannya untuk berhenti", 5],
          ["Mendiamkan gosip itu", 4],
          ["Menceritakan gosip itu kepada rekan yang dibicarakan agar ia dapat membela diri", 2],
          ["Melaporkannya kepada atasan sebagai perilaku yang merusak suasana kerja", 3],
          ["Ikut menambahkan cerita", 1],
        ],
        "Respons terbaik menghentikan gosip tanpa memperluasnya."
      ),
      tkp(
        "Anda menjadi panitia peringatan hari kemerdekaan di lingkungan yang warganya beragam. Anda …",
        [
          ["Merancang lomba dan acara yang dapat diikuti semua kelompok warga", 5],
          ["Mengadakan acara yang sama seperti tahun lalu agar persiapannya mudah dan tidak memakan banyak waktu", 3],
          ["Mengikuti usulan warga yang paling aktif", 2],
          ["Membagikan angket kepada warga tentang acara yang mereka inginkan", 4],
          ["Menyerahkan semua urusan kepada ketua panitia", 1],
        ],
        "Peringatan bersama menjadi ajang persatuan bila dirancang untuk semua kelompok."
      ),
      tkp(
        "Seorang warga lanjut usia di lingkungan Anda sering bercerita panjang setiap kali bertemu. Anda …",
        [
          ["Mendengarkannya dengan sabar sebisa mungkin", 5],
          ["Mendengarkannya sebentar lalu berpamitan dengan sopan bila sedang terburu-buru", 4],
          ["Menghindari bertemu dengannya karena ceritanya sering diulang-ulang dan menyita waktu", 2],
          ["Menyarankan keluarganya lebih sering menemaninya", 3],
          ["Memotong ceritanya", 1],
        ],
        "Kesediaan mendengarkan orang tua adalah wujud kepedulian sosial."
      ),
      // Teknologi informasi dan komunikasi 7
      tkp(
        "Anda menerima telepon dari seseorang yang mengaku petugas TI dan meminta kode OTP akun kantor Anda. Anda …",
        [
          ["Tidak memberikan kode itu dan melaporkannya ke bagian TI resmi", 5],
          ["Menutup telepon", 4],
          ["Menanyakan nama dan unit kerjanya sebelum memutuskan memberikan kode itu", 2],
          ["Meminta rekan sebelah memastikan apakah penelepon itu memang petugas TI kantor", 3],
          ["Memberikan kodenya", 1],
        ],
        "Kode OTP tidak pernah diminta petugas resmi. Laporan ke bagian TI membantu memperingatkan pegawai lain."
      ),
      tkp(
        "Anda harus mengirim berkas berisi data pribadi warga kepada unit lain. Anda …",
        [
          ["Mengirimnya lewat sistem resmi kantor yang aman", 5],
          ["Mengirimnya lewat surel dinas dengan kata sandi pada berkas", 4],
          ["Mengirimnya lewat aplikasi pesan pribadi agar lebih cepat sampai ke unit yang membutuhkan", 2],
          ["Mencetak berkas itu dan mengantarkannya sendiri", 3],
          ["Mengunggahnya ke penyimpanan daring publik", 1],
        ],
        "Data pribadi dikirim lewat saluran resmi yang aman."
      ),
      tkp(
        "Kantor Anda meluncurkan aplikasi layanan baru, tetapi banyak warga mengeluhkan sering terjadi galat. Anda …",
        [
          ["Mencatat keluhan secara rinci dan meneruskannya kepada pengembang aplikasi", 5],
          ["Menyarankan warga memakai layanan manual sampai galat aplikasi itu diperbaiki", 4],
          ["Menjelaskan kepada warga bahwa aplikasi itu masih baru sehingga wajar bila masih ada kesalahan", 3],
          ["Meminta warga memasang ulang aplikasinya", 2],
          ["Mengabaikan keluhan itu", 1],
        ],
        "Keluhan teknis yang dicatat rinci membantu pengembang memperbaiki aplikasi."
      ),
      tkp(
        "Seorang rekan membagikan foto dokumen rahasia kantor di grup percakapan yang beranggotakan orang luar. Anda …",
        [
          ["Memintanya segera menghapus foto itu dan melaporkannya kepada atasan", 5],
          ["Memintanya menghapus foto itu", 4],
          ["Melaporkannya kepada atasan tanpa memberi tahu rekan itu agar ia tidak menghapus buktinya", 3],
          ["Menyimpan foto itu sebagai bukti", 1],
          ["Diam saja", 2],
        ],
        "Kebocoran dokumen rahasia dihentikan secepatnya dan dilaporkan agar dampaknya dapat ditangani."
      ),
      tkp(
        "Anda diminta memakai aplikasi kecerdasan buatan untuk membantu menyusun laporan. Anda …",
        [
          ["Memakainya dengan tetap memeriksa kebenaran isinya dan tidak memasukkan data rahasia", 5],
          ["Memakainya untuk menulis seluruh laporan dan mengirimkannya tanpa diperiksa", 1],
          ["Tidak memakainya karena khawatir hasilnya keliru", 3],
          ["Memakainya hanya untuk memperbaiki ejaan", 4],
          ["Memakainya dengan memasukkan semua data kantor agar hasilnya lebih lengkap dan akurat", 2],
        ],
        "Teknologi baru dimanfaatkan dengan bijak: hasilnya diperiksa dan data rahasia dilindungi."
      ),
      tkp(
        "Anda melihat situs resmi kantor menampilkan informasi layanan yang sudah kedaluwarsa. Anda …",
        [
          ["Memberi tahu pengelola situs disertai informasi yang benar", 5],
          ["Memberi tahu atasan", 4],
          ["Memberi tahu warga yang bertanya bahwa informasi di situs itu sudah tidak berlaku lagi", 3],
          ["Membiarkannya karena bukan tugas saya", 2],
          ["Mengunggah informasi yang benar di akun media sosial pribadi agar warga tidak salah", 1],
        ],
        "Informasi publik yang keliru diperbaiki pada sumbernya."
      ),
      tkp(
        "Seorang rekan meminta Anda memasang aplikasi bajakan di komputer kantor. Anda …",
        [
          ["Menolak dan menyarankan aplikasi resmi atau alternatif gratis yang sah", 5],
          ["Tidak mau memasangnya", 4],
          ["Memasangnya karena aplikasi resmi mahal dan kantor belum menyediakan anggaran untuk itu", 1],
          ["Menyarankannya meminta izin bagian TI", 3],
          ["Memasangnya di komputer rekan itu saja agar komputer saya sendiri tetap aman", 2],
        ],
        "Perangkat lunak bajakan melanggar hukum dan berisiko membawa perangkat lunak jahat."
      ),
      // Profesionalisme 8
      tkp(
        "Anda diminta menggantikan rekan yang cuti mendadak untuk memimpin rapat yang materinya belum Anda kuasai. Anda …",
        [
          ["Mempelajari materi secepatnya dan menghubungi rekan itu bila perlu", 5],
          ["Memimpin rapat dengan membacakan bahan yang sudah disiapkan rekan tanpa mempelajarinya", 2],
          ["Meminta rapat ditunda", 3],
          ["Meminta peserta rapat yang lebih paham membantu menjelaskan bagian yang belum saya kuasai", 4],
          ["Menolak menggantikan", 1],
        ],
        "Profesional bersiap secepat mungkin saat mendapat tugas mendadak."
      ),
      tkp(
        "Anda menerima kritik dari rekan bahwa laporan Anda sulit dibaca. Anda …",
        [
          ["Meminta contoh bagian yang sulit dan memperbaikinya", 5],
          ["Berterima kasih dan memperbaiki laporan berikutnya", 4],
          ["Menjelaskan bahwa laporan itu sudah sesuai format yang ditetapkan sehingga tidak perlu diubah", 2],
          ["Meminta rekan itu memperbaikinya sendiri", 1],
          ["Menanyakan pendapat rekan lain", 3],
        ],
        "Kritik ditanggapi dengan mencari tahu bagian yang perlu diperbaiki."
      ),
      tkp(
        "Rekan seunit meminta Anda menutupi kesalahannya dalam laporan keuangan agar tidak ketahuan atasan. Anda …",
        [
          ["Menolak dan mengajaknya melaporkan kesalahan itu kepada atasan", 5],
          ["Menolak menutupinya", 4],
          ["Membantunya memperbaiki kesalahan itu diam-diam agar laporan benar tanpa melibatkan atasan", 2],
          ["Menutupinya sekali ini saja", 1],
          ["Melaporkannya kepada atasan tanpa berbicara dengannya agar tidak terjadi perdebatan", 3],
        ],
        "Kesalahan dalam laporan keuangan harus dilaporkan terbuka, bukan ditutupi."
      ),
      tkp(
        "Pekerjaan Anda sudah selesai sebelum jam pulang. Anda …",
        [
          ["Menawarkan bantuan kepada rekan atau atasan", 5],
          ["Memeriksa ulang hasil pekerjaan saya", 4],
          ["Mempelajari hal baru yang berkaitan dengan tugas sambil menunggu jam pulang", 3],
          ["Pulang lebih awal karena pekerjaan saya sudah selesai dan tidak ada tugas tambahan", 1],
          ["Bermain gim di ponsel", 2],
        ],
        "Waktu kerja yang tersisa dimanfaatkan untuk membantu tim."
      ),
      tkp(
        "Anda ditawari hadiah oleh seorang warga setelah urusannya selesai sebagai tanda terima kasih. Anda …",
        [
          ["Menolak dengan sopan karena pelayanan itu sudah menjadi tugas saya", 5],
          ["Menerimanya lalu melaporkannya sebagai gratifikasi kepada unit pengendali", 4],
          ["Menerimanya karena urusannya sudah selesai sehingga tidak memengaruhi pelayanan", 1],
          ["Memintanya memberikan hadiah itu kepada kantor", 3],
          ["Menerimanya bila nilainya kecil", 2],
        ],
        "Pegawai tidak menerima pemberian terkait pelayanan. Bila terlanjur diterima, wajib dilaporkan sebagai gratifikasi."
      ),
      tkp(
        "Anda berbeda pendapat dengan atasan tentang cara menyelesaikan suatu tugas. Anda …",
        [
          ["Menyampaikan pendapat saya dengan data, lalu menjalankan keputusan akhir atasan", 5],
          ["Menjalankan cara atasan tanpa menyampaikan pendapat", 3],
          ["Menyampaikan pendapat saya kepada rekan-rekan agar mereka mendukung saya di depan atasan", 2],
          ["Menjalankan cara saya sendiri diam-diam", 1],
          ["Menulis pendapat saya dalam catatan kepada atasan", 4],
        ],
        "Profesional berani menyampaikan pendapat secara terbuka dan tetap menghormati keputusan pimpinan."
      ),
      tkp(
        "Anda diberi tanggung jawab mengelola barang inventaris kantor dan menemukan beberapa barang hilang. Anda …",
        [
          ["Melaporkannya kepada atasan dan menelusuri penyebabnya", 5],
          ["Menelusuri sendiri dulu sebelum melapor kepada atasan agar tidak menimbulkan keributan", 4],
          ["Mengganti barang itu dengan uang sendiri agar catatan inventaris tetap lengkap", 2],
          ["Mencatat barang itu sebagai rusak", 1],
          ["Membiarkannya sampai ada pemeriksaan", 3],
        ],
        "Kehilangan aset dilaporkan dengan jujur dan ditelusuri penyebabnya."
      ),
      tkp(
        "Tenggat tugas Anda bersamaan dengan acara keluarga yang penting. Anda …",
        [
          ["Merencanakan pekerjaan agar selesai sebelum acara", 5],
          ["Meminta keringanan tenggat kepada atasan disertai alasan dan rencana penyelesaian", 4],
          ["Meminta rekan menyelesaikan sisa tugas saya", 3],
          ["Mengumpulkan tugas yang belum selesai dengan hasil seadanya agar tetap tepat waktu", 2],
          ["Tidak datang ke kantor tanpa izin", 1],
        ],
        "Perencanaan yang baik membuat tanggung jawab kerja dan keluarga sama-sama terpenuhi."
      ),
      // Anti-radikalisme 7
      tkp(
        "Seorang teman mengirim video ceramah yang mengajak menolak pemilu karena dianggap bertentangan dengan ajaran agama. Anda …",
        [
          ["Tidak menyebarkannya dan menjelaskan kepada teman bahwa pemilu adalah cara sah memilih pemimpin", 5],
          ["Menghapus video itu", 4],
          ["Menonton sampai habis lalu membagikannya ke grup diskusi agar dapat diperdebatkan bersama", 2],
          ["Tidak ikut memilih", 1],
          ["Menanyakan pendapat tokoh agama", 3],
        ],
        "Ajakan menolak sistem demokrasi tidak disebarkan, dan orang yang mengirimnya diluruskan."
      ),
      tkp(
        "Seorang pegawai baru menolak berjabat tangan dan duduk bersama rekan yang berbeda keyakinan. Anda …",
        [
          ["Mengajaknya berbicara tentang pentingnya kebersamaan di tempat kerja", 5],
          ["Membiarkannya karena itu keyakinannya", 3],
          ["Melaporkannya kepada atasan", 4],
          ["Menjauhinya sebagaimana ia menjauhi rekan-rekan yang berbeda keyakinan dengannya", 2],
          ["Menyindirnya di depan rekan-rekan", 1],
        ],
        "Sikap eksklusif di tempat kerja didekati dengan dialog sebelum menjadi masalah yang lebih besar."
      ),
      tkp(
        "Anda menemukan selebaran yang mengajak warga bergabung dengan kelompok yang ingin mengganti dasar negara. Anda …",
        [
          ["Mengamankan selebaran itu dan melaporkannya kepada aparat", 5],
          ["Membuang selebaran itu", 4],
          ["Membagikan foto selebaran itu ke media sosial agar warga lain ikut waspada", 2],
          ["Membawanya pulang untuk dibaca lebih lanjut agar tahu isi ajakan mereka", 1],
          ["Memberi tahu ketua RT", 3],
        ],
        "Propaganda anti-Pancasila dilaporkan kepada aparat, bukan disebarkan lebih luas."
      ),
      tkp(
        "Seorang remaja di lingkungan Anda tampak tertarik pada video perang dan mulai berbicara tentang jihad dengan kekerasan. Anda …",
        [
          ["Mengajaknya berbicara dan memberi tahu orang tuanya serta tokoh agama setempat", 5],
          ["Memberi tahu orang tuanya", 4],
          ["Melarangnya bergaul dengan anak-anak lain di lingkungan agar tidak memengaruhi mereka", 2],
          ["Melaporkannya ke polisi tanpa berbicara dengan siapa pun", 3],
          ["Membiarkannya", 1],
        ],
        "Pencegahan radikalisme pada remaja melibatkan dialog, keluarga, dan tokoh agama."
      ),
      tkp(
        "Di media sosial, Anda melihat unggahan yang membenarkan aksi teror sebagai pembalasan. Anda …",
        [
          ["Melaporkan unggahan itu ke platform", 5],
          ["Membalas unggahan itu dengan penjelasan bahwa aksi teror tidak dapat dibenarkan dengan alasan apa pun", 4],
          ["Membagikannya dengan kecaman", 2],
          ["Menyukai unggahan itu", 1],
          ["Mengabaikannya", 3],
        ],
        "Melaporkan konten yang membenarkan teror memutus penyebarannya."
      ),
      tkp(
        "Seorang rekan menyarankan agar kantor hanya merekrut pegawai dari satu golongan agama. Anda …",
        [
          ["Menjelaskan bahwa rekrutmen ASN terbuka bagi semua warga tanpa diskriminasi", 5],
          ["Tidak menanggapinya", 3],
          ["Menyetujuinya agar suasana kantor lebih seragam", 1],
          ["Melaporkan usulnya kepada atasan agar ia ditegur karena menyampaikan usul yang diskriminatif", 4],
          ["Berdebat keras dengannya", 2],
        ],
        "Rekrutmen ASN berdasarkan sistem merit tanpa membedakan agama."
      ),
      tkp(
        "Anda diminta menjadi narasumber di sekolah tentang bahaya radikalisme. Anda …",
        [
          ["Menyiapkan materi yang dekat dengan kehidupan siswa dan membuka sesi tanya jawab", 5],
          ["Menyampaikan materi dari buku pedoman apa adanya", 3],
          ["Menyiapkan materi berisi daftar kelompok yang harus dijauhi siswa agar mereka lebih waspada", 2],
          ["Menolak karena bukan ahlinya", 1],
          ["Menyiapkan materi bersama guru sekolah itu", 4],
        ],
        "Materi pencegahan yang dekat dengan siswa dan membuka dialog lebih efektif daripada daftar larangan."
      ),
    ]),
  ],
};
