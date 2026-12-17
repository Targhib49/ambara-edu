/**
 * CPNS course, Bab 2 (TWK, Pancasila): extra Ujian Bab packages (Dec 2026,
 * asked for by learners). Paket B is the level of the first Ujian Bab; Paket C
 * steps up to real-exam difficulty (finer facts, two-step reasoning, "kecuali").
 * Every question is our own.
 */
import { mc, tag, type CpnsTest } from "./cpns-types";

const paketB: CpnsTest = {
  title: "Ujian Bab 2 — Pancasila (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TWK", [
    mc(
      "BPUPKI dilantik dan mulai bekerja pada …",
      "28 Mei 1945",
      ["1 Maret 1945", "29 Mei 1945", "22 Juni 1945", "7 Agustus 1945"],
      "Pembentukan BPUPKI diumumkan 1 Maret 1945, lalu badan ini dilantik 28 Mei 1945. Sidang pertamanya dimulai keesokan harinya, 29 Mei."
    ),
    mc(
      "Dalam bahasa Jepang, PPKI disebut …",
      "Dokuritsu Junbi Iinkai",
      ["Dokuritsu Junbi Cosakai", "Chuo Sangi In", "Gunseikanbu", "Keibodan"],
      "Dokuritsu Junbi Iinkai adalah PPKI. Dokuritsu Junbi Cosakai adalah BPUPKI; Chuo Sangi In adalah badan pertimbangan pusat bentukan Jepang."
    ),
    mc(
      "Panitia Sembilan dibentuk untuk …",
      "menyusun rancangan pembukaan hukum dasar dari usul-usul dasar negara",
      ["mengesahkan UUD 1945 sebagai konstitusi negara", "memilih presiden dan wakil presiden pertama", "membacakan proklamasi kemerdekaan", "membagi wilayah Indonesia menjadi provinsi"],
      "Panitia Sembilan menampung usul-usul dasar negara dan menghasilkan rancangan pembukaan yang dinamai Piagam Jakarta (22 Juni 1945). Pengesahan dan pemilihan presiden dilakukan PPKI."
    ),
    mc(
      "Panitia Sembilan diketuai oleh …",
      "Ir. Soekarno",
      ["Drs. Mohammad Hatta", "Mr. Muhammad Yamin", "dr. Radjiman Wedyodiningrat", "K.H. Agus Salim"],
      "Soekarno memimpin Panitia Sembilan. Radjiman Wedyodiningrat adalah ketua BPUPKI."
    ),
    mc(
      "Anggota Panitia Sembilan yang berasal dari kalangan Kristen adalah …",
      "Mr. A.A. Maramis",
      ["K.H. Agus Salim", "Abikoesno Tjokrosoejoso", "Abdul Kahar Muzakir", "K.H. Wahid Hasyim"],
      "A.A. Maramis beragama Kristen. Empat nama lainnya mewakili golongan Islam."
    ),
    mc(
      "Pada sidang PPKI 18 Agustus 1945, Soekarno dan Hatta dipilih sebagai presiden dan wakil presiden secara …",
      "aklamasi, atas usul Otto Iskandardinata",
      ["pemungutan suara oleh anggota BPUPKI", "pemilihan umum oleh seluruh rakyat", "penunjukan oleh pemerintah militer Jepang", "musyawarah KNIP yang diketuai Kasman Singodimedjo"],
      "Otto Iskandardinata mengusulkan agar keduanya dipilih secara aklamasi, dan sidang menyetujuinya."
    ),
    mc(
      "Rumusan Pancasila yang sah dan resmi adalah rumusan yang tercantum dalam …",
      "Pembukaan UUD 1945",
      ["Piagam Jakarta", "pidato Soekarno 1 Juni 1945", "Konstitusi RIS 1949", "UUDS 1950"],
      "Rumusan resmi adalah yang ada dalam Pembukaan UUD 1945 alinea keempat, yang disahkan PPKI 18 Agustus 1945."
    ),
    mc(
      "Kata sila dalam Pancasila berasal dari bahasa Sanskerta yang berarti …",
      "dasar, asas, atau sendi",
      ["lima", "bangsa", "cita-cita", "perjanjian"],
      "Panca berarti lima dan sila berarti dasar, asas, atau sendi. Pancasila berarti lima dasar."
    ),
    mc(
      "Warga menangkap seorang pencuri, lalu menyerahkannya kepada polisi dan mencegah orang-orang memukulinya. Sikap ini paling sesuai dengan sila …",
      "kedua",
      ["pertama", "ketiga", "keempat", "kelima"],
      "Menolak main hakim sendiri dan memperlakukan pelaku secara manusiawi sesuai dengan sila Kemanusiaan yang adil dan beradab."
    ),
    mc(
      "Saat peringatan Sumpah Pemuda, siswa dari berbagai daerah memakai pakaian adat masing-masing dan bersama-sama menyanyikan lagu Indonesia Raya. Nilai yang paling menonjol adalah sila …",
      "ketiga",
      ["pertama", "kedua", "keempat", "kelima"],
      "Keragaman daerah yang dirayakan dalam satu kebanggaan sebagai bangsa Indonesia mencerminkan Persatuan Indonesia."
    ),
    mc(
      "Pimpinan rapat memberi kesempatan setiap peserta menyampaikan pendapat sebelum keputusan diambil bersama. Sikap ini mencerminkan sila …",
      "keempat",
      ["pertama", "kedua", "ketiga", "kelima"],
      "Musyawarah yang memberi hak bicara kepada setiap peserta adalah inti sila Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan."
    ),
    mc(
      "Seorang warga membayar pajak tepat waktu karena pajak membiayai pembangunan yang dinikmati seluruh rakyat. Sikap ini paling sesuai dengan sila …",
      "kelima",
      ["pertama", "kedua", "ketiga", "keempat"],
      "Pajak dipakai untuk pemerataan pembangunan; kesadaran ini sejalan dengan Keadilan sosial bagi seluruh rakyat Indonesia."
    ),
    mc(
      "Dalam acara doa bersama warga yang berbeda agama, ketua RT mempersilakan setiap warga berdoa menurut agama dan kepercayaannya masing-masing. Sikap ini mencerminkan sila …",
      "pertama",
      ["kedua", "ketiga", "keempat", "kelima"],
      "Tidak memaksakan agama dan memberi kebebasan beribadah sesuai keyakinan masing-masing adalah pengamalan sila Ketuhanan Yang Maha Esa."
    ),
    mc(
      "Butir pengamalan \"mengembangkan sikap saling mencintai sesama manusia\" termasuk sila …",
      "kedua",
      ["pertama", "ketiga", "keempat", "kelima"],
      "Butir itu bagian dari sila Kemanusiaan yang adil dan beradab."
    ),
    mc(
      "Butir pengamalan \"mengembangkan rasa kebanggaan berkebangsaan dan bertanah air Indonesia\" termasuk sila …",
      "ketiga",
      ["pertama", "kedua", "keempat", "kelima"],
      "Kebanggaan berkebangsaan dan bertanah air adalah butir sila Persatuan Indonesia."
    ),
    mc(
      "Sikap yang bertentangan dengan sila ketiga adalah …",
      "mendahulukan kepentingan daerah asal di atas kepentingan bangsa",
      ["mempelajari bahasa daerah sendiri", "menampilkan tarian daerah pada acara nasional", "bangga memakai batik buatan dalam negeri", "berteman dengan siswa dari provinsi lain"],
      "Mendahulukan daerah sendiri di atas kepentingan bangsa adalah sikap primordial yang melemahkan persatuan. Melestarikan budaya daerah justru memperkaya budaya nasional."
    ),
    mc(
      "Menurut UUD 1945 Pasal 5 ayat (2), Presiden menetapkan Peraturan Pemerintah untuk …",
      "menjalankan undang-undang sebagaimana mestinya",
      ["mengubah undang-undang dalam keadaan mendesak", "menggantikan undang-undang yang ditolak DPR", "mengatur hal yang belum diatur UUD", "membatalkan peraturan daerah"],
      "Peraturan Pemerintah dibuat untuk menjalankan undang-undang. Dalam kegentingan yang memaksa, yang ditetapkan Presiden adalah Perppu, bukan PP."
    ),
    mc(
      "Pembagian nilai Pancasila menjadi nilai dasar, nilai instrumental, dan nilai praksis berkaitan dengan kedudukan Pancasila sebagai …",
      "ideologi terbuka",
      ["ideologi tertutup", "perjanjian luhur", "sumber hukum tertulis", "lambang negara"],
      "Ideologi terbuka mempunyai nilai dasar yang tetap, sedangkan penjabarannya (instrumental) dan pelaksanaannya (praksis) dapat menyesuaikan perkembangan zaman."
    ),
    mc(
      "Ideologi yang memandang negara sebagai alat perjuangan kelas dan menolak kepemilikan pribadi atas alat produksi adalah …",
      "komunisme",
      ["liberalisme", "kapitalisme", "fasisme", "Pancasila"],
      "Komunisme berangkat dari perjuangan kelas dan kepemilikan bersama alat produksi. Liberalisme dan kapitalisme justru menekankan kebebasan dan hak milik pribadi."
    ),
    mc(
      "Ketetapan MPR yang mencabut Ketetapan tentang P4 dan menegaskan Pancasila sebagai dasar negara adalah …",
      "Tap MPR No. XVIII/MPR/1998",
      ["Tap MPR No. II/MPR/1978", "Tap MPRS No. XXV/MPRS/1966", "Tap MPR No. IV/MPR/1999", "Tap MPR No. I/MPR/2003"],
      "Tap MPR XVIII/MPR/1998 mencabut Tap II/MPR/1978 tentang P4 dan menegaskan Pancasila sebagai dasar negara. Tap XXV/MPRS/1966 berisi larangan ajaran komunisme."
    ),
    mc(
      "Badan Pembinaan Ideologi Pancasila (BPIP) berada di bawah dan bertanggung jawab kepada …",
      "Presiden",
      ["MPR", "DPR", "Menteri Dalam Negeri", "Mahkamah Konstitusi"],
      "Menurut Perpres 7/2018, BPIP adalah lembaga yang berada di bawah dan bertanggung jawab kepada Presiden."
    ),
    mc(
      "Pancasila disebut alat pemersatu bangsa karena …",
      "nilai-nilainya mengikat masyarakat yang beragam suku, agama, dan golongan dalam satu ikatan bersama",
      ["menyeragamkan adat dan budaya seluruh daerah", "berasal dari ajaran satu agama yang dianut mayoritas", "dirumuskan oleh satu golongan yang paling besar", "melarang penggunaan bahasa daerah"],
      "Pancasila menjadi titik temu yang diterima semua golongan tanpa menghapus keragaman mereka."
    ),
    mc(
      "Istilah \"hikmat kebijaksanaan\" dalam sila keempat bermakna …",
      "penggunaan akal sehat yang selalu mempertimbangkan persatuan bangsa dan kepentingan rakyat",
      ["keputusan yang diambil oleh orang yang paling berkuasa", "keputusan yang selalu ditetapkan dengan suara terbanyak", "nasihat para pemuka agama yang wajib diikuti", "kebebasan setiap orang menentukan pilihan tanpa batas"],
      "Hikmat kebijaksanaan menuntun musyawarah dengan akal sehat dan rasa tanggung jawab kepada bangsa dan rakyat."
    ),
    mc(
      "Pembukaan UUD 1945 alinea keempat memuat …",
      "tujuan negara dan rumusan dasar negara Pancasila",
      ["pernyataan bahwa penjajahan harus dihapuskan", "perjuangan pergerakan kemerdekaan yang telah sampai pada saat berbahagia", "pengakuan bahwa kemerdekaan adalah berkat rahmat Allah", "susunan lembaga-lembaga negara"],
      "Alinea pertama menolak penjajahan, alinea kedua tentang perjuangan kemerdekaan, alinea ketiga pengakuan berkat rahmat Allah, dan alinea keempat memuat tujuan negara dan dasar negara."
    ),
    mc(
      "Sikap yang paling tepat sebagai wujud pengamalan sila kelima di lingkungan kerja adalah …",
      "membagi tugas secara adil sesuai kemampuan dan beban setiap anggota tim",
      ["memberi tugas ringan hanya kepada teman dekat", "menyerahkan semua tugas kepada anggota yang paling rajin", "menunda pekerjaan sampai ada perintah tertulis", "menolak membantu rekan dari bagian lain"],
      "Keadilan sosial di tempat kerja tampak dari pembagian hak dan kewajiban yang adil, bukan berdasarkan kedekatan."
    ),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 2 — Pancasila (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TWK", [
    mc(
      "Urutan tokoh yang menyampaikan gagasan dasar negara pada sidang pertama BPUPKI, dari yang paling awal, adalah …",
      "Muhammad Yamin, Soepomo, Soekarno",
      ["Soekarno, Soepomo, Muhammad Yamin", "Soepomo, Muhammad Yamin, Soekarno", "Muhammad Yamin, Soekarno, Soepomo", "Soekarno, Muhammad Yamin, Soepomo"],
      "Yamin berpidato 29 Mei, Soepomo 31 Mei, dan Soekarno 1 Juni 1945."
    ),
    mc(
      "Komposisi anggota Panitia Sembilan menurut golongannya adalah …",
      "empat dari golongan Islam dan lima dari golongan kebangsaan",
      ["lima dari golongan Islam dan empat dari golongan kebangsaan", "tiga dari golongan Islam dan enam dari golongan kebangsaan", "enam dari golongan Islam dan tiga dari golongan kebangsaan", "seluruhnya dari golongan kebangsaan"],
      "Golongan Islam: Agus Salim, Abikoesno, Kahar Muzakir, Wahid Hasyim. Golongan kebangsaan: Soekarno, Hatta, Yamin, Soebardjo, Maramis."
    ),
    mc(
      "Selain perubahan sila pertama, perubahan lain atas rancangan UUD yang disepakati pada 18 Agustus 1945 adalah …",
      "kata Mukaddimah diganti menjadi Pembukaan",
      ["kata Pembukaan diganti menjadi Preambule", "bentuk negara diubah menjadi serikat", "jumlah sila diubah dari lima menjadi tiga", "Batang Tubuh dihapus dan diganti Penjelasan"],
      "Atas usul Hatta, kata Mukaddimah diganti Pembukaan, dan syarat presiden \"yang beragama Islam\" juga dihapus."
    ),
    mc(
      "Sidang PPKI pada 19 Agustus 1945 menghasilkan …",
      "pembagian wilayah menjadi delapan provinsi dan pembentukan dua belas kementerian",
      ["pengesahan UUD 1945 serta pemilihan presiden dan wakil presiden", "pembentukan KNIP, PNI, dan BKR", "pembacaan teks proklamasi", "pembentukan Panitia Sembilan"],
      "18 Agustus: UUD dan presiden; 19 Agustus: 8 provinsi dan 12 kementerian; 22 Agustus: KNIP, PNI, dan BKR."
    ),
    mc(
      "Dalam pidato 1 Juni 1945, dasar \"internasionalisme atau perikemanusiaan\" diusulkan Soekarno sebagai dasar ke- …",
      "dua",
      ["satu", "tiga", "empat", "lima"],
      "Urutan usulan Soekarno: kebangsaan Indonesia, internasionalisme/perikemanusiaan, mufakat/demokrasi, kesejahteraan sosial, ketuhanan yang berkebudayaan."
    ),
    mc(
      "Menurut Notonagoro, bangsa Indonesia dengan adat istiadat, kebudayaan, dan nilai religiusnya merupakan asal mula Pancasila yang disebut …",
      "causa materialis",
      ["causa formalis", "causa efisien", "causa finalis", "causa prima"],
      "Causa materialis adalah asal mula bahan: nilai yang hidup dalam bangsa Indonesia. PPKI yang mengesahkan disebut causa efisien."
    ),
    mc(
      "Asas lex superior derogat legi inferiori berarti …",
      "peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah",
      ["peraturan yang khusus mengesampingkan peraturan yang umum", "peraturan yang baru mengesampingkan peraturan yang lama", "peraturan daerah mengesampingkan undang-undang", "peraturan tidak boleh berlaku surut"],
      "Lex superior: hierarki. Lex specialis: khusus atas umum. Lex posterior: baru atas lama."
    ),
    mc(
      "Sebuah Peraturan Pemerintah diduga bertentangan dengan undang-undang. Lembaga yang berwenang mengujinya adalah …",
      "Mahkamah Agung",
      ["Mahkamah Konstitusi", "DPR", "Komisi Yudisial", "MPR"],
      "MA menguji peraturan di bawah undang-undang terhadap undang-undang (Pasal 24A). MK menguji undang-undang terhadap UUD."
    ),
    mc(
      "Seorang kepala desa memimpin musyawarah desa sesuai peraturan menteri untuk menentukan prioritas dana desa. Tindakan kepala desa itu (bukan peraturannya) termasuk nilai Pancasila yang …",
      "praksis",
      ["dasar", "instrumental", "ideal", "historis"],
      "Peraturannya adalah nilai instrumental; pelaksanaannya oleh kepala desa dalam kenyataan adalah nilai praksis."
    ),
    mc(
      "Dimensi ideologi yang menunjukkan bahwa nilai-nilainya bersumber dari kenyataan hidup masyarakatnya sendiri adalah dimensi …",
      "realitas",
      ["idealisme", "fleksibilitas", "normatif", "universal"],
      "Dimensi realitas: nilai bersumber dari kehidupan nyata masyarakat. Idealisme: memberi cita-cita. Fleksibilitas: terbuka pada perkembangan."
    ),
    mc(
      "Menurut susunan hierarkis piramidal, sila ketiga …",
      "dijiwai sila pertama dan kedua, serta menjiwai sila keempat dan kelima",
      ["menjiwai sila pertama dan kedua, serta dijiwai sila keempat dan kelima", "berdiri sendiri tanpa hubungan dengan sila lain", "hanya dijiwai oleh sila kelima", "menjiwai semua sila lain"],
      "Setiap sila dijiwai sila-sila di atasnya dan menjiwai sila-sila di bawahnya; sila pertama menjiwai keempat sila lainnya."
    ),
    mc(
      "Pancasila sebagai paradigma pembangunan berarti …",
      "Pancasila menjadi kerangka dasar arah dan tujuan pembangunan di semua bidang",
      ["pembangunan hanya dilakukan di bidang ideologi", "setiap program pembangunan pemerintah pusat dan daerah wajib terlebih dahulu disahkan oleh BPIP", "pembangunan mengikuti model negara yang paling maju", "Pancasila hanya berlaku untuk pembangunan fisik"],
      "Sebagai paradigma, Pancasila menjadi acuan dalam pembangunan politik, ekonomi, hukum, sosial budaya, dan pertahanan."
    ),
    mc(
      "Pemberontakan yang bertujuan mendirikan Negara Islam Indonesia adalah …",
      "DI/TII",
      ["PKI Madiun 1948", "PRRI/Permesta", "RMS", "APRA"],
      "DI/TII (Kartosoewirjo) ingin mendirikan Negara Islam Indonesia. PKI Madiun berhaluan komunis, RMS ingin memisahkan Maluku, APRA dipimpin Westerling."
    ),
    mc(
      "Pemberontakan PKI di Madiun pada 1948 dipimpin oleh …",
      "Musso",
      ["D.N. Aidit", "Kartosoewirjo", "Kahar Muzakkar", "Westerling"],
      "Musso (bersama Amir Sjarifuddin) memimpin pemberontakan Madiun 1948. D.N. Aidit adalah tokoh PKI pada 1965."
    ),
    mc(
      "Pandangan Pancasila tentang manusia sebagai makhluk individu sekaligus makhluk sosial disebut …",
      "monodualis",
      ["monopluralis", "individualis", "kolektivis", "sekularis"],
      "Monodualis: manusia adalah makhluk individu dan makhluk sosial sekaligus, sehingga hak individu diseimbangkan dengan kepentingan bersama."
    ),
    mc(
      "Kajian ontologis tentang Pancasila membahas …",
      "hakikat keberadaan sila-sila Pancasila, dengan manusia sebagai subjek pendukungnya",
      ["sumber dan cara memperoleh pengetahuan tentang Pancasila", "nilai dan manfaat Pancasila bagi kehidupan berbangsa, yang menjadi pokok kajian tentang kegunaan Pancasila", "urutan sejarah perumusan Pancasila", "kedudukan Pancasila dalam hierarki peraturan"],
      "Ontologis: hakikat keberadaan. Epistemologis: sumber dan cara memperoleh pengetahuan. Aksiologis: nilai dan manfaat."
    ),
    mc(
      "Undang-undang yang mengatur pembentukan peraturan perundang-undangan dan berlaku saat ini adalah …",
      "UU No. 12 Tahun 2011 sebagaimana diubah terakhir dengan UU No. 13 Tahun 2022",
      ["UU No. 10 Tahun 2004", "UU No. 24 Tahun 2009", "UU No. 23 Tahun 2014", "UU No. 30 Tahun 2014"],
      "UU 12/2011 menggantikan UU 10/2004 dan telah diubah dengan UU 15/2019 dan UU 13/2022. UU 24/2009 mengatur lambang negara dan bahasa; UU 23/2014 pemerintahan daerah."
    ),
    mc(
      "Menurut UU 12/2011, ketentuan pidana hanya dapat dimuat dalam …",
      "undang-undang, peraturan daerah provinsi, atau peraturan daerah kabupaten/kota",
      ["peraturan pemerintah dan peraturan presiden", "peraturan menteri", "keputusan presiden", "ketetapan MPR"],
      "Pasal 15 UU 12/2011 membatasi materi ketentuan pidana pada undang-undang dan peraturan daerah."
    ),
    mc(
      "Perppu yang telah ditetapkan Presiden harus mendapat persetujuan DPR dalam persidangan berikutnya. Jika tidak disetujui, Perppu itu …",
      "harus dicabut",
      ["tetap berlaku sampai ada undang-undang baru", "otomatis menjadi undang-undang", "diserahkan kepada MK untuk diputus", "berlaku sebagai peraturan pemerintah"],
      "Pasal 22 ayat (3) UUD 1945: jika tidak mendapat persetujuan DPR, Perppu itu harus dicabut."
    ),
    mc(
      "Sekelompok warga menolak pendirian rumah ibadah agama minoritas walaupun izinnya telah lengkap. Sikap ini terutama bertentangan dengan …",
      "sila pertama dan jaminan kemerdekaan beribadah dalam Pasal 29 ayat (2) UUD 1945",
      ["sila keempat dan Pasal 28E ayat (3) tentang kebebasan berserikat", "sila ketiga dan Pasal 30 tentang pertahanan negara", "sila kelima dan Pasal 33 tentang perekonomian", "sila kedua dan Pasal 31 tentang pendidikan"],
      "Negara menjamin kemerdekaan tiap penduduk memeluk agama dan beribadah menurut agamanya (Pasal 29 ayat 2), yang menjabarkan sila Ketuhanan Yang Maha Esa."
    ),
    mc(
      "Pancasila adalah ideologi terbuka, tetapi keterbukaannya dibatasi, yaitu …",
      "nilai dasarnya tidak boleh diubah dan penjabarannya tidak boleh bertentangan dengan nilai dasar itu",
      ["hanya boleh dijabarkan oleh MPR", "tidak boleh menerima pengaruh apa pun dari luar negeri", "hanya berlaku untuk generasi yang merumuskannya", "nilai dasarnya boleh diganti kapan saja selama perubahan itu disetujui mayoritas rakyat dalam referendum"],
      "Yang terbuka adalah penjabaran dan pelaksanaannya; nilai dasar yang ada dalam Pembukaan UUD 1945 tetap."
    ),
    mc(
      "Ciri demokrasi Pancasila yang membedakannya dari demokrasi liberal adalah …",
      "keputusan diutamakan melalui musyawarah mufakat, dan pemungutan suara menjadi jalan terakhir",
      ["keputusan selalu diambil dengan suara terbanyak tanpa didahului musyawarah, sehingga kelompok kecil harus mengikuti", "kebebasan individu ditempatkan di atas kepentingan bersama", "kekuasaan dipegang sepenuhnya oleh satu partai", "rakyat tidak dilibatkan dalam pengambilan keputusan"],
      "Demokrasi Pancasila mengutamakan mufakat dengan hikmat kebijaksanaan; voting ditempuh bila mufakat tidak tercapai."
    ),
    mc(
      "Otonomi daerah tidak bertentangan dengan sila ketiga karena …",
      "kewenangan daerah dijalankan dalam bingkai NKRI dan tidak memecah kesatuan negara",
      ["setiap daerah boleh menentukan dasar negaranya sendiri", "daerah otonom berdiri sejajar dengan pemerintah pusat", "otonomi hanya diberikan kepada daerah yang kaya", "otonomi daerah menghapus peran pemerintah pusat"],
      "Pasal 18 UUD 1945 membagi NKRI atas daerah-daerah; otonomi adalah pembagian kewenangan di dalam satu negara kesatuan."
    ),
    mc(
      "Perilaku yang bertentangan dengan sila keempat adalah …",
      "memaksakan kehendak kepada peserta lain dalam musyawarah",
      ["menerima hasil musyawarah walaupun usulnya tidak dipilih", "menyampaikan pendapat dengan santun", "mendengarkan pendapat orang lain sampai selesai", "melaksanakan keputusan bersama dengan tanggung jawab"],
      "Sila keempat menuntut musyawarah tanpa paksaan; memaksakan kehendak bertentangan dengan semangat itu."
    ),
    mc(
      "Pernyataan yang tepat tentang Pancasila dalam pidato 1 Juni 1945 dibandingkan dengan rumusan dalam Pembukaan UUD 1945 adalah …",
      "isi dasarnya sejalan, tetapi urutan dan rumusannya berbeda; ketuhanan berada di akhir dalam usulan Soekarno",
      ["rumusan dan urutannya sama persis, karena Pembukaan UUD 1945 hanya menyalin pidato Soekarno tanpa perubahan", "usulan Soekarno tidak memuat dasar ketuhanan", "usulan Soekarno terdiri atas tujuh dasar", "rumusan dalam Pembukaan disusun oleh Muhammad Yamin seorang diri"],
      "Soekarno mengusulkan kebangsaan, perikemanusiaan, mufakat, kesejahteraan sosial, dan ketuhanan. Rumusan resmi menempatkan Ketuhanan Yang Maha Esa sebagai sila pertama."
    ),
  ]),
};

export const BAB2_PAKET: CpnsTest[] = [paketB, paketC];
