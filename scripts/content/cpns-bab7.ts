/**
 * CPNS course, Bab 7 (TIU numerik I): quick arithmetic, quantitative
 * comparison, and estimation. Every right value is an expression computed
 * here, never a typed-in result; comparison keys are decided by code.
 */
import { id, num, qc, tag, type CpnsBab } from "./cpns-types";
import { BAB7_PAKET } from "./cpns-paket-bab7";

const hitungCepat = [
  `## Mengapa hitung cepat penting

TIU numerik terdiri atas **berhitung**, **deret**, **perbandingan kuantitatif**, dan **soal cerita**. Hampir semuanya bisa dikerjakan tanpa kalkulator jika kamu hafal beberapa bentuk setara dan beberapa trik perkalian. Hemat 20 detik per soal berarti beberapa menit ekstra untuk soal figural.`,

  `## Pecahan, desimal, dan persen yang wajib hafal

| Pecahan | Desimal | Persen |
|---|---|---|
| 1/2 | 0,5 | 50% |
| 1/4 | 0,25 | 25% |
| 3/4 | 0,75 | 75% |
| 1/5 | 0,2 | 20% |
| 1/8 | 0,125 | 12,5% |
| 3/8 | 0,375 | 37,5% |
| 5/8 | 0,625 | 62,5% |
| 1/3 | 0,333… | 33⅓% |
| 2/3 | 0,666… | 66⅔% |
| 1/6 | 0,1666… | 16⅔% |
| 1/20 | 0,05 | 5% |
| 1/25 | 0,04 | 4% |

**Contoh.** 37,5% dari 640 = 3/8 × 640 = 3 × 80 = **240**. Jauh lebih cepat daripada 0,375 × 640.`,

  `## Trik perkalian dan pembagian

| Bentuk | Trik | Contoh |
|---|---|---|
| × 5 | × 10 lalu ÷ 2 | 68 × 5 = 680 ÷ 2 = 340 |
| × 25 | × 100 lalu ÷ 4 | 36 × 25 = 3.600 ÷ 4 = 900 |
| × 125 | × 1.000 lalu ÷ 8 | 48 × 125 = 48.000 ÷ 8 = 6.000 |
| ÷ 5 | × 2 lalu ÷ 10 | 435 ÷ 5 = 870 ÷ 10 = 87 |
| ÷ 0,25 | × 4 | 18 ÷ 0,25 = 72 |
| × 11 (dua angka) | jumlahkan kedua angka, sisipkan di tengah | 43 × 11 = 4(4+3)3 = 473 |
| × 9 | × 10 lalu kurangi sekali | 57 × 9 = 570 − 57 = 513 |

**Persen dari persen.** 20% dari 30% dari 500 = 0,2 × 0,3 × 500 = 0,06 × 500 = **30**. Urutan perkalian bebas, jadi pilih yang paling mudah: 30% × 500 = 150, lalu 20% × 150 = 30.

**Persen kebalikan.** "x% dari A sama dengan y% dari B" bisa dibalik: 16% dari 25 = 25% dari 16 = **4**.`,

  `## Kuadrat dan akar

Hafalkan kuadrat 11–25: 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625.

- Kuadrat bilangan berakhiran 5: (10a + 5)² = a(a+1) lalu tulis 25. Contoh 65² = 6 × 7 = 42 → **4.225**.
- √ dari bilangan besar: lihat angka satuan dan kisaran. √1.764 berakhiran 2 atau 8, dan 40² = 1.600 < 1.764 < 2.500 = 50², jadi 42 atau 48. Karena 1.764 dekat ke 1.600, jawabannya **42**.

## Ringkasan

- Ubah persen ke pecahan yang mudah (12,5% = 1/8, 37,5% = 3/8).
- ×25 = ×100 ÷ 4; ÷0,25 = ×4; ×11 dengan menyisipkan jumlah digit.
- Persen boleh dibalik: a% dari b = b% dari a.`,
];

