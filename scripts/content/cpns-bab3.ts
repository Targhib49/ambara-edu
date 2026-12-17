/**
 * CPNS course, Bab 3 (TWK): Pilar Negara II — UUD 1945, NKRI & Bhinneka
 * Tunggal Ika. The constitution's history and amendments, the state
 * institutions and citizens' rights, and NKRI / wawasan nusantara /
 * Bhinneka Tunggal Ika. Facts follow the text of UUD NRI Tahun 1945 (after
 * the four amendments) and UU 24/2009; every question is our own.
 */
import { mc, tag, type CpnsBab } from "./cpns-types";
import { BAB3_PAKET } from "./cpns-paket-bab3";

const struktur = [
  `## Mengapa materi ini diujikan

UUD 1945 adalah sumber soal TWK yang paling banyak: bunyi pasal, lembaga yang berwenang, dan sejarah konstitusi. Soal jarang meminta hafalan nomor pasal saja; lebih sering ditanyakan **isi** pasal atau **siapa** yang berwenang. Bab ini membekali kamu dengan peta UUD 1945 yang paling sering keluar.`,

  `## Konstitusi yang pernah berlaku

| Masa berlaku | Konstitusi | Bentuk negara | Sistem pemerintahan |
|---|---|---|---|
| 18 Agustus 1945 – 27 Desember 1949 | **UUD 1945** | Kesatuan | Presidensial (sejak November 1945 praktiknya parlementer) |
| 27 Desember 1949 – 17 Agustus 1950 | **Konstitusi RIS** | **Serikat (federal)** | Parlementer |
| 17 Agustus 1950 – 5 Juli 1959 | **UUDS 1950** | Kesatuan | Parlementer (demokrasi liberal) |
| 5 Juli 1959 – sekarang | **UUD 1945** (diamendemen 1999–2002) | Kesatuan | Presidensial |

**Dekrit Presiden 5 Juli 1959** dikeluarkan karena Konstituante gagal menyusun UUD baru. Isinya: (1) pembubaran Konstituante, (2) berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, (3) pembentukan MPRS dan DPAS dalam waktu sesingkat-singkatnya.`,

  `## Pembukaan: empat alinea

| Alinea | Pokok isi |
|---|---|
| 1 | Kemerdekaan ialah hak segala bangsa; penjajahan harus dihapuskan |
| 2 | Perjuangan pergerakan kemerdekaan telah sampai pada saat yang berbahagia |
| 3 | Atas berkat rahmat Allah Yang Maha Kuasa, rakyat Indonesia menyatakan kemerdekaannya |
| 4 | **Tujuan negara**, bentuk negara republik yang berkedaulatan rakyat, dan **dasar negara (Pancasila)** |

Empat **tujuan negara** di alinea keempat: melindungi segenap bangsa dan seluruh tumpah darah Indonesia; memajukan kesejahteraan umum; mencerdaskan kehidupan bangsa; dan ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.`,

  `## Empat kali amendemen

| Perubahan | Disahkan MPR |
|---|---|
| Pertama | 19 Oktober 1999 |
| Kedua | 18 Agustus 2000 |
| Ketiga | 9 November 2001 |
| Keempat | 10 Agustus 2002 |

**Kesepakatan dasar** sebelum amendemen: (1) Pembukaan tidak diubah, (2) tetap mempertahankan NKRI, (3) mempertegas sistem presidensial, (4) Penjelasan ditiadakan dan hal normatifnya dimasukkan ke pasal-pasal, (5) perubahan dilakukan dengan cara **adendum** (naskah asli tetap, perubahannya dilampirkan).

Setelah amendemen, UUD 1945 terdiri atas **Pembukaan** dan **pasal-pasal** (21 bab, 73 pasal, 170 ayat, 3 pasal Aturan Peralihan, dan 2 pasal Aturan Tambahan). Penomoran pasal tetap sampai 37, dengan sisipan seperti 6A, 22E, atau 28J.`,

  `## Cara mengubah UUD (Pasal 37)

- Usul perubahan diagendakan jika diajukan **sekurang-kurangnya 1/3** jumlah anggota MPR.
- Usul diajukan **tertulis**, dengan menunjukkan bagian yang diusulkan diubah beserta alasannya.
- Sidang MPR untuk mengubah UUD dihadiri **sekurang-kurangnya 2/3** jumlah anggota MPR.
- Putusan disetujui **sekurang-kurangnya 50% ditambah satu** dari seluruh anggota MPR.
- **Bentuk NKRI tidak dapat diubah** (ayat 5).

**Jebakan umum:** "2/3" adalah syarat kehadiran, bukan syarat persetujuan.`,

  `## Ringkasan

- Urutan konstitusi: UUD 1945 → Konstitusi RIS (federal) → UUDS 1950 → kembali ke UUD 1945 lewat Dekrit 5 Juli 1959.
- Alinea keempat Pembukaan memuat tujuan negara dan Pancasila. Pembukaan tidak diamendemen.
- Amendemen: 1999, 2000, 2001, 2002, dengan cara adendum; Penjelasan ditiadakan.
- Pasal 1 ayat (1): negara kesatuan berbentuk republik. Ayat (3): negara hukum.
- Pasal 37: usul 1/3, hadir 2/3, setuju 50% + 1; bentuk NKRI tak dapat diubah.`,
];

