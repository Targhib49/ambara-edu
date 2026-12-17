/**
 * CPNS course, Bab 5 (TIU): Verbal I — Sinonim, Antonim, Analogi &
 * Silogisme. Word relations and the valid forms of deduction (categorical
 * syllogism, modus ponens/tollens, chains, negation and contraposition).
 * Word meanings follow KBBI; every question is our own.
 */
import { mc, tag, type CpnsBab } from "./cpns-types";
import { BAB5_PAKET } from "./cpns-paket-bab5";

const NO = "Tidak dapat ditarik kesimpulan";

const analogi = [
  `## Mengapa materi ini diujikan

TIU verbal mengukur kemampuan memahami **hubungan antarkata** dan **menarik kesimpulan**. Soalnya pendek, sehingga bisa dijawab dalam 20–40 detik jika polanya sudah dikenali. Waktu yang dihemat di sini bisa dipakai untuk soal numerik.`,

  `## Sinonim dan antonim

**Sinonim** (padanan kata): kata yang maknanya sama atau hampir sama. **Antonim** (lawan kata): kata yang maknanya berlawanan.

| Kata | Sinonim | Antonim |
|---|---|---|
| konkret | nyata | abstrak |
| nisbi | relatif | mutlak |
| statis | tetap, tidak bergerak | dinamis |
| defisit | kekurangan | surplus |
| heterogen | beragam | homogen |
| ambigu | bermakna ganda | jelas, lugas |
| prakarsa | inisiatif | — |
| mutakhir | terbaru | usang |
| sahih | valid, sah | — |
| deduktif | — | induktif |
| prolog | pendahuluan | epilog |

**Cara cepat:** pakai kata itu dalam kalimat, lalu ganti dengan tiap pilihan. Pilihan yang membuat kalimat tetap bermakna sama adalah sinonimnya. Waspadai pilihan yang **berhubungan** tetapi bukan padanan (misalnya "defisit" dan "anggaran").`,

  `## Analogi: cari hubungannya dulu

Soal analogi berbentuk **A : B = C : …**. Langkahnya:

1. Buat **kalimat hubungan** antara A dan B ("A adalah alat untuk B", "A menghasilkan B").
2. Terapkan kalimat yang sama pada C.
3. Jika lebih dari satu pilihan cocok, buat kalimatnya **lebih spesifik**.

| Jenis hubungan | Contoh |
|---|---|
| Fungsi | HIDUNG : MENCIUM |
| Alat dan pemakai | PALU : TUKANG BATU |
| Tempat kerja | KOKI : DAPUR |
| Bahan dan hasil | TANAH LIAT : GENTENG |
| Penghasil dan hasil | ULAT SUTRA : SUTRA |
| Pencipta dan karya | PEMATUNG : PATUNG |
| Jenis dan golongan | KAKAP : IKAN |
| Sebab dan akibat | BEGADANG : MENGANTUK |
| Alat ukur dan yang diukur | SPEEDOMETER : KECEPATAN |
| Satuan bertingkat | GRAM : KILOGRAM |
| Pengemudi dan kendaraan | MASINIS : KERETA |

**Contoh:** KAYU : KERTAS = PASIR : … Kalimatnya "kertas dibuat dari kayu", jadi "… dibuat dari pasir": **KACA**. Pilihan "pantai" salah, karena pasirlah yang berasal dari pantai, bukan sebaliknya: **urutan hubungan harus sama**.`,

  `## Ringkasan

- Sinonim: uji dengan substitusi dalam kalimat.
- Antonim: cari makna yang berlawanan, bukan sekadar berbeda.
- Analogi: buat kalimat hubungan A–B, terapkan pada C, dan jaga urutannya.`,
];

