/**
 * The course final of "Persiapan Olimpiade Matematika SMP": one EXAM in OSN
 * shape, in its own last chapter (approved proposal,
 * docs/olympiad-merge-proposal.md). Read by scripts/setup-olim-tests.ts final.
 *
 *   Bagian A  20 pilihan ganda × 4 poin, +4 / −1 / 0 (wrongPenalty 1, MC only)
 *   Bagian B  10 isian singkat × 6 poin, never minus-scored
 *   Bagian C   3 uraian × 20 poin (2 with a final answer, 1 proof)
 *
 * 200 points, 150 minutes, 1 attempt, questions in this order (not shuffled).
 * Two MC and one isian per Bab, from Bab 1 to Bab 10; the uraian cover
 * number theory, counting and geometry. Answers recomputed in
 * check-olim-pairs.py final.
 */
import { BIG, FRAC, r } from "./olim-pairs-helpers";
import { Fr, MC, N, worked } from "./olim-tests-types";
import type { Question } from "./math-types";

export const FINAL_MC = 20;
export const FINAL_ISIAN = 10;
export const FINAL_URAIAN = 3;
export const FINAL_POINTS = { mc: 4, isian: 6, uraian: 20 } as const;

export type OlimFinal = { mc: Question[]; isian: Question[]; uraian: Question[] };

