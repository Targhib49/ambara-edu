/**
 * CPNS course, Bab 10 (TKP): Pelayanan Publik & Jejaring Kerja. Every
 * question is graded 1–5. The scores are our own judgement, reasoned from the
 * aspect definitions (the lesson says so), and each explanation gives the
 * reasoning so the student learns the pattern, not a key.
 */
import { tag, tkp, type CpnsBab } from "./cpns-types";

const pelayanan = [
  `## Cara TKP dinilai

TKP tidak punya jawaban salah. Setiap pilihan bernilai **1 sampai 5**, dan yang dinilai adalah **karakter ASN yang diharapkan**. BKN tidak menerbitkan kuncinya. Nilai di kursus ini adalah **penilaian kami**, disusun dari definisi tiap aspek, dan setiap penjelasan menyebutkan alasannya.

Pola umum yang membedakan nilai:

| Nilai | Ciri respons |
|---|---|
| **5** | Bertindak sendiri secara **aktif**, **tuntas**, **sesuai aturan**, dan mengutamakan kepentingan publik/tim |
| **4** | Benar arahnya, tetapi kurang tuntas atau kurang inisiatif (misalnya meneruskan ke pihak yang tepat) |
| **3** | Netral atau sekadar prosedural; masalah tidak selesai tetapi tidak memburuk |
| **2** | Pasif, menunda, atau melempar tanggung jawab |
| **1** | Menolak, kasar, melanggar aturan, atau mementingkan diri sendiri |`,

  `## Aspek pelayanan publik

Pelayanan publik diatur dalam **UU No. 25 Tahun 2009 tentang Pelayanan Publik**. Beberapa asasnya: kepentingan umum, kepastian hukum, kesamaan hak, keprofesionalan, persamaan perlakuan (tidak diskriminatif), keterbukaan, akuntabilitas, fasilitas dan perlakuan khusus bagi kelompok rentan, serta ketepatan waktu, kecepatan, dan kemudahan.

Dalam soal TKP, respons pelayanan terbaik biasanya:

- **ramah dan sabar**, termasuk kepada warga yang marah;
- **menyelesaikan urusan**, bukan sekadar menjelaskan;
- **adil**: tidak mendahulukan kenalan, tidak menerima imbalan;
- **memperhatikan kelompok rentan**: lansia, penyandang disabilitas, ibu hamil;
- **memperbaiki layanan** saat menemukan masalah yang berulang.`,

  `## Contoh yang dibahas

*Seorang warga mengeluh karena sudah tiga kali bolak-balik mengurus surat yang sama.*

| Respons | Nilai | Alasan |
|---|---|---|
| Meminta maaf, mengecek kekurangannya, dan menuntaskan suratnya hari itu, lalu mengusulkan daftar persyaratan yang lebih jelas | 5 | Tuntas, empatik, dan memperbaiki layanan |
| Meminta maaf dan menuntaskan suratnya hari itu | 4 | Tuntas, tetapi akar masalah tidak diperbaiki |
| Menjelaskan ulang persyaratannya dengan sabar | 3 | Membantu, tetapi urusannya belum selesai |
| Memintanya kembali besok karena petugas yang menangani sedang keluar | 2 | Menunda |
| Mengatakan bahwa itu kesalahan warga karena tidak membaca persyaratan | 1 | Menyalahkan warga |`,

  `## Ringkasan

- Nilai 5 = aktif, tuntas, sesuai aturan, berorientasi publik.
- Waspadai respons yang terdengar sopan tetapi **tidak menyelesaikan** urusan (biasanya 3).
- Menolak imbalan dan tidak mendahulukan kenalan selalu lebih tinggi daripada "membantu dengan imbalan".`,
];

const jejaring = [
  `## Aspek jejaring kerja

Jejaring kerja adalah kemampuan **membangun dan memelihara hubungan kerja** dengan rekan, atasan, unit lain, instansi lain, dan mitra di luar pemerintahan, untuk mencapai tujuan organisasi.

Respons jejaring kerja terbaik biasanya:

- **memulai** hubungan, tidak menunggu didekati;
- **berbagi** informasi dan sumber daya yang berguna bagi tim;
- **berkolaborasi** lintas unit dan menghargai keahlian orang lain;
- **memanfaatkan jaringan** untuk menyelesaikan tugas, dengan cara yang sah;
- **menjaga hubungan** walaupun ada perbedaan pendapat.`,

  `## Jebakan di soal jejaring kerja

- **Bekerja sendiri dengan hasil baik** terdengar profesional, tetapi dalam soal jejaring biasanya kalah dari **bekerja sama** dengan hasil baik.
- **Memanfaatkan kenalan** boleh untuk mempercepat koordinasi, **tidak boleh** untuk melanggar prosedur. Yang melanggar prosedur bernilai rendah.
- **Menghindari konflik** dengan diam bukan nilai tertinggi. Nilai tertinggi menyelesaikan perbedaan secara terbuka dan tetap menjaga hubungan.

## Contoh yang dibahas

*Unit Anda butuh data dari unit lain yang terkenal lambat merespons.*

| Respons | Nilai |
|---|---|
| Menghubungi langsung penanggung jawabnya, menjelaskan keperluan dan tenggatnya, lalu menawarkan bantuan untuk menyiapkan data | 5 |
| Mengirim surat resmi dan menindaklanjutinya lewat telepon | 4 |
| Mengirim surat resmi lalu menunggu | 3 |
| Meminta atasan yang menagih ke unit itu | 2 |
| Mengolah data seadanya tanpa data dari unit itu | 1 |

## Ringkasan

- Nilai 5 = memulai, berbagi, berkolaborasi, dan menjaga hubungan untuk tujuan kerja.
- Kerja sama > bekerja sendiri; jalur sah > jalan pintas lewat kenalan.`,
];

