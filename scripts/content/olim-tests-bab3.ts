/**
 * Bab 3: Aljabar Dasar — Ujian Bab 3 and Ujian Tantangan Bab 3, over Operasi
 * Hitung Bentuk Aljabar, Pertidaksamaan pada Bilangan Rasional, and Aljabar
 * Level 1–3. Answers recomputed in check-olim-pairs.py t3.
 */
import { BIG, NEG, r } from "./olim-pairs-helpers";
import { MC, N, worked, type OlimBabTests } from "./olim-tests-types";

export const TESTS_BAB3: OlimBabTests = {
  bab: 3,
  ujian: [
    N(r`Sederhanakan $3(2x - 5) - 4(x - 3)$ menjadi $ax + b$. Berapa $a - b$?`, 5, r`$6x - 15 - 4x + 12 = 2x - 3$, jadi $a - b = 2 - (-3) = 5$.`),
    N(r`Berapa koefisien $x^2$ pada hasil $(2x + 3)(x^2 - x + 4)$?`, 1, r`Suku $x^2$: $2x \cdot (-x) + 3 \cdot x^2 = -2x^2 + 3x^2 = x^2$.`),
    N(r`Hitung $(x + 4)^2 - (x - 4)^2$ untuk $x = 25$.`, 400, r`$(x + 4)^2 - (x - 4)^2 = 16x = 400$.`),
    N(r`$x^2 - 5x - 24 = (x + p)(x + q)$ dengan $p < q$. Berapa $q$?`, 3, r`$pq = -24$ dan $p + q = -5$: $p = -8$, $q = 3$.`),
    N(r`Diketahui $a - b = 3$ dan $ab = 10$. Berapa $a^2 + b^2$?`, 29, r`$a^2 + b^2 = (a - b)^2 + 2ab = 9 + 20 = 29$.`),
    N(r`Berapa bilangan bulat terkecil $x$ yang memenuhi $5x + 3 > 2x + 20$?`, 6, r`$3x > 17$, jadi $x > 5\frac23$: yang terkecil 6.`),
    N(r`Ada berapa bilangan bulat $x$ yang memenuhi $-5 < 2x + 1 \le 9$?`, 7, r`$-6 < 2x \le 8$, jadi $-3 < x \le 4$: $-2, -1, \ldots, 4$, ada 7.`),
    N(r`Ada berapa bilangan bulat $x$ yang memenuhi $|x - 1| \le 4$?`, 9, r`$-4 \le x - 1 \le 4$, jadi $-3 \le x \le 5$: ada 9.`),
    N("Tarif parkir Rp3.000 untuk jam pertama dan Rp2.000 untuk setiap jam berikutnya. Dengan uang Rp15.000, paling lama berapa jam penuh sebuah mobil bisa diparkir?", 7,
      r`$3000 + 2000(h - 1) \le 15\,000$ memberi $h - 1 \le 6$, jadi 7 jam.`),
    N(r`Ada berapa bilangan bulat $a$ sehingga $\dfrac14 < \dfrac{a}{20} < \dfrac23$?`, 8, r`$5 < a < 13\frac13$, jadi $a = 6, \ldots, 13$: ada 8.`),
    N(r`Selesaikan $3(x + 4) = 5x - 6$.`, 9, r`$3x + 12 = 5x - 6$, jadi $2x = 18$ dan $x = 9$.`),
    N(r`Diketahui $x + 2y = 11$ dan $3x - y = 5$. Berapa $y$?`, 4, r`Dari yang kedua $y = 3x - 5$; masukkan: $7x - 10 = 11$, jadi $x = 3$ dan $y = 4$.`),
    N("Tiga bilangan genap berurutan berjumlah 108. Berapa bilangan yang terbesar?", 38, r`Yang tengah $108 : 3 = 36$, jadi 34, 36, 38.`),
    N(r`Diketahui $2a - 3b = 4$. Berapa $6a - 9b - 7$?`, 5, r`$6a - 9b = 3(2a - 3b) = 12$, jadi $12 - 7 = 5$.`),
    N(`Harga 2 apel dan 3 jeruk Rp17.000, sedangkan 3 apel dan 2 jeruk Rp18.000. Berapa rupiah harga 1 apel? ${BIG}`, 4000,
      r`Jumlahkan: $5(a + j) = 35\,000$, jadi $a + j = 7000$. Kurangkan: $a - j = 1000$. Jadi $a = 4000$.`),
    N(r`Hitung $63^2 - 37^2$.`, 2600, r`$(63 - 37)(63 + 37) = 26 \times 100 = 2600$.`),
    N(r`Berapa akar positif $x^2 - 2x - 15 = 0$?`, 5, r`$(x - 5)(x + 3) = 0$, jadi akar positifnya 5.`),
    N(r`Akar-akar $x^2 - 7x + 4 = 0$ adalah $\alpha$ dan $\beta$. Berapa $\alpha^2 + \beta^2$?`, 41, r`$(\alpha + \beta)^2 - 2\alpha\beta = 49 - 8 = 41$.`),
    N(r`Diketahui $f(x) = 2x + 1$ dan $g(x) = x^2$. Berapa $(g \circ f)(2)$?`, 25, r`$f(2) = 5$, lalu $g(5) = 25$.`),
    N(r`Diketahui $f(3x - 1) = 6x + 5$ untuk setiap $x$. Berapa $f(8)$?`, 23, r`$3x - 1 = 8$ saat $x = 3$, jadi $f(8) = 18 + 5 = 23$.`),
    N(r`Berapa nilai minimum $x^2 + 10x + 30$?`, 5, r`$(x + 5)^2 + 5 \ge 5$, tercapai saat $x = -5$.`),
    N(r`Berapa nilai maksimum $-x^2 + 4x + 5$?`, 9, r`$-(x - 2)^2 + 9 \le 9$, tercapai saat $x = 2$.`),
    N(r`Untuk $x > 0$, berapa nilai minimum $9x + \dfrac4x$?`, 12, r`AM-GM: $9x + \frac4x \ge 2\sqrt{36} = 12$, tercapai saat $x = \frac23$.`),
    N("Keliling sebuah persegi panjang 40 cm. Berapa cm² luas terbesarnya?", 100, r`Panjang $+$ lebar $= 20$; hasil kali terbesar saat keduanya 10: $100$.`),
    MC(r`Untuk setiap bilangan real $x$, nilai $x^2 - 6x + 10$…`, ["selalu lebih dari 0", "bisa sama dengan 0", "bisa negatif", "selalu sama dengan 1"], "A",
      r`$x^2 - 6x + 10 = (x - 3)^2 + 1 \ge 1 > 0$. Nilainya 1 hanya saat $x = 3$.`),
  ],
  tantangan: [
    N(r`Berapa koefisien $x^2$ pada hasil $(x + 1)(x + 2)(x + 3)(x + 4)$?`, 35,
      r`Suku $x^2$ muncul dari memilih dua konstanta: $1 \cdot 2 + 1 \cdot 3 + 1 \cdot 4 + 2 \cdot 3 + 2 \cdot 4 + 3 \cdot 4 = 35$.`),
    N(r`Diketahui $x + y = 7$ dan $xy = 10$. Berapa $x^4 + y^4$?`, 641, r`$x^2 + y^2 = 49 - 20 = 29$, lalu $x^4 + y^4 = 29^2 - 2 \cdot 10^2 = 641$.`),
    N(r`Ada berapa bilangan bulat $x$ yang memenuhi $|x + 1| + |x - 4| \le 11$?`, 12,
      r`Di antara $-1$ dan $4$ nilainya selalu 5. Untuk $x > 4$: $2x - 3 \le 11$, jadi $x \le 7$. Untuk $x < -1$: $3 - 2x \le 11$, jadi $x \ge -4$. Jadi $-4 \le x \le 7$: ada 12.`),
    N(r`Berapa bilangan asli terkecil $n$ sehingga $\dfrac{n}{n + 5} > 0{,}9$?`, 46, r`$n > 0{,}9n + 4{,}5$, jadi $n > 45$: yang terkecil 46.`),
    N(r`Salah satu akar $x^2 - 12x + k = 0$ tiga kali akar yang lain. Berapa $k$?`, 27, r`Akar $r$ dan $3r$: $4r = 12$, jadi $r = 3$ dan $k = 3 \cdot 9 = 27$.`),
    N(r`Berapa nilai minimum $(x - 2)(x - 4)(x - 6)(x - 8)$? ${NEG}`, -16,
      r`Pasangkan: $(x - 2)(x - 8) = t + 16$ dan $(x - 4)(x - 6) = t + 24$ dengan $t = x^2 - 10x \ge -25$. $(t + 16)(t + 24) = (t + 20)^2 - 16 \ge -16$, tercapai saat $t = -20$.`),
    N(r`Bilangan positif $a$ dan $b$ memenuhi $ab = 36$. Berapa nilai minimum $a + 9b$?`, 36, r`AM-GM: $a + 9b \ge 2\sqrt{9ab} = 2\sqrt{324} = 36$, tercapai saat $a = 18$, $b = 2$.`),
    worked(17, r`Diketahui $x - \dfrac1x = 3$. Tentukan nilai $x^3 - \dfrac1{x^3}$ tanpa mencari $x$. Tulis prosesnya, lalu tulis hasilnya di kotak jawaban akhir.`, "36", 4,
      [[r`Memakai $\left(x - \frac1x\right)^3 = x^3 - \frac1{x^3} - 3\left(x - \frac1x\right)$`, 7], [r`Menghitung $27 + 9 = 36$`, 6]],
      r`$\left(x - \frac1x\right)^3 = x^3 - 3x + \frac3x - \frac1{x^3} = x^3 - \frac1{x^3} - 3\left(x - \frac1x\right)$. Jadi $x^3 - \frac1{x^3} = 27 + 3 \cdot 3 = 36$.`),
    worked(17, r`Bilangan positif $x$ dan $y$ memenuhi $3x + 4y = 48$. Tentukan nilai maksimum $xy$ dan kapan tercapai. Tulis prosesnya, lalu tulis nilai maksimumnya di kotak jawaban akhir.`, "48", 4,
      [[r`Menerapkan AM-GM pada $3x$ dan $4y$: $3x \cdot 4y \le 24^2$`, 7], [r`Menyimpulkan $xy \le 48$ dan memeriksa kesamaan di $x = 8$, $y = 6$`, 6]],
      r`AM-GM: $\sqrt{3x \cdot 4y} \le \frac{3x + 4y}2 = 24$, jadi $12xy \le 576$ dan $xy \le 48$. Kesamaan saat $3x = 4y = 24$, yaitu $x = 8$ dan $y = 6$: $xy = 48$.`),
    worked(17, r`Buktikan bahwa $x^2 + y^2 + 2 \ge 2(x + y)$ untuk semua bilangan real $x$ dan $y$, dan tentukan kapan tanda sama dengan berlaku. (Soal pembuktian.)`, "", 0,
      [[r`Memindahkan semua suku ke satu ruas: $x^2 - 2x + 1 + y^2 - 2y + 1 \ge 0$`, 6], [r`Menulisnya sebagai $(x - 1)^2 + (y - 1)^2 \ge 0$ dan menyimpulkan`, 7], [r`Menyebut tanda sama dengan berlaku tepat saat $x = y = 1$`, 4]],
      r`$x^2 + y^2 + 2 - 2x - 2y = (x - 1)^2 + (y - 1)^2 \ge 0$, karena kuadrat bilangan real tidak negatif. Tanda sama dengan berlaku tepat saat $x = 1$ dan $y = 1$. $\blacksquare$`),
  ],
};