const perbandingan = [
  `## Bentuk soal perbandingan kuantitatif

Soal memberi dua besaran, **x** dan **y**, lalu menanyakan hubungannya. Pilihan jawabannya biasanya:

- x > y
- x < y
- x = y
- hubungan x dan y tidak dapat ditentukan
- (kadang) hubungan lain, misalnya x = 2y

Kuncinya: **hitung atau sederhanakan keduanya**, lalu bandingkan. Kamu tidak selalu perlu nilai pastinya; cukup tahu mana yang lebih besar.`,

  `## Kapan "tidak dapat ditentukan"?

Jawaban **tidak dapat ditentukan** benar bila x atau y bisa bernilai lebih dari satu dan hasil perbandingannya bisa berbeda.

**Contoh.** x² = 16 dan y = 3. Nilai x bisa 4 atau −4. Jika x = 4, maka x > y; jika x = −4, maka x < y. Jadi hubungannya **tidak dapat ditentukan**.

**Bandingkan.** x² = 16 dan y = −5. Nilai x bisa 4 atau −4, dan keduanya lebih besar dari −5. Jadi **x > y**.

Selalu periksa: apakah ada akar dua nilai (kuadrat), atau variabel yang tidak dibatasi?`,

  `## Trik membandingkan tanpa menghitung habis

- **Pecahan**: kali silang. 7/9 vs 11/14: 7 × 14 = 98 dan 11 × 9 = 99, jadi 7/9 < 11/14.
- **Pecahan dekat 1**: bandingkan sisanya. 23/24 = 1 − 1/24 dan 31/32 = 1 − 1/32; karena 1/24 > 1/32, maka 23/24 < 31/32.
- **Persen**: 30% dari 80 vs 80% dari 30: keduanya 24 (persen bisa dibalik).
- **Pangkat**: 2¹⁰ = 1.024 dan 10³ = 1.000, jadi 2¹⁰ > 10³.
- **Akar**: √50 + √2 vs √72: √50 = 5√2, jadi √50 + √2 = 6√2 = √72. Keduanya **sama**.

## Ringkasan

- Sederhanakan dulu, lalu bandingkan.
- Kuadrat menghasilkan dua akar: cek keduanya sebelum memilih.
- Pecahan: kali silang; pecahan dekat 1: bandingkan sisanya.`,
];

const estimasi = [
  `## Estimasi: memilih tanpa menghitung sampai habis

Banyak soal hitungan di TIU punya pilihan jawaban yang **berjauhan**. Saat itu kamu cukup memperkirakan. Tiga alat utamanya:

1. **Pembulatan**: 49,8 × 20,1 ≈ 50 × 20 = 1.000. Pilih jawaban yang paling dekat dengan 1.000.
2. **Angka satuan**: 37 × 43 berakhiran 7 × 3 = 21 → angka satuan **1**. Jika hanya satu pilihan berakhiran 1, itulah jawabannya (37 × 43 = 1.591).
3. **Sifat bilangan**: hasil kali bilangan genap pasti genap; hasil kali dengan 5 berakhiran 0 atau 5; jumlah dua bilangan ganjil pasti genap.`,

  `## Urutan operasi

Kerjakan dalam urutan: **kurung → pangkat/akar → kali/bagi (dari kiri) → tambah/kurang (dari kiri)**.

- 48 ÷ 4 × 3 = 12 × 3 = **36** (bukan 48 ÷ 12 = 4).
- 20 − 8 + 5 = 12 + 5 = **17** (bukan 20 − 13 = 7).
- 3 + 4 × 5² = 3 + 4 × 25 = 3 + 100 = **103**.`,

  `## Bentuk aljabar yang mempercepat hitungan

| Bentuk | Pakai untuk | Contoh |
|---|---|---|
| (a + b)(a − b) = a² − b² | dua bilangan yang simetris di sekitar angka bulat | 47 × 53 = 50² − 3² = 2.500 − 9 = 2.491 |
| (a + b)² = a² + 2ab + b² | kuadrat dekat angka bulat | 102² = 10.000 + 400 + 4 = 10.404 |
| (a − b)² = a² − 2ab + b² | kuadrat dekat angka bulat | 99² = 10.000 − 200 + 1 = 9.801 |
| a² − b² = (a + b)(a − b) | selisih dua kuadrat | 76² − 24² = 100 × 52 = 5.200 |

## Ringkasan

- Pilihan berjauhan → bulatkan dan perkirakan.
- Gunakan angka satuan dan sifat genap-ganjil untuk mengeliminasi.
- Kenali bentuk a² − b² dan (a ± b)².`,
];