export const CPNS_BAB10: CpnsBab = {
  title: "Bab 10: Pelayanan Publik & Jejaring Kerja",
  section: "TKP",
  lessons: [
    {
      title: "10.1 Pelayanan Publik",
      blocks: pelayanan,
      warmup: [
        tkp(
          "Seorang warga datang tanpa membawa salah satu dokumen persyaratan, padahal rumahnya jauh. Sikap Anda …",
          [
            ["Mengecek apakah dokumen itu bisa diganti atau dikirim menyusul secara daring sesuai aturan, lalu memproses berkas lainnya", 5],
            ["Menjelaskan dokumen yang kurang dan memintanya kembali membawa dokumen itu", 3],
            ["Memproses berkasnya tanpa dokumen itu karena kasihan", 2],
            ["Memintanya kembali lain hari tanpa menjelaskan apa yang kurang", 1],
            ["Menjelaskan dokumen yang kurang dan menyimpan berkas lainnya agar ia tidak perlu mengantre lagi", 4],
          ],
          "Respons terbaik mencari jalan yang sah agar warga tidak bolak-balik. Memproses tanpa syarat karena kasihan melanggar aturan, dan menyuruh kembali tanpa penjelasan paling buruk.",
          ["Pelayanan terbaik menuntaskan urusan dengan tetap mematuhi aturan.", "Respons yang melanggar persyaratan tidak bernilai tinggi walaupun niatnya baik."]
        ),
        tkp(
          "Seorang kenalan meminta berkasnya diproses lebih dulu daripada warga yang sudah mengantre. Anda …",
          [
            ["Menolak dengan sopan, menjelaskan bahwa semua warga dilayani sesuai antrean, dan mempersilakannya mengambil nomor antrean", 5],
            ["Menolak dengan sopan karena semua harus mengantre", 4],
            ["Memprosesnya lebih dulu karena berkasnya sedikit", 1],
            ["Memintanya menunggu di luar sampai antrean sepi", 3],
            ["Menyarankan ia datang lagi besok pagi agar lebih cepat", 2],
          ],
          "Asas persamaan perlakuan: kenalan tidak boleh didahulukan. Menolak sambil menjelaskan dan mengarahkan ke antrean paling baik. Mendahulukannya paling bertentangan.",
          ["Asas apa yang dilanggar jika kenalan didahulukan?", "Respons terbaik menolak sambil tetap membantu."]
        ),
        tkp(
          "Seorang warga memberikan amplop berisi uang sebagai ucapan terima kasih setelah urusannya selesai. Anda …",
          [
            ["Menolak dengan sopan dan menjelaskan bahwa pelayanan ini memang tugas saya dan tidak dipungut biaya", 5],
            ["Menolak dengan sopan", 4],
            ["Menerimanya karena urusannya sudah selesai", 1],
            ["Menerimanya lalu memasukkannya ke kas kantor", 2],
            ["Memintanya memberikan amplop itu ke bagian lain", 3],
          ],
          "Pemberian terkait tugas termasuk gratifikasi. Respons terbaik menolak sambil menjelaskan alasannya sehingga warga paham layanan ini gratis. Menerima untuk diri sendiri paling buruk.",
          ["Pemberian karena jabatan termasuk gratifikasi.", "Penjelasan membuat warga tidak mengulanginya."]
        ),
        tkp(
          "Seorang penyandang disabilitas netra datang untuk mengurus dokumen. Anda …",
          [
            ["Mendampinginya, membacakan isi formulir, dan membantunya mengisi sampai selesai", 5],
            ["Mengarahkannya ke loket prioritas", 4],
            ["Memintanya datang bersama pendamping", 2],
            ["Melayaninya sesuai urutan antrean biasa", 3],
            ["Memintanya mengurus secara daring saja", 1],
          ],
          "UU Pelayanan Publik mengenal asas fasilitas dan perlakuan khusus bagi kelompok rentan. Respons terbaik membantu langsung sampai tuntas.",
          ["Ada asas khusus untuk kelompok rentan.", "Respons terbaik menuntaskan urusannya saat itu juga."]
        ),
        tkp(
          "Antrean di loket Anda sangat panjang, sementara loket sebelah sepi karena rekan Anda sedang istirahat. Anda …",
          [
            ["Tetap melayani dengan cepat dan meminta bantuan petugas lain untuk membuka loket sebelah", 5],
            ["Mempercepat pelayanan di loket saya", 4],
            ["Mengumumkan bahwa antrean akan lama", 3],
            ["Melayani seperti biasa", 2],
            ["Menutup loket sementara karena lelah", 1],
          ],
          "Respons terbaik mempertahankan layanan sambil mengatasi akar masalahnya, yaitu kekurangan petugas.",
          ["Apa akar masalah antrean panjang ini?", "Respons terbaik tidak hanya bekerja lebih cepat, tetapi juga menambah kapasitas layanan."]
        ),
        tkp(
          "Seorang warga bertanya tentang layanan yang bukan wewenang kantor Anda. Anda …",
          [
            ["Menjelaskan instansi yang berwenang, alamat atau kontaknya, dan persyaratannya bila saya tahu", 5],
            ["Memberi tahu instansi yang berwenang", 4],
            ["Menyarankannya mencari informasi di internet", 3],
            ["Mengatakan bahwa itu bukan urusan kantor ini", 2],
            ["Mengabaikan pertanyaannya karena sedang sibuk", 1],
          ],
          "Walaupun bukan wewenangnya, ASN yang baik tetap mengarahkan warga sejelas mungkin. Mengatakan bukan urusan kami tanpa mengarahkan bernilai rendah.",
          ["Apakah warga bisa menyelesaikan urusannya dengan informasi yang diberikan?", "Arahan yang lengkap lebih membantu daripada sekadar nama instansi."]
        ),
      ],
      check: [
        tkp(
          "Sistem antrean daring di kantor Anda tiba-tiba mati saat banyak warga menunggu. Anda …",
          [
            ["Segera memakai antrean manual dengan nomor tertulis, memberi tahu warga, dan melaporkan gangguan ke bagian TI", 5],
            ["Melaporkan gangguan ke bagian TI dan meminta warga menunggu", 3],
            ["Memakai antrean manual dengan nomor tertulis", 4],
            ["Meminta warga datang lagi besok", 1],
            ["Menunggu sistem pulih tanpa memberi tahu warga", 2],
          ],
          "Respons terbaik menjaga layanan tetap berjalan, memberi informasi kepada warga, dan menyelesaikan gangguannya."
        ),
        tkp(
          "Anda menemukan bahwa banyak warga salah mengisi formulir karena petunjuknya membingungkan. Anda …",
          [
            ["Membantu warga yang sedang mengisi dan mengusulkan perbaikan petunjuk formulir kepada atasan", 5],
            ["Membantu warga yang salah mengisi satu per satu", 4],
            ["Menempelkan contoh pengisian di dekat loket atas inisiatif sendiri tanpa memberi tahu atasan", 3],
            ["Meminta warga membaca petunjuknya lebih teliti", 2],
            ["Menolak formulir yang salah diisi", 1],
          ],
          "Nilai tertinggi melayani yang ada sekarang sekaligus memperbaiki akar masalahnya lewat jalur yang benar."
        ),
        tkp(
          "Seorang warga marah dan mengunggah keluhan tentang pelayanan kantor Anda di media sosial. Anda …",
          [
            ["Menghubungi warga itu lewat kanal resmi, meminta maaf, mencari tahu masalahnya, dan memastikan urusannya selesai", 5],
            ["Melaporkan unggahan itu kepada atasan dan humas", 4],
            ["Membalas unggahannya dengan penjelasan prosedur", 3],
            ["Mengabaikannya karena itu akun pribadi", 2],
            ["Membalas bahwa keluhan itu tidak benar", 1],
          ],
          "Keluhan adalah masukan. Respons terbaik menyelesaikan masalah warga, bukan membela diri."
        ),
        tkp(
          "Lima menit sebelum istirahat siang, seorang ibu yang membawa bayi datang ke loket Anda. Anda …",
          [
            ["Melayaninya sampai selesai, lalu beristirahat", 5],
            ["Melayaninya setelah memastikan ia mendapat tempat duduk", 4],
            ["Memintanya menunggu sampai jam istirahat selesai", 2],
            ["Memintanya ke loket lain yang masih buka", 3],
            ["Menutup loket karena jam istirahat hampir tiba", 1],
          ],
          "Warga datang di jam layanan dan termasuk kelompok yang perlu diprioritaskan. Melayaninya sampai tuntas paling tepat."
        ),
        tkp(
          "Atasan meminta Anda membantu sebuah layanan baru yang belum pernah Anda tangani. Anda …",
          [
            ["Menerima tugas itu, mempelajari prosedurnya, dan bertanya kepada yang berpengalaman", 5],
            ["Menerima tugas itu dan meminta pelatihan terlebih dahulu", 4],
            ["Menerimanya, tetapi meminta rekan yang lebih paham menangani kasus yang sulit", 3],
            ["Meminta tugas itu diberikan kepada orang lain", 2],
            ["Menolak karena bukan bagian pekerjaan saya", 1],
          ],
          "Kesiapan belajar demi layanan yang lebih luas adalah bagian dari pelayanan dan profesionalisme."
        ),
        tkp(
          "Seorang warga lanjut usia tidak paham penjelasan Anda tentang prosedur layanan. Anda …",
          [
            ["Menjelaskan ulang dengan bahasa yang lebih sederhana, menuliskan langkah-langkahnya, dan memastikan ia paham", 5],
            ["Menjelaskan ulang dengan bahasa yang lebih sederhana", 4],
            ["Memberinya brosur tentang prosedur itu", 3],
            ["Memintanya datang bersama keluarganya", 2],
            ["Melayani warga berikutnya dulu", 1],
          ],
          "Pelayanan yang baik memastikan pesan diterima, apalagi oleh kelompok rentan."
        ),
        tkp(
          "Anda melihat rekan kerja melayani warga dengan ketus. Anda …",
          [
            ["Mengingatkannya secara pribadi setelah warga selesai dilayani, dan menawarkan bantuan jika ia sedang kelelahan", 5],
            ["Mengingatkannya secara pribadi", 4],
            ["Melaporkannya kepada atasan", 3],
            ["Membiarkannya karena bukan urusan saya", 1],
            ["Mengambil alih warga itu tanpa berbicara kepada rekan saya", 2],
          ],
          "Respons terbaik menjaga mutu layanan sekaligus menjaga hubungan dengan rekan: menegur dengan cara yang baik."
        ),
        tkp(
          "Seorang warga meminta Anda mempercepat urusannya dengan imbalan uang tambahan. Anda …",
          [
            ["Menolak dan menjelaskan waktu penyelesaian sesuai standar pelayanan", 5],
            ["Menolak dengan tegas", 4],
            ["Menerima tetapi tidak mempercepat urusannya", 1],
            ["Pura-pura tidak mendengar", 2],
            ["Memintanya menyampaikan permintaan itu ke atasan", 3],
          ],
          "Menolak pungutan liar sambil memberi kepastian waktu layanan adalah respons yang paling sesuai. Menerima uang dalam bentuk apa pun paling tidak tepat."
        ),
        tkp(
          "Seorang warga dari luar daerah tidak lancar berbahasa Indonesia. Anda …",
          [
            ["Berbicara perlahan dengan kata-kata sederhana dan mencari rekan yang bisa membantu menerjemahkan", 5],
            ["Berbicara perlahan dengan kata-kata sederhana", 4],
            ["Memberinya formulir dan memintanya mengisi sendiri", 2],
            ["Memintanya datang bersama penerjemah", 3],
            ["Melayani warga lain terlebih dahulu", 1],
          ],
          "Asas kesamaan hak: semua warga berhak dilayani. Respons terbaik berupaya agar komunikasi berhasil saat itu juga."
        ),
        tkp(
          "Kantor Anda menerima banyak pertanyaan berulang lewat telepon. Anda …",
          [
            ["Mengusulkan daftar tanya-jawab di laman resmi dan menyusun drafnya", 5],
            ["Menjawab setiap pertanyaan dengan sabar", 4],
            ["Mencatat pertanyaan yang sering muncul", 3],
            ["Mengarahkan penelepon untuk datang langsung", 2],
            ["Membiarkan telepon berdering saat sibuk", 1],
          ],
          "Nilai tertinggi melayani sambil memperbaiki sistem agar layanan lebih efisien."
        ),
        tkp(
          "Anda bertugas di pos layanan saat hujan deras, dan beberapa warga datang basah kuyup. Anda …",
          [
            ["Melayani mereka seperti biasa dan menyediakan tempat yang kering untuk menunggu", 5],
            ["Melayani mereka seperti biasa", 4],
            ["Meminta mereka menunggu di luar sampai kering", 2],
            ["Meminta mereka datang lagi setelah hujan reda", 1],
            ["Melayani lebih cepat agar mereka segera pulang", 3],
          ],
          "Pelayanan yang ramah memperhatikan kenyamanan warga dan tetap menuntaskan urusannya."
        ),
        tkp(
          "Persyaratan sebuah layanan berubah, tetapi papan informasi di kantor belum diperbarui. Anda …",
          [
            ["Menyampaikannya ke petugas yang berwenang agar segera diperbarui, dan menjelaskan aturan baru kepada setiap warga", 5],
            ["Menjelaskan aturan baru kepada setiap warga yang datang", 4],
            ["Mengganti isi papan sendiri tanpa izin", 3],
            ["Menunggu bagian umum memperbaruinya", 2],
            ["Memakai aturan lama sampai papan diperbarui", 1],
          ],
          "Keterbukaan informasi penting dalam pelayanan. Respons terbaik memperbaiki informasinya lewat jalur yang benar dan tetap memberi tahu warga."
        ),
        tkp(
          "Seorang warga mengeluhkan hasil layanan yang ternyata memang salah karena kekeliruan rekan Anda. Anda …",
          [
            ["Meminta maaf atas nama kantor, segera memperbaikinya, lalu memberi tahu rekan saya agar tidak terulang", 5],
            ["Meminta maaf dan segera memperbaikinya", 4],
            ["Meminta warga menunggu rekan saya yang menanganinya", 2],
            ["Menjelaskan bahwa kesalahan dibuat rekan saya", 3],
            ["Meminta warga mengajukan pengaduan resmi", 1],
          ],
          "Pelayanan adalah tanggung jawab kantor. Respons terbaik memperbaiki tanpa melempar kesalahan dan mencegahnya terulang."
        ),
        tkp(
          "Seorang pejabat datang dan meminta dilayani tanpa antre. Anda …",
          [
            ["Menjelaskan dengan sopan bahwa semua warga dilayani sesuai antrean, dan menawarkan layanan daring bila tersedia", 5],
            ["Menjelaskan dengan sopan bahwa semua harus mengantre", 4],
            ["Melayaninya lebih dulu agar tidak ada masalah", 1],
            ["Meminta atasan yang memutuskan", 2],
            ["Melayaninya di ruang lain agar tidak terlihat warga", 3],
          ],
          "Persamaan perlakuan berlaku untuk siapa pun. Mendahulukan karena jabatan bertentangan dengan asas pelayanan."
        ),
        tkp(
          "Anda bertugas di layanan pengaduan dan menerima laporan yang ternyata menyangkut unit lain. Anda …",
          [
            ["Mencatat laporannya, meneruskannya ke unit yang berwenang, dan memberi tahu pelapor cara memantau tindak lanjutnya", 5],
            ["Meneruskan laporan itu ke unit yang berwenang", 4],
            ["Memberi tahu pelapor agar melapor sendiri ke unit itu", 3],
            ["Menyimpan laporan itu sampai ada waktu", 2],
            ["Menolak laporan karena bukan urusan unit saya", 1],
          ],
          "Layanan pengaduan yang baik memastikan laporan sampai ke pihak yang tepat dan pelapor tahu kelanjutannya."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "10.2 Jejaring Kerja",
      blocks: jejaring,
      warmup: [
        tkp(
          "Anda baru dipindahkan ke unit lain. Pada minggu pertama, Anda …",
          [
            ["Berkenalan dengan rekan-rekan, mempelajari tugas tiap orang, dan menawarkan bantuan", 5],
            ["Berkenalan dengan rekan satu ruangan", 4],
            ["Fokus mempelajari tugas saya sendiri", 3],
            ["Menunggu rekan-rekan yang mendekati saya", 2],
            ["Tetap lebih sering bergaul dengan rekan di unit lama", 1],
          ],
          "Jejaring kerja dimulai dengan inisiatif membangun hubungan dan memahami peran orang lain.",
          ["Siapa yang sebaiknya memulai hubungan?", "Respons terbaik tidak hanya berkenalan, tetapi juga memahami tugas orang lain."]
        ),
        tkp(
          "Anda punya informasi pelatihan gratis yang berguna bagi rekan-rekan satu tim. Anda …",
          [
            ["Membagikannya kepada seluruh tim dan mengajak yang berminat mendaftar bersama", 5],
            ["Membagikannya di grup tim", 4],
            ["Memberi tahu rekan yang dekat dengan saya", 2],
            ["Mendaftar sendiri dan menceritakannya setelah selesai", 3],
            ["Menyimpannya agar kuota tidak cepat habis", 1],
          ],
          "Berbagi informasi yang bermanfaat memperkuat jejaring. Menyimpan untuk diri sendiri paling tidak tepat.",
          ["Apakah informasi itu berguna bagi tim?", "Membagikan saja bagus; mengajak ikut lebih baik lagi."]
        ),
        tkp(
          "Dalam rapat lintas unit, usulan Anda ditolak dan usulan unit lain yang dipakai. Anda …",
          [
            ["Menerima keputusan itu dan ikut membantu agar usulan unit lain berhasil", 5],
            ["Menerima keputusan itu", 4],
            ["Menerimanya, tetapi hanya mengerjakan bagian unit saya", 3],
            ["Meminta atasan meninjau ulang keputusan rapat", 2],
            ["Tidak mau terlibat dalam pelaksanaannya", 1],
          ],
          "Kerja sama yang baik tetap terjaga walaupun usulan sendiri tidak dipakai.",
          ["Apakah hubungan kerja tetap terjaga?", "Respons terbaik ikut memastikan keputusan bersama berhasil."]
        ),
        tkp(
          "Rekan dari unit lain meminta bantuan Anda menyiapkan data, padahal pekerjaan Anda sendiri cukup banyak. Anda …",
          [
            ["Menyepakati waktu yang realistis dengannya dan membantu setelah tugas mendesak saya selesai", 5],
            ["Membantunya segera dan menunda pekerjaan saya", 3],
            ["Menunjukkan sumber data yang bisa ia pakai sendiri", 4],
            ["Memintanya meminta bantuan orang lain", 2],
            ["Menolak karena bukan tugas saya", 1],
          ],
          "Respons terbaik membantu tanpa mengorbankan tanggung jawab sendiri, lewat kesepakatan yang jelas.",
          ["Bisakah membantu tanpa menelantarkan tugas sendiri?", "Kesepakatan waktu menjaga kedua kepentingan."]
        ),
        tkp(
          "Anda ditugaskan berkoordinasi dengan sebuah lembaga swadaya masyarakat untuk program di desa. Anda …",
          [
            ["Menemui perwakilannya, menjelaskan tujuan program, dan menyusun pembagian peran bersama", 5],
            ["Mengirim surat resmi berisi rencana program", 4],
            ["Meminta lembaga itu menyesuaikan diri dengan rencana kantor", 2],
            ["Menunggu lembaga itu menghubungi kantor", 3],
            ["Menjalankan program sendiri karena koordinasi memakan waktu", 1],
          ],
          "Jejaring dengan mitra di luar pemerintahan dibangun lewat komunikasi langsung dan pembagian peran bersama.",
          ["Siapa yang mengambil langkah pertama?", "Kerja sama yang setara lebih baik daripada meminta mitra menyesuaikan diri saja."]
        ),
        tkp(
          "Rekan setim Anda berbeda pendapat dengan Anda tentang cara menyelesaikan tugas bersama. Anda …",
          [
            ["Mengajaknya berdiskusi, membandingkan kedua cara dengan data, lalu memilih yang terbaik bersama", 5],
            ["Mengalah agar tidak terjadi konflik", 3],
            ["Meminta atasan memutuskan", 4],
            ["Mengerjakan bagian saya dengan cara saya sendiri", 2],
            ["Menolak bekerja sama dengannya", 1],
          ],
          "Perbedaan pendapat diselesaikan secara terbuka dengan tetap menjaga hubungan. Mengalah demi menghindari konflik tidak menyelesaikan masalah.",
          ["Apakah mengalah menyelesaikan perbedaannya?", "Respons terbaik membuat keputusan bersama berdasarkan data."]
        ),
      ],
      check: [
        tkp(
          "Anda mengenal pegawai di instansi yang mengeluarkan izin yang sedang diurus kantor Anda. Atasan meminta izin itu dipercepat. Anda …",
          [
            ["Menghubunginya untuk menanyakan kelengkapan berkas dan perkiraan waktunya, tanpa meminta dilewatkan dari antrean", 5],
            ["Mengirim pertanyaan resmi ke instansi itu", 4],
            ["Meminta kenalan saya mendahulukan berkas kantor kami", 1],
            ["Mengatakan kepada atasan bahwa saya tidak bisa membantu", 2],
            ["Menunggu izin itu keluar sesuai jadwal", 3],
          ],
          "Jejaring boleh dipakai untuk mempercepat koordinasi, tetapi tidak untuk melanggar prosedur atau antrean."
        ),
        tkp(
          "Tim Anda berhasil menyelesaikan proyek berkat bantuan unit lain. Saat melapor kepada atasan, Anda …",
          [
            ["Menyebutkan peran unit lain dan berterima kasih kepada mereka secara langsung", 5],
            ["Menyebutkan bahwa proyek itu dibantu unit lain", 4],
            ["Melaporkan hasil proyek saja", 3],
            ["Menonjolkan peran tim saya", 2],
            ["Mengklaim semua hasil sebagai kerja tim saya", 1],
          ],
          "Menghargai kontribusi pihak lain memelihara hubungan untuk kerja sama berikutnya."
        ),
        tkp(
          "Anda diundang ke forum komunikasi pegawai dari berbagai instansi di kota Anda. Anda …",
          [
            ["Hadir, aktif berdiskusi, dan bertukar kontak dengan peserta yang tugasnya berkaitan", 5],
            ["Hadir dan menyimak diskusinya", 4],
            ["Hadir jika tidak ada pekerjaan", 3],
            ["Mengirim rekan sebagai pengganti", 2],
            ["Tidak hadir karena tidak wajib", 1],
          ],
          "Forum antarinstansi adalah kesempatan membangun jejaring yang bermanfaat bagi pekerjaan."
        ),
        tkp(
          "Seorang rekan dari unit lain sering terlambat mengirim bahan yang Anda perlukan. Anda …",
          [
            ["Membicarakannya langsung dengannya, mencari tahu kendalanya, dan menyepakati jadwal yang bisa dipenuhi", 5],
            ["Mengingatkannya beberapa hari sebelum tenggat", 4],
            ["Melaporkannya kepada atasannya", 2],
            ["Menunggu bahannya datang", 3],
            ["Menyelesaikan pekerjaan tanpa bahan darinya", 1],
          ],
          "Respons terbaik menyelesaikan masalah koordinasi secara langsung dan menjaga hubungan."
        ),
        tkp(
          "Atasan meminta Anda dan rekan dari bidang lain menyusun laporan bersama. Rekan itu jarang membalas pesan. Anda …",
          [
            ["Mendatanginya, menyepakati pembagian tugas dan jadwal, lalu memantau perkembangan bersama", 5],
            ["Mengirim pesan berulang kali sampai ia membalas", 3],
            ["Meminta atasan menegurnya", 2],
            ["Mengerjakan seluruh laporan sendiri", 4],
            ["Menunggu sampai ia membalas", 1],
          ],
          "Kolaborasi butuh inisiatif. Mengerjakan sendiri memang menyelesaikan tugas (karena itu cukup tinggi), tetapi tidak membangun kerja sama yang diminta."
        ),
        tkp(
          "Anda memiliki keahlian mengolah data yang sedang dibutuhkan unit lain. Anda …",
          [
            ["Menawarkan diri untuk membantu dan mengajari mereka setelah berkoordinasi dengan atasan saya", 5],
            ["Membantu jika diminta", 4],
            ["Membagikan tutorial dari internet", 3],
            ["Membantu hanya jika ada imbalan", 1],
            ["Menunggu atasan menugaskan saya", 2],
          ],
          "Berbagi keahlian lintas unit dengan sepengetahuan atasan memperkuat jejaring dan organisasi."
        ),
        tkp(
          "Kantor Anda bekerja sama dengan perguruan tinggi untuk sebuah kajian. Peneliti dari kampus meminta data yang sebagian bersifat rahasia. Anda …",
          [
            ["Memberikan data yang boleh dibagikan, menjelaskan batasannya, dan menawarkan jalur resmi untuk data yang lain", 5],
            ["Memberikan data yang boleh dibagikan saja", 4],
            ["Meminta peneliti itu mengajukan surat resmi untuk semua data", 3],
            ["Menunda sampai ada arahan atasan", 2],
            ["Memberikan semua data agar kerja sama lancar", 1],
          ],
          "Kerja sama tetap dalam batas aturan. Membuka data rahasia demi kelancaran hubungan paling tidak tepat."
        ),
        tkp(
          "Seorang rekan yang dulu pernah berselisih dengan Anda kini menjadi anggota tim yang Anda pimpin. Anda …",
          [
            ["Membicarakan perselisihan itu secara baik-baik dan memberinya peran sesuai keahliannya", 5],
            ["Memberinya peran sesuai keahliannya", 4],
            ["Bersikap biasa tanpa membahas masa lalu", 3],
            ["Memberinya tugas yang tidak terlalu penting", 2],
            ["Meminta atasan memindahkannya ke tim lain", 1],
          ],
          "Jejaring yang sehat dibangun di atas penyelesaian konflik dan penghargaan pada keahlian."
        ),
        tkp(
          "Anda menemukan bahwa unit lain sedang mengerjakan program yang mirip dengan program unit Anda. Anda …",
          [
            ["Menghubungi mereka untuk berbagi rencana dan mengusulkan kerja sama agar tidak tumpang tindih", 5],
            ["Melaporkannya kepada atasan", 4],
            ["Melanjutkan program kami dengan lebih cepat", 2],
            ["Menunggu sampai program itu bertabrakan baru membahasnya", 1],
            ["Mempelajari program mereka diam-diam", 3],
          ],
          "Koordinasi lintas unit mencegah pemborosan dan memperkuat hasil."
        ),
        tkp(
          "Seorang pegawai baru di unit Anda tampak kesulitan beradaptasi. Anda …",
          [
            ["Mengajaknya mengobrol, mengenalkannya kepada rekan-rekan, dan menawarkan diri untuk ditanya", 5],
            ["Menawarkan diri untuk ditanya", 4],
            ["Membiarkannya belajar sendiri", 2],
            ["Memberi tahu atasan bahwa ia kesulitan", 3],
            ["Menghindarinya agar tidak menambah pekerjaan", 1],
          ],
          "Membantu orang baru masuk ke jejaring tim memperkuat kerja sama."
        ),
        tkp(
          "Anda diminta mewakili kantor dalam rapat koordinasi dengan pemerintah daerah lain. Anda …",
          [
            ["Mempelajari bahan rapat, menyampaikan posisi kantor dengan jelas, dan menindaklanjuti hasilnya dengan para peserta", 5],
            ["Hadir dan menyampaikan posisi kantor", 4],
            ["Hadir dan mencatat hasil rapat", 3],
            ["Meminta rekan lain yang hadir", 2],
            ["Hadir tetapi tidak berbicara", 1],
          ],
          "Mewakili kantor dalam koordinasi berarti aktif menyampaikan, mendengar, dan menindaklanjuti."
        ),
        tkp(
          "Seorang rekan di unit lain meminta Anda memberitahukan isi dokumen pengadaan yang belum diumumkan. Anda …",
          [
            ["Menolak dengan sopan dan menjelaskan bahwa dokumen itu belum boleh dibuka sampai diumumkan resmi", 5],
            ["Menolak dengan sopan", 4],
            ["Memberitahukan sebagian kecil isinya", 1],
            ["Memintanya bertanya kepada atasan saya", 3],
            ["Menghindari pertanyaannya", 2],
          ],
          "Hubungan baik tidak boleh mengalahkan kerahasiaan dan integritas. Menolak sambil menjelaskan menjaga hubungan sekaligus aturan."
        ),
        tkp(
          "Tim Anda kekurangan orang untuk sebuah kegiatan, sementara tim lain sedang longgar. Anda …",
          [
            ["Menghubungi ketua tim itu untuk meminta bantuan sementara, dengan sepengetahuan atasan", 5],
            ["Meminta atasan mencarikan bantuan", 4],
            ["Membagi tugas lebih banyak ke anggota tim sendiri", 3],
            ["Mengurangi target kegiatan", 2],
            ["Membatalkan sebagian kegiatan tanpa pemberitahuan", 1],
          ],
          "Memanfaatkan jejaring antartim untuk tujuan organisasi, lewat jalur yang benar, adalah respons terbaik."
        ),
        tkp(
          "Saat bekerja sama dengan instansi lain, Anda menyadari ada kesalahan data dari pihak Anda yang merugikan mereka. Anda …",
          [
            ["Segera memberi tahu mereka, meminta maaf, dan mengirim data yang benar", 5],
            ["Mengirim data yang benar tanpa penjelasan", 4],
            ["Memberi tahu atasan saya saja", 3],
            ["Menunggu sampai mereka menyadarinya", 2],
            ["Menyembunyikan kesalahan itu agar hubungan tetap baik", 1],
          ],
          "Kepercayaan adalah dasar jejaring. Keterbukaan atas kesalahan menjaga hubungan jangka panjang."
        ),
        tkp(
          "Anda diminta memberi masukan untuk program unit lain, dan menurut Anda program itu punya kelemahan besar. Anda …",
          [
            ["Menyampaikan kelemahannya secara jujur dan sopan disertai usulan perbaikan", 5],
            ["Menyampaikan kelemahannya secara jujur dan sopan", 4],
            ["Memuji programnya agar hubungan tetap baik", 2],
            ["Tidak memberi masukan apa pun", 1],
            ["Menyampaikan kelemahannya hanya kepada atasan saya", 3],
          ],
          "Jejaring yang sehat membutuhkan masukan yang jujur dan membangun."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 10 — Pelayanan Publik & Jejaring Kerja",
      minutes: 15,
      maxAttempts: 2,
      questions: tag("TKP", [
        tkp(
          "Seorang warga datang mengurus dokumen dengan berkas yang sudah lengkap, tetapi sistem sedang lambat. Anda …",
          [
            ["Memproses berkasnya, memberi tahu perkiraan waktunya, dan menawarkan pemberitahuan lewat pesan bila sudah selesai", 5],
            ["Memprosesnya sambil memintanya menunggu", 4],
            ["Menyarankannya kembali besok saat sistem normal", 2],
            ["Menyimpan berkasnya dan memintanya menunggu kabar", 3],
            ["Memintanya datang lagi tanpa menyimpan berkasnya", 1],
          ],
          "Respons terbaik tetap memproses, memberi kepastian, dan memudahkan warga."
        ),
        tkp(
          "Seorang warga memotret Anda saat melayani dan berkata akan mengunggahnya karena merasa dilayani lambat. Anda …",
          [
            ["Tetap melayani dengan ramah, menjelaskan prosesnya, dan menyelesaikan urusannya secepat mungkin", 5],
            ["Tetap melayani dan meminta maaf atas lamanya proses", 4],
            ["Memintanya menghapus foto itu", 2],
            ["Memanggil petugas keamanan", 1],
            ["Melayaninya lebih dulu daripada warga lain agar ia tidak mengunggah", 3],
          ],
          "Fokus pada pelayanan, bukan pada citra pribadi. Mendahulukannya di atas warga lain melanggar persamaan perlakuan, tetapi masih lebih baik daripada memanggil keamanan."
        ),
        tkp(
          "Anda menerima telepon warga yang menanyakan status permohonannya, padahal Anda bukan petugas yang menanganinya. Anda …",
          [
            ["Mengecek statusnya di sistem atau kepada petugasnya, lalu menghubungi warga itu kembali", 5],
            ["Memberikan nomor telepon petugas yang menangani", 4],
            ["Mencatat pesan untuk petugas yang menangani", 3],
            ["Memintanya menelepon lagi nanti", 2],
            ["Mengatakan bahwa itu bukan bagian saya", 1],
          ],
          "Pelayanan terbaik memastikan warga mendapat jawaban walaupun bukan tugas langsung."
        ),
        tkp(
          "Kantor Anda mendapat keluhan bahwa jam layanan tidak sesuai dengan yang diumumkan. Anda …",
          [
            ["Mengecek penyebabnya, melapor kepada atasan, dan mengusulkan agar jam layanan dipatuhi atau pengumumannya diperbaiki", 5],
            ["Melapor kepada atasan", 4],
            ["Meminta maaf kepada warga yang mengeluh", 3],
            ["Menjelaskan bahwa petugas sedang rapat", 2],
            ["Mengabaikan keluhan itu", 1],
          ],
          "Respons terbaik menelusuri dan memperbaiki penyebab keluhan."
        ),
        tkp(
          "Seorang warga meminta salinan dokumen dirinya yang sebenarnya bisa diunduh sendiri di aplikasi. Anda …",
          [
            ["Membantunya mengunduh lewat aplikasi sambil menjelaskan caranya agar lain kali bisa sendiri", 5],
            ["Mencetakkan salinan untuknya", 4],
            ["Menjelaskan bahwa dokumen itu bisa diunduh di aplikasi", 3],
            ["Memintanya mengunduh sendiri di rumah", 2],
            ["Menolak karena sudah tersedia di aplikasi", 1],
          ],
          "Melayani sekaligus membuat warga lebih mandiri."
        ),
        tkp(
          "Anda bertugas di daerah yang warganya sebagian besar petani dan sulit datang di jam kerja. Anda …",
          [
            ["Mengusulkan layanan keliling atau jam layanan tambahan dan bersedia ikut menjalankannya", 5],
            ["Mengusulkan layanan keliling kepada atasan", 4],
            ["Melayani mereka bila datang di jam kerja", 3],
            ["Meminta mereka izin dari pekerjaannya", 2],
            ["Menganggap itu urusan warga sendiri", 1],
          ],
          "Asas kemudahan dan keterjangkauan: layanan menyesuaikan kebutuhan warga."
        ),
        tkp(
          "Seorang warga memaksa agar urusannya dibereskan hari itu juga, padahal standar pelayanannya tiga hari. Anda …",
          [
            ["Menjelaskan standar waktunya dengan ramah, mengecek apakah bisa lebih cepat tanpa melanggar prosedur, dan memberi kepastian tanggal selesai", 5],
            ["Menjelaskan standar waktunya dengan ramah", 4],
            ["Menyelesaikannya hari itu dengan melewati sebagian tahap pemeriksaan", 1],
            ["Memintanya menghubungi atasan", 2],
            ["Memintanya bersabar tanpa penjelasan", 3],
          ],
          "Respons terbaik memberi kepastian dan berusaha mempercepat secara sah. Melewati pemeriksaan melanggar prosedur."
        ),
        tkp(
          "Rekan Anda sakit, dan antrean di loketnya dialihkan ke Anda. Anda …",
          [
            ["Melayani semua antrean dengan baik dan meminta maaf kepada warga atas waktu tunggu yang lebih lama", 5],
            ["Melayani semua antrean", 4],
            ["Meminta atasan mencari pengganti", 3],
            ["Melayani sebagian dan meminta sisanya kembali besok", 2],
            ["Menolak karena bukan loket saya", 1],
          ],
          "Kesediaan mengambil alih demi kelangsungan layanan adalah sikap pelayanan yang baik."
        ),
        tkp(
          "Anda menemukan formulir layanan yang masih mencantumkan biaya, padahal layanan itu sudah digratiskan. Anda …",
          [
            ["Segera melapor agar formulir diperbaiki dan memastikan warga tahu layanan itu gratis", 5],
            ["Memberi tahu setiap warga bahwa layanan itu gratis", 4],
            ["Mencoret tulisan biayanya sendiri", 3],
            ["Menunggu formulir baru dicetak", 2],
            ["Membiarkannya karena warga tidak protes", 1],
          ],
          "Keterbukaan biaya adalah bagian dari standar pelayanan. Respons terbaik memperbaiki sumber kesalahan dan melindungi warga."
        ),
        tkp(
          "Seorang warga ingin memberikan saran perbaikan pelayanan secara lisan. Anda …",
          [
            ["Mendengarkannya, mencatat sarannya, dan meneruskannya ke pihak yang berwenang", 5],
            ["Mendengarkan dan mencatat sarannya", 4],
            ["Memintanya menulis di kotak saran", 3],
            ["Mendengarkan tanpa mencatat", 2],
            ["Mengatakan bahwa saran harus tertulis", 1],
          ],
          "Partisipasi masyarakat adalah asas pelayanan publik. Saran diterima dan ditindaklanjuti."
        ),
        tkp(
          "Seorang warga tidak puas dengan hasil layanan dan ingin bertemu pimpinan. Anda …",
          [
            ["Mendengarkan keluhannya, mencoba menyelesaikannya, dan bila tidak bisa, mengatur pertemuan dengan pimpinan sesuai prosedur", 5],
            ["Mengatur pertemuannya dengan pimpinan", 4],
            ["Mencatat keluhannya untuk disampaikan nanti", 3],
            ["Mengatakan pimpinan sedang sibuk", 2],
            ["Melarangnya menemui pimpinan", 1],
          ],
          "Selesaikan sendiri sejauh wewenang, lalu teruskan dengan jalur yang benar."
        ),
        tkp(
          "Anda melihat warga lansia berdiri mengantre karena kursi ruang tunggu penuh. Anda …",
          [
            ["Mempersilakannya ke loket prioritas atau mencarikan kursi untuknya", 5],
            ["Mempersilakannya duduk di kursi petugas", 4],
            ["Meminta warga lain memberikan kursinya", 3],
            ["Membiarkannya karena semua harus mengantre", 2],
            ["Tidak memperhatikannya", 1],
          ],
          "Perlakuan khusus bagi kelompok rentan adalah asas pelayanan."
        ),
        tkp(
          "Rekan dari kantor cabang meminta salinan materi pelatihan yang Anda susun. Anda …",
          [
            ["Mengirimkannya dan menawarkan diri menjelaskan bagian yang sulit", 5],
            ["Mengirimkannya", 4],
            ["Mengirimkannya setelah atasan menyetujui", 3],
            ["Memintanya ikut pelatihan berikutnya saja", 2],
            ["Menolak karena materi itu hasil kerja saya", 1],
          ],
          "Berbagi pengetahuan antarkantor memperkuat jejaring dan kinerja organisasi."
        ),
        tkp(
          "Anda ditempatkan dalam tim yang anggotanya berasal dari berbagai instansi dengan budaya kerja berbeda. Anda …",
          [
            ["Mempelajari cara kerja masing-masing dan mengusulkan aturan kerja bersama", 5],
            ["Menyesuaikan diri dengan cara kerja mayoritas", 4],
            ["Bekerja dengan cara instansi saya", 3],
            ["Hanya berkomunikasi dengan rekan dari instansi saya", 2],
            ["Meminta keluar dari tim", 1],
          ],
          "Kolaborasi lintas instansi butuh saling memahami dan kesepakatan bersama."
        ),
        tkp(
          "Anda membutuhkan bantuan teknis dari pegawai unit lain yang belum Anda kenal. Anda …",
          [
            ["Memperkenalkan diri, menjelaskan kebutuhan dengan jelas, dan menyesuaikan dengan waktunya", 5],
            ["Meminta tolong lewat pesan singkat", 4],
            ["Meminta atasan saya menghubungi atasannya", 3],
            ["Mencari cara sendiri walaupun lebih lama", 2],
            ["Menunda pekerjaan sampai ada yang menawarkan bantuan", 1],
          ],
          "Membangun hubungan baru dengan sopan dan jelas adalah inti jejaring kerja."
        ),
        tkp(
          "Atasan memuji hasil kerja Anda yang sebenarnya banyak dibantu rekan. Anda …",
          [
            ["Berterima kasih dan menyebutkan bantuan rekan saya", 5],
            ["Berterima kasih, lalu menyampaikan pujian itu kepada rekan saya", 4],
            ["Berterima kasih saja", 2],
            ["Diam saja", 3],
            ["Menegaskan bahwa itu sepenuhnya kerja saya", 1],
          ],
          "Mengakui peran rekan menjaga kepercayaan dalam tim."
        ),
        tkp(
          "Sebuah perusahaan swasta mengajak kantor Anda bekerja sama dalam program sosial. Anda diminta menjajaki. Anda …",
          [
            ["Menemui mereka, memahami tujuan programnya, memeriksa kesesuaian dengan aturan, dan melaporkan rekomendasinya", 5],
            ["Menemui mereka dan melaporkan hasilnya", 4],
            ["Meminta mereka mengirim proposal tertulis", 3],
            ["Menunda karena kerja sama dengan swasta rumit", 2],
            ["Menolak karena khawatir ada kepentingan bisnis", 1],
          ],
          "Jejaring dengan swasta dijajaki secara aktif dan tetap memperhatikan aturan."
        ),
        tkp(
          "Dalam grup percakapan kerja lintas unit, terjadi perdebatan yang mulai saling menyindir. Anda …",
          [
            ["Mengajak semua kembali ke pokok masalah dan mengusulkan rapat singkat untuk menyelesaikannya", 5],
            ["Mengirim pesan pribadi kepada pihak yang berdebat", 4],
            ["Keluar dari grup sementara", 2],
            ["Diam dan tidak ikut campur", 3],
            ["Ikut membela pihak unit saya", 1],
          ],
          "Menjaga hubungan kerja berarti mengarahkan perdebatan ke penyelesaian, bukan memihak."
        ),
        tkp(
          "Anda punya kenalan di media. Unit Anda ingin menyebarkan informasi layanan baru. Anda …",
          [
            ["Mengusulkan kepada humas kantor agar bekerja sama dengan media itu melalui jalur resmi", 5],
            ["Memberi tahu humas tentang kenalan saya", 4],
            ["Membagikan informasi itu di akun pribadi saya", 3],
            ["Menunggu humas bergerak sendiri", 2],
            ["Memberikan informasi itu langsung kepada kenalan saya sebelum resmi diumumkan", 1],
          ],
          "Jejaring pribadi dimanfaatkan untuk kepentingan organisasi lewat jalur resmi."
        ),
        tkp(
          "Seorang rekan dari unit lain sering meminta bantuan Anda sehingga pekerjaan Anda sendiri terganggu. Anda …",
          [
            ["Membicarakannya secara terbuka dan menawarkan cara lain, misalnya mengajarinya agar bisa mandiri", 5],
            ["Membantunya hanya di luar jam kerja inti", 4],
            ["Membantunya setiap kali diminta", 3],
            ["Mulai menolak tanpa penjelasan", 2],
            ["Mengeluhkannya kepada rekan-rekan lain", 1],
          ],
          "Hubungan kerja dijaga dengan komunikasi terbuka dan solusi jangka panjang."
        ),
        tkp(
          "Anda diminta menjadi narasumber bagi pegawai daerah lain tentang inovasi di kantor Anda. Anda …",
          [
            ["Menyiapkan materi dengan baik, berbagi pengalaman secara terbuka, dan bersedia dihubungi setelahnya", 5],
            ["Menyiapkan materi dan menyampaikannya", 4],
            ["Menyampaikan materi seadanya", 3],
            ["Mengusulkan rekan lain yang menjadi narasumber", 2],
            ["Menolak karena bukan kewajiban", 1],
          ],
          "Berbagi praktik baik antardaerah membangun jejaring dan mempercepat perbaikan layanan."
        ),
        tkp(
          "Seorang warga meminta Anda membantu mengurus izinnya di instansi lain tempat kenalan Anda bekerja. Anda …",
          [
            ["Menjelaskan persyaratan dan prosedurnya serta kontak resmi instansi itu, tanpa meminta kenalan saya mendahulukannya", 5],
            ["Menjelaskan prosedur di instansi itu", 4],
            ["Memberikan nomor kenalan saya", 2],
            ["Memintanya mengurus sendiri", 3],
            ["Menawarkan diri mengurusnya lewat kenalan saya dengan imbalan", 1],
          ],
          "Membantu warga dengan informasi yang tepat, bukan jalan pintas lewat koneksi."
        ),
        tkp(
          "Tim Anda diminta berbagi ruang kerja dengan tim lain untuk sementara. Anda …",
          [
            ["Menyambut mereka, mengatur penggunaan ruang bersama, dan memanfaatkannya untuk saling mengenal", 5],
            ["Menerimanya dan merapikan ruang", 4],
            ["Menerimanya tanpa banyak berinteraksi", 3],
            ["Mengeluh kepada atasan", 2],
            ["Meminta tim lain mencari ruang lain", 1],
          ],
          "Perubahan kecil bisa menjadi kesempatan memperkuat hubungan antartim."
        ),
        tkp(
          "Anda melihat masalah pada layanan yang ditangani bersama tiga unit. Tidak ada yang merasa bertanggung jawab. Anda …",
          [
            ["Mengundang perwakilan ketiga unit untuk membahasnya dan mengusulkan pembagian tanggung jawab", 5],
            ["Melaporkan masalah itu kepada atasan", 4],
            ["Memperbaiki bagian yang menjadi tanggung jawab unit saya", 3],
            ["Menunggu ada yang memulai", 2],
            ["Membiarkannya karena bukan masalah unit saya saja", 1],
          ],
          "Mengambil inisiatif koordinasi lintas unit menyelesaikan masalah bersama."
        ),
        tkp(
          "Seorang warga penyandang disabilitas daksa kesulitan mencapai loket di lantai dua karena tidak ada lift. Anda …",
          [
            ["Turun melayaninya di lantai satu dan mengusulkan loket layanan di lantai dasar", 5],
            ["Turun melayaninya di lantai satu", 4],
            ["Meminta petugas lain membantunya naik", 3],
            ["Memintanya datang bersama pendamping", 2],
            ["Memintanya naik pelan-pelan", 1],
          ],
          "Respons terbaik melayani sekarang dan memperbaiki aksesibilitas ke depan."
        ),
      ]),
    },
  ],
};
