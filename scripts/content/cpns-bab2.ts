/**
 * CPNS course, Bab 2 (TWK): Pilar Negara I — Pancasila. History of how it
 * was formulated, the values of each sila applied to cases, and Pancasila as
 * dasar negara and ideology. Facts follow the official texts (Pembukaan UUD
 * 1945, UU 24/2009, UU 12/2011) and the settled history; every question is
 * our own.
 */
import { mc, tag, type CpnsBab } from "./cpns-types";
import { BAB2_PAKET } from "./cpns-paket-bab2";

const sejarah = [
  `## Mengapa materi ini diujikan

TWK menguji pemahaman tentang **pilar negara**: Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika. Sejarah perumusan Pancasila hampir selalu muncul, baik sebagai soal fakta (tanggal, tokoh, lembaga) maupun sebagai soal makna (mengapa sila pertama diubah).`,

  `## Dari janji kemerdekaan ke BPUPKI

Pada September 1944, Perdana Menteri Jepang **Koiso** menjanjikan kemerdekaan bagi Indonesia. Untuk menindaklanjutinya, Jepang membentuk **BPUPKI** (Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia, *Dokuritsu Junbi Cosakai*), diketuai **dr. K.R.T. Radjiman Wedyodiningrat**.

BPUPKI bersidang dua kali:

| Sidang | Waktu | Pokok bahasan |
|---|---|---|
| Pertama | 29 Mei – 1 Juni 1945 | **Dasar negara** |
| Kedua | 10 – 17 Juli 1945 | **Rancangan UUD** (bentuk negara, wilayah, kewarganegaraan) |`,

  `## Tiga pidato di sidang pertama

| Tanggal | Tokoh | Catatan |
|---|---|---|
| 29 Mei 1945 | Mr. Muhammad Yamin | Menyampaikan lima asas dasar negara |
| 31 Mei 1945 | Prof. Dr. Soepomo | Menekankan paham negara integralistik (persatuan) |
| **1 Juni 1945** | **Ir. Soekarno** | Mengusulkan lima dasar dan **memberi nama "Pancasila"** |

Usulan Soekarno: (1) Kebangsaan Indonesia, (2) Internasionalisme atau Perikemanusiaan, (3) Mufakat atau Demokrasi, (4) Kesejahteraan Sosial, (5) Ketuhanan yang berkebudayaan. Ia juga menawarkan perasannya menjadi **Trisila** (sosio-nasionalisme, sosio-demokrasi, ketuhanan) dan **Ekasila**, yaitu **gotong royong**.

Karena itu **1 Juni** diperingati sebagai **Hari Lahir Pancasila**, yang sejak Keputusan Presiden No. 24 Tahun 2016 menjadi hari libur nasional.`,

  `## Panitia Sembilan dan Piagam Jakarta

Setelah sidang pertama, dibentuk **Panitia Sembilan** yang diketuai **Soekarno**. Anggotanya: Mohammad Hatta, A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, H. Agus Salim, Achmad Soebardjo, K.H. Wahid Hasyim, dan Muhammad Yamin.

Pada **22 Juni 1945** panitia ini menyepakati rancangan pembukaan UUD yang disebut **Piagam Jakarta** (*Jakarta Charter*). Sila pertamanya berbunyi: *"Ketuhanan, dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya."*`,

  `## PPKI dan 18 Agustus 1945

BPUPKI dibubarkan dan diganti **PPKI** (Panitia Persiapan Kemerdekaan Indonesia, *Dokuritsu Junbi Inkai*), dibentuk **7 Agustus 1945**, diketuai **Soekarno** dengan wakil **Hatta**.

Sehari setelah proklamasi, pada **18 Agustus 1945**, PPKI:

1. mengesahkan **UUD 1945**, yang Pembukaannya memuat rumusan Pancasila (alinea keempat);
2. memilih **Soekarno** sebagai presiden dan **Hatta** sebagai wakil presiden;
3. menetapkan bahwa untuk sementara presiden dibantu sebuah **Komite Nasional**.

Sebelum pengesahan, sila pertama diubah menjadi **"Ketuhanan Yang Maha Esa"**. Ada keberatan dari wakil-wakil Indonesia bagian timur terhadap tujuh kata dalam Piagam Jakarta. Hatta lalu berunding dengan tokoh-tokoh Islam (antara lain Ki Bagus Hadikusumo, K.H. Wahid Hasyim, Kasman Singodimedjo, dan Teuku Mohammad Hasan), dan mereka menerima perubahan itu **demi persatuan bangsa**. Inilah yang paling sering ditanyakan: perubahan itu adalah wujud sikap mendahulukan persatuan.`,

  `## Ringkasan

- BPUPKI sidang I (29 Mei – 1 Juni 1945): dasar negara. Sidang II (10–17 Juli 1945): rancangan UUD.
- 1 Juni 1945: Soekarno memberi nama Pancasila → Hari Lahir Pancasila.
- 22 Juni 1945: Panitia Sembilan menyepakati Piagam Jakarta.
- 18 Agustus 1945: PPKI mengesahkan UUD 1945 dan rumusan Pancasila yang berlaku sekarang.
- Perubahan sila pertama = pengorbanan demi persatuan.`,
];

const nilai = [
  `## Lima sila dan lambangnya

Rumusan resmi Pancasila ada di **alinea keempat Pembukaan UUD 1945**. Lambangnya di perisai Garuda Pancasila diatur dalam **UU No. 24 Tahun 2009**:

| Sila | Bunyi | Lambang di perisai |
|---|---|---|
| 1 | Ketuhanan Yang Maha Esa | **Bintang** bersudut lima (tengah) |
| 2 | Kemanusiaan yang adil dan beradab | **Rantai** bermata bulatan dan persegi (kiri bawah) |
| 3 | Persatuan Indonesia | **Pohon beringin** (kiri atas) |
| 4 | Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan | **Kepala banteng** (kanan atas) |
| 5 | Keadilan sosial bagi seluruh rakyat Indonesia | **Padi dan kapas** (kanan bawah) |

Garis hitam tebal di tengah perisai melambangkan **garis khatulistiwa**. Jumlah bulu Garuda melambangkan tanggal proklamasi: **17** helai di tiap sayap, **8** di ekor, **19** di pangkal ekor, dan **45** di leher.`,

  `## Membaca soal kasus: sila mana?

Sebagian besar soal TWK modern berupa **kasus**: sebuah tindakan, lalu ditanya nilai sila yang paling tercermin. Kata kuncinya:

| Sila | Kata kunci tindakan |
|---|---|
| 1 | beribadah, menghormati pemeluk agama lain, kebebasan beragama, tidak memaksakan agama |
| 2 | hak asasi, tolong-menolong tanpa membedakan, tidak semena-mena, berani membela kebenaran |
| 3 | cinta tanah air, mendahulukan kepentingan bangsa, bangga produk dalam negeri, rela berkorban demi persatuan |
| 4 | musyawarah, menghormati hasil keputusan bersama, tidak memaksakan kehendak, wakil rakyat |
| 5 | adil, hak dan kewajiban seimbang, tidak boros, menghargai karya orang lain, bekerja keras untuk kemajuan bersama |

**Jebakan umum:**

- **Gotong royong** bisa sila 3 (demi persatuan) atau sila 5 (demi kesejahteraan bersama). Lihat tujuannya.
- **Toleransi beragama** adalah sila 1, bukan sila 3, walaupun ujungnya menjaga persatuan.
- **Voting** sesudah musyawarah buntu tetap sila 4, selama hasilnya diterima bersama.`,

  `## Pancasila sebagai satu kesatuan

Kelima sila adalah satu kesatuan yang **bulat dan utuh** (*hierarkis piramidal*): sila pertama menjiwai sila-sila sesudahnya, dan setiap sila dijiwai sila sebelumnya. Contohnya, keadilan sosial (sila 5) dijalankan dengan cara yang berketuhanan, berperikemanusiaan, mempersatukan, dan melalui musyawarah.

Butir-butir pengamalan Pancasila pernah dirumuskan dalam Ketetapan MPR (kini dikenal 45 butir). Kamu tidak perlu menghafal butirnya. Pahami kata kunci di atas, karena soal kasus menguji kemampuan **mengenali nilainya**, bukan hafalan.`,

  `## Ringkasan

- Rumusan resmi: alinea keempat Pembukaan UUD 1945.
- Lambang: bintang, rantai, beringin, banteng, padi-kapas (sila 1–5).
- Soal kasus: cari kata kunci tindakan, lalu cocokkan dengan silanya. Waspadai gotong royong (sila 3 atau 5 menurut tujuannya) dan toleransi beragama (sila 1).`,
];

