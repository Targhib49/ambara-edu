/**
 * CPNS course, Bab 13: Simulasi SKD. One lesson on reading a tryout score,
 * then full tryouts in the real format: 30 TWK, 35 TIU, 45 TKP, 100 minutes,
 * pass lines 65 / 80 / 166 per subtest. Tryout 1 is here; tryouts 2–6 live in
 * cpns-tryoutN.ts and follow the same blueprint (see docs/cpns-course-proposal.md).
 *
 * Blueprint of a tryout:
 * - TWK 30: Pancasila 5, UUD 1945 & lembaga negara 9, NKRI & wawasan
 *   nusantara 4, sejarah kebangsaan 3, bahasa negara 3, nasionalisme /
 *   integritas / bela negara (kasus) 6.
 * - TIU 35: verbal 10 (analogi 4, silogisme 3, analitis 3), numerik 15
 *   (berhitung 4, deret 4, perbandingan kuantitatif 3, soal cerita 4),
 *   figural 10 (series 6, analogy 2, odd-one-out 2).
 * - TKP 45: pelayanan publik 8, jejaring kerja 7, sosial budaya 8, TIK 7,
 *   profesionalisme 8, anti-radikalisme 7.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { fig, mc, num, qc, rp, tag, tkp, type CpnsBab } from "./cpns-types";
import { TRYOUT2 } from "./cpns-tryout2";
import { TRYOUT3 } from "./cpns-tryout3";
import { TRYOUT4 } from "./cpns-tryout4";
import { TRYOUT5 } from "./cpns-tryout5";
import { TRYOUT6 } from "./cpns-tryout6";
import { TRYOUT7 } from "./cpns-tryout7";
import { TRYOUT8 } from "./cpns-tryout8";
import { TRYOUT9 } from "./cpns-tryout9";
import { TRYOUT10 } from "./cpns-tryout10";

const membacaNilai = [
  `## Tryout di Bab ini

Setiap tryout mengikuti format SKD: **110 soal** (30 TWK, 35 TIU, 45 TKP) dalam **100 menit**, lima pilihan per soal. Soal dikelompokkan per subtes dalam urutan TWK → TIU → TKP, dan di dalam setiap subtes urutannya diacak. Kamu bebas pindah soal selama waktu masih ada.

Setelah selesai, hasilmu menampilkan:

- nilai **TWK** (dari 150), **TIU** (dari 175), dan **TKP** (dari 225);
- **ambang batas** tiap subtes (65 / 80 / 166) dengan tanda ✓ atau ✕;
- **nilai total** dari 550;
- pembahasan setiap soal, dan untuk TKP, nilai kelima responsnya.

Setiap tryout boleh dikerjakan **dua kali**. Kerjakan percobaan pertama seperti ujian sungguhan: sekali duduk, tanpa membuka catatan.`,

  `## Cara membaca hasilnya

| Hasil | Artinya | Fokus berikutnya |
|---|---|---|
| Satu subtes ✕, total tinggi | Ada satu kelemahan yang menggugurkan | Ulangi Bab subtes itu sebelum tryout berikutnya |
| Semua ✓, total < 400 | Lolos batas, tetapi peringkat mungkin kurang | Tambah kecepatan di TIU dan ketelitian di TKP |
| Semua ✓, total ≥ 420 | Posisi aman di banyak formasi | Pertahankan dengan satu tryout per minggu |
| TKP < 166 | Banyak memilih respons bernilai 3 | Baca ulang pola nilai TKP di Bab 10–12 |

Angka 400 dan 420 hanya patokan kasar. Persaingan berbeda di setiap formasi; lihat nilai terakhir yang lolos SKB di formasi yang kamu incar jika instansi mengumumkannya.

**Setelah tryout**, buka bagian "Perlu ditinjau" pada hasilmu. Untuk setiap soal yang salah, tanyakan: apakah saya **tidak tahu**, **salah hitung**, atau **kehabisan waktu**? Ketiganya butuh obat yang berbeda: belajar ulang materi, latihan ketelitian, atau latihan kecepatan di Playground.`,
];

// ------------------------------------------------------------ figural items

const arrow = (angle: number): Shape[] => [{ t: "arrow", angle }];
const poly = (n: number, fill = false): Shape[] => [{ t: "poly", n, fill }];
const dots = (count: number): Shape[] => [{ t: "dots", count }];
const corner = (c: 0 | 1 | 2 | 3, fill = true): Shape[] => [{ t: "corner", corner: c, fill }];
const arrowCorner = (angle: number, c: 0 | 1 | 2 | 3): Shape[] => [{ t: "arrow", angle }, { t: "corner", corner: c }];
/** A large outer shape with a small one inside: n = 0 means a circle. */
const nested = (outer: number, inner: number): Shape[] => [
  outer === 0 ? { t: "circle", r: 38 } : { t: "poly", n: outer, r: outer === 3 ? 44 : 40, at: [50, outer === 3 ? 58 : 50] },
  inner === 0 ? { t: "circle", r: 11, at: [50, 56] } : { t: "poly", n: inner, r: 13, at: [50, 56] },
];

const SERIES = "Perhatikan pola gambar di bawah. Gambar yang tepat untuk menggantikan tanda tanya adalah …";
const ANALOGY = "Perhatikan hubungan gambar di bawah. Gambar yang tepat untuk menggantikan tanda tanya adalah …";
const ODD = "Empat dari lima gambar berikut mengikuti aturan yang sama. Gambar yang tidak sekelompok adalah …";

const figural = [
  fig(
    SERIES,
    stripFile([arrow(0), arrow(45), arrow(90), arrow(135)]),
    cellFile(arrow(180)),
    [cellFile(arrow(225)), cellFile(arrow(135)), cellFile(arrow(270)), cellFile(arrow(0))],
    "Panah berputar 45° searah jarum jam setiap langkah: 0°, 45°, 90°, 135°, jadi berikutnya 180° (menunjuk ke bawah)."
  ),
  fig(
    SERIES,
    stripFile([poly(3), poly(4), poly(5), poly(6)]),
    cellFile(poly(7)),
    [cellFile(poly(8)), cellFile(poly(6)), cellFile(poly(5)), cellFile([{ t: "circle" }])],
    "Banyak sisi bertambah satu setiap langkah: segitiga, segi empat, segi lima, segi enam, jadi berikutnya segi tujuh."
  ),
  fig(
    SERIES,
    stripFile([dots(1), dots(3), dots(5), dots(7)]),
    cellFile(dots(9)),
    [cellFile(dots(8)), cellFile(dots(10)), cellFile(dots(11)), cellFile(dots(6))],
    "Banyak titik bertambah 2 setiap langkah: 1, 3, 5, 7, jadi berikutnya 9."
  ),
  fig(
    SERIES,
    stripFile([poly(3, true), poly(3), poly(4, true), poly(4), poly(5, true)]),
    cellFile(poly(5)),
    [cellFile(poly(5, true)), cellFile(poly(6)), cellFile(poly(4)), cellFile(poly(6, true))],
    "Setiap bangun muncul dua kali, pertama berisi lalu kosong, dan banyak sisinya bertambah satu. Setelah segi lima berisi datang segi lima kosong."
  ),
  fig(
    SERIES,
    stripFile([corner(0), corner(1), corner(2), corner(3)]),
    cellFile(corner(0)),
    [cellFile(corner(1)), cellFile(corner(2)), cellFile(corner(3)), cellFile(corner(0, false))],
    "Kotak kecil berpindah sudut searah jarum jam: kiri atas, kanan atas, kanan bawah, kiri bawah, lalu kembali ke kiri atas (tetap berisi)."
  ),
  fig(
    SERIES,
    stripFile([arrowCorner(0, 0), arrowCorner(90, 3), arrowCorner(180, 2), arrowCorner(270, 1)]),
    cellFile(arrowCorner(0, 0)),
    [cellFile(arrowCorner(0, 1)), cellFile(arrowCorner(90, 0)), cellFile(arrowCorner(270, 0)), cellFile(arrowCorner(180, 0))],
    "Dua aturan sekaligus: panah berputar 90° searah jarum jam, dan kotak kecil berpindah sudut berlawanan arah jarum jam. Langkah berikutnya: panah kembali ke atas dan kotak kembali ke kiri atas."
  ),
  fig(
    ANALOGY,
    stripFile([nested(4, 0), nested(0, 4), nested(3, 0)], { gaps: [":", "=", ":"] }),
    cellFile(nested(0, 3)),
    [cellFile(nested(3, 0)), cellFile(nested(0, 4)), cellFile(nested(4, 3)), cellFile(nested(3, 3))],
    "Bangun luar dan bangun dalam bertukar tempat: persegi berisi lingkaran menjadi lingkaran berisi persegi. Maka segitiga berisi lingkaran menjadi lingkaran berisi segitiga."
  ),
  fig(
    ANALOGY,
    stripFile([poly(4), poly(4, true), poly(6)], { gaps: [":", "=", ":"] }),
    cellFile(poly(6, true)),
    [cellFile(poly(6)), cellFile(poly(5, true)), cellFile(poly(4, true)), cellFile([{ t: "circle", fill: true }])],
    "Bangun yang sama berubah dari kosong menjadi berisi. Maka segi enam kosong menjadi segi enam berisi."
  ),
  fig(
    ODD,
    null,
    cellFile(poly(4)),
    [cellFile(poly(3)), cellFile(poly(5)), cellFile(poly(7)), cellFile([{ t: "poly", n: 3, rot: 180 }])],
    "Empat gambar adalah bangun dengan banyak sisi ganjil (3, 5, 7, dan segitiga terbalik). Persegi punya 4 sisi, jadi tidak sekelompok."
  ),
  fig(
    ODD,
    null,
    cellFile(dots(5)),
    [cellFile(dots(2)), cellFile(dots(4)), cellFile(dots(6)), cellFile(dots(8))],
    "Empat gambar memuat titik berjumlah genap (2, 4, 6, 8). Gambar dengan 5 titik tidak sekelompok."
  ),
];