const silogisme = [
  `## Pernyataan dan kesimpulan

Dalam soal silogisme, **anggap semua premis benar**, walaupun bertentangan dengan pengetahuan sehari-hari. Kesimpulan yang benar adalah yang **pasti** mengikuti premis, bukan yang **mungkin** benar.

**Bentuk kategoris:**

| Premis | Kesimpulan |
|---|---|
| Semua A adalah B. Semua B adalah C. | Semua A adalah C. |
| Semua A adalah B. x adalah A. | x adalah B. |
| Semua A adalah B. x bukan B. | x bukan A. |
| Tidak ada A yang B. x adalah B. | x bukan A. |
| Sebagian A adalah B. Semua B adalah C. | Sebagian A adalah C. |
| Semua A adalah B. Tidak ada B yang C. | Tidak ada A yang C. |

**Jebakan:** dari "Semua A adalah B" dan "x adalah B" **tidak dapat** disimpulkan bahwa x adalah A.`,

  `## Bentuk "jika … maka …"

| Nama | Bentuk | Kesimpulan |
|---|---|---|
| **Modus ponens** | Jika p maka q. p. | q |
| **Modus tollens** | Jika p maka q. Tidak q. | Tidak p |
| **Silogisme (rantai)** | Jika p maka q. Jika q maka r. | Jika p maka r |
| **Disjungsi** | p atau q. Tidak p. | q |

Dua bentuk yang **tidak sah**:

- Jika p maka q. **q.** → tidak dapat disimpulkan p.
- Jika p maka q. **Tidak p.** → tidak dapat disimpulkan tidak q.

**Ekuivalen** dengan "jika p maka q":

- **kontraposisi**: jika tidak q maka tidak p;
- **tidak p atau q**.`,

  `## Ingkaran (negasi)

| Pernyataan | Ingkaran |
|---|---|
| Semua A adalah B | **Ada** (sebagian) A yang **bukan** B |
| Ada A yang B | **Tidak ada** A yang B (semua A bukan B) |
| p dan q | tidak p **atau** tidak q |
| p atau q | tidak p **dan** tidak q |
| Jika p maka q | p **dan** tidak q |

**Contoh:** ingkaran dari "Jika hujan turun, saya membawa payung" adalah "Hujan turun **dan** saya tidak membawa payung". Ingkaran dari "Semua pegawai hadir" adalah "Ada pegawai yang tidak hadir", bukan "Semua pegawai tidak hadir".`,

  `## Ringkasan

- Anggap premis benar; pilih kesimpulan yang pasti.
- Sah: ponens, tollens, rantai, disjungsi. Tidak sah: membenarkan akibat, mengingkari sebab.
- Jika p maka q ≡ jika tidak q maka tidak p ≡ tidak p atau q.
- Ingkaran "jika p maka q" adalah "p dan tidak q"; ingkaran "semua" adalah "ada yang tidak".`,
];

