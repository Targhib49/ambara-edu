/**
 * CPNS course, Bab 4 (TWK): Nasionalisme, Integritas, Bela Negara & Bahasa
 * Negara. The national movement and the meaning of nationalism, integrity
 * (ASN core values, anti-corruption, gratification), bela negara (UU 3/2002,
 * UU 23/2019), and bahasa negara (UU 24/2009, standard forms, effective
 * sentences). Facts follow the laws and settled history; every question is
 * our own.
 */
import { mc, tag, type CpnsBab } from "./cpns-types";
import { BAB4_PAKET } from "./cpns-paket-bab4";

const nasionalisme = [
  `## Mengapa materi ini diujikan

Soal nasionalisme di TWK ada dua jenis: **fakta sejarah** (organisasi, tokoh, tanggal) dan **kasus sikap** (apa wujud nasionalisme yang tepat hari ini). Kasus sikap kini lebih banyak, tetapi fakta sejarah tetap muncul dan cepat dijawab jika sudah hafal.`,

  `## Arti nasionalisme

Nasionalisme adalah paham yang menempatkan **kesetiaan tertinggi** individu pada negara dan bangsanya. Nasionalisme Indonesia adalah **nasionalisme Pancasila**: cinta tanah air yang tetap menghormati bangsa lain.

| Sikap | Arti | Diharapkan? |
|---|---|---|
| **Patriotisme** | Rela berkorban untuk bangsa dan negara | Ya |
| **Chauvinisme** | Mengagungkan bangsa sendiri dan merendahkan bangsa lain | Tidak |
| **Primordialisme** | Terikat berlebihan pada suku, agama, atau daerah asal | Tidak |
| **Etnosentrisme** | Menilai budaya lain dengan ukuran budaya sendiri | Tidak |
| **Kosmopolitanisme** | Merasa sebagai warga dunia, mengabaikan identitas bangsa | Tidak, jika menghapus jati diri |

Wujud nasionalisme masa kini: berprestasi, memakai dan mempromosikan produk dalam negeri, menjaga persatuan di media sosial, taat hukum, dan bekerja jujur.`,

  `## Pergerakan nasional

| Tahun | Peristiwa | Tokoh dan catatan |
|---|---|---|
| **20 Mei 1908** | **Budi Utomo** | Didirikan dr. Soetomo dan pelajar STOVIA, terinspirasi dr. Wahidin Sudirohusodo → Hari Kebangkitan Nasional |
| 1911–1912 | Sarekat Dagang Islam → **Sarekat Islam** | H. Samanhudi; lalu H.O.S. Tjokroaminoto |
| 1912 | **Muhammadiyah** (18 November) | K.H. Ahmad Dahlan, Yogyakarta |
| **25 Desember 1912** | **Indische Partij** | **Tiga Serangkai**: E.F.E. Douwes Dekker, Tjipto Mangoenkoesoemo, Suwardi Suryaningrat (Ki Hajar Dewantara); partai politik pertama yang terang-terangan menuntut kemerdekaan |
| 1922 | **Taman Siswa** (3 Juli) | Ki Hajar Dewantara; semboyan *Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani* |
| 1925 | **Perhimpunan Indonesia** | Organisasi pelajar di Belanda (semula Indische Vereeniging, 1908); Mohammad Hatta |
| 1926 | **Nahdlatul Ulama** (31 Januari) | K.H. Hasyim Asy'ari |
| 1927 | **PNI** (4 Juli) | Ir. Soekarno |
| **28 Oktober 1928** | **Sumpah Pemuda** | Kongres Pemuda II; lagu Indonesia Raya pertama kali diperdengarkan |`,

  `## Dari proklamasi ke pengakuan kedaulatan

- **16 Agustus 1945**: peristiwa **Rengasdengklok**; Soekarno-Hatta dibawa golongan muda ke rumah Djiauw Kie Siong.
- Malam 16–17 Agustus: teks proklamasi dirumuskan di rumah **Laksamana Maeda**, diketik **Sayuti Melik**.
- **17 Agustus 1945**: proklamasi dibacakan di **Jalan Pegangsaan Timur 56**; bendera Merah Putih dijahit **Fatmawati**.
- **10 November 1945**: pertempuran Surabaya → **Hari Pahlawan**.
- **19 Desember 1948**: Agresi Militer Belanda II; dibentuk **PDRI** di Sumatra Barat dipimpin **Sjafruddin Prawiranegara** → **Hari Bela Negara** (Keppres 28/2006).
- **23 Agustus – 2 November 1949**: **Konferensi Meja Bundar**; Belanda mengakui kedaulatan pada **27 Desember 1949**.`,

  `## Ringkasan

- Nasionalisme Pancasila = cinta tanah air tanpa merendahkan bangsa lain. Chauvinisme, primordialisme, dan etnosentrisme tidak diharapkan.
- Budi Utomo 1908 (Hari Kebangkitan Nasional); Indische Partij 1912 (partai politik pertama, Tiga Serangkai); Sumpah Pemuda 1928.
- Hari Pahlawan 10 November; Hari Bela Negara 19 Desember (PDRI); pengakuan kedaulatan 27 Desember 1949.`,
];

const integritas = [
  `## Integritas: kata dan perbuatan sejalan

Integritas berarti **konsisten bertindak jujur dan sesuai aturan**, juga ketika tidak diawasi. Di TWK, integritas diuji lewat kasus: diminta memalsukan laporan, ditawari hadiah, melihat rekan curang, atau berada dalam benturan kepentingan.

**Nilai dasar ASN (UU No. 20 Tahun 2023 tentang ASN), disingkat BerAKHLAK:** **Ber**orientasi pelayanan, **A**kuntabel, **K**ompeten, **H**armonis, **L**oyal, **A**daptif, **K**olaboratif.

**Sembilan nilai antikorupsi** yang dipopulerkan KPK: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, dan adil.`,

  `## Korupsi dan gratifikasi

Dasar hukumnya **UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001** tentang Pemberantasan Tindak Pidana Korupsi.

- **Gratifikasi** adalah pemberian dalam arti luas: uang, barang, diskon, komisi, tiket perjalanan, fasilitas penginapan, dan lain-lain.
- Gratifikasi kepada pegawai negeri yang **berhubungan dengan jabatan** dan berlawanan dengan tugasnya dianggap **suap**, kecuali **dilaporkan kepada KPK paling lambat 30 hari kerja** sejak diterima.
- **Benturan kepentingan**: keadaan ketika kepentingan pribadi (keluarga, kerabat, bisnis) dapat memengaruhi keputusan jabatan. Sikap yang benar: **menyatakannya** kepada atasan dan **tidak ikut** mengambil keputusan.
- **Whistleblowing**: melaporkan pelanggaran lewat saluran resmi, bukan menyebarkannya di media sosial.

**Pola jawaban kasus integritas:** tolak yang melanggar aturan → kerjakan sesuai prosedur → laporkan lewat jalur resmi jika perlu. Jawaban "diam saja", "menerima karena perintah atasan", atau "membagi hasilnya" selalu salah.`,

  `## Bela negara

**Dasar konstitusional:** Pasal 27 ayat (3) (hak dan wajib ikut serta dalam upaya pembelaan negara) dan Pasal 30 ayat (1)–(2) (hak dan wajib ikut serta dalam usaha pertahanan dan keamanan; dilaksanakan melalui **sistem pertahanan dan keamanan rakyat semesta**, dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung).

**Nilai dasar bela negara (UU No. 23 Tahun 2019, Pasal 7):**

1. cinta tanah air;
2. sadar berbangsa dan bernegara;
3. setia pada Pancasila sebagai ideologi negara;
4. rela berkorban untuk bangsa dan negara;
5. kemampuan awal bela negara.

**Keikutsertaan warga dalam bela negara (UU No. 3 Tahun 2002, Pasal 9):** pendidikan kewarganegaraan; pelatihan dasar kemiliteran secara wajib; pengabdian sebagai prajurit TNI secara sukarela atau wajib; dan **pengabdian sesuai dengan profesi**.

**Komponen pertahanan (UU 23/2019):** komponen utama (TNI), **komponen cadangan** (warga yang dilatih dan siap dikerahkan untuk memperbesar komponen utama), dan **komponen pendukung**.

Bela negara **tidak selalu fisik**. Bagi ASN, bela negara yang paling nyata adalah melayani dengan baik, menolak korupsi, dan menjaga persatuan.`,

  `## Ringkasan

- BerAKHLAK: berorientasi pelayanan, akuntabel, kompeten, harmonis, loyal, adaptif, kolaboratif.
- Gratifikasi terkait jabatan → tolak, atau laporkan ke KPK paling lambat 30 hari kerja.
- Benturan kepentingan → nyatakan dan mundur dari pengambilan keputusan.
- Lima nilai dasar bela negara (UU 23/2019); empat bentuk keikutsertaan (UU 3/2002), termasuk pengabdian sesuai profesi.`,
];

