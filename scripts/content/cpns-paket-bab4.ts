/**
 * CPNS course, Bab 4 (TWK, nasionalisme, integritas, bela negara, bahasa
 * negara): extra Ujian Bab packages (Dec 2026). Paket B is the level of the
 * first Ujian Bab; Paket C steps up to real-exam difficulty. Every question is
 * our own.
 */
import { mc, tag, type CpnsTest } from "./cpns-types";

const paketB: CpnsTest = {
  title: "Ujian Bab 4 — Nasionalisme, Integritas, Bela Negara & Bahasa (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TWK", [
    mc(
      "Sumpah Pemuda diikrarkan dalam Kongres Pemuda II pada tanggal …",
      "28 Oktober 1928",
      ["20 Mei 1908", "22 Desember 1928", "30 April 1926", "17 Agustus 1945"],
      "Kongres Pemuda II berlangsung 27–28 Oktober 1928 di Batavia. Kongres Pemuda I diadakan pada 1926."
    ),
    mc(
      "Muhammadiyah didirikan pada 1912 oleh …",
      "K.H. Ahmad Dahlan",
      ["K.H. Hasyim Asy'ari", "H. Samanhudi", "H.O.S. Tjokroaminoto", "Ki Hajar Dewantara"],
      "Ahmad Dahlan mendirikan Muhammadiyah di Yogyakarta; Hasyim Asy'ari mendirikan Nahdlatul Ulama pada 1926."
    ),
    mc(
      "Sarekat Islam berawal dari Sarekat Dagang Islam yang didirikan oleh …",
      "H. Samanhudi",
      ["H.O.S. Tjokroaminoto", "K.H. Ahmad Dahlan", "dr. Wahidin Soedirohoesodo", "Douwes Dekker"],
      "Samanhudi mendirikan Sarekat Dagang Islam untuk melindungi pedagang batik pribumi; di bawah Tjokroaminoto organisasi ini menjadi Sarekat Islam yang besar."
    ),
    mc(
      "Nama asli Ki Hajar Dewantara adalah …",
      "Raden Mas Soewardi Soerjaningrat",
      ["Ernest François Eugène Douwes Dekker", "Tjipto Mangoenkoesoemo", "Raden Mas Tirto Adhi Soerjo", "Soetomo"],
      "Soewardi Soerjaningrat memakai nama Ki Hajar Dewantara sejak 1922; ia anggota Tiga Serangkai bersama Douwes Dekker dan Tjipto Mangoenkoesoemo."
    ),
    mc(
      "Kongres Perempuan Indonesia I yang kemudian diperingati sebagai Hari Ibu berlangsung pada …",
      "22 Desember 1928",
      ["21 April 1928", "28 Oktober 1928", "1 Juni 1928", "10 November 1928"],
      "Kongres Perempuan Indonesia I digelar di Yogyakarta pada 22–25 Desember 1928."
    ),
    mc(
      "Salah satu tokoh golongan muda yang membawa Soekarno dan Hatta ke Rengasdengklok adalah …",
      "Sukarni",
      ["Achmad Soebardjo", "dr. Radjiman Wedyodiningrat", "Prof. Dr. Soepomo", "K.H. Agus Salim"],
      "Golongan muda seperti Sukarni, Wikana, dan Chaerul Saleh mendesak proklamasi segera; Achmad Soebardjo dari golongan tua menjemput mereka kembali ke Jakarta."
    ),
    mc(
      "Usul agar teks proklamasi ditandatangani oleh Soekarno dan Hatta atas nama bangsa Indonesia disampaikan oleh …",
      "Sukarni",
      ["Sayuti Melik", "Achmad Soebardjo", "Chaerul Saleh", "Fatmawati"],
      "Sukarni mengusulkan rumusan \"atas nama bangsa Indonesia, Soekarno-Hatta\"; Sayuti Melik mengetik naskahnya."
    ),
    mc(
      "Dalam Perjanjian Linggarjati 1946, Belanda mengakui secara de facto wilayah Republik Indonesia atas …",
      "Jawa, Sumatra, dan Madura",
      ["Jawa dan Bali", "seluruh bekas Hindia Belanda", "Sumatra dan Kalimantan", "Jawa, Madura, dan Bali"],
      "Linggarjati memberi pengakuan de facto atas Jawa, Sumatra, dan Madura; Belanda kemudian melanggarnya dengan Agresi Militer I."
    ),
    mc(
      "Agresi Militer Belanda I dilancarkan pada …",
      "21 Juli 1947",
      ["19 Desember 1948", "17 Agustus 1946", "10 November 1945", "27 Desember 1949"],
      "Agresi Militer I dimulai 21 Juli 1947; Agresi Militer II dimulai 19 Desember 1948 dengan serangan ke Yogyakarta."
    ),
    mc(
      "Berikut ini nilai dasar bela negara menurut UU No. 23 Tahun 2019, kecuali …",
      "mengutamakan kepentingan golongan",
      ["cinta tanah air", "sadar berbangsa dan bernegara", "setia pada Pancasila sebagai ideologi negara", "rela berkorban untuk bangsa dan negara"],
      "Lima nilai dasar bela negara: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara."
    ),
    mc(
      "Komponen utama dalam pertahanan negara adalah …",
      "Tentara Nasional Indonesia",
      ["Kepolisian Negara Republik Indonesia", "komponen cadangan", "seluruh warga negara", "sumber daya alam nasional"],
      "UU 23/2019: TNI sebagai komponen utama, didukung komponen cadangan dan komponen pendukung."
    ),
    mc(
      "Nilai dasar ASN BerAKHLAK yang bermakna berdedikasi dan mengutamakan kepentingan bangsa dan negara serta setia kepada Pancasila dan UUD 1945 adalah …",
      "Loyal",
      ["Akuntabel", "Harmonis", "Kompeten", "Adaptif"],
      "BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif."
    ),
    mc(
      "Nilai dasar ASN Kolaboratif bermakna …",
      "membangun kerja sama yang sinergis",
      ["bertanggung jawab atas kepercayaan yang diberikan", "terus belajar dan mengembangkan kapabilitas", "saling peduli dan menghargai perbedaan", "memahami dan memenuhi kebutuhan masyarakat"],
      "Akuntabel: bertanggung jawab. Kompeten: terus belajar. Harmonis: saling peduli. Berorientasi Pelayanan: memenuhi kebutuhan masyarakat."
    ),
    mc(
      "Seorang staf melaporkan penyimpangan anggaran kepada inspektorat walaupun pelakunya atasannya sendiri. Nilai antikorupsi yang paling menonjol adalah …",
      "berani",
      ["sederhana", "mandiri", "kerja keras", "peduli"],
      "Melaporkan pelanggaran meski berisiko bagi diri sendiri menunjukkan keberanian."
    ),
    mc(
      "Seorang pejabat diminta ikut menilai proposal kerja sama dari perusahaan milik iparnya. Sikap yang paling tepat adalah …",
      "menyatakan adanya konflik kepentingan dan tidak ikut menilai proposal itu",
      ["tetap menilai karena ia yakin dapat bersikap objektif", "memberi nilai rendah agar tidak dituduh berpihak", "meminta iparnya menarik proposal itu", "menilai proposal itu tanpa memberi tahu siapa pun"],
      "Benturan kepentingan harus dinyatakan dan pejabat yang bersangkutan mundur dari proses keputusan."
    ),
    mc(
      "Seorang dokter muda memilih bertugas di puskesmas daerah perbatasan meskipun ditawari pekerjaan bergaji besar di kota. Sikap ini paling mencerminkan nilai bela negara …",
      "rela berkorban untuk bangsa dan negara",
      ["kemampuan awal bela negara", "setia pada Pancasila sebagai ideologi negara", "sadar berbangsa dan bernegara", "cinta tanah air dalam bentuk fisik"],
      "Mengorbankan kepentingan pribadi demi pelayanan kepada bangsa adalah wujud rela berkorban."
    ),
    mc(
      "Kata yang ditulis sesuai kaidah baku adalah …",
      "risiko",
      ["nasehat", "apotik", "aktifitas", "sistim"],
      "Bentuk bakunya: nasihat, apotek, aktivitas, sistem, dan risiko."
    ),
    mc(
      "Penggunaan huruf kapital yang benar terdapat pada kalimat …",
      "Pamanku tinggal di Kabupaten Sleman.",
      ["Kami berlibur ke danau Toba.", "Mereka merayakan hari raya idulfitri.", "Kantor itu terletak di jalan Sudirman.", "Adik sedang belajar bahasa inggris."],
      "Nama geografi dan nama diri ditulis kapital: Danau Toba, Idulfitri, Jalan Sudirman, bahasa Inggris, Kabupaten Sleman."
    ),
    mc(
      "Penulisan partikel pun yang benar terdapat pada kalimat …",
      "Apa pun yang terjadi, kami tetap berangkat.",
      ["Walau pun lelah, ia tetap bekerja.", "Siapapun boleh mendaftar.", "Meski pun hujan, kami berangkat.", "Apapun alasannya, ia harus datang."],
      "Pun ditulis terpisah (apa pun, siapa pun), kecuali pada kata penghubung yang sudah padu seperti walaupun dan meskipun."
    ),
    mc(
      "Kalimat berikut yang tidak efektif karena tidak memiliki subjek adalah …",
      "Bagi pegawai yang terlambat akan dikenai sanksi.",
      ["Pegawai yang terlambat akan dikenai sanksi.", "Rapat dimulai pukul 08.00.", "Kepala dinas membuka acara itu.", "Peserta diharapkan hadir tepat waktu."],
      "Kata bagi di awal membuat \"pegawai yang terlambat\" menjadi keterangan, sehingga kalimat kehilangan subjek."
    ),
    mc(
      "Penulisan bilangan yang benar terdapat pada kalimat …",
      "Tiga puluh peserta hadir dalam rapat itu.",
      ["30 peserta hadir dalam rapat itu.", "Ia membeli 2 buah buku.", "Rapat itu dihadiri oleh dua-ratus orang.", "Harga buku itu Rp. 5.000,-"],
      "Bilangan di awal kalimat ditulis dengan huruf; bilangan satu atau dua kata ditulis dengan huruf (dua buah buku); penulisan rupiah yang benar Rp5.000,00."
    ),
    mc(
      "Penulisan bentuk ulang yang benar adalah …",
      "sayur-mayur",
      ["sayur mayur", "bolak balik", "anak2", "lauk pauk"],
      "Bentuk ulang ditulis dengan tanda hubung: sayur-mayur, bolak-balik, anak-anak, lauk-pauk."
    ),
    mc(
      "Penggunaan tanda koma yang benar terdapat pada kalimat …",
      "Saya membeli buku, pensil, dan penghapus.",
      ["Saya membeli buku pensil, dan penghapus.", "Saya, membeli buku, pensil dan, penghapus.", "Saya membeli, buku, pensil, dan penghapus.", "Saya membeli buku, pensil, dan, penghapus."],
      "Koma dipakai di antara unsur dalam perincian, termasuk sebelum kata dan pada perincian tiga unsur atau lebih."
    ),
    mc(
      "Menurut UU No. 24 Tahun 2009, nota kesepahaman yang melibatkan lembaga negara Indonesia dengan pihak asing …",
      "wajib menggunakan bahasa Indonesia dan dapat juga ditulis dalam bahasa pihak asing itu",
      ["cukup ditulis dalam bahasa Inggris", "boleh memakai bahasa apa pun yang disepakati", "wajib ditulis dalam bahasa daerah pihak Indonesia", "tidak diatur dalam undang-undang"],
      "Pasal 31 UU 24/2009 mewajibkan bahasa Indonesia, dan naskahnya dapat juga ditulis dalam bahasa nasional pihak asing dan/atau bahasa Inggris."
    ),
    mc(
      "Kalimat yang menggunakan kata penghubung dengan tepat adalah …",
      "Ia rajin belajar sehingga lulus dengan nilai baik.",
      ["Walaupun ia sakit, tetapi ia tetap masuk kerja.", "Karena hujan, maka acara ditunda.", "Meskipun lelah, namun ia terus bekerja.", "Agar supaya lulus, ia belajar dengan keras."],
      "Dua kata penghubung yang berfungsi sama tidak dipakai bersamaan (walaupun–tetapi, karena–maka, meskipun–namun, agar supaya)."
    ),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 4 — Nasionalisme, Integritas, Bela Negara & Bahasa (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TWK", [
    mc(
      "Sikap politik Perhimpunan Indonesia dan PNI terhadap pemerintah kolonial Belanda adalah …",
      "nonkooperasi, tidak mau bekerja sama dengan pemerintah kolonial",
      ["kooperasi, bekerja sama melalui Volksraad", "netral, tidak berpolitik", "mendukung pemerintahan Jepang", "menuntut Indonesia menjadi provinsi Belanda"],
      "PI dan PNI menempuh jalan nonkooperasi; organisasi seperti Parindra dan GAPI kemudian memakai jalan kooperatif melalui Volksraad."
    ),
    mc(
      "Kongres Pemuda II pada 1928 dipimpin oleh …",
      "Soegondo Djojopoespito",
      ["Mohammad Yamin", "W.R. Soepratman", "Mohammad Tabrani", "Soenario"],
      "Soegondo menjadi ketua; Mohammad Yamin sekretaris dan perumus teks ikrar; Tabrani memimpin Kongres Pemuda I (1926)."
    ),
    mc(
      "Petisi Soetardjo yang diajukan ke Volksraad pada 1936 berisi tuntutan …",
      "pemerintahan sendiri bagi Indonesia dalam lingkungan Kerajaan Belanda secara bertahap",
      ["kemerdekaan penuh Indonesia saat itu juga dan penarikan seluruh pegawai Belanda dari Hindia dalam satu tahun", "penghapusan Volksraad", "penyerahan kekuasaan kepada Jepang", "pembentukan negara federal di bawah Inggris"],
      "Petisi itu meminta konferensi untuk menyusun rencana otonomi Indonesia dalam waktu sepuluh tahun, tetapi ditolak pemerintah Belanda."
    ),
    mc(
      "Gabungan Politik Indonesia (GAPI) yang dibentuk pada 1939 terkenal dengan tuntutan …",
      "Indonesia Berparlemen",
      ["Indonesia Merdeka Sekarang Juga", "Hindia untuk Bangsa Hindia", "Satu Nusa, Satu Bangsa", "Kembali ke UUD 1945"],
      "GAPI menuntut parlemen yang dipilih rakyat sebagai langkah menuju pemerintahan sendiri."
    ),
    mc(
      "Mohammad Hatta dan Sutan Sjahrir mendirikan organisasi pengaderan bernama …",
      "Pendidikan Nasional Indonesia (PNI Baru)",
      ["Partai Indonesia (Partindo)", "Partai Indonesia Raya (Parindra)", "Indische Partij", "Perhimpunan Indonesia"],
      "Setelah PNI bubar, para pendukung Soekarno membentuk Partindo, sedangkan Hatta dan Sjahrir membentuk PNI Baru yang menekankan pendidikan kader."
    ),
    mc(
      "Tokoh golongan tua yang menjemput Soekarno dan Hatta dari Rengasdengklok dan menjamin proklamasi dibacakan keesokan harinya adalah …",
      "Achmad Soebardjo",
      ["Sukarni", "Wikana", "Chaerul Saleh", "Sayuti Melik"],
      "Achmad Soebardjo menjamin dengan taruhan nyawanya bahwa proklamasi akan dibacakan paling lambat 17 Agustus 1945 siang."
    ),
    mc(
      "Naskah proklamasi kemerdekaan dirumuskan pada malam 16–17 Agustus 1945 di rumah …",
      "Laksamana Tadashi Maeda",
      ["Ir. Soekarno di Pegangsaan Timur 56", "Djiaw Kie Siong di Rengasdengklok", "Mohammad Hatta", "Achmad Soebardjo"],
      "Perumusan berlangsung di rumah Laksamana Maeda (kini Museum Perumusan Naskah Proklamasi); pembacaan di Pegangsaan Timur 56."
    ),
    mc(
      "Angka tahun \"05\" pada naskah proklamasi menunjukkan …",
      "tahun 2605 menurut penanggalan Jepang, yang sama dengan 1945",
      ["tahun ke-5 pendudukan Jepang", "tanggal 5 pada penanggalan Jawa", "angka keberuntungan yang dipilih Soekarno", "tahun 1905 ketika pergerakan dimulai"],
      "Tahun Jepang (Sumera) 2605 bertepatan dengan 1945 Masehi."
    ),
    mc(
      "Kemenangan dalam Palagan Ambarawa yang berakhir pada 15 Desember 1945 kini diperingati sebagai …",
      "Hari Juang TNI Angkatan Darat (Hari Juang Kartika)",
      ["Hari Pahlawan", "Hari Bela Negara", "Hari Kesaktian Pancasila", "Hari TNI"],
      "Hari Pahlawan 10 November (Surabaya), Hari Bela Negara 19 Desember (PDRI), Hari TNI 5 Oktober."
    ),
    mc(
      "Peristiwa Bandung Lautan Api terjadi pada …",
      "24 Maret 1946",
      ["10 November 1945", "15 Desember 1945", "1 Maret 1949", "21 Juli 1947"],
      "Pejuang membumihanguskan Bandung bagian selatan pada 24 Maret 1946 agar tidak dipakai Sekutu dan Belanda."
    ),
    mc(
      "Berikut ini hasil Konferensi Meja Bundar 1949, kecuali …",
      "Irian Barat langsung diserahkan kepada Indonesia",
      ["Belanda mengakui kedaulatan Republik Indonesia Serikat", "dibentuk Uni Indonesia-Belanda", "RIS menanggung utang Hindia Belanda", "masalah Irian Barat dibicarakan setahun kemudian"],
      "Status Irian Barat justru ditunda; wilayah ini baru diserahkan melalui PBB (UNTEA) pada 1963."
    ),
    mc(
      "Menurut UU No. 23 Tahun 2019, komponen pendukung pertahanan negara terdiri atas …",
      "warga negara, sumber daya alam, sumber daya buatan, serta sarana dan prasarana nasional",
      ["TNI dan Polri sebagai kekuatan utama, ditambah seluruh pegawai Kementerian Pertahanan di pusat dan daerah", "anggota komponen cadangan yang telah dilatih", "pegawai Kementerian Pertahanan", "seluruh aparatur sipil negara"],
      "Komponen pendukung adalah sumber daya nasional yang memperkuat komponen utama dan komponen cadangan."
    ),
    mc(
      "Keikutsertaan warga negara menjadi anggota komponen cadangan menurut UU No. 23 Tahun 2019 bersifat …",
      "sukarela",
      ["wajib bagi semua laki-laki berusia 18 tahun", "wajib bagi seluruh ASN", "wajib bagi lulusan perguruan tinggi", "ditunjuk oleh kepala daerah"],
      "Pendaftaran komponen cadangan dilakukan secara sukarela dengan syarat yang ditetapkan undang-undang."
    ),
    mc(
      "Undang-undang yang mengatur Komisi Pemberantasan Korupsi dan berlaku saat ini adalah …",
      "UU No. 30 Tahun 2002 sebagaimana diubah dengan UU No. 19 Tahun 2019",
      ["UU No. 31 Tahun 1999", "UU No. 20 Tahun 2001", "UU No. 28 Tahun 1999", "UU No. 5 Tahun 2014"],
      "UU 31/1999 jo. UU 20/2001 mengatur tindak pidana korupsi; UU 28/1999 tentang penyelenggara negara yang bersih dari KKN; UU 5/2014 tentang ASN (telah diganti UU 20/2023)."
    ),
    mc(
      "Petugas meminta biaya tambahan di luar tarif resmi kepada warga agar dokumennya cepat selesai. Perbuatan ini termasuk …",
      "pungutan liar yang dapat dipidana sebagai pemerasan oleh pegawai negeri",
      ["gratifikasi yang boleh diterima petugas bila jumlahnya kecil dan diberikan secara sukarela oleh warga", "uang jasa yang sah atas pelayanan cepat", "kebijakan diskresi pejabat", "sumbangan sukarela masyarakat"],
      "Meminta pembayaran di luar ketentuan dengan menyalahgunakan kekuasaan termasuk pemerasan dalam UU Tipikor."
    ),
    mc(
      "Ketua tim membagi insentif proyek berdasarkan beban kerja masing-masing anggota, bukan berdasarkan kedekatan. Nilai antikorupsi yang tercermin adalah …",
      "adil",
      ["sederhana", "berani", "mandiri", "disiplin"],
      "Memberikan hak kepada setiap orang sesuai porsinya mencerminkan nilai adil."
    ),
    mc(
      "Perbedaan suap dan gratifikasi yang paling tepat adalah …",
      "suap didahului kesepakatan untuk berbuat sesuatu dalam jabatan; gratifikasi dianggap suap bila terkait jabatan dan tidak dilaporkan",
      ["suap selalu berupa uang tunai, sedangkan gratifikasi selalu berupa barang atau fasilitas sehingga tidak perlu dilaporkan kepada KPK", "suap diberikan sebelum layanan, gratifikasi selalu sah karena diberikan sesudahnya", "suap hanya dilakukan pejabat tinggi, gratifikasi hanya pegawai rendah", "keduanya sama dan tidak pernah perlu dilaporkan"],
      "Gratifikasi tidak dianggap suap bila dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima."
    ),
    mc(
      "Kalimat yang bermakna ganda (ambigu) adalah …",
      "Istri kolonel yang cantik itu datang ke pesta.",
      ["Kolonel itu datang bersama istrinya yang cantik.", "Istri kolonel itu cantik dan datang ke pesta.", "Kolonel yang gagah itu datang ke pesta.", "Pesta itu dihadiri kolonel dan istrinya."],
      "Tidak jelas siapa yang cantik: istrinya atau kolonelnya."
    ),
    mc(
      "Kalimat yang tidak logis adalah …",
      "Waktu dan tempat kami persilakan.",
      ["Kepada Bapak Camat kami persilakan untuk memberikan sambutan.", "Kami persilakan Bapak Camat memberikan sambutan.", "Acara selanjutnya adalah sambutan Bapak Camat.", "Bapak Camat dipersilakan memberikan sambutan."],
      "Yang dipersilakan semestinya orang, bukan waktu dan tempat."
    ),
    mc(
      "Penulisan bentuk terikat yang benar terdapat pada …",
      "kerja sama antarnegara",
      ["kerja sama antar negara", "program pasca sarjana", "sub bagian umum", "pegawai non aktif"],
      "Bentuk terikat ditulis serangkai: antarnegara, pascasarjana, subbagian, nonaktif; diberi tanda hubung bila diikuti huruf kapital (non-Indonesia)."
    ),
    mc(
      "Penulisan tanggal surat dinas yang benar adalah …",
      "15 Maret 2026",
      ["15-Maret-2026", "Tgl. 15 Maret 2026", "15 Maret, 2026", "15 maret 2026"],
      "Tanggal surat ditulis dengan angka, nama bulan berhuruf kapital ditulis lengkap, tanpa tanda baca di antara unsurnya."
    ),
    mc(
      "Paragraf yang kalimat utamanya terletak di awal paragraf disebut paragraf …",
      "deduktif",
      ["induktif", "naratif", "campuran", "deskriptif"],
      "Deduktif: umum ke khusus (kalimat utama di awal). Induktif: khusus ke umum (di akhir). Campuran: di awal dan akhir."
    ),
    mc(
      "Kalimat yang menggunakan frasa di mana secara tepat menurut kaidah baku adalah …",
      "Di mana Anda menyimpan dokumen itu?",
      ["Rumah di mana ia tinggal sudah tua.", "Kantor di mana saya bekerja dekat stasiun.", "Ini kota di mana saya dilahirkan.", "Sekolah di mana ia belajar sangat besar."],
      "Di mana dipakai sebagai kata tanya. Sebagai penghubung, gunakan tempat, yang, atau kata lain: rumah tempat ia tinggal."
    ),
    mc(
      "Sikap yang paling tepat ketika sebuah budaya Indonesia diklaim oleh negara lain adalah …",
      "mendokumentasikan, melestarikan, dan mendaftarkan budaya itu melalui jalur resmi serta menyikapinya dengan santun",
      ["membalas dengan ujaran kebencian di media sosial", "mendesak pemerintah segera memutus hubungan diplomatik dan melarang warga negara itu masuk ke Indonesia sebagai balasan", "mengabaikannya karena tidak penting", "mengklaim balik budaya negara tersebut"],
      "Nasionalisme yang dewasa menempuh cara yang sah dan bermartabat, misalnya pengakuan melalui UNESCO."
    ),
    mc(
      "Berikut ini yang termasuk ancaman nonmiliter, kecuali …",
      "agresi bersenjata oleh negara lain",
      ["serangan siber terhadap data pemerintah", "peredaran narkoba", "penyebaran ideologi radikal", "krisis ekonomi yang mengganggu stabilitas"],
      "Agresi bersenjata adalah ancaman militer; ancaman nonmiliter berdimensi ideologi, politik, ekonomi, sosial budaya, teknologi, dan keselamatan umum."
    ),
  ]),
};

export const BAB4_PAKET: CpnsTest[] = [paketB, paketC];