export const CPNS_BAB13: CpnsBab = {
  title: "Bab 13: Simulasi SKD",
  lessons: [{ title: "13.1 Membaca Nilai Tryout", blocks: membacaNilai, warmup: [], check: [] }],
  tests: [
    {
      title: "Tryout SKD 1",
      minutes: 100,
      maxAttempts: 2,
      passMin: { TWK: 65, TIU: 80, TKP: 166 },
      questions: [
        // ------------------------------------------------------------ TWK 30
        ...tag("TWK", [
          // Pancasila 5
          mc(
            "Piagam Jakarta dirumuskan Panitia Sembilan di antara dua masa sidang BPUPKI. Naskah itu kemudian menjadi dasar bagi …",
            "Pembukaan UUD 1945",
            ["Batang Tubuh UUD 1945", "Teks Proklamasi", "Maklumat Wakil Presiden No. X", "UUDS 1950"],
            "Piagam Jakarta adalah rancangan pembukaan UUD. Setelah perubahan sila pertama, naskah itu menjadi Pembukaan UUD 1945."
          ),
          mc(
            "Seorang lurah membagikan bantuan sosial menurut data warga yang paling membutuhkan, bukan menurut kedekatan dengan dirinya. Ini paling mencerminkan sila …",
            "kelima",
            ["kedua", "ketiga", "keempat", "pertama"],
            "Pembagian yang adil menurut kebutuhan adalah wujud keadilan sosial bagi seluruh rakyat Indonesia."
          ),
          mc(
            "Makna Pancasila sebagai dasar negara (philosophische grondslag) adalah …",
            "Pancasila menjadi landasan dan pedoman dalam menyelenggarakan negara",
            [
              "Pancasila menjadi pengganti undang-undang dasar",
              "Pancasila hanya menjadi semboyan persatuan",
              "Pancasila mengatur tata cara ibadah warga",
              "Pancasila berlaku sampai ada ideologi yang lebih baik",
            ],
            "Sebagai dasar negara, Pancasila adalah landasan filosofis penyelenggaraan negara dan sumber segala sumber hukum."
          ),
          mc(
            "Keberatan atas tujuh kata dalam sila pertama Piagam Jakarta disampaikan oleh wakil-wakil dari …",
            "Indonesia bagian timur",
            ["Sumatra bagian utara", "Jawa bagian barat", "golongan pemuda Menteng 31", "perwakilan pemerintah Jepang"],
            "Keberatan datang dari wakil-wakil Indonesia bagian timur dan disampaikan kepada Hatta pada 17 Agustus 1945 sore."
          ),
          mc(
            "Sikap yang sesuai dengan sila kedua Pancasila dalam kehidupan bernegara adalah …",
            "menghormati hak asasi setiap orang tanpa membedakan suku, agama, dan status sosial",
            [
              "mengutamakan kepentingan kelompok sendiri",
              "memaksakan hasil musyawarah kepada pihak yang tidak hadir",
              "menolak kerja sama dengan bangsa lain",
              "menghukum pelaku kejahatan tanpa proses pengadilan",
            ],
            "Sila kedua menuntut pengakuan atas martabat dan hak setiap manusia secara adil. Menghukum tanpa pengadilan justru melanggarnya."
          ),
          // UUD 1945 & lembaga negara 9
          mc(
            "Menurut UUD NRI Tahun 1945 Pasal 1 ayat (2), kedaulatan berada di tangan rakyat dan dilaksanakan …",
            "menurut Undang-Undang Dasar",
            ["sepenuhnya oleh MPR", "oleh Presiden", "oleh DPR dan DPD", "melalui partai politik"],
            "Setelah amendemen, Pasal 1 ayat (2) berbunyi: Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar. Sebelum amendemen, kedaulatan dilakukan sepenuhnya oleh MPR."
          ),
          mc(
            "UUD 1945 diamendemen sebanyak …",
            "empat kali, pada 1999 sampai 2002",
            ["tiga kali, pada 1999 sampai 2001", "lima kali, pada 1998 sampai 2002", "dua kali, pada 1999 dan 2000", "empat kali, pada 2000 sampai 2003"],
            "MPR melakukan empat kali perubahan: 1999, 2000, 2001, dan 2002."
          ),
          mc(
            "Menurut UUD NRI Tahun 1945, ketentuan yang tidak dapat dilakukan perubahan adalah …",
            "bentuk Negara Kesatuan Republik Indonesia",
            ["jumlah anggota DPR", "masa jabatan presiden", "susunan Mahkamah Agung", "jumlah provinsi"],
            "Pasal 37 ayat (5): Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan."
          ),
          mc(
            "Presiden dan Wakil Presiden memegang jabatan selama lima tahun dan sesudahnya …",
            "dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan",
            ["dapat dipilih kembali tanpa batas", "tidak dapat dipilih kembali", "dapat dipilih kembali dua kali lagi", "dipilih kembali oleh MPR"],
            "Pasal 7 UUD NRI Tahun 1945 membatasi masa jabatan presiden dan wakil presiden menjadi paling lama dua periode."
          ),
          mc(
            "Lembaga yang berwenang menguji undang-undang terhadap UUD adalah …",
            "Mahkamah Konstitusi",
            ["Mahkamah Agung", "Komisi Yudisial", "MPR", "DPR"],
            "Pasal 24C ayat (1): MK berwenang mengadili pada tingkat pertama dan terakhir untuk menguji undang-undang terhadap UUD. MA menguji peraturan di bawah undang-undang terhadap undang-undang."
          ),
          mc(
            "Lembaga yang berwenang mengusulkan pengangkatan hakim agung adalah …",
            "Komisi Yudisial",
            ["Mahkamah Konstitusi", "Presiden", "DPD", "Badan Pemeriksa Keuangan"],
            "Pasal 24B ayat (1): Komisi Yudisial bersifat mandiri dan berwenang mengusulkan pengangkatan hakim agung."
          ),
          mc(
            "Pemeriksaan atas pengelolaan dan tanggung jawab keuangan negara dilakukan oleh …",
            "Badan Pemeriksa Keuangan",
            ["Kementerian Keuangan", "Bank Indonesia", "Komisi Pemberantasan Korupsi", "DPR"],
            "Pasal 23E ayat (1): untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan yang bebas dan mandiri."
          ),
          mc(
            "Menurut UUD NRI Tahun 1945 Pasal 31 ayat (4), anggaran pendidikan diprioritaskan sekurang-kurangnya …",
            "20% dari APBN dan APBD",
            ["10% dari APBN", "25% dari APBN dan APBD", "15% dari APBD", "30% dari APBN"],
            "Negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta dari APBD."
          ),
          mc(
            "Pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali. Ketentuan ini tercantum dalam UUD NRI Tahun 1945 …",
            "Pasal 22E ayat (1)",
            ["Pasal 6A ayat (1)", "Pasal 1 ayat (2)", "Pasal 28D ayat (3)", "Pasal 19 ayat (1)"],
            "Pasal 22E ayat (1) memuat asas pemilu LUBER JURDIL. Pasal 6A ayat (1) tentang pemilihan presiden secara langsung."
          ),
          // NKRI & wawasan nusantara 4
          mc(
            "Deklarasi Djuanda 13 Desember 1957 penting bagi Indonesia karena …",
            "menyatakan laut di antara pulau-pulau Indonesia sebagai bagian dari wilayah negara",
            ["menetapkan batas darat dengan Malaysia", "mengakhiri konfrontasi dengan Belanda", "membentuk ASEAN", "menetapkan ibu kota negara"],
            "Deklarasi Djuanda melahirkan konsep negara kepulauan (wawasan nusantara), yang kemudian diakui dalam UNCLOS 1982. Tanggal 13 Desember diperingati sebagai Hari Nusantara."
          ),
          mc(
            "Menurut UUD NRI Tahun 1945 Pasal 25A, Indonesia adalah …",
            "negara kepulauan yang berciri nusantara",
            ["negara federal yang berbentuk republik", "negara maritim dengan wilayah darat terbatas", "negara agraris yang berdaulat", "negara serikat dengan banyak pulau"],
            "Pasal 25A: NKRI adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang."
          ),
          mc(
            "Wawasan nusantara memandang wilayah Indonesia sebagai …",
            "satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan",
            ["kumpulan pulau yang masing-masing berdiri sendiri", "wilayah darat yang dipisahkan oleh laut", "bagian dari kawasan Asia Tenggara saja", "wilayah yang dibagi menurut suku bangsa"],
            "Wawasan nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan utuh."
          ),
          mc(
            "Menurut UUD NRI Tahun 1945 Pasal 18 ayat (1), Negara Kesatuan Republik Indonesia dibagi atas …",
            "daerah-daerah provinsi, dan daerah provinsi itu dibagi atas kabupaten dan kota",
            ["negara-negara bagian", "wilayah adat yang otonom penuh", "kecamatan dan desa", "daerah istimewa saja"],
            "Pasal 18 ayat (1): NKRI dibagi atas daerah-daerah provinsi dan daerah provinsi itu dibagi atas kabupaten dan kota."
          ),
          // Sejarah kebangsaan 3
          mc(
            "Organisasi Budi Utomo yang berdiri pada 20 Mei 1908 menjadi tonggak …",
            "Hari Kebangkitan Nasional",
            ["Hari Sumpah Pemuda", "Hari Pahlawan", "Hari Kesaktian Pancasila", "Hari Pendidikan Nasional"],
            "Berdirinya Budi Utomo pada 20 Mei 1908 diperingati sebagai Hari Kebangkitan Nasional."
          ),
          mc(
            "Ikrar Sumpah Pemuda pada 28 Oktober 1928 berisi pengakuan …",
            "satu tanah air, satu bangsa, dan menjunjung bahasa persatuan, bahasa Indonesia",
            [
              "satu tanah air, satu bangsa, dan satu agama",
              "satu bangsa, satu negara, dan satu pemerintahan",
              "satu tanah air, satu bahasa, dan satu budaya",
              "satu bangsa, satu ideologi, dan satu bahasa daerah",
            ],
            "Sumpah Pemuda lahir dari Kongres Pemuda II dan memuat tiga ikrar: bertumpah darah yang satu, berbangsa yang satu, dan menjunjung bahasa persatuan, bahasa Indonesia."
          ),
          mc(
            "Teks proklamasi kemerdekaan dirumuskan pada malam 16–17 Agustus 1945 di rumah …",
            "Laksamana Tadashi Maeda",
            ["Ir. Soekarno di Pegangsaan Timur 56", "Drs. Mohammad Hatta", "Achmad Soebardjo", "Djiauw Kie Siong di Rengasdengklok"],
            "Teks proklamasi dirumuskan di rumah Laksamana Maeda (kini Museum Perumusan Naskah Proklamasi), lalu dibacakan di Jalan Pegangsaan Timur 56."
          ),
          // Bahasa negara 3
          mc(
            "Kata yang baku menurut KBBI adalah …",
            "risiko",
            ["resiko", "resikoh", "risico", "rizeko"],
            "Bentuk baku adalah risiko. Bentuk resiko tidak baku."
          ),
          mc(
            "Penulisan yang semuanya baku terdapat pada …",
            "apotek, praktik, izin, aktivitas",
            ["apotik, praktek, ijin, aktifitas", "apotek, praktek, izin, aktifitas", "apotik, praktik, ijin, aktivitas", "apotek, praktik, ijin, aktifitas"],
            "Bentuk baku: apotek, praktik, izin, aktivitas."
          ),
          mc(
            "Menurut UU No. 24 Tahun 2009, Bahasa Indonesia wajib digunakan dalam komunikasi resmi di lingkungan kerja …",
            "pemerintah dan swasta",
            ["pemerintah saja", "swasta saja", "lembaga pendidikan saja", "yang melibatkan warga negara asing saja"],
            "UU 24/2009 Pasal 33 ayat (1): Bahasa Indonesia wajib digunakan dalam komunikasi resmi di lingkungan kerja pemerintah dan swasta."
          ),
          // Nasionalisme, integritas, bela negara 6
          mc(
            "Menurut UU No. 23 Tahun 2019, berikut ini termasuk nilai dasar bela negara, kecuali …",
            "setia kepada partai politik",
            ["cinta tanah air", "sadar berbangsa dan bernegara", "rela berkorban untuk bangsa dan negara", "setia pada Pancasila sebagai ideologi negara"],
            "Nilai dasar bela negara: cinta tanah air; sadar berbangsa dan bernegara; setia pada Pancasila sebagai ideologi negara; rela berkorban untuk bangsa dan negara; dan kemampuan awal bela negara."
          ),
          mc(
            "Hak dan kewajiban warga negara untuk ikut serta dalam upaya pembelaan negara diatur dalam UUD NRI Tahun 1945 …",
            "Pasal 27 ayat (3)",
            ["Pasal 28 ayat (1)", "Pasal 31 ayat (1)", "Pasal 33 ayat (3)", "Pasal 29 ayat (2)"],
            "Pasal 27 ayat (3): Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."
          ),
          mc(
            "Seorang bendahara kantor diminta atasannya mencatat pengeluaran fiktif. Sikap yang mencerminkan integritas adalah …",
            "menolak dan mencatat pengeluaran sesuai bukti yang sah",
            [
              "mencatatnya karena perintah atasan",
              "mencatatnya tetapi menyimpan salinan sebagai jaga-jaga",
              "meminta bagian dari pengeluaran itu",
              "mengundurkan diri tanpa menjelaskan alasannya",
            ],
            "Integritas berarti konsisten bertindak jujur dan sesuai aturan, termasuk menolak perintah yang melanggar hukum."
          ),
          mc(
            "Sikap nasionalisme yang tepat bagi generasi muda di era global adalah …",
            "berprestasi di bidangnya sambil tetap bangga memakai dan mempromosikan produk dalam negeri",
            [
              "menolak semua budaya dan produk asing",
              "meninggalkan budaya daerah agar dianggap modern",
              "mengutamakan kepentingan kelompok sendiri",
              "membatasi pergaulan hanya dengan orang sesuku",
            ],
            "Nasionalisme yang sehat tidak chauvinis (menolak semua yang asing), tetapi juga tidak meninggalkan jati diri bangsa."
          ),
          mc(
            "Seorang pegawai menerima tiket liburan dari rekanan proyek yang sedang ia awasi. Menurut aturan tentang gratifikasi, ia seharusnya …",
            "menolaknya, atau melaporkannya kepada KPK paling lambat 30 hari kerja sejak diterima",
            [
              "menerimanya karena bukan berupa uang",
              "menerimanya asalkan proyek tetap diawasi dengan baik",
              "membagikan tiket itu kepada rekan-rekannya",
              "menyimpannya sampai proyek selesai",
            ],
            "Gratifikasi yang berhubungan dengan jabatan wajib ditolak atau dilaporkan kepada KPK paling lambat 30 hari kerja (UU Tipikor Pasal 12C). Bentuknya tidak harus uang."
          ),
          mc(
            "Contoh bela negara non-fisik yang dapat dilakukan seorang ASN adalah …",
            "memberikan pelayanan terbaik dan menolak praktik korupsi di lingkungan kerjanya",
            ["mengikuti latihan militer setiap akhir pekan", "membentuk ronda bersenjata", "menolak penempatan di luar daerah asal", "hanya mengikuti upacara hari besar nasional"],
            "Bela negara non-fisik diwujudkan lewat pengabdian sesuai profesi, termasuk pelayanan yang baik dan sikap antikorupsi."
          ),
        ]),

        // ------------------------------------------------------------ TIU 35
        ...tag("TIU", [
          // Verbal: analogi 4
          mc(
            "DOKTER : STETOSKOP = PETANI : …",
            "CANGKUL",
            ["SAWAH", "PADI", "PUPUK", "KERBAU"],
            "Stetoskop adalah alat kerja dokter. Alat kerja petani adalah cangkul. Sawah adalah tempat kerjanya, padi hasilnya."
          ),
          mc(
            "AIR : HAUS = MAKANAN : …",
            "LAPAR",
            ["KENYANG", "NASI", "MINUM", "DAPUR"],
            "Air menghilangkan haus; makanan menghilangkan lapar."
          ),
          mc(
            "BUKU : PERPUSTAKAAN = LUKISAN : …",
            "GALERI",
            ["KANVAS", "PELUKIS", "KUAS", "WARNA"],
            "Buku dikoleksi dan dipamerkan di perpustakaan; lukisan di galeri."
          ),
          mc(
            "Pasangan kata yang hubungannya sama dengan GELAP : TERANG adalah …",
            "SEMPIT : LUAS",
            ["MALAM : BULAN", "LAMPU : CAHAYA", "HITAM : KELAM", "SIANG : PANAS"],
            "Gelap dan terang adalah lawan kata. Sempit dan luas juga lawan kata. Hitam dan kelam bersinonim."
          ),
          // Silogisme 3
          mc(
            "Semua peserta seleksi wajib membawa kartu ujian. Rani tidak membawa kartu ujian. Kesimpulan yang tepat adalah …",
            "Rani bukan peserta seleksi",
            ["Rani peserta seleksi", "Rani lupa membawa kartu ujian", "Sebagian peserta tidak membawa kartu ujian", "Rani akan didiskualifikasi"],
            "Bentuknya: semua P adalah Q; Rani bukan Q; maka Rani bukan P (modus tollens). Karena setiap peserta membawa kartu dan Rani tidak, Rani bukan peserta. Alasan lupa atau akibat diskualifikasi tidak ada di premis."
          ),
          mc(
            "Jika hujan turun, jalan menjadi licin. Jika jalan licin, banyak kendaraan melaju pelan. Hari ini hujan turun. Kesimpulannya …",
            "Hari ini banyak kendaraan melaju pelan",
            ["Hari ini jalan tidak licin", "Hari ini tidak ada kendaraan yang melaju", "Hujan turun karena jalan licin", "Hari ini kendaraan melaju cepat"],
            "Silogisme berantai: hujan → licin → kendaraan pelan. Karena hujan turun, banyak kendaraan melaju pelan."
          ),
          mc(
            "Sebagian pegawai yang rajin mendapat penghargaan. Semua pegawai yang mendapat penghargaan mengikuti upacara. Kesimpulan yang pasti benar adalah …",
            "Sebagian pegawai yang rajin mengikuti upacara",
            ["Semua pegawai yang rajin mengikuti upacara", "Semua yang mengikuti upacara adalah pegawai rajin", "Tidak ada pegawai rajin yang mengikuti upacara", "Pegawai yang tidak rajin tidak mengikuti upacara"],
            "Pegawai rajin yang mendapat penghargaan pasti ikut upacara, jadi minimal sebagian pegawai rajin mengikuti upacara."
          ),
          // Analitis 3
          mc(
            "Lima pegawai (A, B, C, D, E) duduk berderet. A di ujung kiri. C tepat di sebelah kanan A. E di ujung kanan. D tidak bersebelahan dengan C. Siapa yang duduk di tengah?",
            "B",
            ["C", "D", "A", "E"],
            "Urutan: A, C, _, _, E. D tidak boleh bersebelahan dengan C, jadi D di posisi 4 dan B di posisi 3: A, C, B, D, E. Yang di tengah adalah B."
          ),
          mc(
            "Nilai Andi lebih tinggi dari Budi. Nilai Citra lebih rendah dari Budi. Nilai Dewi lebih tinggi dari Andi. Siapa yang nilainya paling rendah?",
            "Citra",
            ["Budi", "Andi", "Dewi", "Tidak dapat ditentukan"],
            "Urutan dari tertinggi: Dewi > Andi > Budi > Citra. Yang paling rendah Citra."
          ),
          mc(
            "Rapat dijadwalkan satu kali dalam seminggu (Senin–Jumat). Rapat tidak boleh pada Senin atau Jumat, tidak boleh sehari setelah hari Selasa, dan tidak boleh pada hari Kamis. Rapat jatuh pada hari …",
            "Selasa",
            ["Rabu", "Kamis", "Senin", "Jumat"],
            "Senin, Jumat, dan Kamis dilarang. Sehari setelah Selasa adalah Rabu, juga dilarang. Yang tersisa hanya Selasa."
          ),
          // Numerik: berhitung 4
          num("Hasil 0,45 × 360 adalah …", 0.45 * 360, [152, 172, 145, 180], "0,45 × 360 = 0,5 × 360 − 0,05 × 360 = 180 − 18 = 162."),
          num("Hasil 7/12 dari 1.440 adalah …", (7 / 12) * 1440, [720, 960, 820, 600], "1.440 ÷ 12 = 120, dan 7 × 120 = 840."),
          num("Hasil 125 × 48 ÷ 16 adalah …", (125 * 48) / 16, [325, 400, 360, 425], "48 ÷ 16 = 3, jadi 125 × 3 = 375."),
          num("Hasil 3,2 × 2,5 + 1,8 × 2,5 adalah …", 3.2 * 2.5 + 1.8 * 2.5, [10, 15, 7.5, 13.5], "2,5 × (3,2 + 1,8) = 2,5 × 5 = 12,5."),
          // Deret 4
          num("Suku berikutnya dari deret 2, 5, 11, 23, 47, … adalah …", 47 * 2 + 1, [94, 93, 71, 99], "Setiap suku dikali 2 lalu ditambah 1: 47 × 2 + 1 = 95."),
          num("Suku berikutnya dari deret 4, 6, 10, 16, 24, … adalah …", 24 + 10, [32, 30, 36, 40], "Selisihnya 2, 4, 6, 8, lalu 10: 24 + 10 = 34."),
          num("Suku berikutnya dari deret 3, 8, 6, 11, 9, 14, … adalah …", 14 - 2, [17, 19, 11, 16], "Pola bergantian: +5, −2, +5, −2, +5, lalu −2: 14 − 2 = 12."),
          num("Suku berikutnya dari deret 1, 1, 2, 3, 5, 8, 13, … adalah …", 8 + 13, [18, 26, 20, 34], "Setiap suku adalah jumlah dua suku sebelumnya: 8 + 13 = 21."),
          // Perbandingan kuantitatif 3
          qc("x = 45% dari 120 dan y = 120% dari 45. Hubungan x dan y adalah …", [0.45 * 120], [1.2 * 45], "Persen bisa dibalik: keduanya 54."),
          qc("x = 5/8 dan y = 0,6. Hubungan x dan y adalah …", [5 / 8], [0.6], "5/8 = 0,625 > 0,6."),
          qc("x² − 5x + 6 = 0 dan y = 2,5. Hubungan x dan y adalah …", [2, 3], [2.5], "x = 2 atau x = 3; satu lebih kecil dan satu lebih besar dari 2,5, jadi tidak dapat ditentukan."),
          // Soal cerita 4
          num(
            "Harga sebuah barang naik 20%, lalu turun 20% dari harga barunya. Jika harga awalnya Rp500.000, harga akhirnya adalah …",
            500000 * 1.2 * 0.8,
            [500000, 520000, 460000, 400000],
            "500.000 × 1,2 = 600.000. Lalu 600.000 × 0,8 = 480.000. Naik 20% lalu turun 20% tidak kembali ke harga awal.",
            { format: rp }
          ),
          num(
            "Sebuah mobil menempuh 180 km dalam 2 jam 15 menit. Kecepatan rata-ratanya adalah … km/jam",
            180 / 2.25,
            [90, 75, 85, 72],
            "2 jam 15 menit = 2,25 jam. 180 ÷ 2,25 = 80 km/jam."
          ),
          num(
            "Pak Ahmad dapat mengecat sebuah ruangan dalam 6 jam, dan Pak Budi dalam 3 jam. Jika bekerja bersama, ruangan itu selesai dalam … jam",
            1 / (1 / 6 + 1 / 3),
            [4.5, 3, 2.5, 1.5],
            "Dalam 1 jam mereka menyelesaikan 1/6 + 1/3 = 1/2 ruangan, jadi waktu bersama = 2 jam."
          ),
          num(
            "Perbandingan uang Ani dan Beni 3 : 5. Jika selisih uang mereka Rp40.000, jumlah uang mereka adalah …",
            (40000 / 2) * 8,
            [120000, 200000, 140000, 180000],
            "Selisih bagian 5 − 3 = 2 bagian = Rp40.000, jadi 1 bagian = Rp20.000. Jumlahnya 8 bagian = Rp160.000.",
            { format: rp }
          ),
          // Figural 10
          ...figural,
        ]),

        // ------------------------------------------------------------ TKP 45
        ...tag("TKP", [
          // Pelayanan publik 8
          tkp(
            "Seorang warga datang ke kantor Anda dengan berkas yang tidak lengkap dan mendesak ingin dilayani karena besok harus berangkat ke luar kota. Anda …",
            [
              ["Menjelaskan kekurangannya, membantu mencari cara melengkapinya hari itu sesuai aturan, lalu memprosesnya", 5],
              ["Menjelaskan kekurangannya dan memintanya melengkapi", 3],
              ["Memprosesnya tanpa kelengkapan karena ia terburu-buru", 2],
              ["Menyarankannya menunda keberangkatan", 1],
              ["Menyimpan berkasnya dan berjanji memprosesnya begitu dokumen yang kurang dikirim", 4],
            ],
            "Respons terbaik menuntaskan urusan secepat mungkin tanpa melanggar persyaratan."
          ),
          tkp(
            "Anda melihat antrean warga tidak tertib karena tidak ada nomor antrean. Anda …",
            [
              ["Membuat nomor antrean sementara dan mengusulkan sistem antrean tetap", 5],
              ["Meminta warga mengantre dengan tertib sesuai urutan kedatangan mereka masing-masing", 4],
              ["Melayani warga yang paling depan", 3],
              ["Meminta petugas keamanan menertibkan", 2],
              ["Melayani warga yang paling dikenal lebih dulu karena mereka biasanya urusannya cepat", 1],
            ],
            "Pelayanan yang tertib dan adil, ditambah perbaikan sistem."
          ),
          tkp(
            "Sebuah layanan di kantor Anda biasanya memakan waktu satu minggu, padahal bisa disederhanakan. Anda …",
            [
              ["Menyusun usulan penyederhanaan prosedur dan menyampaikannya kepada atasan", 5],
              ["Mendiskusikannya dengan rekan-rekan", 4],
              ["Mempercepat pekerjaan bagian saya sendiri", 3],
              ["Menunggu ada kebijakan dari pusat", 2],
              ["Mengikuti prosedur yang ada tanpa mempersoalkannya karena aturan dibuat oleh pimpinan", 1],
            ],
            "Inovasi pelayanan lewat jalur yang benar bernilai paling tinggi."
          ),
          tkp(
            "Saat Anda bertugas, seorang warga yang tampak kebingungan berdiri lama di depan pintu kantor. Anda …",
            [
              ["Menghampirinya dan mengantarnya ke loket yang tepat", 5],
              ["Menghampirinya dan menanyakan keperluannya", 4],
              ["Meminta satpam menanyainya", 3],
              ["Menunggunya masuk dan bertanya sendiri ke bagian informasi", 2],
              ["Membiarkannya karena belum tentu ia mau ke kantor ini", 1],
            ],
            "Pelayanan yang proaktif tidak menunggu warga kesulitan."
          ),
          tkp(
            "Anda melayani warga yang mengeluhkan kebijakan pemerintah yang menurutnya merugikan. Anda …",
            [
              ["Mendengarkannya dengan sabar, menjelaskan dasar kebijakan itu, dan menunjukkan saluran resmi untuk menyampaikan aspirasi", 5],
              ["Mendengarkannya dengan sabar", 3],
              ["Menjelaskan dasar kebijakannya", 4],
              ["Mengatakan bahwa saya hanya pelaksana", 2],
              ["Ikut mengkritik kebijakan itu bersama warga", 1],
            ],
            "ASN menjelaskan kebijakan dan menyalurkan aspirasi ke jalur yang tepat, tanpa ikut menghasut."
          ),
          tkp(
            "Di hari terakhir pendaftaran sebuah layanan, server sedang bermasalah sehingga banyak warga gagal mendaftar. Anda …",
            [
              ["Mencatat data warga secara manual dan mengusulkan perpanjangan waktu kepada atasan", 5],
              ["Mengusulkan perpanjangan waktu kepada atasan", 4],
              ["Meminta warga mencoba lagi nanti malam", 3],
              ["Mengumumkan bahwa pendaftaran ditutup", 1],
              ["Menunggu perbaikan server tanpa berbuat apa-apa karena masalahnya ada di bagian TI pusat", 2],
            ],
            "Respons terbaik melindungi hak warga dengan solusi sementara dan solusi kebijakan."
          ),
          tkp(
            "Seorang warga meminta Anda menyampaikan informasi data pribadi warga lain. Anda …",
            [
              ["Menolak dengan sopan karena data pribadi dilindungi undang-undang", 5],
              ["Tidak memberikan data itu", 4],
              ["Memintanya mengajukan surat resmi", 3],
              ["Memberikan sebagian data yang tidak terlalu penting agar ia tidak kecewa", 1],
              ["Memintanya bertanya langsung kepada warga yang bersangkutan di rumahnya", 2],
            ],
            "Perlindungan data pribadi adalah bagian dari pelayanan yang bertanggung jawab."
          ),
          tkp(
            "Anda bertugas di pelayanan keliling di desa terpencil. Ternyata warga yang datang jauh lebih banyak dari perkiraan. Anda …",
            [
              ["Tetap melayani sampai semua warga terlayani walau melewati jam tugas", 5],
              ["Melayani sampai jam tugas habis, lalu mencatat warga yang belum terlayani untuk didahulukan berikutnya", 4],
              ["Melayani sampai jam tugas habis", 3],
              ["Meminta warga yang belum terlayani datang ke kantor kecamatan", 2],
              ["Pulang tepat waktu karena perjalanan jauh", 1],
            ],
            "Dedikasi pada pelayanan, ditambah perencanaan yang lebih baik ke depan."
          ),
          // Jejaring kerja 7
          tkp(
            "Anda ditugaskan mengoordinasikan kegiatan bersama lima instansi. Rapat pertama tidak dihadiri dua instansi. Anda …",
            [
              ["Menghubungi kedua instansi itu dan menyampaikan hasil rapat", 5],
              ["Mengirim notulen rapat kepada kedua instansi", 4],
              ["Melanjutkan kegiatan bersama tiga instansi yang hadir agar jadwal tidak mundur", 2],
              ["Menjadwalkan ulang rapat", 3],
              ["Melaporkan ketidakhadiran mereka kepada pimpinan masing-masing instansi", 1],
            ],
            "Koordinasi yang baik memastikan semua mitra tetap terlibat."
          ),
          tkp(
            "Anda mendapat tugas yang membutuhkan keahlian yang tidak Anda miliki, dan Anda tahu ada pegawai di instansi lain yang ahli. Anda …",
            [
              ["Menghubunginya untuk bertukar pikiran dan belajar, dengan sepengetahuan atasan", 5],
              ["Mencari panduan di internet", 3],
              ["Meminta atasan mengundang ahli itu untuk memberi pelatihan bagi seluruh anggota tim", 4],
              ["Mengerjakannya semampu saya", 2],
              ["Meminta tugas itu dialihkan", 1],
            ],
            "Memanfaatkan jejaring untuk belajar dan menyelesaikan tugas dengan baik."
          ),
          tkp(
            "Kantor Anda dan kantor lain sering berselisih soal pembagian tugas di lapangan. Anda …",
            [
              ["Mengusulkan pertemuan bersama untuk menyepakati pembagian tugas tertulis", 5],
              ["Meminta atasan membicarakannya dengan atasan kantor lain agar diputuskan di tingkat pimpinan", 4],
              ["Menjalankan tugas yang jelas menjadi bagian kantor saya saja agar tidak ikut berselisih", 3],
              ["Menghindari bekerja di lokasi yang sama", 2],
              ["Membiarkannya karena sudah biasa", 1],
            ],
            "Masalah antarlembaga diselesaikan lewat kesepakatan bersama."
          ),
          tkp(
            "Anda baru menyelesaikan pelatihan yang materinya berguna bagi tim. Anda …",
            [
              ["Membagikan materinya dan mengadakan sesi berbagi singkat untuk tim", 5],
              ["Membagikan materinya di grup tim", 4],
              ["Menerapkan ilmunya dalam pekerjaan saya sendiri agar hasil kerja saya meningkat", 3],
              ["Menunggu rekan yang bertanya", 2],
              ["Menyimpan materinya untuk diri sendiri", 1],
            ],
            "Berbagi ilmu memperkuat tim."
          ),
          tkp(
            "Seorang rekan dari divisi lain mengkritik hasil kerja tim Anda di depan rapat. Anda …",
            [
              ["Menerima masukannya dan menanyakan detailnya setelah rapat", 5],
              ["Menerima masukannya dan mencatatnya", 4],
              ["Menjelaskan alasan tim saya di rapat itu agar semua peserta mendapat gambaran utuh", 3],
              ["Diam saja", 2],
              ["Membalas dengan kritik terhadap divisinya agar rapat melihat masalahnya dari dua sisi", 1],
            ],
            "Kritik diterima sebagai masukan, dan hubungan kerja tetap terjaga."
          ),
          tkp(
            "Anda akan pindah tugas ke kota lain. Sebelum pindah, Anda …",
            [
              ["Menyerahkan pekerjaan dengan catatan lengkap kepada pengganti dan bersedia dihubungi", 5],
              ["Membuat catatan serah terima untuk pengganti", 4],
              ["Menyerahkan berkas tanpa penjelasan", 2],
              ["Menjelaskan pekerjaan secara lisan saja", 3],
              ["Pergi tanpa serah terima karena sudah ada SK dan pengganti bisa belajar dari berkas yang ada", 1],
            ],
            "Menjaga keberlanjutan kerja dan hubungan setelah pindah."
          ),
          tkp(
            "Tim Anda mengadakan kegiatan dengan anggaran terbatas. Sebuah komunitas lokal menawarkan diri membantu secara sukarela. Anda …",
            [
              ["Menyambutnya dan membagi peran dengan jelas sesuai aturan", 5],
              ["Menerimanya dan melibatkan mereka", 4],
              ["Menerimanya untuk tugas-tugas ringan saja agar kegiatan tetap di bawah kendali tim", 3],
              ["Menolak karena khawatir merepotkan", 2],
              ["Menolak karena kegiatan pemerintah tidak boleh dibantu warga", 1],
            ],
            "Kemitraan dengan masyarakat memperkuat kegiatan bila dikelola dengan jelas."
          ),
          // Sosial budaya 8
          tkp(
            "Anda ditempatkan di daerah yang adat istiadatnya sangat berbeda dengan daerah asal Anda. Anda …",
            [
              ["Mempelajari adat setempat, menghormatinya, dan ikut serta dalam kegiatan masyarakat", 5],
              ["Mempelajari adat setempat agar tidak salah bersikap", 4],
              ["Bergaul seperlunya dengan warga setempat", 3],
              ["Lebih banyak bergaul dengan pendatang dari daerah saya agar tidak salah bersikap kepada warga", 2],
              ["Meminta pindah ke daerah yang budayanya mirip daerah asal", 1],
            ],
            "Menghargai dan beradaptasi dengan keberagaman budaya."
          ),
          tkp(
            "Dalam sebuah kepanitiaan, anggotanya berasal dari berbagai agama. Panitia akan menyediakan konsumsi. Anda …",
            [
              ["Mengusulkan menu yang bisa dinikmati semua dan menanyakan kebutuhan khusus", 5],
              ["Mengusulkan menu yang umum disukai", 4],
              ["Menyerahkan urusan konsumsi kepada seksi konsumsi karena itu memang tugas mereka", 3],
              ["Memesan menu kesukaan sebagian besar anggota agar lebih banyak anggota yang merasa puas", 2],
              ["Memesan menu tanpa memikirkan kebutuhan anggota lain", 1],
            ],
            "Kepekaan terhadap kebutuhan semua kelompok adalah wujud penghargaan pada keberagaman."
          ),
          tkp(
            "Seorang rekan sering membuat lelucon yang merendahkan agama lain di ruang kerja. Anda …",
            [
              ["Mengingatkannya secara pribadi bahwa lelucon itu dapat menyakiti rekan lain", 5],
              ["Tidak ikut tertawa dan mengalihkan pembicaraan agar lelucon itu tidak berlanjut", 4],
              ["Melaporkannya kepada atasan", 3],
              ["Diam saja", 2],
              ["Ikut tertawa agar suasana tidak canggung", 1],
            ],
            "Menjaga suasana saling menghormati, dimulai dengan teguran yang baik."
          ),
          tkp(
            "Warga di wilayah kerja Anda menggelar upacara adat yang menutup sebagian jalan di dekat kantor. Anda …",
            [
              ["Menghormati kegiatan itu dan membantu agar kantor tetap bisa diakses", 5],
              ["Membiarkan upacara berjalan dengan tertib", 4],
              ["Memberi tahu warga yang akan ke kantor agar mencari jalan lain selama upacara", 3],
              ["Mengeluh kepada rekan-rekan", 2],
              ["Meminta upacara itu dipindahkan agar tidak mengganggu pelayanan kantor", 1],
            ],
            "Menghargai budaya setempat sambil menjaga layanan tetap berjalan."
          ),
          tkp(
            "Seorang rekan kerja baru berasal dari keluarga kurang mampu dan sering menjadi bahan gunjingan. Anda …",
            [
              ["Bergaul akrab dengannya dan mengingatkan rekan lain agar berhenti bergunjing", 5],
              ["Berteman baik dengannya", 4],
              ["Bersikap biasa kepadanya", 3],
              ["Menjaga jarak darinya agar saya tidak ikut digunjingkan oleh rekan-rekan lain di kantor", 2],
              ["Ikut bergunjing", 1],
            ],
            "Menghargai setiap orang tanpa memandang latar belakang sosial."
          ),
          tkp(
            "Anda diminta memimpin tim yang anggotanya jauh lebih senior. Anda …",
            [
              ["Menghormati pengalaman mereka dan meminta masukan, tetapi tetap memimpin", 5],
              ["Meminta masukan mereka sebelum mengambil keputusan agar keputusan tim lebih matang", 4],
              ["Menjalankan tugas sesuai arahan atasan", 3],
              ["Membiarkan anggota senior mengambil keputusan karena mereka lebih berpengalaman", 2],
              ["Menolak tugas itu karena sungkan", 1],
            ],
            "Menghargai senioritas tanpa melepaskan tanggung jawab."
          ),
          tkp(
            "Di lingkungan tempat tinggal Anda akan diadakan kerja bakti, sementara Anda punya waktu luang. Anda …",
            [
              ["Ikut kerja bakti dan mengajak tetangga yang belum ikut", 5],
              ["Datang dan ikut bekerja", 4],
              ["Menyumbang makanan untuk peserta kerja bakti", 3],
              ["Ikut jika diajak", 2],
              ["Tidak ikut karena sudah membayar iuran kebersihan setiap bulan", 1],
            ],
            "Gotong royong dan kepedulian sosial."
          ),
          tkp(
            "Rekan kerja Anda yang berbeda agama mengundang Anda ke acara syukuran di rumahnya. Anda …",
            [
              ["Hadir untuk bersilaturahmi, tanpa ikut ritual yang bertentangan dengan keyakinan saya", 5],
              ["Hadir sebentar", 4],
              ["Mengirim ucapan selamat dan bingkisan sebagai tanda hormat tanpa perlu datang ke rumahnya", 3],
              ["Mencari alasan untuk tidak hadir agar tidak canggung di tengah acara yang berbeda keyakinan", 2],
              ["Menolak karena berbeda agama", 1],
            ],
            "Toleransi diwujudkan dengan menghormati dan menjalin silaturahmi."
          ),
          // TIK 7
          tkp(
            "Kantor Anda meluncurkan aplikasi layanan daring, tetapi banyak warga belum tahu cara memakainya. Anda …",
            [
              ["Membantu warga memakainya langsung dan mengusulkan panduan sederhana", 5],
              ["Membantu warga yang meminta bantuan", 4],
              ["Menempelkan pengumuman tentang aplikasi itu di papan informasi dan pintu masuk kantor", 3],
              ["Melayani secara manual seperti biasa", 2],
              ["Meminta warga belajar sendiri", 1],
            ],
            "Memanfaatkan TIK sekaligus memastikan warga mampu menggunakannya."
          ),
          tkp(
            "Anda menerima surel yang tampak dari atasan, meminta Anda segera mengirim kata sandi sistem kantor. Anda …",
            [
              ["Tidak mengirimnya, mengonfirmasi ke atasan, dan melapor ke bagian TI", 5],
              ["Tidak mengirimnya dan mengonfirmasi kepada atasan", 4],
              ["Mengabaikan surel itu", 3],
              ["Membalas surel itu untuk menanyakan keperluannya sebelum mengirim kata sandi", 2],
              ["Segera mengirim kata sandi karena diminta atasan dan sifatnya sangat mendesak", 1],
            ],
            "Keamanan informasi: waspada terhadap penipuan (phishing) dan melaporkannya."
          ),
          tkp(
            "Pekerjaan rekap data di unit Anda masih dikerjakan manual dan memakan waktu berhari-hari. Anda …",
            [
              ["Membuat lembar kerja otomatis untuk rekap itu, mengujinya, lalu mengajari rekan-rekan memakainya", 5],
              ["Mengusulkan penggunaan aplikasi kepada atasan", 4],
              ["Mengerjakan rekap bagian saya dengan lembar kerja", 3],
              ["Tetap mengerjakan manual karena sudah terbiasa", 2],
              ["Menolak perubahan cara kerja", 1],
            ],
            "Memanfaatkan TIK untuk efisiensi dan menularkannya ke tim."
          ),
          tkp(
            "Anda menemukan berita di media sosial tentang kebijakan kantor Anda yang tampaknya tidak benar dan mulai viral. Anda …",
            [
              ["Mengecek kebenarannya, lalu melaporkan ke humas agar diklarifikasi lewat kanal resmi", 5],
              ["Melaporkannya ke humas", 4],
              ["Tidak ikut membagikannya", 3],
              ["Membalas unggahan itu dengan pendapat pribadi agar warganet tahu bahwa beritanya keliru", 2],
              ["Ikut membagikannya karena sudah ramai", 1],
            ],
            "Bijak bermedia: cek fakta dan klarifikasi lewat jalur resmi."
          ),
          tkp(
            "Laptop kantor yang Anda pakai menyimpan data penting, dan Anda akan bekerja di kafe. Anda …",
            [
              ["Memakai jaringan yang aman, mengunci layar saat ditinggal, dan tidak membuka data rahasia di tempat umum", 5],
              ["Mengunci layar saat ditinggal", 4],
              ["Bekerja dengan data yang tidak rahasia saja", 3],
              ["Memakai wifi kafe seperti biasa", 2],
              ["Meninggalkan laptop sebentar tanpa dikunci", 1],
            ],
            "Menjaga keamanan data kantor saat bekerja di luar."
          ),
          tkp(
            "Kantor menyediakan pelatihan daring tentang tanda tangan elektronik. Anda …",
            [
              ["Mengikutinya sampai selesai dan langsung menerapkannya", 5],
              ["Menyelesaikan pelatihannya", 4],
              ["Mengikutinya bila sempat", 3],
              ["Meminta rekan menjelaskan inti materinya saja karena lebih cepat", 2],
              ["Tidak mengikutinya karena tanda tangan basah masih berlaku", 1],
            ],
            "Kemauan belajar dan menerapkan teknologi baru."
          ),
          tkp(
            "Rekan Anda menyimpan berkas kerja di akun penyimpanan pribadi karena lebih praktis. Anda …",
            [
              ["Mengingatkannya agar memakai sistem resmi dan membantunya memindahkan berkas", 5],
              ["Menyarankannya memakai penyimpanan kantor", 4],
              ["Menyarankannya memberi kata sandi pada berkasnya agar tetap aman walaupun disimpan di akun pribadi", 3],
              ["Membiarkannya karena itu pilihannya", 2],
              ["Ikut menyimpan berkas kantor di akun pribadi", 1],
            ],
            "Tata kelola data yang aman dan sesuai aturan."
          ),
          // Profesionalisme 8
          tkp(
            "Anda diberi tugas mendadak dengan tenggat yang sangat singkat, sementara tugas rutin juga menumpuk. Anda …",
            [
              ["Menyusun prioritas dan mengomunikasikan jadwalnya kepada atasan", 5],
              ["Mengerjakan tugas mendadak itu lebih dulu dan menunda tugas rutin sampai selesai", 4],
              ["Lembur untuk menyelesaikan semuanya tanpa memberi tahu siapa pun", 3],
              ["Meminta tenggatnya diperpanjang", 2],
              ["Menolak tugas mendadak itu", 1],
            ],
            "Profesional berarti mengelola prioritas dan komunikasi."
          ),
          tkp(
            "Atasan menegur Anda di depan rekan-rekan atas kesalahan yang sebagian bukan kesalahan Anda. Anda …",
            [
              ["Menerima teguran dengan tenang, lalu menjelaskan duduk perkaranya kepada atasan secara pribadi", 5],
              ["Menerima teguran itu dan memperbaiki bagian saya", 4],
              ["Langsung menjelaskan di depan rekan-rekan", 3],
              ["Diam dan merasa kesal", 2],
              ["Menyalahkan rekan yang sebenarnya keliru di depan semua orang agar atasan langsung tahu duduk perkaranya", 1],
            ],
            "Profesional: tenang, bertanggung jawab, dan menjelaskan di tempat yang tepat."
          ),
          tkp(
            "Anda dipindahkan ke bagian yang tidak sesuai dengan latar belakang pendidikan Anda. Anda …",
            [
              ["Menerima penempatan itu dan segera mempelajari tugas barunya", 5],
              ["Menerimanya dan meminta pelatihan", 4],
              ["Menerimanya sambil mengajukan permohonan pindah ke bagian yang sesuai pendidikan saya", 3],
              ["Bekerja seadanya sampai dipindahkan lagi ke bagian yang lebih cocok", 2],
              ["Menolak penempatan itu", 1],
            ],
            "Kesiapan ditempatkan di mana pun dan kemauan belajar."
          ),
          tkp(
            "Anda menyadari bahwa target kinerja tahunan Anda kemungkinan tidak tercapai. Anda …",
            [
              ["Menganalisis penyebabnya, menyusun rencana percepatan, dan membicarakannya dengan atasan", 5],
              ["Bekerja lebih keras di sisa waktu", 4],
              ["Melaporkan kepada atasan bahwa target tidak akan tercapai agar target tahun depan diturunkan", 3],
              ["Mencari alasan untuk dilaporkan", 2],
              ["Menulis capaian yang lebih tinggi dari kenyataan", 1],
            ],
            "Profesional berarti bertanggung jawab atas kinerja dan jujur dalam melapor."
          ),
          tkp(
            "Seorang rekan mengajak Anda pulang lebih awal karena atasan sedang dinas luar. Anda …",
            [
              ["Menolak dan tetap bekerja sampai jam kerja selesai", 5],
              ["Menolak dan menyelesaikan pekerjaan saya", 4],
              ["Pulang awal setelah pekerjaan hari itu selesai karena tidak ada lagi yang perlu dikerjakan", 3],
              ["Pulang awal sesekali saja", 2],
              ["Ikut pulang awal karena tidak ada yang mengawasi dan rekan lain juga pulang", 1],
            ],
            "Disiplin tidak bergantung pada pengawasan."
          ),
          tkp(
            "Anda menemukan cara kerja yang lebih efisien, tetapi rekan senior merasa cara lama sudah cukup. Anda …",
            [
              ["Menguji cara baru itu, lalu mendiskusikan hasilnya dengan rekan senior dan atasan", 5],
              ["Mengusulkannya kepada atasan", 4],
              ["Memakai cara baru untuk pekerjaan saya sendiri tanpa perlu meyakinkan rekan senior itu", 3],
              ["Mengikuti cara lama agar tidak berselisih", 2],
              ["Mengkritik rekan senior yang kolot", 1],
            ],
            "Inovasi didukung data dan disampaikan dengan cara yang menjaga hubungan."
          ),
          tkp(
            "Anda diminta menjadi panitia pengadaan barang, dan salah satu peserta lelang adalah perusahaan milik saudara Anda. Anda …",
            [
              ["Menyatakan benturan kepentingan kepada atasan dan mundur dari penilaian", 5],
              ["Menyatakan benturan kepentingan itu kepada atasan", 4],
              ["Menilai dengan objektif tanpa memberi tahu siapa pun karena saya yakin bisa bersikap adil", 3],
              ["Meminta saudara saya mundur dari lelang", 2],
              ["Memberi tahu saudara saya penawaran peserta lain agar ia bisa menyesuaikan harganya", 1],
            ],
            "Profesional dan berintegritas: mengungkap benturan kepentingan."
          ),
          tkp(
            "Pekerjaan Anda selesai lebih cepat dari jadwal. Anda …",
            [
              ["Memeriksa ulang hasilnya, melaporkannya, lalu menawarkan bantuan untuk pekerjaan lain", 5],
              ["Memeriksa ulang dan melaporkannya", 4],
              ["Melaporkannya kepada atasan", 3],
              ["Menunggu sampai tenggat untuk melaporkannya agar saya tidak langsung diberi tugas tambahan lain", 2],
              ["Memakai sisa waktu untuk urusan pribadi", 1],
            ],
            "Profesional: menjaga mutu dan memanfaatkan waktu untuk organisasi."
          ),
          // Anti-radikalisme 7
          tkp(
            "Seorang kenalan mengajak Anda mengikuti kajian yang mengajarkan bahwa pemerintah yang sah harus dilawan dengan kekerasan. Anda …",
            [
              ["Menolak, menjelaskan bahwa ajaran itu bertentangan dengan Pancasila, dan melaporkannya kepada pihak berwenang bila mengarah ke kekerasan", 5],
              ["Menolak ajakannya dan menjelaskan alasannya", 4],
              ["Menolak ajakannya", 3],
              ["Ikut sekali untuk mengetahui isinya", 2],
              ["Ikut karena ingin menambah wawasan", 1],
            ],
            "Menolak paham kekerasan sambil mencegah penyebarannya."
          ),
          tkp(
            "Di media sosial, Anda menemukan unggahan yang memuji aksi teror. Anda …",
            [
              ["Melaporkannya ke platform dan pihak berwenang tanpa ikut menyebarkannya", 5],
              ["Menandai unggahan itu sebagai konten berbahaya", 4],
              ["Tidak menanggapinya", 3],
              ["Membalasnya dengan makian agar pengunggah tahu bahwa banyak orang menentangnya", 2],
              ["Membagikannya untuk dikecam ramai-ramai agar pengunggahnya mendapat sanksi sosial", 1],
            ],
            "Mencegah penyebaran konten radikal lewat jalur pelaporan."
          ),
          tkp(
            "Rekan kerja Anda mulai menunjukkan sikap menutup diri dan sering menyatakan bahwa orang yang berbeda paham dengannya adalah musuh. Anda …",
            [
              ["Tetap menjalin komunikasi dengannya, mengajaknya berdialog, dan berkonsultasi dengan atasan bila sikapnya makin mengkhawatirkan", 5],
              ["Mengajaknya berdialog", 4],
              ["Memberi tahu atasan", 3],
              ["Menjauhinya", 2],
              ["Mendebatnya dengan keras di depan rekan lain", 1],
            ],
            "Pencegahan radikalisme dimulai dari dialog dan kepedulian."
          ),
          tkp(
            "Seorang tokoh menyatakan di ceramahnya bahwa Pancasila tidak perlu dihormati. Beberapa warga di lingkungan Anda terpengaruh. Anda …",
            [
              ["Mengajak warga berdiskusi bahwa Pancasila adalah kesepakatan bangsa yang selaras dengan agama", 5],
              ["Menyampaikan pandangan saya kepada warga yang dekat dengan saya agar mereka tidak ikut terpengaruh", 4],
              ["Melaporkannya kepada ketua RT", 3],
              ["Membiarkannya karena itu urusan pribadi", 2],
              ["Ikut menyebarkan rekaman ceramah itu", 1],
            ],
            "Menangkal pengaruh anti-Pancasila dengan dialog yang menyejukkan."
          ),
          tkp(
            "Anda menerima pesan berantai yang mengajak memboikot dan mengusir kelompok etnis tertentu dari daerah Anda. Anda …",
            [
              ["Tidak meneruskannya, menegur pengirimnya, dan melapor bila ada ancaman", 5],
              ["Mengingatkan pengirimnya bahwa pesan itu memecah belah", 4],
              ["Menghapus pesan itu dari ponsel saya", 3],
              ["Menanyakan kebenarannya di grup lain sebelum memutuskan apakah perlu diteruskan", 2],
              ["Meneruskannya karena merasa perlu waspada terhadap kelompok yang disebut di pesan itu", 1],
            ],
            "Menolak ujaran kebencian berbasis SARA dan memutus penyebarannya."
          ),
          tkp(
            "Seorang pegawai baru di kantor menolak hormat kepada bendera saat upacara karena merasa itu bertentangan dengan keyakinannya. Anda …",
            [
              ["Mengajaknya berdiskusi tentang makna hormat bendera sebagai simbol negara, lalu menyampaikannya kepada atasan", 5],
              ["Berbicara baik-baik dengannya setelah upacara", 4],
              ["Melaporkannya kepada atasan", 3],
              ["Membiarkannya", 2],
              ["Menegurnya keras di depan peserta upacara agar pegawai lain di kantor tidak ikut-ikutan menolak hormat kepada bendera", 1],
            ],
            "Pembinaan dengan dialog dan jalur organisasi."
          ),
          tkp(
            "Anda diminta menjadi pembicara di sekolah tentang bahaya radikalisme. Anda …",
            [
              ["Menyiapkan materi dengan contoh nyata dan membuka sesi tanya jawab", 5],
              ["Menyiapkan materi dan menyampaikannya", 4],
              ["Memutarkan video tentang radikalisme agar siswa langsung melihat contohnya", 3],
              ["Meminta rekan lain menggantikan karena ia lebih berpengalaman berbicara di depan siswa", 2],
              ["Menolak karena takut", 1],
            ],
            "Ikut aktif membangun ketahanan generasi muda terhadap paham radikal."
          ),
        ]),
      ],
    },
    TRYOUT2,
    TRYOUT3,
    TRYOUT4,
    TRYOUT5,
    TRYOUT6,
    TRYOUT7,
    TRYOUT8,
    TRYOUT9,
    TRYOUT10,
  ],
};
