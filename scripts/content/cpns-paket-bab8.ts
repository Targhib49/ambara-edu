/**
 * CPNS course, Bab 8 (TIU numerik II): extra Ujian Bab packages (Dec 2026).
 * Paket B is the level of the first Ujian Bab; Paket C uses two-step series
 * rules and multi-step word problems. Series are generated from their rule in
 * code, and every right value is an expression. Every question is our own.
 */
import { id, mc, num, pct, rp, tag, type CpnsTest } from "./cpns-types";

/** The first `count` terms of a series, each from the one before (and its index). */
const gen = (count: number, first: number, next: (prev: number, i: number) => number) => {
  const out = [first];
  while (out.length < count) out.push(next(out[out.length - 1], out.length));
  return out;
};
/** Two interleaved series: odd places from `a`, even places from `b`. */
const weave = (a: number[], b: number[]) => a.flatMap((x, i) => (i < b.length ? [x, b[i]] : [x]));
const show = (terms: number[]) => terms.map(id).join(", ");
const nextOf = (terms: number[]) => `Suku berikutnya dari deret ${show(terms)}, … adalah …`;
const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letter = (n: number) => A[(((n - 1) % 26) + 26) % 26];
const letters = (ns: number[]) => ns.map(letter).join(", ");

// Paket B series
const b1 = gen(5, 5, (p) => p + 7);
const b2 = gen(4, 3, (p) => p * 4);
const b3 = gen(5, 4, (p, i) => p + 2 * i + 1);
const b4 = weave([1, 3, 5, 7], [20, 17, 14]);
const b5 = gen(4, 2, (_, i) => (i + 1) ** 3 + 1);
const b6 = [1, 4, 5, 9, 14];
const b7 = gen(5, 3, (p) => p * 2 - 1);

// Paket C series
const c1 = gen(5, 2, (p) => p * 3 - 1);
const c2 = gen(5, 3, (p, i) => p + 2 ** (i - 1));
const c3 = weave([2, 4, 8, 16], [3, 6, 9]);
const c4 = gen(5, 2, (_, i) => (i + 1) * (i + 2));
const c5 = [100, 50, 52, 26, 28];
const c6 = gen(5, 1, (p, i) => p + 2 * i);
const c8 = [1, 1, 2, 4, 7, 13];

