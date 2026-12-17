/**
 * CPNS course, Bab 9 (TIU figural): figure analogies, odd-one-out, and
 * figure series. Most items use shaded grids, because a grid rule is exact
 * and can be checked: for every grid item the build tries a whole family of
 * rules (the eight turns and mirror images, colour inversion, moving along
 * every path through the grid, growing and shrinking) and throws unless all
 * the rules that fit the shown figures give the same answer.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { fig, tag, type CpnsBab } from "./cpns-types";
import { BAB9_PAKET } from "./cpns-paket-bab9";
import { analogy, b3, b4, gfile, grid, grow, move, oddCount, oddSym, oddTurn, series, shrink, T3, T4, ANALOGY, ODD, SERIES } from "./cpns-grid";

// ------------------------------------------------------------ hand-drawn items

const arrow = (angle: number): Shape[] => [{ t: "arrow", angle }];
const half = (angle: number): Shape[] => [{ t: "half", angle }];
const poly = (n: number, fill = false): Shape[] => [{ t: "poly", n, fill }];
const dots = (count: number): Shape[] => [{ t: "dots", count }];
const ring = (r: number): Shape[] => [{ t: "circle", r }];
const corner = (c: 0 | 1 | 2 | 3, fill = true): Shape[] => [{ t: "corner", corner: c, fill }];
/** A large outer shape with a small one inside: 0 means a circle. */
const nested = (outer: number, inner: number): Shape[] => [
  outer === 0 ? { t: "circle", r: 38 } : { t: "poly", n: outer, r: outer === 3 ? 44 : 40, at: [50, outer === 3 ? 58 : 50] },
  inner === 0 ? { t: "circle", r: 11, at: [50, 56] } : { t: "poly", n: inner, r: 13, at: [50, 56] },
];
const files = (cells: Shape[][]) => cells.map(cellFile) as [string, string, string, string];

// ------------------------------------------------------------ lesson text

const analogiText = [
  `## Dua jenis soal figural di lesson ini

**Analogi gambar.** Diberikan A : B = C : ?. Cari perubahan yang mengubah A menjadi B, lalu terapkan **perubahan yang sama** pada C.

**Ketidaksamaan gambar.** Lima gambar, empat mengikuti satu aturan. Cari aturan yang dipenuhi tepat empat gambar.

Kedua jenis soal ini memakai daftar perubahan yang sama. Hafalkan daftarnya, lalu periksa satu per satu.`,

  `## Daftar periksa perubahan

| Perubahan | Yang diperhatikan |
|---|---|
| Putaran 90°, 180°, 270° | posisi bagian yang khas (pojok, ujung panah) berpindah searah atau berlawanan jarum jam |
| Pencerminan | kiri-kanan atau atas-bawah tertukar; urutan searah jarum jam menjadi terbalik |
| Warna dibalik | yang hitam menjadi putih dan sebaliknya |
| Banyak unsur | titik, sisi, atau kotak hitam bertambah atau berkurang |
| Bentuk | jenis bangun berganti; bangun luar dan dalam bertukar |

**Contoh analogi.** Pola kotak hitam pada gambar pertama diputar 90° searah jarum jam untuk menjadi gambar kedua. Pola ketiga diputar dengan cara yang sama.

![Contoh analogi gambar](${stripFile([grid([0, 1, 5]), grid(T3.rot([0, 1, 5])), grid([3, 4, 8])], { gaps: [":", "=", ":"] })})

Jawabannya pola ketiga yang diputar 90° searah jarum jam:

![Jawaban contoh analogi](${gfile(T3.rot([3, 4, 8]))})`,

  `## Putaran atau cerminan?

Ini jebakan paling sering di soal ketidaksamaan. Sebuah pola yang **diputar** tetap pola yang sama. Pola yang **dicerminkan** biasanya tidak bisa didapat dengan memutar, seperti tangan kanan dan tangan kiri.

Cara memeriksa: pilih satu kotak khas, lalu ikuti tetangganya **searah jarum jam**. Pada semua putaran, urutan tetangganya sama. Pada cerminan, urutannya terbalik.

**Contoh.** Empat gambar pertama adalah satu pola yang diputar; gambar terakhir adalah cerminannya.

![Empat putaran dan satu cerminan](${stripFile([grid([0, 1, 5]), grid(T3.rot([0, 1, 5])), grid(T3.r2([0, 1, 5])), grid(T3.r3([0, 1, 5])), grid(T3.mirLR([0, 1, 5]))], { ask: false })})

## Ringkasan

- Analogi: temukan perubahan A → B, terapkan pada C.
- Ketidaksamaan: cari aturan yang dipenuhi tepat empat gambar.
- Periksa berurutan: putaran, cerminan, warna, banyak unsur, bentuk.`,
];

