/**
 * CPNS course, Bab 7 (TIU numerik I): extra Ujian Bab packages (Dec 2026).
 * Paket B is the level of the first Ujian Bab; Paket C uses larger numbers,
 * powers, nested percentages and comparisons whose trap is a second value of
 * x. Every right value is an expression; every comparison key is decided by
 * `qc` from all the values x and y can take. Every question is our own.
 */
import { mc, num, qc, tag, type CpnsTest } from "./cpns-types";

const paketB: CpnsTest = {
  title: "Ujian Bab 7 — Berhitung & Perbandingan Kuantitatif (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    num("37,5% dari 560 adalah …", (3 / 8) * 560, [190, 200, 220, 240], "37,5% = 3/8. 560 ÷ 8 = 70, dan 3 × 70 = 210."),
    num("Hasil 45 × 22 adalah …", 45 * 22, [890, 900, 1010, 980], "45 × 22 = 90 × 11 = 990."),
    num("Hasil 23 ÷ 0,25 adalah …", 23 / 0.25, [5.75, 46, 69, 115], "Membagi dengan 0,25 = mengali 4: 23 × 4 = 92."),
    num("Hasil 75² adalah …", 75 * 75, [5525, 4925, 5615, 5725], "7 × 8 = 56, tulis 25: 5.625."),
    num("Hasil 47 × 11 adalah …", 47 * 11, [507, 417, 527, 477], "4 + 7 = 11: tulis 1 di tengah dan simpan 1 ke depan: 517."),
    num("√1.849 = …", Math.sqrt(1849), [47, 53, 37, 33], "Angka satuan 9 → berakhiran 3 atau 7. 40² = 1.600 dan 50² = 2.500; 1.849 lebih dekat ke 1.600, jadi 43 (43² = 1.849)."),
    num("Jika 15% dari suatu bilangan adalah 36, bilangan itu adalah …", 36 / 0.15, [5.4, 180, 200, 360], "36 ÷ 0,15 = 240."),
    num("Hasil 3/4 × 8/9 × 27 adalah …", (3 / 4) * (8 / 9) * 27, [24, 16, 12, 21], "3/4 × 8/9 = 2/3, dan 2/3 × 27 = 18."),
    num("Hasil 0,3 × 0,07 adalah …", 0.3 * 0.07, [0.21, 0.0021, 0.37, 2.1], "3 × 7 = 21, dengan tiga angka di belakang koma: 0,021."),
    num("Hasil 73 × 67 adalah …", 73 * 67, [4881, 4901, 4911, 4871], "(70 + 3)(70 − 3) = 4.900 − 9 = 4.891."),
    num("Hasil 103² adalah …", 103 * 103, [10309, 10906, 10069, 10619], "(100 + 3)² = 10.000 + 600 + 9 = 10.609."),
    num("Hasil 48 + 16 ÷ 4 × 3 adalah …", 48 + (16 / 4) * 3, [48, 64, 52, 192], "Bagi dan kali lebih dulu: 16 ÷ 4 = 4, 4 × 3 = 12. Lalu 48 + 12 = 60."),
    num("Hasil 6,4 × 2,5 + 3,6 × 2,5 adalah …", 6.4 * 2.5 + 3.6 * 2.5, [20, 22.5, 30, 35], "2,5 × (6,4 + 3,6) = 2,5 × 10 = 25."),
    num("Nilai yang paling dekat dengan 799 ÷ 40,1 adalah …", 20, [2, 200, 25, 16], "799 ≈ 800 dan 40,1 ≈ 40, jadi sekitar 800 ÷ 40 = 20."),
    mc("Hasil 1/2 + 1/3 + 1/6 adalah …", "1", ["3/11", "5/6", "1/6", "2/3"], "Samakan penyebut 6: 3/6 + 2/6 + 1/6 = 6/6 = 1."),
    qc("x = 5/8 dan y = 7/11. Hubungan x dan y adalah …", [5 / 8], [7 / 11], "Kali silang: 5 × 11 = 55 dan 7 × 8 = 56. Karena 55 < 56, x < y."),
    qc("x² = 16 dan y = 4. Hubungan x dan y adalah …", [4, -4], [4], "x bisa 4 (sama dengan y) atau −4 (lebih kecil dari y), jadi hubungannya tidak dapat ditentukan."),
    qc("x = 25% dari 64 dan y = 64% dari 25. Hubungan x dan y adalah …", [0.25 * 64], [0.64 * 25], "Persen bisa dibalik: keduanya 16."),
    qc("x = 0,3² dan y = √0,09. Hubungan x dan y adalah …", [0.3 ** 2], [Math.sqrt(0.09)], "0,3² = 0,09, sedangkan √0,09 = 0,3. Jadi x < y."),
    qc("x = 2⁶ dan y = 6². Hubungan x dan y adalah …", [2 ** 6], [6 ** 2], "2⁶ = 64 dan 6² = 36, jadi x > y."),
    qc("x = 7/8 dan y = 8/9. Hubungan x dan y adalah …", [7 / 8], [8 / 9], "x = 1 − 1/8 dan y = 1 − 1/9. Karena 1/8 > 1/9, x < y."),
    qc("x bilangan prima antara 10 dan 20, dan y = 12. Hubungan x dan y adalah …", [11, 13, 17, 19], [12], "x bisa 11 (lebih kecil dari 12) atau 13, 17, 19 (lebih besar), jadi tidak dapat ditentukan."),
    qc("x = √12 × √3 dan y = 6. Hubungan x dan y adalah …", [Math.sqrt(12) * Math.sqrt(3)], [6], "√12 × √3 = √36 = 6. Jadi x = y."),
    qc("x = 0,125 × 32 dan y = 1 ÷ 0,2. Hubungan x dan y adalah …", [0.125 * 32], [1 / 0.2], "0,125 × 32 = 4 dan 1 ÷ 0,2 = 5. Jadi x < y."),
    qc("Empat buku harganya Rp100.000. x = harga 7 buku itu dan y = Rp170.000. Hubungan x dan y adalah …", [(100000 / 4) * 7], [170000], "Satu buku Rp25.000, jadi 7 buku Rp175.000 > Rp170.000."),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 7 — Berhitung & Perbandingan Kuantitatif (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    num("87,5% dari 1.120 adalah …", (7 / 8) * 1120, [960, 1000, 940, 1050], "87,5% = 7/8. 1.120 ÷ 8 = 140, dan 7 × 140 = 980."),
    num("Hasil 125 × 48 adalah …", 125 * 48, [5800, 6200, 6400, 5600], "125 × 8 = 1.000, jadi 125 × 48 = 1.000 × 6 = 6.000."),
    num("Hasil 0,875 ÷ 0,125 adalah …", 0.875 / 0.125, [0.7, 70, 8, 6], "0,875 = 7/8 dan 0,125 = 1/8, jadi hasilnya 7."),
    num("Hasil 999 × 999 adalah …", 999 * 999, [998999, 999001, 997001, 998011], "(1.000 − 1)² = 1.000.000 − 2.000 + 1 = 998.001."),
    num("Hasil 113² adalah …", 113 * 113, [12679, 12869, 12369, 12779], "(110 + 3)² = 12.100 + 660 + 9 = 12.769."),
    num("√0,0169 = …", Math.sqrt(0.0169), [0.013, 1.3, 0.17, 0.15], "0,0169 = 169/10.000, jadi akarnya 13/100 = 0,13."),
    num("Jika 2/5 dari x sama dengan 3/4 dari 48, nilai x adalah …", ((3 / 4) * 48) / (2 / 5), [72, 80, 96, 120], "3/4 × 48 = 36. 36 ÷ 2/5 = 36 × 5/2 = 90."),
    num("Hasil (2³)² ÷ 2⁴ adalah …", (2 ** 3) ** 2 / 2 ** 4, [2, 8, 16, 32], "(2³)² = 2⁶. 2⁶ ÷ 2⁴ = 2² = 4."),
    num("Hasil 3,75 × 4,8 − 1,75 × 4,8 adalah …", 3.75 * 4.8 - 1.75 * 4.8, [9, 10.4, 12, 8.4], "4,8 × (3,75 − 1,75) = 4,8 × 2 = 9,6."),
    mc("Hasil 1 − 1/2 + 1/4 − 1/8 adalah …", "5/8", ["3/8", "7/8", "1/2", "3/4"], "Samakan penyebut 8: 8/8 − 4/8 + 2/8 − 1/8 = 5/8."),
    num("15% dari 40% dari 2.000 adalah …", 0.15 * 0.4 * 2000, [110, 150, 180, 1100], "40% dari 2.000 = 800; 15% dari 800 = 120."),
    num("Nilai yang paling dekat dengan 0,98 × 51 ÷ 2,01 adalah …", 25, [2.5, 250, 50, 20], "Bulatkan: 1 × 50 ÷ 2 = 25."),
    num("Hasil 2¹⁰ − 2⁹ adalah …", 2 ** 10 - 2 ** 9, [1, 2, 256, 1024], "2¹⁰ − 2⁹ = 2⁹ × (2 − 1) = 2⁹ = 512."),
    num("Hasil 1,2 × 10⁻² × 5 × 10³ adalah …", 1.2e-2 * 5e3, [6, 600, 0.6, 6000], "1,2 × 5 = 6, dan 10⁻² × 10³ = 10. Hasilnya 60."),
    mc("Jika a : b = 3 : 4 dan b : c = 2 : 5, maka a : c adalah …", "3 : 10", ["3 : 5", "6 : 5", "3 : 20", "2 : 5"], "Samakan b: a : b = 3 : 4 dan b : c = 4 : 10. Jadi a : c = 3 : 10."),
    qc("x = (−2)⁴ dan y = −2⁴. Hubungan x dan y adalah …", [(-2) ** 4], [-(2 ** 4)], "(−2)⁴ = 16, sedangkan −2⁴ = −(2⁴) = −16. Jadi x > y."),
    qc("x² − 7x + 12 = 0 dan y = 3. Hubungan x dan y adalah …", [3, 4], [3], "x = 3 atau x = 4. Untuk x = 3, x = y; untuk x = 4, x > y. Tidak dapat ditentukan."),
    qc("x = √0,49 dan y = 0,7². Hubungan x dan y adalah …", [Math.sqrt(0.49)], [0.7 ** 2], "√0,49 = 0,7 dan 0,7² = 0,49. Jadi x > y."),
    qc("x = 2/3 + 3/4 dan y = 17/12. Hubungan x dan y adalah …", [2 / 3 + 3 / 4], [17 / 12], "2/3 + 3/4 = 8/12 + 9/12 = 17/12. Jadi x = y."),
    qc("x = √2 ÷ 2 dan y = 0,7. Hubungan x dan y adalah …", [Math.SQRT2 / 2], [0.7], "√2 ≈ 1,414, jadi √2 ÷ 2 ≈ 0,707 > 0,7."),
    qc("x = 11/13 dan y = 13/15. Hubungan x dan y adalah …", [11 / 13], [13 / 15], "x = 1 − 2/13 dan y = 1 − 2/15. Karena 2/13 > 2/15, x < y."),
    qc("x bilangan bulat dengan x² < 10, dan y = −3. Hubungan x dan y adalah …", [-3, -2, -1, 0, 1, 2, 3], [-3], "x bisa −3, −2, …, 3. Jika x = −3, x = y; selain itu x > y. Tidak dapat ditentukan."),
    qc("Harga Rp100.000 naik 20%, lalu turun 20%. x = harga akhirnya dan y = Rp100.000. Hubungan x dan y adalah …", [100000 * 1.2 * 0.8], [100000], "100.000 × 1,2 × 0,8 = 96.000 < 100.000."),
    qc("x = rata-rata dari 12, 15, 18, 23, dan y = median dari bilangan yang sama. Hubungan x dan y adalah …", [(12 + 15 + 18 + 23) / 4], [(15 + 18) / 2], "Rata-rata 68 ÷ 4 = 17; median (15 + 18) ÷ 2 = 16,5. Jadi x > y."),
    qc("x = 3⁵ dan y = 5³. Hubungan x dan y adalah …", [3 ** 5], [5 ** 3], "3⁵ = 243 dan 5³ = 125, jadi x > y."),
  ]),
};

export const BAB7_PAKET: CpnsTest[] = [paketB, paketC];