const ideologi = [
  `## Kedudukan Pancasila

| Kedudukan | Artinya |
|---|---|
| **Dasar negara** | Landasan penyelenggaraan negara; semua peraturan harus sesuai dengannya |
| **Pandangan hidup bangsa** | Pedoman sikap dan perilaku sehari-hari |
| **Ideologi negara** | Cita-cita dan arah bersama yang dipegang seluruh bangsa |
| **Sumber segala sumber hukum** | Ditegaskan dalam **UU No. 12 Tahun 2011 Pasal 2** |
| **Perjanjian luhur bangsa** | Disepakati para pendiri bangsa pada 18 Agustus 1945 |`,

  `## Pancasila sebagai ideologi terbuka

Ideologi terbuka berarti **nilai dasarnya tetap**, tetapi penjabarannya dapat menyesuaikan zaman. Ada tiga lapis nilai:

1. **Nilai dasar**: kelima sila itu sendiri; tetap dan tidak berubah.
2. **Nilai instrumental**: penjabaran nilai dasar dalam aturan dan kebijakan (UUD, undang-undang, program pemerintah); dapat berubah.
3. **Nilai praksis**: pelaksanaannya dalam kehidupan nyata sehari-hari.

Sebaliknya, **ideologi tertutup** memaksakan kebenaran mutlak dari penguasa, menuntut kepatuhan total, dan tidak memberi ruang untuk perbedaan pendapat. Pancasila **bukan** ideologi tertutup.`,

  `## Pancasila dalam tata hukum

Karena Pancasila adalah sumber segala sumber hukum, semua peraturan di bawah ini tidak boleh bertentangan dengannya. Urutan jenis peraturan menurut **UU No. 12 Tahun 2011 Pasal 7**:

1. UUD NRI Tahun 1945
2. Ketetapan MPR
3. Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang (Perppu)
4. Peraturan Pemerintah
5. Peraturan Presiden
6. Peraturan Daerah Provinsi
7. Peraturan Daerah Kabupaten/Kota

Pembukaan UUD 1945, tempat rumusan Pancasila berada, **tidak ikut diubah** dalam empat kali amendemen (1999–2002). MPR sepakat mengubah pasal-pasalnya saja.

Lembaga yang kini bertugas membina ideologi Pancasila adalah **BPIP** (Badan Pembinaan Ideologi Pancasila), dibentuk dengan Peraturan Presiden No. 7 Tahun 2018.`,

  `## Tantangan bagi Pancasila

Soal TWK sering menyodorkan ancaman terhadap ideologi:

- **Radikalisme dan terorisme**: memaksakan perubahan dasar negara dengan kekerasan.
- **Liberalisme berlebihan dan individualisme**: mengutamakan kepentingan pribadi di atas kepentingan bersama.
- **Komunisme**: ditolak, dan ajarannya dilarang lewat TAP MPRS No. XXV/MPRS/1966.
- **Hoaks dan ujaran kebencian** yang memecah belah atas dasar suku, agama, ras, dan antargolongan (SARA).

Respons yang diharapkan: menangkal dengan **pengetahuan, dialog, dan jalur hukum**, bukan dengan main hakim sendiri.`,

  `## Ringkasan

- Pancasila: dasar negara, pandangan hidup, ideologi, sumber segala sumber hukum (UU 12/2011 Pasal 2).
- Ideologi terbuka: nilai dasar tetap, nilai instrumental dan praksis berkembang.
- Hierarki peraturan: UUD → TAP MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.
- Pembukaan UUD 1945 tidak diamendemen; BPIP membina ideologi Pancasila.`,
];

