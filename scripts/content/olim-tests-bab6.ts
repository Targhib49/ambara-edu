/**
 * Bab 6: Geometri Dasar — Ujian Bab 6 and Ujian Tantangan Bab 6, over Luas
 * Bangun Datar yang Beririsan, Luas Arsiran Segiempat, and Geometri Level 1–3.
 * Figures are described in words or coordinates. Answers recomputed in
 * check-olim-pairs.py t6.
 */
import { FRAC, r } from "./olim-pairs-helpers";
import { Fr, N, worked, type OlimBabTests } from "./olim-tests-types";

export const TESTS_BAB6: OlimBabTests = {
  bab: 6,
  ujian: [
    N("Persegi panjang 12 cm × 7 cm dan persegi bersisi 6 cm saling tumpang tindih, dan irisannya persegi panjang 4 cm × 3 cm. Berapa cm² luas daerah yang tertutup?", 108,
      r`$84 + 36 - 12 = 108$.`),
    N("Pada soal yang sama (12 × 7 dan persegi 6 dengan irisan 4 × 3), berapa cm² luas daerah yang tertutup tepat satu bangun?", 96, r`$84 + 36 - 2 \times 12 = 96$.`),
    N("Persegi bersisi 16 cm. Sebuah persegi lain yang lebih besar diletakkan dengan salah satu titik sudutnya tepat di pusat persegi pertama. Berapa cm² luas irisannya?", 64,
      r`Irisannya selalu seperempat persegi pertama: $\frac14 \times 256 = 64$.`),
    N(r`Jajargenjang $ABCD$ luasnya 96 cm², dan $P$ titik pada sisi $CD$. Berapa cm² luas segitiga $ABP$?`, 48, r`Alas $AB$ dan tinggi jajargenjang: setengah luas, $48$.`),
    N(r`Persegi panjang $ABCD$ dengan $A(0, 0)$, $B(10, 0)$, $C(10, 8)$, $D(0, 8)$. Titik $E(6, 0)$ dan $F(10, 5)$. Berapa luas segitiga $DEF$?`, 31,
      r`$80 - [ADE] - [EBF] - [FCD] = 80 - 24 - 10 - 15 = 31$.`),
    N(r`Trapesium $ABCD$ dengan $AB \parallel CD$, dan diagonalnya berpotongan di $O$. Luas $AOB$ 25 cm² dan luas $COD$ 4 cm². Berapa cm² luas $AOD$?`, 10,
      r`$[AOD]^2 = [AOB] \cdot [COD] = 100$, jadi $[AOD] = 10$.`),
    N("Berapa derajat jumlah sudut dalam segi-10?", 1440, r`$(10 - 2) \times 180 = 1440$.`),
    N(r`Setiap sudut dalam sebuah segi-$n$ beraturan besarnya $144^\circ$. Berapa $n$?`, 10, r`Sudut luarnya $36^\circ$, jadi $n = 360 : 36 = 10$.`),
    N("Segitiga siku-siku memiliki sisi siku-siku 20 dan 21. Berapa panjang sisi miringnya?", 29, r`$\sqrt{400 + 441} = \sqrt{841} = 29$.`),
    N(r`Berapa jarak titik $(-2, 3)$ dan $(4, 11)$?`, 10, r`$\sqrt{6^2 + 8^2} = 10$.`),
    N("Segitiga sama kaki memiliki sisi 13, 13, dan 10. Berapa luasnya?", 60, r`Tinggi ke alas 10: $\sqrt{169 - 25} = 12$, jadi luasnya $\frac12 \times 10 \times 12 = 60$.`),
    N("Sebuah balok berukuran 2 × 6 × 9. Berapa panjang diagonal ruangnya?", 11, r`$\sqrt{4 + 36 + 81} = 11$.`),
    N(r`Berapa luas segitiga dengan titik sudut $(1, 1)$, $(7, 1)$, dan $(4, 9)$?`, 24, r`Alas 6 (mendatar) dan tinggi 8: $\frac12 \times 6 \times 8 = 24$.`),
    N(r`Pada segitiga $ABC$, $DE \parallel BC$ dengan $D$ pada $AB$ dan $E$ pada $AC$. $AD = 5$, $DB = 3$, dan $BC = 16$. Berapa $DE$?`, 10, r`$\frac{DE}{16} = \frac58$, jadi $DE = 10$.`),
    N(r`Sudut pusat yang menghadap busur $PQ$ besarnya $130^\circ$. Berapa derajat sudut keliling yang menghadap busur yang sama?`, 65, r`Setengah sudut pusat: $65^\circ$.`),
    N("Sebuah titik berjarak 25 cm dari pusat lingkaran berjari-jari 7 cm. Berapa cm panjang garis singgung dari titik itu ke lingkaran?", 24, r`$\sqrt{625 - 49} = 24$.`),
    N(r`Tali busur $AB$ dan $CD$ berpotongan di $P$ dengan $AP = 6$, $PB = 4$, dan $CP = 3$. Berapa $PD$?`, 8, r`$AP \cdot PB = CP \cdot PD$: $24 = 3 \cdot PD$.`),
    N(r`Dari titik $P$ di luar lingkaran, garis potong memotong lingkaran di $A$ lalu $B$ dengan $PA = 5$ dan $PB = 20$. Berapa panjang garis singgung dari $P$?`, 10, r`$PT^2 = PA \cdot PB = 100$.`),
    N("Dua segitiga sebangun dengan perbandingan sisi 2 : 7. Luas segitiga kecil 8 cm². Berapa cm² luas segitiga besar?", 98, r`Perbandingan luas $4 : 49$: $8 \times \frac{49}4 = 98$.`),
    Fr(r`Pada segitiga $ABC$, $AD$, $BE$, $CF$ bertemu di satu titik dengan $\frac{AF}{FB} = 3$ dan $\frac{BD}{DC} = \frac12$. Berapa $\frac{CE}{EA}$? ${FRAC}`, "2/3",
      r`Ceva: $3 \cdot \frac12 \cdot \frac{CE}{EA} = 1$.`),
    N(r`Garis berat $AD$ pada segitiga $ABC$ panjangnya 27 cm dan melalui titik berat $G$. Berapa cm $AG$?`, 18, r`$AG = \frac23 \times 27 = 18$.`),
    N(r`Segiempat tali busur $ABCD$ memiliki $AB = 3$, $BC = 4$, $CD = 5$, dan $DA = 6$. Berapa $AC \times BD$?`, 39, r`Ptolemy: $3 \cdot 5 + 4 \cdot 6 = 39$.`),
    N(r`Segitiga sama sisi $ABC$ terletak di dalam lingkaran, dan $P$ pada busur $BC$ yang tidak memuat $A$, dengan $PB = 6$ dan $PC = 9$. Berapa $PA$?`, 15, r`$PA = PB + PC = 15$ (Ptolemy pada $ABPC$).`),
    N(r`Kubus $ABCD.EFGH$ berusuk 12 cm, dengan $E$ tepat di atas $A$. Bidang melalui $B$, $D$, dan $E$ memotong kubus. Berapa cm³ volume bagian kecil yang memuat $A$?`, 288,
      r`Bagian itu limas $E.ABD$: alas $ABD$ berluas 72 dan tinggi $AE = 12$, jadi $\frac13 \times 72 \times 12 = 288$.`),
    Fr(r`Pada segitiga $ABC$, $D$ titik tengah $BC$ dan $E$ pada $AC$ dengan $AE : EC = 1 : 3$. $BE$ memotong $AD$ di $P$. Berapa $\frac{AP}{PD}$? ${FRAC}`, "2/3",
      r`Menelaus pada $ADC$ dengan garis $B$–$P$–$E$: $\frac{AP}{PD} \cdot \frac{DB}{BC} \cdot \frac{CE}{EA} = \frac{AP}{PD} \cdot \frac12 \cdot 3 = 1$.`),
  ],
  tantangan: [
    N("Berapa luas segitiga dengan sisi 17, 25, dan 28?", 210, r`Heron: $s = 35$, luas $= \sqrt{35 \cdot 18 \cdot 10 \cdot 7} = \sqrt{44\,100} = 210$.`),
    N(r`Pada persegi bersisi 7 cm digambar dua seperempat lingkaran berjari-jari 7 yang berpusat di dua titik sudut berhadapan. Berapa cm² luas lensa tempat keduanya beririsan? (pakai $\pi = \frac{22}7$)`, 28,
      r`Lensa $= 2 \times \frac14 \pi r^2 - s^2 = 2 \times 38{,}5 - 49 = 28$.`),
    N(r`Trapesium $ABCD$ dengan $AB \parallel CD$, $AB = 15$ cm, dan $CD = 10$ cm. Diagonalnya berpotongan di $O$, dan luas $COD$ 12 cm². Berapa cm² luas trapesium?`, 75,
      r`$AOB \sim COD$ dengan perbandingan $3 : 2$, jadi $[AOB] = 27$, dan $[AOD] = [BOC] = \sqrt{27 \cdot 12} = 18$. Totalnya $27 + 12 + 18 + 18 = 75$.`),
    N("Di dalam lingkaran berjari-jari 13 cm ada dua tali busur sejajar sepanjang 10 cm dan 24 cm, di sisi pusat yang sama. Berapa cm jarak kedua tali busur?", 7,
      r`Jarak dari pusat: $\sqrt{169 - 25} = 12$ dan $\sqrt{169 - 144} = 5$. Di sisi yang sama: $12 - 5 = 7$.`),
    N("Dua lingkaran berjari-jari 10 cm dan 2 cm dengan jarak pusat 17 cm. Berapa cm panjang garis singgung persekutuan luarnya?", 15, r`$\sqrt{17^2 - 8^2} = 15$.`),
    N(r`$P$ titik di dalam persegi panjang $ABCD$. Luas $PAB = 18$, $PBC = 24$, dan $PCD = 30$. Berapa luas persegi panjang $ABCD$?`, 96,
      r`$[PAB] + [PCD]$ selalu setengah luas, jadi luasnya $2(18 + 30) = 96$.`),
    N(r`Luas segitiga $ABC$ 90 cm². $D$ titik tengah $BC$, $E$ pada $AC$ dengan $AE : EC = 2 : 1$, dan $BE$ memotong $AD$ di $P$. Berapa cm² luas segitiga $ABP$?`, 36,
      r`Menelaus pada $ADC$: $\frac{AP}{PD} \cdot \frac12 \cdot \frac12 = 1$, jadi $AP : PD = 4 : 1$. $[ABD] = 45$, dan $[ABP] = \frac45 \times 45 = 36$.`),
    worked(17, r`Segitiga $ABC$ siku-siku di $C$ dengan $AC = 15$ dan $BC = 20$, dan $CD$ garis tinggi ke sisi miring $AB$. Tentukan panjang $CD$. Tulis prosesnya, lalu tulis $CD$ di kotak jawaban akhir.`, "12", 4,
      [[r`Menghitung $AB = \sqrt{15^2 + 20^2} = 25$`, 5], [r`Menyamakan dua cara menghitung luas: $\frac12 \cdot 15 \cdot 20 = \frac12 \cdot 25 \cdot CD$ (atau memakai kesebangunan)`, 8]],
      r`$AB = 25$. Luas segitiga $= \frac12 \cdot 15 \cdot 20 = 150$, dan juga $= \frac12 \cdot AB \cdot CD = \frac{25}2 CD$. Jadi $CD = 12$.`),
    worked(17, r`Persegi $ABCD$ bersisi 12 dengan $A(0, 0)$, $B(12, 0)$, $C(12, 12)$, $D(0, 12)$. Titik $M$ pada $BC$ dengan $BM = 4$, dan $N$ pada $CD$ dengan $CN = 6$. Tentukan luas segitiga $AMN$. Tulis prosesnya, lalu tulis luasnya di kotak jawaban akhir.`, "60", 4,
      [[r`Menentukan $M(12, 4)$ dan $N(6, 12)$ dan memakai cara bungkus lalu kurangi`, 5], [r`Menghitung ketiga segitiga pojok $[ABM] = 24$, $[MCN] = 24$, $[NDA] = 36$ dan mengurangkannya dari 144`, 8]],
      r`$M(12, 4)$ dan $N(6, 12)$. Luas $AMN = 144 - [ABM] - [MCN] - [NDA] = 144 - \frac{12 \cdot 4}2 - \frac{8 \cdot 6}2 - \frac{6 \cdot 12}2 = 144 - 24 - 24 - 36 = 60$.`),
    worked(17, r`Pada segitiga $ABC$, $M$ titik tengah $AB$ dan $N$ titik tengah $AC$. Buktikan bahwa $MN \parallel BC$ dan $MN = \frac12 BC$. (Soal pembuktian.)`, "", 0,
      [[r`Menunjukkan $\triangle AMN \sim \triangle ABC$ dengan sisi-sudut-sisi: sudut $A$ sama dan $\frac{AM}{AB} = \frac{AN}{AC} = \frac12$`, 8], [r`Menyimpulkan $\angle AMN = \angle ABC$, sehingga $MN \parallel BC$ (sudut sehadap)`, 5], [r`Menyimpulkan $\frac{MN}{BC} = \frac12$`, 4]],
      r`Segitiga $AMN$ dan $ABC$ punya sudut $A$ bersama, dan $\frac{AM}{AB} = \frac{AN}{AC} = \frac12$, jadi keduanya sebangun (sisi-sudut-sisi) dengan perbandingan $1 : 2$. Maka $\angle AMN = \angle ABC$; sudut sehadap yang sama berarti $MN \parallel BC$. Perbandingan sisinya memberi $MN = \frac12 BC$. $\blacksquare$`),
  ],
};