const lembaga = [
  `## Lembaga negara dalam UUD 1945

Setelah amendemen, **tidak ada lagi lembaga tertinggi negara**. MPR, Presiden, DPR, DPD, BPK, MA, MK, dan KY berkedudukan sejajar sebagai lembaga negara, dengan saling mengawasi (*checks and balances*). DPA (Dewan Pertimbangan Agung) dihapus pada Amendemen Keempat.`,

  `## Kekuasaan legislatif dan eksekutif

| Lembaga | Pasal kunci | Yang sering ditanyakan |
|---|---|---|
| **MPR** | 2, 3 | Terdiri atas anggota DPR dan anggota DPD; bersidang sedikitnya sekali dalam 5 tahun; mengubah dan menetapkan UUD, melantik serta dapat memberhentikan Presiden/Wapres menurut UUD |
| **Presiden** | 4–17 | Memegang kekuasaan pemerintahan; dipilih langsung sepasang dengan Wapres (6A); pasangan diusulkan partai politik atau gabungan partai politik; kekuasaan tertinggi atas AD, AL, AU (10) |
| **DPR** | 19–22B | Fungsi **legislasi, anggaran, pengawasan** (20A); hak **interpelasi, angket, menyatakan pendapat**; memegang kekuasaan membentuk UU (20) |
| **DPD** | 22C, 22D | Dipilih dari setiap provinsi; jumlah tiap provinsi sama; seluruh anggota tidak lebih dari 1/3 anggota DPR; dapat mengajukan RUU tentang otonomi daerah dan hubungan pusat-daerah |

**Wewenang Presiden yang memerlukan lembaga lain** (sering dijadikan soal):

| Wewenang | Syarat |
|---|---|
| Menyatakan perang, membuat perdamaian dan perjanjian dengan negara lain (11) | **Persetujuan DPR** |
| Mengangkat duta (13) | Memperhatikan pertimbangan DPR |
| **Grasi dan rehabilitasi** (14 ayat 1) | Memperhatikan pertimbangan **MA** |
| **Amnesti dan abolisi** (14 ayat 2) | Memperhatikan pertimbangan **DPR** |`,

  `## Kekuasaan kehakiman dan BPK

| Lembaga | Pasal | Wewenang |
|---|---|---|
| **MA** | 24A | Mengadili pada tingkat **kasasi**; menguji peraturan **di bawah UU terhadap UU**. Membawahi peradilan umum, agama, militer, dan tata usaha negara |
| **MK** | 24C | Menguji **UU terhadap UUD**; memutus sengketa kewenangan lembaga negara; memutus **pembubaran partai politik**; memutus **perselisihan hasil pemilu**; wajib memutus pendapat DPR soal dugaan pelanggaran Presiden/Wapres |
| **KY** | 24B | Mengusulkan pengangkatan hakim agung; menjaga kehormatan dan perilaku hakim |
| **BPK** | 23E–23G | Memeriksa pengelolaan dan tanggung jawab keuangan negara; anggotanya dipilih DPR dengan memperhatikan pertimbangan DPD, diresmikan Presiden |

**MK punya 9 hakim konstitusi**: 3 diajukan MA, 3 oleh DPR, 3 oleh Presiden.

**Pemberhentian Presiden (Pasal 7A–7B):** usul DPR → MK memeriksa dan memutus → MPR memutuskan.

Pasal 23D hanya menyebut "negara memiliki suatu **bank sentral**"; nama Bank Indonesia diatur undang-undang.`,

  `## Hak dan kewajiban warga negara

| Pasal | Isi |
|---|---|
| 26 ayat (1) | Warga negara: orang bangsa Indonesia asli dan orang bangsa lain yang disahkan dengan UU |
| 27 ayat (1) | Sama kedudukannya di dalam hukum dan pemerintahan, dan **wajib menjunjung** hukum dan pemerintahan itu |
| 27 ayat (2) | Hak atas pekerjaan dan penghidupan yang layak |
| 27 ayat (3) | Hak dan wajib ikut serta dalam upaya **pembelaan negara** |
| 28 | Kemerdekaan berserikat, berkumpul, mengeluarkan pikiran |
| 28I ayat (1) | Hak yang **tidak dapat dikurangi dalam keadaan apa pun**: hidup, tidak disiksa, kemerdekaan pikiran dan hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di depan hukum, tidak dituntut dengan hukum yang berlaku surut |
| 28J | Wajib menghormati HAM orang lain; pembatasan hak hanya dengan undang-undang |
| 29 ayat (2) | Negara menjamin kemerdekaan memeluk agama dan beribadat |
| 30 ayat (1) | Hak dan wajib ikut serta dalam usaha **pertahanan dan keamanan** negara |
| 31 ayat (1)–(2) | Berhak mendapat pendidikan; **wajib** mengikuti pendidikan dasar dan pemerintah wajib membiayainya |
| 33 ayat (3) | Bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat |
| 34 ayat (1) | Fakir miskin dan anak terlantar dipelihara oleh negara |`,

  `## Ringkasan

- Tak ada lembaga tertinggi; DPA dihapus.
- Grasi/rehabilitasi → pertimbangan MA. Amnesti/abolisi → pertimbangan DPR. Perang/perjanjian → persetujuan DPR.
- MA: kasasi + uji peraturan di bawah UU. MK: uji UU terhadap UUD + sengketa lembaga + bubarkan parpol + sengketa hasil pemilu.
- DPR: legislasi, anggaran, pengawasan. DPD: wakil provinsi, ≤ 1/3 anggota DPR.
- Hak yang tak dapat dikurangi: Pasal 28I ayat (1).`,
];

const nkri = [
  `## NKRI: negara kesatuan

**Pasal 1 ayat (1):** Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik. Dalam negara kesatuan, kedaulatan hanya satu (di pusat), dan daerah menjalankan **otonomi** yang diberikan pusat. Bandingkan dengan negara serikat (federal), yang pernah dipakai pada masa RIS.

**Pasal 18:** NKRI dibagi atas provinsi, dan provinsi dibagi atas kabupaten dan kota; gubernur, bupati, dan wali kota **dipilih secara demokratis**. **Pasal 18B** mengakui satuan pemerintahan daerah yang **bersifat khusus atau istimewa** (misalnya Aceh, Papua, dan Daerah Istimewa Yogyakarta) serta kesatuan **masyarakat hukum adat** beserta hak-hak tradisionalnya.`,

  `## Wilayah: dari 3 mil ke negara kepulauan

Aturan kolonial **TZMKO 1939** menetapkan laut teritorial hanya **3 mil** dari garis pantai tiap pulau, sehingga laut di antara pulau menjadi laut bebas. **Deklarasi Djuanda (13 Desember 1957)**, oleh Perdana Menteri **Djuanda Kartawidjaja**, menyatakan laut di antara pulau-pulau Indonesia sebagai bagian wilayah negara, dengan laut teritorial **12 mil** dari garis pangkal yang menghubungkan titik terluar pulau.

Konsep negara kepulauan ini diakui dunia lewat **UNCLOS 1982** (Konvensi Hukum Laut PBB), yang diratifikasi Indonesia dengan **UU No. 17 Tahun 1985**. Tanggal 13 Desember diperingati sebagai **Hari Nusantara**. Kini Pasal 25A UUD 1945 menegaskan Indonesia sebagai negara kepulauan yang berciri nusantara.`,

  `## Wawasan nusantara dan ketahanan nasional

**Wawasan nusantara** adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya yang serba beragam, dengan mengutamakan persatuan dan kesatuan wilayah. Perwujudannya: kepulauan nusantara sebagai satu kesatuan **politik, ekonomi, sosial budaya, dan pertahanan keamanan**.

**Ketahanan nasional** adalah kondisi dinamis bangsa yang berisi keuletan dan ketangguhan untuk menghadapi ancaman, tantangan, hambatan, dan gangguan. Unsurnya disebut **astagatra**:

- **trigatra** (alamiah): letak geografis, kekayaan alam, kependudukan;
- **pancagatra** (sosial): ideologi, politik, ekonomi, sosial budaya, pertahanan keamanan.`,

  `## Bhinneka Tunggal Ika dan simbol negara

Semboyan **Bhinneka Tunggal Ika** ("berbeda-beda tetapi tetap satu") berasal dari **Kakawin Sutasoma** karya **Mpu Tantular** pada masa Majapahit. Semboyan ini ditulis pada pita yang dicengkeram Garuda Pancasila.

Simbol negara diatur **Pasal 35–36B UUD 1945** dan **UU No. 24 Tahun 2009**:

| Simbol | Pasal | Catatan |
|---|---|---|
| Bendera Sang Merah Putih | 35 | Lebar 2/3 dari panjang |
| Bahasa Indonesia | 36 | Bahasa negara |
| Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika | 36A | Lambang negara |
| Indonesia Raya | 36B | Lagu kebangsaan, ciptaan W.R. Supratman |

**Sikap yang diuji:** menghargai perbedaan suku, agama, ras, dan golongan, tanpa memaksakan keseragaman; menolak diskriminasi; mengutamakan dialog.`,

  `## Ringkasan

- Negara kesatuan: kedaulatan satu, daerah berotonomi; daerah khusus/istimewa diakui Pasal 18B.
- Djuanda 1957 → laut antarpulau jadi wilayah negara → UNCLOS 1982 → UU 17/1985.
- Wawasan nusantara: satu kesatuan politik, ekonomi, sosbud, hankam.
- Astagatra = trigatra (geografi, kekayaan alam, penduduk) + pancagatra (ipoleksosbudhankam).
- Bhinneka Tunggal Ika: Kakawin Sutasoma, Mpu Tantular.`,
];