export const CPNS_BAB2: CpnsBab = {
  title: "Bab 2: Pilar Negara I — Pancasila",
  section: "TWK",
  lessons: [
    {
      title: "2.1 Sejarah Perumusan Pancasila",
      blocks: sejarah,
      warmup: [
        mc(
          "Sidang pertama BPUPKI berlangsung pada …",
          "29 Mei – 1 Juni 1945",
          ["10 – 17 Juli 1945", "7 – 18 Agustus 1945", "22 Juni 1945", "1 – 7 Maret 1945"],
          "Sidang pertama BPUPKI (29 Mei – 1 Juni 1945) membahas dasar negara. Sidang kedua (10–17 Juli 1945) membahas rancangan UUD.",
          ["Sidang pertama membahas dasar negara.", "Pidato Soekarno tentang Pancasila disampaikan pada hari terakhir sidang itu, 1 Juni."]
        ),
        mc(
          "Tokoh yang pertama kali memperkenalkan nama \"Pancasila\" dalam sidang BPUPKI adalah …",
          "Ir. Soekarno",
          ["Mr. Muhammad Yamin", "Prof. Dr. Soepomo", "Drs. Mohammad Hatta", "dr. Radjiman Wedyodiningrat"],
          "Dalam pidato 1 Juni 1945, Soekarno menamai lima dasar usulannya Pancasila. Itulah sebabnya 1 Juni diperingati sebagai Hari Lahir Pancasila.",
          ["Nama itu diperkenalkan pada 1 Juni 1945.", "Tanggal itu kini diperingati sebagai Hari Lahir Pancasila."]
        ),
        mc(
          "Piagam Jakarta disepakati pada tanggal …",
          "22 Juni 1945",
          ["1 Juni 1945", "18 Agustus 1945", "17 Agustus 1945", "10 Juli 1945"],
          "Panitia Sembilan menyepakati Piagam Jakarta pada 22 Juni 1945, di antara sidang pertama dan kedua BPUPKI.",
          ["Piagam Jakarta adalah hasil kerja Panitia Sembilan.", "Panitia itu bekerja di antara sidang pertama dan sidang kedua BPUPKI."]
        ),
        mc(
          "Ketua PPKI adalah …",
          "Ir. Soekarno",
          ["Drs. Mohammad Hatta", "dr. Radjiman Wedyodiningrat", "Mr. Achmad Soebardjo", "Mr. Muhammad Yamin"],
          "PPKI diketuai Soekarno dengan wakil Mohammad Hatta. BPUPKI-lah yang diketuai Radjiman Wedyodiningrat.",
          ["Jangan tertukar dengan ketua BPUPKI.", "Wakil ketua PPKI adalah Mohammad Hatta."]
        ),
        mc(
          "Rumusan Pancasila yang berlaku sekarang disahkan pada …",
          "18 Agustus 1945 oleh PPKI",
          ["1 Juni 1945 oleh BPUPKI", "22 Juni 1945 oleh Panitia Sembilan", "17 Agustus 1945 oleh Soekarno-Hatta", "5 Juli 1959 melalui Dekrit Presiden"],
          "PPKI mengesahkan UUD 1945, yang Pembukaannya memuat rumusan Pancasila, pada 18 Agustus 1945, sehari setelah proklamasi.",
          ["Pancasila disahkan bersama UUD 1945.", "Pengesahan terjadi sehari setelah proklamasi."]
        ),
        mc(
          "Perubahan sila pertama Piagam Jakarta menjadi \"Ketuhanan Yang Maha Esa\" menunjukkan sikap para pendiri bangsa yang …",
          "mendahulukan persatuan bangsa di atas kepentingan golongan",
          ["menolak peran agama dalam bernegara", "menyerahkan keputusan kepada Jepang", "mengikuti suara terbanyak dalam pemungutan suara", "menunda pembahasan dasar negara"],
          "Tokoh-tokoh Islam menerima perubahan itu agar seluruh wilayah dan golongan tetap bersatu. Perubahan itu bukan penolakan terhadap agama: sila pertama tetap Ketuhanan Yang Maha Esa.",
          ["Ada keberatan dari wakil Indonesia bagian timur.", "Apa yang ingin dijaga dengan menerima perubahan itu?"]
        ),
      ],
      check: [
        mc(
          "Ketua BPUPKI adalah …",
          "dr. K.R.T. Radjiman Wedyodiningrat",
          ["Ir. Soekarno", "Drs. Mohammad Hatta", "Mr. Muhammad Yamin", "Ki Bagus Hadikusumo"],
          "BPUPKI diketuai dr. K.R.T. Radjiman Wedyodiningrat. Soekarno memimpin Panitia Sembilan dan PPKI."
        ),
        mc(
          "Pokok bahasan sidang kedua BPUPKI (10–17 Juli 1945) adalah …",
          "rancangan undang-undang dasar",
          ["dasar negara", "pemilihan presiden dan wakil presiden", "pembentukan Komite Nasional", "teks proklamasi"],
          "Sidang kedua membahas rancangan UUD, termasuk bentuk negara, wilayah, dan kewarganegaraan. Dasar negara dibahas pada sidang pertama."
        ),
        mc(
          "Dalam pidato 1 Juni 1945, Soekarno menyebut bahwa kelima dasar usulannya dapat diperas menjadi satu, yaitu …",
          "gotong royong",
          ["kebangsaan", "ketuhanan", "musyawarah", "kesejahteraan"],
          "Soekarno menawarkan Pancasila, Trisila (sosio-nasionalisme, sosio-demokrasi, ketuhanan), dan Ekasila, yaitu gotong royong."
        ),
        mc(
          "Siapa yang menyampaikan pidato tentang dasar negara di sidang BPUPKI pada 31 Mei 1945?",
          "Prof. Dr. Soepomo",
          ["Ir. Soekarno", "Mr. Muhammad Yamin", "Drs. Mohammad Hatta", "K.H. Wahid Hasyim"],
          "Urutannya: Muhammad Yamin (29 Mei), Soepomo (31 Mei), Soekarno (1 Juni 1945)."
        ),
        mc(
          "Berikut ini anggota Panitia Sembilan, kecuali …",
          "Prof. Dr. Soepomo",
          ["A.A. Maramis", "H. Agus Salim", "K.H. Wahid Hasyim", "Achmad Soebardjo"],
          "Panitia Sembilan: Soekarno, Hatta, A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, Agus Salim, Achmad Soebardjo, Wahid Hasyim, dan Muhammad Yamin. Soepomo tidak termasuk."
        ),
        mc(
          "Hari Lahir Pancasila ditetapkan sebagai hari libur nasional melalui …",
          "Keputusan Presiden No. 24 Tahun 2016",
          ["UU No. 12 Tahun 2011", "Dekrit Presiden 5 Juli 1959", "Ketetapan MPR No. I/MPR/2003", "Peraturan Presiden No. 7 Tahun 2018"],
          "Keppres No. 24 Tahun 2016 menetapkan 1 Juni sebagai Hari Lahir Pancasila dan hari libur nasional. Perpres 7/2018 tentang BPIP."
        ),
        mc(
          "Berikut ini hasil sidang PPKI pada 18 Agustus 1945, kecuali …",
          "membacakan teks proklamasi kemerdekaan",
          ["mengesahkan UUD 1945", "memilih presiden dan wakil presiden", "menetapkan bahwa presiden untuk sementara dibantu Komite Nasional", "mengesahkan rumusan Pancasila dalam Pembukaan UUD"],
          "Proklamasi dibacakan pada 17 Agustus 1945, sehari sebelum sidang PPKI itu."
        ),
        mc(
          "Bunyi sila pertama dalam Piagam Jakarta adalah …",
          "Ketuhanan, dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya",
          ["Ketuhanan Yang Maha Esa", "Ketuhanan yang berkebudayaan", "Peri Ketuhanan", "Ketuhanan yang berkeadaban"],
          "Tujuh kata dalam rumusan Piagam Jakarta dihapus pada 18 Agustus 1945 sehingga sila pertama menjadi Ketuhanan Yang Maha Esa."
        ),
        mc(
          "Tokoh yang diajak berunding oleh Hatta tentang perubahan sila pertama sebelum sidang PPKI 18 Agustus 1945 antara lain …",
          "Ki Bagus Hadikusumo dan Kasman Singodimedjo",
          ["Soepomo dan Radjiman Wedyodiningrat", "Sutan Sjahrir dan Amir Sjarifuddin", "Sukarni dan Chaerul Saleh", "Ahmad Subardjo dan Sayuti Melik"],
          "Hatta berunding dengan tokoh-tokoh Islam, antara lain Ki Bagus Hadikusumo, K.H. Wahid Hasyim, Kasman Singodimedjo, dan Teuku Mohammad Hasan."
        ),
        mc(
          "Badan yang dibentuk Jepang untuk menyelidiki persiapan kemerdekaan Indonesia, dan dalam bahasa Jepang disebut Dokuritsu Junbi Cosakai, adalah …",
          "BPUPKI",
          ["PPKI", "KNIP", "Panitia Sembilan", "Putera"],
          "Dokuritsu Junbi Cosakai adalah BPUPKI. PPKI disebut Dokuritsu Junbi Inkai."
        ),
        mc(
          "Lima dasar yang diusulkan Soekarno pada 1 Juni 1945 diawali dengan …",
          "Kebangsaan Indonesia",
          ["Ketuhanan yang berkebudayaan", "Perikemanusiaan", "Mufakat atau demokrasi", "Kesejahteraan sosial"],
          "Urutan usulan Soekarno: Kebangsaan Indonesia, Internasionalisme atau Perikemanusiaan, Mufakat atau Demokrasi, Kesejahteraan Sosial, dan Ketuhanan yang berkebudayaan."
        ),
        mc(
          "Mengapa 1 Juni diperingati sebagai Hari Lahir Pancasila?",
          "Karena pada tanggal itu Soekarno mengusulkan dasar negara dan menamainya Pancasila",
          [
            "Karena pada tanggal itu Pancasila disahkan PPKI",
            "Karena pada tanggal itu Piagam Jakarta ditandatangani",
            "Karena pada tanggal itu BPUPKI dibentuk",
            "Karena pada tanggal itu UUD 1945 diamendemen",
          ],
          "1 Juni 1945 adalah hari Soekarno menyampaikan pidato yang memperkenalkan nama Pancasila. Pengesahannya oleh PPKI pada 18 Agustus 1945."
        ),
        mc(
          "PPKI dibentuk pada tanggal …",
          "7 Agustus 1945",
          ["17 Agustus 1945", "22 Juni 1945", "29 Mei 1945", "18 Agustus 1945"],
          "PPKI (Dokuritsu Junbi Inkai) dibentuk pada 7 Agustus 1945, menggantikan BPUPKI."
        ),
        mc(
          "Makna yang paling tepat dari proses perumusan Pancasila bagi kehidupan berbangsa saat ini adalah …",
          "perbedaan pendapat diselesaikan dengan musyawarah dan kesediaan berkorban demi persatuan",
          [
            "keputusan penting sebaiknya diserahkan kepada satu tokoh",
            "kelompok mayoritas selalu menentukan hasil akhir",
            "dasar negara dapat diganti setiap pergantian pemerintahan",
            "perbedaan pendapat sebaiknya dihindari agar cepat selesai",
          ],
          "Para pendiri bangsa berbeda pendapat tajam, tetapi menyelesaikannya lewat musyawarah dan kesediaan berkorban demi persatuan, seperti terlihat pada perubahan sila pertama."
        ),
        mc(
          "Dekrit Presiden 5 Juli 1959 berisi, antara lain, …",
          "berlakunya kembali UUD 1945",
          ["pembubaran PPKI", "pengesahan Pancasila sebagai dasar negara untuk pertama kali", "pembentukan BPIP", "amendemen pertama UUD 1945"],
          "Dekrit Presiden 5 Juli 1959 menyatakan berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta pembubaran Konstituante."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "2.2 Nilai-Nilai Sila dan Pengamalannya",
      blocks: nilai,
      warmup: [
        mc(
          "Lambang pohon beringin pada perisai Garuda Pancasila melambangkan sila …",
          "Persatuan Indonesia",
          ["Ketuhanan Yang Maha Esa", "Kemanusiaan yang adil dan beradab", "Keadilan sosial bagi seluruh rakyat Indonesia", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan"],
          "Pohon beringin, di kiri atas perisai, melambangkan sila ketiga: Persatuan Indonesia.",
          ["Urutannya: bintang, rantai, beringin, banteng, padi-kapas.", "Beringin ada di urutan ketiga."]
        ),
        mc(
          "Jumlah bulu pada leher burung Garuda Pancasila adalah …",
          "45",
          ["17", "8", "19", "5"],
          "Bulu Garuda melambangkan 17-8-1945: 17 di tiap sayap, 8 di ekor, 19 di pangkal ekor, dan 45 di leher.",
          ["Jumlah bulu melambangkan tanggal proklamasi.", "Sayap 17, ekor 8, pangkal ekor 19 …"]
        ),
        mc(
          "Warga sebuah desa bermusyawarah menentukan lokasi pembangunan balai desa, lalu semua menerima hasilnya walaupun ada yang usulnya tidak dipilih. Ini mencerminkan sila …",
          "keempat",
          ["pertama", "kedua", "ketiga", "kelima"],
          "Musyawarah dan menerima hasil keputusan bersama adalah nilai sila keempat.",
          ["Kata kuncinya musyawarah.", "Menerima hasil keputusan bersama juga nilai sila yang sama."]
        ),
        mc(
          "Seorang pemuda memberi pertolongan pertama kepada korban kecelakaan tanpa menanyakan suku atau agamanya. Ini mencerminkan sila …",
          "kedua",
          ["pertama", "ketiga", "keempat", "kelima"],
          "Menolong sesama tanpa membeda-bedakan adalah nilai kemanusiaan yang adil dan beradab (sila kedua).",
          ["Tindakan ini tentang menghargai martabat manusia.", "Tolong-menolong tanpa membedakan adalah kata kunci sila kedua."]
        ),
        mc(
          "Garis hitam tebal di tengah perisai Garuda Pancasila melambangkan …",
          "garis khatulistiwa",
          ["batas wilayah darat dan laut", "persatuan lima sila", "sungai-sungai besar di Indonesia", "pembagian wilayah barat dan timur"],
          "Garis tebal di tengah perisai melambangkan garis khatulistiwa yang melintasi wilayah Indonesia.",
          ["Garis itu berkaitan dengan letak geografis Indonesia.", "Indonesia dilintasi sebuah garis lintang khusus."]
        ),
        mc(
          "Membiarkan tetangga beribadah menurut agamanya tanpa gangguan mencerminkan sila …",
          "pertama",
          ["kedua", "ketiga", "keempat", "kelima"],
          "Menghormati kebebasan beribadah adalah nilai sila pertama. Walaupun ujungnya menjaga kerukunan, kata kuncinya adalah kehidupan beragama.",
          ["Apa yang dihormati dalam tindakan ini?", "Toleransi beragama termasuk sila yang berkaitan dengan ketuhanan."]
        ),
      ],
      check: [
        mc(
          "Lambang kepala banteng pada perisai Garuda Pancasila terletak di …",
          "kanan atas dan melambangkan sila keempat",
          ["kiri atas dan melambangkan sila ketiga", "kanan bawah dan melambangkan sila kelima", "kiri bawah dan melambangkan sila kedua", "tengah dan melambangkan sila pertama"],
          "Menurut UU 24/2009, kepala banteng di kanan atas perisai melambangkan sila keempat."
        ),
        mc(
          "Rantai bermata bulatan dan persegi pada perisai Garuda Pancasila melambangkan sila …",
          "Kemanusiaan yang adil dan beradab",
          ["Persatuan Indonesia", "Ketuhanan Yang Maha Esa", "Keadilan sosial bagi seluruh rakyat Indonesia", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan"],
          "Rantai di kiri bawah perisai melambangkan sila kedua. Mata rantai yang saling berkait melambangkan hubungan manusia yang saling membutuhkan."
        ),
        mc(
          "Lambang negara Garuda Pancasila beserta maknanya diatur dalam …",
          "UU No. 24 Tahun 2009",
          ["UU No. 12 Tahun 2011", "Keppres No. 24 Tahun 2016", "Perpres No. 7 Tahun 2018", "TAP MPR No. I/MPR/2003"],
          "UU No. 24 Tahun 2009 mengatur bendera, bahasa, dan lambang negara, serta lagu kebangsaan."
        ),
        mc(
          "Seorang pengusaha memilih memakai bahan baku dari petani lokal walaupun bahan impor sedikit lebih murah, agar ekonomi daerahnya tumbuh. Tindakan ini paling mencerminkan sila …",
          "ketiga",
          ["pertama", "kedua", "keempat", "kelima"],
          "Mencintai dan memajukan produk dalam negeri demi kemajuan bangsa adalah wujud cinta tanah air, nilai sila ketiga."
        ),
        mc(
          "Seorang anggota DPR menyerap aspirasi warga di daerah pemilihannya sebelum ikut membahas rancangan undang-undang. Ini mencerminkan sila …",
          "keempat",
          ["kedua", "ketiga", "kelima", "pertama"],
          "Sila keempat menyangkut kerakyatan dan perwakilan: wakil rakyat menyalurkan aspirasi rakyat dalam permusyawaratan."
        ),
        mc(
          "Seorang pegawai menolak bekerja asal-asalan dan menyelesaikan tugasnya dengan sungguh-sungguh agar pelayanan bagi masyarakat makin baik. Ini paling mencerminkan sila …",
          "kelima",
          ["pertama", "kedua", "ketiga", "keempat"],
          "Bekerja keras untuk kemajuan dan kesejahteraan bersama termasuk nilai sila kelima, keadilan sosial."
        ),
        mc(
          "Warga kampung bergotong royong memperbaiki saluran air agar semua rumah mendapat air bersih secara merata. Sila yang paling tepat adalah …",
          "kelima",
          ["ketiga", "kedua", "keempat", "pertama"],
          "Gotong royong di sini bertujuan agar semua warga mendapat air bersih secara merata, yaitu kesejahteraan dan keadilan bersama (sila kelima). Bila tujuannya menjaga persatuan, gotong royong mengarah ke sila ketiga."
        ),
        mc(
          "Dalam rapat RT terjadi perbedaan pendapat yang tidak menemui titik temu, sehingga diputuskan dengan pemungutan suara dan semua warga menerima hasilnya. Sikap ini …",
          "sesuai sila keempat, karena voting dipakai setelah musyawarah buntu dan hasilnya diterima bersama",
          [
            "bertentangan dengan sila keempat, karena voting tidak dikenal dalam Pancasila",
            "sesuai sila ketiga, karena voting menjaga persatuan",
            "sesuai sila kelima, karena voting memberi keadilan",
            "bertentangan dengan sila kedua, karena merugikan pihak yang kalah",
          ],
          "Pancasila mengutamakan musyawarah mufakat, tetapi pemungutan suara dapat dipakai bila mufakat tidak tercapai, selama hasilnya diterima dengan tanggung jawab."
        ),
        mc(
          "Sikap yang bertentangan dengan sila pertama Pancasila adalah …",
          "memaksa orang lain berpindah agama",
          ["merayakan hari besar agama sendiri", "membantu tetangga yang berbeda agama", "beribadah sesuai keyakinan", "menghormati rumah ibadah agama lain"],
          "Sila pertama menjamin kebebasan beragama. Memaksakan agama kepada orang lain bertentangan dengannya."
        ),
        mc(
          "Hubungan antarsila Pancasila yang tepat adalah …",
          "sila pertama menjiwai sila-sila sesudahnya dan setiap sila dijiwai sila sebelumnya",
          [
            "setiap sila berdiri sendiri dan boleh diamalkan terpisah",
            "sila kelima adalah yang paling penting",
            "sila-sila Pancasila boleh dipilih sesuai kebutuhan",
            "sila ketiga menjadi dasar bagi sila pertama",
          ],
          "Pancasila adalah satu kesatuan yang bulat dan utuh (hierarkis piramidal). Sila pertama menjiwai sila-sila lainnya."
        ),
        mc(
          "Seorang mahasiswa memilih menabung dan hidup sederhana daripada membeli barang mewah yang tidak diperlukan. Sikap ini mencerminkan nilai sila …",
          "kelima",
          ["pertama", "ketiga", "keempat", "kedua"],
          "Tidak bergaya hidup mewah dan tidak boros termasuk nilai sila kelima."
        ),
        mc(
          "Seorang guru memperlakukan semua murid dengan adil, tidak membedakan murid dari keluarga kaya atau miskin. Ini paling mencerminkan sila …",
          "kedua",
          ["ketiga", "pertama", "keempat", "kelima"],
          "Mengakui persamaan derajat dan tidak membeda-bedakan manusia adalah nilai kemanusiaan yang adil dan beradab (sila kedua)."
        ),
        mc(
          "Bersedia ditempatkan bertugas di daerah terpencil demi pemerataan pelayanan di seluruh wilayah Indonesia paling mencerminkan sila …",
          "ketiga",
          ["pertama", "kedua", "keempat", "kelima"],
          "Rela berkorban dan mendahulukan kepentingan bangsa di atas kepentingan pribadi adalah nilai sila ketiga."
        ),
        mc(
          "Lambang bintang bersudut lima di tengah perisai Garuda Pancasila melambangkan …",
          "Ketuhanan Yang Maha Esa",
          ["Persatuan Indonesia", "Kemanusiaan yang adil dan beradab", "Keadilan sosial", "Kerakyatan"],
          "Bintang bersudut lima di tengah perisai melambangkan sila pertama, Ketuhanan Yang Maha Esa."
        ),
        mc(
          "Menghargai hasil karya orang lain, misalnya dengan tidak membeli barang bajakan, sesuai dengan nilai sila …",
          "kelima",
          ["pertama", "ketiga", "keempat", "kedua"],
          "Menghargai hasil karya orang lain yang bermanfaat bagi kemajuan bersama termasuk butir pengamalan sila kelima."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "2.3 Pancasila sebagai Dasar Negara dan Ideologi",
      blocks: ideologi,
      warmup: [
        mc(
          "Pancasila sebagai sumber segala sumber hukum negara ditegaskan dalam …",
          "UU No. 12 Tahun 2011 Pasal 2",
          ["UUD NRI Tahun 1945 Pasal 1", "UU No. 24 Tahun 2009 Pasal 2", "Keppres No. 24 Tahun 2016", "Perpres No. 7 Tahun 2018"],
          "UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, Pasal 2: Pancasila merupakan sumber segala sumber hukum negara.",
          ["Undang-undang ini mengatur pembentukan peraturan perundang-undangan.", "Tahunnya 2011."]
        ),
        mc(
          "Dalam hierarki peraturan perundang-undangan, peraturan yang kedudukannya tepat di bawah UUD NRI Tahun 1945 adalah …",
          "Ketetapan MPR",
          ["Undang-Undang", "Peraturan Pemerintah", "Peraturan Presiden", "Peraturan Daerah"],
          "Urutannya menurut UU 12/2011 Pasal 7: UUD 1945, Ketetapan MPR, UU/Perppu, PP, Perpres, Perda Provinsi, Perda Kabupaten/Kota.",
          ["Urutan dimulai dari UUD 1945.", "Lembaga yang mengubah UUD juga membuat ketetapan."]
        ),
        mc(
          "Pancasila disebut ideologi terbuka karena …",
          "nilai dasarnya tetap, tetapi penjabarannya dapat disesuaikan dengan perkembangan zaman",
          [
            "nilai dasarnya dapat diganti sesuai kebutuhan",
            "ideologi asing boleh menggantikannya",
            "setiap warga bebas menafsirkannya tanpa batas",
            "hanya berlaku untuk penyelenggara negara",
          ],
          "Ideologi terbuka: nilai dasar (kelima sila) tetap, sedangkan nilai instrumental dan praksisnya berkembang.",
          ["Bedakan nilai dasar dengan penjabarannya.", "Yang boleh berkembang adalah cara pelaksanaannya."]
        ),
        mc(
          "Undang-undang dan kebijakan pemerintah yang menjabarkan Pancasila termasuk nilai …",
          "instrumental",
          ["dasar", "praksis", "ideal", "historis"],
          "Nilai instrumental adalah penjabaran nilai dasar dalam aturan dan kebijakan. Nilai praksis adalah pelaksanaannya dalam kehidupan nyata.",
          ["Ada tiga lapis nilai: dasar, instrumental, praksis.", "Aturan dan kebijakan adalah alat untuk menjalankan nilai dasar."]
        ),
        mc(
          "Lembaga yang bertugas membina ideologi Pancasila saat ini adalah …",
          "BPIP",
          ["BPUPKI", "BP7", "Lemhannas", "Komnas HAM"],
          "Badan Pembinaan Ideologi Pancasila (BPIP) dibentuk dengan Perpres No. 7 Tahun 2018.",
          ["Singkatannya memuat kata Pembinaan dan Ideologi.", "Badan ini dibentuk pada 2018."]
        ),
        mc(
          "Bagian UUD 1945 yang tidak diubah dalam amendemen 1999–2002 adalah …",
          "Pembukaan",
          ["Pasal 1", "Pasal-pasal tentang presiden", "Pasal-pasal tentang DPR", "Aturan Peralihan"],
          "MPR sepakat untuk tidak mengubah Pembukaan UUD 1945, karena di sanalah terdapat dasar negara dan tujuan negara. Yang diamendemen hanya pasal-pasalnya.",
          ["Di bagian mana rumusan Pancasila berada?", "Amendemen hanya menyentuh pasal-pasal."]
        ),
      ],
      check: [
        mc(
          "Peraturan Presiden dalam hierarki peraturan perundang-undangan menurut UU 12/2011 berada tepat di bawah …",
          "Peraturan Pemerintah",
          ["Undang-Undang", "Peraturan Daerah Provinsi", "Ketetapan MPR", "UUD NRI Tahun 1945"],
          "Urutannya: UUD 1945, TAP MPR, UU/Perppu, PP, Perpres, Perda Provinsi, Perda Kabupaten/Kota."
        ),
        mc(
          "Konsekuensi Pancasila sebagai dasar negara adalah …",
          "semua peraturan perundang-undangan tidak boleh bertentangan dengan nilai-nilai Pancasila",
          [
            "setiap warga negara wajib menghafal kelima sila",
            "Pancasila dapat diubah dengan undang-undang",
            "Pancasila hanya berlaku dalam lembaga pemerintahan",
            "agama tidak boleh berperan dalam kehidupan bernegara",
          ],
          "Sebagai dasar negara dan sumber segala sumber hukum, Pancasila menjadi ukuran bagi semua peraturan."
        ),
        mc(
          "Ciri ideologi tertutup adalah …",
          "kebenarannya ditentukan penguasa dan menuntut kepatuhan mutlak",
          ["nilai-nilainya digali dari budaya bangsa sendiri", "terbuka terhadap perkembangan zaman", "dirumuskan melalui musyawarah", "menghargai perbedaan pendapat"],
          "Ideologi tertutup memaksakan kebenaran dari atas dan tidak memberi ruang bagi perbedaan. Pancasila sebaliknya: digali dari budaya bangsa dan terbuka."
        ),
        mc(
          "Pelaksanaan nilai Pancasila dalam kehidupan sehari-hari, misalnya warga bergotong royong membersihkan lingkungan, termasuk nilai …",
          "praksis",
          ["dasar", "instrumental", "normatif", "filosofis"],
          "Nilai praksis adalah wujud nyata nilai Pancasila dalam perilaku sehari-hari."
        ),
        mc(
          "Pancasila sebagai pandangan hidup bangsa berarti Pancasila …",
          "menjadi pedoman sikap dan perilaku dalam kehidupan sehari-hari",
          [
            "hanya menjadi dasar penyusunan undang-undang",
            "berlaku hanya bagi aparatur negara",
            "menjadi ideologi yang dipinjam dari bangsa lain",
            "menjadi pengganti ajaran agama",
          ],
          "Sebagai pandangan hidup, Pancasila menjadi pedoman bertingkah laku setiap warga. Pancasila tidak menggantikan agama."
        ),
        mc(
          "Ajaran komunisme/marxisme-leninisme dilarang di Indonesia berdasarkan …",
          "TAP MPRS No. XXV/MPRS/1966",
          ["UU No. 12 Tahun 2011", "Dekrit Presiden 5 Juli 1959", "Perpres No. 7 Tahun 2018", "UU No. 24 Tahun 2009"],
          "TAP MPRS No. XXV/MPRS/1966 membubarkan PKI dan melarang penyebaran ajaran komunisme/marxisme-leninisme."
        ),
        mc(
          "Sebutan Pancasila sebagai perjanjian luhur bangsa Indonesia didasarkan pada kenyataan bahwa Pancasila …",
          "disepakati bersama oleh para pendiri bangsa yang mewakili berbagai golongan",
          ["ditetapkan oleh pemerintah pendudukan Jepang", "dirumuskan oleh satu orang tokoh", "diterima melalui referendum", "diambil dari konstitusi negara lain"],
          "Pancasila adalah hasil kesepakatan para wakil bangsa dari berbagai golongan, puncaknya pada sidang PPKI 18 Agustus 1945."
        ),
        mc(
          "Bila ada peraturan daerah yang bertentangan dengan undang-undang, maka berdasarkan hierarki peraturan …",
          "peraturan daerah itu dapat diuji dan dibatalkan karena peraturan yang lebih rendah tidak boleh bertentangan dengan yang lebih tinggi",
          [
            "undang-undang itu harus diubah mengikuti peraturan daerah",
            "keduanya tetap berlaku sesuai wilayahnya",
            "presiden wajib mengganti undang-undang itu dengan Perppu",
            "peraturan daerah itu otomatis menjadi undang-undang",
          ],
          "Asas hierarki: peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi."
        ),
        mc(
          "Tanggal 1 Oktober diperingati sebagai …",
          "Hari Kesaktian Pancasila",
          ["Hari Lahir Pancasila", "Hari Konstitusi", "Hari Sumpah Pemuda", "Hari Kebangkitan Nasional"],
          "1 Oktober diperingati sebagai Hari Kesaktian Pancasila. Hari Lahir Pancasila jatuh pada 1 Juni."
        ),
        mc(
          "Seseorang menyebarkan ajakan di media sosial untuk mengganti dasar negara dengan kekerasan. Sikap warga negara yang paling tepat adalah …",
          "melaporkannya kepada pihak berwenang dan tidak ikut menyebarkannya",
          [
            "mendatangi rumahnya bersama warga untuk menghukumnya",
            "ikut membagikannya agar banyak orang tahu",
            "membiarkannya karena itu kebebasan berpendapat",
            "membalas dengan ujaran kebencian",
          ],
          "Ancaman terhadap ideologi ditangkal lewat jalur hukum dan tidak ikut menyebarkannya, bukan dengan main hakim sendiri. Kebebasan berpendapat tidak mencakup ajakan kekerasan."
        ),
        mc(
          "Rumusan tujuan negara Indonesia tercantum dalam …",
          "Pembukaan UUD 1945 alinea keempat",
          ["Pembukaan UUD 1945 alinea pertama", "Pembukaan UUD 1945 alinea kedua", "Pasal 1 UUD 1945", "Pasal 3 UUD 1945"],
          "Alinea keempat memuat tujuan negara (melindungi segenap bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, ikut melaksanakan ketertiban dunia) dan rumusan Pancasila."
        ),
        mc(
          "Berikut ini termasuk tujuan negara dalam Pembukaan UUD 1945, kecuali …",
          "memperluas wilayah negara",
          ["mencerdaskan kehidupan bangsa", "memajukan kesejahteraan umum", "melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia", "ikut melaksanakan ketertiban dunia"],
          "Empat tujuan negara di alinea keempat tidak memuat perluasan wilayah."
        ),
        mc(
          "Mengapa Pancasila dinilai tepat menjadi dasar negara bagi bangsa yang majemuk seperti Indonesia?",
          "Karena nilai-nilainya digali dari budaya bangsa sendiri dan dapat diterima semua golongan",
          [
            "Karena Pancasila mengutamakan satu golongan terbesar",
            "Karena Pancasila menghapus perbedaan suku dan agama",
            "Karena Pancasila diambil dari ideologi negara maju",
            "Karena Pancasila dapat diubah sesuai keinginan penguasa",
          ],
          "Pancasila digali dari nilai budaya dan pengalaman bangsa Indonesia sendiri, sehingga dapat menjadi titik temu semua golongan tanpa menghapus perbedaan."
        ),
        mc(
          "Perppu (Peraturan Pemerintah Pengganti Undang-Undang) dalam hierarki peraturan perundang-undangan kedudukannya …",
          "setara dengan undang-undang",
          ["di atas undang-undang", "setara dengan Peraturan Pemerintah", "di bawah Peraturan Presiden", "setara dengan Ketetapan MPR"],
          "UU 12/2011 Pasal 7 menempatkan Undang-Undang dan Perppu pada tingkat yang sama."
        ),
        mc(
          "Contoh sikap yang mencerminkan Pancasila sebagai ideologi terbuka adalah …",
          "menerima teknologi dan gagasan baru dari luar selama tidak bertentangan dengan nilai-nilai Pancasila",
          [
            "menolak semua pengaruh budaya asing",
            "mengganti sila-sila Pancasila agar sesuai zaman",
            "menerima semua budaya asing tanpa disaring",
            "mewajibkan tafsir Pancasila yang sama dari penguasa",
          ],
          "Ideologi terbuka mau menerima hal baru dengan menyaringnya menurut nilai dasar yang tetap."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 2 — Pancasila",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TWK", [
        mc(
          "Lima asas dasar negara yang disampaikan pada 29 Mei 1945 dalam sidang BPUPKI berasal dari …",
          "Mr. Muhammad Yamin",
          ["Ir. Soekarno", "Prof. Dr. Soepomo", "Drs. Mohammad Hatta", "K.H. Wahid Hasyim"],
          "Muhammad Yamin berpidato pada 29 Mei, Soepomo pada 31 Mei, dan Soekarno pada 1 Juni 1945."
        ),
        mc(
          "Nama Piagam Jakarta (Jakarta Charter) untuk rancangan pembukaan hasil Panitia Sembilan diberikan oleh …",
          "Muhammad Yamin",
          ["Soekarno", "Mohammad Hatta", "Achmad Soebardjo", "A.A. Maramis"],
          "Muhammad Yamin, anggota Panitia Sembilan, menamai naskah itu Piagam Jakarta."
        ),
        mc(
          "Lembaga yang mengesahkan UUD 1945 pada 18 Agustus 1945 adalah …",
          "PPKI",
          ["BPUPKI", "KNIP", "MPR", "Panitia Sembilan"],
          "PPKI mengesahkan UUD 1945 pada sidang 18 Agustus 1945."
        ),
        mc(
          "Perbedaan pokok rumusan sila pertama dalam Piagam Jakarta dan dalam Pembukaan UUD 1945 adalah …",
          "dihapusnya tujuh kata tentang kewajiban menjalankan syariat Islam bagi pemeluknya",
          [
            "ditambahkannya kata Yang Maha Esa pada sila kedua",
            "dipindahkannya sila ketuhanan ke urutan kelima",
            "digantinya kata Ketuhanan dengan Keagamaan",
            "digabungkannya sila pertama dan sila kedua",
          ],
          "Rumusan Piagam Jakarta: Ketuhanan, dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya. Tujuh kata terakhir dihapus menjadi Ketuhanan Yang Maha Esa."
        ),
        mc(
          "Dalam pidato 1 Juni 1945, Trisila yang ditawarkan Soekarno terdiri atas …",
          "sosio-nasionalisme, sosio-demokrasi, dan ketuhanan",
          ["kebangsaan, kemanusiaan, dan keadilan", "persatuan, musyawarah, dan gotong royong", "ketuhanan, kemanusiaan, dan persatuan", "nasionalisme, agama, dan komunisme"],
          "Trisila: sosio-nasionalisme, sosio-demokrasi, dan ketuhanan. Ekasila: gotong royong."
        ),
        mc(
          "Wakil ketua PPKI adalah …",
          "Drs. Mohammad Hatta",
          ["Mr. Achmad Soebardjo", "dr. Radjiman Wedyodiningrat", "Mr. Muhammad Yamin", "Prof. Dr. Soepomo"],
          "PPKI diketuai Soekarno dan wakilnya Mohammad Hatta."
        ),
        mc(
          "Padi dan kapas pada perisai Garuda Pancasila terletak di …",
          "kanan bawah, melambangkan sila kelima",
          ["kanan atas, melambangkan sila keempat", "kiri bawah, melambangkan sila kedua", "kiri atas, melambangkan sila ketiga", "tengah, melambangkan sila pertama"],
          "Padi dan kapas di kanan bawah melambangkan keadilan sosial bagi seluruh rakyat Indonesia."
        ),
        mc(
          "Jumlah bulu pada tiap sayap burung Garuda Pancasila adalah …",
          "17",
          ["8", "19", "45", "5"],
          "17 bulu di tiap sayap, 8 di ekor, 19 di pangkal ekor, dan 45 di leher, melambangkan 17-8-1945."
        ),
        mc(
          "Sebuah kantor menyediakan ruang ibadah untuk pegawai dari semua agama yang dianut pegawainya. Kebijakan ini paling sesuai dengan sila …",
          "pertama",
          ["kedua", "ketiga", "keempat", "kelima"],
          "Menjamin dan memfasilitasi kebebasan beribadah adalah nilai sila pertama."
        ),
        mc(
          "Seorang ketua panitia tidak memaksakan pendapatnya dan mengutamakan mufakat dalam rapat. Sikap ini sesuai dengan sila …",
          "keempat",
          ["kedua", "ketiga", "kelima", "pertama"],
          "Tidak memaksakan kehendak dan mengutamakan musyawarah mufakat adalah nilai sila keempat."
        ),
        mc(
          "Seorang warga ikut membela tetangganya yang dituduh mencuri tanpa bukti agar ia tidak dihakimi massa. Sikap ini paling mencerminkan sila …",
          "kedua",
          ["pertama", "ketiga", "keempat", "kelima"],
          "Berani membela kebenaran dan keadilan, serta tidak semena-mena terhadap orang lain, adalah nilai sila kedua."
        ),
        mc(
          "Seorang atlet memilih membela tim nasional Indonesia walaupun mendapat tawaran pindah kewarganegaraan dengan bayaran lebih tinggi. Sikap ini mencerminkan sila …",
          "ketiga",
          ["pertama", "kedua", "keempat", "kelima"],
          "Cinta tanah air dan bangga menjadi bangsa Indonesia adalah nilai sila ketiga."
        ),
        mc(
          "Pemerintah membangun jalan dan listrik di daerah terpencil agar pembangunan merata. Kebijakan ini sejalan dengan sila …",
          "kelima",
          ["pertama", "kedua", "ketiga", "keempat"],
          "Pemerataan pembangunan bagi seluruh rakyat adalah wujud keadilan sosial, sila kelima."
        ),
        mc(
          "Pancasila sebagai satu kesatuan yang bulat dan utuh berarti …",
          "kelima sila saling menjiwai dan tidak dapat diamalkan secara terpisah",
          [
            "kelima sila boleh diamalkan satu per satu sesuai keperluan",
            "hanya sila pertama yang wajib diamalkan",
            "urutan sila dapat diubah tanpa mengubah maknanya",
            "setiap sila dirumuskan oleh tokoh yang berbeda",
          ],
          "Sila-sila Pancasila bersifat hierarkis piramidal dan saling menjiwai, sehingga diamalkan sebagai satu kesatuan."
        ),
        mc(
          "Peraturan Daerah Provinsi dalam hierarki menurut UU 12/2011 berada tepat di bawah …",
          "Peraturan Presiden",
          ["Peraturan Pemerintah", "Undang-Undang", "Peraturan Daerah Kabupaten/Kota", "Ketetapan MPR"],
          "Urutannya: UUD 1945, TAP MPR, UU/Perppu, PP, Perpres, Perda Provinsi, Perda Kabupaten/Kota."
        ),
        mc(
          "Nilai yang bersifat tetap dan tidak berubah dalam Pancasila sebagai ideologi terbuka adalah nilai …",
          "dasar",
          ["instrumental", "praksis", "operasional", "teknis"],
          "Nilai dasar, yaitu kelima sila itu sendiri, bersifat tetap. Nilai instrumental dan praksis dapat berkembang."
        ),
        mc(
          "BPIP dibentuk berdasarkan …",
          "Peraturan Presiden No. 7 Tahun 2018",
          ["Keputusan Presiden No. 24 Tahun 2016", "UU No. 12 Tahun 2011", "TAP MPR No. I/MPR/2003", "UU No. 24 Tahun 2009"],
          "Badan Pembinaan Ideologi Pancasila dibentuk dengan Perpres No. 7 Tahun 2018."
        ),
        mc(
          "Salah satu alasan MPR tidak mengubah Pembukaan UUD 1945 dalam amendemen adalah …",
          "Pembukaan memuat dasar negara dan tujuan negara yang menjadi kesepakatan pendiri bangsa",
          [
            "Pembukaan terlalu pendek untuk diubah",
            "Pembukaan ditulis dalam bahasa lama",
            "Pembukaan hanya berlaku pada masa revolusi",
            "Pembukaan tidak memiliki kekuatan hukum",
          ],
          "Pembukaan UUD 1945 memuat Pancasila dan tujuan negara. Mengubahnya sama dengan mengubah dasar berdirinya negara."
        ),
        mc(
          "Contoh nilai instrumental Pancasila adalah …",
          "undang-undang tentang perlindungan hak asasi manusia",
          ["sila kedua Pancasila itu sendiri", "warga menolong korban banjir", "siswa berdoa sebelum belajar", "warga bermusyawarah di balai desa"],
          "Undang-undang adalah penjabaran nilai dasar dalam aturan, yaitu nilai instrumental. Menolong korban banjir atau berdoa adalah nilai praksis."
        ),
        mc(
          "Sikap yang tepat menghadapi masuknya budaya asing melalui media sosial adalah …",
          "menyaring dan mengambil yang positif sesuai nilai-nilai Pancasila",
          ["menolak semua budaya asing", "menerima semuanya agar tidak ketinggalan zaman", "melarang penggunaan media sosial", "meniru budaya asing yang sedang populer"],
          "Sebagai ideologi terbuka, Pancasila menjadi saringan: yang positif diterima, yang bertentangan ditolak."
        ),
        mc(
          "Seorang pegawai menyebarkan pesan yang menghina suku tertentu di grup kantor. Perbuatan ini paling bertentangan dengan sila …",
          "ketiga",
          ["pertama", "keempat", "kelima", "kedua"],
          "Ujaran kebencian terhadap suku tertentu memecah belah bangsa dan paling bertentangan dengan Persatuan Indonesia."
        ),
        mc(
          "Hasil sidang PPKI 18 Agustus 1945 yang menunjukkan bahwa negara baru langsung memiliki pemimpin adalah …",
          "dipilihnya Soekarno dan Hatta sebagai presiden dan wakil presiden",
          ["dibentuknya BPUPKI", "dibacakannya proklamasi", "disepakatinya Piagam Jakarta", "dibentuknya Panitia Sembilan"],
          "Pada 18 Agustus 1945 PPKI memilih Soekarno sebagai presiden dan Hatta sebagai wakil presiden."
        ),
        mc(
          "Menurut UU 12/2011, Undang-Undang dibentuk oleh …",
          "DPR dengan persetujuan bersama Presiden",
          ["Presiden sendiri", "MPR", "Mahkamah Konstitusi", "DPD sendiri"],
          "Undang-undang dibentuk DPR dan dibahas untuk mendapat persetujuan bersama Presiden (lihat juga UUD 1945 Pasal 20)."
        ),
        mc(
          "Pernyataan yang tepat tentang hubungan Pancasila dan agama adalah …",
          "Pancasila tidak menggantikan agama, tetapi menjamin kebebasan setiap warga memeluk agama dan beribadah",
          [
            "Pancasila adalah agama negara",
            "Pancasila memisahkan agama sepenuhnya dari kehidupan warga",
            "Pancasila hanya mengakui satu agama",
            "Pancasila menempatkan agama di bawah ideologi",
          ],
          "Sila pertama menempatkan nilai ketuhanan sebagai dasar, dan negara menjamin kemerdekaan tiap penduduk memeluk agama (UUD 1945 Pasal 29)."
        ),
        mc(
          "Pidato Soepomo dalam sidang BPUPKI pada 31 Mei 1945 terkenal dengan gagasan tentang …",
          "negara integralistik yang menekankan persatuan",
          ["negara federal", "negara agama", "negara liberal", "Trisila dan Ekasila"],
          "Soepomo menekankan paham negara integralistik, yaitu negara yang bersatu dengan seluruh rakyatnya. Trisila dan Ekasila adalah gagasan Soekarno."
        ),
      ]),
    },
    ...BAB2_PAKET,
  ],
};