export const CPNS_BAB7: CpnsBab = {
  title: "Bab 7: Numerik I — Berhitung & Perbandingan Kuantitatif",
  section: "TIU",
  lessons: [
    {
      title: "7.1 Hitung Cepat: Pecahan, Persen, dan Akar",
      blocks: hitungCepat,
      warmup: [
        num("37,5% dari 640 adalah …", (3 / 8) * 640, [220, 260, 250, 230], "37,5% = 3/8. 3/8 × 640 = 3 × 80 = 240.", {
          hints: ["Ubah 37,5% menjadi pecahan.", "37,5% = 3/8. Hitung 640 ÷ 8 dulu."],
        }),
        num("Hasil 36 × 25 adalah …", 36 * 25, [800, 875, 925, 960], "36 × 25 = 3.600 ÷ 4 = 900.", {
          hints: ["× 25 sama dengan × 100 lalu ÷ 4.", "3.600 ÷ 4 = …"],
        }),
        num("Hasil 18 ÷ 0,25 adalah …", 18 / 0.25, [4.5, 45, 36, 81], "Membagi dengan 0,25 sama dengan mengali 4: 18 × 4 = 72.", {
          hints: ["0,25 = 1/4.", "Membagi dengan 1/4 sama dengan mengali dengan 4."],
        }),
        num("Hasil 65² adalah …", 65 * 65, [4125, 4325, 3625, 4205], "Bilangan berakhiran 5: 6 × 7 = 42, tulis 25 di belakang, jadi 4.225.", {
          hints: ["Untuk (10a + 5)², hitung a × (a + 1).", "6 × 7 = 42, lalu tambahkan 25 di belakangnya."],
        }),
        num("16% dari 25 adalah …", 0.16 * 25, [40, 0.4, 6.25, 2.5], "Persen bisa dibalik: 16% dari 25 = 25% dari 16 = 4.", {
          hints: ["a% dari b sama dengan b% dari a.", "25% dari 16 = 16 ÷ 4."],
        }),
        num("√1.764 = …", Math.sqrt(1764), [38, 44, 48, 52], "Angka satuan 4 berarti akarnya berakhiran 2 atau 8. 40² = 1.600 dan 50² = 2.500; 1.764 dekat ke 1.600, jadi 42 (42² = 1.764).", {
          hints: ["Akarnya di antara 40 dan 50, karena 40² = 1.600 dan 50² = 2.500.", "Bilangan apa yang kuadratnya berakhiran 4? (…2 atau …8)"],
        }),
      ],
      check: [
        num("12,5% dari 960 adalah …", 960 / 8, [96, 125, 112, 150], "12,5% = 1/8. 960 ÷ 8 = 120."),
        num("Hasil 48 × 125 adalah …", 48 * 125, [5000, 6250, 4800, 5400], "48 × 125 = 48.000 ÷ 8 = 6.000."),
        num("Hasil 43 × 11 adalah …", 43 * 11, [453, 483, 443, 463], "4 + 3 = 7 disisipkan di tengah: 473."),
        num("Hasil 57 × 9 adalah …", 57 * 9, [503, 523, 493, 533], "57 × 9 = 570 − 57 = 513."),
        num("20% dari 30% dari 500 adalah …", 0.2 * 0.3 * 500, [60, 25, 50, 15], "0,2 × 0,3 = 0,06, dan 0,06 × 500 = 30."),
        num("Hasil dari 2/5 + 3/4 adalah …", 2 / 5 + 3 / 4, [1.05, 1.25, 0.95, 1.2], "2/5 + 3/4 = 8/20 + 15/20 = 23/20 = 1,15.", { format: id }),
        num("Hasil 0,125 × 72 adalah …", 0.125 * 72, [8, 12, 7.2, 10], "0,125 = 1/8, jadi 72 ÷ 8 = 9."),
        num("Hasil 85² adalah …", 85 * 85, [7125, 6225, 7325, 7205], "8 × 9 = 72, tulis 25: 7.225."),
        num("√2.209 = …", Math.sqrt(2209), [43, 53, 57, 49], "Angka satuan 9 → akar berakhiran 3 atau 7. 40² = 1.600 dan 50² = 2.500; 2.209 lebih dekat ke 2.500, jadi 47 (47² = 2.209)."),
        num("Hasil 435 ÷ 5 adalah …", 435 / 5, [77, 97, 85, 89], "435 ÷ 5 = 870 ÷ 10 = 87."),
        num("Jika 40% dari suatu bilangan adalah 56, bilangan itu adalah …", 56 / 0.4, [22.4, 96, 160, 124], "Bilangan = 56 ÷ 0,4 = 140."),
        num("Hasil 3/8 dari 2/3 dari 720 adalah …", (3 / 8) * (2 / 3) * 720, [240, 270, 160, 200], "3/8 × 2/3 = 1/4, dan 1/4 × 720 = 180."),
        num("Hasil 1,5² + 2,5² adalah …", 1.5 ** 2 + 2.5 ** 2, [16, 6.5, 9.5, 4], "1,5² = 2,25 dan 2,5² = 6,25; jumlahnya 8,5."),
        num("Hasil 0,6 × 0,05 adalah …", 0.6 * 0.05, [0.3, 0.003, 3, 0.35], "6 × 5 = 30, dengan tiga angka di belakang koma: 0,030 = 0,03."),
        num("Hasil dari 75% × 120 − 2/3 × 45 adalah …", 0.75 * 120 - (2 / 3) * 45, [50, 75, 45, 30], "75% × 120 = 90 dan 2/3 × 45 = 30, jadi 90 − 30 = 60."),
      ],
      checkMinutes: 15,
    },
    {
      title: "7.2 Perbandingan Kuantitatif",
      blocks: perbandingan,
      warmup: [
        qc("x = 3/8 dan y = 0,4. Hubungan x dan y adalah …", [3 / 8], [0.4], "3/8 = 0,375 < 0,4, jadi x < y.", ["Ubah 3/8 menjadi desimal.", "3/8 = 0,375."]),
        qc("x² = 16 dan y = 3. Hubungan x dan y adalah …", [4, -4], [3], "x bisa 4 (lebih besar dari 3) atau −4 (lebih kecil dari 3), jadi hubungannya tidak dapat ditentukan.", [
          "Berapa nilai x yang memenuhi x² = 16?",
          "Ada dua nilai: 4 dan −4. Bandingkan keduanya dengan 3.",
        ]),
        qc("x = 30% dari 80 dan y = 80% dari 30. Hubungan x dan y adalah …", [0.3 * 80], [0.8 * 30], "Persen bisa dibalik: keduanya 24. Jadi x = y.", ["Hitung 30% dari 80.", "Lalu hitung 80% dari 30."]),
        qc("x = 7/9 dan y = 11/14. Hubungan x dan y adalah …", [7 / 9], [11 / 14], "Kali silang: 7 × 14 = 98 dan 11 × 9 = 99. Karena 98 < 99, x < y.", ["Gunakan kali silang.", "Bandingkan 7 × 14 dengan 11 × 9."]),
        qc("x = 2¹⁰ dan y = 10³. Hubungan x dan y adalah …", [2 ** 10], [10 ** 3], "2¹⁰ = 1.024 dan 10³ = 1.000, jadi x > y.", ["2¹⁰ = 1.024.", "10³ = 1.000."]),
        qc("x² = 25 dan y = −6. Hubungan x dan y adalah …", [5, -5], [-6], "x bisa 5 atau −5; keduanya lebih besar dari −6. Jadi x > y.", ["x bisa bernilai dua.", "Apakah −5 lebih besar dari −6?"]),
      ],
      check: [
        qc("x = 23/24 dan y = 31/32. Hubungan x dan y adalah …", [23 / 24], [31 / 32], "x = 1 − 1/24 dan y = 1 − 1/32. Karena 1/24 > 1/32, x < y."),
        qc("x = √50 + √2 dan y = √72. Hubungan x dan y adalah …", [Math.sqrt(50) + Math.sqrt(2)], [Math.sqrt(72)], "√50 = 5√2, jadi x = 6√2 = √72 = y."),
        qc("x = 0,3 × 0,3 dan y = 0,3. Hubungan x dan y adalah …", [0.3 * 0.3], [0.3], "x = 0,09 < 0,3."),
        qc("x adalah bilangan bulat dengan 2 < x < 6, dan y = 4. Hubungan x dan y adalah …", [3, 4, 5], [4], "x bisa 3, 4, atau 5; hasil perbandingannya berbeda-beda, jadi tidak dapat ditentukan."),
        qc("x = 25% dari 60 dan y = 1/3 dari 48. Hubungan x dan y adalah …", [0.25 * 60], [48 / 3], "x = 15 dan y = 16, jadi x < y."),
        qc("x = (−3)² dan y = −3². Hubungan x dan y adalah …", [(-3) ** 2], [-(3 ** 2)], "(−3)² = 9, sedangkan −3² = −(3²) = −9. Jadi x > y."),
        qc("Harga 3 buku Rp27.000. x = harga 5 buku itu, y = Rp45.000. Hubungan x dan y adalah …", [(27000 / 3) * 5], [45000], "Satu buku Rp9.000, jadi 5 buku Rp45.000 = y."),
        qc("x = 5/6 dan y = 0,8. Hubungan x dan y adalah …", [5 / 6], [0.8], "5/6 ≈ 0,833 > 0,8."),
        qc("x = 3 × 10⁻² dan y = 0,003. Hubungan x dan y adalah …", [3 * 10 ** -2], [0.003], "3 × 10⁻² = 0,03, yang sepuluh kali 0,003. Jadi x > y."),
        qc("x adalah bilangan positif dengan x² = 2x, dan y = 3. Hubungan x dan y adalah …", [2], [3], "x² = 2x dengan x positif berarti x = 2, dan 2 < 3."),
        qc("p = 4 dan q = −2. x = p − q dan y = p + q. Hubungan x dan y adalah …", [4 - -2], [4 + -2], "x = 6 dan y = 2, jadi x > y."),
        qc("x = rata-rata dari 6, 8, 10 dan y = rata-rata dari 5, 9, 10. Hubungan x dan y adalah …", [(6 + 8 + 10) / 3], [(5 + 9 + 10) / 3], "Jumlah keduanya 24, jadi rata-ratanya sama-sama 8."),
        qc("Sebuah persegi bersisi 6 cm. x = kelilingnya dalam cm, y = luasnya dalam cm². Hubungan x dan y adalah …", [24], [36], "Keliling 4 × 6 = 24, luas 6 × 6 = 36. Jadi x < y (yang dibandingkan hanya angkanya)."),
        qc("x = 0,2 ÷ 0,05 dan y = 0,2 × 0,05. Hubungan x dan y adalah …", [0.2 / 0.05], [0.2 * 0.05], "x = 4 dan y = 0,01, jadi x > y."),
        qc("y = 4 dan x = y + 1/y. Hubungan x dan y adalah …", [4 + 1 / 4], [4], "x = 4 + 0,25 = 4,25 > 4. Untuk y positif, y + 1/y selalu lebih besar dari y."),
      ],
      checkMinutes: 15,
    },
    {
      title: "7.3 Estimasi dan Urutan Operasi",
      blocks: estimasi,
      warmup: [
        num("Hasil 47 × 53 adalah …", 47 * 53, [2481, 2501, 2391, 2591], "47 × 53 = (50 − 3)(50 + 3) = 2.500 − 9 = 2.491.", {
          hints: ["47 dan 53 simetris di sekitar 50.", "Pakai (a − b)(a + b) = a² − b² dengan a = 50 dan b = 3."],
        }),
        num("Hasil 48 ÷ 4 × 3 adalah …", (48 / 4) * 3, [4, 16, 12, 144], "Kali dan bagi dikerjakan dari kiri: 48 ÷ 4 = 12, lalu 12 × 3 = 36.", {
          hints: ["Kali dan bagi setara, dikerjakan dari kiri.", "Hitung 48 ÷ 4 lebih dulu."],
        }),
        num("Hasil 3 + 4 × 5² adalah …", 3 + 4 * 5 ** 2, [175, 403, 63, 128], "Pangkat dulu: 5² = 25. Lalu 4 × 25 = 100, dan 3 + 100 = 103.", {
          hints: ["Pangkat dikerjakan sebelum kali.", "5² = 25, lalu kalikan dengan 4."],
        }),
        num("Nilai yang paling dekat dengan 49,8 × 20,1 adalah …", 1000, [100, 10000, 700, 1400], "49,8 ≈ 50 dan 20,1 ≈ 20, jadi hasilnya sekitar 1.000 (tepatnya 1.000,98).", {
          hints: ["Bulatkan 49,8 dan 20,1 ke angka puluhan terdekat.", "50 × 20 = …"],
        }),
        num("Hasil 102² adalah …", 102 * 102, [10204, 10404 + 200, 10044, 1004], "(100 + 2)² = 10.000 + 400 + 4 = 10.404.", {
          hints: ["Tulis 102 sebagai 100 + 2.", "(a + b)² = a² + 2ab + b²."],
        }),
        num("Hasil 76² − 24² adalah …", 76 ** 2 - 24 ** 2, [2704, 52, 10000, 4800], "a² − b² = (a + b)(a − b) = 100 × 52 = 5.200.", {
          hints: ["Gunakan bentuk selisih dua kuadrat.", "(76 + 24)(76 − 24) = …"],
        }),
      ],
      check: [
        num("Hasil 99² adalah …", 99 * 99, [9081, 9901, 9810, 9701], "(100 − 1)² = 10.000 − 200 + 1 = 9.801."),
        num("Hasil 38 × 42 adalah …", 38 * 42, [1586, 1606, 1564, 1616], "(40 − 2)(40 + 2) = 1.600 − 4 = 1.596."),
        num("Hasil 20 − 8 + 5 adalah …", 20 - 8 + 5, [7, 3, 33, 23], "Tambah dan kurang dari kiri: 20 − 8 = 12, lalu 12 + 5 = 17."),
        num("Hasil (12 + 18) ÷ 6 × 2 adalah …", ((12 + 18) / 6) * 2, [2.5, 15, 5, 60], "Kurung dulu: 30. Lalu 30 ÷ 6 = 5, dan 5 × 2 = 10."),
        num("Hasil 37 × 43 adalah …", 37 * 43, [1597, 1593, 1581, 1601], "Angka satuan 7 × 3 = 21 → berakhiran 1. Lalu (40 − 3)(40 + 3) = 1.600 − 9 = 1.591."),
        num("Hasil 54² − 46² adalah …", 54 ** 2 - 46 ** 2, [64, 1000, 900, 640], "(54 + 46)(54 − 46) = 100 × 8 = 800."),
        num("Nilai yang paling dekat dengan 398 × 51 adalah …", 20000, [2000, 200000, 16000, 24000], "398 ≈ 400 dan 51 ≈ 50, jadi sekitar 20.000 (tepatnya 20.298)."),
        num("Hasil 2,5 × 3,6 + 2,5 × 6,4 adalah …", 2.5 * 3.6 + 2.5 * 6.4, [20, 30, 16, 26], "Faktorkan: 2,5 × (3,6 + 6,4) = 2,5 × 10 = 25."),
        num("Hasil 1.001 × 37 adalah …", 1001 * 37, [3737, 37370, 37073, 3707], "1.001 × 37 = 37.000 + 37 = 37.037."),
        num("Hasil 18 + 2 × 6 − 12 ÷ 4 adalah …", 18 + 2 * 6 - 12 / 4, [57, 9, 30, 21], "Kali dan bagi dulu: 2 × 6 = 12 dan 12 ÷ 4 = 3. Lalu 18 + 12 − 3 = 27."),
        num("Hasil 51² adalah …", 51 * 51, [2551, 2501, 2611, 2621], "(50 + 1)² = 2.500 + 100 + 1 = 2.601."),
        num("Nilai yang paling dekat dengan √(80) × √(20) adalah …", Math.sqrt(80) * Math.sqrt(20), [100, 400, 16, 64], "√80 × √20 = √1.600 = 40, tepat."),
        num("Hasil 125 × 32 adalah …", 125 * 32, [3200, 4400, 3600, 5000], "125 × 8 = 1.000, dan 32 = 4 × 8, jadi 125 × 32 = 4.000."),
        num("Hasil 0,75 × 48 + 0,25 × 48 adalah …", 0.75 * 48 + 0.25 * 48, [36, 12, 24, 96], "0,75 + 0,25 = 1, jadi 1 × 48 = 48."),
        num("Hasil (6 − 2)² × 3 − 10 adalah …", (6 - 2) ** 2 * 3 - 10, [26, 18, 134, 36], "Kurung: 4. Pangkat: 16. Kali: 48. Kurang: 48 − 10 = 38."),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 7 — Berhitung & Perbandingan Kuantitatif",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TIU", [
        num("62,5% dari 480 adalah …", (5 / 8) * 480, [280, 320, 240, 360], "62,5% = 5/8. 480 ÷ 8 = 60, dan 5 × 60 = 300."),
        num("Hasil 64 × 25 adalah …", 64 * 25, [1500, 1640, 1560, 1700], "64 × 25 = 6.400 ÷ 4 = 1.600."),
        num("Hasil 27 ÷ 0,125 adalah …", 27 / 0.125, [3.375, 186, 225, 108], "0,125 = 1/8, jadi membagi dengan 0,125 berarti mengali 8: 27 × 8 = 216."),
        num("Hasil 95² adalah …", 95 * 95, [9125, 8125, 9205, 9045], "9 × 10 = 90, tulis 25: 9.025."),
        num("Hasil 68 × 11 adalah …", 68 * 11, [688, 758, 768, 678], "6 + 8 = 14: tulis 4 di tengah dan simpan 1 ke depan: 748."),
        num("√3.364 = …", Math.sqrt(3364), [52, 54, 62, 64], "Angka satuan 4 → berakhiran 2 atau 8. 50² = 2.500 dan 60² = 3.600; 3.364 dekat ke 3.600, jadi 58 (58² = 3.364)."),
        num("Jika 35% dari suatu bilangan adalah 84, bilangan itu adalah …", 84 / 0.35, [29.4, 220, 260, 250], "84 ÷ 0,35 = 240."),
        num("Hasil 2/3 × 3/4 × 4/5 × 90 adalah …", (2 / 3) * (3 / 4) * (4 / 5) * 90, [30, 45, 40, 54], "Perkaliannya saling mencoret: 2/3 × 3/4 × 4/5 = 2/5. 2/5 × 90 = 36."),
        num("Hasil 0,04 × 0,5 adalah …", 0.04 * 0.5, [0.2, 0.002, 0.08, 0.45], "4 × 5 = 20, dengan tiga angka di belakang koma: 0,020 = 0,02."),
        num("Hasil 58 × 62 adalah …", 58 * 62, [3584, 3604, 3586, 3616], "(60 − 2)(60 + 2) = 3.600 − 4 = 3.596."),
        num("Hasil 98² adalah …", 98 * 98, [9614, 9804, 9408, 9624], "(100 − 2)² = 10.000 − 400 + 4 = 9.604."),
        num("Hasil 65² − 35² adalah …", 65 ** 2 - 35 ** 2, [900, 30, 3600, 1000], "(65 + 35)(65 − 35) = 100 × 30 = 3.000."),
        num("Hasil 36 − 12 ÷ 4 × 2 adalah …", 36 - (12 / 4) * 2, [12, 34.5, 6, 18], "Bagi dan kali dari kiri: 12 ÷ 4 = 3, 3 × 2 = 6. Lalu 36 − 6 = 30."),
        num("Hasil 4,8 × 7,5 + 5,2 × 7,5 adalah …", 4.8 * 7.5 + 5.2 * 7.5, [70, 100, 57.5, 80], "7,5 × (4,8 + 5,2) = 7,5 × 10 = 75."),
        num("Nilai yang paling dekat dengan 601 ÷ 29,9 adalah …", 20, [2, 200, 30, 12], "601 ≈ 600 dan 29,9 ≈ 30, jadi sekitar 600 ÷ 30 = 20 (tepatnya ≈ 20,1)."),
        qc("x = 4/7 dan y = 5/9. Hubungan x dan y adalah …", [4 / 7], [5 / 9], "Kali silang: 4 × 9 = 36 dan 5 × 7 = 35. Karena 36 > 35, x > y."),
        qc("x² = 9 dan y = −3. Hubungan x dan y adalah …", [3, -3], [-3], "x bisa 3 (lebih besar dari −3) atau −3 (sama dengan −3). Karena hubungannya bisa berbeda, tidak dapat ditentukan."),
        qc("x = 40% dari 75 dan y = 75% dari 40. Hubungan x dan y adalah …", [0.4 * 75], [0.75 * 40], "Persen bisa dibalik: keduanya 30."),
        qc("x = 0,5² dan y = √0,25. Hubungan x dan y adalah …", [0.5 ** 2], [Math.sqrt(0.25)], "0,5² = 0,25, sedangkan √0,25 = 0,5. Jadi x < y."),
        qc("x = 3⁴ dan y = 4³. Hubungan x dan y adalah …", [3 ** 4], [4 ** 3], "3⁴ = 81 dan 4³ = 64, jadi x > y."),
        qc("x = 15/16 dan y = 19/20. Hubungan x dan y adalah …", [15 / 16], [19 / 20], "x = 1 − 1/16 dan y = 1 − 1/20. Karena 1/16 > 1/20, x < y."),
        qc("x bilangan bulat dengan −2 < x < 2, dan y = 0. Hubungan x dan y adalah …", [-1, 0, 1], [0], "x bisa −1, 0, atau 1, jadi hubungannya tidak dapat ditentukan."),
        qc("x = √18 + √8 dan y = √50. Hubungan x dan y adalah …", [Math.sqrt(18) + Math.sqrt(8)], [Math.sqrt(50)], "√18 = 3√2 dan √8 = 2√2, jadi x = 5√2 = √50 = y."),
        qc("x = 1/0,2 dan y = 0,2 × 25. Hubungan x dan y adalah …", [1 / 0.2], [0.2 * 25], "1 ÷ 0,2 = 5 dan 0,2 × 25 = 5. Jadi x = y."),
        qc("Lima kemeja harganya Rp450.000. x = harga 3 kemeja itu dan y = Rp250.000. Hubungan x dan y adalah …", [(450000 / 5) * 3], [250000], "Satu kemeja Rp90.000, jadi 3 kemeja Rp270.000 > Rp250.000."),
      ]),
    },
    ...BAB7_PAKET,
  ],
};
