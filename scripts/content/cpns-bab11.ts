/**
 * CPNS course, Bab 11 (TKP): Sosial Budaya & Teknologi Informasi dan
 * Komunikasi. Every question is graded 1–5. As in Bab 10, the scores are our
 * own judgement reasoned from the aspect definitions, and each explanation
 * gives the reasoning.
 */
import { tag, tkp, type CpnsBab } from "./cpns-types";
import { BAB11_PAKET } from "./cpns-paket-bab11";

const sosbud = [
  `## Aspek sosial budaya

Aspek sosial budaya menilai kemampuan **hidup dan bekerja bersama orang yang berbeda** suku, agama, ras, antargolongan, bahasa, adat, usia, dan latar belakang ekonomi. Indonesia adalah masyarakat majemuk, dan ASN ditempatkan di mana saja di seluruh wilayah NKRI.

Respons sosial budaya terbaik biasanya:

- **menghormati** adat dan keyakinan orang lain tanpa harus ikut meyakininya;
- **beradaptasi**: mempelajari kebiasaan setempat, bukan menuntut orang lain menyesuaikan diri;
- **memperlakukan semua orang setara**, tanpa memandang latar belakangnya;
- **merekatkan**: mengajak kelompok yang berbeda bekerja sama dan meredakan gesekan;
- **peduli**: empati pada yang kesulitan dan ikut dalam kegiatan bersama.`,

  `## Jebakan di soal sosial budaya

- **Menjaga jarak** dari kelompok lain agar tidak terjadi gesekan terdengar aman, tetapi nilainya rendah. Yang dinilai tinggi adalah **membangun hubungan**.
- **Diam** saat ada ejekan SARA bukan sikap netral. Nilai tinggi **menegur dengan cara yang baik** dan memulihkan suasana.
- **Menghormati** tidak sama dengan **ikut melakukan** ibadah atau ritual keyakinan lain. Respons terbaik hadir dan menghargai sesuai batas keyakinan masing-masing.
- Adat setempat dihormati, tetapi **aturan dan hukum tetap berlaku**. Respons terbaik mencari jalan tengah, bukan memilih salah satu secara kaku.

## Contoh yang dibahas

*Anda ditempatkan di desa yang warganya jarang berbahasa Indonesia sehari-hari.*

| Respons | Nilai |
|---|---|
| Belajar bahasa setempat sedikit demi sedikit dan meminta bantuan tokoh warga sebagai penerjemah saat perlu | 5 |
| Meminta bantuan rekan yang bisa berbahasa setempat saat melayani | 4 |
| Tetap berbahasa Indonesia dengan pelan dan jelas | 3 |
| Meminta warga datang bersama keluarga yang bisa berbahasa Indonesia | 2 |
| Meminta dipindahkan karena sulit berkomunikasi | 1 |`,
];

const tik = [
  `## Aspek teknologi informasi dan komunikasi

Aspek TIK menilai sikap terhadap **pemanfaatan teknologi** untuk bekerja dan melayani: kemauan belajar teknologi baru, memakai teknologi untuk memperbaiki layanan, menjaga **keamanan data**, dan **bijak** bermedia sosial.

Respons TIK terbaik biasanya:

- **mau belajar** dan membantu orang lain belajar teknologi baru;
- **memanfaatkan teknologi** untuk mempercepat dan mempermudah pekerjaan atau layanan;
- **melindungi data**: tidak membagikan kata sandi, tidak menyebarkan data pribadi, memakai perangkat dan kanal resmi;
- **memeriksa kebenaran** informasi sebelum membagikannya;
- tetap **memperhatikan warga** yang belum terbiasa dengan teknologi.`,

  `## Jebakan di soal TIK

- **Menolak teknologi baru** demi cara lama hampir selalu bernilai rendah.
- **Memaksa** semua warga memakai layanan daring juga tidak tepat. Nilai tinggi menyediakan pendampingan bagi yang belum bisa.
- **Praktis tetapi tidak aman** (kata sandi ditempel, data di akun pribadi, wifi publik tanpa pengaman) bernilai rendah walaupun pekerjaan selesai.
- Menghadapi **hoaks**: memeriksa ke sumber resmi lalu meluruskan lewat kanal yang tepat lebih baik daripada sekadar tidak ikut menyebarkan.

## Contoh yang dibahas

*Kantor Anda mulai memakai sistem persuratan elektronik.*

| Respons | Nilai |
|---|---|
| Mempelajarinya sampai mahir dan membantu rekan yang masih kesulitan | 5 |
| Mempelajarinya sampai mahir | 4 |
| Memakainya sesuai petunjuk seperlunya | 3 |
| Tetap memakai surat kertas selama masih diterima | 2 |
| Meminta rekan mengerjakan bagian elektroniknya | 1 |

## Ringkasan

- Nilai 5 = mau belajar, memanfaatkan teknologi untuk layanan, aman, dan bijak.
- Teknologi dipakai untuk melayani: warga yang belum terbiasa tetap dibantu.`,
];

