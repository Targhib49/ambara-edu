/**
 * Latihan Terpadu for Bab 1, 2 and 5 of "Persiapan Olimpiade Matematika SMP",
 * the three Bab that had no mixed practice set (approved proposal,
 * docs/olympiad-merge-proposal.md). Same shape as the Bab 7–10 ones: MASTERY
 * (Playground practice, instant feedback), 16 short questions over the whole
 * Bab, 1 point each, no hints. Read by scripts/setup-olim-tests.ts terpadu;
 * answers recomputed in check-olim-pairs.py terpadu.
 */
import { BIG, FRAC, r } from "./olim-pairs-helpers";
import { Fr, MC, N } from "./olim-tests-types";
import type { Question } from "./math-types";

export const TERPADU_SIZE = 16;
export type OlimTerpadu = { bab: number; questions: Question[] };

export const TERPADU: OlimTerpadu[] = [
  {
    bab: 1,
    questions: [
      N(r`Hitung $98 \times 102$ tanpa kalkulator.`, 9996, r`$(100 - 2)(100 + 2) = 10\,000 - 4 = 9996$.`),
      N(r`Hitung $47^2 - 43^2$.`, 360, r`$(47 - 43)(47 + 43) = 4 \times 90 = 360$.`),
      N(r`Hitung $125 \times 48$.`, 6000, r`$125 \times 8 \times 6 = 1000 \times 6 = 6000$.`),
      N(r`Hitung $1 + 3 + 5 + \cdots + 59$.`, 900, r`Ada 30 bilangan ganjil pertama, dan jumlahnya $30^2 = 900$.`),
      N(`Hitung $2 + 4 + 6 + \\cdots + 80$. ${BIG}`, 1640, r`$2(1 + 2 + \cdots + 40) = 2 \cdot \frac{40 \cdot 41}2 = 1640$.`),
      Fr(r`Hitung $\frac1{3 \cdot 4} + \frac1{4 \cdot 5} + \cdots + \frac1{11 \cdot 12}$. ${FRAC}`, "1/4",
        r`$\frac1{k(k+1)} = \frac1k - \frac1{k+1}$, jadi jumlahnya $\frac13 - \frac1{12} = \frac14$.`),
      N(`Hitung $1234 + 2341 + 3412 + 4123$. ${BIG}`, 11110, r`Di setiap tempat ada angka 1, 2, 3, 4 sekali, jumlahnya 10. Jadi $10 \times 1111 = 11\,110$.`),
      N(r`Hitung $\frac{2031 \times 2033 + 1}{2032}$.`, 2032, r`$2031 \times 2033 = 2032^2 - 1$, jadi pembilangnya $2032^2$ dan hasilnya $2032$.`),
      N(r`Berapa jumlah angka-angka dari $10^{10} - 1$?`, 90, r`$10^{10} - 1$ terdiri dari sepuluh angka 9, jumlahnya $90$.`),
      Fr(r`Hitung $\left(1 - \frac12\right)\left(1 - \frac13\right)\left(1 - \frac14\right) \cdots \left(1 - \frac1{30}\right)$. ${FRAC}`, "1/30",
        r`Hasil kalinya $\frac12 \cdot \frac23 \cdot \frac34 \cdots \frac{29}{30}$; pembilang dan penyebut saling coret, tersisa $\frac1{30}$.`),
      MC("Di antara bilangan berikut, manakah yang paling besar?", ["$2^{50}$", "$3^{30}$", "$5^{20}$", "$10^{14}$"], "A",
        r`$2^{50} = 32^{10}$, $3^{30} = 27^{10}$, $5^{20} = 25^{10}$, jadi $2^{50}$ terbesar di antara ketiganya. Lalu $25^{10} \approx 9{,}5 \times 10^{13} < 10^{14}$, sedangkan $32^{10} \approx 1{,}1 \times 10^{15} > 10^{14}$.`),
      N(r`Pada $\overline{AB} + \overline{BA} = 99$, $A$ dan $B$ angka bukan nol. Ada berapa pasangan $(A, B)$?`, 8,
        r`$\overline{AB} + \overline{BA} = 11(A + B) = 99$, jadi $A + B = 9$: $(1, 8), (2, 7), \ldots, (8, 1)$, ada $8$ pasangan.`),
      N(r`Pada $A + A + A = \overline{BA}$, huruf berbeda mewakili angka berbeda dan $B \ne 0$. Berapa $\overline{BA}$?`, 15,
        r`$3A = 10B + A$, jadi $2A = 10B$ dan $A = 5B$. Karena $A$ satu angka dan $B \ne 0$, $B = 1$ dan $A = 5$: $5 + 5 + 5 = 15$.`),
      N(r`Pada $\overline{AA} + \overline{BB} = \overline{CBC}$, huruf berbeda mewakili angka berbeda, dan huruf pertama sebuah bilangan tidak nol. Berapa $A + B + C$?`, 12,
        r`Jumlah dua bilangan dua angka kurang dari 200, jadi $C = 1$. Maka $11A + 11B = 101 + 10B$, atau $11A + B = 101$, jadi $A = 9$ dan $B = 2$: $99 + 22 = 121$. Jadi $A + B + C = 12$.`),
      MC(r`Nilai $\sqrt{0{,}0049}$ adalah …`, ["0,7", "0,07", "0,007", "0,49"], "B", r`$0{,}07^2 = 0{,}0049$.`),
      N(r`Hitung $100 - 99 + 98 - 97 + \cdots + 2 - 1$.`, 50, r`Ada 50 pasangan $(100 - 99), (98 - 97), \ldots, (2 - 1)$, masing-masing bernilai 1. Jumlahnya $50$.`),
    ],
  },
  {
    bab: 2,
    questions: [
      N(`Harga sebuah baju Rp250.000 didiskon 20%, lalu didiskon lagi 10% dari harga setelah diskon pertama. Berapa rupiah harga akhirnya? ${BIG}`, 180000,
        r`$250\,000 \times 0{,}8 = 200\,000$, lalu $200\,000 \times 0{,}9 = 180\,000$.`),
      N("Barang dibeli seharga Rp80.000 dan dijual seharga Rp92.000. Berapa persen untungnya?", 15, r`Untungnya $12\,000$, dan $\frac{12\,000}{80\,000} = 15\%$.`),
      N(`Tabungan Rp1.200.000 mendapat bunga tunggal 9% per tahun. Berapa rupiah bunganya setelah 10 bulan? ${BIG}`, 90000,
        r`$1\,200\,000 \times 9\% \times \frac{10}{12} = 90\,000$.`),
      N("Sekarung beras memiliki bruto 80 kg dan tara 2,5%. Berapa kg netonya?", 78, r`Taranya $2{,}5\% \times 80 = 2$ kg, jadi netonya $80 - 2 = 78$ kg.`),
      N(`Uang Ani dan Budi berbanding 3 : 5, dan jumlahnya Rp240.000. Berapa rupiah uang Budi? ${BIG}`, 150000, r`$\frac58 \times 240\,000 = 150\,000$.`),
      N(r`Diketahui $A : B = 2 : 3$, $B : C = 4 : 5$, dan $A + B + C = 175$. Berapa $A$?`, 40,
        r`Samakan $B$: $A : B : C = 8 : 12 : 15$, jumlah bagiannya 35. Maka $A = \frac8{35} \times 175 = 40$.`),
      N("Pada peta berskala 1 : 250.000, jarak dua kota 6 cm. Berapa km jarak sebenarnya?", 15, r`$6 \times 250\,000 = 1\,500\,000$ cm $= 15$ km.`),
      N("Sebuah pekerjaan selesai dalam 15 hari oleh 12 pekerja. Berapa hari pekerjaan itu selesai jika dikerjakan 20 pekerja?", 9,
        r`Perbandingan berbalik nilai: $12 \times 15 = 180$ hari-pekerja, jadi $180 : 20 = 9$ hari.`),
      N(`Harga 5 kg gula Rp72.500. Berapa rupiah harga 8 kg gula? ${BIG}`, 116000, r`Sekilo $14\,500$, jadi 8 kg $= 116\,000$.`),
      N("Sebuah mobil melaju 75 km/jam selama 2 jam 24 menit. Berapa km jarak yang ditempuhnya?", 180, r`2 jam 24 menit $= 2{,}4$ jam, jadi $75 \times 2{,}4 = 180$ km.`),
      N("Kota P dan Q berjarak 210 km. Andi berangkat dari P ke Q dengan kecepatan 40 km/jam, dan pada saat yang sama Budi berangkat dari Q ke P dengan kecepatan 30 km/jam. Setelah berapa jam mereka bertemu?", 3,
        r`Mereka saling mendekat $40 + 30 = 70$ km tiap jam, jadi bertemu setelah $210 : 70 = 3$ jam.`),
      N("Kereta sepanjang 150 m melaju 72 km/jam dan melintasi terowongan sepanjang 450 m. Berapa detik sejak ujung depan kereta masuk sampai ujung belakangnya keluar?", 30,
        r`$72$ km/jam $= 20$ m/detik. Jarak yang ditempuh $150 + 450 = 600$ m, jadi $600 : 20 = 30$ detik.`),
      N("Seseorang bersepeda dari rumah ke sekolah dengan kecepatan 30 km/jam dan pulang lewat jalan yang sama dengan kecepatan 60 km/jam. Berapa km/jam kecepatan rata-ratanya?", 40,
        r`Misalkan jaraknya 60 km: pergi 2 jam, pulang 1 jam. Rata-ratanya $\frac{120}{3} = 40$ km/jam (bukan $45$).`),
      N("Umur ayah sekarang 4 kali umur anaknya. Dua puluh tahun lagi, umur ayah 2 kali umur anaknya. Berapa tahun umur anak sekarang?", 10,
        r`$4x + 20 = 2(x + 20)$, jadi $2x = 20$ dan $x = 10$.`),
      N("Di sebuah kandang ada ayam dan kambing, jumlah kepalanya 30 dan jumlah kakinya 84. Berapa ekor kambingnya?", 12,
        r`Kalau semuanya ayam, kakinya 60. Setiap kambing menambah 2 kaki, jadi ada $(84 - 60) : 2 = 12$ kambing.`),
      MC("Harga sebuah barang dinaikkan 20%, lalu harga barunya diturunkan 20%. Dibanding harga semula, harga akhirnya …",
        ["sama saja", "naik 4%", "turun 4%", "turun 20%"], "C", r`$1{,}2 \times 0{,}8 = 0{,}96$, jadi turun $4\%$.`),
    ],
  },
  {
    bab: 5,
    questions: [
      N("Rina punya 4 baju, 3 celana dan 2 pasang sepatu. Ada berapa pasangan pakaian (satu baju, satu celana, satu sepatu) yang bisa ia pakai?", 24, r`Aturan perkalian: $4 \times 3 \times 2 = 24$.`),
      N(r`Ada berapa bilangan tiga angka yang bisa disusun dari angka $1, 2, 3, 4, 5$ jika angka boleh berulang?`, 125, r`Setiap tempat punya 5 pilihan: $5^3 = 125$.`),
      N(r`Ada berapa bilangan tiga angka dengan angka-angka berbeda yang bisa disusun dari angka $1, 2, 3, 4, 5, 6$?`, 120, r`$6 \times 5 \times 4 = 120$.`),
      N(r`Berapa nilai $\frac{8!}{6!}$?`, 56, r`$\frac{8!}{6!} = 8 \times 7 = 56$.`),
      N(r`Berapa nilai $\binom93$?`, 84, r`$\frac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = 84$.`),
      N("Dari 8 orang akan dipilih ketua, sekretaris dan bendahara (tidak boleh rangkap). Ada berapa cara?", 336, r`Jabatannya berbeda, jadi urutan penting: $8 \times 7 \times 6 = 336$.`),
      N("Dari 7 siswa akan dipilih 4 orang untuk satu tim. Ada berapa cara?", 35, r`Urutan tidak penting: $\binom74 = 35$.`),
      N(`Ada berapa susunan berbeda dari huruf-huruf kata MATEMATIKA? ${BIG}`, 151200,
        r`10 huruf dengan A tiga kali, M dua kali dan T dua kali: $\frac{10!}{3!\,2!\,2!} = 151\,200$.`),
      N("Berapa banyak diagonal segi-12?", 54, r`$\binom{12}2 - 12 = 66 - 12 = 54$, atau $\frac{12 \times 9}2 = 54$.`),
      N("Pada petak jalan, kamu berjalan dari pojok kiri bawah ke pojok kanan atas dengan 5 langkah ke kanan dan 3 langkah ke atas, selalu ke kanan atau ke atas. Ada berapa rute?", 56,
        r`Pilih 3 dari 8 langkah yang ke atas: $\binom83 = 56$.`),
      N("Ada berapa bilangan dari 1 sampai 100 yang habis dibagi 2 atau 5?", 60, r`Inklusi-eksklusi: $50 + 20 - 10 = 60$.`),
      N("Tujuh permen identik dibagikan kepada 3 anak, dan setiap anak mendapat paling sedikit satu. Ada berapa cara?", 15,
        r`Beri satu permen ke tiap anak dulu, lalu bagi 4 sisanya bebas: $\binom{4 + 2}{2} = 15$.`),
      Fr(`Dua dadu dilempar. Berapa peluang jumlah mata dadunya 8? ${FRAC}`, "5/36", r`Pasangannya $(2,6), (3,5), (4,4), (5,3), (6,2)$: 5 dari 36.`),
      Fr(`Sebuah kotak berisi 5 bola merah dan 3 bola biru. Dua bola diambil sekaligus. Berapa peluang keduanya merah? ${FRAC}`, "5/14",
        r`$\frac{\binom52}{\binom82} = \frac{10}{28} = \frac5{14}$.`),
      MC("Banyak cara memilih 3 dari 10 siswa untuk ikut lomba (tanpa jabatan) dihitung dengan …", [r`$P(10, 3)$`, r`$\binom{10}3$`, "$10^3$", "$3^{10}$"], "B",
        r`Yang dipilih tidak diurutkan, jadi kombinasi: $\binom{10}3 = 120$.`),
      MC("Tiga koin dilempar. Peluang muncul paling sedikit satu angka adalah …", [r`$\frac18$`, r`$\frac38$`, r`$\frac12$`, r`$\frac78$`], "D",
        r`Komplemennya semua gambar, peluangnya $\frac18$. Jadi $1 - \frac18 = \frac78$.`),
    ],
  },
];