const bahasa = [
  `## Bahasa Indonesia sebagai bahasa negara

- **28 Oktober 1928**: diikrarkan sebagai **bahasa persatuan** dalam Sumpah Pemuda.
- **18 Agustus 1945**: ditetapkan sebagai **bahasa negara** (Pasal 36 UUD 1945).
- **UU No. 24 Tahun 2009** mengatur bendera, bahasa, lambang negara, dan lagu kebangsaan.

**Bahasa Indonesia wajib digunakan** (UU 24/2009) antara lain dalam: peraturan perundang-undangan; dokumen resmi negara; pidato resmi Presiden, Wakil Presiden, dan pejabat negara (juga di luar negeri); bahasa pengantar pendidikan nasional; pelayanan administrasi publik; nota kesepahaman atau perjanjian yang melibatkan lembaga atau warga Indonesia; forum resmi di Indonesia; komunikasi resmi di lingkungan kerja **pemerintah dan swasta**; laporan lembaga; karya ilmiah; nama geografi, **nama bangunan, jalan, permukiman, perkantoran**, dan lembaga usaha milik warga atau badan hukum Indonesia; informasi produk; serta rambu dan fasilitas umum.

**Perkembangan ejaan:** Van Ophuijsen (1901) → Republik/Soewandi (1947) → EYD (1972) → EBI (2015) → **EYD Edisi V (2022)**.`,

  `## Kata baku yang sering keluar

| Baku | Tidak baku |
|---|---|
| analisis | analisa |
| sistem | sistim |
| kualitas | kwalitas |
| kuitansi | kwitansi |
| nasihat | nasehat |
| objek | obyek |
| sekadar | sekedar |
| teknik | tehnik |
| **mengubah** | merubah |
| jadwal | jadual |
| kreativitas | kreatifitas |
| efektif | efektip |
| hakikat | hakekat |
| ijazah | ijasah |
| karier | karir |
| zaman | jaman |
| saksama | seksama |
| Jumat | Jum'at |
| cendekiawan | cendikiawan |
| standardisasi | standarisasi |

**Trik:** "mengubah" berasal dari kata dasar **ubah**, jadi tidak ada bentuk "merubah". Kata serapan berakhiran *-ive* menjadi **-if** (aktif, efektif), dan *-ivity* menjadi **-ivitas** (aktivitas, kreativitas).`,

  `## Kalimat efektif

Kalimat efektif menyampaikan gagasan dengan **tepat, hemat, dan logis**.

| Ciri | Contoh tidak efektif | Perbaikan |
|---|---|---|
| **Kehematan** (tidak mubazir) | Para peserta-peserta diharap hadir. | Para peserta diharap hadir. |
| **Kehematan** | Ia naik ke atas panggung. | Ia naik panggung. |
| **Kelogisan** | Waktu dan tempat kami persilakan. | Bapak Kepala Dinas kami persilakan. |
| **Kepaduan** (subjek jelas) | Dalam rapat itu membahas anggaran. | Rapat itu membahas anggaran. |
| **Kesejajaran** | Kegiatan itu meliputi pendataan, menganalisis, dan pelaporan. | … pendataan, analisis, dan pelaporan. |

Kata depan **di** dan **ke** ditulis **terpisah** dari kata yang mengikutinya jika menunjukkan tempat (di kantor, ke Jakarta), tetapi **di-** sebagai awalan ditulis **serangkai** (ditulis, dikirim).`,

  `## Ringkasan

- Sumpah Pemuda: bahasa persatuan; Pasal 36 UUD 1945: bahasa negara; UU 24/2009: kewajiban penggunaannya.
- Ejaan terbaru: EYD Edisi V (2022).
- Hafalkan pasangan baku/tidak baku; "mengubah", bukan "merubah".
- Kalimat efektif: hemat, logis, padu, sejajar. Di/ke tempat dipisah; di- awalan dirangkai.`,
];

