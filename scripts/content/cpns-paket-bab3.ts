/**
 * CPNS course, Bab 3 (TWK, UUD 1945, NKRI & Bhinneka Tunggal Ika): extra Ujian
 * Bab packages (Dec 2026). Paket B is the level of the first Ujian Bab; Paket C
 * steps up to real-exam difficulty. Every question is our own.
 */
import { mc, tag, type CpnsTest } from "./cpns-types";

const paketB: CpnsTest = {
  title: "Ujian Bab 3 — UUD 1945, NKRI & Bhinneka Tunggal Ika (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TWK", [
    mc(
      "UUD 1945 berlaku untuk pertama kalinya pada periode …",
      "18 Agustus 1945 – 27 Desember 1949",
      ["27 Desember 1949 – 17 Agustus 1950", "17 Agustus 1950 – 5 Juli 1959", "5 Juli 1959 – sekarang", "18 Agustus 1945 – 5 Juli 1959"],
      "UUD 1945 berlaku 1945–1949, lalu Konstitusi RIS (1949–1950), UUDS 1950 (1950–1959), dan UUD 1945 kembali sejak Dekrit 5 Juli 1959."
    ),
    mc(
      "Indonesia kembali menjadi negara kesatuan dengan berlakunya UUDS pada …",
      "17 Agustus 1950",
      ["27 Desember 1949", "5 Juli 1959", "18 Agustus 1945", "1 Oktober 1965"],
      "Negara serikat hanya bertahan sekitar delapan bulan; UUDS 1950 berlaku mulai 17 Agustus 1950."
    ),
    mc(
      "Amendemen kedua UUD 1945 disahkan pada tahun …",
      "2000",
      ["1999", "2001", "2002", "1998"],
      "Amendemen pertama 1999, kedua 2000, ketiga 2001, dan keempat 2002."
    ),
    mc(
      "Menurut Pasal 7 UUD 1945, Presiden dan Wakil Presiden memegang jabatan selama …",
      "lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan",
      ["lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama tanpa batasan berapa kali masa jabatan", "tujuh tahun tanpa dapat dipilih kembali", "empat tahun dan dapat dipilih kembali dua kali", "sepuluh tahun dalam satu kali masa jabatan"],
      "Pembatasan dua periode ditegaskan dalam amendemen pertama (1999)."
    ),
    mc(
      "Lembaga yang melantik Presiden dan Wakil Presiden adalah …",
      "MPR",
      ["DPR", "Mahkamah Agung", "Mahkamah Konstitusi", "KPU"],
      "Pasal 3 ayat (2): MPR melantik Presiden dan/atau Wakil Presiden."
    ),
    mc(
      "Ketentuan bahwa DPR memegang kekuasaan membentuk undang-undang terdapat dalam UUD 1945 …",
      "Pasal 20 ayat (1)",
      ["Pasal 5 ayat (1)", "Pasal 22 ayat (1)", "Pasal 24 ayat (1)", "Pasal 3 ayat (1)"],
      "Pasal 20 ayat (1) memberi kekuasaan membentuk undang-undang kepada DPR; Pasal 5 ayat (1) memberi Presiden hak mengajukan rancangan undang-undang."
    ),
    mc(
      "Lembaga negara yang memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah …",
      "Badan Pemeriksa Keuangan",
      ["Bank Indonesia", "Kementerian Keuangan", "Komisi Pemberantasan Korupsi", "Ombudsman"],
      "Pasal 23E ayat (1): BPK yang bebas dan mandiri memeriksa pengelolaan dan tanggung jawab keuangan negara."
    ),
    mc(
      "Komisi Yudisial berwenang mengusulkan pengangkatan …",
      "hakim agung",
      ["hakim konstitusi", "jaksa agung", "ketua DPR", "anggota BPK"],
      "Pasal 24B ayat (1): Komisi Yudisial mengusulkan pengangkatan hakim agung."
    ),
    mc(
      "Menurut Pasal 24 ayat (2) UUD 1945, kekuasaan kehakiman dilakukan oleh …",
      "Mahkamah Agung beserta badan peradilan di bawahnya dan Mahkamah Konstitusi",
      ["Mahkamah Agung beserta badan peradilan di bawahnya, Komisi Yudisial, dan Kejaksaan Agung", "Mahkamah Konstitusi dan Kejaksaan Agung", "Komisi Yudisial dan Kejaksaan Agung", "Mahkamah Agung saja"],
      "Komisi Yudisial adalah lembaga pengusul dan pengawas hakim, bukan pelaku kekuasaan kehakiman."
    ),
    mc(
      "Hak DPR untuk menyatakan pendapat atas kebijakan pemerintah, kejadian luar biasa, atau dugaan pelanggaran hukum oleh Presiden disebut hak …",
      "menyatakan pendapat",
      ["interpelasi", "angket", "imunitas", "budget"],
      "Interpelasi: meminta keterangan. Angket: penyelidikan. Menyatakan pendapat: menyampaikan sikap DPR, termasuk dugaan pelanggaran oleh Presiden."
    ),
    mc(
      "Pasal 28E ayat (3) UUD 1945 menjamin hak setiap orang atas kebebasan …",
      "berserikat, berkumpul, dan mengeluarkan pendapat",
      ["memilih pekerjaan dan tempat tinggal", "memeluk agama dan beribadat", "mendapat pendidikan dan pengajaran", "memperoleh jaminan sosial"],
      "Kebebasan memeluk agama ada di Pasal 28E ayat (1); berserikat, berkumpul, dan berpendapat di ayat (3)."
    ),
    mc(
      "Menurut Pasal 31 ayat (4) UUD 1945, anggaran pendidikan diprioritaskan sekurang-kurangnya …",
      "20% dari APBN dan APBD",
      ["10% dari APBN", "15% dari APBN dan APBD", "25% dari APBD", "30% dari APBN"],
      "Negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN dan APBD."
    ),
    mc(
      "Cabang-cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak, menurut Pasal 33 ayat (2) UUD 1945, …",
      "dikuasai oleh negara",
      ["diserahkan kepada swasta", "dikelola koperasi", "dimiliki oleh pemerintah daerah", "dikelola perusahaan asing"],
      "Pasal 33 ayat (2) menegaskan penguasaan negara atas cabang produksi yang penting dan menguasai hajat hidup orang banyak."
    ),
    mc(
      "Menurut Pasal 34 ayat (2) UUD 1945, negara mengembangkan …",
      "sistem jaminan sosial bagi seluruh rakyat",
      ["sistem pertahanan rakyat semesta", "sistem pendidikan nasional", "sistem perekonomian kerakyatan", "sistem pemilihan umum"],
      "Pasal 34 ayat (2): negara mengembangkan sistem jaminan sosial bagi seluruh rakyat dan memberdayakan masyarakat yang lemah."
    ),
    mc(
      "Hak setiap warga negara atas pekerjaan dan penghidupan yang layak bagi kemanusiaan diatur dalam UUD 1945 …",
      "Pasal 27 ayat (2)",
      ["Pasal 27 ayat (1)", "Pasal 28 ayat (1)", "Pasal 31 ayat (1)", "Pasal 34 ayat (1)"],
      "Pasal 27 ayat (1) tentang persamaan di depan hukum, ayat (2) tentang pekerjaan dan penghidupan yang layak."
    ),
    mc(
      "Contoh perwujudan kepulauan nusantara sebagai satu kesatuan politik adalah …",
      "berlakunya satu hukum nasional yang mengabdi pada kepentingan nasional di seluruh wilayah",
      ["kekayaan alam di setiap pulau menjadi milik daerah itu saja", "setiap pulau berhak membentuk angkatan bersenjata sendiri untuk menjaga keamanan wilayah dan perairannya masing-masing", "budaya daerah diseragamkan menjadi satu budaya", "setiap provinsi memakai mata uangnya sendiri"],
      "Kesatuan politik mencakup satu wilayah, satu ideologi, dan satu hukum nasional."
    ),
    mc(
      "Dalam wawasan nusantara, ancaman terhadap satu pulau atau daerah dianggap sebagai ancaman terhadap seluruh bangsa. Ini adalah perwujudan kepulauan nusantara sebagai satu kesatuan …",
      "pertahanan dan keamanan",
      ["ekonomi", "sosial budaya", "politik", "geografis"],
      "Kesatuan pertahanan dan keamanan: setiap warga negara berhak dan wajib ikut membela negara dari ancaman di mana pun."
    ),
    mc(
      "Pengibaran bendera Merah Putih setengah tiang menandakan …",
      "hari berkabung",
      ["hari besar nasional", "keadaan darurat perang", "peringatan hari kemerdekaan", "pergantian kepala negara"],
      "Menurut UU 24/2009, bendera dikibarkan setengah tiang sebagai tanda berkabung."
    ),
    mc(
      "Saat lagu kebangsaan Indonesia Raya diperdengarkan dalam upacara, setiap orang yang hadir wajib …",
      "berdiri tegak dengan sikap hormat",
      ["duduk dengan tenang", "bertepuk tangan", "mengangkat tangan kanan", "membungkuk ke arah bendera"],
      "UU 24/2009 mewajibkan sikap berdiri tegak dengan hormat ketika lagu kebangsaan diperdengarkan atau dinyanyikan."
    ),
    mc(
      "Menurut Pasal 32 ayat (2) UUD 1945, kedudukan bahasa daerah adalah …",
      "dihormati dan dipelihara negara sebagai kekayaan budaya nasional",
      ["diganti seluruhnya dengan bahasa Indonesia", "hanya boleh dipakai di rumah", "dijadikan bahasa negara di provinsinya", "dihapus dari kurikulum sekolah"],
      "Negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional."
    ),
    mc(
      "Menurut Pasal 18 ayat (1) UUD 1945, NKRI dibagi atas daerah provinsi, dan daerah provinsi itu dibagi atas …",
      "kabupaten dan kota",
      ["kecamatan dan kelurahan", "desa dan dusun", "kota dan kecamatan", "wilayah adat"],
      "Provinsi, kabupaten, dan kota masing-masing mempunyai pemerintahan daerah yang diatur dengan undang-undang."
    ),
    mc(
      "Kitab Sutasoma yang memuat semboyan Bhinneka Tunggal Ika dikarang oleh …",
      "Mpu Tantular",
      ["Mpu Prapanca", "Mpu Sedah", "Mpu Panuluh", "Mpu Kanwa"],
      "Mpu Tantular menulis Sutasoma pada masa Majapahit; Mpu Prapanca menulis Negarakertagama."
    ),
    mc(
      "Sikap yang mencerminkan semangat Bhinneka Tunggal Ika di sekolah adalah …",
      "bekerja dalam kelompok bersama teman yang berbeda suku dan agama tanpa membeda-bedakan",
      ["memilih teman kelompok yang berasal dari daerah yang sama agar komunikasi lebih lancar dan tidak terjadi salah paham", "menertawakan logat bahasa teman dari daerah lain", "hanya merayakan hari besar agama sendiri di kelas", "menolak mempelajari budaya daerah lain"],
      "Bersatu dalam keragaman berarti menerima dan bekerja sama dengan teman yang berbeda latar belakang."
    ),
    mc(
      "Lebar Zona Ekonomi Eksklusif (ZEE) Indonesia adalah …",
      "200 mil laut diukur dari garis pangkal",
      ["12 mil laut diukur dari garis pangkal", "24 mil laut diukur dari garis pantai", "100 mil laut diukur dari garis pangkal", "3 mil laut diukur dari garis pantai"],
      "Laut teritorial 12 mil, zona tambahan 24 mil, dan ZEE 200 mil laut, semuanya diukur dari garis pangkal."
    ),
    mc(
      "Menurut Pasal 22E ayat (1) UUD 1945, pemilihan umum dilaksanakan secara …",
      "langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali",
      ["langsung, umum, bebas, dan rahasia setiap empat tahun sekali", "bertingkat melalui DPRD setiap lima tahun sekali", "terbuka dan musyawarah setiap tujuh tahun sekali", "langsung dan terbuka setiap lima tahun sekali"],
      "Asas luber jurdil dan siklus lima tahunan ditetapkan dalam Pasal 22E ayat (1)."
    ),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 3 — UUD 1945, NKRI & Bhinneka Tunggal Ika (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TWK", [
    mc(
      "Pemilihan umum pertama di Indonesia pada tahun 1955 diselenggarakan untuk memilih …",
      "anggota DPR dan anggota Konstituante",
      ["presiden dan wakil presiden", "anggota MPR dan DPD", "kepala daerah dan DPRD", "anggota KNIP dan BPUPKI"],
      "Pemilu 1955 berlangsung dua kali: September untuk DPR dan Desember untuk Konstituante."
    ),
    mc(
      "Konstituante hasil Pemilu 1955 mempunyai tugas utama …",
      "menyusun undang-undang dasar baru pengganti UUDS 1950",
      ["memilih presiden dan wakil presiden", "membentuk undang-undang bersama presiden", "mengawasi jalannya pemerintahan", "membubarkan negara-negara bagian RIS"],
      "Konstituante gagal menyepakati UUD baru, sehingga Presiden mengeluarkan Dekrit 5 Juli 1959."
    ),
    mc(
      "Menurut Pasal 37 ayat (5) UUD 1945, ketentuan yang tidak dapat dilakukan perubahan adalah …",
      "bentuk Negara Kesatuan Republik Indonesia",
      ["masa jabatan presiden", "jumlah anggota DPD", "kewenangan Mahkamah Konstitusi", "susunan Batang Tubuh"],
      "Pasal 37 ayat (5): khusus mengenai bentuk NKRI tidak dapat dilakukan perubahan."
    ),
    mc(
      "Pengajuan permintaan DPR kepada Mahkamah Konstitusi tentang dugaan pelanggaran oleh Presiden harus didukung oleh …",
      "2/3 anggota DPR yang hadir dalam sidang paripurna yang dihadiri sekurang-kurangnya 2/3 anggota DPR",
      ["lebih dari 1/2 anggota DPR yang hadir dalam sidang paripurna yang dihadiri lebih dari 1/2 jumlah anggota DPR", "sekurang-kurangnya 3/4 anggota MPR yang hadir", "seluruh fraksi di DPR", "sekurang-kurangnya 1/3 jumlah anggota DPR dan DPD"],
      "Pasal 7B ayat (3) mensyaratkan dukungan 2/3 dari anggota yang hadir dalam paripurna yang dihadiri 2/3 anggota DPR."
    ),
    mc(
      "Keputusan MPR atas usul pemberhentian Presiden diambil dalam rapat paripurna yang …",
      "dihadiri sekurang-kurangnya 3/4 jumlah anggota dan disetujui sekurang-kurangnya 2/3 anggota yang hadir",
      ["dihadiri lebih dari 1/2 jumlah anggota dan disetujui suara terbanyak", "dihadiri sekurang-kurangnya 2/3 jumlah anggota dan disetujui oleh lebih dari 1/2 anggota yang hadir dalam rapat", "dihadiri 1/3 jumlah anggota dan disetujui 1/2 anggota yang hadir", "dihadiri seluruh anggota dan disetujui 3/4 anggota"],
      "Pasal 7B ayat (7): kuorum 3/4 anggota MPR dan persetujuan 2/3 anggota yang hadir."
    ),
    mc(
      "Jika Presiden dan Wakil Presiden berhalangan tetap secara bersamaan, pelaksana tugas kepresidenan adalah …",
      "Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama",
      ["Ketua MPR", "Ketua MPR, Ketua DPR, dan Ketua DPD secara bersama-sama sampai pemilihan umum berikutnya", "Ketua Mahkamah Agung", "Panglima TNI dan Kapolri secara bersama-sama"],
      "Pasal 8 ayat (3): tiga menteri itu melaksanakan tugas kepresidenan sampai MPR memilih presiden dan wakil presiden baru."
    ),
    mc(
      "Ketentuan bahwa Presiden tidak dapat membekukan dan/atau membubarkan DPR terdapat dalam UUD 1945 …",
      "Pasal 7C",
      ["Pasal 7A", "Pasal 7B", "Pasal 20A", "Pasal 22B"],
      "Pasal 7A dan 7B mengatur pemberhentian Presiden; Pasal 7C melarang Presiden membekukan atau membubarkan DPR."
    ),
    mc(
      "Rancangan undang-undang yang telah disetujui bersama tetapi tidak disahkan Presiden dalam waktu 30 hari …",
      "sah menjadi undang-undang dan wajib diundangkan",
      ["batal dengan sendirinya", "dikembalikan kepada DPR untuk dibahas ulang", "diserahkan kepada MK untuk diputus", "tidak boleh diajukan lagi dalam masa sidang itu"],
      "Pasal 20 ayat (5) menutup kemungkinan Presiden menahan undang-undang yang sudah disetujui bersama."
    ),
    mc(
      "Menurut Pasal 23G UUD 1945, BPK berkedudukan di ibu kota negara dan …",
      "memiliki perwakilan di setiap provinsi",
      ["memiliki perwakilan di setiap kabupaten dan kota", "berada di bawah Kementerian Keuangan", "bertanggung jawab kepada Presiden", "anggotanya dipilih oleh DPD"],
      "BPK berkedudukan di ibu kota negara dengan perwakilan di setiap provinsi; anggotanya dipilih DPR dengan pertimbangan DPD."
    ),
    mc(
      "Berikut ini kewenangan Mahkamah Konstitusi, kecuali …",
      "menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang",
      ["menguji undang-undang terhadap UUD", "memutus sengketa kewenangan lembaga negara", "memutus pembubaran partai politik", "memutus perselisihan tentang hasil pemilihan umum"],
      "Pengujian peraturan di bawah undang-undang terhadap undang-undang adalah kewenangan Mahkamah Agung (Pasal 24A)."
    ),
    mc(
      "Calon hakim agung diusulkan Komisi Yudisial kepada DPR untuk mendapat persetujuan, lalu ditetapkan sebagai hakim agung oleh …",
      "Presiden",
      ["Ketua Mahkamah Agung", "Ketua DPR", "Komisi Yudisial", "MPR"],
      "Pasal 24A ayat (3): setelah disetujui DPR, calon hakim agung ditetapkan oleh Presiden."
    ),
    mc(
      "Seseorang memutar musik sangat keras pada tengah malam dengan alasan hak asasinya untuk berekspresi. Menurut UUD 1945, sikap ini keliru karena …",
      "setiap orang wajib menghormati hak asasi orang lain (Pasal 28J ayat 1)",
      ["hak berekspresi tidak dijamin UUD 1945", "hak asasi hanya berlaku di tempat umum", "hak asasi hanya dimiliki warga negara yang bekerja", "hak berekspresi hanya berlaku pada siang hari menurut Pasal 28E"],
      "Hak asasi seseorang dibatasi oleh kewajiban menghormati hak asasi orang lain, di sini hak tetangga atas ketenangan."
    ),
    mc(
      "Menurut Pasal 28I ayat (4) UUD 1945, perlindungan, pemajuan, penegakan, dan pemenuhan hak asasi manusia adalah tanggung jawab …",
      "negara, terutama pemerintah",
      ["Komnas HAM", "setiap individu", "lembaga swadaya masyarakat", "Perserikatan Bangsa-Bangsa"],
      "Pasal 28I ayat (4) menegaskan tanggung jawab negara, terutama pemerintah."
    ),
    mc(
      "Landas kontinen adalah …",
      "dasar laut dan tanah di bawahnya yang merupakan kelanjutan alamiah daratan di luar laut teritorial",
      ["perairan di antara pulau-pulau dalam garis pangkal", "jalur laut selebar 12 mil dari garis pangkal", "jalur laut selebar 200 mil dari garis pangkal tempat Indonesia memiliki hak berdaulat atas kekayaan alam", "wilayah udara di atas laut teritorial"],
      "Perairan di dalam garis pangkal disebut perairan kepulauan; jalur 12 mil adalah laut teritorial; landas kontinen adalah dasar lautnya."
    ),
    mc(
      "Sebagai negara kepulauan menurut UNCLOS 1982, Indonesia menetapkan alur laut kepulauan (ALKI) untuk lintas kapal asing sebanyak …",
      "tiga alur",
      ["satu alur", "dua alur", "empat alur", "lima alur"],
      "Indonesia menetapkan ALKI I, II, dan III yang membentang dari utara ke selatan."
    ),
    mc(
      "Dalam paradigma nasional, wawasan nusantara berkedudukan sebagai landasan …",
      "visional",
      ["idiil", "konstitusional", "konsepsional", "operasional"],
      "Pancasila landasan idiil, UUD 1945 landasan konstitusional, wawasan nusantara landasan visional, ketahanan nasional landasan konsepsional."
    ),
    mc(
      "Sifat ketahanan nasional yang berarti kondisinya dapat meningkat atau menurun bergantung pada situasi bangsa adalah …",
      "dinamis",
      ["mandiri", "manunggal", "berwibawa", "konsultatif"],
      "Ketahanan nasional bersifat dinamis karena dipengaruhi kondisi dalam dan luar negeri yang selalu berubah."
    ),
    mc(
      "Keistimewaan Daerah Istimewa Yogyakarta diatur dalam …",
      "UU No. 13 Tahun 2012",
      ["UU No. 11 Tahun 2006", "UU No. 21 Tahun 2001", "UU No. 29 Tahun 2007", "UU No. 23 Tahun 2014"],
      "UU 11/2006 mengatur Pemerintahan Aceh, UU 21/2001 Otonomi Khusus Papua, UU 29/2007 kekhususan DKI Jakarta (saat itu), UU 23/2014 pemerintahan daerah."
    ),
    mc(
      "Undang-undang tentang Pemerintahan Aceh yang menjadi dasar kekhususan Aceh adalah …",
      "UU No. 11 Tahun 2006",
      ["UU No. 13 Tahun 2012", "UU No. 21 Tahun 2001", "UU No. 32 Tahun 2004", "UU No. 22 Tahun 1999"],
      "UU 11/2006 lahir setelah perjanjian damai Helsinki 2005."
    ),
    mc(
      "Ketentuan bahwa lagu kebangsaan ialah Indonesia Raya terdapat dalam UUD 1945 …",
      "Pasal 36B",
      ["Pasal 36", "Pasal 36A", "Pasal 36C", "Pasal 35"],
      "Pasal 35 bendera, Pasal 36 bahasa, Pasal 36A lambang, Pasal 36B lagu kebangsaan, dan Pasal 36C pengaturannya dengan undang-undang."
    ),
    mc(
      "Menurut UU 24/2009, bendera negara yang rusak, robek, luntur, kusut, atau kusam …",
      "dilarang dikibarkan",
      ["boleh dikibarkan pada hari biasa", "boleh dikibarkan setengah tiang", "wajib dikibarkan sampai diganti", "hanya boleh dipasang di dalam ruangan"],
      "Mengibarkan bendera dalam keadaan rusak, robek, luntur, kusut, atau kusam termasuk yang dilarang."
    ),
    mc(
      "Kebijakan kuota khusus penerimaan ASN bagi putra-putri daerah tertinggal paling tepat didasarkan pada UUD 1945 …",
      "Pasal 28H ayat (2) tentang kemudahan dan perlakuan khusus untuk mencapai persamaan dan keadilan",
      ["Pasal 28I ayat (2) tentang bebas dari perlakuan diskriminatif", "Pasal 28D ayat (1) tentang pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil bagi setiap orang", "Pasal 28D ayat (3) tentang kesempatan dalam pemerintahan", "Pasal 30 ayat (1) tentang pertahanan negara"],
      "Pasal 28H ayat (2) membenarkan perlakuan khusus (afirmasi) agar kelompok yang tertinggal memperoleh kesempatan dan manfaat yang sama."
    ),
    mc(
      "Menurut Pasal 33 ayat (4) UUD 1945, perekonomian nasional diselenggarakan dengan prinsip-prinsip berikut, kecuali …",
      "persaingan bebas",
      ["kebersamaan", "efisiensi berkeadilan", "berwawasan lingkungan", "kemandirian"],
      "Prinsipnya: kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional."
    ),
    mc(
      "Setelah amendemen UUD 1945, wewenang berikut tidak lagi dimiliki MPR, yaitu …",
      "menetapkan Garis-Garis Besar Haluan Negara",
      ["mengubah dan menetapkan UUD", "melantik Presiden dan Wakil Presiden", "memberhentikan Presiden dalam masa jabatannya menurut UUD", "memilih Wakil Presiden bila terjadi kekosongan jabatan"],
      "GBHN tidak lagi ditetapkan MPR sejak presiden dipilih langsung; arah pembangunan kini dituangkan dalam rencana pembangunan nasional."
    ),
    mc(
      "Pernyataan yang tepat tentang sistem pemerintahan Indonesia setelah amendemen adalah …",
      "presidensial: Presiden dipilih langsung oleh rakyat dan menteri bertanggung jawab kepada Presiden",
      ["parlementer: kabinet bertanggung jawab kepada DPR", "presidensial: Presiden dipilih dan bertanggung jawab kepada MPR", "parlementer: Presiden hanya kepala negara", "campuran: Perdana Menteri memimpin kabinet"],
      "Presiden dipilih langsung (Pasal 6A) dan menteri diangkat serta diberhentikan oleh Presiden (Pasal 17)."
    ),
  ]),
};

export const BAB3_PAKET: CpnsTest[] = [paketB, paketC];
