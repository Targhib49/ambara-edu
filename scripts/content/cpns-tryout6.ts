/**
 * CPNS course, Bab 13: Tryout SKD 6. Same blueprint as Tryout 1 (see the
 * header of cpns-bab13.ts): TWK 30, TIU 35, TKP 45, 100 minutes. Grid figures
 * are rule-checked by cpns-grid.ts; numeric keys are computed in code.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { analogy, b3, move, oddSym, oddTurn, series, T3, T4, SERIES } from "./cpns-grid";
import { fig, mc, num, pct, qc, rp, tag, tkp, type CpnsTest } from "./cpns-types";

const half = (angle: number): Shape[] => [{ t: "half", angle }];

export const TRYOUT6: CpnsTest = {
  title: "Tryout SKD 6",
  minutes: 100,
  maxAttempts: 2,
  passMin: { TWK: 65, TIU: 80, TKP: 166 },
  questions: [
    // ------------------------------------------------------------ TWK 30
    ...tag("TWK", [
      // Pancasila 5
      mc(
        "Susunan sila-sila Pancasila disebut hierarkis piramidal. Artinya …",
        "sila yang di atas mendasari dan menjiwai sila-sila di bawahnya",
        [
          "setiap sila berdiri sendiri dan tidak saling berkaitan",
          "sila kelima paling penting karena menjadi tujuan akhir",
          "urutan sila boleh diubah sesuai kebutuhan zaman",
          "hanya sila pertama yang wajib diamalkan",
        ],
        "Dalam susunan hierarkis piramidal, sila pertama mendasari sila kedua sampai kelima, dan setiap sila menjiwai sila sesudahnya."
      ),
      mc(
        "Pemerintah menerapkan kebijakan satu harga BBM sehingga warga di pedalaman Papua membayar harga yang sama dengan warga di Jawa. Kebijakan ini paling mencerminkan sila …",
        "kelima",
        ["kedua", "ketiga", "keempat", "pertama"],
        "Pemerataan akses dan harga bagi seluruh wilayah adalah wujud keadilan sosial bagi seluruh rakyat Indonesia."
      ),
      mc(
        "Seorang siswa tidak makan dan minum di depan teman yang sedang berpuasa sebagai bentuk penghormatan. Sikap ini terutama mencerminkan sila …",
        "pertama",
        ["kedua", "ketiga", "keempat", "kelima"],
        "Menghormati teman yang menjalankan ibadah agamanya adalah wujud toleransi dalam sila Ketuhanan Yang Maha Esa."
      ),
      mc(
        "Rumusan Pancasila sebagai dasar negara tercantum dalam Pembukaan UUD NRI Tahun 1945 alinea …",
        "keempat",
        ["pertama", "kedua", "ketiga", "kelima"],
        "Alinea keempat memuat tujuan negara dan dasar negara. Pembukaan hanya terdiri atas empat alinea."
      ),
      mc(
        "Ideologi yang menempatkan kebebasan individu di atas segalanya dan membatasi campur tangan negara disebut …",
        "liberalisme",
        ["komunisme", "sosialisme", "fasisme", "nasionalisme"],
        "Liberalisme mengutamakan kebebasan individu. Pancasila menyeimbangkan kepentingan individu dan masyarakat."
      ),
      // UUD 1945 & lembaga negara 9
      mc(
        "Menurut Pasal 4 ayat (1) UUD NRI Tahun 1945, Presiden memegang …",
        "kekuasaan pemerintahan menurut Undang-Undang Dasar",
        ["kekuasaan membentuk undang-undang", "kekuasaan kehakiman tertinggi", "kekuasaan mengubah Undang-Undang Dasar", "kekuasaan memeriksa keuangan negara"],
        "Presiden memegang kekuasaan pemerintahan (eksekutif). Kekuasaan membentuk UU dipegang DPR dan mengubah UUD adalah wewenang MPR."
      ),
      mc(
        "Sebelum memangku jabatannya, Presiden dan Wakil Presiden bersumpah menurut agama atau berjanji dengan sungguh-sungguh di hadapan …",
        "MPR atau DPR",
        ["Mahkamah Agung", "Mahkamah Konstitusi", "DPD", "Ketua Komisi Pemilihan Umum"],
        "Pasal 9 ayat (1). Bila MPR atau DPR tidak dapat bersidang, sumpah diucapkan di hadapan pimpinan MPR dengan disaksikan pimpinan MA (ayat 2)."
      ),
      mc(
        "Menurut Pasal 12 UUD NRI Tahun 1945, keadaan bahaya dinyatakan oleh …",
        "Presiden",
        ["Panglima TNI", "DPR", "MPR", "Kepala Kepolisian RI"],
        "Pasal 12: Presiden menyatakan keadaan bahaya. Syarat dan akibatnya ditetapkan dengan undang-undang."
      ),
      mc(
        "Dewan yang dibentuk Presiden untuk memberikan nasihat dan pertimbangan kepada Presiden sesuai Pasal 16 UUD NRI Tahun 1945 adalah …",
        "Dewan Pertimbangan Presiden",
        ["Dewan Pertimbangan Agung", "Dewan Ketahanan Nasional", "Kantor Staf Presiden", "Dewan Perwakilan Daerah"],
        "Setelah amandemen, DPA dihapus dan Presiden membentuk dewan pertimbangan yang kini disebut Wantimpres."
      ),
      mc(
        "Hak anggota DPR untuk mengajukan usul rancangan undang-undang diatur dalam UUD NRI Tahun 1945 …",
        "Pasal 21",
        ["Pasal 19", "Pasal 20A ayat (1)", "Pasal 22", "Pasal 22A"],
        "Pasal 21: Anggota DPR berhak mengajukan usul rancangan undang-undang. Pasal 20A ayat (1) tentang fungsi legislasi, anggaran, dan pengawasan DPR."
      ),
      mc(
        "Anggota Badan Pemeriksa Keuangan dipilih oleh DPR dengan memperhatikan pertimbangan …",
        "DPD, dan diresmikan oleh Presiden",
        ["Presiden, dan dilantik oleh MPR", "Mahkamah Agung, dan diresmikan oleh Presiden", "Menteri Keuangan, dan dilantik oleh DPR", "Komisi Yudisial, dan diresmikan oleh DPR"],
        "Pasal 23F ayat (1): anggota BPK dipilih DPR dengan memperhatikan pertimbangan DPD dan diresmikan oleh Presiden."
      ),
      mc(
        "Hak setiap orang untuk berkomunikasi dan memperoleh informasi dijamin dalam UUD NRI Tahun 1945 …",
        "Pasal 28F",
        ["Pasal 28C ayat (2)", "Pasal 28E ayat (1)", "Pasal 28G ayat (2)", "Pasal 28I ayat (4)"],
        "Pasal 28F menjamin hak berkomunikasi dan memperoleh, mencari, menyimpan, mengolah, serta menyampaikan informasi."
      ),
      mc(
        "Usul perubahan pasal-pasal UUD dapat diagendakan dalam sidang MPR apabila diajukan oleh sekurang-kurangnya …",
        "1/3 dari jumlah anggota MPR",
        ["1/2 dari jumlah anggota MPR", "2/3 dari jumlah anggota MPR", "1/3 dari jumlah anggota DPR", "seluruh fraksi di DPR"],
        "Pasal 37 ayat (1). Sidang untuk mengubah UUD harus dihadiri sekurang-kurangnya 2/3 anggota MPR (ayat 3), dan putusannya disetujui sekurang-kurangnya 50% ditambah satu anggota (ayat 4)."
      ),
      mc(
        "Menurut Pasal 18 ayat (4) UUD NRI Tahun 1945, gubernur, bupati, dan wali kota sebagai kepala pemerintah daerah dipilih …",
        "secara demokratis",
        ["oleh Presiden", "oleh Menteri Dalam Negeri", "oleh DPR", "secara turun-temurun"],
        "Pasal 18 ayat (4) menyebut kepala daerah dipilih secara demokratis. Saat ini pelaksanaannya melalui pemilihan langsung oleh rakyat."
      ),
      // NKRI & wawasan nusantara 4
      mc(
        "Provinsi Bali termasuk dalam zona waktu …",
        "Waktu Indonesia Tengah",
        ["Waktu Indonesia Barat", "Waktu Indonesia Timur", "Waktu Indonesia Barat dan Tengah", "Greenwich Mean Time"],
        "Bali, Nusa Tenggara, Sulawesi, serta Kalimantan Selatan, Timur, dan Utara berada di zona WITA (UTC+8)."
      ),
      mc(
        "Selat tersibuk di wilayah Indonesia yang menjadi jalur pelayaran internasional antara Samudra Hindia dan Laut Cina Selatan adalah …",
        "Selat Malaka",
        ["Selat Sunda", "Selat Bali", "Selat Makassar", "Selat Karimata"],
        "Selat Malaka di antara Sumatra dan Semenanjung Malaya adalah salah satu jalur pelayaran tersibuk di dunia."
      ),
      mc(
        "Dalam program pembangunan, singkatan daerah 3T adalah …",
        "terdepan, terluar, dan tertinggal",
        ["terpencil, terisolasi, dan terlantar", "tertinggal, terpencil, dan terbelakang", "terluar, terdalam, dan terjauh", "terdepan, terbuka, dan terpadu"],
        "Daerah 3T adalah daerah terdepan, terluar, dan tertinggal, yang mendapat perhatian khusus dalam pemerataan pembangunan."
      ),
      mc(
        "Provinsi yang gubernurnya ditetapkan dari Sultan yang bertakhta, bukan dipilih melalui pemilihan, adalah …",
        "Daerah Istimewa Yogyakarta",
        ["Aceh", "DKI Jakarta", "Papua", "Jawa Tengah"],
        "Menurut UU No. 13 Tahun 2012 tentang Keistimewaan DIY, Gubernur DIY adalah Sultan Hamengku Buwono yang bertakhta."
      ),
      // Sejarah kebangsaan 3
      mc(
        "Teks proklamasi kemerdekaan dibacakan pada 17 Agustus 1945 di …",
        "Jalan Pegangsaan Timur 56, Jakarta",
        ["Lapangan Ikada, Jakarta", "rumah Laksamana Maeda", "Gedung Joang 45, Jakarta", "Rengasdengklok"],
        "Proklamasi dibacakan di kediaman Soekarno di Jalan Pegangsaan Timur 56. Rapat Raksasa di Lapangan Ikada baru diadakan pada 19 September 1945."
      ),
      mc(
        "Dekrit Presiden 5 Juli 1959 berisi, antara lain, …",
        "pembubaran Konstituante dan berlakunya kembali UUD 1945",
        ["pembentukan Republik Indonesia Serikat", "pengakuan kedaulatan oleh Belanda", "pemberlakuan UUDS 1950", "pembubaran Partai Komunis Indonesia"],
        "Dekrit 5 Juli 1959 membubarkan Konstituante, memberlakukan kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta membentuk MPRS dan DPAS."
      ),
      mc(
        "Pendiri Taman Siswa yang hari lahirnya diperingati sebagai Hari Pendidikan Nasional adalah …",
        "Ki Hajar Dewantara",
        ["K.H. Ahmad Dahlan", "R.A. Kartini", "Dewi Sartika", "dr. Soetomo"],
        "Ki Hajar Dewantara mendirikan Taman Siswa pada 1922. Hari lahirnya, 2 Mei, diperingati sebagai Hari Pendidikan Nasional."
      ),
      // Bahasa negara 3
      mc("Penulisan nama bulan atau hari yang baku adalah …", "Februari", ["Pebruari", "Nopember", "Jum'at", "Rabo"], "Bentuk bakunya: Februari, November, Jumat, dan Rabu."),
      mc(
        "Kalimat yang penulisan bilangannya benar adalah …",
        "Ia membeli tiga ekor kambing.",
        ["Ia membeli 3 ekor kambing.", "3 ekor kambing dibelinya kemarin.", "Ia membeli kambing 3 ekor-nya.", "Ia membeli ketiga ekor kambing."],
        "Bilangan yang dapat dinyatakan dengan satu atau dua kata ditulis dengan huruf dalam kalimat, dan bilangan di awal kalimat tidak ditulis dengan angka."
      ),
      mc(
        "Penulisan kata serapan yang benar adalah …",
        "standardisasi",
        ["standarisasi", "kwalitas", "frekwensi", "analisa"],
        "Bentuk bakunya: standardisasi, kualitas, frekuensi, dan analisis."
      ),
      // Nasionalisme, integritas, bela negara 6
      mc(
        "Salah satu fungsi ASN menurut undang-undang tentang Aparatur Sipil Negara adalah …",
        "perekat dan pemersatu bangsa",
        ["pembentuk undang-undang", "pengawas pelaksanaan pemilu", "penegak hukum pidana", "pengawal kepentingan partai pemenang pemilu"],
        "ASN berfungsi sebagai pelaksana kebijakan publik, pelayan publik, serta perekat dan pemersatu bangsa."
      ),
      mc(
        "Seorang pegawai diminta menaikkan angka capaian dalam laporan kinerja agar unitnya mendapat penghargaan. Sikap yang mencerminkan integritas adalah …",
        "menolak dan tetap melaporkan angka capaian yang sebenarnya",
        [
          "menaikkan angkanya sedikit agar tidak mencolok",
          "menaikkan angkanya karena penghargaan itu untuk kebaikan unit",
          "menyerahkan penyusunan laporan kepada rekan lain",
          "menaikkan angkanya lalu memperbaikinya tahun depan",
        ],
        "Memanipulasi data kinerja adalah ketidakjujuran, berapa pun besarnya dan apa pun tujuannya."
      ),
      mc(
        "Bentuk bela negara yang paling sesuai bagi tenaga kesehatan saat terjadi wabah adalah …",
        "tetap melayani pasien sesuai profesinya dengan menaati protokol kesehatan",
        ["mendaftar menjadi anggota TNI", "meninggalkan tugas demi keselamatan diri", "menyebarkan informasi wabah yang belum pasti", "menolak merawat pasien dari daerah lain"],
        "Bela negara dilakukan sesuai profesi. Bagi tenaga kesehatan, wujudnya antara lain tetap menjalankan tugas pelayanan saat dibutuhkan."
      ),
      mc(
        "Contoh ancaman nonmiliter di bidang ideologi adalah …",
        "penyebaran paham yang ingin mengganti Pancasila sebagai dasar negara",
        ["krisis moneter yang melemahkan rupiah", "pencurian ikan oleh kapal asing", "wabah penyakit menular", "kebakaran hutan yang meluas"],
        "Ancaman ideologi menyasar dasar negara. Pilihan lain adalah ancaman di bidang ekonomi, sumber daya alam, kesehatan, dan lingkungan."
      ),
      mc(
        "Cara yang paling tepat bagi generasi muda untuk menghargai jasa para pahlawan adalah …",
        "mengisi kemerdekaan dengan berprestasi dan berkarya sesuai bidang masing-masing",
        ["mengikuti upacara bendera setiap tahun saja", "menghafal nama semua pahlawan nasional", "mengunjungi makam pahlawan hanya pada hari besar", "membenci bangsa yang pernah menjajah"],
        "Menghargai pahlawan paling bermakna bila diwujudkan dengan melanjutkan perjuangan mereka lewat karya nyata."
      ),
      mc(
        "Seorang ASN memakai informasi rencana pembangunan jalan yang belum diumumkan untuk membeli tanah di lokasi itu. Tindakan ini termasuk …",
        "penyalahgunaan informasi jabatan untuk keuntungan pribadi",
        ["investasi pribadi yang sah", "bentuk kepedulian pada pembangunan daerah", "pemanfaatan peluang usaha yang wajar", "tindakan yang dibenarkan selama memakai uang sendiri"],
        "Informasi yang diperoleh karena jabatan tidak boleh dipakai untuk keuntungan pribadi; ini termasuk konflik kepentingan dan melanggar kode etik ASN."
      ),
    ]),
    // ------------------------------------------------------------ TIU 35
    ...tag("TIU", [
      // Verbal: analogi 4
      mc("GUNUNG : TINGGI = JURANG : …", "DALAM", ["CURAM", "LEMBAH", "BATU", "LEBAR"], "Sifat utama gunung adalah tinggi; sifat utama jurang adalah dalam."),
      mc("AYAM : BERKOKOK = KUCING : …", "MENGEONG", ["MENCAKAR", "MENGGONGGONG", "BERKUKURUYUK", "MELOMPAT"], "Berkokok adalah suara ayam; mengeong adalah suara kucing. Menggonggong suara anjing."),
      mc("LAMPU : GELAP = OBAT : …", "SAKIT", ["DOKTER", "PIL", "SEHAT", "APOTEK"], "Lampu dipakai untuk mengatasi gelap; obat dipakai untuk mengatasi sakit."),
      mc(
        "Pasangan kata yang hubungannya sama dengan PISAU : TAJAM adalah …",
        "KAPAS : LEMBUT",
        ["BATU : KERIKIL", "API : ASAP", "GULA : SEMUT", "ES : AIR"],
        "Tajam adalah sifat pisau; lembut adalah sifat kapas. Pasangan lain menyatakan ukuran, akibat, daya tarik, atau perubahan wujud."
      ),
      // Silogisme 3
      mc(
        "Jika jalan tol dibuka, waktu tempuh berkurang. Jika waktu tempuh berkurang, biaya logistik turun. Ternyata biaya logistik tidak turun. Kesimpulan yang tepat adalah …",
        "Jalan tol tidak dibuka",
        ["Jalan tol dibuka", "Waktu tempuh berkurang", "Biaya logistik naik", "Jalan tol dibuka tetapi waktu tempuh tidak berkurang"],
        "Dari kedua premis: jika tol dibuka, biaya logistik turun. Biaya tidak turun, jadi tol tidak dibuka (modus tollens)."
      ),
      mc(
        "Tidak ada perokok yang boleh menjadi atlet pelatnas. Semua anggota klub X adalah perokok. Kesimpulan yang tepat adalah …",
        "Tidak ada anggota klub X yang boleh menjadi atlet pelatnas",
        [
          "Sebagian anggota klub X boleh menjadi atlet pelatnas",
          "Semua perokok adalah anggota klub X",
          "Sebagian atlet pelatnas adalah anggota klub X",
          "Sebagian perokok boleh menjadi atlet pelatnas",
        ],
        "Setiap anggota klub X adalah perokok, dan tidak ada perokok yang boleh menjadi atlet pelatnas."
      ),
      mc(
        "Kegiatan pelatihan diadakan hanya jika pesertanya lebih dari 20 orang. Ternyata pelatihan itu diadakan. Kesimpulan yang tepat adalah …",
        "Peserta pelatihan lebih dari 20 orang",
        ["Peserta pelatihan tepat 20 orang", "Peserta pelatihan kurang dari 20 orang", "Pelatihan diadakan dua kali", "Tidak dapat disimpulkan"],
        "\"p hanya jika q\" berarti jika p maka q. Pelatihan diadakan, jadi pesertanya lebih dari 20 orang."
      ),
      // Analitis 3
      mc(
        "Budi berjalan 5 km ke utara, kemudian 3 km ke timur, lalu 1 km ke selatan. Jarak Budi dari titik awal sekarang adalah …",
        "5 km",
        ["9 km", "7 km", "4 km", "6 km"],
        "Posisi akhir: 4 km ke utara dan 3 km ke timur dari titik awal. Jaraknya √(4² + 3²) = 5 km."
      ),
      mc(
        "P, Q, R, dan S duduk berjajar menghadap ke depan. S duduk di ujung kanan. Q duduk tepat di sebelah kanan R. P tidak duduk di ujung. Siapa yang duduk di ujung kiri?",
        "R",
        ["P", "Q", "S", "Tidak dapat ditentukan"],
        "S di kursi 4, jadi P di kursi 2 atau 3. Jika R–Q di kursi 2–3, P harus di kursi 1, padahal P tidak di ujung. Maka R di kursi 1, Q di kursi 2, dan P di kursi 3."
      ),
      mc(
        "Sebuah pesawat berangkat dari Jakarta pukul 08.00 WIB dan terbang selama 3 jam ke Jayapura. Pesawat tiba di Jayapura pukul … waktu setempat",
        "13.00 WIT",
        ["11.00 WIT", "12.00 WIT", "10.00 WIT", "14.00 WIT"],
        "Tiba pukul 11.00 WIB. WIT dua jam lebih cepat daripada WIB, jadi waktu setempat pukul 13.00 WIT."
      ),
      // Numerik: berhitung 4
      num("Hasil 999 × 12 adalah …", 999 * 12, [11888, 12988, 11998, 10988], "999 × 12 = 1.000 × 12 − 12 = 12.000 − 12 = 11.988."),
      num("Hasil 4,8 ÷ 0,06 adalah …", 4.8 / 0.06, [8, 0.8, 800, 18], "4,8 ÷ 0,06 = 480 ÷ 6 = 80."),
      num("Hasil 3/5 + 0,15 + 25% adalah …", 0.6 + 0.15 + 0.25, [0.9, 1.1, 0.75, 1.25], "3/5 = 0,6 dan 25% = 0,25. Jumlahnya 0,6 + 0,15 + 0,25 = 1."),
      num("Hasil (−3)² − (−2)³ adalah …", 9 + 8, [1, -17, 5, 13], "(−3)² = 9 dan (−2)³ = −8. Jadi 9 − (−8) = 17."),
      // Deret 4
      num("Suku berikutnya dari deret 1, 5, 14, 30, 55, … adalah …", 55 + 36, [80, 86, 100, 81], "Selisihnya bilangan kuadrat: 4, 9, 16, 25, lalu 36. 55 + 36 = 91."),
      num("Suku berikutnya dari deret 6, 11, 21, 41, … adalah …", 41 * 2 - 1, [71, 82, 61, 80], "Setiap suku dikali 2 lalu dikurangi 1: 41 × 2 − 1 = 81."),
      num("Suku berikutnya dari deret 2, 3, 6, 18, 108, … adalah …", 18 * 108, [648, 216, 1296, 324], "Setiap suku adalah hasil kali dua suku sebelumnya: 2 × 3 = 6, 3 × 6 = 18, 6 × 18 = 108, lalu 18 × 108 = 1.944."),
      num("Suku berikutnya dari deret 50, 45, 47, 42, 44, … adalah …", 44 - 5, [46, 37, 41, 40], "Polanya bergantian −5 lalu +2: 50 → 45 → 47 → 42 → 44 → 39."),
      // Perbandingan kuantitatif 3
      qc("x = 2/3 dari 45 dan y = 3/4 dari 40. Hubungan x dan y adalah …", [(2 / 3) * 45], [(3 / 4) * 40], "x = 30 dan y = 30, jadi x = y."),
      qc("x = √50 dan y = 7. Hubungan x dan y adalah …", [Math.sqrt(50)], [7], "7 = √49, dan √50 > √49, jadi x > y."),
      qc("x adalah harga 3 pensil yang masing-masing seharga Rp2.500, dan y = Rp8.000. Hubungan x dan y adalah …", [3 * 2500], [8000], "x = Rp7.500, jadi x < y."),
      // Soal cerita 4
      mc(
        "Mobil A berangkat pukul 08.00 dengan kecepatan 60 km/jam. Mobil B berangkat dari tempat yang sama pukul 09.00 dengan kecepatan 80 km/jam melalui jalan yang sama. Mobil B menyusul mobil A pada pukul …",
        "12.00",
        ["11.00", "11.30", "12.30", "13.00"],
        "Saat B berangkat, A sudah 60 km di depan. Selisih kecepatan 20 km/jam, jadi B menyusul setelah 60 ÷ 20 = 3 jam, yaitu pukul 12.00."
      ),
      num(
        "Seorang pedagang membeli 40 kg beras seharga Rp480.000. Sebanyak 25 kg dijual Rp14.000 per kg dan sisanya Rp11.000 per kg. Keuntungannya adalah …",
        25 * 14000 + 15 * 11000 - 480000,
        [30000, 40000, 45000, 25000],
        "Penjualan: 25 × 14.000 = 350.000 dan 15 × 11.000 = 165.000, total 515.000. Keuntungan 515.000 − 480.000 = 35.000.",
        { format: rp }
      ),
      num(
        "Pipa A dapat mengisi sebuah kolam hingga penuh dalam 6 jam, sedangkan pipa B dapat mengosongkan kolam yang penuh dalam 9 jam. Jika kolam kosong dan kedua pipa dibuka bersamaan, kolam akan penuh dalam … jam",
        1 / (1 / 6 - 1 / 9),
        [15, 3.6, 12, 7.5],
        "Setiap jam kolam bertambah 1/6 − 1/9 = 3/18 − 2/18 = 1/18 bagian. Jadi kolam penuh dalam 18 jam."
      ),
      num(
        "Dari 200 peserta seleksi, 60% laki-laki. Sebanyak 25% peserta laki-laki dan 40% peserta perempuan lulus. Persentase seluruh peserta yang lulus adalah …",
        (0.6 * 0.25 + 0.4 * 0.4) * 100,
        [32.5, 65, 30, 35],
        "Laki-laki lulus 25% × 120 = 30 orang, perempuan lulus 40% × 80 = 32 orang. Jumlahnya 62 dari 200 = 31%. Merata-ratakan 25% dan 40% (32,5%) keliru karena jumlah kelompoknya berbeda.",
        { format: pct }
      ),
      // Figural 10: series 6, analogy 2, odd 2
      series([0, 1, 2], move(b3, 1), 4, "Ketiga kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid."),
      series([0, 6, 8, 5], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah."),
      series([1, 5, 6], T3.r3, 3, "Pola diputar 90° berlawanan arah jarum jam setiap langkah."),
      series([0, 1, 4, 9], T4.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah.", 4),
      series([15], move(T4.all, -1), 5, "Kotak hitam mundur satu kotak dalam urutan membaca: dari kanan ke kiri, lalu naik ke ujung kanan baris di atasnya.", 4),
      fig(
        SERIES,
        stripFile([half(180), half(135), half(90), half(45)]),
        cellFile(half(0)),
        [cellFile(half(315)), cellFile(half(90)), cellFile(half(180)), cellFile(half(45))],
        "Bagian hitam lingkaran berputar 45° berlawanan arah jarum jam setiap langkah: dari bawah, kanan bawah, kanan, kanan atas, lalu ke atas."
      ),
      analogy([0, 5, 6, 7], [1, 2, 3, 8], 4),
      analogy([0, 3, 5, 9, 14], [2, 6, 7, 8, 12], 2, 4),
      oddTurn([0, 2, 3, 4], 2),
      oddSym([[0, 2, 6, 8], [1, 3, 5, 7], [0, 4, 8, 2], [3, 4, 5, 1]], [0, 1, 4, 6]),
    ]),
    // ------------------------------------------------------------ TKP 45
    ...tag("TKP", [
      // Pelayanan publik 8
      tkp(
        "Seorang warga meminta Anda menjelaskan alasan permohonannya ditolak, padahal keputusan itu dibuat oleh pejabat lain. Anda …",
        [
          ["Menjelaskan alasan yang tercatat di sistem dan cara mengajukan keberatan", 5],
          ["Memintanya menemui pejabat yang membuat keputusan itu secara langsung di ruangannya", 3],
          ["Mengatakan bahwa saya tidak tahu alasannya", 2],
          ["Mencatat pertanyaannya dan berjanji menyampaikan jawaban setelah bertanya kepada pejabat itu", 4],
          ["Menyarankannya mengajukan permohonan baru tanpa mengetahui alasannya", 1],
        ],
        "Warga berhak tahu alasan keputusan dan jalur keberatannya. Petugas mana pun yang melayani dapat membantu menjelaskannya."
      ),
      tkp(
        "Seorang warga datang mengurus layanan pada jam istirahat siang, ketika loket sedang tutup. Anda sedang makan di meja kerja. Anda …",
        [
          ["Menyapanya dan menjelaskan jam buka kembali, atau melayaninya bila jadwal layanan memang tetap buka", 5],
          ["Melayaninya walaupun sedang makan", 4],
          ["Memintanya menunggu tanpa penjelasan sampai loket buka kembali setelah jam istirahat", 2],
          ["Menunjuk papan jam layanan", 3],
          ["Pura-pura tidak melihatnya", 1],
        ],
        "Warga diberi kejelasan dan dilayani sesuai jadwal layanan yang berlaku."
      ),
      tkp(
        "Seorang warga memberikan nilai buruk dalam survei kepuasan dengan komentar yang menurut Anda tidak adil. Anda …",
        [
          ["Menjadikannya bahan evaluasi", 5],
          ["Menjelaskan kepada atasan bahwa komentar itu tidak sesuai dengan kenyataan pelayanan yang saya berikan", 2],
          ["Membandingkannya dengan komentar warga lain untuk melihat apakah ada pola yang sama", 4],
          ["Mengabaikannya karena hanya satu warga", 3],
          ["Mencari tahu identitas warga itu", 1],
        ],
        "Penilaian warga, termasuk yang terasa tidak adil, tetap dipakai untuk mengevaluasi pelayanan."
      ),
      tkp(
        "Seorang warga menunggu lama karena berkasnya terselip di tumpukan berkas lain. Anda …",
        [
          ["Meminta maaf, segera memprosesnya, dan merapikan cara penyimpanan berkas", 5],
          ["Meminta maaf dan segera memprosesnya sebelum melayani warga berikutnya dalam antrean", 4],
          ["Menjelaskan bahwa hari itu memang banyak berkas yang masuk sehingga ada yang terselip di antara tumpukan", 2],
          ["Memprosesnya tanpa meminta maaf", 3],
          ["Memintanya datang besok", 1],
        ],
        "Kesalahan dibereskan sekarang dan penyebabnya diperbaiki agar tidak terulang."
      ),
      tkp(
        "Seorang warga asing meminta informasi layanan, tetapi ia hanya sedikit memahami bahasa Indonesia. Anda …",
        [
          ["Menjelaskan dengan bahasa sederhana, gerakan, atau aplikasi penerjemah", 5],
          ["Mencari rekan yang mampu berbahasa asing", 4],
          ["Memberinya brosur berbahasa Indonesia dan memintanya menerjemahkan sendiri dengan aplikasi di ponselnya", 2],
          ["Memintanya datang lagi bersama penerjemah agar informasi yang diterimanya tidak keliru", 3],
          ["Menolak melayani", 1],
        ],
        "Pelayanan menyesuaikan cara berkomunikasi agar setiap orang memahami informasinya."
      ),
      tkp(
        "Seorang warga marah dan membentak Anda karena aturan baru yang membuat urusannya lebih rumit. Anda …",
        [
          ["Tetap tenang, mendengarkan, lalu menjelaskan aturan itu dan membantu urusannya", 5],
          ["Tetap tenang dan mendengarkannya", 4],
          ["Membalas dengan nada tinggi agar ia berhenti membentak dan mau mendengarkan penjelasan saya", 1],
          ["Memanggil petugas keamanan", 2],
          ["Memintanya menyampaikan protes langsung kepada pembuat aturan karena saya hanya pelaksana", 3],
        ],
        "Respons terbaik meredakan emosi warga lalu membantunya menyelesaikan urusan."
      ),
      tkp(
        "Seorang warga meminta Anda membantu urusannya di instansi lain karena ia tahu Anda punya kenalan di sana. Anda …",
        [
          ["Menjelaskan prosedur di instansi itu dan cara menghubunginya secara resmi", 5],
          ["Menghubungi kenalan saya agar urusan warga itu didahulukan", 1],
          ["Memberinya nomor layanan resmi instansi itu", 4],
          ["Menolak karena itu bukan urusan kantor saya dan saya tidak ingin dianggap mencampuri urusan instansi lain", 2],
          ["Memintanya bertanya sendiri ke instansi itu", 3],
        ],
        "Membantu warga dengan informasi resmi tanpa memakai kedekatan pribadi."
      ),
      tkp(
        "Kantor Anda mendapat banyak keluhan karena papan petunjuk ruangan tidak jelas sehingga warga sering tersesat. Anda …",
        [
          ["Mengusulkan papan petunjuk yang lebih jelas", 5],
          ["Mengantar sendiri warga yang tersesat ke ruangan yang mereka tuju setiap kali ada yang bertanya", 4],
          ["Menempel petunjuk tulisan tangan di dinding lorong", 3],
          ["Meminta satpam menjawab pertanyaan warga", 2],
          ["Membiarkannya karena warga bisa bertanya", 1],
        ],
        "Masalah yang berulang diselesaikan pada sumbernya."
      ),
      // Jejaring kerja 7
      tkp(
        "Anda diminta menyusun program bersama tiga instansi yang belum pernah bekerja sama. Anda …",
        [
          ["Mengadakan pertemuan awal untuk menyepakati tujuan, peran, dan jadwal", 5],
          ["Menyusun rancangan program sendiri dulu lalu mengirimkannya kepada ketiga instansi untuk diberi tanggapan", 4],
          ["Menunggu instansi lain mengambil inisiatif", 2],
          ["Membagi tugas berdasarkan instansi yang paling besar karena sumber dayanya paling banyak", 3],
          ["Mengerjakan bagian instansi saya saja", 1],
        ],
        "Kerja sama baru dimulai dengan menyepakati tujuan dan peran bersama."
      ),
      tkp(
        "Dalam rapat koordinasi, seorang wakil instansi lain menyalahkan instansi Anda atas keterlambatan program. Anda …",
        [
          ["Menanggapinya dengan data dan mengajak mencari solusi bersama", 5],
          ["Membalas dengan menyalahkan instansinya karena mereka juga sering terlambat mengirim data yang dibutuhkan", 1],
          ["Diam dan melaporkannya kepada atasan setelah rapat", 3],
          ["Mengakui kesalahan itu agar rapat cepat selesai walaupun penyebabnya bukan dari instansi saya", 2],
          ["Meminta waktu untuk memeriksa data", 4],
        ],
        "Tuduhan ditanggapi dengan data dan diarahkan pada pemecahan masalah, bukan saling menyalahkan."
      ),
      tkp(
        "Anda mendengar seorang mitra kerja kesulitan memakai sistem yang dibuat kantor Anda. Anda …",
        [
          ["Menghubunginya dan menawarkan pendampingan", 5],
          ["Mengirimkan panduan sistem lewat surel", 4],
          ["Menunggu ia mengajukan permintaan bantuan secara resmi kepada atasan saya", 3],
          ["Menyarankannya bertanya kepada rekan di instansinya yang sudah lebih dulu memakai sistem itu", 2],
          ["Mengabaikannya", 1],
        ],
        "Inisiatif membantu mitra memperkuat hubungan kerja."
      ),
      tkp(
        "Kontak Anda di instansi mitra dipindahtugaskan, dan penggantinya belum Anda kenal. Anda …",
        [
          ["Menghubungi penggantinya untuk berkenalan dan menjelaskan kerja sama yang berjalan", 5],
          ["Menunggu penggantinya menghubungi saya", 2],
          ["Meminta kontak lama memperkenalkan saya kepada penggantinya", 4],
          ["Tetap menghubungi kontak lama untuk urusan kerja sama", 1],
          ["Mengirim surat resmi kepada instansi itu untuk menanyakan siapa penanggung jawab kerja sama yang baru", 3],
        ],
        "Hubungan kerja dijaga dengan menjalin komunikasi langsung dengan pengganti."
      ),
      tkp(
        "Kantor Anda dan sebuah universitas sepakat melakukan penelitian bersama, tetapi pihak universitas lambat menyerahkan rancangan penelitian. Anda …",
        [
          ["Menanyakan kendalanya dan menawarkan bantuan agar rancangan segera selesai", 5],
          ["Mengingatkan tenggat yang sudah disepakati melalui surat resmi kepada pimpinan universitas", 4],
          ["Menyusun sendiri rancangan penelitian itu agar jadwal tidak mundur walaupun bukan tugas saya", 2],
          ["Mengusulkan pembatalan kerja sama", 1],
          ["Melaporkannya kepada atasan", 3],
        ],
        "Kendala mitra dicari tahu dan dibantu agar kerja sama tetap berjalan."
      ),
      tkp(
        "Anda diajak bergabung dalam grup percakapan antarinstansi. Banyak pertanyaan di grup itu yang dapat Anda jawab. Anda …",
        [
          ["Menjawab pertanyaan yang saya kuasai dengan informasi yang akurat", 5],
          ["Menjawab bila pertanyaannya ditujukan langsung kepada saya", 3],
          ["Membaca grup itu tanpa ikut menjawab agar tidak dianggap terlalu menonjolkan diri", 2],
          ["Keluar dari grup", 1],
          ["Meneruskan pertanyaan itu kepada rekan yang lebih berwenang di kantor saya", 4],
        ],
        "Berbagi pengetahuan di jejaring antarinstansi menguatkan kerja sama."
      ),
      tkp(
        "Sebuah lembaga masyarakat mengkritik program kantor Anda dalam forum terbuka. Anda, sebagai wakil kantor, …",
        [
          ["Mendengarkan kritiknya dan mengundang mereka berdiskusi lebih lanjut", 5],
          ["Menjelaskan program itu secara lengkap di forum agar kritik mereka terbantahkan", 3],
          ["Meminta moderator menghentikan kritik itu", 1],
          ["Mencatat kritik mereka untuk dilaporkan", 4],
          ["Meninggalkan forum", 2],
        ],
        "Kritik dari mitra masyarakat dijadikan peluang dialog dan perbaikan."
      ),
      // Sosial budaya 8
      tkp(
        "Anda ditempatkan di daerah yang warganya biasa memberi makanan kepada tamu dan merasa tersinggung bila ditolak. Seorang warga yang sedang mengurus layanan membawakan Anda makanan. Anda …",
        [
          ["Menolak dengan sopan sambil menjelaskan aturan pegawai, lalu tetap melayaninya dengan ramah", 5],
          ["Menerimanya karena menolak dapat menyinggung warga dan merusak hubungan baik dengan masyarakat", 2],
          ["Menerimanya lalu membagikannya kepada rekan-rekan", 3],
          ["Menolaknya tanpa penjelasan", 1],
          ["Menyarankannya membawa makanan itu ke acara warga saja", 4],
        ],
        "Pemberian terkait layanan ditolak, tetapi dengan cara yang menghormati budaya setempat."
      ),
      tkp(
        "Di kantor Anda, beberapa rekan sering memakai bahasa daerah saat rapat sehingga sebagian peserta tidak memahami. Anda …",
        [
          ["Mengusulkan agar rapat memakai bahasa Indonesia", 5],
          ["Menjelaskan isi pembicaraan kepada rekan yang tidak paham setelah rapat selesai", 4],
          ["Ikut memakai bahasa daerah", 1],
          ["Membiarkannya karena sudah menjadi kebiasaan di kantor dan rekan-rekan lain tidak keberatan", 2],
          ["Meminta rekan yang tidak paham bertanya sendiri", 3],
        ],
        "Bahasa Indonesia dalam forum resmi memastikan semua peserta dapat mengikuti."
      ),
      tkp(
        "Tetangga Anda mengadakan hajatan dan menutup sebagian jalan umum selama dua hari. Beberapa warga mengeluh. Anda …",
        [
          ["Berbicara baik-baik dengan tetangga agar menyediakan jalur lewat", 5],
          ["Memaklumi karena hajatan hanya berlangsung sebentar dan warga lain juga pernah melakukan hal yang sama", 3],
          ["Melaporkannya ke polisi", 2],
          ["Ikut mengeluh di grup warga", 1],
          ["Menyampaikan keluhan warga kepada ketua RT agar ia yang berbicara dengan tetangga itu", 4],
        ],
        "Masalah antartetangga diselesaikan dengan komunikasi yang baik dan saling memahami."
      ),
      tkp(
        "Seorang rekan baru berasal dari keluarga dengan tradisi yang sangat berbeda, dan rekan-rekan lain sering bertanya dengan nada mengejek. Anda …",
        [
          ["Menunjukkan sikap menghargai dan mengingatkan rekan-rekan agar bertanya dengan sopan", 5],
          ["Mengajak rekan baru itu berbicara agar ia merasa diterima", 4],
          ["Menyarankan rekan baru itu tidak terlalu banyak bercerita tentang tradisinya agar tidak menarik perhatian", 2],
          ["Diam saja", 3],
          ["Ikut bertanya dengan nada yang sama", 1],
        ],
        "Respons terbaik menghentikan ejekan dan memberi contoh sikap menghargai."
      ),
      tkp(
        "Anda tinggal di lingkungan yang warganya sebagian besar pendatang dari berbagai daerah. Ketua RT meminta usulan kegiatan pemersatu. Anda …",
        [
          ["Mengusulkan festival kuliner daerah yang melibatkan semua warga", 5],
          ["Mengusulkan kerja bakti bulanan", 4],
          ["Mengusulkan kegiatan yang biasa dilakukan di daerah asal saya karena sudah terbukti berhasil di sana", 2],
          ["Menyerahkan usulan kepada warga lain yang lebih lama tinggal di lingkungan itu", 3],
          ["Tidak memberi usulan", 1],
        ],
        "Kegiatan yang mengangkat keragaman semua warga mempererat persatuan."
      ),
      tkp(
        "Seorang warga di wilayah kerja Anda tidak mau anaknya bersekolah karena dianggap tidak penting bagi anak perempuan. Anda …",
        [
          ["Berbicara dengan keluarganya bersama tokoh masyarakat tentang manfaat pendidikan", 5],
          ["Menghormati keputusan keluarga itu karena pendidikan anak adalah urusan keluarga masing-masing", 2],
          ["Melaporkan keluarga itu ke pihak berwenang", 3],
          ["Memberi tahu sekolah terdekat agar menghubungi keluarga itu", 4],
          ["Menyindir keluarga itu di depan warga", 1],
        ],
        "Hak pendidikan anak diperjuangkan lewat pendekatan yang menghormati keluarga dan melibatkan tokoh setempat."
      ),
      tkp(
        "Anda melihat dua rekan dari daerah berbeda berselisih karena salah paham soal gaya bicara. Anda …",
        [
          ["Mempertemukan keduanya dan membantu menjelaskan perbedaan kebiasaan bicara masing-masing", 5],
          ["Menenangkan salah satu rekan", 3],
          ["Menyarankan keduanya saling meminta maaf", 4],
          ["Membela rekan yang berasal dari daerah yang sama dengan saya karena saya lebih memahami maksudnya", 1],
          ["Membiarkannya", 2],
        ],
        "Kesalahpahaman lintas budaya diselesaikan dengan membantu kedua pihak saling memahami."
      ),
      tkp(
        "Saat bencana banjir melanda lingkungan sebelah, warga di lingkungan Anda ragu membantu karena berbeda agama. Anda …",
        [
          ["Mengajak warga membantu tanpa memandang perbedaan", 5],
          ["Membantu sendiri", 4],
          ["Menyumbang lewat lembaga resmi tanpa mengajak warga lain karena tidak ingin memaksa", 3],
          ["Menunggu bantuan pemerintah karena penanganan bencana adalah tugas pemerintah", 2],
          ["Ikut tidak membantu", 1],
        ],
        "Kemanusiaan tidak memandang perbedaan agama, dan mengajak orang lain memperluas bantuan."
      ),
      // Teknologi informasi dan komunikasi 7
      tkp(
        "Anda menerima pesan berantai yang menyebut pendaftaran CPNS dibuka lewat tautan tertentu dengan biaya pendaftaran. Anda …",
        [
          ["Memeriksa informasinya di situs resmi BKN dan tidak menyebarkan pesan itu", 5],
          ["Tidak menyebarkan pesan itu", 4],
          ["Meneruskannya kepada keluarga agar mereka juga tahu ada lowongan dan dapat segera mendaftar", 1],
          ["Membuka tautannya untuk melihat isinya", 2],
          ["Menanyakan kepada teman yang bekerja di instansi pemerintah apakah pesan itu benar", 3],
        ],
        "Pendaftaran CPNS resmi tidak dipungut biaya. Informasi diperiksa di sumber resmi dan pesan palsu tidak disebarkan."
      ),
      tkp(
        "Kantor Anda mulai memakai sistem arsip digital, tetapi Anda masih lebih nyaman dengan arsip kertas. Anda …",
        [
          ["Mempelajari sistem baru dan memakainya", 5],
          ["Memakai sistem baru dan tetap menyimpan salinan kertas untuk berjaga-jaga", 4],
          ["Tetap memakai arsip kertas sampai sistem digital terbukti tidak bermasalah selama beberapa bulan", 2],
          ["Meminta rekan memindahkan arsip saya ke sistem digital", 3],
          ["Menolak memakai sistem baru", 1],
        ],
        "Kesediaan beradaptasi dengan sistem baru bernilai tertinggi."
      ),
      tkp(
        "Anda harus mempresentasikan data melalui rapat daring, tetapi koneksi internet di kantor tidak stabil. Anda …",
        [
          ["Mengirim bahan presentasi kepada peserta sebelum rapat sebagai cadangan", 5],
          ["Memakai jaringan ponsel saya sebagai cadangan", 4],
          ["Meminta rapat ditunda sampai koneksi internet di kantor sudah benar-benar stabil", 2],
          ["Meminta rekan yang koneksinya lebih stabil mempresentasikannya dari tempat lain", 3],
          ["Tidak ikut rapat", 1],
        ],
        "Persiapan cadangan membuat rapat tetap berjalan walaupun ada gangguan teknis."
      ),
      tkp(
        "Seorang rekan meminta Anda masuk ke akun aplikasi kantornya untuk menyetujui dokumen karena ia sedang cuti. Anda …",
        [
          ["Menolak dan menyarankannya menyetujui sendiri atau mendelegasikan lewat fitur resmi", 5],
          ["Menolak memakai akunnya", 4],
          ["Masuk ke akunnya karena ia sendiri yang meminta dan dokumennya harus segera disetujui hari itu", 1],
          ["Meminta izin atasan untuk memakai akunnya", 2],
          ["Menunda dokumen itu sampai ia kembali", 3],
        ],
        "Akun dinas hanya dipakai pemiliknya. Delegasi kewenangan dilakukan lewat fitur atau prosedur resmi."
      ),
      tkp(
        "Anda melihat rekan membuat konten video di kantor yang memperlihatkan layar komputer berisi data warga. Anda …",
        [
          ["Mengingatkannya agar menghapus konten itu karena memuat data warga", 5],
          ["Melaporkannya kepada atasan", 4],
          ["Ikut tampil dalam video itu", 1],
          ["Membiarkannya karena videonya hanya untuk hiburan dan tidak akan dilihat banyak orang", 2],
          ["Menyarankannya merekam di tempat lain yang tidak memperlihatkan layar komputer", 3],
        ],
        "Data warga tidak boleh tampil di konten publik. Konten itu harus segera dihapus."
      ),
      tkp(
        "Anda diminta mendata kebutuhan pelatihan TIK pegawai di unit Anda. Anda …",
        [
          ["Membuat survei singkat untuk semua pegawai dan merangkum hasilnya", 5],
          ["Menanyakan kebutuhan pelatihan kepada beberapa rekan yang saya kenal dekat di unit", 3],
          ["Menyusun daftar pelatihan berdasarkan perkiraan saya sendiri tentang kebutuhan pegawai di unit", 2],
          ["Memakai data pelatihan tahun lalu", 4],
          ["Menunda tugas itu", 1],
        ],
        "Data dari seluruh pegawai menghasilkan rencana pelatihan yang tepat sasaran."
      ),
      tkp(
        "Seorang warga mengirim foto tagihan pajak dengan nama dan alamat lengkap di kolom komentar media sosial kantor. Anda, sebagai pengelola akun, …",
        [
          ["Menyembunyikan komentar itu dan menghubunginya lewat pesan pribadi", 5],
          ["Membalas komentarnya dan menyarankannya menghapus foto itu", 4],
          ["Menjawab pertanyaannya di kolom komentar seperti biasa karena ia sendiri yang mengunggah datanya", 2],
          ["Menghapus komentar itu tanpa menjawab", 3],
          ["Membiarkannya", 1],
        ],
        "Pengelola akun melindungi data pribadi warga sambil tetap melayani pertanyaannya."
      ),
      // Profesionalisme 8
      tkp(
        "Anda ditugaskan membuat laporan yang akan dibaca pimpinan tertinggi instansi, sementara waktunya singkat. Anda …",
        [
          ["Menyusun poin-poin penting dulu, lalu melengkapi bagian lain sesuai waktu", 5],
          ["Lembur agar semua bagian laporan selesai lengkap walaupun harus bekerja sampai larut malam", 4],
          ["Menyalin laporan tahun lalu dan mengganti angka-angkanya agar cepat selesai sesuai tenggat", 1],
          ["Meminta tambahan waktu", 3],
          ["Mengerjakan seadanya", 2],
        ],
        "Prioritas pada bagian terpenting menjamin laporan tetap berguna walau waktunya singkat."
      ),
      tkp(
        "Anda menjadi panitia acara kantor dan menemukan bahwa vendor yang direkomendasikan atasan menawarkan harga lebih mahal daripada vendor lain dengan mutu sama. Anda …",
        [
          ["Menyampaikan perbandingan harga itu kepada atasan sebelum keputusan dibuat", 5],
          ["Memilih vendor yang direkomendasikan atasan karena atasan yang bertanggung jawab atas acara", 2],
          ["Memilih vendor yang lebih murah tanpa memberi tahu atasan", 3],
          ["Mengusulkan agar pemilihan vendor dilakukan lewat pembandingan terbuka", 4],
          ["Meminta komisi dari vendor yang dipilih", 1],
        ],
        "Pengadaan yang akuntabel memakai perbandingan terbuka dan dikomunikasikan kepada pengambil keputusan."
      ),
      tkp(
        "Anda tidak terpilih dalam seleksi jabatan yang Anda harapkan, sementara rekan Anda terpilih. Anda …",
        [
          ["Memberi selamat kepadanya dan meminta masukan untuk pengembangan diri", 5],
          ["Mengucapkan selamat atas keberhasilannya", 4],
          ["Meminta penjelasan kepada panitia seleksi tentang alasan saya tidak terpilih dalam seleksi itu", 3],
          ["Mengurangi semangat kerja", 1],
          ["Mencari kelemahan rekan itu", 2],
        ],
        "Kegagalan diterima dengan lapang dan dijadikan bahan pengembangan diri."
      ),
      tkp(
        "Seorang anggota tim Anda sering terlambat menyelesaikan bagiannya sehingga pekerjaan tim tertunda. Anda, sebagai ketua tim, …",
        [
          ["Berbicara dengannya untuk mencari tahu kendalanya dan menyepakati jalan keluar", 5],
          ["Mengerjakan bagiannya sendiri agar pekerjaan tim tidak tertunda lagi dan tenggat dapat terpenuhi", 2],
          ["Melaporkannya kepada atasan", 3],
          ["Menegurnya di depan anggota tim lain", 1],
          ["Membagi ulang tugas agar bebannya lebih ringan dan memindahkan sebagian kepada anggota lain", 4],
        ],
        "Ketua tim mencari tahu penyebab masalah sebelum mengambil langkah lain."
      ),
      tkp(
        "Saat mengikuti pelatihan dinas, Anda melihat beberapa peserta hanya mengisi daftar hadir lalu pergi. Anda …",
        [
          ["Mengikuti pelatihan sampai selesai", 5],
          ["Mengikuti pelatihan dan mengingatkan peserta lain agar tetap hadir", 4],
          ["Melaporkan peserta yang pergi kepada panitia pelatihan agar mereka tidak mendapat sertifikat", 3],
          ["Ikut pergi setelah mengisi daftar hadir", 1],
          ["Mengikuti pelatihan setengah hari saja", 2],
        ],
        "Profesional menjalankan tugas pelatihan dengan sungguh-sungguh, apa pun yang dilakukan orang lain."
      ),
      tkp(
        "Anda mendapat promosi dan kini memimpin rekan-rekan yang dulu setingkat dengan Anda. Anda …",
        [
          ["Tetap menjalin hubungan baik dan menerapkan aturan secara adil kepada semua", 5],
          ["Lebih menjaga jarak agar wibawa saya sebagai pimpinan tetap terjaga di mata rekan-rekan lama", 3],
          ["Memberi kelonggaran kepada rekan yang dekat dengan saya", 1],
          ["Mengadakan pertemuan untuk menyampaikan harapan saya", 4],
          ["Menghindari mengambil keputusan yang sulit", 2],
        ],
        "Pemimpin baru menjaga hubungan baik sekaligus bersikap adil kepada semua."
      ),
      tkp(
        "Atasan meminta Anda menghadiri acara kantor pada hari libur. Anda sudah punya rencana pribadi. Anda …",
        [
          ["Menghadiri acara itu dan menjadwalkan ulang rencana pribadi", 5],
          ["Menjelaskan rencana saya kepada atasan dan menanyakan apakah ada rekan lain yang dapat menggantikan", 4],
          ["Hadir sebentar lalu pergi", 3],
          ["Tidak hadir tanpa memberi kabar karena hari libur adalah hak setiap pegawai", 1],
          ["Mengaku sakit", 2],
        ],
        "Tugas kedinasan diutamakan, dan bila ada halangan disampaikan secara jujur."
      ),
      tkp(
        "Anda menemukan bahwa SOP yang berlaku di unit Anda bertentangan dengan peraturan yang lebih tinggi. Anda …",
        [
          ["Melaporkannya kepada atasan dan mengusulkan revisi SOP", 5],
          ["Tetap memakai SOP lama sampai ada revisi", 3],
          ["Mengikuti peraturan yang lebih tinggi tanpa memberi tahu siapa pun agar tidak terjadi perdebatan di unit", 2],
          ["Memberi tahu rekan-rekan tentang pertentangan itu agar mereka berhati-hati", 4],
          ["Mengabaikannya", 1],
        ],
        "Prosedur yang bertentangan dengan aturan lebih tinggi diperbaiki lewat jalur resmi."
      ),
      // Anti-radikalisme 7
      tkp(
        "Seorang rekan mengajak Anda mengikuti kelompok diskusi tertutup yang, menurut kabar, menganggap pemerintah tidak sah. Anda …",
        [
          ["Menolak ajakan itu dan mengingatkan rekan tentang bahayanya", 5],
          ["Tidak mau ikut", 4],
          ["Ikut sekali untuk mengetahui isinya sebelum memutuskan apakah kelompok itu berbahaya", 2],
          ["Melaporkan rekan itu kepada atasan tanpa memastikan kebenarannya", 3],
          ["Ikut bergabung", 1],
        ],
        "Ajakan ke kelompok yang menolak sahnya pemerintahan ditolak, dan rekan yang mengajak diingatkan."
      ),
      tkp(
        "Di sebuah forum warga, seseorang menyatakan bahwa kelompok agama tertentu harus diusir dari kampung. Anda …",
        [
          ["Menyatakan bahwa semua warga berhak tinggal dengan aman dan mengajak forum menolak usulan itu", 5],
          ["Meminta ketua forum menghentikan pembahasan itu", 4],
          ["Diam saja agar tidak menjadi sasaran", 2],
          ["Menyetujui usulan itu agar forum cepat selesai", 1],
          ["Melaporkannya kepada aparat setelah forum selesai tanpa menyampaikan pendapat apa pun di forum", 3],
        ],
        "Usulan pengusiran berdasarkan agama melanggar hak warga dan harus ditolak secara terbuka."
      ),
      tkp(
        "Anda menemukan bahwa adik Anda aktif di forum daring yang menyebarkan kebencian terhadap pemerintah dan kelompok lain. Anda …",
        [
          ["Mengajaknya berbicara dan membantunya menemukan sumber informasi yang seimbang", 5],
          ["Memberi tahu orang tua kami", 4],
          ["Melarangnya memakai internet", 2],
          ["Membiarkannya karena itu kebebasan berpendapat", 1],
          ["Melaporkan akunnya ke platform tanpa berbicara dengannya terlebih dahulu agar ia tidak tahu", 3],
        ],
        "Pendekatan keluarga yang terbuka membantu menjauhkan anggota keluarga dari paham kebencian."
      ),
      tkp(
        "Seorang tokoh di lingkungan Anda menolak warga memasang bendera Merah Putih saat hari kemerdekaan dengan alasan keyakinan. Anda …",
        [
          ["Tetap memasang bendera dan mengajak tokoh lain menjelaskan maknanya kepada warga", 5],
          ["Tetap memasang bendera di rumah saya tanpa menanggapi larangan tokoh itu sama sekali", 4],
          ["Tidak memasang bendera agar tidak berselisih dengan tokoh itu dan warga yang mendukungnya", 1],
          ["Melaporkannya ke kelurahan", 3],
          ["Menegurnya di depan umum", 2],
        ],
        "Simbol negara dihormati, dan pemahaman warga diluruskan bersama tokoh lain."
      ),
      tkp(
        "Anda diminta menyusun program pencegahan radikalisme untuk pegawai di instansi Anda. Anda …",
        [
          ["Merancang program dialog dan pelatihan literasi digital bersama ahli", 5],
          ["Mengadakan seminar satu kali", 3],
          ["Menyusun daftar pegawai yang dicurigai berdasarkan penampilan dan pergaulan mereka di kantor", 1],
          ["Meminta setiap pegawai menandatangani pernyataan setia kepada Pancasila", 2],
          ["Mengundang penyuluh dari instansi terkait", 4],
        ],
        "Pencegahan efektif membangun pemahaman dan daya kritis, bukan mencurigai orang berdasarkan penampilan."
      ),
      tkp(
        "Seorang teman membagikan video yang memuji pelaku bom bunuh diri sebagai pahlawan. Anda …",
        [
          ["Menegur teman itu dan melaporkan video tersebut ke platform", 5],
          ["Mengingatkan teman itu bahwa memuji pelaku teror tidak dapat dibenarkan", 4],
          ["Membagikan video itu disertai komentar yang mengecam agar orang lain tahu bahwa video itu berbahaya", 2],
          ["Mengabaikannya", 3],
          ["Menyukai video itu", 1],
        ],
        "Glorifikasi teror diluruskan dan kontennya dilaporkan, tidak disebarkan."
      ),
      tkp(
        "Anak Anda bertanya mengapa ada orang yang melakukan kekerasan atas nama agama. Anda …",
        [
          ["Menjelaskan dengan bahasa sederhana bahwa agama mengajarkan kasih sayang dan kekerasan tidak dibenarkan", 5],
          ["Mengajaknya membaca kisah toleransi", 4],
          ["Menyuruhnya tidak membicarakan hal itu", 1],
          ["Mengatakan bahwa itu urusan orang dewasa dan memintanya bertanya lagi setelah ia lebih besar", 2],
          ["Menyarankannya bertanya kepada guru agama", 3],
        ],
        "Orang tua adalah pihak pertama yang menanamkan pemahaman damai pada anak."
      ),
    ]),
  ],
};
