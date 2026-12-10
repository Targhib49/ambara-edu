/**
 * Bab 4: Teori Bilangan Dasar — Ujian Bab 4 and Ujian Tantangan Bab 4, over
 * Keterbagian Bilangan Bulat, Pasangan Bilangan Bulat, and Teori Bilangan
 * Level 1–3. Answers recomputed in check-olim-pairs.py t4.
 */
import { r } from "./olim-pairs-helpers";
import { MC, N, worked, type OlimBabTests } from "./olim-tests-types";

export const TESTS_BAB4: OlimBabTests = {
  bab: 4,
  ujian: [
    N("Ada berapa bilangan dari 1 sampai 500 yang habis dibagi 4?", 125, r`$\lfloor 500/4 \rfloor = 125$.`),
    N("Ada berapa bilangan dari 1 sampai 300 yang habis dibagi 3 atau 5?", 140, r`$100 + 60 - 20 = 140$ (yang habis dibagi 15 dihitung dua kali).`),
    N(r`Angka $a$ berapa yang membuat $\overline{52a4}$ habis dibagi 9?`, 7, r`$5 + 2 + a + 4 = 11 + a$ harus kelipatan 9, jadi $a = 7$.`),
    N(r`Berapa sisa $-37$ jika dibagi 5? (Sisa memenuhi $0 \le r < 5$.)`, 3, r`$-37 = (-8) \times 5 + 3$.`),
    MC(r`Jika $6 \mid n$, manakah yang pasti benar?`, [r`$3 \mid n$`, r`$12 \mid n$`, r`$n$ ganjil`, r`$9 \mid n$`], "A",
      r`$n = 6k = 3 \cdot 2k$. Contoh $n = 6$ menunjukkan pilihan lain bisa salah.`),
    N(r`Ada berapa pasangan bilangan asli $(x, y)$ dengan $xy = 100$?`, 9, r`Setiap faktor positif $x$ dari 100 memberi satu pasangan; $100 = 2^2 \cdot 5^2$ punya $3 \cdot 3 = 9$ faktor.`),
    N(r`Ada berapa pasangan bilangan asli $(x, y)$ dengan $x + y = 15$?`, 14, r`$x = 1, 2, \ldots, 14$.`),
    N(r`Ada berapa pasangan bilangan bulat tak negatif $(x, y)$ dengan $4x + 7y = 75$?`, 3, r`$75 - 7y$ habis dibagi 4 saat $y = 1, 5, 9$: $(17, 1)$, $(10, 5)$, $(3, 9)$.`),
    N(r`Ada berapa pasangan bilangan asli $(x, y)$ dengan $(x - 2)(y - 3) = 6$?`, 4,
      r`Faktor negatif membuat $x \le 0$ atau $y \le 0$. Faktor positif: $(1, 6), (2, 3), (3, 2), (6, 1)$, jadi 4 pasangan.`),
    N(r`Ada berapa pasangan bilangan asli $(x, y)$ dengan $x^2 - y^2 = 105$?`, 4, r`$(x - y)(x + y) = 1 \times 105$, $3 \times 35$, $5 \times 21$, atau $7 \times 15$: $(53, 52)$, $(19, 16)$, $(13, 8)$, $(11, 4)$.`),
    N(r`Berapa $\mathrm{FPB}(84, 126)$?`, 42, r`$84 = 2^2 \cdot 3 \cdot 7$ dan $126 = 2 \cdot 3^2 \cdot 7$, jadi FPB $= 2 \cdot 3 \cdot 7 = 42$.`),
    N(r`Berapa $\mathrm{KPK}(12, 20, 45)$?`, 180, r`$12 = 2^2 \cdot 3$, $20 = 2^2 \cdot 5$, $45 = 3^2 \cdot 5$, jadi KPK $= 2^2 \cdot 3^2 \cdot 5 = 180$.`),
    N("Ada berapa faktor positif dari 180?", 18, r`$180 = 2^2 \cdot 3^2 \cdot 5$, jadi $3 \cdot 3 \cdot 2 = 18$.`),
    N("Berapa jumlah semua faktor positif dari 50?", 93, r`$50 = 2 \cdot 5^2$, jadi $(1 + 2)(1 + 5 + 25) = 93$.`),
    N("Ada berapa bilangan prima di antara 70 dan 100?", 6, "71, 73, 79, 83, 89, dan 97."),
    N(r`Berapa angka satuan $7^{2025}$?`, 7, r`Pola satuan $7, 9, 3, 1$ berulang setiap 4, dan $2025$ bersisa 1 jika dibagi 4.`),
    N(r`Berapa sisa $2^{50}$ jika dibagi 7?`, 4, r`$2^3 = 8 \equiv 1$, dan $50 = 3 \cdot 16 + 2$, jadi $2^{50} \equiv 2^2 = 4$.`),
    N("Berapa sisa 123456789 jika dibagi 9?", 0, r`Jumlah angkanya $45$, kelipatan 9.`),
    MC("Hari ini hari Selasa. Hari apakah 1000 hari lagi?", ["Senin", "Selasa", "Rabu", "Minggu"], "A", r`$1000 = 7 \times 142 + 6$, jadi maju 6 hari: Senin.`),
    N(r`Berapa sisa $13 \times 17 \times 19$ jika dibagi 5?`, 4, r`$3 \times 2 \times 4 = 24 \equiv 4 \pmod 5$.`),
    N(r`Ada berapa angka nol di akhir $50!$?`, 12, r`Banyak faktor 5: $\lfloor 50/5 \rfloor + \lfloor 50/25 \rfloor = 10 + 2 = 12$.`),
    N(r`Berapa bilangan $k$ terbesar sehingga $3^k$ membagi $30!$?`, 14, r`$\lfloor 30/3 \rfloor + \lfloor 30/9 \rfloor + \lfloor 30/27 \rfloor = 10 + 3 + 1 = 14$.`),
    N("Ada berapa bilangan dari 1 sampai 100 yang tidak habis dibagi 2 maupun 3?", 33, r`$100 - 50 - 33 + 16 = 33$.`),
    N("Berapa bilangan asli terkecil yang bersisa 2 jika dibagi 3 dan bersisa 3 jika dibagi 5?", 8, r`Bersisa 3 jika dibagi 5: $3, 8, 13, \ldots$; yang pertama bersisa 2 jika dibagi 3 adalah 8.`),
    N(r`Ada berapa bilangan asli $n \le 100$ dengan $\mathrm{FPB}(n, 100) = 1$?`, 40, r`Tidak habis dibagi 2 maupun 5: $100 - 50 - 20 + 10 = 40$.`),
  ],
  tantangan: [
    N(r`Berapa sisa $2^{2026}$ jika dibagi 11?`, 9, r`$2^{10} = 1024 \equiv 1 \pmod{11}$, dan $2026 = 10 \cdot 202 + 6$, jadi $2^{2026} \equiv 2^6 = 64 \equiv 9$.`),
    N(r`Berapa sisa $3^{20}$ jika dibagi 100?`, 1, r`$3^5 = 243 \equiv 43$, $3^{10} \equiv 43^2 = 1849 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1$.`),
    N(r`Ada berapa pasangan bilangan asli $(x, y)$ dengan $\dfrac1x + \dfrac1y = \dfrac18$?`, 7,
      r`Kalikan $8xy$: $xy - 8x - 8y = 0$, jadi $(x - 8)(y - 8) = 64$. Faktor negatif membuat $x$ atau $y$ tidak positif, dan $64 = 2^6$ punya 7 faktor positif.`),
    N(r`Ada berapa faktor positif dari $10!$?`, 270, r`$10! = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7$, jadi $9 \cdot 5 \cdot 3 \cdot 2 = 270$.`),
    N("Berapa bilangan asli terkecil yang mempunyai tepat 10 faktor positif?", 48,
      r`$10 = 10$ atau $5 \cdot 2$, memberi calon $2^9 = 512$ dan $2^4 \cdot 3 = 48$. Yang terkecil 48.`),
    N("Berapa jumlah semua bilangan dari 1 sampai 100 yang bersisa 3 jika dibagi 7?", 679, r`$3, 10, \ldots, 94$: ada 14 suku, jumlahnya $\frac{14}2(3 + 94) = 679$.`),
    N(r`Ada berapa pasangan bilangan bulat $(x, y)$ dengan $xy + 2x + y = 10$?`, 12,
      r`Tambahkan 2: $(x + 1)(y + 2) = 12$. Setiap pembagi bulat dari 12 (6 positif dan 6 negatif) memberi satu pasangan: 12.`),
    worked(17, r`Tentukan sisa $5^{2026}$ jika dibagi 13. Tulis prosesnya, lalu tulis sisanya di kotak jawaban akhir.`, "12", 4,
      [[r`Menemukan $5^2 = 25 \equiv -1 \pmod{13}$, sehingga $5^4 \equiv 1$`, 7], [r`Memakai $2026 = 4 \cdot 506 + 2$ untuk mendapat $5^{2026} \equiv 5^2 \equiv 12$`, 6]],
      r`$5^2 = 25 = 26 - 1 \equiv -1 \pmod{13}$, jadi $5^4 \equiv 1$. Karena $2026 = 4 \cdot 506 + 2$, $5^{2026} \equiv 5^2 \equiv -1 \equiv 12$.`),
    worked(17, r`Tentukan banyaknya pasangan bilangan asli $(x, y)$ yang memenuhi $x^2 - y^2 = 2025$. Tulis prosesnya, lalu tulis banyaknya di kotak jawaban akhir.`, "7", 4,
      [[r`Memfaktorkan $(x - y)(x + y) = 2025 = 3^4 \cdot 5^2$ dengan $x - y < x + y$`, 6], [r`Melihat kedua faktor ganjil (jadi $x, y$ bulat) dan menghitung 15 faktor, lalu membuang $45 \times 45$ yang memberi $y = 0$`, 7]],
      r`$(x - y)(x + y) = 2025$. Karena 2025 ganjil, kedua faktor ganjil, jadi $x$ dan $y$ selalu bulat. 2025 punya $5 \cdot 3 = 15$ faktor; pasangan $d < e$ dengan $de = 2025$ ada $\frac{15 - 1}2 = 7$ (pasangan $45 \times 45$ memberi $y = 0$, bukan bilangan asli). Jadi 7.`),
    worked(17, r`Buktikan bahwa kuadrat setiap bilangan ganjil bersisa 1 jika dibagi 8. (Soal pembuktian.)`, "", 0,
      [[r`Menulis bilangan ganjil sebagai $2k + 1$ dan menjabarkan $(2k + 1)^2 = 4k(k + 1) + 1$`, 7], [r`Menjelaskan bahwa $k(k + 1)$ selalu genap karena dua bilangan berurutan`, 6], [r`Menyimpulkan $4k(k + 1)$ kelipatan 8`, 4]],
      r`Bilangan ganjil $= 2k + 1$, dan $(2k + 1)^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1$. Salah satu dari $k$ dan $k + 1$ genap, jadi $k(k + 1) = 2m$ dan $4k(k + 1) = 8m$. Jadi $(2k + 1)^2 = 8m + 1$. $\blacksquare$`),
  ],
};
