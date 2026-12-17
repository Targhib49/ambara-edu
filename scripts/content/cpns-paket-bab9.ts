/**
 * CPNS course, Bab 9 (TIU figural): extra Ujian Bab packages (Dec 2026).
 * Paket B is the level of the first Ujian Bab; Paket C leans on 4 × 4 grids,
 * turn-then-invert analogies and two-part hand-drawn series. Every grid item
 * goes through the checked builders in cpns-grid.ts, which throw unless all
 * the rules that fit the shown figures agree on one answer.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { fig, tag, type CpnsTest } from "./cpns-types";
import { analogy, b3, b4, grow, move, oddCount, oddSym, oddTurn, series, shrink, T3, T4, ANALOGY, ODD, SERIES } from "./cpns-grid";

const arrow = (angle: number): Shape[] => [{ t: "arrow", angle }];
const half = (angle: number): Shape[] => [{ t: "half", angle }];
const poly = (n: number, fill = false): Shape[] => [{ t: "poly", n, fill }];
const dots = (count: number): Shape[] => [{ t: "dots", count }];
const corner = (c: 0 | 1 | 2 | 3, fill = true): Shape[] => [{ t: "corner", corner: c, fill }];
/** A large outer shape with a small one inside: 0 means a circle. */
const nested = (outer: number, inner: number): Shape[] => [
  outer === 0 ? { t: "circle", r: 38 } : { t: "poly", n: outer, r: outer === 3 ? 44 : 40, at: [50, outer === 3 ? 58 : 50] },
  inner === 0 ? { t: "circle", r: 11, at: [50, 56] } : { t: "poly", n: inner, r: 13, at: [50, 56] },
];
const files = (cells: Shape[][]) => cells.map(cellFile) as [string, string, string, string];