const seriText = [
  `## Membaca seri gambar

Seri gambar adalah deret, hanya saja sukunya gambar. Tanyakan: **apa yang berubah dari satu gambar ke gambar berikutnya, dan berapa banyak?**

| Pola | Contoh |
|---|---|
| Berputar dengan sudut tetap | panah berputar 45° setiap langkah |
| Berputar dengan sudut yang bertambah | 45°, lalu 90°, lalu 135° |
| Bergerak di sepanjang jalur | kotak hitam berjalan mengelilingi tepi grid |
| Bertambah atau berkurang | titik +1, +2, +3; sisi bangun −1 |
| Berselang-seling | hitam, putih, hitam, putih |
| Dua aturan sekaligus | bangun berganti sekaligus warnanya berselang-seling |`,

  `## Contoh: bergerak di sepanjang tepi

Kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid. Perhatikan belokan di pojok kanan atas: itulah yang membedakan "mengelilingi tepi" dari "membaca baris".

![Kotak bergerak mengelilingi tepi](${stripFile([grid([0]), grid([1]), grid([2]), grid([5]), grid([8])])})

Langkah berikutnya, kotak berbelok ke kiri, ke tengah bawah:

![Jawaban contoh seri](${gfile([7])})

Mengapa perlu lima gambar? Empat gambar pertama (kiri atas, tengah atas, kanan atas, tengah kanan) juga cocok dengan pola berkelok seperti ular, yang berikutnya akan masuk ke kotak tengah. Gambar kelima memastikan polanya mengelilingi tepi. Di soal, cari aturan yang cocok dengan **semua** gambar.

## Contoh: dua aturan sekaligus

Kotak kecil berpindah sudut searah jarum jam, dan warnanya berselang-seling hitam-putih. Periksa setiap aturan **terpisah**, lalu gabungkan.

![Sudut dan warna berselang-seling](${stripFile([[{ t: "corner", corner: 0 }], [{ t: "corner", corner: 1, fill: false }], [{ t: "corner", corner: 2 }], [{ t: "corner", corner: 3, fill: false }]])})

Berikutnya: kembali ke kiri atas, dan berwarna hitam.

## Ringkasan

- Tulis perubahan setiap langkah, seperti selisih pada deret angka.
- Gerakan di grid: perhatikan belokan untuk tahu jalurnya.
- Jika ada dua unsur, periksa aturan masing-masing.`,
];

// ------------------------------------------------------------ the items