export const OLIM_FINAL: OlimFinal = {
  mc: [
    // Bab 1
    MC(r`Nilai $\frac12 + \frac16 + \frac1{12} + \frac1{20} + \cdots + \frac1{2450}$ adalah …`, [r`$\frac{48}{49}$`, r`$\frac{49}{50}$`, r`$\frac{50}{51}$`, "$1$"], "B",
      r`Suku ke-$k$ adalah $\frac1{k(k+1)} = \frac1k - \frac1{k+1}$, dan $2450 = 49 \cdot 50$. Jumlahnya meluruh menjadi $1 - \frac1{50} = \frac{49}{50}$.`),
    MC(r`Jumlah angka-angka dari bilangan $10^{25} - 25$ adalah …`, ["210", "213", "219", "225"], "C",
      r`$10^{25} - 25 = 99\ldots975$: dua puluh tiga angka 9 lalu $75$. Jumlah angkanya $23 \cdot 9 + 7 + 5 = 219$.`),
    // Bab 2
    MC("Andi dapat menyelesaikan suatu pekerjaan sendirian dalam 12 hari, dan Budi dalam 18 hari. Mereka bekerja bersama selama 4 hari, lalu Andi berhenti dan Budi menyelesaikan sisanya sendirian. Berapa hari pekerjaan itu selesai, dihitung dari hari pertama?",
      ["10", "11", "12", "13"], "C",
      r`Bersama, sehari mereka menyelesaikan $\frac1{12} + \frac1{18} = \frac5{36}$; dalam 4 hari $\frac{20}{36} = \frac59$. Sisanya $\frac49$ dikerjakan Budi dalam $\frac49 \cdot 18 = 8$ hari. Totalnya $4 + 8 = 12$ hari.`),
    MC("Sebuah toko menjual barang seharga Rp138.000 dan mendapat untung 15% dari harga beli. Berapa harga belinya?", ["Rp117.300", "Rp118.000", "Rp120.000", "Rp123.000"], "C",
      r`Harga jual $= 115\%$ harga beli, jadi harga beli $= 138\,000 : 1{,}15 = 120\,000$.`),
    // Bab 3
    MC(r`Jika $x - \frac1x = 3$, maka $x^4 + \frac1{x^4} = \ldots$`, ["117", "119", "121", "123"], "B",
      r`Kuadratkan: $x^2 - 2 + \frac1{x^2} = 9$, jadi $x^2 + \frac1{x^2} = 11$. Kuadratkan lagi: $x^4 + 2 + \frac1{x^4} = 121$, jadi $x^4 + \frac1{x^4} = 119$.`),
    MC(r`Jika $3x + 2y = 24$ dan $2x - y = 2$, maka $xy = \ldots$`, ["20", "24", "28", "30"], "B",
      r`Dari persamaan kedua $y = 2x - 2$. Substitusi: $3x + 4x - 4 = 24$, jadi $x = 4$ dan $y = 6$. Maka $xy = 24$.`),
    // Bab 4
    MC(r`Angka satuan dari $3^{2026}$ adalah …`, ["1", "3", "7", "9"], "D",
      r`Angka satuan pangkat 3 berulang $3, 9, 7, 1$ dengan periode 4. Karena $2026 = 4 \cdot 506 + 2$, angka satuannya sama dengan $3^2$, yaitu $9$.`),
    MC("Banyaknya pembagi positif dari 720 adalah …", ["24", "28", "30", "36"], "C",
      r`$720 = 2^4 \cdot 3^2 \cdot 5$, jadi banyak pembaginya $(4 + 1)(2 + 1)(1 + 1) = 30$.`),
    // Bab 5
    MC("Ada berapa bilangan genap empat angka yang keempat angkanya berbeda?", ["2.240", "2.296", "2.320", "2.520"], "B",
      r`Satuan 0: $9 \cdot 8 \cdot 7 = 504$. Satuan 2, 4, 6 atau 8: angka ribuan punya 8 pilihan (bukan 0, bukan angka satuan), lalu $8 \cdot 7$, jadi $4 \cdot 8 \cdot 8 \cdot 7 = 1792$. Totalnya $504 + 1792 = 2296$.`),
    MC("Dua dadu dilempar bersamaan. Peluang jumlah mata dadunya bilangan prima adalah …", [r`$\frac13$`, r`$\frac5{12}$`, r`$\frac7{18}$`, r`$\frac12$`], "B",
      r`Jumlah prima: 2 (1 cara), 3 (2), 5 (4), 7 (6), 11 (2), totalnya 15 dari 36. Peluangnya $\frac{15}{36} = \frac5{12}$.`),
    // Bab 6
    MC("Segitiga siku-siku memiliki sisi siku-siku 20 dan 21. Jari-jari lingkaran dalamnya adalah …", ["5", "6", "7", "8"], "B",
      r`Sisi miringnya $\sqrt{400 + 441} = 29$. Pada segitiga siku-siku $r = \frac{a + b - c}2 = \frac{20 + 21 - 29}2 = 6$.`),
    MC(r`Setiap sudut dalam sebuah segi-$n$ beraturan besarnya $156^\circ$. Banyaknya diagonal segi-$n$ itu adalah …`, ["75", "85", "90", "105"], "C",
      r`Sudut luarnya $24^\circ$, jadi $n = 360 : 24 = 15$. Banyak diagonalnya $\frac{15 \cdot 12}2 = 90$.`),
    // Bab 7
    MC(r`Akar-akar persamaan $x^2 - 7x + 3 = 0$ adalah $p$ dan $q$. Nilai $p^3 + q^3$ adalah …`, ["280", "301", "322", "343"], "A",
      r`$p + q = 7$ dan $pq = 3$. Maka $p^3 + q^3 = (p + q)^3 - 3pq(p + q) = 343 - 63 = 280$.`),
    MC(r`Nilai terkecil dari $x^2 - 6x + y^2 + 4y + 20$ untuk $x$, $y$ bilangan real adalah …`, ["3", "7", "11", "20"], "B",
      r`$x^2 - 6x + y^2 + 4y + 20 = (x - 3)^2 + (y + 2)^2 + 7$, terkecil $7$ saat $x = 3$, $y = -2$.`),
    // Bab 8
    MC(r`Banyaknya angka nol di ujung kanan $125!$ adalah …`, ["25", "30", "31", "32"], "C",
      r`Hitung faktor 5: $\lfloor 125/5 \rfloor + \lfloor 125/25 \rfloor + \lfloor 125/125 \rfloor = 25 + 5 + 1 = 31$.`),
    MC(r`Sisa pembagian $2^{100}$ oleh 7 adalah …`, ["1", "2", "4", "6"], "B",
      r`$2^3 = 8 \equiv 1 \pmod 7$. Karena $100 = 3 \cdot 33 + 1$, $2^{100} \equiv 2 \pmod 7$.`),
    // Bab 9
    MC(r`Banyaknya penyelesaian bilangan bulat $a + b + c = 15$ dengan $a, b, c \ge 2$ adalah …`, ["45", "55", "66", "78"], "B",
      r`Misalkan $a = a' + 2$, dan seterusnya. Maka $a' + b' + c' = 9$ dengan $a', b', c' \ge 0$, yang banyaknya $\binom{11}{2} = 55$.`),
    MC("Banyaknya susunan berbeda dari huruf-huruf kata OLIMPIADE adalah …", ["40.320", "90.720", "181.440", "362.880"], "C",
      r`Ada 9 huruf dengan huruf I muncul dua kali, jadi $\frac{9!}{2!} = 181\,440$.`),
    // Bab 10
    MC(r`Dari titik $P$ di luar lingkaran ditarik garis singgung $PA$ dengan $PA = 12$. Sebuah garis lain dari $P$ memotong lingkaran di $B$ dan $C$, dengan $B$ di antara $P$ dan $C$, dan $PB = 8$. Panjang $BC$ adalah …`,
      ["8", "10", "12", "18"], "B",
      r`Kuasa titik: $PA^2 = PB \cdot PC$, jadi $144 = 8 \cdot PC$ dan $PC = 18$. Maka $BC = 18 - 8 = 10$.`),
    MC("Jari-jari lingkaran luar segitiga dengan panjang sisi 13, 14 dan 15 adalah …", ["$7$", r`$\frac{65}8$`, r`$\frac{33}4$`, r`$\frac{17}2$`], "B",
      r`Dengan Heron, $s = 21$ dan luasnya $\sqrt{21 \cdot 8 \cdot 7 \cdot 6} = 84$. Maka $R = \frac{abc}{4L} = \frac{13 \cdot 14 \cdot 15}{336} = \frac{65}8$.`),
  ],

  isian: [
    // Bab 1
    N(r`Hitung $\frac1{1 + \sqrt2} + \frac1{\sqrt2 + \sqrt3} + \frac1{\sqrt3 + \sqrt4} + \cdots + \frac1{\sqrt{99} + \sqrt{100}}$.`, 9,
      r`Rasionalkan: $\frac1{\sqrt k + \sqrt{k + 1}} = \sqrt{k + 1} - \sqrt k$. Jumlahnya meluruh menjadi $\sqrt{100} - \sqrt1 = 9$.`),
    // Bab 2
    N("Ada 40 liter larutan garam berkadar 15%. Berapa liter air murni yang harus ditambahkan supaya kadarnya menjadi 10%?", 20,
      r`Garamnya $0{,}15 \cdot 40 = 6$ liter dan tetap. Supaya $6 : (40 + w) = 0{,}1$, harus $40 + w = 60$, jadi $w = 20$.`),
    // Bab 3
    Fr(r`Tentukan jumlah semua bilangan real $x$ yang memenuhi $|2x - 5| = x + 1$. ${FRAC}`, "22/3",
      r`$2x - 5 = x + 1$ memberi $x = 6$; $2x - 5 = -(x + 1)$ memberi $x = \frac43$. Keduanya membuat $x + 1 \ge 0$, jadi keduanya berlaku. Jumlahnya $6 + \frac43 = \frac{22}3$.`),
    // Bab 4
    N("Tentukan bilangan asli terkecil yang bersisa 2 jika dibagi 3, bersisa 3 jika dibagi 5, dan bersisa 4 jika dibagi 7.", 53,
      r`Bersisa 3 jika dibagi 5: $3, 8, 13, 18, 23, 28, 33, 38, 43, 48, 53, \ldots$; yang bersisa 2 jika dibagi 3 di antaranya $8, 23, 38, 53, \ldots$ (selisih 15). Dari $8, 23, 38, 53$ yang bersisa 4 jika dibagi 7 pertama kali adalah $53$.`),
    // Bab 5
    N(r`Berapa banyak himpunan bagian dari $\{1, 2, 3, \ldots, 10\}$ (termasuk himpunan kosong) yang tidak memuat dua bilangan berurutan?`, 144,
      r`Misalkan $a_n$ banyaknya untuk $\{1, \ldots, n\}$. Jika $n$ tidak dipilih ada $a_{n-1}$ cara; jika dipilih, $n - 1$ tidak boleh, jadi $a_{n-2}$ cara. Maka $a_n = a_{n-1} + a_{n-2}$ dengan $a_1 = 2$, $a_2 = 3$: $5, 8, 13, 21, 34, 55, 89, 144$. Jadi $a_{10} = 144$.`),
    // Bab 6
    N(r`Persegi $ABCD$ bersisi 12 dengan $A(0, 0)$, $B(12, 0)$, $C(12, 12)$, $D(0, 12)$. Titik $E$ titik tengah $BC$, dan $F$ pada $CD$ dengan $CF = 4$. Berapa luas segitiga $AEF$?`, 48,
      r`$E(12, 6)$ dan $F(8, 12)$. Luasnya $144 - [ABE] - [ECF] - [FDA] = 144 - 36 - 12 - 48 = 48$.`),
    // Bab 7
    N(r`Bilangan real $a$, $b$, $c$ memenuhi $a + b + c = 6$, $ab + bc + ca = 11$ dan $abc = 6$. Hitung $a^3 + b^3 + c^3$.`, 36,
      r`$a^3 + b^3 + c^3 = (a + b + c)^3 - 3(a + b + c)(ab + bc + ca) + 3abc = 216 - 198 + 18 = 36$.`),
    // Bab 8
    N(r`Tentukan dua angka terakhir dari $7^{2026}$ (tulis sebagai bilangan dua angka).`, 49,
      r`$7^4 = 2401 \equiv 1 \pmod{100}$. Karena $2026 = 4 \cdot 506 + 2$, $7^{2026} \equiv 7^2 = 49 \pmod{100}$.`),
    // Bab 9
    N(`Delapan orang duduk mengelilingi meja bundar. Ada berapa susunan duduk (susunan yang hanya berbeda putaran dianggap sama) jika dua orang tertentu tidak boleh duduk bersebelahan? ${BIG}`, 3600,
      r`Semua susunan: $7! = 5040$. Yang keduanya bersebelahan: satukan mereka, $6! \cdot 2 = 1440$. Jadi $5040 - 1440 = 3600$.`),
    // Bab 10
    Fr(r`Segitiga $ABC$ dengan $AB = AC = 10$ dan $BC = 12$. Berapa jarak antara pusat lingkaran dalam dan pusat lingkaran luarnya? ${FRAC}`, "5/4",
      r`Tingginya 8, luasnya 48, $s = 16$, jadi $r = 3$ dan $R = \frac{10 \cdot 10 \cdot 12}{4 \cdot 48} = \frac{25}4$. Keduanya pada garis tinggi dari $A$: pusat dalam berjarak $3$ dari $BC$, pusat luar berjarak $8 - \frac{25}4 = \frac74$ dari $BC$. Jaraknya $3 - \frac74 = \frac54$.`),
  ],

  uraian: [
    worked(20, r`Tentukan banyaknya bilangan bulat positif $n$ sehingga $\dfrac{n^2 + 2026}{n + 3}$ juga bilangan bulat. Tulis prosesnya, lalu tulis banyaknya di kotak jawaban akhir.`, "7", 4,
      [
        [r`Menulis $n^2 + 2026 = (n + 3)(n - 3) + 2035$ (atau cara setara), sehingga $n + 3$ harus membagi $2035$`, 6],
        [r`Memfaktorkan $2035 = 5 \cdot 11 \cdot 37$ dan mendaftar pembaginya`, 4],
        [r`Memilih pembagi yang memberi $n$ positif ($n + 3 \ge 4$) dan mendaftar ketujuh nilai $n$`, 6],
      ],
      r`$n^2 + 2026 = (n + 3)(n - 3) + 2035$, jadi pecahan itu bulat tepat jika $n + 3$ membagi $2035 = 5 \cdot 11 \cdot 37$. Pembagi positif $2035$ adalah $1, 5, 11, 37, 55, 185, 407, 2035$. Karena $n \ge 1$, $n + 3 \ge 4$, jadi $n + 3 \in \{5, 11, 37, 55, 185, 407, 2035\}$, yaitu $n = 2, 8, 34, 52, 182, 404, 2032$. Ada $7$ bilangan.`),
    worked(20, r`Ada berapa bilangan bulat dari 1 sampai 1000 yang tidak habis dibagi 2, tidak habis dibagi 3, dan tidak habis dibagi 5? Tulis prosesnya, lalu tulis banyaknya di kotak jawaban akhir.`, "266", 4,
      [
        [r`Menghitung banyak kelipatan 2, 3 dan 5 sampai 1000: $500$, $333$, $200$`, 4],
        [r`Menghitung kelipatan 6, 10, 15 dan 30: $166$, $100$, $66$, $33$`, 4],
        [r`Memakai inklusi-eksklusi dengan tanda yang benar: $734$ bilangan habis dibagi paling sedikit satu di antaranya`, 6],
        [r`Mengurangkan dari 1000`, 2],
      ],
      r`Kelipatan 2, 3, 5: $500$, $333$, $200$. Kelipatan 6, 10, 15: $166$, $100$, $66$. Kelipatan 30: $33$. Yang habis dibagi paling sedikit satu: $500 + 333 + 200 - 166 - 100 - 66 + 33 = 734$. Jadi yang tidak habis dibagi ketiganya $1000 - 734 = 266$.`),
    worked(20, r`Pada segitiga $ABC$, garis bagi sudut $A$ memotong sisi $BC$ di $D$. Buktikan bahwa $\frac{BD}{DC} = \frac{AB}{AC}$. (Soal pembuktian.)`, "", 0,
      [
        [r`Menyatakan bahwa $\triangle ABD$ dan $\triangle ADC$ punya tinggi yang sama dari $A$ ke $BC$, sehingga $[ABD] : [ADC] = BD : DC$`, 6],
        [r`Menyatakan bahwa $D$ pada garis bagi sudut $A$ berjarak sama ke $AB$ dan ke $AC$ (misalnya $h$), sehingga $[ABD] = \frac12 AB \cdot h$ dan $[ADC] = \frac12 AC \cdot h$`, 8],
        [r`Menyamakan kedua perbandingan luas dan menyimpulkan $\frac{BD}{DC} = \frac{AB}{AC}$`, 6],
      ],
      r`Segitiga $ABD$ dan $ADC$ punya tinggi yang sama dari $A$ ke garis $BC$, jadi $\frac{[ABD]}{[ADC]} = \frac{BD}{DC}$. Titik $D$ terletak pada garis bagi sudut $A$, jadi jaraknya ke $AB$ dan ke $AC$ sama, misalnya $h$. Dengan alas $AB$ dan $AC$: $[ABD] = \frac12 AB \cdot h$ dan $[ADC] = \frac12 AC \cdot h$, jadi $\frac{[ABD]}{[ADC]} = \frac{AB}{AC}$. Kedua perbandingan itu sama, maka $\frac{BD}{DC} = \frac{AB}{AC}$. $\blacksquare$`),
  ],
};