const paketB: CpnsTest = {
  title: "Ujian Bab 8 — Deret & Soal Cerita (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    num(nextOf(b1), b1[4] + 7, [38, 41, 45, 39], "Setiap suku ditambah 7: 33 + 7 = 40."),
    num(nextOf(b2), b2[3] * 4, [576, 960, 384, 240], "Setiap suku dikali 4: 192 × 4 = 768."),
    num(nextOf(b3), b3[4] + 11, [37, 38, 41, 35], "Selisihnya 3, 5, 7, 9, lalu 11: 28 + 11 = 39."),
    num(nextOf(b4), 11, [9, 12, 8, 13], "Suku genap 20, 17, 14 turun 3; suku berikutnya termasuk suku genap: 14 − 3 = 11. Suku ganjil 1, 3, 5, 7 naik 2."),
    num(nextOf(b5), 5 ** 3 + 1, [100, 125, 217, 129], "Bilangan kubik ditambah 1: 1³ + 1, 2³ + 1, 3³ + 1, 4³ + 1, lalu 5³ + 1 = 126."),
    num(nextOf(b6), b6[3] + b6[4], [19, 20, 28, 25], "Setiap suku adalah jumlah dua suku sebelumnya: 9 + 14 = 23."),
    num(nextOf(b7), b7[4] * 2 - 1, [63, 66, 49, 64], "Setiap suku dikali 2 lalu dikurangi 1: 33 × 2 − 1 = 65."),
    num("Bilangan yang tepat untuk mengisi tanda tanya pada deret 4, 9, ?, 25, 36 adalah …", 4 ** 2, [12, 15, 18, 20], "Bilangan kuadrat 2², 3², 4², 5², 6²: yang hilang 16."),
    mc(`Huruf berikutnya dari deret ${letters([2, 4, 6, 8, 10])}, … adalah …`, letter(12), ["K", "M", "N", "I"], "B, D, F, H, J = 2, 4, 6, 8, 10. Naik 2: 12 = L."),
    mc(`Huruf berikutnya dari deret ${letters([25, 23, 20, 16, 11])}, … adalah …`, letter(5), ["F", "D", "G", "C"], "Y, W, T, P, K = 25, 23, 20, 16, 11. Turunnya 2, 3, 4, 5, lalu 6: 5 = E."),
    num("Uang Ani dan Budi berbanding 4 : 5, dan selisihnya Rp30.000. Uang Budi adalah …", 30000 * 5, [120000, 135000, 270000, 180000], "Selisih 1 bagian = Rp30.000. Budi 5 bagian = Rp150.000.", { format: rp }),
    num("Barang dibeli Rp80.000 dan dijual dengan untung 15%. Harga jualnya adalah …", 80000 * 1.15, [95000, 68000, 90000, 92500], "80.000 × 1,15 = Rp92.000.", { format: rp }),
    num("Baju seharga Rp450.000 mendapat diskon 30%. Harga yang dibayar adalah …", 450000 * 0.7, [135000, 320000, 300000, 420000], "450.000 × 0,7 = Rp315.000. Rp135.000 adalah besar diskonnya.", { format: rp }),
    num("Gaji Rp4.000.000 naik 12,5%. Gaji yang baru adalah …", 4000000 * 1.125, [4125000, 4400000, 4600000, 4250000], "12,5% = 1/8. 4.000.000 ÷ 8 = 500.000, jadi gaji baru Rp4.500.000.", { format: rp }),
    num("Sebuah bus menempuh 180 km dalam 2 jam 15 menit. Kecepatan rata-ratanya … km/jam", 180 / 2.25, [90, 75, 72, 85], "2 jam 15 menit = 2,25 jam. 180 ÷ 2,25 = 80."),
    mc("Mobil berangkat pukul 07.45 dan menempuh 150 km dengan kecepatan rata-rata 60 km/jam. Mobil tiba pukul …", "10.15", ["10.00", "10.30", "09.45", "10.45"], "150 ÷ 60 = 2,5 jam = 2 jam 30 menit. 07.45 + 2.30 = 10.15."),
    num("Pekerjaan selesai dalam 15 hari oleh 6 orang. Jika dikerjakan 10 orang, pekerjaan itu selesai dalam … hari", (6 * 15) / 10, [25, 10, 12, 8], "6 × 15 = 90 orang-hari. 90 ÷ 10 = 9 hari."),
    num("Pipa A mengisi bak dalam 12 jam dan pipa B dalam 6 jam. Jika dibuka bersama, bak penuh dalam … jam", 1 / (1 / 12 + 1 / 6), [9, 18, 3, 6], "1/12 + 1/6 = 3/12 = 1/4 per jam, jadi 4 jam."),
    num("Usia ayah sekarang 4 kali usia anaknya. Dua puluh tahun lagi, usia ayah 2 kali usia anaknya. Usia ayah sekarang adalah … tahun", 4 * 10, [30, 36, 44, 50], "Anak = x, ayah = 4x. 4x + 20 = 2(x + 20) → 2x = 20 → x = 10. Ayah 40 tahun."),
    num("Rata-rata lima nilai adalah 72. Setelah ditambah satu nilai 84, rata-ratanya menjadi …", (5 * 72 + 84) / 6, [78, 73, 75, 76], "Jumlah lima nilai 360. (360 + 84) ÷ 6 = 74."),
    num("Pada peta berskala 1 : 250.000, jarak dua kota 6 cm. Jarak sebenarnya … km", (6 * 250000) / 100000, [1.5, 150, 25, 12], "6 × 250.000 = 1.500.000 cm = 15 km."),
    num("40 liter larutan berkadar garam 25% ditambah 10 liter air. Kadar garamnya sekarang …", ((40 * 0.25) / 50) * 100, [25, 15, 22.5, 18], "Garam 10 liter dalam 50 liter larutan: 20%.", { format: pct }),
    num("Tabungan Rp2.000.000 mendapat bunga tunggal 6% per tahun. Setelah 9 bulan, saldonya menjadi …", 2000000 + 2000000 * 0.06 * (9 / 12), [2120000, 2180000, 2060000, 2009000], "Bunga setahun Rp120.000; 9 bulan = 9/12 × 120.000 = Rp90.000. Saldo Rp2.090.000.", { format: rp }),
    num("Jumlah tiga bilangan ganjil berurutan adalah 87. Bilangan terbesarnya adalah …", 87 / 3 + 2, [29, 33, 27, 35], "Bilangan tengah 87 ÷ 3 = 29, jadi ketiganya 27, 29, 31."),
    num("Dua orang berjarak 24 km berjalan saling mendekat dengan kecepatan 5 km/jam dan 7 km/jam. Mereka bertemu setelah … jam", 24 / (5 + 7), [3, 4, 2.4, 1.5], "Kecepatan mendekat 12 km/jam. 24 ÷ 12 = 2 jam."),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 8 — Deret & Soal Cerita (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    num(nextOf(c1), c1[4] * 3 - 1, [366, 243, 364, 244], "Setiap suku dikali 3 lalu dikurangi 1: 122 × 3 − 1 = 365."),
    num(nextOf(c2), c2[4] + 16, [26, 30, 36, 32], "Selisihnya 1, 2, 4, 8 (berlipat dua), lalu 16: 18 + 16 = 34."),
    num(nextOf(c3), 12, [18, 32, 15, 10], "Suku ganjil 2, 4, 8, 16 berlipat dua; suku genap 3, 6, 9 naik 3. Suku berikutnya suku genap: 9 + 3 = 12."),
    num(nextOf(c4), 6 * 7, [40, 36, 44, 38], "Suku ke-n = n × (n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, lalu 6 × 7 = 42."),
    num(nextOf(c5), c5[4] / 2, [13, 30, 12, 56], "Polanya ÷ 2, + 2 bergantian: 100, 50, 52, 26, 28, lalu 28 ÷ 2 = 14."),
    num(nextOf(c6), c6[4] + 10, [29, 30, 33, 35], "Selisihnya 2, 4, 6, 8, lalu 10: 21 + 10 = 31."),
    num("Bilangan yang tepat untuk mengisi tanda tanya pada deret 5, 11, 23, ?, 95 adalah …", 23 * 2 + 1, [45, 46, 48, 71], "Setiap suku dikali 2 lalu ditambah 1: 23 × 2 + 1 = 47, dan 47 × 2 + 1 = 95 cocok."),
    num(nextOf(c8), c8[3] + c8[4] + c8[5], [20, 21, 26, 25], "Setiap suku adalah jumlah tiga suku sebelumnya: 4 + 7 + 13 = 24."),
    mc(`Huruf berikutnya dari deret ${letters([2, 5, 10, 17])}, … adalah …`, letter(26), ["Y", "X", "W", "V"], "B, E, J, Q = 2, 5, 10, 17 = n² + 1. Berikutnya 5² + 1 = 26 = Z."),
    mc(`Huruf berikutnya dari deret ${letters([1, 26, 3, 24, 5, 22])}, … adalah …`, letter(7), ["T", "F", "H", "U"], "Dua deret berselang: A, C, E (naik 2) dan Z, X, V (turun 2). Berikutnya giliran deret pertama: G."),
    num("Perbandingan peserta laki-laki dan perempuan 3 : 5. Setelah 6 peserta laki-laki bergabung, perbandingannya menjadi 1 : 1. Jumlah peserta mula-mula adalah …", 8 * 3, [32, 16, 30, 40], "Laki-laki 3k, perempuan 5k. 3k + 6 = 5k → k = 3. Mula-mula 8k = 24 orang."),
    num("Harga barang Rp200.000 naik 10%, lalu turun 10%. Harga akhirnya adalah …", 200000 * 1.1 * 0.9, [200000, 202000, 180000, 220000], "200.000 × 1,1 = 220.000; 220.000 × 0,9 = Rp198.000. Naik dan turun dengan persen yang sama tidak kembali ke harga awal.", { format: rp }),
    num("Pedagang membeli 50 kg beras seharga Rp600.000. Ia menjual 40 kg seharga Rp15.000/kg dan sisanya Rp13.000/kg. Keuntungannya adalah …", 40 * 15000 + 10 * 13000 - 600000, [150000, 100000, 120000, 110000], "Penjualan 600.000 + 130.000 = 730.000. Untung Rp130.000.", { format: rp }),
    num("Kereta sepanjang 200 m melaju 72 km/jam melewati terowongan sepanjang 600 m. Waktu sejak kepala kereta masuk sampai ekor kereta keluar adalah … detik", (200 + 600) / ((72 * 1000) / 3600), [30, 10, 36, 48], "72 km/jam = 20 m/s. Jarak yang ditempuh 600 + 200 = 800 m. 800 ÷ 20 = 40 detik."),
    num("A menyelesaikan pekerjaan dalam 12 hari, B dalam 18 hari. Mereka bekerja bersama 6 hari, lalu A berhenti. Sisa pekerjaan diselesaikan B dalam … hari", (1 - 6 * (1 / 12 + 1 / 18)) / (1 / 18), [4, 2, 6, 5], "Bersama: 1/12 + 1/18 = 5/36 per hari; 6 hari = 30/36. Sisa 6/36, dikerjakan B (2/36 per hari) dalam 3 hari."),
    num("Jumlah usia ayah dan anak 50 tahun. Lima tahun lalu, usia ayah 4 kali usia anak. Usia anak sekarang adalah … tahun", 13, [10, 12, 15, 9], "Anak c, ayah 50 − c. 45 − c = 4(c − 5) → 65 = 5c → c = 13."),
    num("Rata-rata nilai 10 siswa adalah 70. Seorang siswa bernilai 52 diganti siswa baru, dan rata-ratanya menjadi 72. Nilai siswa baru adalah …", 52 + (72 - 70) * 10, [70, 74, 90, 62], "Jumlah nilai naik 10 × 2 = 20, jadi siswa baru bernilai 52 + 20 = 72."),
    num("Larutan berkadar 30% sebanyak 20 liter dicampur dengan 30 liter larutan berkadar 50%. Kadar campurannya …", ((20 * 0.3 + 30 * 0.5) / 50) * 100, [40, 45, 38, 44], "Zat terlarut 6 + 15 = 21 liter dalam 50 liter: 42%.", { format: pct }),
    num("Harga jual Rp150.000 sudah memberi untung 25%. Agar untungnya 40%, harga jualnya harus …", (150000 / 1.25) * 1.4, [165000, 170000, 175000, 160000], "Modal 150.000 ÷ 1,25 = Rp120.000. 120.000 × 1,4 = Rp168.000.", { format: rp }),
    num("Pinjaman Rp6.000.000 dengan bunga tunggal 1,5% per bulan dilunasi dalam 10 bulan. Besar angsuran per bulan adalah …", (6000000 + 6000000 * 0.015 * 10) / 10, [615000, 660000, 750000, 600000], "Bunga total 6.000.000 × 1,5% × 10 = 900.000. (6.000.000 + 900.000) ÷ 10 = Rp690.000.", { format: rp }),
    mc("Lonceng A berbunyi setiap 15 menit, B setiap 20 menit, dan C setiap 30 menit. Ketiganya berbunyi bersama pukul 08.00. Mereka berbunyi bersama lagi pukul …", "09.00", ["08.30", "09.30", "10.00", "08.45"], "KPK dari 15, 20, dan 30 adalah 60 menit."),
    num("Dalam sebuah rapat ada 12 orang. Setiap orang berjabat tangan tepat satu kali dengan setiap orang lainnya. Banyak jabat tangan seluruhnya adalah …", (12 * 11) / 2, [132, 144, 72, 60], "Setiap pasangan dihitung sekali: 12 × 11 ÷ 2 = 66."),
    mc("Dua dadu dilempar bersamaan. Peluang jumlah mata dadu 7 adalah …", "1/6", ["1/12", "5/36", "7/36", "1/9"], "Pasangan berjumlah 7 ada 6 dari 36: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). 6/36 = 1/6."),
    num("Jumlah pegawai sebuah kantor naik dari 80 menjadi 92 orang. Persentase kenaikannya adalah …", ((92 - 80) / 80) * 100, [12, 13, 18, 20], "Naik 12 dari 80: 12 ÷ 80 = 15%.", { format: pct }),
    num("Sebuah tangki terisi 3/5 bagian. Setelah 24 liter dipakai, isinya tinggal 1/3 bagian. Kapasitas tangki adalah … liter", 24 / (3 / 5 - 1 / 3), [72, 80, 100, 120], "3/5 − 1/3 = 4/15 bagian = 24 liter. Kapasitas 24 ÷ 4/15 = 90 liter."),
  ]),
};

export const BAB8_PAKET: CpnsTest[] = [paketB, paketC];