export const CPNS_BAB5: CpnsBab = {
  title: "Bab 5: Verbal I — Sinonim, Antonim, Analogi & Silogisme",
  section: "TIU",
  lessons: [
    {
      title: "5.1 Sinonim, Antonim, dan Analogi",
      blocks: analogi,
      warmup: [
        mc(
          "Sinonim kata KONKRET adalah …",
          "nyata",
          ["abstrak", "kokoh", "padat", "pasti"],
          "Konkret berarti nyata, benar-benar ada. Abstrak adalah lawan katanya.",
          ["Coba dalam kalimat: 'Berikan contoh yang konkret.'", "Kata mana yang bisa menggantikannya tanpa mengubah makna?"]
        ),
        mc(
          "Antonim kata STATIS adalah …",
          "dinamis",
          ["diam", "stabil", "konstan", "pasif"],
          "Statis berarti tetap, tidak bergerak. Lawannya dinamis. Diam, stabil, konstan, dan pasif justru dekat maknanya dengan statis.",
          ["Statis berarti tidak berubah atau tidak bergerak.", "Cari kata yang berarti terus bergerak dan berubah."]
        ),
        mc(
          "MATA : MELIHAT = TELINGA : …",
          "MENDENGAR",
          ["SUARA", "BUNYI", "KEPALA", "ANTING"],
          "Mata adalah alat untuk melihat; telinga adalah alat untuk mendengar. Suara dan bunyi adalah yang didengar, bukan fungsinya.",
          ["Buat kalimat: 'Mata berfungsi untuk …'", "Jawabannya kata kerja, seperti 'melihat'."]
        ),
        mc(
          "BENANG : KAIN = TEPUNG : …",
          "ROTI",
          ["GANDUM", "TERIGU", "MENTEGA", "OVEN"],
          "Kain dibuat dari benang; roti dibuat dari tepung. Gandum adalah bahan tepung, sehingga urutannya terbalik.",
          ["Kalimat hubungannya: 'Kain dibuat dari benang.'", "Jaga urutannya: tepung adalah bahan, cari hasilnya."]
        ),
        mc(
          "MAWAR : BUNGA = MERPATI : …",
          "BURUNG",
          ["SAYAP", "SARANG", "TERBANG", "ELANG"],
          "Mawar adalah salah satu jenis bunga; merpati adalah salah satu jenis burung. Elang juga jenis burung, bukan golongannya.",
          ["Hubungannya: 'Mawar termasuk jenis …'", "Cari golongan yang menaungi merpati."]
        ),
        mc(
          "Sinonim kata NISBI adalah …",
          "relatif",
          ["mutlak", "pasti", "sementara", "sedikit"],
          "Nisbi berarti relatif, tidak mutlak. Mutlak adalah lawan katanya.",
          ["Lawan kata nisbi adalah mutlak.", "Cari kata yang berarti 'tergantung pada sudut pandang'."]
        ),
      ],
      check: [
        mc("Sinonim kata PRAKARSA adalah …", "inisiatif", ["usaha", "rencana", "keputusan", "kegiatan"], "Prakarsa berarti inisiatif, langkah pertama yang diambil atas kemauan sendiri."),
        mc("Sinonim kata MUTAKHIR adalah …", "terbaru", ["terakhir kali", "tercanggih", "terpenting", "tertinggi"], "Mutakhir berarti terbaru atau terkini. 'Terakhir kali' menunjuk waktu kejadian, bukan kebaruan."),
        mc("Sinonim kata SAHIH adalah …", "valid", ["benar-benar", "sehat", "salah", "saksama"], "Sahih berarti sah, benar, atau valid."),
        mc("Sinonim kata AMBIGU adalah …", "bermakna ganda", ["tidak jelas asalnya", "bertele-tele", "berlebihan", "bertentangan"], "Ambigu berarti bermakna lebih dari satu sehingga dapat menimbulkan keraguan."),
        mc("Antonim kata DEFISIT adalah …", "surplus", ["kekurangan", "utang", "anggaran", "seimbang"], "Defisit berarti kekurangan; lawannya surplus (kelebihan). Seimbang bukan lawan langsung."),
        mc("Antonim kata HETEROGEN adalah …", "homogen", ["beragam", "majemuk", "campuran", "bervariasi"], "Heterogen berarti beragam; homogen berarti sejenis."),
        mc("Antonim kata DEDUKTIF adalah …", "induktif", ["reduktif", "konduktif", "produktif", "selektif"], "Penalaran deduktif bergerak dari umum ke khusus; induktif dari khusus ke umum."),
        mc("Antonim kata PROLOG adalah …", "epilog", ["dialog", "monolog", "katalog", "analog"], "Prolog adalah bagian pembuka; epilog adalah bagian penutup."),
        mc("HAKIM : PENGADILAN = GURU : …", "SEKOLAH", ["MURID", "BUKU", "PELAJARAN", "KAPUR"], "Hakim bekerja di pengadilan; guru bekerja di sekolah."),
        mc("LEBAH : MADU = SAPI : …", "SUSU", ["RUMPUT", "KANDANG", "DAGING SAPI", "PETERNAK"], "Lebah menghasilkan madu; sapi menghasilkan susu. Daging adalah bagian tubuhnya, bukan sesuatu yang dihasilkannya terus-menerus."),
        mc("TERMOMETER : SUHU = BAROMETER : …", "TEKANAN UDARA", ["KECEPATAN ANGIN", "KELEMBAPAN", "CURAH HUJAN", "KETINGGIAN"], "Termometer mengukur suhu; barometer mengukur tekanan udara."),
        mc("PILOT : PESAWAT = NAKHODA : …", "KAPAL", ["PELABUHAN", "LAUT", "AWAK", "JANGKAR"], "Pilot mengemudikan pesawat; nakhoda memimpin dan mengemudikan kapal."),
        mc("KEMARAU : KEKERINGAN = HUJAN DERAS : …", "BANJIR", ["AWAN", "PELANGI", "PAYUNG", "PETIR"], "Kemarau panjang menyebabkan kekeringan; hujan deras dapat menyebabkan banjir."),
        mc("DETIK : MENIT = HARI : …", "MINGGU", ["JAM", "TANGGAL", "WAKTU", "KALENDER"], "Menit adalah satuan di atas detik; minggu adalah satuan di atas hari. Jam justru lebih kecil dari hari."),
        mc("PENYAIR : PUISI = KOMPONIS : …", "LAGU", ["PANGGUNG", "PENYANYI", "NADA DASAR", "PIANO"], "Penyair menciptakan puisi; komponis menciptakan lagu."),
      ],
      checkMinutes: 15,
    },
    {
      title: "5.2 Silogisme dan Penarikan Kesimpulan",
      blocks: silogisme,
      warmup: [
        mc(
          "Semua ASN wajib menaati kode etik. Rina adalah ASN. Kesimpulan yang tepat adalah …",
          "Rina wajib menaati kode etik",
          ["Rina belum tentu wajib menaati kode etik", "Semua yang menaati kode etik adalah ASN", "Rina bukan ASN", NO],
          "Bentuk: semua A adalah B; x adalah A; maka x adalah B.",
          ["Anggap kedua premis benar.", "Rina termasuk kelompok yang disebut di premis pertama."]
        ),
        mc(
          "Jika listrik padam, mesin fotokopi tidak menyala. Mesin fotokopi menyala. Kesimpulannya …",
          "Listrik tidak padam",
          ["Listrik padam", "Mesin fotokopi rusak", "Listrik padam sebentar", NO],
          "Modus tollens: jika p maka q; tidak q; maka tidak p. Di sini q adalah 'mesin tidak menyala', dan ingkarannya 'mesin menyala'.",
          ["Bentuknya: jika p maka q; lalu akibatnya tidak terjadi.", "Jika akibat tidak terjadi, apa yang bisa dikatakan tentang sebabnya?"]
        ),
        mc(
          "Semua pegawai yang lulus pelatihan mendapat sertifikat. Sebagian pegawai lulus pelatihan. Kesimpulan yang tepat adalah …",
          "Sebagian pegawai mendapat sertifikat",
          ["Semua pegawai mendapat sertifikat", "Semua yang mendapat sertifikat lulus pelatihan", "Sebagian pegawai tidak lulus pelatihan", "Tidak ada pegawai yang mendapat sertifikat"],
          "Pegawai yang lulus (sebagian) pasti mendapat sertifikat, sehingga sebagian pegawai mendapat sertifikat. 'Sebagian tidak lulus' mungkin benar, tetapi tidak pasti dari premis.",
          ["Kata 'sebagian' terbawa ke kesimpulan.", "Mana yang pasti, bukan yang mungkin?"]
        ),
        mc(
          "Ingkaran dari pernyataan \"Semua peserta hadir tepat waktu\" adalah …",
          "Ada peserta yang tidak hadir tepat waktu",
          ["Semua peserta tidak hadir tepat waktu", "Tidak ada peserta yang hadir tepat waktu", "Sebagian peserta hadir tepat waktu", "Semua peserta terlambat"],
          "Ingkaran 'semua A adalah B' adalah 'ada A yang bukan B'. Cukup satu peserta tidak tepat waktu untuk membuat pernyataan awal salah.",
          ["Berapa peserta yang harus terlambat agar pernyataan itu salah?", "Cukup satu orang."]
        ),
        mc(
          "Jika anggaran disetujui, proyek dimulai bulan Maret. Proyek dimulai bulan Maret. Kesimpulan yang tepat adalah …",
          NO,
          ["Anggaran disetujui", "Anggaran tidak disetujui", "Proyek tidak dimulai bulan Maret", "Anggaran disetujui bulan Maret"],
          "Membenarkan akibat bukan bentuk yang sah: proyek bisa dimulai Maret karena alasan lain. Jadi tidak dapat disimpulkan apa pun tentang anggaran.",
          ["Bentuknya: jika p maka q; q terjadi.", "Apakah q hanya bisa terjadi karena p?"]
        ),
        mc(
          "Jika rajin berlatih, Dani lolos seleksi. Jika lolos seleksi, Dani mewakili daerahnya. Kesimpulannya …",
          "Jika rajin berlatih, Dani mewakili daerahnya",
          ["Jika mewakili daerahnya, Dani rajin berlatih", "Dani rajin berlatih", "Jika tidak rajin berlatih, Dani tidak mewakili daerahnya", "Dani lolos seleksi"],
          "Silogisme rantai: jika p maka q; jika q maka r; maka jika p maka r.",
          ["Hubungkan akibat premis pertama dengan sebab premis kedua.", "Bentuk: p → q → r."]
        ),
      ],
      check: [
        mc(
          "Tidak ada ikan yang bernapas dengan paru-paru. Paus bernapas dengan paru-paru. Kesimpulannya …",
          "Paus bukan ikan",
          ["Paus adalah ikan", "Sebagian ikan bernapas dengan paru-paru", "Semua yang bernapas dengan paru-paru adalah paus", NO],
          "Bentuk: tidak ada A yang B; x adalah B; maka x bukan A."
        ),
        mc(
          "Semua kendaraan dinas wajib uji emisi. Sebagian mobil di parkiran adalah kendaraan dinas. Kesimpulannya …",
          "Sebagian mobil di parkiran wajib uji emisi",
          ["Semua mobil di parkiran wajib uji emisi", "Semua kendaraan yang wajib uji emisi ada di parkiran", "Sebagian mobil di parkiran tidak wajib uji emisi", NO],
          "Mobil dinas di parkiran (sebagian) pasti wajib uji emisi. Bahwa sisanya tidak wajib tidak dapat dipastikan."
        ),
        mc(
          "Jika hujan turun, halaman kantor basah. Hujan tidak turun. Kesimpulannya …",
          NO,
          ["Halaman kantor tidak basah", "Halaman kantor basah", "Hujan akan turun", "Halaman kantor kering karena tidak hujan"],
          "Mengingkari sebab bukan bentuk yang sah: halaman bisa basah karena disiram. Tidak ada kesimpulan pasti."
        ),
        mc(
          "Pernyataan yang setara dengan \"Jika nilai peserta di atas 80, peserta lulus\" adalah …",
          "Jika peserta tidak lulus, nilainya tidak di atas 80",
          ["Jika peserta lulus, nilainya di atas 80", "Jika nilai peserta tidak di atas 80, peserta tidak lulus", "Nilai peserta di atas 80 dan peserta lulus", "Peserta lulus atau nilainya di atas 80"],
          "Kontraposisi (jika tidak q maka tidak p) setara dengan pernyataan awal. Konvers dan invers tidak setara."
        ),
        mc(
          "Ingkaran dari \"Jika hari hujan, saya membawa payung\" adalah …",
          "Hari hujan dan saya tidak membawa payung",
          ["Jika hari tidak hujan, saya tidak membawa payung", "Hari tidak hujan dan saya membawa payung", "Jika saya membawa payung, hari hujan", "Hari tidak hujan atau saya membawa payung"],
          "Ingkaran 'jika p maka q' adalah 'p dan tidak q'. Pilihan terakhir justru setara dengan pernyataan awal."
        ),
        mc(
          "Ingkaran dari \"Ada dokumen yang belum ditandatangani\" adalah …",
          "Semua dokumen sudah ditandatangani",
          ["Ada dokumen yang sudah ditandatangani", "Semua dokumen belum ditandatangani", "Sebagian dokumen sudah ditandatangani", "Tidak ada dokumen"],
          "Ingkaran 'ada A yang tidak B' adalah 'semua A adalah B'."
        ),
        mc(
          "Beberapa pegawai suka membaca. Semua yang suka membaca berwawasan luas. Kesimpulannya …",
          "Beberapa pegawai berwawasan luas",
          ["Semua pegawai berwawasan luas", "Semua yang berwawasan luas suka membaca", "Beberapa pegawai tidak berwawasan luas", NO],
          "Pegawai yang suka membaca pasti berwawasan luas, jadi minimal beberapa pegawai berwawasan luas."
        ),
        mc(
          "Semua pelamar formasi ini lulusan S1. Tidak ada lulusan S1 yang berusia di bawah 20 tahun. Kesimpulannya …",
          "Tidak ada pelamar formasi ini yang berusia di bawah 20 tahun",
          ["Semua yang berusia di atas 20 tahun adalah pelamar", "Sebagian pelamar berusia di bawah 20 tahun", "Semua lulusan S1 melamar formasi ini", NO],
          "Bentuk: semua A adalah B; tidak ada B yang C; maka tidak ada A yang C."
        ),
        mc(
          "Rapat koordinasi diadakan hari Senin atau Selasa. Rapat tidak diadakan hari Senin. Kesimpulannya …",
          "Rapat diadakan hari Selasa",
          ["Rapat ditunda", "Rapat diadakan hari Senin dan Selasa", "Rapat tidak diadakan hari Selasa", NO],
          "Disjungsi: p atau q; tidak p; maka q."
        ),
        mc(
          "Semua peserta yang terlambat tidak boleh masuk ruang ujian. Dodi boleh masuk ruang ujian. Kesimpulannya …",
          "Dodi tidak terlambat",
          ["Dodi terlambat", "Dodi bukan peserta", "Dodi datang paling awal", NO],
          "Jika terlambat maka tidak boleh masuk. Dodi boleh masuk (tidak q), sehingga Dodi tidak terlambat (tidak p). Bahwa ia paling awal tidak dapat dipastikan."
        ),
        mc(
          "Jika harga BBM naik, ongkos angkutan naik. Jika ongkos angkutan naik, harga sayur naik. Harga sayur tidak naik. Kesimpulannya …",
          "Harga BBM tidak naik",
          ["Harga BBM naik", "Ongkos angkutan naik", "Harga sayur akan naik", NO],
          "Rantai: BBM naik → ongkos naik → sayur naik. Akibat akhir tidak terjadi, maka sebab pertama tidak terjadi (modus tollens)."
        ),
        mc(
          "Sebagian pegawai berkacamata. Semua pegawai mengikuti apel pagi. Kesimpulan yang pasti benar adalah …",
          "Sebagian yang mengikuti apel pagi berkacamata",
          ["Semua yang mengikuti apel pagi berkacamata", "Semua yang berkacamata mengikuti apel pagi", "Sebagian pegawai tidak mengikuti apel pagi", "Tidak ada yang berkacamata di apel pagi"],
          "Pegawai berkacamata termasuk pegawai, sehingga mereka ikut apel; maka ada peserta apel yang berkacamata. Orang berkacamata yang bukan pegawai belum tentu ikut apel."
        ),
        mc(
          "Pernyataan \"Jika jalan macet, saya berangkat lebih pagi\" setara dengan …",
          "Jalan tidak macet atau saya berangkat lebih pagi",
          ["Jalan macet dan saya berangkat lebih pagi", "Jika saya berangkat lebih pagi, jalan macet", "Jalan macet atau saya tidak berangkat lebih pagi", "Jika jalan tidak macet, saya tidak berangkat lebih pagi"],
          "Jika p maka q setara dengan tidak p atau q."
        ),
        mc(
          "Semua kucing adalah hewan. Semua hewan membutuhkan makanan. Tom membutuhkan makanan. Kesimpulan yang tepat adalah …",
          "Tom belum tentu kucing",
          ["Tom pasti kucing", "Tom pasti hewan", "Tom pasti bukan hewan", "Semua yang membutuhkan makanan adalah kucing"],
          "Dari 'semua A adalah B' dan 'x adalah B' tidak dapat disimpulkan x adalah A. Tom membutuhkan makanan, tetapi belum tentu hewan, apalagi kucing."
        ),
        mc(
          "Ingkaran dari \"Pegawai itu disiplin dan jujur\" adalah …",
          "Pegawai itu tidak disiplin atau tidak jujur",
          ["Pegawai itu tidak disiplin dan tidak jujur", "Pegawai itu disiplin atau jujur", "Pegawai itu tidak disiplin tetapi jujur", "Pegawai itu jujur tetapi tidak disiplin"],
          "Ingkaran 'p dan q' adalah 'tidak p atau tidak q'. Pernyataan awal salah jika salah satu sifat saja tidak terpenuhi."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 5 — Sinonim, Antonim, Analogi & Silogisme",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TIU", [
        mc("Sinonim kata EVALUASI adalah …", "penilaian", ["perencanaan", "pelaksanaan", "pengawasan", "perbaikan"], "Evaluasi berarti penilaian."),
        mc("Sinonim kata KENDALA adalah …", "hambatan", ["keadaan", "tujuan", "tekanan", "kesulitan keuangan"], "Kendala berarti hambatan atau faktor yang membatasi."),
        mc("Sinonim kata ABSURD adalah …", "tidak masuk akal", ["sangat sulit", "tidak jelas", "berlebihan", "mustahil dilakukan dengan cepat"], "Absurd berarti tidak masuk akal atau mustahil."),
        mc("Sinonim kata ADILUHUNG adalah …", "bernilai tinggi", ["sangat tua", "sangat adil", "turun-temurun", "agung dan megah"], "Adiluhung berarti bermutu tinggi atau bernilai luhur (biasanya tentang budaya)."),
        mc("Antonim kata MUTLAK adalah …", "nisbi", ["pasti", "absolut", "tunggal", "abadi"], "Mutlak berarti tidak terbatas atau absolut; lawannya nisbi (relatif)."),
        mc("Antonim kata EKSKLUSIF adalah …", "inklusif", ["khusus", "mewah", "terbatas", "istimewa"], "Eksklusif berarti terpisah atau khusus untuk kalangan tertentu; inklusif berarti terbuka untuk semua."),
        mc("Antonim kata MAYORITAS adalah …", "minoritas", ["prioritas", "kualitas", "otoritas", "solidaritas"], "Mayoritas berarti jumlah terbanyak; minoritas jumlah yang lebih sedikit."),
        mc("Antonim kata VERTIKAL adalah …", "horizontal", ["diagonal", "tegak", "lurus", "sejajar"], "Vertikal berarti tegak lurus; horizontal berarti mendatar."),
        mc("KUAS : PELUKIS = GERGAJI : …", "TUKANG KAYU", ["KAYU", "PAPAN", "MEBEL", "BENGKEL"], "Kuas adalah alat kerja pelukis; gergaji adalah alat kerja tukang kayu."),
        mc("DOKTER GIGI : GIGI = DOKTER MATA : …", "MATA", ["KACAMATA", "RUMAH SAKIT", "PASIEN", "OBAT TETES"], "Dokter gigi menangani gigi; dokter mata menangani mata."),
        mc("PADI : BERAS = KEDELAI : …", "TAHU", ["SAWAH", "PETANI", "PANEN", "BIJI"], "Padi diolah menjadi beras; kedelai diolah menjadi tahu."),
        mc("HANGAT : PANAS = SEJUK : …", "DINGIN", ["SEGAR", "BEKU", "SALJU", "HUJAN"], "Hangat adalah tingkat lebih rendah dari panas; sejuk adalah tingkat lebih rendah dari dingin."),
        mc("SEPATU : KAKI = TOPI : …", "KEPALA", ["RAMBUT", "PAYUNG", "KAOS KAKI", "MATAHARI"], "Sepatu dipakai di kaki; topi dipakai di kepala."),
        mc(
          "Pasangan kata yang hubungannya sama dengan JARUM : MENJAHIT adalah …",
          "PENA : MENULIS",
          ["BENANG : KAIN", "BUKU : MEMBACA", "MEJA : KURSI", "GUNTING : KAIN"],
          "Jarum adalah alat untuk menjahit; pena adalah alat untuk menulis. Buku adalah yang dibaca, bukan alat untuk membaca."
        ),
        mc(
          "Pasangan kata yang hubungannya sama dengan GURU : MENGAJAR adalah …",
          "PETANI : BERCOCOK TANAM",
          ["MURID : SEKOLAH", "POLISI : PENJAHAT", "SOPIR : MOBIL", "DOKTER : OBAT"],
          "Hubungannya profesi dan kegiatan utamanya. Petani bekerja dengan bercocok tanam."
        ),
        mc(
          "Semua pemenang lomba inovasi mendapat penghargaan. Lina tidak mendapat penghargaan. Kesimpulannya …",
          "Lina bukan pemenang lomba inovasi",
          ["Lina pemenang lomba inovasi", "Lina tidak mengikuti lomba inovasi", "Lina mendapat hadiah lain", NO],
          "Bentuk: semua A adalah B; x bukan B; maka x bukan A. Apakah Lina ikut lomba tidak dapat dipastikan."
        ),
        mc(
          "Jika laporan terlambat, tunjangan dipotong. Laporan Budi tidak terlambat. Kesimpulannya …",
          NO,
          ["Tunjangan Budi tidak dipotong", "Tunjangan Budi dipotong", "Budi selalu tepat waktu", "Tunjangan Budi naik"],
          "Mengingkari sebab tidak sah: tunjangan bisa dipotong karena alasan lain. Tidak ada kesimpulan pasti."
        ),
        mc(
          "Semua aplikasi pemerintah wajib lolos uji keamanan. Aplikasi X lolos uji keamanan. Kesimpulannya …",
          "Aplikasi X belum tentu aplikasi pemerintah",
          ["Aplikasi X pasti aplikasi pemerintah", "Aplikasi X pasti bukan aplikasi pemerintah", "Semua aplikasi yang lolos uji adalah aplikasi pemerintah", "Aplikasi X tidak aman"],
          "Dari 'semua A adalah B' dan 'x adalah B' tidak dapat disimpulkan x adalah A."
        ),
        mc(
          "Jika pegawai mengikuti pelatihan, kinerjanya meningkat. Jika kinerjanya meningkat, ia mendapat promosi. Rudi tidak mendapat promosi. Kesimpulannya …",
          "Rudi tidak mengikuti pelatihan",
          ["Rudi mengikuti pelatihan", "Kinerja Rudi meningkat", "Rudi akan mendapat promosi tahun depan", NO],
          "Rantai: pelatihan → kinerja naik → promosi. Tidak promosi, maka tidak pelatihan (modus tollens pada rantai)."
        ),
        mc(
          "Ingkaran dari \"Semua kantor membuka layanan daring\" adalah …",
          "Ada kantor yang tidak membuka layanan daring",
          ["Semua kantor tidak membuka layanan daring", "Tidak ada kantor yang membuka layanan daring", "Ada kantor yang membuka layanan daring", "Sebagian besar kantor membuka layanan daring"],
          "Ingkaran 'semua A adalah B' adalah 'ada A yang bukan B'."
        ),
        mc(
          "Ingkaran dari \"Rapat dimulai pukul 09.00 atau pukul 10.00\" adalah …",
          "Rapat tidak dimulai pukul 09.00 dan tidak dimulai pukul 10.00",
          ["Rapat tidak dimulai pukul 09.00 atau tidak dimulai pukul 10.00", "Rapat dimulai pukul 09.00 dan pukul 10.00", "Rapat dimulai pukul 11.00", "Rapat dibatalkan"],
          "Ingkaran 'p atau q' adalah 'tidak p dan tidak q'. Pukul 11.00 hanya satu kemungkinan, bukan ingkarannya."
        ),
        mc(
          "Pernyataan yang setara dengan \"Jika saldo cukup, transaksi berhasil\" adalah …",
          "Jika transaksi tidak berhasil, saldo tidak cukup",
          ["Jika transaksi berhasil, saldo cukup", "Jika saldo tidak cukup, transaksi tidak berhasil", "Saldo cukup dan transaksi tidak berhasil", "Saldo tidak cukup dan transaksi berhasil"],
          "Kontraposisi setara dengan pernyataan awal. Pernyataan 'saldo cukup dan transaksi tidak berhasil' adalah ingkarannya."
        ),
        mc(
          "Sebagian peserta seleksi berasal dari luar daerah. Semua peserta seleksi mengikuti tes kesehatan. Kesimpulan yang pasti benar adalah …",
          "Sebagian yang mengikuti tes kesehatan berasal dari luar daerah",
          ["Semua yang berasal dari luar daerah mengikuti tes kesehatan", "Semua yang mengikuti tes kesehatan berasal dari luar daerah", "Sebagian peserta seleksi tidak mengikuti tes kesehatan", "Tidak ada peserta dari luar daerah yang mengikuti tes kesehatan"],
          "Peserta dari luar daerah adalah peserta, sehingga mereka ikut tes kesehatan. Orang luar daerah yang bukan peserta belum tentu ikut tes."
        ),
        mc(
          "Pelatihan diadakan di Bandung atau di Yogyakarta. Jika diadakan di Bandung, peserta berangkat dengan kereta. Peserta tidak berangkat dengan kereta. Kesimpulannya …",
          "Pelatihan diadakan di Yogyakarta",
          ["Pelatihan diadakan di Bandung", "Pelatihan dibatalkan", "Peserta berangkat dengan pesawat", NO],
          "Tidak naik kereta → bukan di Bandung (modus tollens). Bandung atau Yogyakarta, bukan Bandung → Yogyakarta (disjungsi)."
        ),
        mc(
          "Tidak ada pegawai kontrak yang mendapat tunjangan jabatan. Semua kepala seksi mendapat tunjangan jabatan. Kesimpulannya …",
          "Tidak ada kepala seksi yang berstatus pegawai kontrak",
          ["Semua pegawai kontrak adalah kepala seksi", "Sebagian kepala seksi berstatus pegawai kontrak", "Semua yang mendapat tunjangan jabatan adalah kepala seksi", NO],
          "Kepala seksi mendapat tunjangan jabatan; pegawai kontrak tidak pernah mendapatkannya. Maka tak ada kepala seksi yang pegawai kontrak."
        ),
      ]),
    },
    ...BAB5_PAKET,
  ],
};
