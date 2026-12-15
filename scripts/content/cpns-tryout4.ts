/**
 * CPNS course, Bab 13: Tryout SKD 4. Same blueprint as Tryout 1 (see the
 * header of cpns-bab13.ts): TWK 30, TIU 35, TKP 45, 100 minutes. Grid figures
 * are rule-checked by cpns-grid.ts; numeric keys are computed in code.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { analogy, b3, grow, move, oddSym, oddTurn, series, T3, T4, SERIES } from "./cpns-grid";
import { fig, mc, num, pct, qc, rp, tag, tkp, type CpnsTest } from "./cpns-types";

const arrow = (angle: number): Shape[] => [{ t: "arrow", angle }];

export const TRYOUT4: CpnsTest = {
  title: "Tryout SKD 4",
  minutes: 100,
  maxAttempts: 2,
  passMin: { TWK: 65, TIU: 80, TKP: 166 },
  questions: [
    // ------------------------------------------------------------ TWK 30
    ...tag("TWK", [
      // Pancasila 5
      mc(
        "Dalam sidang BPUPKI, Mr. Soepomo mengemukakan gagasan negara yang menyatukan negara dengan seluruh rakyatnya, yang dikenal sebagai paham negara …",
        "integralistik",
        ["liberal", "federal", "kekuasaan", "teokrasi"],
        "Soepomo pada 31 Mei 1945 mengusulkan negara integralistik: negara yang bersatu dengan seluruh rakyatnya dan mengatasi kepentingan golongan."
      ),
      mc(
        "Dalam Pancasila sebagai ideologi terbuka, penjabaran nilai dasar ke dalam UUD dan peraturan perundang-undangan disebut nilai …",
        "instrumental",
        ["dasar", "praksis", "historis", "moral"],
        "Nilai dasar adalah sila-sila Pancasila, nilai instrumental adalah penjabarannya dalam peraturan, dan nilai praksis adalah pelaksanaannya dalam kehidupan nyata."
      ),
      mc(
        "Seorang warga tidak memaksakan keyakinannya kepada tetangganya yang beragama lain dan menghormati cara tetangganya beribadah. Sikap ini terutama mencerminkan sila …",
        "pertama",
        ["kedua", "ketiga", "keempat", "kelima"],
        "Tidak memaksakan agama dan menghormati ibadah pemeluk agama lain adalah wujud Ketuhanan Yang Maha Esa."
      ),
      mc(
        "Seorang atlet menolak tawaran pindah kewarganegaraan agar tetap dapat membela tim nasional Indonesia. Sikap ini paling mencerminkan sila …",
        "ketiga",
        ["kedua", "pertama", "keempat", "kelima"],
        "Mengutamakan bangsa dan negara di atas keuntungan pribadi adalah wujud Persatuan Indonesia."
      ),
      mc(
        "Lembaga yang dibentuk dengan Peraturan Presiden No. 7 Tahun 2018 untuk membantu Presiden membina ideologi Pancasila adalah …",
        "Badan Pembinaan Ideologi Pancasila",
        ["Lembaga Ketahanan Nasional", "Dewan Pertimbangan Presiden", "Dewan Ketahanan Nasional", "Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan"],
        "BPIP dibentuk dengan Perpres No. 7 Tahun 2018 menggantikan Unit Kerja Presiden Pembinaan Ideologi Pancasila."
      ),
      // UUD 1945 & lembaga negara 9
      mc(
        "Menurut Pasal 2 ayat (1) UUD NRI Tahun 1945, Majelis Permusyawaratan Rakyat terdiri atas …",
        "anggota DPR dan anggota DPD yang dipilih melalui pemilihan umum",
        [
          "anggota DPR dan utusan golongan",
          "anggota DPR, utusan daerah, dan utusan golongan",
          "anggota DPD dan wakil partai politik",
          "anggota DPR, DPD, dan DPRD provinsi",
        ],
        "Setelah amandemen, MPR terdiri atas anggota DPR dan anggota DPD. Utusan daerah dan utusan golongan adalah susunan sebelum amandemen."
      ),
      mc(
        "Menurut Pasal 6A ayat (1) UUD NRI Tahun 1945, Presiden dan Wakil Presiden dipilih …",
        "dalam satu pasangan secara langsung oleh rakyat",
        ["oleh MPR dengan suara terbanyak", "secara terpisah oleh rakyat", "oleh DPR atas usul partai politik", "oleh MPR atas usul DPR dan DPD"],
        "Sejak amandemen ketiga, Presiden dan Wakil Presiden dipilih langsung oleh rakyat dalam satu pasangan."
      ),
      mc(
        "Jika Presiden mangkat, berhenti, diberhentikan, atau tidak dapat melakukan kewajibannya dalam masa jabatannya, ia digantikan oleh …",
        "Wakil Presiden sampai habis masa jabatannya",
        [
          "Ketua MPR sampai dipilih presiden baru",
          "Menteri Dalam Negeri sebagai pelaksana tugas",
          "Ketua DPR sampai pemilu berikutnya",
          "tiga menteri secara bersama-sama sampai habis masa jabatannya",
        ],
        "Pasal 8 ayat (1). Tiga menteri (Luar Negeri, Dalam Negeri, Pertahanan) hanya menjadi pelaksana tugas bila Presiden dan Wakil Presiden berhalangan bersamaan, dan itu paling lama 30 hari sampai MPR memilih yang baru."
      ),
      mc(
        "Menurut Pasal 10 UUD NRI Tahun 1945, kekuasaan yang tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara dipegang oleh …",
        "Presiden",
        ["Panglima TNI", "Menteri Pertahanan", "Dewan Perwakilan Rakyat", "Majelis Permusyawaratan Rakyat"],
        "Bunyi Pasal 10: Presiden memegang kekuasaan yang tertinggi atas Angkatan Darat, Angkatan Laut dan Angkatan Udara."
      ),
      mc(
        "Menurut Pasal 17 UUD NRI Tahun 1945, menteri-menteri negara diangkat dan diberhentikan oleh …",
        "Presiden",
        ["DPR atas usul Presiden", "MPR", "Wakil Presiden", "Presiden dengan persetujuan DPR"],
        "Pasal 17 ayat (2): Menteri-menteri itu diangkat dan diberhentikan oleh Presiden. Menteri adalah pembantu Presiden."
      ),
      mc(
        "Anggaran pendapatan dan belanja negara ditetapkan setiap tahun dengan …",
        "undang-undang",
        ["peraturan pemerintah", "peraturan presiden", "ketetapan MPR", "peraturan menteri keuangan"],
        "Pasal 23 ayat (1): APBN ditetapkan setiap tahun dengan undang-undang dan dilaksanakan secara terbuka dan bertanggung jawab."
      ),
      mc(
        "Badan peradilan yang berada di bawah Mahkamah Agung meliputi lingkungan peradilan …",
        "umum, agama, militer, dan tata usaha negara",
        ["umum, konstitusi, dan militer", "umum, adat, dan agama", "pidana, perdata, dan konstitusi", "umum, agama, niaga, dan konstitusi"],
        "Pasal 24 ayat (2) menyebut empat lingkungan peradilan di bawah MA. Mahkamah Konstitusi berdiri sendiri, tidak di bawah MA."
      ),
      mc(
        "Pengakuan dan penghormatan negara terhadap kesatuan masyarakat hukum adat beserta hak tradisionalnya tercantum dalam UUD NRI Tahun 1945 …",
        "Pasal 18B ayat (2)",
        ["Pasal 18 ayat (1)", "Pasal 18A ayat (1)", "Pasal 32 ayat (1)", "Pasal 28I ayat (2)"],
        "Pasal 18B ayat (2) mengakui masyarakat hukum adat sepanjang masih hidup, sesuai perkembangan masyarakat dan prinsip NKRI."
      ),
      mc(
        "Hak setiap anak atas kelangsungan hidup, tumbuh, dan berkembang serta atas perlindungan dari kekerasan dan diskriminasi dijamin dalam …",
        "Pasal 28B ayat (2)",
        ["Pasal 28C ayat (1)", "Pasal 31 ayat (2)", "Pasal 34 ayat (2)", "Pasal 28G ayat (1)"],
        "Pasal 28B ayat (2) khusus mengatur hak anak. Pasal 31 ayat (2) tentang wajib belajar pendidikan dasar."
      ),
      // NKRI & wawasan nusantara 4
      mc(
        "Undang-Undang No. 3 Tahun 2022 menetapkan ibu kota negara yang baru dengan nama …",
        "Nusantara",
        ["Garuda", "Kalimantara", "Bhumi Pertiwi", "Jayakarta"],
        "UU No. 3 Tahun 2022 tentang Ibu Kota Negara menetapkan Ibu Kota Nusantara di Kalimantan Timur."
      ),
      mc(
        "Negara yang berbatasan darat dengan Indonesia di Pulau Timor adalah …",
        "Timor Leste",
        ["Papua Nugini", "Australia", "Malaysia", "Filipina"],
        "Indonesia berbatasan darat dengan Malaysia di Kalimantan, Papua Nugini di Papua, dan Timor Leste di Pulau Timor."
      ),
      mc(
        "Konsep negara kepulauan yang diperjuangkan Indonesia sejak 1957 akhirnya diakui dunia internasional melalui …",
        "Konvensi Hukum Laut PBB (UNCLOS) 1982",
        ["Konferensi Asia Afrika 1955", "Deklarasi Bangkok 1967", "Konferensi Meja Bundar 1949", "Perjanjian New York 1962"],
        "UNCLOS 1982 mengakui konsep negara kepulauan, yang kemudian diratifikasi Indonesia dengan UU No. 17 Tahun 1985."
      ),
      mc(
        "Pada 2002 Mahkamah Internasional memutus sengketa Pulau Sipadan dan Ligitan dengan hasil …",
        "kedua pulau menjadi bagian dari Malaysia",
        ["kedua pulau menjadi bagian dari Indonesia", "Sipadan milik Indonesia dan Ligitan milik Malaysia", "kedua pulau dikelola bersama", "kedua pulau dinyatakan zona netral"],
        "Mahkamah Internasional memenangkan Malaysia atas dasar pengelolaan efektif. Peristiwa ini menjadi pelajaran pentingnya menjaga dan mengelola pulau-pulau terluar."
      ),
      // Sejarah kebangsaan 3
      mc(
        "Naskah proklamasi yang ditulis tangan oleh Soekarno kemudian diketik oleh …",
        "Sayuti Melik",
        ["B.M. Diah", "Sukarni", "Achmad Soebardjo", "Fatmawati"],
        "Sayuti Melik mengetik naskah dengan beberapa perubahan, misalnya tempoh menjadi tempo dan wakil-wakil bangsa Indonesia menjadi atas nama bangsa Indonesia."
      ),
      mc(
        "Bendera Merah Putih yang dikibarkan pada 17 Agustus 1945 (Bendera Pusaka) dijahit oleh …",
        "Fatmawati",
        ["S.K. Trimurti", "Rasuna Said", "Dewi Sartika", "Cut Nyak Dien"],
        "Bendera Pusaka dijahit Fatmawati, istri Soekarno, dan kini disimpan di Istana Merdeka."
      ),
      mc(
        "Tri Komando Rakyat (Trikora) yang diumumkan Presiden Soekarno pada 19 Desember 1961 bertujuan …",
        "membebaskan Irian Barat dari kekuasaan Belanda",
        ["menumpas pemberontakan PRRI/Permesta", "menggagalkan pembentukan negara Malaysia", "menumpas Gerakan 30 September", "mempertahankan Surabaya dari Sekutu"],
        "Trikora menuntut pembubaran negara boneka Papua buatan Belanda, pengibaran Merah Putih di Irian Barat, dan mobilisasi umum. Dwikora berkaitan dengan Malaysia."
      ),
      // Bahasa negara 3
      mc("Kata yang baku menurut KBBI adalah …", "objek", ["obyek", "teoritis", "katagori", "managemen"], "Bentuk bakunya: objek, teoretis, kategori, dan manajemen."),
      mc(
        "Kalimat yang penulisan kata di-nya benar adalah …",
        "Buku itu diletakkan di atas meja.",
        ["Buku itu di letakkan diatas meja.", "Buku itu diletakkan diatas meja.", "Buku itu di letakkan di atas meja.", "Buku itu diletak kan di atas meja."],
        "Di sebagai awalan (diletakkan) ditulis serangkai, sedangkan di sebagai kata depan sebelum keterangan tempat (di atas) ditulis terpisah."
      ),
      mc(
        "Fungsi bahasa Indonesia sebagai bahasa negara adalah …",
        "bahasa pengantar resmi di lembaga pendidikan",
        ["lambang kebanggaan nasional", "lambang identitas nasional", "alat pemersatu berbagai suku bangsa", "alat perhubungan antarbudaya dan antardaerah"],
        "Keempat pilihan lainnya adalah fungsi bahasa Indonesia sebagai bahasa nasional. Sebagai bahasa negara, ia menjadi bahasa resmi kenegaraan, pengantar pendidikan, dan bahasa dokumen resmi."
      ),
      // Nasionalisme, integritas, bela negara 6
      mc(
        "Seorang PNS yang ingin mencalonkan diri sebagai anggota DPR wajib …",
        "mengundurkan diri sebagai PNS sejak ditetapkan sebagai calon",
        [
          "mengambil cuti di luar tanggungan negara selama kampanye",
          "meminta izin tertulis kepada atasan langsung",
          "nonaktif sementara dan kembali bekerja bila tidak terpilih",
          "tetap bekerja asalkan tidak berkampanye di kantor",
        ],
        "ASN harus netral. PNS yang mencalonkan diri dalam pemilihan legislatif wajib mengundurkan diri secara tertulis sejak ditetapkan sebagai calon."
      ),
      mc(
        "Seorang petugas yang menindak pelanggaran ditawari uang damai oleh pelanggar. Tindakan yang mencerminkan integritas adalah …",
        "menolak uang itu dan memproses pelanggaran sesuai aturan",
        [
          "menerima uang itu dan menyetorkannya ke kas negara tanpa memproses pelanggaran",
          "menerima uang itu karena jumlahnya kecil",
          "membebaskan pelanggar dengan teguran lisan agar tidak terjadi suap",
          "meminta pelanggar membayar kepada rekannya",
        ],
        "Integritas berarti menolak suap dan tetap menegakkan aturan. Membebaskan pelanggar tanpa dasar juga melanggar aturan."
      ),
      mc(
        "Bentuk bela negara yang paling sesuai bagi seorang petani adalah …",
        "meningkatkan hasil panen untuk mendukung ketahanan pangan nasional",
        ["mengikuti latihan militer setiap bulan", "menjual seluruh hasil panen ke luar negeri", "ikut menjaga perbatasan negara", "menolak program pertanian pemerintah"],
        "Bela negara dilakukan sesuai profesi masing-masing. Bagi petani, wujudnya antara lain menjaga ketahanan pangan."
      ),
      mc(
        "Paham yang mengagungkan bangsa sendiri secara berlebihan dan merendahkan bangsa lain disebut …",
        "chauvinisme",
        ["patriotisme", "kosmopolitanisme", "liberalisme", "pluralisme"],
        "Chauvinisme adalah nasionalisme sempit. Nasionalisme yang sehat mencintai bangsa sendiri tanpa merendahkan bangsa lain."
      ),
      mc(
        "Tindakan berikut yang termasuk korupsi adalah …",
        "pegawai memakai uang kas kantor untuk kepentingan pribadi",
        [
          "pegawai menolak hadiah dari rekanan",
          "pegawai melaporkan gratifikasi kepada KPK",
          "pegawai mengembalikan sisa uang perjalanan dinas",
          "pegawai membayar biaya layanan sesuai tarif resmi",
        ],
        "Memakai uang negara yang dikuasai karena jabatan untuk kepentingan pribadi adalah penggelapan dalam jabatan, salah satu jenis tindak pidana korupsi."
      ),
      mc(
        "Seorang ASN menerima perintah atasan yang jelas melanggar hukum. Sikap yang tepat adalah …",
        "menolak perintah itu dengan sopan dan menjelaskan alasannya",
        [
          "melaksanakannya karena perintah atasan wajib dipatuhi",
          "melaksanakannya sambil diam-diam mengumpulkan bukti",
          "melaksanakannya asalkan perintah itu diberikan secara tertulis",
          "mengabaikannya tanpa memberi tahu atasan",
        ],
        "Kepatuhan kepada atasan tidak berlaku untuk perintah yang melanggar hukum. Penolakan disampaikan terbuka dan sopan."
      ),
    ]),
    // ------------------------------------------------------------ TIU 35
    ...tag("TIU", [
      // Verbal: analogi 4
      mc("KAYU : MEJA = BENANG : …", "KAIN", ["JARUM", "PENJAHIT", "WOL", "GULUNGAN"], "Meja dibuat dari kayu; kain dibuat dari benang."),
      mc("PANAS : MENDIDIH = DINGIN : …", "MEMBEKU", ["MENCAIR", "ES", "KULKAS", "SALJU"], "Panas yang cukup membuat air mendidih; dingin yang cukup membuat air membeku. Keduanya adalah proses, bukan benda."),
      mc("PILOT : PESAWAT = MASINIS : …", "KERETA", ["REL", "STASIUN", "KONDEKTUR", "LOKET"], "Pilot mengemudikan pesawat; masinis mengemudikan kereta."),
      mc(
        "Pasangan kata yang hubungannya sama dengan PENULIS : NOVEL adalah …",
        "KOMPONIS : LAGU",
        ["PENYANYI : PANGGUNG", "PEMBACA : BUKU", "PELUKIS : KUAS", "PENONTON : FILM"],
        "Penulis menciptakan novel; komponis menciptakan lagu. Kuas adalah alat pelukis, bukan hasil karyanya."
      ),
      // Silogisme 3
      mc(
        "Rapat koordinasi diadakan pada hari Senin atau Selasa. Ternyata rapat tidak diadakan pada hari Senin. Kesimpulannya …",
        "Rapat diadakan pada hari Selasa",
        ["Rapat diadakan pada hari Senin dan Selasa", "Rapat tidak diadakan minggu ini", "Rapat diundur ke hari Rabu", "Tidak dapat disimpulkan"],
        "Bentuknya: p atau q; bukan p; maka q (silogisme disjungtif)."
      ),
      mc(
        "Tidak ada kucing yang dapat terbang. Semua hewan di kandang itu adalah kucing. Kesimpulan yang tepat adalah …",
        "Tidak ada hewan di kandang itu yang dapat terbang",
        [
          "Sebagian hewan di kandang itu dapat terbang",
          "Semua hewan yang tidak dapat terbang ada di kandang itu",
          "Sebagian kucing tidak berada di kandang itu",
          "Semua kucing berada di kandang itu",
        ],
        "Semua hewan di kandang itu kucing, dan tidak ada kucing yang dapat terbang, jadi tidak ada hewan di kandang itu yang dapat terbang."
      ),
      mc(
        "Semua dokter adalah lulusan fakultas kedokteran. Sebagian pegawai puskesmas adalah dokter. Kesimpulan yang tepat adalah …",
        "Sebagian pegawai puskesmas adalah lulusan fakultas kedokteran",
        [
          "Semua pegawai puskesmas adalah lulusan fakultas kedokteran",
          "Semua lulusan fakultas kedokteran bekerja di puskesmas",
          "Sebagian pegawai puskesmas bukan lulusan fakultas kedokteran",
          "Tidak ada pegawai puskesmas yang lulusan fakultas kedokteran",
        ],
        "Pegawai puskesmas yang dokter pasti lulusan fakultas kedokteran. Tentang pegawai lain tidak ada keterangan, jadi kita tidak tahu apakah sebagian bukan lulusan kedokteran."
      ),
      // Analitis 3
      mc(
        "Dari lima calon K, L, M, N, dan O akan dipilih tepat tiga orang. Jika K dipilih, L juga harus dipilih. M dan N tidak boleh dipilih bersama-sama. O pasti dipilih. Jika K dipilih, susunan yang mungkin adalah …",
        "K, L, O",
        ["K, M, O", "K, N, O", "K, M, N", "L, M, O"],
        "O pasti dipilih. Bila K dipilih, L juga harus dipilih, sehingga ketiga tempat sudah terisi K, L, dan O."
      ),
      mc(
        "Lima buku disusun berjajar di rak: Biologi, Fisika, Kimia, Matematika, dan Sejarah. Biologi paling kiri dan Matematika paling kanan. Kimia tepat di sebelah kanan Fisika. Sejarah tidak bersebelahan dengan Biologi. Buku yang berada di posisi tengah adalah …",
        "Kimia",
        ["Fisika", "Sejarah", "Matematika", "Tidak dapat ditentukan"],
        "Posisi 2, 3, dan 4 diisi Fisika, Kimia, dan Sejarah. Sejarah tidak boleh di posisi 2 (di sebelah Biologi), dan Fisika–Kimia harus berurutan, jadi Fisika di posisi 2, Kimia di posisi 3, dan Sejarah di posisi 4."
      ),
      mc(
        "Toko A tutup setiap 4 hari sekali dan toko B setiap 6 hari sekali. Hari ini, Senin, keduanya tutup bersamaan. Keduanya akan tutup bersamaan lagi pada hari …",
        "Sabtu",
        ["Jumat", "Minggu", "Senin", "Kamis"],
        "KPK dari 4 dan 6 adalah 12. Dua belas hari setelah Senin: 12 = 7 + 5, dan lima hari setelah Senin adalah Sabtu."
      ),
      // Numerik: berhitung 4
      num("Hasil 48 × 25 adalah …", 48 * 25, [1100, 1250, 960, 1320], "48 × 25 = 12 × 4 × 25 = 12 × 100 = 1.200."),
      num("Hasil 0,125 + 3/8 adalah …", 0.125 + 3 / 8, [0.25, 0.375, 0.625, 0.75], "0,125 = 1/8, jadi 1/8 + 3/8 = 4/8 = 0,5."),
      num("Hasil 40% × 2,5 adalah …", 0.4 * 2.5, [0.1, 10, 1.5, 0.4], "40% = 0,4, dan 0,4 × 2,5 = 1."),
      num("Nilai √0,0144 adalah …", 0.12, [0.012, 1.2, 0.0012, 0.14], "0,0144 = 144/10.000, jadi akarnya 12/100 = 0,12."),
      // Deret 4
      num("Suku berikutnya dari deret 2, 4, 7, 11, 16, … adalah …", 16 + 6, [21, 23, 20, 25], "Selisihnya naik satu-satu: 2, 3, 4, 5, lalu 6. 16 + 6 = 22."),
      num("Suku berikutnya dari deret 5, 10, 8, 16, 14, … adalah …", 14 * 2, [12, 30, 26, 32], "Polanya bergantian ×2 lalu −2: 5 → 10 → 8 → 16 → 14 → 28."),
      num("Suku berikutnya dari deret 0, 3, 8, 15, 24, … adalah …", 6 * 6 - 1, [33, 36, 32, 30], "Setiap suku adalah bilangan kuadrat dikurangi 1: 1−1, 4−1, 9−1, 16−1, 25−1, lalu 36−1 = 35."),
      num("Suku berikutnya dari deret 64, 32, 48, 24, 36, … adalah …", 36 / 2, [54, 12, 30, 72], "Polanya bergantian ÷2 lalu ×1,5: 64 → 32 → 48 → 24 → 36 → 18."),
      // Perbandingan kuantitatif 3
      qc("x = 0,6 × 0,6 dan y = 0,6. Hubungan x dan y adalah …", [0.6 * 0.6], [0.6], "x = 0,36, jadi x < y. Mengalikan dengan bilangan antara 0 dan 1 membuat hasilnya lebih kecil."),
      qc("x adalah rata-rata dari 4, 7, dan 10, sedangkan y adalah median dari 3, 7, dan 20. Hubungan x dan y adalah …", [(4 + 7 + 10) / 3], [7], "Rata-rata x = 21 ÷ 3 = 7, dan median y adalah nilai tengah, 7. Jadi x = y."),
      qc("x = 3/7 dan y = 4/9. Hubungan x dan y adalah …", [3 / 7], [4 / 9], "Bandingkan dengan perkalian silang: 3 × 9 = 27 dan 4 × 7 = 28, jadi 3/7 < 4/9."),
      // Soal cerita 4
      num(
        "Seseorang berkendara dari kota A ke kota B dengan kecepatan 60 km/jam dan kembali melalui jalan yang sama dengan kecepatan 40 km/jam. Kecepatan rata-rata perjalanan pulang-pergi itu adalah … km/jam",
        (2 * 60 * 40) / (60 + 40),
        [50, 45, 52, 100],
        "Misalkan jaraknya 120 km. Waktu pergi 2 jam dan pulang 3 jam, jadi 240 km ditempuh dalam 5 jam: 48 km/jam. Rata-rata kecepatan bukan rata-rata dari 60 dan 40."
      ),
      num(
        "Larutan gula sebanyak 20 liter berkadar 10% ditambah 5 liter air. Kadar gula larutan sekarang adalah …",
        ((20 * 0.1) / 25) * 100,
        [10, 7.5, 12.5, 2],
        "Gulanya tetap 2 liter, sedangkan volumenya menjadi 25 liter. 2 ÷ 25 = 8%.",
        { format: pct }
      ),
      num(
        "Harga sebuah barang setelah ditambah PPN 11% adalah Rp222.000. Harga barang sebelum PPN adalah …",
        222000 / 1.11,
        [197580, 199800, 211000, 220000],
        "Harga setelah PPN = 111% × harga awal, jadi harga awal = 222.000 ÷ 1,11 = 200.000. Mengurangi 11% dari 222.000 (hasilnya 197.580) keliru.",
        { format: rp }
      ),
      mc(
        "Sebuah kotak berisi 4 bola merah dan 6 bola biru. Dua bola diambil sekaligus secara acak. Peluang terambilnya dua bola merah adalah …",
        "2/15",
        ["4/25", "1/5", "2/5", "4/45"],
        "Banyak cara mengambil 2 dari 10 bola = 45. Banyak cara mengambil 2 dari 4 bola merah = 6. Peluangnya 6/45 = 2/15. Jawaban 4/25 keliru karena menganggap bola pertama dikembalikan."
      ),
      // Figural 10: series 6, analogy 2, odd 2
      series([0, 1], move(b3, -1), 4, "Kedua kotak hitam bergerak satu langkah berlawanan arah jarum jam mengelilingi tepi grid."),
      series([0, 1, 4, 7], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah."),
      series([8], grow([...b3].reverse()), 5, "Setiap langkah satu kotak tepi ikut hitam, berurutan berlawanan arah jarum jam dari kanan bawah."),
      series([5], move(T4.all, 3), 5, "Kotak hitam melompat tiga kotak dalam urutan membaca (kiri ke kanan, lalu turun ke baris berikutnya).", 4),
      series([3, 7], move(b3, 1), 4, "Kedua kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid."),
      fig(
        SERIES,
        stripFile([arrow(90), arrow(45), arrow(0), arrow(315)]),
        cellFile(arrow(270)),
        [cellFile(arrow(225)), cellFile(arrow(0)), cellFile(arrow(90)), cellFile(arrow(315))],
        "Panah berputar 45° berlawanan arah jarum jam setiap langkah: kanan, kanan atas, atas, kiri atas, lalu kiri."
      ),
      analogy([1, 4, 6], [0, 5, 7], 1),
      analogy([0, 1, 2, 6, 10], [3, 7, 8, 13, 14], 1, 4),
      oddTurn([0, 1, 4, 5, 6], 1),
      oddSym([[0, 4, 8], [2, 4, 6], [1, 4, 7], [0, 1, 2]], [0, 1, 5]),
    ]),
    // ------------------------------------------------------------ TKP 45
    ...tag("TKP", [
      // Pelayanan publik 8
      tkp(
        "Seorang warga datang mengurus akta kelahiran anaknya, tetapi lupa membawa salah satu dokumen yang datanya sebenarnya bisa Anda periksa di sistem. Anda …",
        [
          ["Memeriksa data itu di sistem dan melanjutkan prosesnya", 5],
          ["Memintanya pulang mengambil dokumen itu agar berkasnya lengkap sesuai daftar persyaratan", 3],
          ["Menerima berkasnya dan memintanya menyusulkan dokumen itu besok", 4],
          ["Menolak berkasnya dan memintanya mengantre ulang dari awal besok pagi setelah dokumennya lengkap", 2],
          ["Menyuruhnya mencari jasa pengurusan di luar kantor", 1],
        ],
        "Bila datanya dapat diperiksa langsung, warga tidak perlu dibebani dokumen tambahan."
      ),
      tkp(
        "Ketika Anda sedang melayani warga, telepon kantor berdering terus-menerus. Anda …",
        [
          ["Meminta izin sebentar kepada warga, mengangkat telepon, dan mencatat pesan untuk ditindaklanjuti", 5],
          ["Membiarkan telepon berdering sampai warga di depan saya selesai dilayani", 4],
          ["Mengangkat telepon dan melayani penelepon sampai selesai sambil warga di depan saya menunggu", 2],
          ["Meminta rekan di meja sebelah mengangkatnya", 3],
          ["Mencabut kabel telepon", 1],
        ],
        "Warga di depan tetap diutamakan, tetapi penelepon juga tidak diabaikan."
      ),
      tkp(
        "Seorang warga lanjut usia tidak bisa membaca formulir karena lupa membawa kacamata. Anda …",
        [
          ["Membacakan isi formulir dan membantunya mengisi", 5],
          ["Meminjamkan kaca pembesar yang tersedia di meja layanan dan menunggunya mengisi sendiri", 4],
          ["Memintanya mengajak anggota keluarganya yang bisa membaca", 3],
          ["Memintanya pulang mengambil kacamata agar tidak ada kesalahan pengisian data", 2],
          ["Melayani warga berikutnya lebih dulu", 1],
        ],
        "Respons terbaik langsung membantu warga menuntaskan urusannya."
      ),
      tkp(
        "Seorang warga mengunggah keluhan tentang pelayanan kantor Anda di media sosial. Sebagian isinya keliru. Anda, sebagai petugas yang ditunjuk, …",
        [
          ["Menghubunginya untuk meminta maaf atas bagian yang benar dan menjelaskan bagian yang keliru", 5],
          ["Membalas unggahannya dengan penjelasan lengkap disertai bukti", 4],
          ["Meminta warga itu menghapus unggahannya", 2],
          ["Menunggu sampai keluhan itu reda dengan sendirinya agar tidak menjadi perhatian banyak orang", 3],
          ["Melaporkan warga itu ke polisi atas pencemaran nama baik", 1],
        ],
        "Keluhan publik ditanggapi dengan mengakui kekurangan dan meluruskan informasi yang keliru secara langsung."
      ),
      tkp(
        "Anda melihat rekan memberi pelayanan yang lebih cepat kepada warga yang ia kenal. Anda …",
        [
          ["Mengingatkannya bahwa semua warga harus dilayani sesuai urutan", 5],
          ["Mengambil alih pelayanan warga lain yang menunggu agar antrean tidak terlalu lama", 3],
          ["Melaporkannya kepada atasan agar ia mendapat teguran dan tidak mengulanginya lagi", 4],
          ["Diam saja karena itu urusannya", 2],
          ["Ikut mendahulukan warga yang saya kenal", 1],
        ],
        "Perlakuan istimewa merusak keadilan pelayanan. Mengingatkan rekan secara langsung adalah langkah pertama yang tepat."
      ),
      tkp(
        "Seorang warga dari desa terpencil datang setelah menempuh perjalanan jauh, tetapi layanan yang ia butuhkan hanya tersedia di kantor kabupaten. Anda …",
        [
          ["Menjelaskan prosedurnya dan membantu menghubungi kantor kabupaten untuk memastikan kebutuhannya", 5],
          ["Memberi tahu alamat kantor kabupaten", 3],
          ["Menyarankannya mengajukan layanan itu secara daring dari desa agar tidak perlu bepergian jauh lagi", 4],
          ["Memintanya bertanya kepada kepala desanya", 2],
          ["Mengatakan bahwa itu bukan layanan kantor ini", 1],
        ],
        "Warga yang salah tempat tetap dibantu sampai jelas ke mana dan bagaimana urusannya diselesaikan."
      ),
      tkp(
        "Kantor Anda menetapkan standar waktu layanan 30 menit, tetapi sebuah permohonan rumit membutuhkan waktu lebih lama. Anda …",
        [
          ["Memberi tahu warga sejak awal perkiraan waktunya dan alasannya", 5],
          ["Mengerjakannya secepat mungkin walaupun pemeriksaan berkasnya menjadi kurang teliti", 2],
          ["Meminta warga datang lagi besok", 3],
          ["Mengerjakan permohonan itu setelah jam layanan agar standar waktu untuk warga lain tetap terpenuhi", 4],
          ["Menolak permohonan itu", 1],
        ],
        "Keterbukaan tentang waktu layanan membuat warga dapat merencanakan waktunya. Mengorbankan ketelitian merugikan warga."
      ),
      tkp(
        "Seorang warga meminta Anda menuliskan nomor telepon pribadi agar ia dapat bertanya kapan saja. Anda …",
        [
          ["Memberikan nomor layanan resmi kantor dan menjelaskan jam layanannya", 5],
          ["Memberikan nomor pribadi karena ingin membantu warga", 2],
          ["Mencatat nomornya dan menjanjikan akan menghubunginya bila ada perkembangan berkas", 4],
          ["Mengatakan bahwa nomor pribadi saya bersifat rahasia dan tidak dapat diberikan kepada siapa pun", 3],
          ["Mengabaikan permintaannya", 1],
        ],
        "Pertanyaan warga dilayani lewat kanal resmi agar tercatat dan dapat dijawab petugas mana pun."
      ),
      // Jejaring kerja 7
      tkp(
        "Anda dan rekan dari dinas lain ditugaskan menyusun laporan bersama, tetapi rekan itu jarang membalas pesan. Anda …",
        [
          ["Mengajaknya bertemu untuk membagi tugas dan menyepakati jadwal", 5],
          ["Mengerjakan seluruh laporan sendiri lalu mencantumkan namanya sebagai penyusun", 2],
          ["Mengirim pengingat tertulis kepadanya", 4],
          ["Melapor kepada atasan bahwa rekan itu tidak dapat diajak bekerja sama dalam penyusunan laporan", 3],
          ["Menunggu sampai ia menghubungi saya", 1],
        ],
        "Kerja sama lintas instansi berjalan lancar bila pembagian tugas dan jadwalnya disepakati bersama."
      ),
      tkp(
        "Kantor Anda mendapat bantuan tenaga ahli dari sebuah lembaga swadaya masyarakat. Beberapa rekan meragukan kemampuan mereka. Anda …",
        [
          ["Mengajak rekan-rekan bekerja sama dan menilai hasil kerja mereka secara objektif", 5],
          ["Bekerja sama dengan tenaga ahli itu", 4],
          ["Menghindari bekerja dengan mereka sampai ada bukti bahwa kemampuan mereka memang sesuai", 2],
          ["Mendukung pendapat rekan-rekan", 1],
          ["Meminta atasan menjelaskan alasan memilih lembaga itu kepada seluruh pegawai sebelum kerja sama dimulai", 3],
        ],
        "Mitra dinilai dari hasil kerjanya, bukan dari prasangka."
      ),
      tkp(
        "Anda menemukan bahwa unit lain sedang mengerjakan program yang mirip dengan program unit Anda. Anda …",
        [
          ["Menghubungi unit itu untuk menyatukan atau membagi program agar tidak tumpang tindih", 5],
          ["Mempercepat program unit saya agar selesai lebih dulu", 2],
          ["Melaporkan kemiripan itu kepada atasan", 4],
          ["Mengubah sedikit program unit saya agar tidak terlihat sama", 3],
          ["Membiarkannya karena anggarannya berbeda", 1],
        ],
        "Koordinasi antarunit menghemat anggaran dan memperbesar dampak program."
      ),
      tkp(
        "Dalam kerja kelompok lintas bagian, seorang anggota mendominasi diskusi sehingga anggota lain jarang berbicara. Anda …",
        [
          ["Mengusulkan agar setiap anggota mendapat giliran berpendapat", 5],
          ["Menyampaikan pendapat saya lebih keras agar terdengar oleh seluruh anggota kelompok", 2],
          ["Menyampaikan usul saya secara tertulis kepada ketua kelompok setelah diskusi selesai agar tetap dipertimbangkan", 3],
          ["Mengajak anggota yang pendiam berbicara", 4],
          ["Diam saja sampai diskusi selesai", 1],
        ],
        "Diskusi yang memberi kesempatan setara menghasilkan keputusan yang lebih baik."
      ),
      tkp(
        "Anda diundang mengikuti komunitas praktisi dari berbagai instansi yang berbagi pengalaman setiap bulan. Anda …",
        [
          ["Bergabung dan ikut berbagi pengalaman kerja saya", 5],
          ["Bergabung dan mendengarkan pengalaman anggota lain tanpa banyak terlibat dalam diskusi", 3],
          ["Bergabung bila kegiatannya diadakan pada jam kerja", 2],
          ["Menolak karena sudah terlalu sibuk", 1],
          ["Bergabung dan mengajak rekan sekantor yang tertarik", 4],
        ],
        "Jejaring profesional bermanfaat bila setiap anggota ikut memberi, bukan hanya menerima."
      ),
      tkp(
        "Sebuah perusahaan swasta menawarkan bantuan dana kegiatan kepada kantor Anda dengan syarat logo mereka dipasang besar di setiap acara. Anda …",
        [
          ["Menyampaikan tawaran itu kepada atasan untuk ditinjau sesuai aturan kerja sama", 5],
          ["Menerimanya karena kegiatan kantor membutuhkan dana", 1],
          ["Menolaknya langsung tanpa melapor kepada atasan", 2],
          ["Menegosiasikan ukuran logo itu sebelum melapor kepada atasan agar tawarannya lebih pantas diterima", 3],
          ["Meminta mereka mengajukan tawaran secara tertulis", 4],
        ],
        "Kerja sama dengan pihak swasta harus melalui prosedur resmi agar tidak menimbulkan konflik kepentingan."
      ),
      tkp(
        "Anda sedang menyiapkan acara bersama pemerintah desa, dan kepala desa meminta perubahan rencana mendadak. Anda …",
        [
          ["Membahas perubahan itu bersama dan menyesuaikan rencana bila memungkinkan", 5],
          ["Menuruti semua permintaannya", 3],
          ["Menolak karena rencana sudah disepakati", 2],
          ["Meminta kepala desa menyampaikan perubahan itu secara tertulis kepada atasan saya", 4],
          ["Menjalankan rencana lama tanpa memberi tahu", 1],
        ],
        "Kemitraan menuntut keluwesan dan pembahasan bersama atas perubahan."
      ),
      // Sosial budaya 8
      tkp(
        "Warga di tempat tugas Anda biasa datang terlambat ke pertemuan karena menganggap jadwal hanya perkiraan. Anda …",
        [
          ["Menyesuaikan diri sambil mengajak warga menyepakati waktu mulai yang ditepati bersama", 5],
          ["Memulai pertemuan tepat waktu walau warga belum datang", 3],
          ["Datang terlambat juga agar sesuai kebiasaan setempat", 2],
          ["Menjadwalkan pertemuan satu jam lebih awal dari waktu yang sebenarnya", 4],
          ["Menegur warga yang terlambat di depan umum", 1],
        ],
        "Adaptasi budaya tetap bisa disertai upaya membangun kebiasaan baik secara bersama."
      ),
      tkp(
        "Seorang rekan mengenakan pakaian adat daerahnya pada hari budaya kantor, dan beberapa rekan menertawakannya. Anda …",
        [
          ["Mengapresiasi pakaiannya dan mengingatkan rekan-rekan untuk saling menghargai", 5],
          ["Memuji pakaiannya", 4],
          ["Diam saja agar suasana tidak tegang", 2],
          ["Ikut tertawa", 1],
          ["Menyarankan rekan itu memakai pakaian yang lebih umum pada acara berikutnya agar tidak ditertawakan", 3],
        ],
        "Respons terbaik menghargai keragaman sekaligus menghentikan ejekan."
      ),
      tkp(
        "Anda ditugaskan di daerah yang sebagian besar warganya memakai bahasa daerah yang belum Anda kuasai. Anda …",
        [
          ["Belajar bahasa daerah itu sedikit demi sedikit", 5],
          ["Meminta rekan setempat menjadi penerjemah setiap kali saya berbicara dengan warga", 3],
          ["Tetap memakai bahasa Indonesia karena itu bahasa resmi dan semua warga seharusnya memahaminya", 2],
          ["Belajar beberapa sapaan dalam bahasa daerah itu", 4],
          ["Mengajukan pindah tugas", 1],
        ],
        "Mau mempelajari bahasa setempat mempererat hubungan dengan warga."
      ),
      tkp(
        "Saat kerja bakti di lingkungan Anda, sebagian warga hanya menonton. Anda …",
        [
          ["Mengajak mereka bergabung dengan menawarkan tugas yang ringan", 5],
          ["Tetap bekerja tanpa menghiraukan mereka karena kerja bakti bersifat sukarela", 3],
          ["Meminta ketua RT menegur mereka", 2],
          ["Bekerja lebih giat agar mereka terdorong ikut membantu setelah melihat contoh dari saya", 4],
          ["Ikut berhenti bekerja", 1],
        ],
        "Ajakan langsung dengan tugas yang sesuai lebih efektif daripada teguran."
      ),
      tkp(
        "Anda tinggal di kompleks yang warganya beragam agama. Menjelang hari raya salah satu agama, panitia meminta bantuan menjaga keamanan. Anda …",
        [
          ["Ikut membantu menjaga keamanan", 5],
          ["Menyumbang konsumsi bagi petugas jaga tetapi tidak ikut berjaga karena bukan hari raya agama saya", 3],
          ["Mengajak tetangga lain ikut berjaga", 4],
          ["Menolak karena bukan hari raya saya", 1],
          ["Menyarankan panitia meminta bantuan kepada satpam kompleks agar warga lain tidak terganggu", 2],
        ],
        "Membantu tetangga beragama lain merayakan hari besarnya dengan aman adalah wujud toleransi."
      ),
      tkp(
        "Anak tetangga Anda yang berbeda suku sering diejek teman-temannya di lingkungan. Anda …",
        [
          ["Menasihati anak-anak itu dan berbicara dengan orang tua mereka", 5],
          ["Menghibur anak yang diejek", 4],
          ["Melarang anak saya bermain dengan anak-anak yang mengejek agar tidak ikut terpengaruh", 3],
          ["Membiarkannya karena itu masalah anak-anak yang biasanya akan selesai sendiri", 2],
          ["Ikut menertawakannya", 1],
        ],
        "Ejekan berbasis suku sejak kecil perlu dihentikan bersama orang tua."
      ),
      tkp(
        "Di sebuah pertemuan warga, terjadi perdebatan sengit antara kelompok tua dan muda tentang penggunaan dana kas. Anda …",
        [
          ["Mengusulkan agar kedua pihak menyampaikan usulan dan menimbangnya dengan data", 5],
          ["Mendukung kelompok tua karena lebih berpengalaman", 2],
          ["Mendukung kelompok muda karena idenya lebih segar dan sesuai dengan kebutuhan zaman sekarang", 3],
          ["Mengusulkan voting", 4],
          ["Meninggalkan pertemuan", 1],
        ],
        "Perbedaan pendapat antarkelompok diselesaikan dengan menimbang usulan secara terbuka, bukan berpihak karena usia."
      ),
      tkp(
        "Seorang warga pendatang di lingkungan Anda kesulitan mengurus surat pindah. Anda …",
        [
          ["Menjelaskan prosedurnya dan menemaninya ke kantor kelurahan bila perlu", 5],
          ["Memberi tahu alamat kantor kelurahan", 3],
          ["Menyarankannya bertanya kepada ketua RT", 4],
          ["Menyarankannya memakai jasa calo agar prosesnya lebih cepat selesai", 1],
          ["Membiarkannya mengurus sendiri karena urusan pindah adalah tanggung jawab masing-masing warga", 2],
        ],
        "Membantu pendatang beradaptasi adalah wujud kepedulian sosial. Calo justru membuka peluang pungutan liar."
      ),
      // Teknologi informasi dan komunikasi 7
      tkp(
        "Anda menerima surel dari alamat yang mirip alamat kantor, berisi lampiran berekstensi .exe dan meminta segera dibuka. Anda …",
        [
          ["Tidak membuka lampiran itu dan melaporkannya ke bagian TI", 5],
          ["Menghapus surel itu", 4],
          ["Meneruskannya kepada rekan untuk bertanya apakah mereka juga menerimanya", 2],
          ["Membalas surel itu untuk menanyakan identitas pengirimnya sebelum membuka lampiran", 3],
          ["Membuka lampirannya", 1],
        ],
        "Lampiran program dari alamat mencurigakan berisiko berisi perangkat lunak jahat. Melapor ke TI melindungi seluruh kantor."
      ),
      tkp(
        "Kantor Anda menyediakan layanan pengaduan daring, tetapi banyak warga lanjut usia belum bisa memakainya. Anda …",
        [
          ["Mengusulkan tetap membuka pengaduan langsung dan membantu warga mengisinya", 5],
          ["Membuat video panduan pemakaian layanan daring dan menyebarkannya di media sosial kantor", 3],
          ["Mengajari warga yang datang cara memakai layanan pengaduan daring itu satu per satu", 4],
          ["Meminta warga lanjut usia mengajak anaknya", 2],
          ["Menutup pengaduan langsung", 1],
        ],
        "Digitalisasi layanan tidak boleh meninggalkan warga yang belum bisa memakainya."
      ),
      tkp(
        "Kata sandi akun aplikasi kantor Anda sudah lama tidak diganti dan sama dengan akun pribadi Anda. Anda …",
        [
          ["Menggantinya dengan kata sandi kuat yang berbeda untuk setiap akun", 5],
          ["Mengganti kata sandi akun kantor saja", 4],
          ["Menuliskan kata sandi di kertas yang ditempel di meja agar tidak lupa ketika menggantinya", 1],
          ["Membiarkannya karena belum pernah ada masalah", 2],
          ["Menggantinya bila bagian TI mewajibkan penggantian kata sandi untuk semua pegawai", 3],
        ],
        "Kata sandi yang kuat dan berbeda untuk setiap akun mencegah kebocoran berantai."
      ),
      tkp(
        "Anda diminta membuat infografik layanan kantor, padahal Anda belum terbiasa memakai aplikasi desain. Anda …",
        [
          ["Mempelajari aplikasi desain sederhana dan meminta masukan rekan", 5],
          ["Meminta rekan yang mahir membuatkannya", 3],
          ["Membuat infografik dengan aplikasi pengolah kata yang saya kuasai walaupun hasilnya kurang menarik", 4],
          ["Mengambil infografik instansi lain dan mengganti logonya", 1],
          ["Menunda sampai ada pelatihan", 2],
        ],
        "Kemauan mempelajari alat baru bernilai tertinggi. Mengambil karya instansi lain melanggar hak cipta."
      ),
      tkp(
        "Grup percakapan kantor dipenuhi pesan di luar urusan pekerjaan sehingga informasi penting tenggelam. Anda …",
        [
          ["Mengusulkan grup terpisah khusus untuk informasi kedinasan", 5],
          ["Menyematkan pesan penting di grup", 4],
          ["Keluar dari grup itu", 1],
          ["Menegur anggota yang mengirim pesan di luar urusan pekerjaan secara langsung di grup", 2],
          ["Membaca grup itu sekali sehari saja agar tidak terganggu oleh pesan yang tidak penting", 3],
        ],
        "Memisahkan kanal kedinasan membuat informasi penting mudah ditemukan."
      ),
      tkp(
        "Anda menyadari laptop kantor Anda sering lambat karena aplikasinya belum diperbarui. Anda …",
        [
          ["Memperbarui aplikasi resmi atau meminta bantuan bagian TI", 5],
          ["Memasang aplikasi pembersih dari situs tidak resmi agar laptop lebih cepat", 1],
          ["Memakai laptop pribadi untuk bekerja sambil menunggu laptop kantor diperbaiki oleh bagian TI", 2],
          ["Melaporkannya kepada bagian TI", 4],
          ["Tetap memakainya seperti biasa", 3],
        ],
        "Pembaruan resmi menjaga kinerja dan keamanan. Aplikasi tidak resmi dan perangkat pribadi berisiko bagi data kantor."
      ),
      tkp(
        "Seorang warga mengirim pesan berisi kritik pedas di akun media sosial kantor yang Anda kelola. Anda …",
        [
          ["Membalas dengan sopan, berterima kasih atas masukannya, dan menindaklanjuti isinya", 5],
          ["Menjawab pesan itu dengan santun", 4],
          ["Menghapus pesannya agar tidak dibaca orang lain", 1],
          ["Membalas dengan menjelaskan bahwa kritik itu keliru dan kantor sudah bekerja sesuai prosedur", 2],
          ["Membiarkannya tanpa balasan", 3],
        ],
        "Kritik di kanal resmi ditanggapi dengan sopan dan ditindaklanjuti, bukan dihapus atau dibantah tanpa memeriksa."
      ),
      // Profesionalisme 8
      tkp(
        "Anda mendapat tugas yang sama sekali tidak Anda sukai. Anda …",
        [
          ["Mengerjakannya sebaik mungkin", 5],
          ["Mengerjakannya sambil meminta atasan memberi tugas lain di kesempatan berikutnya", 4],
          ["Mengerjakannya seadanya agar cepat selesai dan bisa kembali ke tugas yang lebih saya sukai", 2],
          ["Meminta rekan menukar tugasnya dengan tugas saya", 3],
          ["Menolak tugas itu", 1],
        ],
        "Profesional mengerjakan tugas dengan sungguh-sungguh, terlepas dari suka atau tidak."
      ),
      tkp(
        "Anda menyadari tidak akan dapat menyelesaikan tugas tepat waktu karena data dari bagian lain terlambat. Anda …",
        [
          ["Memberi tahu atasan sejak awal disertai rencana penyelesaian yang baru", 5],
          ["Mengerjakan bagian yang tidak bergantung pada data itu lebih dulu", 4],
          ["Mengisi bagian yang kosong dengan perkiraan agar tugas selesai tepat waktu", 1],
          ["Menunggu data datang tanpa memberi tahu siapa pun", 2],
          ["Menjelaskan kepada atasan setelah tenggat lewat bahwa keterlambatan itu disebabkan oleh bagian lain", 3],
        ],
        "Hambatan dikomunikasikan sejak awal bersama jalan keluarnya, bukan ditutupi dengan data perkiraan."
      ),
      tkp(
        "Anda diminta atasan menandatangani daftar penerimaan barang yang belum Anda periksa. Anda …",
        [
          ["Memeriksa barangnya dulu sebelum menandatangani", 5],
          ["Menandatangani karena atasan sudah memeriksanya", 2],
          ["Menandatangani dengan catatan bahwa barang belum saya periksa", 3],
          ["Meminta rekan memeriksanya untuk saya", 4],
          ["Menandatangani tanpa bertanya apa pun", 1],
        ],
        "Tanda tangan adalah pertanggungjawaban. Barang diperiksa dulu sebelum diterima."
      ),
      tkp(
        "Seorang rekan senior sering menyerahkan pekerjaannya kepada Anda dengan alasan Anda lebih muda. Anda …",
        [
          ["Menyampaikan dengan sopan beban tugas saya dan mengusulkan pembagian yang adil", 5],
          ["Mengerjakannya agar hubungan kerja tetap baik", 3],
          ["Melaporkannya kepada atasan", 4],
          ["Menolak dengan kasar karena itu bukan tugas saya dan saya tidak mau dimanfaatkan", 2],
          ["Mengerjakannya dengan asal-asalan", 1],
        ],
        "Pembagian kerja yang tidak adil dibicarakan langsung dan sopan sebelum dibawa ke atasan."
      ),
      tkp(
        "Saat dinas luar kota, sisa uang harian Anda masih banyak karena makan disediakan panitia. Anda …",
        [
          ["Mempertanggungjawabkan sesuai aturan biaya perjalanan dinas", 5],
          ["Memakai sisa uang itu untuk membeli oleh-oleh bagi rekan kantor", 2],
          ["Menyimpan sisa uang itu karena sudah menjadi hak saya", 3],
          ["Menanyakan aturan pertanggungjawabannya kepada bagian keuangan", 4],
          ["Membuat kuitansi makan tambahan", 1],
        ],
        "Biaya perjalanan dinas dipertanggungjawabkan sesuai aturan. Membuat kuitansi fiktif adalah pemalsuan."
      ),
      tkp(
        "Anda ditunjuk menjadi ketua tim, padahal ada anggota yang lebih senior. Anda …",
        [
          ["Memimpin dengan melibatkan dan menghargai pengalaman anggota senior", 5],
          ["Menyerahkan keputusan penting kepada anggota senior agar tidak terjadi gesekan dalam tim", 3],
          ["Menegaskan kepada semua anggota bahwa saya ketuanya", 2],
          ["Meminta atasan menunjuk anggota senior saja", 1],
          ["Meminta saran anggota senior sebelum mengambil setiap keputusan penting dalam tim", 4],
        ],
        "Pemimpin yang baik tetap bertanggung jawab atas keputusan sambil memanfaatkan pengalaman anggotanya."
      ),
      tkp(
        "Anda mengetahui bahwa pekerjaan Anda dinilai lebih baik daripada rekan, padahal sebagian besar hasilnya dikerjakan bersama. Anda …",
        [
          ["Menyampaikan kepada atasan bahwa hasil itu kerja bersama", 5],
          ["Mengucapkan terima kasih kepada rekan atas bantuannya", 3],
          ["Diam saja karena penilaian itu keputusan atasan", 2],
          ["Mengajak rekan bersama-sama menemui atasan untuk menjelaskan pembagian kerja yang sebenarnya", 4],
          ["Menceritakan penilaian itu kepada rekan-rekan lain", 1],
        ],
        "Jujur tentang kontribusi rekan menjaga keadilan dan kepercayaan dalam tim."
      ),
      tkp(
        "Pada hari kerja, Anda diajak keluarga berlibur dan berencana mengisi daftar hadir dari jauh lewat aplikasi. Anda …",
        [
          ["Mengajukan cuti resmi bila ingin ikut berlibur", 5],
          ["Tidak ikut berlibur", 4],
          ["Ikut berlibur dan tetap mengerjakan tugas dari jauh lewat laptop", 2],
          ["Meminta izin lisan kepada atasan untuk tidak masuk satu hari tanpa mengajukan cuti", 3],
          ["Mengisi daftar hadir dari tempat liburan", 1],
        ],
        "Ketidakhadiran diatur lewat cuti resmi. Mengisi daftar hadir dari tempat lain adalah ketidakjujuran."
      ),
      // Anti-radikalisme 7
      tkp(
        "Dalam sebuah kajian yang Anda ikuti, penceramah menyebut bahwa menghormati bendera negara adalah perbuatan terlarang. Anda …",
        [
          ["Tidak menerima pendapat itu dan bertanya kepada tokoh agama lain yang lebih kredibel", 5],
          ["Berhenti menghadiri kajian tersebut", 4],
          ["Menerima pendapat itu karena penceramahnya terkenal dan memiliki banyak pengikut di media sosial", 1],
          ["Berdebat dengan penceramah di tengah kajian", 2],
          ["Menceritakannya kepada keluarga", 3],
        ],
        "Pendapat yang menolak simbol negara perlu dikritisi dan dikonfirmasi kepada tokoh yang kredibel."
      ),
      tkp(
        "Seorang teman mengajak Anda menyumbang untuk sebuah yayasan, tetapi Anda mendengar dananya dipakai untuk mendukung kelompok bersenjata. Anda …",
        [
          ["Tidak menyumbang dan menyampaikan informasi itu kepada pihak berwenang", 5],
          ["Menolak ajakan itu", 4],
          ["Menyumbang sedikit agar teman tidak tersinggung", 1],
          ["Menyumbang setelah teman itu meyakinkan bahwa dananya hanya dipakai untuk kegiatan sosial", 2],
          ["Menanyakan laporan keuangan yayasan itu kepada teman tersebut", 3],
        ],
        "Pendanaan kelompok bersenjata adalah bagian dari terorisme. Informasinya diserahkan kepada pihak berwenang."
      ),
      tkp(
        "Anda melihat seorang rekan menyimpan gambar bendera kelompok terlarang di meja kerjanya. Anda …",
        [
          ["Menanyakan maksudnya dan menyampaikannya kepada atasan bila mengarah pada dukungan", 5],
          ["Langsung melaporkannya kepada atasan", 4],
          ["Mencopot gambar itu diam-diam", 2],
          ["Membiarkannya karena itu barang pribadi yang disimpan di meja kerjanya sendiri", 1],
          ["Membicarakannya dengan rekan lain", 3],
        ],
        "Klarifikasi langsung lalu laporan kepada atasan bila perlu adalah langkah yang adil dan tepat."
      ),
      tkp(
        "Seorang kerabat mulai menolak bergaul dengan orang di luar kelompoknya dan menyebut mereka kafir. Anda …",
        [
          ["Mengajaknya berdialog dan mengenalkannya pada pemahaman yang moderat", 5],
          ["Menjaga jarak darinya", 2],
          ["Membiarkannya karena itu pilihan pribadinya dan setiap orang bebas menentukan pergaulannya", 3],
          ["Memberi tahu keluarga besar agar ikut memperhatikan perubahan sikap dan pergaulannya", 4],
          ["Memutuskan hubungan keluarga", 1],
        ],
        "Dialog dan pemahaman moderat membantu mencegah sikap eksklusif yang mengarah pada radikalisme."
      ),
      tkp(
        "Anda menemukan akun media sosial yang mengajarkan cara merakit bahan peledak. Anda …",
        [
          ["Melaporkan akun itu kepada platform dan pihak berwenang", 5],
          ["Memakai fitur laporan di platform itu", 4],
          ["Menyimpan tautannya untuk berjaga-jaga bila suatu saat dibutuhkan sebagai bukti", 1],
          ["Membagikan tautannya ke grup agar orang lain waspada terhadap akun itu", 2],
          ["Mengabaikannya", 3],
        ],
        "Konten berbahaya dilaporkan kepada platform dan aparat, bukan disebarkan."
      ),
      tkp(
        "Anak Anda bercerita bahwa seorang pengisi kegiatan di sekolahnya mengajak siswa tidak mengikuti upacara. Anda …",
        [
          ["Menjelaskan makna upacara kepada anak dan melapor kepada pihak sekolah", 5],
          ["Memberi anak pengertian tentang makna upacara", 4],
          ["Melarang anak ikut kegiatan apa pun di sekolah", 2],
          ["Mendatangi pengisi kegiatan itu dan menegurnya", 3],
          ["Membiarkannya", 1],
        ],
        "Anak diberi pemahaman, dan sekolah perlu tahu agar dapat menindaklanjuti."
      ),
      tkp(
        "Sebuah kelompok di lingkungan Anda menolak warga baru karena berbeda keyakinan. Anda …",
        [
          ["Mengajak tokoh masyarakat menegaskan bahwa semua warga berhak tinggal dengan aman", 5],
          ["Menyambut warga baru itu secara pribadi", 4],
          ["Mendukung kelompok itu agar lingkungan tetap seragam", 1],
          ["Diam karena takut berselisih", 2],
          ["Menyarankan warga baru mencari tempat tinggal lain yang warganya lebih beragam agar aman", 3],
        ],
        "Penolakan berdasarkan keyakinan bertentangan dengan konstitusi. Tokoh masyarakat berperan meneguhkan hak semua warga."
      ),
    ]),
  ],
};