export const CPNS_BAB9: CpnsBab = {
  title: "Bab 9: Figural — Analogi, Ketidaksamaan & Seri Gambar",
  section: "TIU",
  lessons: [
    {
      title: "9.1 Analogi dan Ketidaksamaan Gambar",
      blocks: analogiText,
      warmup: [
        { ...analogy([0, 3, 7], [1, 2, 4, 5], 1), hints: ["Bandingkan posisi kotak hitam pada gambar pertama dan kedua.", "Pojok yang hitam berpindah ke mana? Apakah polanya diputar atau dicerminkan?"] },
        { ...analogy([0, 3, 4, 7], [1, 2, 4], 4), hints: ["Bagian kiri gambar pertama pindah ke mana pada gambar kedua?", "Kiri dan kanan tertukar: itu pencerminan."] },
        {
          ...fig(ANALOGY, stripFile([dots(3), poly(3), dots(5)], { gaps: [":", "=", ":"] }), cellFile(poly(5)), files([poly(4), poly(6), dots(5), ring(32)]), "Banyak titik menjadi banyak sisi bangun: 3 titik menjadi segitiga, jadi 5 titik menjadi segi lima."),
          hints: ["Hitung titik pada gambar pertama dan sisi bangun pada gambar kedua.", "Apa hubungan kedua bilangan itu?"],
        },
        { ...oddTurn([0, 1, 7], 1), hints: ["Banyak kotak hitamnya sama semua, jadi aturannya bukan soal jumlah.", "Coba putar satu gambar dalam pikiran. Mana yang tidak bisa didapat dengan memutar?"] },
        {
          ...fig(ODD, null, cellFile(arrow(45)), files([arrow(0), arrow(90), arrow(180), arrow(270)]), "Empat panah menunjuk lurus ke atas, kanan, bawah, atau kiri. Panah yang miring 45° tidak sekelompok."),
          hints: ["Perhatikan arah setiap panah.", "Empat panah menunjuk ke arah yang 'lurus'."],
        },
        {
          ...oddCount([[0, 4, 8], [2, 4, 6], [1, 4, 7], [3, 4, 5]], [0, 2, 4, 6], "Empat gambar memuat tiga kotak hitam dalam satu garis lurus melewati tengah. Gambar dengan empat kotak hitam tidak sekelompok."),
          hints: ["Hitung kotak hitam di setiap gambar.", "Empat gambar punya jumlah yang sama."],
        },
      ],
      check: [
        analogy([0, 1, 4], [2, 5, 7], 1),
        analogy([1, 3, 5, 6], [0, 2, 7], 3),
        analogy([0, 5, 7], [1, 3, 8], 2),
        analogy([0, 1, 5, 6], [2, 3, 4], 5),
        analogy([0, 1, 2, 3], [1, 4, 6], 8),
        analogy([0, 2, 3, 7], [0, 1, 7, 8], 6),
        fig(ANALOGY, stripFile([nested(5, 0), nested(0, 5), nested(4, 3)], { gaps: [":", "=", ":"] }), cellFile(nested(3, 4)), files([nested(4, 3), nested(3, 3), nested(4, 4), nested(0, 4)]), "Bangun luar dan bangun dalam bertukar tempat: segi lima berisi lingkaran menjadi lingkaran berisi segi lima. Maka persegi berisi segitiga menjadi segitiga berisi persegi."),
        fig(ANALOGY, stripFile([half(0), half(90), half(180)], { gaps: [":", "=", ":"] }), cellFile(half(270)), files([half(90), half(0), half(180), half(45)]), "Bagian hitam berputar 90° searah jarum jam: dari atas ke kanan. Maka dari bawah, bagian hitam berpindah ke kiri."),
        oddTurn([0, 3, 4, 5], 2),
        oddTurn([1, 3, 4, 6], 0),
        oddSym([[0, 2, 4, 7], [1, 3, 4, 5], [0, 4, 6, 5], [1, 4, 6, 8]], [0, 1, 4, 8]),
        fig(ODD, null, cellFile(nested(5, 4)), files([nested(0, 0), nested(3, 3), nested(4, 4), nested(5, 5)]), "Pada empat gambar, bangun luar dan bangun dalam sama jenisnya. Segi lima berisi persegi tidak sekelompok."),
        fig(ODD, null, cellFile(dots(8)), files([dots(3), dots(6), dots(9), dots(12)]), "Empat gambar memuat titik sebanyak kelipatan 3 (3, 6, 9, 12). Gambar dengan 8 titik tidak sekelompok."),
        oddTurn([1, 2, 3, 4], 3),
        oddCount([[0, 2, 6, 8], [1, 3, 5, 7], [0, 1, 7, 8], [2, 3, 5, 6]], [0, 4, 8], "Empat gambar memuat empat kotak hitam dan tidak ada yang di tengah. Gambar dengan tiga kotak hitam (termasuk kotak tengah) tidak sekelompok."),
      ],
      checkMinutes: 15,
    },
    {
      title: "9.2 Seri Gambar",
      blocks: seriText,
      warmup: [
        { ...series([1], move(b3, 1), 5, "Kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid: turun di sisi kanan, lalu berbelok ke kiri di baris bawah. Berikutnya pojok kiri bawah."), hints: ["Ikuti posisi kotak hitam dari gambar ke gambar.", "Perhatikan belokan di pojok kanan atas dan kanan bawah."] },
        { ...series([0, 1, 5], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah. Gambar keempat adalah putaran ketiga."), hints: ["Banyak kotak hitamnya tetap.", "Bandingkan gambar 1 dan 2: polanya diputar ke arah mana?"] },
        {
          ...fig(SERIES, stripFile([dots(2), dots(3), dots(5), dots(8)]), cellFile(dots(12)), files([dots(11), dots(10), dots(9), dots(7)]), "Banyak titik bertambah 1, 2, 3, lalu 4: 8 + 4 = 12."),
          hints: ["Hitung titik di setiap gambar.", "Tulis selisihnya seperti deret angka: +1, +2, …"],
        },
        {
          ...fig(SERIES, stripFile([poly(8), poly(7), poly(6), poly(5)]), cellFile(poly(4)), files([poly(3), poly(5), poly(6), ring(32)]), "Banyak sisi berkurang satu setiap langkah: 8, 7, 6, 5, lalu 4 (persegi)."),
          hints: ["Hitung sisi setiap bangun.", "Berapa sisi yang berkurang setiap langkah?"],
        },
        { ...series([0], grow(b3), 5, "Setiap langkah, satu kotak lagi dihitamkan, berurutan searah jarum jam mengelilingi tepi. Berikutnya kotak tengah bawah ikut hitam."), hints: ["Banyak kotak hitam bertambah satu.", "Kotak baru muncul di mana? Ikuti urutannya."] },
        {
          ...fig(SERIES, stripFile([corner(0), corner(3, false), corner(2), corner(1, false)]), cellFile(corner(0)), files([corner(0, false), corner(1), corner(3), corner(2, false)]), "Dua aturan: kotak kecil berpindah sudut berlawanan arah jarum jam (kiri atas, kiri bawah, kanan bawah, kanan atas), dan warnanya berselang-seling hitam-putih. Berikutnya kiri atas, berwarna hitam."),
          hints: ["Lihat posisinya saja dulu: berpindah ke arah mana?", "Lalu lihat warnanya saja."],
        },
      ],
      check: [
        series([2], move(b3, -2), 4, "Kotak hitam melompat dua langkah berlawanan arah jarum jam mengelilingi tepi, jadi berpindah dari pojok ke pojok: kanan atas, kiri atas, kiri bawah, kanan bawah, lalu kembali ke kanan atas."),
        series([0, 1], move(b3, 1), 4, "Pasangan kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid."),
        series([4, 1], move(b3, 1), 4, "Kotak tengah tetap hitam, sedangkan kotak tepi bergerak satu langkah searah jarum jam."),
        series([1, 3, 4, 8], T3.r3, 3, "Pola diputar 90° berlawanan arah jarum jam setiap langkah."),
        series(T3.all, shrink([...b3].reverse()), 4, "Setiap langkah satu kotak tepi menjadi putih, berurutan berlawanan arah jarum jam mulai dari tengah kiri."),
        series([0], move(T3.all, 1), 4, "Kotak hitam bergerak seperti membaca: dari kiri ke kanan, lalu turun ke baris berikutnya. Setelah ujung kiri baris kedua, berikutnya kotak tengah."),
        series([0], move(T3.all, 2), 4, "Kotak hitam melompat dua kotak dalam urutan membaca (kiri ke kanan, baris demi baris)."),
        series([0, 5], move(b3, 2), 3, "Kedua kotak hitam melompat dua langkah searah jarum jam mengelilingi tepi grid."),
        series([0, 1, 3, 4], T3.comp, 4, "Warna setiap gambar dibalik dari gambar sebelumnya, sehingga dua pola bergantian."),
        fig(SERIES, stripFile([arrow(0), arrow(135), arrow(270), arrow(45)]), cellFile(arrow(180)), files([arrow(225), arrow(90), arrow(315), arrow(0)]), "Panah berputar 135° searah jarum jam setiap langkah: 0°, 135°, 270°, 405° = 45°, lalu 180° (menunjuk ke bawah)."),
        fig(SERIES, stripFile([arrow(0), arrow(45), arrow(135), arrow(270)]), cellFile(arrow(90)), files([arrow(315), arrow(0), arrow(180), arrow(225)]), "Sudut putarannya bertambah: 45°, 90°, 135°, lalu 180°. Dari 270° diputar 180° menjadi 90° (menunjuk ke kanan)."),
        fig(SERIES, stripFile([half(0), half(45), half(90), half(135)]), cellFile(half(180)), files([half(225), half(135), half(0), half(270)]), "Bagian hitam berputar 45° searah jarum jam setiap langkah. Berikutnya bagian hitam menghadap ke bawah."),
        fig(SERIES, stripFile([dots(11), dots(9), dots(7), dots(5)]), cellFile(dots(3)), files([dots(4), dots(2), dots(1), dots(6)]), "Banyak titik berkurang 2 setiap langkah: 5 − 2 = 3."),
        fig(SERIES, stripFile([poly(3, true), poly(4), poly(5, true), poly(6)]), cellFile(poly(7, true)), files([poly(7), poly(6, true), poly(8, true), poly(5, true)]), "Banyak sisi bertambah satu, dan warnanya berselang-seling berisi-kosong. Berikutnya segi tujuh berisi."),
        fig(SERIES, stripFile([ring(12), ring(18), ring(24), ring(30)]), cellFile(ring(36)), files([ring(42), ring(30), ring(24), ring(12)]), "Lingkaran membesar dengan pertambahan yang tetap setiap langkah, jadi berikutnya satu langkah lebih besar dari lingkaran keempat."),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 9 — Figural",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TIU", [
        series([1], move(b4, 1), 5, "Kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid 4 × 4: setelah pojok kanan atas, kotak terus turun di sisi kanan.", 4),
        series([0, 5], move(b4, 3), 4, "Kotak tepi melompat tiga langkah searah jarum jam mengelilingi tepi grid, sedangkan kotak di bagian dalam tetap.", 4),
        series([0, 1, 4, 6], T4.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah.", 4),
        series([2], move(T4.paths[3], 1), 5, "Kotak hitam bergerak berkelok seperti ular: ke kanan di baris pertama, turun, lalu ke kiri di baris kedua.", 4),
        series([0], grow([...b3].reverse()), 5, "Setiap langkah satu kotak tepi ikut hitam, berurutan berlawanan arah jarum jam mulai dari pojok kiri atas."),
        series([1, 2, 3, 4], T3.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah."),
        series([6, 4], move(b3, -1), 4, "Kotak tengah tetap hitam, sedangkan kotak tepi bergerak satu langkah berlawanan arah jarum jam."),
        series([0, 8], move(T3.all, 1), 4, "Kedua kotak hitam bergeser satu kotak dalam urutan membaca; dari kotak terakhir, kotak kembali ke kiri atas."),
        series([0, 1, 2, 3, 4, 5, 6, 7], shrink([8, 7, 6, 5, 4, 3, 2, 1, 0]), 4, "Setiap langkah satu kotak menjadi putih, mundur dari kanan bawah dalam urutan membaca."),
        fig(SERIES, stripFile([nested(0, 3), nested(0, 4), nested(0, 5)]), cellFile(nested(0, 6)), files([nested(0, 3), nested(6, 0), nested(0, 5), nested(0, 0)]), "Lingkaran luar tetap, sedangkan bangun dalam bertambah satu sisi: segitiga, persegi, segi lima, lalu segi enam."),
        fig(SERIES, stripFile([arrow(90), arrow(0), arrow(270), arrow(180)]), cellFile(arrow(90)), files([arrow(0), arrow(270), arrow(45), arrow(180)]), "Panah berputar 90° berlawanan arah jarum jam setiap langkah: kanan, atas, kiri, bawah, lalu kembali ke kanan."),
        fig(SERIES, stripFile([[...dots(1)], [...dots(2)], [...dots(4)], [...dots(7)]]), cellFile(dots(11)), files([dots(10), dots(8), dots(9), dots(12)]), "Banyak titik bertambah 1, 2, 3, lalu 4: 7 + 4 = 11."),
        fig(SERIES, stripFile([corner(1, false), corner(2), corner(3, false), corner(0)]), cellFile(corner(1, false)), files([corner(1), corner(0, false), corner(2, false), corner(3)]), "Kotak kecil berpindah sudut searah jarum jam dan warnanya berselang-seling. Berikutnya kanan atas, berwarna putih."),
        fig(SERIES, stripFile([poly(3), poly(3, true), poly(5), poly(5, true)]), cellFile(poly(7)), files([poly(7, true), poly(6), poly(5), poly(6, true)]), "Setiap bangun muncul dua kali, kosong lalu berisi, dan banyak sisinya bertambah dua: 3, 5, lalu 7. Berikutnya segi tujuh kosong."),
        fig(SERIES, stripFile([half(90), half(0), half(270), half(180)]), cellFile(half(90)), files([half(0), half(45), half(180), half(270)]), "Bagian hitam berputar 90° berlawanan arah jarum jam setiap langkah: kanan, atas, kiri, bawah, lalu kembali ke kanan."),
        analogy([0, 1, 2, 5], [0, 3, 4, 7, 8], 9),
        analogy([0, 1, 6], [2, 4, 5], 7),
        analogy([1, 2, 4, 6, 9], [0, 5, 6, 11, 14], 4, 4),
        analogy([0, 1, 5, 10], [2, 7, 8, 12], 1, 4),
        fig(ANALOGY, stripFile([dots(4), poly(4), dots(6)], { gaps: [":", "=", ":"] }), cellFile(poly(6)), files([poly(5), dots(6), poly(4), poly(7)]), "Banyak titik menjadi banyak sisi: 4 titik menjadi persegi, jadi 6 titik menjadi segi enam."),
        oddTurn([0, 4, 5, 8], 1),
        oddTurn([0, 1, 2, 5, 9], 2, 4),
        oddSym([[0, 1, 2, 4, 7], [0, 3, 4, 5, 6], [2, 4, 6, 0, 8], [1, 3, 4, 5, 7]], [0, 1, 3, 4, 5]),
        oddCount([[1, 3, 5, 7], [0, 2, 6, 8], [1, 4, 7, 2], [3, 4, 5, 0]], [0, 4, 8, 2, 6], "Empat gambar memuat empat kotak hitam; gambar dengan lima kotak hitam tidak sekelompok."),
        fig(ODD, null, cellFile(half(45)), files([half(0), half(90), half(180), half(270)]), "Pada empat gambar, bagian hitam menghadap lurus ke atas, kanan, bawah, atau kiri. Bagian hitam yang menghadap miring tidak sekelompok."),
      ]),
    },
    ...BAB9_PAKET,
  ],
};