export const CPNS_BAB3: CpnsBab = {
  title: "Bab 3: Pilar Negara II — UUD 1945, NKRI & Bhinneka Tunggal Ika",
  section: "TWK",
  lessons: [
    {
      title: "3.1 Sejarah, Struktur, dan Amendemen UUD 1945",
      blocks: struktur,
      warmup: [
        mc(
          "Konstitusi yang berlaku pada masa negara Indonesia berbentuk serikat adalah …",
          "Konstitusi RIS",
          ["UUD 1945", "UUDS 1950", "Piagam Jakarta", "Maklumat Pemerintah 14 November 1945"],
          "Konstitusi RIS berlaku 27 Desember 1949 – 17 Agustus 1950, saat Indonesia berbentuk Republik Indonesia Serikat (federal).",
          ["Negara serikat disebut juga negara federal.", "Ingat singkatannya: R-I-S."]
        ),
        mc(
          "Dekrit Presiden 5 Juli 1959 dikeluarkan terutama karena …",
          "Konstituante gagal menyusun undang-undang dasar baru",
          ["Belanda menolak mengakui kedaulatan Indonesia", "DPR menolak rancangan APBN", "terjadi pemberontakan di Sumatra", "MPR tidak dapat bersidang"],
          "Konstituante hasil Pemilu 1955 tidak berhasil menetapkan UUD baru, sehingga Presiden mengeluarkan dekrit untuk kembali ke UUD 1945.",
          ["Dekrit itu membubarkan sebuah lembaga.", "Lembaga itu dibentuk untuk menyusun UUD baru."]
        ),
        mc(
          "Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea …",
          "keempat",
          ["pertama", "kedua", "ketiga", "kelima"],
          "Alinea keempat memuat tujuan negara, bentuk negara, dan dasar negara Pancasila. Pembukaan hanya terdiri atas empat alinea.",
          ["Alinea yang sama juga memuat rumusan Pancasila.", "Pembukaan punya empat alinea; ini yang terakhir."]
        ),
        mc(
          "Amendemen pertama UUD 1945 disahkan MPR pada tahun …",
          "1999",
          ["1998", "2000", "2001", "2002"],
          "Amendemen pertama disahkan 19 Oktober 1999, lalu berturut-turut 2000, 2001, dan 2002.",
          ["Ada empat amendemen dalam empat tahun berturut-turut.", "Amendemen terakhir tahun 2002."]
        ),
        mc(
          "Menurut Pasal 37 UUD 1945, sidang MPR untuk mengubah UUD harus dihadiri sekurang-kurangnya …",
          "2/3 dari jumlah anggota MPR",
          ["1/3 dari jumlah anggota MPR", "1/2 dari jumlah anggota MPR", "3/4 dari jumlah anggota MPR", "seluruh anggota MPR"],
          "Usul diajukan sekurang-kurangnya 1/3 anggota, sidang dihadiri sekurang-kurangnya 2/3 anggota, dan putusan disetujui sekurang-kurangnya 50% + 1 dari seluruh anggota.",
          ["Ada tiga angka di Pasal 37: untuk usul, kehadiran, dan persetujuan.", "Kehadiran adalah angka yang paling besar di antara ketiganya."]
        ),
        mc(
          "Cara perubahan UUD 1945 yang disepakati MPR, yaitu naskah asli tetap ada dan perubahannya dilampirkan, disebut …",
          "adendum",
          ["renvoi", "dekrit", "kodifikasi", "ratifikasi"],
          "Dengan adendum, naskah asli tidak dibuang; perubahan dilekatkan pada naskah asli.",
          ["Ini salah satu dari lima kesepakatan dasar amendemen.", "Istilahnya berarti 'tambahan' atau 'lampiran'."]
        ),
      ],
      check: [
        mc(
          "Pasal 1 ayat (3) UUD NRI Tahun 1945 hasil amendemen menyatakan bahwa Indonesia adalah …",
          "negara hukum",
          ["negara kekuasaan", "negara kepulauan", "negara serikat", "negara agama"],
          "Pasal 1 ayat (3): Negara Indonesia adalah negara hukum. Negara kepulauan diatur di Pasal 25A."
        ),
        mc(
          "Masa berlakunya UUDS 1950 adalah …",
          "17 Agustus 1950 – 5 Juli 1959",
          ["18 Agustus 1945 – 27 Desember 1949", "27 Desember 1949 – 17 Agustus 1950", "5 Juli 1959 – 19 Oktober 1999", "17 Agustus 1950 – 17 Agustus 1955"],
          "UUDS 1950 berlaku sejak kembalinya negara kesatuan (17 Agustus 1950) sampai Dekrit Presiden 5 Juli 1959."
        ),
        mc(
          "Sistem pemerintahan yang berlaku pada masa UUDS 1950 adalah …",
          "parlementer",
          ["presidensial", "federal", "monarki konstitusional", "demokrasi terpimpin"],
          "Masa UUDS 1950 dikenal sebagai masa demokrasi liberal dengan sistem parlementer; kabinet bertanggung jawab kepada parlemen. Demokrasi terpimpin dimulai setelah Dekrit 1959."
        ),
        mc(
          "Berikut ini termasuk isi Dekrit Presiden 5 Juli 1959, kecuali …",
          "pembubaran DPR hasil Pemilu 1955",
          ["pembubaran Konstituante", "berlakunya kembali UUD 1945", "tidak berlakunya UUDS 1950", "pembentukan MPRS dan DPAS"],
          "Dekrit berisi pembubaran Konstituante, kembali ke UUD 1945, tidak berlakunya UUDS 1950, serta pembentukan MPRS dan DPAS. DPR hasil pemilu tidak dibubarkan oleh dekrit itu."
        ),
        mc(
          "Pernyataan \"kemerdekaan ialah hak segala bangsa dan oleh sebab itu penjajahan di atas dunia harus dihapuskan\" terdapat pada Pembukaan UUD 1945 alinea …",
          "pertama",
          ["kedua", "ketiga", "keempat", "penutup"],
          "Alinea pertama memuat dalil objektif bahwa penjajahan bertentangan dengan perikemanusiaan dan perikeadilan."
        ),
        mc(
          "Salah satu tujuan negara Indonesia menurut Pembukaan UUD 1945 adalah …",
          "mencerdaskan kehidupan bangsa",
          ["membangun ibu kota baru", "menyejahterakan pegawai negeri", "memperluas wilayah negara", "menyatukan seluruh agama"],
          "Empat tujuan negara: melindungi segenap bangsa dan tumpah darah, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia."
        ),
        mc(
          "Salah satu kesepakatan dasar MPR sebelum mengamendemen UUD 1945 adalah …",
          "tidak mengubah Pembukaan UUD 1945",
          ["mengganti sistem presidensial dengan parlementer", "mengubah bentuk negara menjadi serikat", "mempertahankan Penjelasan UUD 1945", "menyusun UUD yang sama sekali baru"],
          "Kesepakatan dasarnya: Pembukaan tetap, NKRI dipertahankan, sistem presidensial dipertegas, Penjelasan ditiadakan, dan perubahan dengan adendum."
        ),
        mc(
          "Setelah amendemen, bagian UUD 1945 yang ditiadakan adalah …",
          "Penjelasan",
          ["Pembukaan", "Aturan Peralihan", "Aturan Tambahan", "Pasal tentang lambang negara"],
          "Penjelasan ditiadakan dan hal-hal normatif di dalamnya dimasukkan ke dalam pasal-pasal. Aturan Peralihan dan Aturan Tambahan tetap ada."
        ),
        mc(
          "Putusan untuk mengubah pasal-pasal UUD 1945 dilakukan dengan persetujuan sekurang-kurangnya …",
          "50% ditambah satu dari seluruh anggota MPR",
          ["2/3 dari anggota MPR yang hadir", "1/3 dari seluruh anggota MPR", "3/4 dari seluruh anggota MPR", "seluruh fraksi di MPR"],
          "Pasal 37 ayat (4): putusan disetujui sekurang-kurangnya lima puluh persen ditambah satu anggota dari seluruh anggota MPR."
        ),
        mc(
          "Usul perubahan pasal-pasal UUD 1945 dapat diagendakan dalam sidang MPR apabila diajukan oleh sekurang-kurangnya …",
          "1/3 dari jumlah anggota MPR",
          ["1/2 dari jumlah anggota MPR", "2/3 dari jumlah anggota MPR", "Presiden dan DPR bersama-sama", "seluruh anggota DPD"],
          "Pasal 37 ayat (1): usul perubahan diagendakan apabila diajukan sekurang-kurangnya 1/3 dari jumlah anggota MPR."
        ),
        mc(
          "Lembaga yang berwenang mengubah dan menetapkan UUD adalah …",
          "MPR",
          ["DPR", "Presiden", "Mahkamah Konstitusi", "DPR bersama Presiden"],
          "Pasal 3 ayat (1): MPR berwenang mengubah dan menetapkan Undang-Undang Dasar."
        ),
        mc(
          "Pernyataan yang tepat tentang susunan UUD 1945 setelah amendemen adalah …",
          "terdiri atas Pembukaan dan pasal-pasal",
          ["terdiri atas Pembukaan, Batang Tubuh, dan Penjelasan", "terdiri atas pasal-pasal saja", "terdiri atas Pembukaan dan Penjelasan", "terdiri atas Mukadimah dan Piagam"],
          "Setelah Penjelasan ditiadakan, UUD 1945 terdiri atas Pembukaan dan pasal-pasal."
        ),
        mc(
          "Dalam sejarah ketatanegaraan, Pembukaan UUD 1945 memiliki kedudukan yang kuat karena …",
          "memuat Pancasila dan tujuan negara sehingga tidak dapat diubah tanpa membubarkan negara",
          ["ditulis setelah amendemen keempat", "disusun oleh MPR hasil Pemilu 1999", "hanya berlaku pada masa revolusi", "dapat diubah sewaktu-waktu oleh Presiden"],
          "Pembukaan adalah pokok kaidah negara yang fundamental; mengubahnya berarti mengubah dasar dan tujuan negara itu sendiri."
        ),
        mc(
          "Rakyat Indonesia menyatakan kemerdekaannya \"atas berkat rahmat Allah Yang Maha Kuasa\". Kalimat ini terdapat pada Pembukaan alinea …",
          "ketiga",
          ["pertama", "kedua", "keempat", "pertama dan keempat"],
          "Alinea ketiga memuat motivasi spiritual dan pernyataan kemerdekaan rakyat Indonesia."
        ),
        mc(
          "Pada amendemen UUD 1945, ketentuan yang dipertegas mengenai sistem pemerintahan adalah …",
          "sistem presidensial",
          ["sistem parlementer", "sistem semi-presidensial", "sistem monarki", "sistem federal"],
          "Salah satu kesepakatan dasar amendemen adalah mempertegas sistem pemerintahan presidensial, antara lain dengan pemilihan presiden secara langsung."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "3.2 Lembaga Negara dan Hak Warga Negara",
      blocks: lembaga,
      warmup: [
        mc(
          "Menurut UUD 1945 Pasal 2 ayat (1), MPR terdiri atas …",
          "anggota DPR dan anggota DPD",
          ["anggota DPR dan utusan golongan", "anggota DPR, DPD, dan DPRD", "anggota DPR saja", "anggota DPD dan utusan daerah"],
          "Setelah amendemen, MPR terdiri atas anggota DPR dan anggota DPD yang dipilih melalui pemilu. Utusan golongan sudah dihapus.",
          ["Setelah amendemen, semua anggota MPR dipilih lewat pemilu.", "Dua lembaga perwakilan ini sama-sama dipilih langsung."]
        ),
        mc(
          "Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan …",
          "Mahkamah Agung",
          ["DPR", "Mahkamah Konstitusi", "MPR", "Komisi Yudisial"],
          "Pasal 14 ayat (1): grasi dan rehabilitasi memperhatikan pertimbangan MA. Amnesti dan abolisi memperhatikan pertimbangan DPR.",
          ["Grasi berkaitan dengan putusan pengadilan.", "Lembaga puncak peradilan umum yang memberi pertimbangan."]
        ),
        mc(
          "Fungsi DPR menurut Pasal 20A UUD 1945 adalah …",
          "legislasi, anggaran, dan pengawasan",
          ["legislasi, yudikasi, dan pengawasan", "eksekutif, anggaran, dan legislasi", "pengawasan, pemeriksaan keuangan, dan legislasi", "legislasi, anggaran, dan pembentukan kabinet"],
          "DPR memiliki tiga fungsi: legislasi (membentuk UU), anggaran (APBN), dan pengawasan.",
          ["DPR membentuk undang-undang.", "DPR juga membahas APBN dan mengawasi pemerintah."]
        ),
        mc(
          "Lembaga yang berwenang memutus pembubaran partai politik adalah …",
          "Mahkamah Konstitusi",
          ["Mahkamah Agung", "Komisi Pemilihan Umum", "Kementerian Dalam Negeri", "DPR"],
          "Pasal 24C ayat (1): MK memutus pembubaran partai politik, selain menguji UU terhadap UUD, sengketa kewenangan lembaga negara, dan perselisihan hasil pemilu.",
          ["Ini satu dari empat wewenang sebuah lembaga peradilan.", "Lembaga yang sama menguji UU terhadap UUD."]
        ),
        mc(
          "Jumlah hakim konstitusi menurut UUD 1945 adalah …",
          "9 orang",
          ["7 orang", "11 orang", "12 orang", "15 orang"],
          "Pasal 24C ayat (3): MK mempunyai sembilan hakim konstitusi, masing-masing tiga diajukan MA, tiga oleh DPR, dan tiga oleh Presiden.",
          ["Tiga lembaga masing-masing mengajukan jumlah yang sama.", "Tiap lembaga mengajukan 3 orang."]
        ),
        mc(
          "Hak yang tidak dapat dikurangi dalam keadaan apa pun menurut Pasal 28I ayat (1) UUD 1945 adalah …",
          "hak untuk tidak disiksa",
          ["hak berserikat dan berkumpul", "hak atas pekerjaan", "hak memperoleh pendidikan tinggi", "hak memilih dalam pemilu"],
          "Pasal 28I ayat (1) menyebut antara lain hak hidup, hak untuk tidak disiksa, kemerdekaan pikiran dan hati nurani, hak beragama, dan hak tidak diperbudak.",
          ["Hak-hak ini disebut non-derogable rights.", "Hak ini melindungi tubuh dan martabat manusia dari kekerasan."]
        ),
      ],
      check: [
        mc(
          "Presiden menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain dengan …",
          "persetujuan DPR",
          ["pertimbangan MA", "persetujuan MPR", "pertimbangan DPD", "persetujuan MK"],
          "Pasal 11 ayat (1): Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain."
        ),
        mc(
          "Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan …",
          "DPR",
          ["Mahkamah Agung", "Mahkamah Konstitusi", "Jaksa Agung", "MPR"],
          "Pasal 14 ayat (2). Bandingkan: grasi dan rehabilitasi memperhatikan pertimbangan MA."
        ),
        mc(
          "Wewenang Mahkamah Agung menurut UUD 1945 adalah …",
          "mengadili pada tingkat kasasi dan menguji peraturan di bawah undang-undang terhadap undang-undang",
          [
            "menguji undang-undang terhadap UUD",
            "memutus perselisihan hasil pemilu",
            "memutus pembubaran partai politik",
            "mengusulkan pengangkatan hakim konstitusi",
          ],
          "Pasal 24A ayat (1). Menguji UU terhadap UUD, sengketa hasil pemilu, dan pembubaran partai adalah wewenang MK."
        ),
        mc(
          "Jumlah seluruh anggota DPD menurut UUD 1945 …",
          "tidak lebih dari sepertiga jumlah anggota DPR",
          ["sama dengan jumlah anggota DPR", "tidak lebih dari setengah jumlah anggota DPR", "paling sedikit dua pertiga jumlah anggota DPR", "ditentukan oleh Presiden"],
          "Pasal 22C ayat (2): anggota DPD dari setiap provinsi sama jumlahnya dan jumlah seluruh anggota DPD tidak lebih dari sepertiga jumlah anggota DPR."
        ),
        mc(
          "Hak DPR untuk meminta keterangan kepada pemerintah mengenai kebijakan yang penting dan strategis disebut hak …",
          "interpelasi",
          ["angket", "menyatakan pendapat", "imunitas", "budget"],
          "Interpelasi: meminta keterangan. Angket: penyelidikan atas pelaksanaan UU atau kebijakan yang diduga melanggar aturan. Menyatakan pendapat: sikap DPR atas kebijakan atau kejadian luar biasa."
        ),
        mc(
          "Urutan proses pemberhentian Presiden dalam masa jabatannya menurut UUD 1945 adalah …",
          "usul DPR, pemeriksaan dan putusan MK, lalu keputusan MPR",
          [
            "usul MPR, putusan MA, lalu keputusan DPR",
            "usul DPD, putusan MK, lalu keputusan DPR",
            "usul DPR langsung diputuskan MPR",
            "putusan MK atas permintaan masyarakat",
          ],
          "Pasal 7A–7B: DPR mengajukan usul setelah MK memeriksa dan memutus pendapat DPR, lalu MPR memutuskan dalam sidangnya."
        ),
        mc(
          "Anggota BPK dipilih oleh DPR dengan memperhatikan pertimbangan …",
          "DPD",
          ["Presiden", "Mahkamah Agung", "Menteri Keuangan", "MPR"],
          "Pasal 23F ayat (1): anggota BPK dipilih DPR dengan memperhatikan pertimbangan DPD dan diresmikan oleh Presiden."
        ),
        mc(
          "Lembaga negara yang dihapus melalui amendemen UUD 1945 adalah …",
          "Dewan Pertimbangan Agung",
          ["Badan Pemeriksa Keuangan", "Dewan Perwakilan Daerah", "Komisi Yudisial", "Mahkamah Konstitusi"],
          "DPA dihapus pada Amendemen Keempat. DPD, KY, dan MK justru lahir dari amendemen."
        ),
        mc(
          "Pasal 27 ayat (1) UUD 1945 menyatakan bahwa segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan …",
          "wajib menjunjung hukum dan pemerintahan itu dengan tidak ada kecualinya",
          ["berhak memilih pemimpin daerahnya", "berhak atas pekerjaan yang layak", "wajib membela negara", "berhak menyatakan pendapat"],
          "Pasal 27 ayat (1) memuat hak sekaligus kewajiban: persamaan kedudukan dan kewajiban menjunjung hukum dan pemerintahan."
        ),
        mc(
          "Pasal 31 ayat (2) UUD 1945 mengatur bahwa setiap warga negara wajib mengikuti …",
          "pendidikan dasar dan pemerintah wajib membiayainya",
          ["pendidikan menengah tanpa biaya", "pendidikan tinggi dan pemerintah membiayai sebagian", "pendidikan agama di sekolah negeri", "pendidikan bela negara di sekolah"],
          "Pasal 31 ayat (2): setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya."
        ),
        mc(
          "Ketentuan bahwa bumi, air, dan kekayaan alam di dalamnya dikuasai negara untuk sebesar-besar kemakmuran rakyat terdapat dalam UUD 1945 …",
          "Pasal 33 ayat (3)",
          ["Pasal 33 ayat (1)", "Pasal 34 ayat (1)", "Pasal 27 ayat (2)", "Pasal 28H ayat (1)"],
          "Pasal 33 ayat (3). Pasal 33 ayat (1) tentang perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan."
        ),
        mc(
          "Pembatasan terhadap hak asasi manusia menurut Pasal 28J ayat (2) UUD 1945 hanya dapat dilakukan …",
          "dengan undang-undang",
          ["dengan peraturan presiden", "dengan keputusan menteri", "dengan peraturan daerah", "dengan surat edaran"],
          "Pasal 28J ayat (2): dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk pada pembatasan yang ditetapkan dengan undang-undang."
        ),
        mc(
          "Dalam UUD 1945, ketentuan tentang bank sentral menyebutkan bahwa …",
          "negara memiliki suatu bank sentral yang susunan, kedudukan, dan wewenangnya diatur dengan undang-undang",
          [
            "Bank Indonesia berada di bawah Kementerian Keuangan",
            "bank sentral dipimpin langsung oleh Presiden",
            "bank sentral merupakan lembaga tertinggi negara",
            "bank sentral dibentuk oleh MPR",
          ],
          "Pasal 23D tidak menyebut nama Bank Indonesia; nama dan wewenangnya diatur undang-undang."
        ),
        mc(
          "Menurut UUD 1945, kekuasaan tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara dipegang oleh …",
          "Presiden",
          ["Panglima TNI", "Menteri Pertahanan", "DPR", "MPR"],
          "Pasal 10: Presiden memegang kekuasaan yang tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara."
        ),
        mc(
          "Pasangan calon presiden dan wakil presiden menurut UUD 1945 diusulkan oleh …",
          "partai politik atau gabungan partai politik peserta pemilu",
          ["MPR", "DPR dan DPD", "Komisi Pemilihan Umum", "perseorangan dengan dukungan KTP"],
          "Pasal 6A ayat (2): pasangan calon diusulkan oleh partai politik atau gabungan partai politik peserta pemilihan umum sebelum pelaksanaan pemilu."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "3.3 NKRI, Wawasan Nusantara, dan Bhinneka Tunggal Ika",
      blocks: nkri,
      warmup: [
        mc(
          "Semboyan Bhinneka Tunggal Ika berasal dari kitab …",
          "Sutasoma karya Mpu Tantular",
          ["Negarakertagama karya Mpu Prapanca", "Arjunawiwaha karya Mpu Kanwa", "Pararaton", "Bharatayudha karya Mpu Sedah dan Mpu Panuluh"],
          "Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Majapahit. Negarakertagama ditulis Mpu Prapanca.",
          ["Kitab ini berasal dari masa Majapahit.", "Pengarangnya bukan Mpu Prapanca."]
        ),
        mc(
          "Sebelum Deklarasi Djuanda, lebar laut teritorial Indonesia menurut TZMKO 1939 adalah …",
          "3 mil dari garis pantai",
          ["12 mil dari garis pangkal", "200 mil dari garis pangkal", "6 mil dari garis pantai", "24 mil dari garis pantai"],
          "Aturan kolonial menetapkan 3 mil dari pantai tiap pulau, sehingga banyak laut di antara pulau menjadi laut bebas. Deklarasi Djuanda mengubahnya menjadi 12 mil dari garis pangkal.",
          ["Aturan ini dibuat pemerintah kolonial Belanda.", "Angkanya jauh lebih kecil dari 12."]
        ),
        mc(
          "Konvensi internasional yang mengakui konsep negara kepulauan Indonesia adalah …",
          "UNCLOS 1982",
          ["Konferensi Asia Afrika 1955", "Konferensi Meja Bundar 1949", "Perjanjian Linggarjati 1946", "Deklarasi Bangkok 1967"],
          "Konvensi Hukum Laut PBB (UNCLOS) 1982 mengakui konsep negara kepulauan; Indonesia meratifikasinya dengan UU No. 17 Tahun 1985.",
          ["Konvensi ini disusun di bawah PBB.", "Isinya tentang hukum laut."]
        ),
        mc(
          "Unsur ketahanan nasional yang termasuk trigatra adalah …",
          "letak geografis, kekayaan alam, dan kependudukan",
          ["ideologi, politik, dan ekonomi", "sosial budaya, pertahanan, dan keamanan", "ideologi, kependudukan, dan ekonomi", "politik, kekayaan alam, dan budaya"],
          "Trigatra adalah aspek alamiah: geografi, kekayaan alam, dan kependudukan. Pancagatra adalah aspek sosial: ideologi, politik, ekonomi, sosial budaya, hankam.",
          ["Trigatra = tiga aspek alamiah.", "Aspek alamiah tidak dibentuk oleh manusia secara langsung."]
        ),
        mc(
          "Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika diatur dalam UUD 1945 …",
          "Pasal 36A",
          ["Pasal 35", "Pasal 36", "Pasal 36B", "Pasal 37"],
          "Pasal 35 bendera, 36 bahasa, 36A lambang negara, 36B lagu kebangsaan.",
          ["Pasal 35 sampai 36B mengatur simbol negara.", "Urutannya: bendera, bahasa, lambang, lagu."]
        ),
        mc(
          "Pengakuan negara terhadap satuan pemerintahan daerah yang bersifat khusus atau istimewa diatur dalam UUD 1945 …",
          "Pasal 18B ayat (1)",
          ["Pasal 18 ayat (1)", "Pasal 25A", "Pasal 1 ayat (1)", "Pasal 22D"],
          "Pasal 18B ayat (1): negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang.",
          ["Pasal ini berada di bab tentang pemerintahan daerah.", "Nomornya adalah sisipan setelah Pasal 18."]
        ),
      ],
      check: [
        mc(
          "Ciri utama negara kesatuan adalah …",
          "kedaulatan hanya satu dan daerah menjalankan otonomi yang diberikan pusat",
          [
            "negara bagian memiliki konstitusi sendiri",
            "kedaulatan dibagi antara pusat dan negara bagian",
            "setiap daerah berhak memisahkan diri",
            "tidak ada pemerintahan daerah",
          ],
          "Dalam negara kesatuan, kedaulatan ada di pusat; daerah menyelenggarakan otonomi. Negara bagian berkonstitusi sendiri adalah ciri negara serikat."
        ),
        mc(
          "Perdana Menteri yang mencetuskan Deklarasi Djuanda adalah …",
          "Djuanda Kartawidjaja",
          ["Mohammad Natsir", "Ali Sastroamidjojo", "Sutan Sjahrir", "Burhanuddin Harahap"],
          "Deklarasi 13 Desember 1957 dicetuskan oleh Perdana Menteri Djuanda Kartawidjaja."
        ),
        mc(
          "Indonesia meratifikasi Konvensi Hukum Laut PBB 1982 dengan …",
          "UU No. 17 Tahun 1985",
          ["UU No. 4 Prp Tahun 1960", "UU No. 24 Tahun 2009", "UU No. 23 Tahun 2019", "UU No. 32 Tahun 2004"],
          "UU No. 17 Tahun 1985 mengesahkan UNCLOS 1982 bagi Indonesia."
        ),
        mc(
          "Hakikat wawasan nusantara adalah …",
          "keutuhan nusantara dalam satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan",
          [
            "pembagian wilayah berdasarkan suku bangsa",
            "pemusatan pembangunan di Pulau Jawa",
            "penyeragaman budaya seluruh daerah",
            "perluasan wilayah ke negara tetangga",
          ],
          "Wawasan nusantara memandang kepulauan nusantara sebagai satu kesatuan utuh dalam empat aspek kehidupan."
        ),
        mc(
          "Unsur pancagatra dalam ketahanan nasional adalah …",
          "ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan",
          [
            "geografi, kekayaan alam, kependudukan, ideologi, dan politik",
            "hukum, pendidikan, kesehatan, ekonomi, dan agama",
            "darat, laut, udara, ruang angkasa, dan dasar laut",
            "eksekutif, legislatif, yudikatif, eksaminatif, dan konsultatif",
          ],
          "Pancagatra adalah lima aspek sosial: ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan (ipoleksosbudhankam)."
        ),
        mc(
          "Tanggal 13 Desember diperingati sebagai …",
          "Hari Nusantara",
          ["Hari Bela Negara", "Hari Kebangkitan Nasional", "Hari Konstitusi", "Hari Pahlawan"],
          "Hari Nusantara memperingati Deklarasi Djuanda 13 Desember 1957. Hari Bela Negara 19 Desember."
        ),
        mc(
          "Menurut UU No. 24 Tahun 2009, ukuran bendera negara adalah …",
          "lebar 2/3 dari panjang",
          ["lebar 1/2 dari panjang", "lebar 3/4 dari panjang", "lebar sama dengan panjang", "lebar 3/5 dari panjang"],
          "Bendera Negara berbentuk persegi panjang dengan ukuran lebar 2/3 dari panjang."
        ),
        mc(
          "Lagu kebangsaan Indonesia Raya diciptakan oleh …",
          "W.R. Supratman",
          ["Ismail Marzuki", "C. Simanjuntak", "Kusbini", "H. Mutahar"],
          "Indonesia Raya diciptakan Wage Rudolf Supratman dan pertama diperdengarkan pada Kongres Pemuda II, 28 Oktober 1928."
        ),
        mc(
          "Pengakuan negara terhadap kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya diatur dalam UUD 1945 …",
          "Pasal 18B ayat (2)",
          ["Pasal 18 ayat (4)", "Pasal 28I ayat (1)", "Pasal 32 ayat (2)", "Pasal 36A"],
          "Pasal 18B ayat (2): negara mengakui dan menghormati kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai prinsip NKRI."
        ),
        mc(
          "Menurut UUD 1945 Pasal 18 ayat (4), gubernur, bupati, dan wali kota dipilih …",
          "secara demokratis",
          ["oleh Presiden", "oleh Menteri Dalam Negeri", "oleh DPRD secara tertutup", "berdasarkan garis keturunan"],
          "Pasal 18 ayat (4) hanya menyebut 'dipilih secara demokratis'; tata caranya diatur undang-undang."
        ),
        mc(
          "Sikap yang paling sesuai dengan semangat Bhinneka Tunggal Ika adalah …",
          "bekerja sama dengan siapa pun tanpa membedakan suku, agama, dan asal daerah",
          [
            "mengutamakan teman yang berasal dari daerah sendiri",
            "menyeragamkan cara berpakaian seluruh warga",
            "menghindari pergaulan dengan pemeluk agama lain",
            "menganggap budaya daerah sendiri paling unggul",
          ],
          "Bhinneka Tunggal Ika berarti keberagaman diterima dan persatuan dijaga, tanpa penyeragaman dan tanpa diskriminasi."
        ),
        mc(
          "Paham yang menganggap suku atau daerahnya sendiri lebih unggul dari yang lain dan dapat mengancam persatuan disebut …",
          "etnosentrisme",
          ["pluralisme", "nasionalisme", "patriotisme", "kosmopolitanisme"],
          "Etnosentrisme menilai budaya lain dengan ukuran budaya sendiri dan menganggapnya lebih rendah. Pluralisme justru menerima keberagaman."
        ),
        mc(
          "Konsep laut teritorial 12 mil yang diukur dari garis pangkal yang menghubungkan titik-titik terluar pulau terluar pertama kali dinyatakan Indonesia melalui …",
          "Deklarasi Djuanda",
          ["Sumpah Pemuda", "Konferensi Meja Bundar", "Dekrit Presiden 5 Juli 1959", "Proklamasi Kemerdekaan"],
          "Deklarasi Djuanda 1957 menetapkan konsep itu, yang kemudian dikukuhkan dengan UU No. 4 Prp Tahun 1960 dan diakui UNCLOS 1982."
        ),
        mc(
          "Bentuk negara Indonesia ditegaskan dalam UUD 1945 …",
          "Pasal 1 ayat (1)",
          ["Pasal 1 ayat (2)", "Pasal 1 ayat (3)", "Pasal 25A", "Pasal 37 ayat (1)"],
          "Pasal 1 ayat (1): Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik."
        ),
        mc(
          "Ketahanan nasional dapat diartikan sebagai …",
          "kondisi dinamis bangsa yang berisi keuletan dan ketangguhan menghadapi ancaman, tantangan, hambatan, dan gangguan",
          [
            "kekuatan militer suatu negara",
            "jumlah cadangan pangan yang dimiliki pemerintah",
            "kemampuan negara menyerang negara lain",
            "keadaan tanpa konflik sama sekali",
          ],
          "Ketahanan nasional mencakup semua aspek kehidupan (astagatra), bukan hanya militer, dan bersifat dinamis."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 3 — UUD 1945, NKRI & Bhinneka Tunggal Ika",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TWK", [
        mc(
          "Konstitusi yang menetapkan bentuk negara federal bagi Indonesia adalah …",
          "Konstitusi RIS 1949",
          ["UUD 1945", "UUDS 1950", "UUD 1945 hasil amendemen", "Piagam Jakarta"],
          "Konstitusi RIS (27 Desember 1949 – 17 Agustus 1950) adalah satu-satunya konstitusi yang menetapkan bentuk negara serikat."
        ),
        mc(
          "Lembaga yang dibentuk berdasarkan Dekrit Presiden 5 Juli 1959 adalah …",
          "MPRS dan DPAS",
          ["BPUPKI dan PPKI", "MK dan KY", "DPD dan BPK", "KNIP dan BP-KNIP"],
          "Dekrit memerintahkan pembentukan MPR Sementara dan Dewan Pertimbangan Agung Sementara dalam waktu sesingkat-singkatnya."
        ),
        mc(
          "Amendemen keempat UUD 1945 disahkan pada …",
          "10 Agustus 2002",
          ["19 Oktober 1999", "18 Agustus 2000", "9 November 2001", "17 Agustus 2003"],
          "Urutannya: 19 Oktober 1999, 18 Agustus 2000, 9 November 2001, dan 10 Agustus 2002."
        ),
        mc(
          "\"Memajukan kesejahteraan umum\" adalah salah satu tujuan negara yang tercantum dalam …",
          "Pembukaan UUD 1945 alinea keempat",
          ["Pembukaan UUD 1945 alinea pertama", "Pasal 33 UUD 1945", "Pasal 34 UUD 1945", "Pembukaan UUD 1945 alinea kedua"],
          "Keempat tujuan negara ada di alinea keempat Pembukaan."
        ),
        mc(
          "Pernyataan yang benar tentang perubahan UUD menurut Pasal 37 UUD 1945 adalah …",
          "usul perubahan diajukan secara tertulis dengan menunjukkan bagian yang diubah beserta alasannya",
          [
            "usul perubahan cukup disampaikan secara lisan oleh Presiden",
            "perubahan dapat dilakukan oleh DPR bersama Presiden",
            "Pembukaan dapat diubah dengan persetujuan 2/3 anggota",
            "bentuk negara dapat diubah melalui referendum",
          ],
          "Pasal 37 ayat (2): usul diajukan secara tertulis dan ditunjukkan dengan jelas bagian yang diusulkan untuk diubah beserta alasannya."
        ),
        mc(
          "Setelah amendemen, kedudukan MPR dalam sistem ketatanegaraan Indonesia adalah …",
          "lembaga negara yang sejajar dengan lembaga negara lain",
          ["lembaga tertinggi negara", "lembaga di bawah Presiden", "lembaga penasihat DPR", "lembaga yudikatif tertinggi"],
          "Amendemen menghapus konsep lembaga tertinggi negara; MPR sejajar dengan lembaga negara lainnya."
        ),
        mc(
          "Presiden mengangkat duta dengan …",
          "memperhatikan pertimbangan DPR",
          ["persetujuan MPR", "pertimbangan Mahkamah Agung", "persetujuan Menteri Luar Negeri", "pertimbangan DPD"],
          "Pasal 13 ayat (2): dalam hal mengangkat duta, Presiden memperhatikan pertimbangan DPR."
        ),
        mc(
          "Lembaga yang berwenang memutus perselisihan tentang hasil pemilihan umum adalah …",
          "Mahkamah Konstitusi",
          ["Mahkamah Agung", "Badan Pengawas Pemilu", "Komisi Pemilihan Umum", "DPR"],
          "Pasal 24C ayat (1): MK memutus perselisihan tentang hasil pemilihan umum."
        ),
        mc(
          "Hakim konstitusi yang diajukan oleh DPR berjumlah …",
          "3 orang",
          ["2 orang", "4 orang", "5 orang", "9 orang"],
          "Sembilan hakim konstitusi: masing-masing tiga diajukan oleh MA, DPR, dan Presiden."
        ),
        mc(
          "Lembaga yang bersifat mandiri dan berwenang menjaga serta menegakkan kehormatan, keluhuran martabat, dan perilaku hakim adalah …",
          "Komisi Yudisial",
          ["Mahkamah Konstitusi", "Mahkamah Agung", "Komisi Kejaksaan", "Ombudsman"],
          "Pasal 24B ayat (1) memberi Komisi Yudisial wewenang mengusulkan hakim agung dan menjaga kehormatan hakim."
        ),
        mc(
          "Badan peradilan yang berada di bawah Mahkamah Agung menurut UUD 1945 adalah …",
          "peradilan umum, agama, militer, dan tata usaha negara",
          [
            "peradilan umum, agama, militer, dan konstitusi",
            "peradilan umum, niaga, pajak, dan adat",
            "peradilan agama, konstitusi, pajak, dan militer",
            "peradilan tata usaha negara, konstitusi, dan umum",
          ],
          "Pasal 24 ayat (2): MA dan badan peradilan di bawahnya dalam lingkungan peradilan umum, agama, militer, dan tata usaha negara."
        ),
        mc(
          "Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang atau kebijakan pemerintah yang diduga bertentangan dengan peraturan disebut hak …",
          "angket",
          ["interpelasi", "menyatakan pendapat", "inisiatif", "petisi"],
          "Hak angket adalah hak penyelidikan; interpelasi adalah hak meminta keterangan."
        ),
        mc(
          "DPD dapat mengajukan rancangan undang-undang kepada DPR yang berkaitan dengan …",
          "otonomi daerah serta hubungan pusat dan daerah",
          ["pertahanan negara", "politik luar negeri", "moneter dan fiskal nasional", "agama"],
          "Pasal 22D ayat (1): DPD dapat mengajukan RUU yang berkaitan dengan otonomi daerah, hubungan pusat dan daerah, pembentukan dan pemekaran daerah, sumber daya alam, dan perimbangan keuangan pusat dan daerah."
        ),
        mc(
          "Hak hidup serta mempertahankan hidup dan kehidupannya dijamin dalam UUD 1945 …",
          "Pasal 28A",
          ["Pasal 28B", "Pasal 28C", "Pasal 28E", "Pasal 29"],
          "Pasal 28A: setiap orang berhak untuk hidup serta berhak mempertahankan hidup dan kehidupannya."
        ),
        mc(
          "Pasal 30 ayat (1) UUD 1945 mengatur bahwa tiap-tiap warga negara berhak dan wajib ikut serta dalam …",
          "usaha pertahanan dan keamanan negara",
          ["pemilihan umum", "pembangunan ekonomi", "pendidikan dasar", "pelestarian budaya"],
          "Pasal 30 ayat (1). Bandingkan dengan Pasal 27 ayat (3) tentang upaya pembelaan negara."
        ),
        mc(
          "Fakir miskin dan anak terlantar dipelihara oleh negara. Ketentuan ini terdapat dalam UUD 1945 …",
          "Pasal 34 ayat (1)",
          ["Pasal 33 ayat (1)", "Pasal 28H ayat (1)", "Pasal 27 ayat (2)", "Pasal 31 ayat (1)"],
          "Pasal 34 ayat (1) mengatur pemeliharaan fakir miskin dan anak terlantar oleh negara."
        ),
        mc(
          "Seorang warga negara asing ingin menjadi warga negara Indonesia. Menurut Pasal 26 ayat (1) UUD 1945, hal itu dapat terjadi apabila …",
          "ia disahkan dengan undang-undang sebagai warga negara",
          ["ia telah tinggal di Indonesia selama satu tahun", "ia menikah dengan sesama warga negara asing", "ia memiliki usaha di Indonesia", "ia mendapat izin kepala desa"],
          "Pasal 26 ayat (1): yang menjadi warga negara ialah orang-orang bangsa Indonesia asli dan orang-orang bangsa lain yang disahkan dengan undang-undang sebagai warga negara."
        ),
        mc(
          "Deklarasi Djuanda pada dasarnya menyatakan bahwa …",
          "laut di sekitar, di antara, dan di dalam kepulauan Indonesia adalah bagian dari wilayah NKRI",
          [
            "laut di antara pulau Indonesia adalah laut bebas",
            "Indonesia menguasai zona ekonomi eksklusif selebar 300 mil",
            "Indonesia menyerahkan pengawasan laut kepada PBB",
            "batas wilayah Indonesia mengikuti batas kolonial Belanda",
          ],
          "Deklarasi Djuanda menyatukan darat dan laut Indonesia sebagai satu kesatuan wilayah, menggantikan konsep laut bebas di antara pulau."
        ),
        mc(
          "Contoh perwujudan kepulauan nusantara sebagai satu kesatuan ekonomi adalah …",
          "kekayaan alam di seluruh wilayah dimanfaatkan untuk kemakmuran seluruh rakyat secara merata",
          [
            "setiap daerah hanya boleh memakai hasil alamnya sendiri",
            "seluruh daerah wajib memakai bahasa yang sama dalam perdagangan",
            "satu agama dijadikan dasar seluruh kegiatan ekonomi",
            "pembangunan hanya dipusatkan di ibu kota",
          ],
          "Kesatuan ekonomi berarti kekayaan nusantara adalah modal bersama bangsa dan pemerataan pembangunan dijaga."
        ),
        mc(
          "Berikut ini yang termasuk aspek alamiah (trigatra) dalam ketahanan nasional adalah …",
          "kependudukan",
          ["ideologi", "politik", "sosial budaya", "pertahanan keamanan"],
          "Trigatra: letak geografis, kekayaan alam, dan kependudukan. Empat pilihan lainnya adalah bagian pancagatra."
        ),
        mc(
          "Bahasa negara Indonesia ditetapkan dalam UUD 1945 …",
          "Pasal 36",
          ["Pasal 35", "Pasal 36A", "Pasal 36B", "Pasal 32 ayat (2)"],
          "Pasal 36: Bahasa Negara ialah Bahasa Indonesia. Pasal 32 ayat (2) tentang penghormatan bahasa daerah."
        ),
        mc(
          "Arti semboyan Bhinneka Tunggal Ika adalah …",
          "berbeda-beda tetapi tetap satu",
          ["bersatu kita teguh", "satu nusa satu bangsa", "tidak ada kebenaran yang mendua", "bersatu dalam perbedaan pendapat"],
          "Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu. Kelanjutan kalimatnya, tan hana dharma mangrwa, berarti tidak ada kebenaran yang mendua."
        ),
        mc(
          "Pemerintah memberikan otonomi khusus kepada Papua. Kebijakan ini sesuai dengan UUD 1945 karena …",
          "negara mengakui satuan pemerintahan daerah yang bersifat khusus atau istimewa",
          [
            "Papua berbentuk negara bagian",
            "Papua tidak termasuk wilayah NKRI",
            "UUD 1945 membolehkan daerah membuat konstitusi sendiri",
            "otonomi khusus diatur dalam Pembukaan UUD 1945",
          ],
          "Pasal 18B ayat (1) menjadi dasar otonomi khusus dan keistimewaan, yang diatur dengan undang-undang, tetap dalam kerangka NKRI."
        ),
        mc(
          "Di sebuah kampung, warga berbeda agama bergotong royong membangun balai warga. Sikap ini merupakan wujud …",
          "pengamalan semboyan Bhinneka Tunggal Ika",
          ["sikap etnosentris", "paham sekularisme", "sikap primordialisme", "paham individualisme"],
          "Kerja sama lintas agama untuk kepentingan bersama mencerminkan persatuan dalam keberagaman."
        ),
        mc(
          "Konsekuensi Pasal 1 ayat (3) UUD 1945 bagi penyelenggaraan negara adalah …",
          "setiap tindakan penyelenggara negara harus berdasarkan hukum",
          [
            "pejabat negara kebal terhadap hukum",
            "hukum dibuat sesuai kehendak penguasa",
            "hanya rakyat yang wajib menaati hukum",
            "kekuasaan dijalankan tanpa batas",
          ],
          "Dalam negara hukum, kekuasaan dibatasi hukum dan semua orang, termasuk pejabat, sama di depan hukum."
        ),
      ]),
    },
    ...BAB3_PAKET,
  ],
};