const paketB: CpnsTest = {
  title: "Ujian Bab 9 — Figural (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    series([0], move(b3, 1), 5, "Kotak hitam bergerak satu langkah searah jarum jam mengelilingi tepi grid 3 × 3."),
    series([0, 1, 3], T3.rot, 4, "Pola diputar 90° searah jarum jam setiap langkah."),
    series([2], grow(b3), 5, "Setiap langkah satu kotak tepi ikut hitam, mengisi tepi searah jarum jam mulai dari pojok kiri atas; kotak yang sudah hitam dilewati."),
    series([0, 1, 2, 3, 4, 5, 6, 7, 8], shrink(T3.paths[2]), 5, "Setiap langkah satu kotak menjadi putih, kolom demi kolom dari atas ke bawah, mulai dari kolom kiri."),
    series([0], move(b4, 2), 4, "Kotak hitam melompat dua langkah searah jarum jam mengelilingi tepi grid 4 × 4.", 4),
    series([0, 5, 10], T4.rot, 3, "Pola diputar 90° searah jarum jam setiap langkah.", 4),
    series([0, 1, 2, 3], move(T4.all, 4), 3, "Baris hitam turun satu baris setiap langkah.", 4),
    series([0, 1], (g) => T3.comp(T3.rot(g)), 3, "Setiap langkah pola diputar 90° searah jarum jam, lalu warnanya dibalik (hitam menjadi putih dan sebaliknya)."),
    series([0], move(T3.paths[4], 1), 5, "Kotak hitam bergerak berkelok: turun di kolom kiri, pindah ke kolom tengah, lalu naik."),
    fig(SERIES, stripFile([arrow(270), arrow(225), arrow(180), arrow(135)]), cellFile(arrow(90)), files([arrow(45), arrow(135), arrow(180), arrow(0)]), "Panah berputar 45° berlawanan arah jarum jam setiap langkah: kiri, kiri bawah, bawah, kanan bawah, lalu kanan."),
    fig(SERIES, stripFile([dots(12), dots(10), dots(8), dots(6)]), cellFile(dots(4)), files([dots(5), dots(3), dots(2), dots(6)]), "Banyak titik berkurang dua setiap langkah: 6 − 2 = 4."),
    fig(SERIES, stripFile([poly(7, true), poly(6, true), poly(5, true), poly(4, true)]), cellFile(poly(3, true)), files([poly(3), poly(8, true), poly(5, true), poly(4)]), "Banyak sisi berkurang satu setiap langkah, dan semua bangun hitam: berikutnya segitiga hitam."),
    fig(SERIES, stripFile([half(0), half(180), half(45), half(225), half(90)]), cellFile(half(270)), files([half(135), half(90), half(315), half(0)]), "Gambar berpasangan: bagian hitam membalik arah (180°), lalu pasangan berikutnya bergeser 45°. Pasangan ketiga dimulai dari kanan (90°), jadi berikutnya kiri (270°)."),
    fig(SERIES, stripFile([nested(3, 0), nested(4, 0), nested(5, 0)]), cellFile(nested(6, 0)), files([nested(0, 6), nested(6, 3), nested(5, 0), nested(6, 4)]), "Lingkaran kecil di dalam tetap, sedangkan bangun luar bertambah satu sisi: segitiga, persegi, segi lima, lalu segi enam."),
    analogy([0, 1, 5], [1, 3, 6, 7], 1),
    analogy([0, 3, 4, 7], [1, 2, 5], 5),
    analogy([0, 2, 3, 7], [1, 3, 8], 8),
    analogy([0, 1, 4, 9], [2, 6, 7, 15], 3, 4),
    analogy([1, 4, 5, 6, 11], [0, 9, 13, 14, 15], 12, 4),
    fig(ANALOGY, stripFile([poly(3), poly(3, true), poly(5)], { gaps: [":", "=", ":"] }), cellFile(poly(5, true)), files([poly(5), poly(6, true), poly(3, true), poly(4, true)]), "Bangun yang sama diwarnai hitam: segitiga kosong menjadi segitiga hitam, jadi segi lima kosong menjadi segi lima hitam."),
    oddTurn([0, 1, 5, 6], 0),
    oddTurn([0, 1, 2, 6, 10], 3, 4),
    oddSym([[0, 2, 6, 8], [1, 3, 5, 7], [0, 2, 4, 8], [1, 3, 4, 5]], [0, 1, 5, 7]),
    oddCount([[0, 5, 10, 15, 3, 12], [1, 2, 4, 7, 8, 11], [0, 1, 2, 3, 5, 6], [6, 9, 10, 13, 14, 15]], [0, 3, 5, 6, 9], "Empat gambar memuat enam kotak hitam; gambar dengan lima kotak hitam tidak sekelompok.", 4),
    fig(ODD, null, cellFile(arrow(90)), files([arrow(45), arrow(135), arrow(225), arrow(315)]), "Empat panah menghadap miring (ke arah sudut). Panah yang menghadap lurus ke kanan tidak sekelompok."),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 9 — Figural (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    series([0, 15], move(b4, 2), 4, "Kedua kotak hitam melompat dua langkah searah jarum jam mengelilingi tepi grid 4 × 4.", 4),
    series([0, 1, 4], (g) => T4.comp(T4.rot(g)), 3, "Setiap langkah pola diputar 90° searah jarum jam, lalu warnanya dibalik.", 4),
    series([5, 6], move([5, 6, 10, 9], 1), 4, "Dua kotak hitam berputar searah jarum jam di empat kotak tengah.", 4),
    series([2, 6], move(b4, -3), 4, "Kotak di bagian dalam tetap, sedangkan kotak tepi melompat tiga langkah berlawanan arah jarum jam mengelilingi tepi grid 4 × 4.", 4),
    series([0, 2, 8], move(T3.all, 3), 4, "Pola turun satu baris setiap langkah; baris paling bawah kembali ke atas."),
    series([8], move(T4.paths[4], 1), 5, "Kotak hitam bergerak berkelok: turun di kolom pertama, pindah ke kolom kedua, lalu naik.", 4),
    series([0, 1, 2, 3, 4, 5, 6, 7], shrink(T4.paths[2]), 4, "Setiap langkah satu kotak hitam menjadi putih, menelusuri kolom demi kolom dari atas ke bawah, mulai dari kolom kiri.", 4),
    series([0, 5], move(b3, -2), 4, "Kotak tengah kanan dan pojok bergerak dua langkah berlawanan arah jarum jam mengelilingi tepi grid."),
    series([2, 7], move(b4, -1), 5, "Kedua kotak hitam bergerak satu langkah berlawanan arah jarum jam mengelilingi tepi grid 4 × 4.", 4),
    fig(SERIES, stripFile([dots(12), dots(8), dots(5), dots(3)]), cellFile(dots(2)), files([dots(1), dots(4), dots(6), dots(7)]), "Banyak titik berkurang 4, 3, 2, lalu 1: 3 − 1 = 2."),
    fig(SERIES, stripFile([poly(3), poly(4, true), poly(5), poly(6, true)]), cellFile(poly(7)), files([poly(7, true), poly(8), poly(6), poly(8, true)]), "Dua aturan sekaligus: banyak sisi bertambah satu, dan warnanya berselang kosong–hitam. Berikutnya segi tujuh kosong."),
    fig(SERIES, stripFile([arrow(0), arrow(90), arrow(135), arrow(225), arrow(270)]), cellFile(arrow(0)), files([arrow(315), arrow(270), arrow(180), arrow(45)]), "Putaran panah berselang 90° lalu 45° searah jarum jam. Setelah +45° (ke 270°) giliran +90°: kembali ke atas."),
    fig(SERIES, stripFile([corner(0), corner(1), corner(2, false), corner(3, false), corner(0)]), cellFile(corner(1)), files([corner(1, false), corner(3), corner(0), corner(2, false)]), "Kotak kecil berpindah sudut searah jarum jam, dan warnanya berganti setiap dua langkah: hitam, hitam, putih, putih, hitam. Berikutnya kanan atas, masih hitam."),
    fig(SERIES, stripFile([nested(3, 6), nested(4, 5), nested(5, 4)]), cellFile(nested(6, 3)), files([nested(6, 4), nested(3, 6), nested(5, 3), nested(6, 6)]), "Bangun luar bertambah satu sisi, bangun dalam berkurang satu sisi. Berikutnya segi enam dengan segitiga di dalamnya."),
    analogy([0, 1, 5, 6], [2, 3, 4, 9, 13], 10, 4),
    analogy([0, 4, 5, 6, 10], [1, 2, 7, 11, 14], 6, 4),
    analogy([0, 1, 2, 7], [4, 8, 9, 13, 15], 7, 4),
    analogy([1, 2, 4], [0, 5, 6, 7], 13),
    analogy([0, 1, 2, 5, 8], [3, 6, 7, 11, 13], 2, 4),
    fig(ANALOGY, stripFile([nested(4, 3), nested(3, 4), nested(6, 0)], { gaps: [":", "=", ":"] }), cellFile(nested(0, 6)), files([nested(6, 0), nested(0, 0), nested(6, 6), nested(3, 6)]), "Bangun luar dan bangun dalam bertukar tempat: segi enam besar dengan lingkaran kecil menjadi lingkaran besar dengan segi enam kecil."),
    oddTurn([0, 1, 5, 9, 10], 0, 4),
    oddTurn([0, 1, 4, 7], 3),
    oddSym([[0, 3, 5, 6, 12, 15], [1, 2, 4, 7, 8, 11], [0, 5, 10, 15, 3, 12], [1, 4, 6, 9, 11, 14]], [0, 1, 2, 6, 9, 13], 4),
    oddCount([[0, 1, 4, 10, 15], [2, 3, 7, 8, 12], [5, 6, 9, 10, 0], [3, 6, 9, 12, 1]], [0, 1, 2, 3, 5, 10], "Empat gambar memuat lima kotak hitam; gambar dengan enam kotak hitam tidak sekelompok.", 4),
    fig(ODD, null, cellFile(poly(6, true)), files([poly(3, true), poly(5, true), poly(7, true), poly(9, true)]), "Empat bangun bersisi ganjil (3, 5, 7, 9). Segi enam bersisi genap, jadi tidak sekelompok."),
  ]),
};

export const BAB9_PAKET: CpnsTest[] = [paketB, paketC];