export const CPNS_BAB11: CpnsBab = {
  title: "Bab 11: Sosial Budaya & Teknologi Informasi",
  section: "TKP",
  lessons: [
    {
      title: "11.1 Sosial Budaya",
      blocks: sosbud,
      warmup: [
        tkp(
          "Di kantor baru Anda, rekan-rekan terbiasa makan siang bersama sambil berbahasa daerah yang tidak Anda pahami. Anda …",
          [
            ["Ikut makan bersama dan mulai belajar beberapa kata bahasa daerah itu dari mereka", 5],
            ["Ikut makan bersama walaupun belum paham percakapannya dan hanya tersenyum mendengarkan", 4],
            ["Meminta mereka berbahasa Indonesia saat ada saya agar saya bisa ikut dalam percakapan", 3],
            ["Makan siang sendiri di meja kerja", 2],
            ["Mengeluhkan kebiasaan itu kepada atasan", 1],
          ],
          "Beradaptasi berarti mendekat dan belajar, bukan meminta orang lain berubah atau menjauh.",
          ["Siapa yang sebaiknya menyesuaikan diri di lingkungan baru?", "Respons terbaik tetap bergaul sambil belajar."]
        ),
        tkp(
          "Dalam rapat kampung, seorang warga dari kelompok pendatang tidak pernah diberi kesempatan berbicara. Sebagai ASN yang hadir, Anda …",
          [
            ["Mengusulkan kepada pemimpin rapat agar setiap warga, termasuk pendatang, diberi giliran bicara", 5],
            ["Menanyakan pendapat warga itu setelah rapat selesai, lalu menyampaikannya kepada pengurus kampung", 4],
            ["Membiarkannya karena itu kebiasaan kampung", 2],
            ["Menyarankan warga itu menyampaikan pendapat secara tertulis", 3],
            ["Ikut tidak memperhatikan pendapat pendatang karena mereka belum lama tinggal dan belum paham keadaan kampung", 1],
          ],
          "Kesetaraan berarti setiap warga punya hak bersuara. Respons terbaik membuka ruang itu secara langsung dan santun.",
          ["Apakah pendatang punya hak yang sama?", "Respons terbaik memperbaiki keadaan saat itu juga, dengan cara yang santun."]
        ),
        tkp(
          "Tetangga Anda yang berbeda agama sedang berduka karena orang tuanya meninggal. Anda …",
          [
            ["Melayat, menyampaikan belasungkawa, dan menawarkan bantuan yang dibutuhkan keluarga", 5],
            ["Melayat dan menyampaikan belasungkawa", 4],
            ["Mengirim pesan belasungkawa", 3],
            ["Tidak datang karena tata cara pemakamannya berbeda", 2],
            ["Tetap menggelar acara keluarga dengan pengeras suara di rumah", 1],
          ],
          "Empati tidak dibatasi perbedaan agama. Hadir dan menawarkan bantuan menunjukkan kepedulian paling penuh.",
          ["Apakah perbedaan agama menghalangi kepedulian?", "Kehadiran ditambah bantuan nyata bernilai paling tinggi."]
        ),
        tkp(
          "Seorang rekan dari daerah lain sering ditertawakan karena logat bicaranya. Anda …",
          [
            ["Tidak ikut tertawa, menegur rekan-rekan dengan santai, dan tetap mengajaknya mengobrol", 5],
            ["Tidak ikut tertawa dan mengalihkan pembicaraan", 4],
            ["Menghiburnya secara pribadi setelah kejadian dan menyarankannya tidak terlalu memikirkannya", 3],
            ["Diam saja agar suasana tidak canggung, karena teman-teman mungkin hanya bermaksud bercanda", 2],
            ["Ikut menertawakannya karena hanya bercanda", 1],
          ],
          "Ejekan terhadap latar belakang daerah merusak kebersamaan. Respons terbaik menghentikannya dan merangkul rekan itu.",
          ["Apakah diam termasuk netral?", "Respons terbaik menghentikan ejekan dan merangkul rekan yang diejek."]
        ),
        tkp(
          "Anda ditugaskan di daerah yang punya larangan adat menebang pohon di hutan tertentu, sedangkan proyek kantor membutuhkan lahan di dekatnya. Anda …",
          [
            ["Mengajak tokoh adat berdialog sejak awal dan mengusulkan penyesuaian rencana proyek", 5],
            ["Melaporkan larangan adat itu kepada atasan sebagai bahan pertimbangan", 4],
            ["Menunda pekerjaan sampai ada keputusan dari pusat", 3],
            ["Meminta warga menerima proyek karena sudah disetujui pemerintah", 2],
            ["Tetap melanjutkan sesuai rencana karena adat tidak mengikat proyek pemerintah yang sudah disetujui", 1],
          ],
          "Pembangunan berjalan lebih baik bila menghormati kearifan lokal. Dialog dan penyesuaian rencana menyatukan kedua kepentingan.",
          ["Apakah adat dan proyek harus dipilih salah satu?", "Respons terbaik melibatkan tokoh adat sejak awal."]
        ),
        tkp(
          "Seorang warga lanjut usia yang kurang mampu datang ke kantor dengan pakaian lusuh, dan beberapa pengunjung menjauh. Anda …",
          [
            ["Menyapanya dengan ramah dan melayaninya seperti warga lain", 5],
            ["Melayaninya dengan sopan", 4],
            ["Memintanya duduk di bangku pojok agar pengunjung lain nyaman", 1],
            ["Melayaninya cepat-cepat agar ia segera pergi", 2],
            ["Meminta petugas keamanan menanyakan keperluannya agar pengunjung lain merasa tenang", 3],
          ],
          "Persamaan perlakuan berlaku bagi semua warga. Menyingkirkan atau mempercepat agar ia pergi adalah diskriminasi.",
          ["Apakah kondisi ekonomi membedakan pelayanan?", "Ramah dan setara lebih tinggi daripada sekadar sopan."]
        ),
      ],
      check: [
        tkp(
          "Tim Anda terdiri dari pegawai beberapa suku, dan dua kelompok di dalamnya mulai saling menyindir. Sebagai ketua tim, Anda …",
          [
            ["Mengajak semua anggota berbicara terbuka, menegaskan aturan saling menghormati, dan membentuk pasangan kerja lintas kelompok", 5],
            ["Menegur kedua kelompok dalam rapat tim", 4],
            ["Memisahkan tugas kedua kelompok agar tidak bertemu", 2],
            ["Menunggu sampai sindiran itu reda sendiri", 3],
            ["Memihak kelompok yang lebih banyak anggotanya", 1],
          ],
          "Respons terbaik meredakan gesekan dan merekatkan kembali tim, bukan memisahkannya."
        ),
        tkp(
          "Anda diundang ke pesta pernikahan adat rekan kerja yang tata caranya belum Anda kenal. Anda …",
          [
            ["Hadir setelah bertanya kepada rekan itu tentang tata cara dan busana yang pantas", 5],
            ["Hadir dan mengikuti apa yang dilakukan tamu lain supaya tidak terlihat canggung di sana", 4],
            ["Hadir sebentar lalu pulang", 3],
            ["Mengirim hadiah tanpa hadir", 2],
            ["Tidak hadir karena khawatir salah bersikap dan membuat keluarga rekan saya tersinggung", 1],
          ],
          "Menghormati budaya lain berarti mau mempelajarinya. Bertanya lebih dulu menunjukkan perhatian sekaligus mencegah salah sikap."
        ),
        tkp(
          "Di grup percakapan kantor, seorang rekan membagikan meme yang mengolok-olok suku tertentu. Anda …",
          [
            ["Mengingatkannya secara pribadi bahwa meme itu menyinggung dan memintanya menghapusnya", 5],
            ["Tidak menanggapi meme itu", 2],
            ["Melaporkannya kepada atasan", 4],
            ["Menanggapinya dengan emoji tertawa agar suasana tetap cair dan rekan itu tidak merasa malu", 1],
            ["Membalas di grup bahwa meme itu tidak lucu", 3],
          ],
          "Konten yang merendahkan suku perlu dihentikan. Mengingatkan secara pribadi menghentikannya tanpa mempermalukan."
        ),
        tkp(
          "Anda ditempatkan di daerah terpencil yang fasilitasnya jauh lebih terbatas daripada kota asal Anda. Anda …",
          [
            ["Menyesuaikan diri, mengenal warga setempat, dan bekerja dengan apa yang ada", 5],
            ["Menjalani tugas dengan sabar sambil menyesuaikan diri sedikit demi sedikit di sana", 4],
            ["Bekerja seadanya sambil menunggu masa tugas berakhir", 2],
            ["Sering pulang ke kota asal setiap ada kesempatan", 3],
            ["Mengajukan pindah karena tidak cocok dengan lingkungannya dan khawatir kinerjanya menurun", 1],
          ],
          "ASN siap ditempatkan di seluruh wilayah NKRI. Adaptasi yang aktif bernilai tertinggi."
        ),
        tkp(
          "Kantor akan mengadakan perayaan hari besar salah satu agama, dan Anda menganut agama yang berbeda. Panitia kekurangan orang. Anda …",
          [
            ["Membantu persiapan acara pada bagian yang tidak bertentangan dengan keyakinan saya", 5],
            ["Hadir di acara itu sebagai tamu", 4],
            ["Memberi sumbangan dana tanpa ikut membantu", 3],
            ["Tidak terlibat karena bukan hari besar agama saya", 2],
            ["Mengusulkan agar kantor tidak merayakan hari besar agama apa pun supaya adil bagi semua", 1],
          ],
          "Toleransi diwujudkan dengan ikut membantu sesama, dengan tetap menjaga batas keyakinan masing-masing."
        ),
        tkp(
          "Seorang warga penganut kepercayaan lokal mengeluh kesulitan mengisi kolom agama di formulir layanan. Anda …",
          [
            ["Menjelaskan bahwa kolom itu dapat diisi kepercayaan sesuai ketentuan, lalu membantunya", 5],
            ["Menanyakan cara pengisiannya kepada atasan lebih dulu, lalu memberitahukannya kepada warga itu", 4],
            ["Menyarankan kolom itu dikosongkan saja", 3],
            ["Memintanya memilih salah satu agama yang tercantum agar formulirnya bisa diproses oleh sistem", 1],
            ["Memintanya bertanya ke kantor lain", 2],
          ],
          "Setiap warga berhak dilayani sesuai keyakinannya dan ketentuan yang berlaku. Memaksa memilih agama lain paling tidak tepat."
        ),
        tkp(
          "Rekan Anda yang menyandang disabilitas rungu sering tertinggal informasi saat rapat. Anda …",
          [
            ["Mengusulkan catatan rapat tertulis atau penerjemah bahasa isyarat, dan memastikan ia mendapat ringkasan setiap rapat", 5],
            ["Mengirimkan ringkasan rapat kepadanya", 4],
            ["Duduk di sebelahnya dan menuliskan poin penting bila sempat", 3],
            ["Menganggapnya akan bertanya sendiri bila tidak paham", 2],
            ["Mengusulkan agar ia tidak perlu ikut rapat", 1],
          ],
          "Kesetaraan di tempat kerja termasuk memastikan rekan disabilitas mendapat informasi yang sama."
        ),
        tkp(
          "Warga di desa tempat Anda bertugas mengajak Anda ikut gotong royong membangun balai desa pada hari libur. Anda …",
          [
            ["Ikut bekerja bersama warga dan mengajak rekan kantor yang tinggal di desa itu", 5],
            ["Datang dan ikut bekerja di balai desa", 4],
            ["Mengirim makanan untuk warga yang bekerja karena hari libur saya pakai untuk keluarga", 3],
            ["Menolak dengan alasan hari libur", 2],
            ["Menyarankan warga membayar tukang saja agar balai desa lebih cepat selesai dan rapi", 1],
          ],
          "Gotong royong adalah budaya yang merekatkan. Ikut serta dan mengajak orang lain bernilai tertinggi."
        ),
        tkp(
          "Anda menjadi panitia lomba antarkampung, dan muncul tuduhan bahwa juri memihak kampung tertentu. Anda …",
          [
            ["Mengumpulkan perwakilan kampung, membuka lembar penilaian, dan menyepakati cara menilai yang terbuka", 5],
            ["Meminta juri menjelaskan dasar penilaiannya", 4],
            ["Mengumumkan bahwa keputusan juri tidak dapat diganggu gugat", 2],
            ["Membatalkan lomba agar tidak ada keributan", 3],
            ["Mengganti pemenang sesuai tuntutan kampung yang paling keras protes agar keributan bisa cepat berakhir", 1],
          ],
          "Gesekan antarkelompok diredam dengan keterbukaan dan kesepakatan bersama, bukan dengan menutup diri atau menuruti tekanan."
        ),
        tkp(
          "Seorang anak magang di kantor Anda berasal dari keluarga petani dan merasa minder di antara rekan-rekannya. Anda …",
          [
            ["Melibatkannya dalam pekerjaan tim dan memberinya kesempatan unjuk kemampuan", 5],
            ["Menyemangatinya secara pribadi", 4],
            ["Memberinya tugas yang mudah dulu agar ia tidak tertekan dan perlahan percaya diri", 3],
            ["Membiarkannya menyesuaikan diri sendiri", 2],
            ["Menyarankannya magang di tempat yang lebih sesuai dengan latar belakang keluarganya", 1],
          ],
          "Latar belakang ekonomi tidak menentukan nilai seseorang. Respons terbaik membuka kesempatan yang setara."
        ),
        tkp(
          "Saat bertugas di luar daerah, Anda tidak sengaja melanggar pantangan adat setempat dan warga tersinggung. Anda …",
          [
            ["Meminta maaf kepada tokoh adat, menanyakan cara memperbaikinya sesuai adat, dan menjalankannya", 5],
            ["Meminta maaf kepada warga yang tersinggung", 4],
            ["Menjelaskan kepada warga bahwa saya tidak tahu pantangan itu karena baru bertugas di daerah ini", 3],
            ["Menghindari warga itu sampai suasana reda", 2],
            ["Menganggapnya masalah kecil karena tidak disengaja", 1],
          ],
          "Kesalahan budaya diperbaiki dengan meminta maaf dan menghormati cara setempat untuk memulihkannya."
        ),
        tkp(
          "Di lingkungan tempat tinggal Anda, sebagian warga menolak rencana pembangunan rumah ibadah agama minoritas yang izinnya sudah lengkap. Anda …",
          [
            ["Mengajak tokoh masyarakat dan pemuka agama berdialog, sambil menegaskan bahwa izinnya sah", 5],
            ["Menyampaikan kepada warga bahwa izinnya sudah sesuai aturan", 4],
            ["Tidak ikut campur karena itu urusan pengurus lingkungan dan panitia pembangunan rumah ibadah", 2],
            ["Menyarankan panitia pembangunan mencari lokasi lain agar tidak ribut dan hubungan warga tetap baik", 3],
            ["Ikut menandatangani petisi penolakan", 1],
          ],
          "Kebebasan beribadah dijamin konstitusi. Respons terbaik meredam penolakan lewat dialog sambil menegakkan aturan."
        ),
        tkp(
          "Tetangga Anda berbeda suku dan sering memutar musik keras hingga larut malam. Anda …",
          [
            ["Mendatanginya dengan baik-baik dan menyampaikan bahwa suara musik mengganggu istirahat", 5],
            ["Menyampaikannya lewat ketua RT", 4],
            ["Menahan diri dan memakai penutup telinga", 3],
            ["Membicarakan kebiasaannya dengan tetangga lain", 2],
            ["Menyimpulkan bahwa orang dari sukunya memang tidak tahu aturan hidup bertetangga yang baik", 1],
          ],
          "Masalah antartetangga diselesaikan langsung dan santun, dan tidak dikaitkan dengan suku. Menggeneralisasi suatu suku paling tidak tepat."
        ),
        tkp(
          "Anda bertugas mendata warga di permukiman yang warganya curiga kepada petugas pemerintah. Anda …",
          [
            ["Mendatangi tokoh setempat lebih dulu dan mengajaknya mendampingi pendataan", 5],
            ["Menjelaskan tujuan pendataan kepada setiap warga yang didatangi dengan sabar", 4],
            ["Mendata warga yang bersedia saja", 3],
            ["Meminta aparat keamanan mendampingi agar warga mau didata dan petugas merasa aman", 2],
            ["Mengisi data berdasarkan perkiraan", 1],
          ],
          "Kepercayaan masyarakat dibangun lewat tokoh yang mereka hormati dan penjelasan yang terbuka."
        ),
        tkp(
          "Rekan baru di kantor Anda berasal dari luar negeri dan bekerja di proyek kerja sama. Ia belum mengenal kebiasaan kantor. Anda …",
          [
            ["Memperkenalkannya kepada rekan-rekan, menjelaskan kebiasaan kantor, dan bertanya tentang negaranya", 5],
            ["Menjelaskan kebiasaan kantor kepadanya", 4],
            ["Membantunya bila ia bertanya", 3],
            ["Membiarkannya belajar sendiri", 2],
            ["Menghindarinya karena kesulitan berbahasa asing dan takut terjadi salah paham dalam pekerjaan bersama", 1],
          ],
          "Keterbukaan pada budaya lain bersifat dua arah: memperkenalkan dan sekaligus mau mengenal."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "11.2 Teknologi Informasi dan Komunikasi",
      blocks: tik,
      warmup: [
        tkp(
          "Kantor Anda mengganti aplikasi absensi lama dengan aplikasi baru di ponsel. Anda …",
          [
            ["Memasangnya segera, mempelajari fiturnya, dan membantu rekan yang kesulitan memakainya", 5],
            ["Memasangnya dan memakainya sesuai petunjuk", 4],
            ["Menunggu rekan lain memakainya dulu", 3],
            ["Tetap absen manual selama masih diterima karena aplikasi baru biasanya masih banyak gangguan", 2],
            ["Meminta rekan mengabsenkan saya lewat ponselnya selama aplikasi di ponsel saya bermasalah", 1],
          ],
          "Sikap terbaik terhadap teknologi baru: mau belajar dan membantu orang lain beradaptasi. Titip absen adalah pelanggaran.",
          ["Apakah respons itu menunjukkan kemauan belajar?", "Membantu rekan lebih tinggi daripada hanya memakai sendiri."]
        ),
        tkp(
          "Seorang warga lanjut usia kesulitan mendaftar layanan lewat aplikasi, padahal pendaftaran kini hanya daring. Anda …",
          [
            ["Mendampinginya mendaftar sampai selesai dan mengusulkan pojok pendampingan daring", 5],
            ["Membantunya mendaftar di komputer loket", 4],
            ["Memberinya panduan cetak cara mendaftar", 3],
            ["Memintanya meminta tolong anak atau cucunya yang lebih paham cara memakai aplikasi", 2],
            ["Mengatakan bahwa pendaftaran manual sudah tidak ada", 1],
          ],
          "Teknologi dipakai untuk melayani. Warga yang belum terbiasa tetap didampingi sampai urusannya selesai.",
          ["Apakah warga itu terlayani dengan respons tersebut?", "Respons terbaik menolong sekarang dan memperbaiki layanannya."]
        ),
        tkp(
          "Anda menerima pesan berantai yang menyebut kantor Anda akan memungut biaya untuk layanan yang sebenarnya gratis. Anda …",
          [
            ["Memastikan ke sumber resmi, lalu menyampaikan klarifikasi lewat kanal resmi kantor dan meluruskannya di grup tempat pesan itu beredar", 5],
            ["Memberi tahu humas kantor tentang pesan itu", 4],
            ["Tidak meneruskan pesan itu", 3],
            ["Menanyakan kebenarannya di grup keluarga", 2],
            ["Meneruskan pesan itu agar warga waspada", 1],
          ],
          "Menghadapi hoaks: periksa, lalu luruskan lewat kanal yang tepat. Meneruskan pesan yang belum jelas kebenarannya ikut menyebarkan hoaks.",
          ["Apa langkah pertama sebelum menanggapi sebuah kabar?", "Tidak menyebarkan saja belum meluruskan hoaksnya."]
        ),
        tkp(
          "Rekan Anda meminjam akun sistem kepegawaian Anda karena akunnya terkunci. Anda …",
          [
            ["Tidak meminjamkannya dan membantunya menghubungi admin agar akunnya dibuka", 5],
            ["Tidak meminjamkannya dan menyarankannya menghubungi admin", 4],
            ["Mengerjakan keperluannya dengan akun saya sambil ia mendampingi agar pekerjaannya tidak tertunda", 2],
            ["Memintanya menunggu sampai akunnya terbuka sendiri, biasanya setelah beberapa jam", 3],
            ["Memberikan kata sandi saya", 1],
          ],
          "Akun bersifat pribadi dan setiap tindakan tercatat atas nama pemiliknya. Respons terbaik menjaga keamanan sambil menyelesaikan masalah rekan.",
          ["Siapa yang bertanggung jawab atas tindakan di akun Anda?", "Respons terbaik menolak meminjamkan sambil tetap membantu."]
        ),
        tkp(
          "Anda melihat bahwa laporan bulanan unit Anda masih diketik ulang dari kertas ke komputer setiap bulan. Anda …",
          [
            ["Merancang formulir isian digital yang langsung menjadi laporan, lalu mengusulkannya kepada atasan", 5],
            ["Mengusulkan kepada atasan agar laporan dibuat digital", 4],
            ["Mengetik ulang lebih cepat dengan templat yang saya buat sendiri sehingga laporan selalu tepat waktu", 3],
            ["Mengerjakannya seperti biasa karena sudah menjadi prosedur", 2],
            ["Menunda pengetikan sampai akhir bulan sekaligus", 1],
          ],
          "Memanfaatkan teknologi untuk memperbaiki cara kerja, dengan usulan yang sudah teruji, bernilai tertinggi.",
          ["Apakah respons itu memperbaiki cara kerja atau hanya mempercepat sedikit?", "Usulan yang disertai contoh jadi lebih mudah diterima."]
        ),
        tkp(
          "Anda ingin membagikan foto kegiatan pelayanan ke media sosial kantor. Di foto itu terlihat dokumen berisi data pribadi warga. Anda …",
          [
            ["Memilih foto lain atau menutupi bagian dokumen itu sebelum mengunggahnya", 5],
            ["Membatalkan unggahan foto itu", 4],
            ["Mengunggahnya karena tulisannya kecil dan tidak terbaca jelas oleh orang yang melihat fotonya", 2],
            ["Meminta izin warga yang datanya terlihat sebelum mengunggah foto kegiatan itu", 3],
            ["Mengunggahnya agar terlihat kantor sibuk melayani", 1],
          ],
          "Data pribadi warga wajib dilindungi. Respons terbaik tetap mempublikasikan kegiatan tanpa membuka data pribadi.",
          ["Apa yang perlu dilindungi dalam foto itu?", "Respons terbaik menjaga data sekaligus tetap bisa berbagi informasi."]
        ),
      ],
      check: [
        tkp(
          "Saat rapat daring dengan instansi lain, koneksi internet di kantor Anda terputus-putus. Anda …",
          [
            ["Beralih ke jaringan cadangan, memberi tahu peserta, dan meminta rekaman bagian yang terlewat", 5],
            ["Mematikan kamera agar koneksi lebih ringan", 4],
            ["Meminta rekan di instansi lain mencatatkan hasil rapat dan mengirimkannya setelah rapat selesai", 3],
            ["Keluar dari rapat dan menunggu notulen", 2],
            ["Keluar dari rapat tanpa memberi tahu siapa pun", 1],
          ],
          "Respons terbaik memakai teknologi yang ada untuk tetap terlibat dan tidak kehilangan informasi."
        ),
        tkp(
          "Anda menemukan bahwa situs layanan kantor tidak bisa dibuka dengan baik di ponsel, padahal kebanyakan warga memakai ponsel. Anda …",
          [
            ["Mendokumentasikan masalahnya dengan tangkapan layar dan menyampaikannya kepada pengelola situs beserta usulan perbaikan", 5],
            ["Memberi tahu pengelola situs bahwa ada masalah", 4],
            ["Menyarankan warga membuka situs lewat komputer", 3],
            ["Menunggu warga mengeluh dulu", 2],
            ["Membiarkannya karena bukan tugas saya", 1],
          ],
          "Laporan yang jelas dan disertai usulan mempercepat perbaikan layanan digital."
        ),
        tkp(
          "Anda menerima surel berisi tautan dari pengirim yang tidak dikenal, mengaku dari bank tempat gaji Anda masuk dan meminta verifikasi data. Anda …",
          [
            ["Tidak membuka tautan itu, memeriksa ke kanal resmi bank, dan memperingatkan rekan-rekan", 5],
            ["Tidak membuka tautan itu dan menghapus surelnya", 4],
            ["Menanyakannya kepada rekan apakah mereka menerima surel yang sama sebelum memutuskan apa pun", 3],
            ["Membuka tautan itu untuk melihat isinya tanpa mengisi apa pun, agar tahu apakah itu penipuan", 2],
            ["Mengisi data yang diminta agar gaji tidak terhambat", 1],
          ],
          "Waspada terhadap pengelabuan (phishing): verifikasi ke kanal resmi dan bantu orang lain waspada."
        ),
        tkp(
          "Atasan meminta Anda membuat materi sosialisasi program kantor untuk anak muda. Anda …",
          [
            ["Membuat konten singkat untuk media sosial dan mengujinya pada beberapa anak muda", 5],
            ["Membuat video pendek tentang program itu", 4],
            ["Membuat brosur yang lengkap dan mengunggahnya dalam bentuk foto agar semua informasi tercakup", 3],
            ["Memakai materi sosialisasi lama yang sudah ada", 2],
            ["Meminta rekan yang lebih muda mengerjakannya", 1],
          ],
          "Memanfaatkan media yang tepat untuk sasaran dan menguji pesannya kepada sasaran itu bernilai tertinggi."
        ),
        tkp(
          "Rekan Anda menempelkan kata sandi sistem kantor di layar monitornya agar tidak lupa. Anda …",
          [
            ["Mengingatkannya tentang risikonya dan menunjukkan cara menyimpan sandi yang aman", 5],
            ["Mengingatkannya agar melepas tempelan itu", 4],
            ["Melaporkannya kepada bagian TI agar mereka yang menegur dan mengganti kata sandinya", 3],
            ["Membiarkannya karena itu urusannya", 2],
            ["Ikut memakai cara yang sama karena praktis dan ruangan kantor hanya dimasuki pegawai", 1],
          ],
          "Keamanan data adalah tanggung jawab bersama. Respons terbaik mengingatkan sekaligus memberi solusi."
        ),
        tkp(
          "Sebuah grup percakapan kantor terlalu ramai pesan di luar pekerjaan sehingga informasi penting sering tenggelam. Anda …",
          [
            ["Mengusulkan grup terpisah khusus pengumuman kerja dan aturan sederhana penggunaan grup", 5],
            ["Menyematkan pesan penting agar mudah ditemukan", 4],
            ["Membaca semua pesan dengan teliti setiap hari agar tidak ada informasi penting yang terlewat", 3],
            ["Membisukan grup itu", 2],
            ["Keluar dari grup kantor", 1],
          ],
          "Mengatur alat komunikasi agar efektif bagi seluruh tim lebih baik daripada menyesuaikan diri sendiri saja."
        ),
        tkp(
          "Anda bertugas di desa yang sinyal internetnya lemah, padahal laporan harus dikirim lewat aplikasi setiap hari. Anda …",
          [
            ["Mengisi laporan luring, mengirimnya saat ada sinyal, dan melaporkan kendala ini kepada atasan", 5],
            ["Pergi ke tempat yang sinyalnya kuat setiap hari untuk mengirim laporan walaupun jaraknya cukup jauh", 4],
            ["Mengirim laporan sekaligus seminggu sekali", 3],
            ["Mengirim laporan lewat pesan pribadi kepada atasan karena pesan singkat lebih mudah terkirim", 2],
            ["Tidak mengirim laporan karena kendala sinyal", 1],
          ],
          "Respons terbaik memanfaatkan fitur yang ada, tetap memenuhi kewajiban, dan menyampaikan kendala agar dicarikan solusi."
        ),
        tkp(
          "Anda tidak sengaja mengirim berkas berisi data pegawai ke grup yang salah. Anda …",
          [
            ["Segera menghapus pesan itu, meminta anggota grup menghapus berkasnya, dan melapor ke atasan", 5],
            ["Menghapus pesan itu dan meminta setiap anggota grup menghapus berkas yang sempat mereka unduh", 4],
            ["Menarik kembali pesannya secepat mungkin", 3],
            ["Membiarkannya karena anggota grup itu juga pegawai", 2],
            ["Diam saja dan berharap tidak ada yang membukanya", 1],
          ],
          "Kebocoran data ditangani segera dan dilaporkan agar dampaknya bisa dibatasi."
        ),
        tkp(
          "Kantor Anda mulai memakai tanda tangan elektronik, tetapi seorang pejabat senior masih meminta semua dokumen dicetak. Anda …",
          [
            ["Menawarkan diri mendampinginya memakai tanda tangan elektronik", 5],
            ["Mencetak dokumen untuknya sambil menjelaskan bahwa versi elektroniknya sah", 4],
            ["Mencetak semua dokumen sesuai permintaannya karena beliau pejabat yang lebih senior", 3],
            ["Mengirim dokumen elektronik saja tanpa memberi tahu", 2],
            ["Mengeluhkannya kepada rekan-rekan", 1],
          ],
          "Membantu orang lain beradaptasi dengan teknologi baru secara santun bernilai tertinggi."
        ),
        tkp(
          "Anda sedang mengerjakan laporan penting ketika komputer memberi tahu ada pembaruan keamanan yang harus dipasang. Anda …",
          [
            ["Menyimpan pekerjaan, lalu memasang pembaruan itu hari itu juga", 5],
            ["Memasang pembaruan setelah laporan selesai agar pekerjaan tidak terganggu", 4],
            ["Menunda pembaruan sampai ada waktu luang", 3],
            ["Menunda pembaruan berkali-kali karena mengganggu pekerjaan yang sedang mendesak", 2],
            ["Mematikan fitur pembaruan otomatis", 1],
          ],
          "Pembaruan keamanan melindungi data kantor. Menundanya terus atau mematikannya membuka celah."
        ),
        tkp(
          "Seorang warga menghubungi nomor ponsel pribadi Anda di luar jam kerja untuk menanyakan layanan. Anda …",
          [
            ["Menjawab singkat dan sopan, lalu mengarahkannya ke kanal layanan resmi agar pertanyaannya tercatat dan ditangani", 5],
            ["Menjawab pertanyaannya sampai tuntas", 4],
            ["Membalas esok hari saat jam kerja", 3],
            ["Mengabaikan pesannya", 2],
            ["Memblokir nomornya", 1],
          ],
          "Pelayanan tetap sopan, tetapi kanal resmi membuat layanan tercatat dan tidak bergantung pada satu orang."
        ),
        tkp(
          "Anda diminta mengelola akun media sosial resmi kantor, dan ada warganet yang berkomentar kasar. Anda …",
          [
            ["Membalas dengan sopan, menanggapi pokok keluhannya, dan menawarkan penyelesaian", 5],
            ["Membalas dengan sopan dan menjelaskan prosedur layanan", 4],
            ["Tidak membalas komentar itu", 3],
            ["Menghapus komentar itu", 2],
            ["Membalas dengan nada yang sama agar warganet itu tahu bahwa akun resmi tidak bisa diremehkan", 1],
          ],
          "Akun resmi mewakili instansi: tetap santun dan berorientasi pada penyelesaian masalah."
        ),
        tkp(
          "Anda menemukan aplikasi gratis yang bisa mempercepat pengolahan data, tetapi belum disetujui bagian TI. Anda …",
          [
            ["Mengusulkannya kepada bagian TI untuk diperiksa keamanannya", 5],
            ["Mencobanya dengan data contoh yang tidak rahasia, lalu mengusulkannya", 4],
            ["Menunggu sampai bagian TI menyediakan aplikasi serupa yang resmi", 3],
            ["Memakainya di komputer pribadi untuk data kantor", 1],
            ["Memakainya diam-diam di komputer kantor", 2],
          ],
          "Inovasi teknologi perlu lewat jalur yang aman. Memasukkan data kantor ke aplikasi yang belum diperiksa berisiko kebocoran."
        ),
        tkp(
          "Rekan Anda yang senior merasa tertinggal karena tidak bisa memakai aplikasi pengolah data yang baru. Anda …",
          [
            ["Menawarkan belajar bersama di sela pekerjaan dan membuatkan catatan langkahnya", 5],
            ["Mengerjakan bagian pengolahan datanya sambil menunjukkan caranya sedikit demi sedikit", 4],
            ["Menyarankannya ikut pelatihan", 3],
            ["Mengerjakan bagiannya tanpa menjelaskan", 2],
            ["Membiarkannya karena ia akan pensiun sebentar lagi", 1],
          ],
          "Membantu rekan menguasai teknologi baru memperkuat tim secara berkelanjutan."
        ),
        tkp(
          "Anda melihat sebuah video yang dipotong sehingga pernyataan seorang pejabat terkesan menghina kelompok tertentu, dan video itu mulai viral. Anda …",
          [
            ["Mencari video lengkapnya dari sumber resmi, tidak menyebarkan potongan itu, dan membagikan versi lengkap bila diperlukan untuk meluruskan", 5],
            ["Tidak menyebarkan video itu dan menunggu klarifikasi resmi", 4],
            ["Menanyakan kebenarannya kepada teman", 3],
            ["Mengomentari video itu dengan hati-hati", 2],
            ["Ikut menyebarkannya dengan komentar marah", 1],
          ],
          "Literasi digital berarti memeriksa konteks sebelum bereaksi dan membantu meluruskan informasi yang menyesatkan."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 11 — Sosial Budaya & Teknologi Informasi",
      minutes: 15,
      maxAttempts: 2,
      questions: tag("TKP", [
        tkp(
          "Anda ditempatkan di kota yang mayoritas warganya berbeda agama dengan Anda. Anda …",
          [
            ["Bergaul dan ikut kegiatan warga, sambil tetap menjalankan keyakinan saya", 5],
            ["Bersikap ramah kepada warga sekitar", 4],
            ["Bergaul seperlunya di lingkungan kerja dan menjaga jarak dari kegiatan warga sekitar", 3],
            ["Mencari tempat tinggal di lingkungan yang seagama agar lebih mudah menjalankan ibadah", 2],
            ["Membatasi diri dari kegiatan warga", 1],
          ],
          "Keberagaman disikapi dengan membaur tanpa kehilangan keyakinan sendiri."
        ),
        tkp(
          "Saat jam istirahat, beberapa rekan berdebat panas tentang pilihan politik dan mulai membawa-bawa suku. Anda …",
          [
            ["Menengahi dengan tenang, mengingatkan bahwa perbedaan pilihan tidak perlu dikaitkan dengan suku, lalu mengalihkan pembicaraan", 5],
            ["Mengalihkan pembicaraan ke topik lain", 4],
            ["Meninggalkan ruangan", 3],
            ["Mendengarkan saja tanpa berkomentar", 2],
            ["Ikut berdebat membela pilihan saya", 1],
          ],
          "Respons terbaik meredakan gesekan dan menegaskan bahwa perbedaan tidak boleh menjadi soal SARA."
        ),
        tkp(
          "Rekan Anda sedang berpuasa, sedangkan tim akan rapat sambil makan siang. Anda …",
          [
            ["Mengusulkan agar rapat diadakan tanpa makan atau di waktu lain", 5],
            ["Menyisihkan makanan untuk dibawanya pulang dan berbuka di rumah", 4],
            ["Menanyakan apakah ia keberatan", 3],
            ["Tetap rapat sambil makan seperti biasa karena jadwal rapat sudah ditetapkan", 2],
            ["Menyarankannya tidak ikut rapat", 1],
          ],
          "Toleransi tampak dalam hal kecil: menyesuaikan kegiatan agar semua anggota bisa ikut dengan nyaman."
        ),
        tkp(
          "Seorang warga pendatang mengeluh bahwa ia dipersulit mengurus surat pindah karena bukan warga asli. Anda …",
          [
            ["Memeriksa berkasnya, memprosesnya sesuai aturan yang berlaku untuk semua warga, dan menyampaikan keluhannya kepada atasan", 5],
            ["Memproses berkasnya sesuai aturan", 4],
            ["Menjelaskan bahwa semua warga diperlakukan sama", 3],
            ["Mengarahkannya ke petugas yang tadi melayaninya", 2],
            ["Menyarankannya mengurus di daerah asalnya saja", 1],
          ],
          "Persamaan perlakuan tidak boleh dibedakan oleh asal daerah. Respons terbaik melayani dan memperbaiki praktik yang diskriminatif."
        ),
        tkp(
          "Anda ditunjuk menjadi ketua panitia peringatan hari kemerdekaan di lingkungan yang warganya beragam. Anda …",
          [
            ["Melibatkan perwakilan setiap kelompok warga dalam kepanitiaan dan susunan acara", 5],
            ["Menyusun acara yang bisa diikuti semua warga", 4],
            ["Meneruskan susunan acara tahun lalu", 3],
            ["Mengajak teman-teman dekat menjadi panitia agar mudah berkoordinasi dan acara cepat tersusun", 2],
            ["Menyusun acara sendiri agar cepat selesai", 1],
          ],
          "Kegiatan bersama merekatkan bila semua kelompok dilibatkan sejak perencanaan."
        ),
        tkp(
          "Seorang rekan kerja perempuan sering tidak diajak dalam tugas lapangan karena dianggap kurang mampu. Anda …",
          [
            ["Mengusulkan pembagian tugas lapangan berdasarkan kemampuan dan mengajaknya bergabung", 5],
            ["Mengajaknya bergabung dalam tugas lapangan saya", 4],
            ["Menanyakan kepadanya apakah ia ingin ikut tugas lapangan atau lebih nyaman bekerja di kantor", 3],
            ["Membiarkannya karena itu kebiasaan tim", 2],
            ["Setuju bahwa tugas lapangan lebih cocok untuk laki-laki karena medannya sering berat dan berisiko", 1],
          ],
          "Kesetaraan gender di tempat kerja berarti kesempatan dibagi berdasarkan kemampuan."
        ),
        tkp(
          "Anda melihat dua anak dari kelompok etnis berbeda berkelahi di depan kantor, dan orang-orang mulai berkerumun. Anda …",
          [
            ["Melerai keduanya, menenangkan kerumunan, dan mempertemukan orang tua mereka", 5],
            ["Melerai keduanya dan menyuruh mereka pulang", 4],
            ["Memanggil petugas keamanan kantor agar mereka yang melerai dan membubarkan kerumunan", 3],
            ["Menonton dari kejauhan", 2],
            ["Membela anak yang sesuku dengan saya", 1],
          ],
          "Perkelahian kecil bisa melebar menjadi konflik antarkelompok. Respons terbaik meredam dan menyelesaikannya sampai tuntas."
        ),
        tkp(
          "Kantor Anda menerima kunjungan tamu dari daerah lain yang punya pantangan makanan tertentu. Anda bertugas menyiapkan jamuan. Anda …",
          [
            ["Menanyakan pantangan mereka lebih dulu, lalu menyiapkan hidangannya", 5],
            ["Menyiapkan beberapa pilihan hidangan agar tamu bisa memilih sendiri yang sesuai", 4],
            ["Menyiapkan hidangan khas daerah kami", 3],
            ["Menyiapkan hidangan seperti biasa", 2],
            ["Menyerahkan urusan makanan kepada tamu sendiri agar tidak salah memilih hidangan", 1],
          ],
          "Menghormati tamu dari budaya lain dimulai dengan mengetahui kebutuhan mereka."
        ),
        tkp(
          "Dalam musyawarah desa, usulan kelompok mayoritas hampir pasti disetujui walaupun merugikan kelompok kecil. Anda …",
          [
            ["Meminta dampaknya bagi kelompok kecil dibahas dan mengusulkan jalan tengah yang adil", 5],
            ["Menyampaikan keberatan kelompok kecil dalam musyawarah", 4],
            ["Abstain dalam pengambilan keputusan", 3],
            ["Mengikuti suara mayoritas", 2],
            ["Mendukung usulan mayoritas agar musyawarah cepat selesai dan tidak berlarut-larut sampai malam", 1],
          ],
          "Musyawarah mencari mufakat yang adil, bukan sekadar menang suara."
        ),
        tkp(
          "Seorang rekan sering absen di acara kantor karena harus merawat orang tuanya yang sakit, dan sebagian rekan menganggapnya tidak kompak. Anda …",
          [
            ["Menjelaskan keadaannya kepada rekan-rekan dan mencarikan cara ia tetap terlibat", 5],
            ["Menunjukkan simpati kepadanya secara pribadi dan menanyakan kabar orang tuanya yang sakit", 4],
            ["Tidak ikut berkomentar", 3],
            ["Menyarankannya sesekali hadir walau sebentar agar ia tidak terus dibicarakan rekan-rekan", 2],
            ["Setuju bahwa ia kurang kompak", 1],
          ],
          "Empati dan pembelaan yang santun menjaga kebersamaan tim."
        ),
        tkp(
          "Anda menjadi petugas pemungutan suara, dan seorang pemilih penyandang disabilitas datang sendirian. Anda …",
          [
            ["Menawarkan pendampingan sesuai ketentuan dan menjaga kerahasiaan suaranya", 5],
            ["Mendahulukannya dalam antrean", 4],
            ["Memintanya menunggu sampai ada keluarga yang mendampingi agar ia tidak salah mencoblos", 2],
            ["Memintanya mengikuti antrean seperti biasa", 3],
            ["Memintanya pulang karena tidak membawa pendamping", 1],
          ],
          "Setiap warga berhak memberikan suara. Pendampingan sesuai ketentuan menjamin haknya tanpa melanggar kerahasiaan."
        ),
        tkp(
          "Anda mendengar warga desa tempat Anda bertugas menganggap ASN dari kota sombong. Anda …",
          [
            ["Lebih sering hadir di kegiatan warga dan mendengarkan keluhan mereka", 5],
            ["Bersikap lebih ramah saat melayani warga di kantor", 4],
            ["Bekerja sebaik mungkin agar warga menilai dari hasil kerja, bukan dari asal daerah", 3],
            ["Mengabaikan anggapan itu", 2],
            ["Menjelaskan kepada warga bahwa anggapan itu salah dan ASN dari kota juga peduli", 1],
          ],
          "Kepercayaan warga dibangun lewat kedekatan dan sikap mendengarkan, bukan dengan membantah."
        ),
        tkp(
          "Rekan Anda yang berbeda agama meminta izin meninggalkan pekerjaan sebentar untuk beribadah saat tenggat mendekat. Anda …",
          [
            ["Mempersilakannya dan menyesuaikan pembagian tugas agar tenggat tetap terpenuhi", 5],
            ["Mengizinkannya pergi beribadah", 4],
            ["Memintanya beribadah setelah pekerjaan selesai agar tenggat tim tidak sampai terlewat", 2],
            ["Mempersilakannya asal segera kembali", 3],
            ["Menolak karena tenggat lebih penting", 1],
          ],
          "Kebebasan beribadah dihormati, dan tim menyesuaikan diri agar pekerjaan tetap selesai."
        ),
        tkp(
          "Kantor Anda meluncurkan layanan pengaduan lewat aplikasi pesan, tetapi aduan yang masuk banyak tidak terjawab. Anda …",
          [
            ["Mengusulkan jadwal piket penjawab aduan, templat jawaban untuk pertanyaan umum, dan laporan mingguan aduan", 5],
            ["Membantu menjawab aduan yang tertunda", 4],
            ["Menyampaikan masalah itu kepada atasan", 3],
            ["Menunggu petugas yang ditunjuk menjawabnya", 2],
            ["Menyarankan warga datang langsung ke kantor saja", 1],
          ],
          "Teknologi layanan perlu dikelola dengan sistem agar benar-benar melayani warga."
        ),
        tkp(
          "Anda harus mengirim dokumen rahasia kepada atasan yang sedang dinas luar. Anda …",
          [
            ["Mengirimnya lewat sistem dinas dengan kata sandi yang dikirim lewat kanal lain", 5],
            ["Mengirimnya lewat surel dinas", 4],
            ["Menunggu atasan kembali ke kantor", 3],
            ["Mengirim fotonya lewat aplikasi pesan pribadi karena atasan lebih cepat membacanya di sana", 2],
            ["Mengunggahnya ke tautan berbagi yang bisa dibuka siapa saja agar atasan mudah membukanya", 1],
          ],
          "Dokumen rahasia dikirim lewat kanal resmi dengan pengamanan berlapis."
        ),
        tkp(
          "Beberapa warga mengeluh tidak bisa membayar retribusi secara nontunai karena tidak punya rekening bank. Anda …",
          [
            ["Tetap melayani pembayaran sesuai ketentuan, membantu mereka mengenal pilihan pembayaran lain, dan melaporkan kendala ini", 5],
            ["Menjelaskan pilihan pembayaran yang tersedia", 4],
            ["Menyarankan mereka membuka rekening bank terlebih dahulu", 3],
            ["Meminta mereka menitipkan pembayaran kepada kerabat yang punya rekening", 2],
            ["Menerima uang tunai secara pribadi lalu membayarkannya", 1],
          ],
          "Digitalisasi layanan tidak boleh meninggalkan warga. Menerima uang secara pribadi melanggar aturan."
        ),
        tkp(
          "Anda menerima tawaran kursus daring gratis tentang analisis data dari instansi pemerintah lain. Anda …",
          [
            ["Mengikutinya dan menerapkan hasilnya untuk mengolah data unit saya", 5],
            ["Mengikutinya di sela pekerjaan", 4],
            ["Mendaftar dan mengikutinya bila sempat, terutama materi yang terlihat menarik", 3],
            ["Melewatkannya karena pekerjaan sudah banyak dan kursus itu bisa diikuti tahun depan", 2],
            ["Melewatkannya karena analisis data bukan tugas saya", 1],
          ],
          "Kemauan belajar teknologi yang berguna, lalu menerapkannya dalam pekerjaan, bernilai tertinggi."
        ),
        tkp(
          "Seorang pegawai di unit Anda membagikan tangkapan layar percakapan internal kantor ke media sosial pribadinya. Anda …",
          [
            ["Memintanya menghapus unggahan itu, menjelaskan risikonya, dan melapor bila isinya rahasia", 5],
            ["Meminta rekan itu menurunkan unggahannya", 4],
            ["Melaporkannya langsung kepada atasan", 3],
            ["Membiarkannya karena itu akun pribadinya dan percakapan itu tidak membahas hal yang penting", 2],
            ["Menyukai unggahannya", 1],
          ],
          "Informasi internal dijaga. Respons terbaik menghentikan kebocoran dan menempuh jalur yang tepat."
        ),
        tkp(
          "Atasan meminta Anda menyiapkan rapat koordinasi dengan peserta dari lima kabupaten. Anda …",
          [
            ["Menyiapkan rapat hibrida: ruang rapat bagi yang dekat dan tautan daring bagi yang jauh, lengkap dengan bahan yang dibagikan lebih dulu", 5],
            ["Menyiapkan rapat daring untuk semua peserta", 4],
            ["Mengundang semua peserta datang ke kantor", 3],
            ["Mengirim bahan rapat lewat surel saja tanpa rapat", 2],
            ["Menunda rapat sampai ada anggaran perjalanan", 1],
          ],
          "Teknologi dipakai untuk membuat koordinasi lebih mudah dan hemat bagi semua peserta."
        ),
        tkp(
          "Anda menemukan bahwa data warga di sistem kantor banyak yang ganda sehingga bantuan sosial bisa tersalurkan dua kali. Anda …",
          [
            ["Melaporkannya kepada atasan dengan contoh data ganda dan usulan cara memeriksanya", 5],
            ["Memberi tahu atasan tentang temuan itu", 4],
            ["Memperbaiki sendiri data ganda yang saya temukan agar bantuannya tidak salah sasaran", 3],
            ["Mencatatnya untuk dibahas di rapat akhir tahun", 2],
            ["Membiarkannya karena data itu dikelola bagian lain yang lebih berwenang memperbaikinya", 1],
          ],
          "Mutu data menentukan ketepatan layanan. Laporan yang disertai bukti dan usulan paling membantu perbaikan."
        ),
        tkp(
          "Seorang rekan memakai komputer kantor untuk bermain gim daring saat jam kerja. Anda …",
          [
            ["Mengingatkannya secara pribadi bahwa itu mengganggu kinerja dan keamanan jaringan", 5],
            ["Menegurnya empat mata", 4],
            ["Menyindirnya di depan rekan lain", 2],
            ["Melaporkannya kepada atasan agar ada teguran resmi dan aturan penggunaan komputer kantor", 3],
            ["Ikut bermain saat pekerjaan sedang longgar", 1],
          ],
          "Mengingatkan secara pribadi dengan alasan yang jelas menjaga disiplin dan hubungan."
        ),
        tkp(
          "Kantor Anda akan memindahkan arsip kertas ke arsip digital, tetapi beberapa pegawai khawatir pekerjaannya hilang. Anda …",
          [
            ["Mengusulkan agar mereka dilatih menjadi pengelola arsip digital", 5],
            ["Menjelaskan kepada mereka manfaat arsip digital", 4],
            ["Menenangkan mereka bahwa keputusan itu dari pimpinan dan pasti sudah dipertimbangkan", 3],
            ["Menyarankan agar digitalisasi ditunda", 2],
            ["Mengatakan bahwa pekerjaan mereka memang tidak dibutuhkan lagi setelah digitalisasi", 1],
          ],
          "Perubahan teknologi berjalan baik bila orang-orangnya ikut disiapkan."
        ),
        tkp(
          "Anda melihat sebuah akun palsu memakai logo instansi Anda untuk menawarkan lowongan CPNS berbayar. Anda …",
          [
            ["Melaporkan akun itu ke platform dan humas kantor, lalu membantu menyebarkan peringatan resmi bahwa seleksi CPNS tidak dipungut biaya", 5],
            ["Melaporkan akun itu kepada humas kantor", 4],
            ["Melaporkan akun itu ke platform media sosial", 3],
            ["Memperingatkan keluarga saya saja", 2],
            ["Mengabaikannya karena warga seharusnya tahu itu palsu", 1],
          ],
          "Penipuan atas nama instansi merugikan warga. Respons terbaik menghentikan akunnya dan memperluas informasi resmi."
        ),
        tkp(
          "Rapat daring kantor Anda diganggu orang tak dikenal yang masuk dan menampilkan konten tidak pantas. Anda, sebagai penyelenggara, …",
          [
            ["Mengeluarkannya, mengunci rapat, dan memakai ruang tunggu di rapat berikutnya", 5],
            ["Mengeluarkannya dan melanjutkan rapat", 4],
            ["Mengakhiri rapat dan menjadwalkannya ulang dengan tautan baru yang hanya dibagikan ke peserta", 3],
            ["Meminta peserta mengabaikannya", 2],
            ["Membiarkannya sampai ia keluar sendiri", 1],
          ],
          "Respons terbaik mengatasi gangguan saat itu juga dan mencegahnya terulang."
        ),
        tkp(
          "Seorang warga dari daerah terpencil mengirim aduan berbahasa daerah ke kanal pengaduan daring kantor Anda. Anda …",
          [
            ["Meminta bantuan rekan yang memahami bahasa itu, menjawab aduannya, dan mencatat kebutuhannya", 5],
            ["Meminta bantuan rekan yang memahami bahasa itu untuk menerjemahkan lalu menjawab aduan warga tersebut", 4],
            ["Membalas dengan meminta ia menulis ulang dalam bahasa Indonesia agar aduannya bisa segera diproses", 3],
            ["Meneruskan aduan itu ke kantor di daerahnya", 2],
            ["Mengabaikan aduan itu karena tidak dapat dipahami", 1],
          ],
          "Layanan digital yang baik menjangkau keberagaman bahasa warga."
        ),
      ]),
    },
    ...BAB11_PAKET,
  ],
};