export const CPNS_BAB4: CpnsBab = {
  title: "Bab 4: Nasionalisme, Integritas, Bela Negara & Bahasa Negara",
  section: "TWK",
  lessons: [
    {
      title: "4.1 Nasionalisme dan Pergerakan Nasional",
      blocks: nasionalisme,
      warmup: [
        mc(
          "Organisasi yang dianggap sebagai partai politik pertama di Indonesia dan terang-terangan menuntut kemerdekaan adalah …",
          "Indische Partij",
          ["Budi Utomo", "Sarekat Islam", "Muhammadiyah", "Perhimpunan Indonesia"],
          "Indische Partij (1912), didirikan Tiga Serangkai, adalah partai politik pertama yang bertujuan Hindia lepas dari Belanda. Budi Utomo bergerak di bidang sosial budaya dan pendidikan.",
          ["Organisasi ini didirikan Tiga Serangkai.", "Salah satu pendirinya kemudian dikenal sebagai Ki Hajar Dewantara."]
        ),
        mc(
          "Sikap mengagungkan bangsa sendiri secara berlebihan dan merendahkan bangsa lain disebut …",
          "chauvinisme",
          ["patriotisme", "kosmopolitanisme", "liberalisme", "pluralisme"],
          "Chauvinisme adalah nasionalisme sempit dan berlebihan. Patriotisme adalah rela berkorban untuk bangsa tanpa merendahkan bangsa lain.",
          ["Sikap ini adalah bentuk nasionalisme yang ekstrem.", "Istilahnya berasal dari nama seorang prajurit Prancis yang fanatik."]
        ),
        mc(
          "Lagu Indonesia Raya pertama kali diperdengarkan pada …",
          "Kongres Pemuda II tahun 1928",
          ["sidang BPUPKI tahun 1945", "pembacaan proklamasi tahun 1945", "Kongres Pemuda I tahun 1926", "pendirian Budi Utomo tahun 1908"],
          "W.R. Supratman memperdengarkan Indonesia Raya dengan biola pada Kongres Pemuda II, 28 Oktober 1928, sebelum ikrar Sumpah Pemuda dibacakan.",
          ["Peristiwanya sama dengan lahirnya Sumpah Pemuda.", "Tahunnya 1928."]
        ),
        mc(
          "Tanggal 19 Desember diperingati sebagai Hari Bela Negara untuk mengenang …",
          "dibentuknya Pemerintahan Darurat Republik Indonesia saat Agresi Militer Belanda II",
          ["pertempuran Surabaya", "Deklarasi Djuanda", "pengakuan kedaulatan oleh Belanda", "Serangan Umum 1 Maret"],
          "Saat Belanda menduduki Yogyakarta pada 19 Desember 1948, Sjafruddin Prawiranegara membentuk PDRI di Sumatra Barat sehingga pemerintahan RI tetap ada.",
          ["Peristiwanya terjadi pada 1948.", "Pemerintahan RI tetap berjalan dari Sumatra Barat."]
        ),
        mc(
          "Tokoh yang mengetik naskah proklamasi kemerdekaan adalah …",
          "Sayuti Melik",
          ["Achmad Soebardjo", "Sukarni", "B.M. Diah", "Latief Hendraningrat"],
          "Naskah tulisan tangan Soekarno diketik Sayuti Melik dengan beberapa perubahan kata, lalu ditandatangani Soekarno-Hatta.",
          ["Ia termasuk golongan muda.", "Namanya diawali huruf S dan ia juga seorang wartawan."]
        ),
        mc(
          "Wujud nasionalisme yang tepat bagi seorang pegawai di era digital adalah …",
          "menyebarkan informasi yang benar dan menahan diri dari menyebar hoaks yang memecah belah",
          [
            "membalas setiap kritik terhadap pemerintah dengan hinaan",
            "hanya memakai produk impor agar terlihat modern",
            "menolak semua aplikasi buatan luar negeri",
            "membatasi pertemanan hanya dengan orang sedaerah",
          ],
          "Nasionalisme masa kini antara lain menjaga persatuan di ruang digital. Menolak semua yang asing termasuk sikap sempit.",
          ["Nasionalisme hari ini tidak berarti anti-asing.", "Ancaman persatuan di era digital banyak datang dari hoaks."]
        ),
      ],
      check: [
        mc(
          "Budi Utomo didirikan oleh dr. Soetomo bersama pelajar …",
          "STOVIA",
          ["Taman Siswa", "OSVIA", "Technische Hoogeschool Bandung", "Rechtshoogeschool"],
          "Budi Utomo didirikan 20 Mei 1908 oleh pelajar STOVIA (sekolah dokter Jawa), terinspirasi dr. Wahidin Sudirohusodo."
        ),
        mc(
          "Tokoh yang menjadi inspirator berdirinya Budi Utomo adalah …",
          "dr. Wahidin Sudirohusodo",
          ["dr. Tjipto Mangoenkoesoemo", "H. Samanhudi", "Douwes Dekker", "R.A. Kartini"],
          "Wahidin Sudirohusodo berkeliling menggalang dana pendidikan, menginspirasi Soetomo dan kawan-kawan."
        ),
        mc(
          "Berikut ini termasuk anggota Tiga Serangkai pendiri Indische Partij, kecuali …",
          "H.O.S. Tjokroaminoto",
          ["E.F.E. Douwes Dekker", "dr. Tjipto Mangoenkoesoemo", "Suwardi Suryaningrat", "Ki Hajar Dewantara"],
          "Tiga Serangkai adalah Douwes Dekker, Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat (yang kemudian bernama Ki Hajar Dewantara). Tjokroaminoto adalah tokoh Sarekat Islam."
        ),
        mc(
          "Semboyan tut wuri handayani berasal dari ajaran …",
          "Ki Hajar Dewantara",
          ["K.H. Ahmad Dahlan", "Mohammad Hatta", "dr. Soetomo", "W.R. Supratman"],
          "Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani adalah ajaran Ki Hajar Dewantara, pendiri Taman Siswa."
        ),
        mc(
          "Organisasi pergerakan yang didirikan oleh K.H. Hasyim Asy'ari pada 1926 adalah …",
          "Nahdlatul Ulama",
          ["Muhammadiyah", "Sarekat Islam", "Persatuan Islam", "Masyumi"],
          "NU didirikan 31 Januari 1926 di Surabaya. Muhammadiyah didirikan K.H. Ahmad Dahlan pada 1912."
        ),
        mc(
          "Organisasi pelajar Indonesia di negeri Belanda yang berganti nama menjadi Perhimpunan Indonesia pada 1925 semula bernama …",
          "Indische Vereeniging",
          ["Indische Partij", "Jong Java", "Tri Koro Dharmo", "Indonesische Studieclub"],
          "Indische Vereeniging (1908) berganti nama menjadi Indonesische Vereeniging lalu Perhimpunan Indonesia, dengan tokoh antara lain Mohammad Hatta."
        ),
        mc(
          "Partai Nasional Indonesia (PNI) didirikan pada 4 Juli 1927 oleh …",
          "Ir. Soekarno",
          ["Mohammad Hatta", "Sutan Sjahrir", "Tan Malaka", "Mr. Sartono"],
          "PNI didirikan Soekarno di Bandung dengan asas nonkooperasi terhadap pemerintah kolonial."
        ),
        mc(
          "Peristiwa Rengasdengklok terjadi karena …",
          "golongan muda ingin proklamasi segera dilakukan tanpa campur tangan Jepang",
          [
            "Jepang menangkap Soekarno dan Hatta",
            "Belanda kembali menduduki Jakarta",
            "golongan tua menolak kemerdekaan Indonesia",
            "PPKI dibubarkan oleh Jepang",
          ],
          "Golongan muda membawa Soekarno-Hatta ke Rengasdengklok pada 16 Agustus 1945 agar proklamasi tidak dipengaruhi Jepang."
        ),
        mc(
          "Proklamasi kemerdekaan dibacakan di …",
          "Jalan Pegangsaan Timur 56, Jakarta",
          ["rumah Laksamana Maeda", "Lapangan Ikada", "rumah Djiauw Kie Siong di Rengasdengklok", "Gedung Kesenian Jakarta"],
          "Proklamasi dibacakan di kediaman Soekarno, Jalan Pegangsaan Timur 56. Rapat Raksasa di Lapangan Ikada terjadi 19 September 1945."
        ),
        mc(
          "Hari Pahlawan diperingati setiap 10 November untuk mengenang …",
          "pertempuran Surabaya tahun 1945",
          ["Bandung Lautan Api", "Palagan Ambarawa", "Serangan Umum 1 Maret 1949", "Agresi Militer Belanda I"],
          "Pertempuran besar di Surabaya pada 10 November 1945 melawan pasukan Sekutu kemudian ditetapkan sebagai Hari Pahlawan."
        ),
        mc(
          "Belanda mengakui kedaulatan Indonesia sebagai hasil Konferensi Meja Bundar pada …",
          "27 Desember 1949",
          ["17 Agustus 1945", "19 Desember 1948", "17 Agustus 1950", "2 November 1949"],
          "KMB berlangsung 23 Agustus – 2 November 1949 dan pengakuan kedaulatan dilaksanakan 27 Desember 1949."
        ),
        mc(
          "Sikap seseorang yang terlalu terikat pada suku, agama, atau daerah asalnya sehingga mengabaikan kepentingan bangsa disebut …",
          "primordialisme",
          ["patriotisme", "nasionalisme", "pluralisme", "humanisme"],
          "Primordialisme yang berlebihan dapat mengancam persatuan karena mendahulukan ikatan asal."
        ),
        mc(
          "Seorang atlet yang memilih bertanding membela Indonesia walaupun ditawari bayaran lebih besar oleh negara lain menunjukkan sikap …",
          "patriotisme",
          ["chauvinisme", "etnosentrisme", "materialisme", "kosmopolitanisme"],
          "Patriotisme adalah semangat rela berkorban demi bangsa dan negara."
        ),
        mc(
          "Contoh perilaku nasionalisme dalam bidang ekonomi adalah …",
          "mengutamakan produk dalam negeri yang berkualitas",
          ["menyimpan uang di luar negeri agar aman", "membeli barang impor ilegal karena murah", "menolak segala bentuk perdagangan internasional", "menimbun bahan pokok saat harga naik"],
          "Mengutamakan produk dalam negeri mendukung ekonomi bangsa tanpa menolak perdagangan internasional."
        ),
        mc(
          "Pemimpin Pemerintahan Darurat Republik Indonesia (PDRI) adalah …",
          "Sjafruddin Prawiranegara",
          ["Sutan Sjahrir", "Mohammad Natsir", "Amir Sjarifuddin", "Jenderal Soedirman"],
          "Sjafruddin Prawiranegara memimpin PDRI di Sumatra Barat setelah Soekarno-Hatta ditawan Belanda pada Agresi Militer II."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "4.2 Integritas, Antikorupsi, dan Bela Negara",
      blocks: integritas,
      warmup: [
        mc(
          "Huruf A pertama pada akronim nilai dasar ASN BerAKHLAK adalah …",
          "Akuntabel",
          ["Adaptif", "Amanah", "Aktif", "Andal"],
          "BerAKHLAK: Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif. Adaptif adalah huruf A yang kedua.",
          ["Urutannya: Ber-A-K-H-L-A-K.", "Nilai ini tentang mempertanggungjawabkan tugas dan anggaran."]
        ),
        mc(
          "Pegawai negeri yang menerima gratifikasi terkait jabatannya wajib melaporkannya kepada KPK paling lambat …",
          "30 hari kerja sejak gratifikasi diterima",
          ["7 hari kerja sejak diterima", "14 hari kalender sejak diterima", "60 hari kerja sejak diterima", "1 tahun sejak diterima"],
          "UU Tipikor Pasal 12C: gratifikasi tidak dianggap suap jika dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima.",
          ["Batasnya dihitung dalam hari kerja.", "Angkanya sama dengan jumlah hari dalam sebulan."]
        ),
        mc(
          "Nilai dasar bela negara yang terakhir dalam UU No. 23 Tahun 2019 adalah …",
          "kemampuan awal bela negara",
          ["disiplin dan taat hukum", "menjaga kerukunan umat beragama", "mencintai produk dalam negeri", "menguasai teknologi pertahanan"],
          "Lima nilai: cinta tanah air; sadar berbangsa dan bernegara; setia pada Pancasila sebagai ideologi negara; rela berkorban; kemampuan awal bela negara.",
          ["Ada lima nilai dasar.", "Nilai terakhir berkaitan dengan kesiapan fisik dan psikis warga."]
        ),
        mc(
          "Seorang pegawai menjadi anggota panitia seleksi yang salah satu pelamarnya adalah adiknya sendiri. Sikap yang tepat adalah …",
          "menyampaikan hubungan itu kepada atasan dan tidak ikut menilai adiknya",
          [
            "tetap menilai karena yakin bisa objektif",
            "memberi nilai lebih rendah agar terlihat adil",
            "membocorkan soal kepada adiknya",
            "meminta adiknya mundur dari seleksi",
          ],
          "Ini benturan kepentingan. Cara yang benar adalah mengungkapkannya dan mundur dari keputusan yang menyangkut adiknya.",
          ["Ini contoh benturan kepentingan.", "Yang dijaga adalah keadilan proses, bukan hanya niat baik."]
        ),
        mc(
          "Sistem pertahanan dan keamanan negara menurut Pasal 30 ayat (2) UUD 1945 adalah …",
          "sistem pertahanan dan keamanan rakyat semesta",
          ["sistem wajib militer bagi seluruh warga", "sistem pertahanan berbasis aliansi militer", "sistem pertahanan yang hanya dijalankan TNI", "sistem keamanan swasta"],
          "Usaha pertahanan dan keamanan dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta, dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung.",
          ["Sistem ini melibatkan seluruh rakyat.", "Singkatannya sering ditulis sishankamrata."]
        ),
        mc(
          "Bentuk bela negara yang paling sesuai bagi seorang ASN dalam tugas sehari-hari adalah …",
          "memberikan pelayanan publik yang jujur, cepat, dan adil",
          ["mengikuti latihan menembak setiap minggu", "menjaga perbatasan negara secara bergiliran", "membentuk pasukan keamanan di kantor", "hanya mengikuti upacara bendera"],
          "Bela negara dapat diwujudkan melalui pengabdian sesuai profesi; bagi ASN, wujudnya adalah pelayanan dan integritas.",
          ["Bela negara tidak selalu berarti kegiatan militer.", "UU 3/2002 menyebut pengabdian sesuai profesi."]
        ),
      ],
      check: [
        mc(
          "Nilai dasar ASN \"Harmonis\" dalam BerAKHLAK bermakna …",
          "saling peduli dan menghargai perbedaan",
          ["terus berinovasi menghadapi perubahan", "bertanggung jawab atas kepercayaan yang diberikan", "terus belajar dan mengembangkan kapabilitas", "membangun kerja sama yang sinergis"],
          "Harmonis: saling peduli dan menghargai perbedaan. Berinovasi adalah adaptif; bertanggung jawab adalah akuntabel; terus belajar adalah kompeten; sinergis adalah kolaboratif."
        ),
        mc(
          "Berikut ini termasuk sembilan nilai antikorupsi yang dipopulerkan KPK, kecuali …",
          "loyal",
          ["jujur", "sederhana", "berani", "adil"],
          "Sembilan nilai antikorupsi: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, dan adil. Loyal adalah bagian nilai dasar ASN."
        ),
        mc(
          "Undang-undang yang menjadi dasar pemberantasan tindak pidana korupsi adalah …",
          "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001",
          ["UU No. 24 Tahun 2009", "UU No. 23 Tahun 2019", "UU No. 25 Tahun 2009", "UU No. 3 Tahun 2002"],
          "UU 31/1999 sebagaimana diubah UU 20/2001 mengatur tindak pidana korupsi, termasuk gratifikasi."
        ),
        mc(
          "Berikut ini yang termasuk gratifikasi menurut penjelasan UU Tipikor adalah …",
          "tiket perjalanan dan fasilitas penginapan dari rekanan",
          ["gaji bulanan dari negara", "tunjangan kinerja resmi", "honor resmi sebagai narasumber sesuai standar biaya", "hadiah lomba yang terbuka untuk umum"],
          "Gratifikasi meliputi uang, barang, rabat, komisi, pinjaman tanpa bunga, tiket perjalanan, fasilitas penginapan, perjalanan wisata, pengobatan cuma-cuma, dan fasilitas lainnya."
        ),
        mc(
          "Seorang pegawai menemukan bahwa rekan satu timnya memanipulasi data kehadiran untuk mendapat tunjangan. Sikap yang paling tepat adalah …",
          "mengingatkannya, dan melaporkan melalui saluran pengaduan resmi jika tidak berubah",
          [
            "mengunggah buktinya ke media sosial",
            "ikut memanipulasi data agar adil",
            "membiarkannya karena bukan urusannya",
            "meminta bagian dari tunjangannya",
          ],
          "Integritas dijaga dengan menegur dan menggunakan jalur pelaporan resmi (whistleblowing), bukan membiarkan atau menyebarkannya ke publik."
        ),
        mc(
          "Atasan meminta Anda mempercepat pencairan anggaran dengan dokumen yang belum lengkap. Sikap yang mencerminkan integritas adalah …",
          "menjelaskan bahwa pencairan harus menunggu dokumen lengkap dan membantu melengkapinya",
          [
            "mencairkan anggaran karena perintah atasan",
            "mencairkan anggaran lalu melengkapi dokumen dengan tanda tangan palsu",
            "menolak tanpa memberi penjelasan",
            "meminta imbalan sebelum mencairkan",
          ],
          "Integritas berarti tetap patuh prosedur, sambil berusaha membantu agar pekerjaan tetap selesai."
        ),
        mc(
          "Komponen pertahanan yang terdiri atas warga negara yang telah dilatih dan disiapkan untuk memperbesar komponen utama disebut …",
          "komponen cadangan",
          ["komponen pendukung", "komponen inti", "komponen sipil", "komponen relawan"],
          "UU 23/2019: komponen cadangan disiapkan untuk memperbesar dan memperkuat komponen utama (TNI)."
        ),
        mc(
          "Menurut UU No. 3 Tahun 2002, keikutsertaan warga negara dalam bela negara diselenggarakan melalui hal-hal berikut, kecuali …",
          "pembayaran pajak pertahanan",
          ["pendidikan kewarganegaraan", "pelatihan dasar kemiliteran secara wajib", "pengabdian sebagai prajurit TNI secara sukarela atau wajib", "pengabdian sesuai dengan profesi"],
          "Pasal 9 ayat (2) menyebut empat bentuk: pendidikan kewarganegaraan, pelatihan dasar kemiliteran secara wajib, pengabdian sebagai prajurit TNI, dan pengabdian sesuai profesi."
        ),
        mc(
          "Dalam sistem pertahanan dan keamanan rakyat semesta, kedudukan rakyat adalah sebagai …",
          "kekuatan pendukung",
          ["kekuatan utama", "kekuatan cadangan tunggal", "pelaksana operasi militer", "penentu kebijakan pertahanan"],
          "Pasal 30 ayat (2) UUD 1945: TNI dan Polri sebagai kekuatan utama, rakyat sebagai kekuatan pendukung."
        ),
        mc(
          "Contoh sikap \"sadar berbangsa dan bernegara\" adalah …",
          "menaati hukum dan ikut serta dalam pemilu",
          ["menolak membayar pajak", "membuat aturan sendiri di lingkungan kerja", "mengutamakan kepentingan golongan", "tidak peduli pada urusan negara"],
          "Sadar berbangsa dan bernegara ditunjukkan dengan berpartisipasi dan menaati aturan negara."
        ),
        mc(
          "Seorang pegawai pengadaan ditawari diskon besar untuk pembelian pribadi oleh penyedia barang yang sedang mengikuti tender di kantornya. Sikap yang tepat adalah …",
          "menolak tawaran itu karena berkaitan dengan jabatannya",
          [
            "menerimanya karena diskon bukan uang",
            "menerimanya asal tender tetap dinilai objektif",
            "menerimanya lalu memberi tahu rekan kerja",
            "meminta diskon yang lebih besar",
          ],
          "Diskon termasuk gratifikasi. Karena terkait tender yang ditanganinya, tawaran itu harus ditolak (atau dilaporkan bila terlanjur diterima)."
        ),
        mc(
          "Sikap yang mencerminkan nilai antikorupsi \"sederhana\" adalah …",
          "hidup sesuai kemampuan dan tidak bermewah-mewahan",
          ["selalu datang tepat waktu", "berani melaporkan kecurangan", "menyelesaikan tugas tanpa bergantung pada orang lain", "memperlakukan semua orang dengan sama"],
          "Sederhana berarti hidup tidak berlebihan. Tepat waktu adalah disiplin, berani melapor adalah berani, tidak bergantung adalah mandiri, memperlakukan sama adalah adil."
        ),
        mc(
          "Dasar konstitusional hak dan kewajiban warga negara dalam upaya pembelaan negara adalah UUD 1945 …",
          "Pasal 27 ayat (3)",
          ["Pasal 27 ayat (1)", "Pasal 28E ayat (3)", "Pasal 31 ayat (1)", "Pasal 33 ayat (1)"],
          "Pasal 27 ayat (3): setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."
        ),
        mc(
          "Seorang ASN menulis laporan kinerja dengan angka capaian yang lebih tinggi dari kenyataan agar mendapat penilaian baik. Perbuatan ini paling bertentangan dengan nilai …",
          "akuntabel",
          ["adaptif", "kolaboratif", "harmonis", "kompeten"],
          "Akuntabel berarti bertanggung jawab dan jujur atas kepercayaan yang diberikan; memalsukan capaian adalah pelanggaran akuntabilitas."
        ),
        mc(
          "Tujuan utama pembentukan komponen cadangan dalam UU No. 23 Tahun 2019 adalah …",
          "memperbesar dan memperkuat kekuatan komponen utama dalam menghadapi ancaman",
          ["menggantikan peran TNI sepenuhnya", "menjadi pasukan pengamanan pejabat", "menangani urusan keamanan dalam negeri", "melatih anak sekolah baris-berbaris"],
          "Komponen cadangan disiapkan untuk dikerahkan memperkuat komponen utama, yaitu TNI."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "4.3 Bahasa Negara",
      blocks: bahasa,
      warmup: [
        mc(
          "Bahasa Indonesia ditetapkan sebagai bahasa negara dalam …",
          "Pasal 36 UUD 1945",
          ["ikrar Sumpah Pemuda", "Kongres Bahasa Indonesia I", "Pasal 32 UUD 1945", "Dekrit Presiden 5 Juli 1959"],
          "Sumpah Pemuda menjadikannya bahasa persatuan; Pasal 36 UUD 1945 menetapkannya sebagai bahasa negara.",
          ["Bedakan bahasa persatuan dan bahasa negara.", "Bahasa negara ditetapkan dalam konstitusi."]
        ),
        mc(
          "Kata yang baku adalah …",
          "analisis",
          ["analisa", "analysa", "analisys", "annalisis"],
          "Bentuk baku menurut KBBI adalah analisis.",
          ["Kata serapan dari 'analysis'.", "Akhiran -sis dipertahankan."]
        ),
        mc(
          "Penulisan yang benar terdapat pada kalimat …",
          "Petugas mengubah jadwal pelayanan.",
          ["Petugas merubah jadwal pelayanan.", "Petugas mengubah jadual pelayanan.", "Petugas merubah jadual pelayanan.", "Petugas meng-ubah jadwal pelayanan."],
          "Kata dasarnya ubah, sehingga bentuknya mengubah. Bentuk baku jadual adalah jadwal.",
          ["Cari kata dasar dari 'merubah'.", "Kata dasar ubah mendapat awalan meng-."]
        ),
        mc(
          "Ejaan yang berlaku saat ini untuk bahasa Indonesia adalah …",
          "EYD Edisi V",
          ["Ejaan Van Ophuijsen", "Ejaan Republik", "EYD 1972", "Ejaan Bahasa Indonesia (EBI) 2015"],
          "Sejak 2022 berlaku Ejaan Bahasa Indonesia yang Disempurnakan Edisi V, menggantikan EBI 2015.",
          ["Ejaan terbaru ditetapkan tahun 2022.", "Namanya kembali memakai singkatan EYD."]
        ),
        mc(
          "Kalimat yang efektif adalah …",
          "Para peserta diharap mengisi daftar hadir.",
          ["Para peserta-peserta diharap mengisi daftar hadir.", "Para semua peserta diharap mengisi daftar hadir.", "Bagi para peserta diharap mengisi daftar hadir.", "Kepada para peserta-peserta diharap mengisi daftar hadir."],
          "Para sudah menunjukkan jamak, jadi kata ulang tidak perlu. Kata bagi atau kepada di awal membuat subjek kalimat hilang.",
          ["Kata 'para' sudah bermakna jamak.", "Perhatikan juga apakah kalimat masih punya subjek."]
        ),
        mc(
          "Menurut UU No. 24 Tahun 2009, bahasa Indonesia wajib digunakan dalam pidato resmi Presiden …",
          "baik di dalam maupun di luar negeri",
          ["hanya di dalam negeri", "hanya di hadapan DPR", "hanya pada hari kemerdekaan", "hanya jika tidak ada penerjemah"],
          "Pidato resmi Presiden, Wakil Presiden, dan pejabat negara yang disampaikan di dalam atau di luar negeri wajib menggunakan bahasa Indonesia.",
          ["Aturan ini juga berlaku saat Presiden berada di luar negeri.", "Bahasa negara mencerminkan jati diri bangsa di forum internasional."]
        ),
      ],
      check: [
        mc(
          "Kelompok kata berikut yang semuanya baku adalah …",
          "kualitas, kuitansi, objek, teknik",
          ["kwalitas, kuitansi, obyek, teknik", "kualitas, kwitansi, objek, tehnik", "kwalitas, kwitansi, obyek, tehnik", "kualitas, kuitansi, obyek, tekhnik"],
          "Bentuk baku: kualitas, kuitansi, objek, teknik."
        ),
        mc(
          "Kata yang tidak baku adalah …",
          "nasehat",
          ["sekadar", "hakikat", "ijazah", "saksama"],
          "Bentuk bakunya nasihat. Sekadar, hakikat, ijazah, dan saksama sudah baku."
        ),
        mc(
          "Kata serapan yang ditulis dengan benar adalah …",
          "kreativitas",
          ["kreatifitas", "kreatipitas", "kreativitet", "kreatifitet"],
          "Kata serapan dari creativity menjadi kreativitas (-ivity menjadi -ivitas)."
        ),
        mc(
          "Penulisan kata depan yang benar terdapat pada kalimat …",
          "Berkas itu dikirim ke kantor pusat di Jakarta.",
          ["Berkas itu di kirim kekantor pusat di Jakarta.", "Berkas itu dikirim kekantor pusat di Jakarta.", "Berkas itu di kirim ke kantor pusat di Jakarta.", "Berkas itu dikirim ke kantor pusat diJakarta."],
          "Di- sebagai awalan dirangkai (dikirim); di dan ke sebagai kata depan penunjuk tempat dipisah (ke kantor, di Jakarta)."
        ),
        mc(
          "Kalimat berikut yang tidak efektif adalah …",
          "Dalam rapat itu membahas rencana anggaran tahun depan.",
          [
            "Rapat itu membahas rencana anggaran tahun depan.",
            "Dalam rapat itu dibahas rencana anggaran tahun depan.",
            "Peserta rapat membahas rencana anggaran tahun depan.",
            "Rencana anggaran tahun depan dibahas dalam rapat itu.",
          ],
          "Kalimat 'Dalam rapat itu membahas …' tidak punya subjek, karena 'dalam rapat itu' adalah keterangan. Keempat kalimat lain memiliki subjek yang jelas."
        ),
        mc(
          "Kalimat yang tidak hemat (mengandung kata mubazir) adalah …",
          "Petugas naik ke atas menara untuk memeriksa antena.",
          [
            "Petugas naik menara untuk memeriksa antena.",
            "Petugas memanjat menara untuk memeriksa antena.",
            "Petugas memeriksa antena di puncak menara.",
            "Antena diperiksa petugas di atas menara.",
          ],
          "Naik sudah bermakna ke atas, sehingga 'naik ke atas' mubazir."
        ),
        mc(
          "Kalimat yang memiliki kesejajaran bentuk adalah …",
          "Tugas bagian ini meliputi pendataan, analisis, dan pelaporan.",
          [
            "Tugas bagian ini meliputi pendataan, menganalisis, dan pelaporan.",
            "Tugas bagian ini meliputi mendata, analisis, dan melaporkan.",
            "Tugas bagian ini meliputi pendataan, menganalisis, dan melaporkan.",
            "Tugas bagian ini meliputi mendata, menganalisis, dan pelaporan.",
          ],
          "Unsur yang dirinci harus sebentuk: semuanya kata benda (pendataan, analisis, pelaporan) atau semuanya kata kerja."
        ),
        mc(
          "Menurut UU No. 24 Tahun 2009, bahasa Indonesia wajib digunakan untuk nama …",
          "bangunan, jalan, permukiman, dan perkantoran yang dimiliki warga negara atau badan hukum Indonesia",
          [
            "merek dagang milik perusahaan asing di luar negeri",
            "akun media sosial pribadi",
            "karya sastra berbahasa daerah",
            "dokumen pribadi yang tidak dipublikasikan",
          ],
          "UU 24/2009 Pasal 36 ayat (3) mewajibkan bahasa Indonesia untuk nama bangunan, jalan, permukiman, perkantoran, kompleks perdagangan, dan lembaga usaha milik warga negara atau badan hukum Indonesia."
        ),
        mc(
          "Bahasa Indonesia wajib digunakan sebagai bahasa pengantar dalam pendidikan nasional. Ketentuan ini diatur dalam …",
          "UU No. 24 Tahun 2009",
          ["UU No. 12 Tahun 2011", "UU No. 23 Tahun 2019", "UU No. 17 Tahun 1985", "UU No. 20 Tahun 2023"],
          "UU 24/2009 Pasal 29 ayat (1) mengatur bahasa Indonesia sebagai bahasa pengantar pendidikan nasional."
        ),
        mc(
          "Fungsi bahasa Indonesia sebagai bahasa persatuan pertama kali diikrarkan pada …",
          "28 Oktober 1928",
          ["18 Agustus 1945", "20 Mei 1908", "17 Agustus 1945", "25 Juni 1938"],
          "Ikrar ketiga Sumpah Pemuda: menjunjung bahasa persatuan, bahasa Indonesia."
        ),
        mc(
          "Ejaan bahasa Indonesia yang pertama kali disusun dan berlaku sejak 1901 adalah ejaan …",
          "Van Ophuijsen",
          ["Soewandi", "EYD", "Republik", "Melindo"],
          "Ejaan Van Ophuijsen berlaku 1901, lalu Ejaan Republik atau Soewandi (1947), EYD (1972), EBI (2015), dan EYD Edisi V (2022)."
        ),
        mc(
          "Kata yang baku adalah …",
          "karier",
          ["karir", "kariir", "carrier", "karrier"],
          "Bentuk baku menurut KBBI adalah karier."
        ),
        mc(
          "Penulisan nama hari yang baku adalah …",
          "Jumat",
          ["Jum'at", "Jumaat", "Jum at", "Jum'ah"],
          "Bentuk baku nama hari adalah Jumat, tanpa tanda apostrof."
        ),
        mc(
          "Kalimat yang logis (bernalar) adalah …",
          "Bapak Kepala Dinas kami persilakan memberikan sambutan.",
          [
            "Waktu dan tempat kami persilakan kepada Bapak Kepala Dinas.",
            "Kepada Bapak Kepala Dinas waktu kami persilakan.",
            "Waktu kami persilakan untuk Bapak Kepala Dinas.",
            "Tempat dan waktu dipersilakan oleh Bapak Kepala Dinas.",
          ],
          "Yang dipersilakan adalah orang, bukan waktu dan tempat. Kalimat 'waktu dan tempat kami persilakan' tidak logis."
        ),
        mc(
          "Kata yang baku adalah …",
          "standardisasi",
          ["standarisasi", "standarnisasi", "standartisasi", "standardisasih"],
          "Bentuk baku adalah standardisasi, dari kata dasar standar dengan unsur serapan -isasi pada bentuk asal standard."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 4 — Nasionalisme, Integritas, Bela Negara & Bahasa",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TWK", [
        mc(
          "Hari Kebangkitan Nasional diperingati setiap tanggal …",
          "20 Mei",
          ["28 Oktober", "10 November", "1 Juni", "2 Mei"],
          "20 Mei memperingati berdirinya Budi Utomo pada 1908. Tanggal 2 Mei adalah Hari Pendidikan Nasional."
        ),
        mc(
          "Sarekat Islam berkembang pesat di bawah kepemimpinan …",
          "H.O.S. Tjokroaminoto",
          ["K.H. Ahmad Dahlan", "dr. Tjipto Mangoenkoesoemo", "Ki Hajar Dewantara", "dr. Soetomo"],
          "Sarekat Islam berasal dari Sarekat Dagang Islam yang dirintis H. Samanhudi dan berkembang pesat di bawah H.O.S. Tjokroaminoto."
        ),
        mc(
          "Taman Siswa yang didirikan Ki Hajar Dewantara pada 1922 bergerak di bidang …",
          "pendidikan",
          ["perdagangan", "politik kepartaian", "kemiliteran", "pers"],
          "Taman Siswa adalah perguruan yang memberi pendidikan berjiwa kebangsaan bagi rakyat pribumi."
        ),
        mc(
          "Naskah proklamasi kemerdekaan dirumuskan oleh …",
          "Soekarno, Mohammad Hatta, dan Achmad Soebardjo",
          ["Soekarno, Sukarni, dan Chaerul Saleh", "Hatta, Sayuti Melik, dan B.M. Diah", "Soekarno, Sutan Sjahrir, dan Wikana", "Hatta, Radjiman, dan Soepomo"],
          "Perumusan dilakukan Soekarno, Hatta, dan Achmad Soebardjo di rumah Laksamana Maeda, disaksikan antara lain Sukarni, Sayuti Melik, dan B.M. Diah."
        ),
        mc(
          "Bendera Merah Putih yang dikibarkan pada 17 Agustus 1945 dijahit oleh …",
          "Fatmawati",
          ["R.A. Kartini", "Cut Nyak Dhien", "Rasuna Said", "Dewi Sartika"],
          "Bendera pusaka dijahit Fatmawati, istri Soekarno."
        ),
        mc(
          "Sikap yang merupakan wujud nasionalisme sempit adalah …",
          "menganggap bangsa lain lebih rendah dan menolak bekerja sama dengannya",
          [
            "bangga menggunakan bahasa Indonesia di forum resmi",
            "mempelajari budaya bangsa lain untuk memperluas wawasan",
            "mempromosikan wisata daerah ke luar negeri",
            "bekerja sama dengan negara lain untuk kepentingan nasional",
          ],
          "Merendahkan bangsa lain adalah chauvinisme, bentuk nasionalisme sempit."
        ),
        mc(
          "Konferensi Meja Bundar berlangsung di …",
          "Den Haag, Belanda",
          ["Jakarta, Indonesia", "Linggarjati, Kuningan", "New York, Amerika Serikat", "Bangkok, Thailand"],
          "KMB diselenggarakan di Den Haag pada 23 Agustus – 2 November 1949."
        ),
        mc(
          "Nilai dasar ASN yang menuntut pegawai terus berinovasi dan antusias menghadapi perubahan adalah …",
          "adaptif",
          ["loyal", "harmonis", "akuntabel", "berorientasi pelayanan"],
          "Adaptif: terus berinovasi dan antusias dalam menggerakkan serta menghadapi perubahan."
        ),
        mc(
          "Gratifikasi yang diterima pegawai negeri dan berhubungan dengan jabatannya dianggap sebagai suap, kecuali …",
          "dilaporkan kepada KPK dalam batas waktu yang ditentukan",
          ["nilainya di bawah satu juta rupiah", "diberikan setelah jam kerja", "diterima oleh anggota keluarganya", "diberikan dalam bentuk barang"],
          "Gratifikasi tidak dianggap suap jika dilaporkan kepada KPK paling lambat 30 hari kerja. Bentuk, waktu, atau perantara pemberian tidak menghapus statusnya."
        ),
        mc(
          "Seorang pegawai dinas perizinan ditawari \"uang terima kasih\" oleh pemohon setelah izinnya terbit tepat waktu. Sikap yang tepat adalah …",
          "menolaknya dengan sopan karena pelayanan itu sudah menjadi tugasnya",
          [
            "menerimanya karena izinnya sudah selesai",
            "menerimanya dan membaginya dengan rekan kerja",
            "menerimanya untuk kas kantor",
            "menyarankan pemohon memberi barang saja",
          ],
          "Pemberian terkait pelayanan jabatan termasuk gratifikasi, walaupun diberikan setelah layanan selesai."
        ),
        mc(
          "Sikap seorang pejabat yang mengumumkan bahwa ia tidak akan ikut memutuskan kontrak dengan perusahaan milik kerabatnya menunjukkan …",
          "pengelolaan benturan kepentingan",
          ["sikap nepotisme", "penyalahgunaan wewenang", "sikap primordial", "pelanggaran kode etik"],
          "Mengungkapkan hubungan dan mundur dari keputusan adalah cara benar mengelola benturan kepentingan."
        ),
        mc(
          "Nilai antikorupsi yang ditunjukkan pegawai yang tetap menyelesaikan tugasnya walaupun tidak diawasi atasan adalah …",
          "disiplin dan tanggung jawab",
          ["sederhana dan adil", "berani dan peduli", "mandiri dan sederhana", "adil dan berani"],
          "Bekerja sesuai aturan tanpa harus diawasi mencerminkan disiplin dan tanggung jawab."
        ),
        mc(
          "Undang-undang yang mengatur nilai dasar bela negara dan komponen cadangan adalah …",
          "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara",
          ["UU No. 3 Tahun 2002 tentang Pertahanan Negara", "UU No. 34 Tahun 2004 tentang TNI", "UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara", "UU No. 20 Tahun 2023 tentang ASN"],
          "UU 23/2019 menyebut lima nilai dasar bela negara dan mengatur komponen cadangan serta komponen pendukung."
        ),
        mc(
          "Nilai bela negara \"setia pada Pancasila sebagai ideologi negara\" paling tercermin dalam sikap …",
          "menolak ajakan bergabung dengan kelompok yang ingin mengganti dasar negara",
          ["ikut lomba lari memperingati hari kemerdekaan", "membeli produk dalam negeri", "menjaga kebersihan lingkungan", "menghemat listrik di kantor"],
          "Kesetiaan pada Pancasila diuji ketika ada ajakan atau paham yang ingin mengganti dasar negara."
        ),
        mc(
          "Pengabdian sesuai profesi sebagai bentuk bela negara dicontohkan oleh …",
          "dokter yang tetap bertugas melayani pasien di daerah bencana",
          ["pelajar yang membolos untuk ikut demonstrasi", "pedagang yang menimbun barang saat krisis", "warga yang menyebarkan berita tentang bencana tanpa memeriksa kebenarannya", "pegawai yang meninggalkan tugas saat banjir"],
          "Mengabdi dengan keahlian profesi saat negara membutuhkan adalah bentuk bela negara non-militer."
        ),
        mc(
          "Dalam sistem pertahanan dan keamanan rakyat semesta, yang menjadi kekuatan utama adalah …",
          "TNI dan Polri",
          ["rakyat", "komponen cadangan", "pemerintah daerah", "organisasi masyarakat"],
          "Pasal 30 ayat (2) UUD 1945 menempatkan TNI dan Polri sebagai kekuatan utama."
        ),
        mc(
          "Ikrar Sumpah Pemuda menempatkan bahasa Indonesia sebagai …",
          "bahasa persatuan",
          ["bahasa negara", "bahasa resmi PBB", "bahasa ilmu pengetahuan", "bahasa ibu seluruh rakyat"],
          "Sumpah Pemuda: menjunjung bahasa persatuan, bahasa Indonesia. Kedudukan sebagai bahasa negara datang dari UUD 1945."
        ),
        mc(
          "Kelompok kata berikut yang semuanya baku adalah …",
          "sistem, sekadar, zaman, cendekiawan",
          ["sistim, sekedar, zaman, cendekiawan", "sistem, sekedar, jaman, cendikiawan", "sistem, sekadar, jaman, cendikiawan", "sistim, sekadar, zaman, cendikiawan"],
          "Bentuk baku: sistem, sekadar, zaman, cendekiawan."
        ),
        mc(
          "Kata yang tidak baku adalah …",
          "efektip",
          ["efektif", "hakikat", "jadwal", "kuitansi"],
          "Kata serapan dari effective menjadi efektif, bukan efektip."
        ),
        mc(
          "Kalimat yang efektif adalah …",
          "Pegawai baru wajib mengikuti pelatihan dasar.",
          [
            "Bagi pegawai baru diwajibkan mengikuti pelatihan dasar.",
            "Pegawai-pegawai baru semua wajib mengikuti pelatihan dasar.",
            "Pegawai baru wajib harus mengikuti pelatihan dasar.",
            "Kepada pegawai baru wajib mengikuti pelatihan dasar.",
          ],
          "Kata bagi atau kepada di awal menghilangkan subjek; wajib harus bermakna ganda (mubazir); pegawai-pegawai semua juga mubazir."
        ),
        mc(
          "Penulisan yang sesuai kaidah ejaan adalah …",
          "Dokumen itu disimpan di lemari arsip.",
          ["Dokumen itu di simpan dilemari arsip.", "Dokumen itu disimpan dilemari arsip.", "Dokumen itu di simpan di lemari arsip.", "Dokumen itu di-simpan di lemari arsip."],
          "Disimpan (awalan di-) dirangkai; di lemari (kata depan tempat) dipisah."
        ),
        mc(
          "Sebuah perusahaan milik warga negara Indonesia memberi nama gedung kantornya hanya dengan bahasa asing. Menurut UU No. 24 Tahun 2009, hal ini …",
          "tidak sesuai, karena nama bangunan milik warga atau badan hukum Indonesia wajib berbahasa Indonesia",
          [
            "sesuai, karena nama gedung termasuk merek pribadi",
            "sesuai, asalkan gedung berada di kota besar",
            "tidak sesuai, karena nama gedung harus berbahasa daerah",
            "sesuai, karena undang-undang hanya mengatur instansi pemerintah",
          ],
          "Pasal 36 ayat (3) UU 24/2009 mewajibkan bahasa Indonesia untuk nama bangunan milik warga negara atau badan hukum Indonesia. Bahasa daerah atau asing boleh dipakai sebagai tambahan untuk nilai sejarah, budaya, adat, atau keagamaan."
        ),
        mc(
          "Penulisan gabungan kata yang mendapat awalan dan akhiran sekaligus yang benar adalah …",
          "Setiap pejabat harus mempertanggungjawabkan penggunaan anggaran.",
          [
            "Setiap pejabat harus mempertanggung jawabkan penggunaan anggaran.",
            "Setiap pejabat harus mempertanggung-jawabkan penggunaan anggaran.",
            "Setiap pejabat harus memper tanggungjawabkan penggunaan anggaran.",
            "Setiap pejabat harus mempertanggungjawab kan penggunaan anggaran.",
          ],
          "Gabungan kata yang sekaligus mendapat awalan dan akhiran ditulis serangkai: tanggung jawab menjadi mempertanggungjawabkan."
        ),
        mc(
          "Penulisan yang semuanya baku terdapat pada …",
          "frekuensi, kualifikasi, kuantitas",
          ["frekwensi, kwalifikasi, kwantitas", "frekuensi, kwalifikasi, kuantitas", "frekwensi, kualifikasi, kwantitas", "frekuensi, kualifikasi, kwantitas"],
          "Gugus qu dan kw pada kata serapan menjadi ku: frekuensi, kualifikasi, kuantitas."
        ),
        mc(
          "Seorang pegawai negeri memilih menggunakan bahasa Indonesia yang baik dalam surat dinas walaupun penerimanya fasih berbahasa daerah yang sama. Sikap ini menunjukkan …",
          "ketaatan pada aturan bahasa negara dalam komunikasi resmi",
          ["sikap meremehkan bahasa daerah", "sikap kosmopolitan", "sikap primordial", "kurangnya rasa kekeluargaan"],
          "Komunikasi resmi di lingkungan kerja wajib menggunakan bahasa Indonesia; bahasa daerah tetap dihormati di luar situasi resmi."
        ),
      ]),
    },
    ...BAB4_PAKET,
  ],
};
