/**
 * CPNS course, Bab 12 (TKP): Profesionalisme & Anti-Radikalisme. Every
 * question is graded 1–5. As in Bab 10, the scores are our own judgement
 * reasoned from the aspect definitions, and each explanation gives the
 * reasoning.
 */
import { tag, tkp, type CpnsBab } from "./cpns-types";
import { BAB12_PAKET } from "./cpns-paket-bab12";

const profesional = [
  `## Aspek profesionalisme

Profesionalisme menilai cara seorang ASN **mengerjakan tugasnya**: bertanggung jawab, disiplin, jujur, menjaga mutu, terus belajar, dan mengikuti aturan, termasuk kode etik dan **netralitas ASN** dalam politik.

Respons profesional terbaik biasanya:

- **menuntaskan** tugas dengan mutu baik dan tepat waktu;
- **mengakui kesalahan** sendiri dan memperbaikinya;
- **mengatur prioritas** saat tugas menumpuk, dan berkomunikasi bila ada kendala;
- **terus belajar** dan mencari cara kerja yang lebih baik;
- **menolak konflik kepentingan**, gratifikasi, dan keberpihakan politik.`,

  `## Jebakan di soal profesionalisme

- **Lembur sendirian** agar semua beres terdengar rajin, tetapi kalah dari **mengatur prioritas** dan berkomunikasi dengan atasan.
- **Menuruti atasan** bukan nilai tertinggi bila perintahnya melanggar aturan. Respons terbaik menolak dengan santun dan menawarkan cara yang sah.
- **Menutupi kesalahan** agar tim tidak terganggu bernilai rendah. Mengakui dan memperbaiki selalu lebih tinggi.
- ASN boleh punya pilihan politik, tetapi **tidak boleh menunjukkan keberpihakan**: ikut kampanye, memasang dukungan di media sosial, atau memakai fasilitas kantor untuk calon tertentu.

## Contoh yang dibahas

*Anda menyadari ada kesalahan angka dalam laporan yang sudah dikirim ke instansi lain.*

| Respons | Nilai |
|---|---|
| Segera memberi tahu atasan dan instansi itu, mengirim laporan yang sudah diperbaiki, dan memeriksa ulang laporan lain | 5 |
| Mengirim laporan yang sudah diperbaiki dengan penjelasan singkat | 4 |
| Memperbaikinya di laporan berikutnya | 3 |
| Menunggu apakah instansi itu menyadari kesalahannya | 2 |
| Menyalahkan rekan yang menyiapkan datanya | 1 |`,
];

const radikal = [
  `## Aspek anti-radikalisme

Aspek ini menilai kesetiaan pada **Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika**, serta sikap menolak paham yang ingin mengganti dasar negara atau memakai **kekerasan** dan **intoleransi** untuk mencapai tujuannya.

Respons terbaik biasanya:

- **menolak dengan tegas** ajakan atau paham yang anti-Pancasila, intoleran, atau membenarkan kekerasan;
- **tidak menyebarkan** konten radikal dan **melaporkannya** ke kanal yang berwenang;
- **merangkul**: mengajak orang yang mulai terpapar berdialog dan kembali ke lingkungannya, bukan mengucilkan;
- **menempuh jalur hukum**, tidak main hakim sendiri;
- **menguatkan moderasi**: toleransi, cinta tanah air, dan sikap kritis terhadap informasi.`,

  `## Jebakan di soal anti-radikalisme

- **Mengucilkan** orang yang mulai terpapar terasa tegas, tetapi bisa membuatnya makin jauh. Nilai tinggi **merangkul dan mengajak dialog**, sambil melapor bila ada tanda bahaya.
- **Main hakim sendiri**, misalnya membubarkan paksa kegiatan, bernilai rendah. Laporkan ke pihak berwenang.
- **Diam karena bukan urusan saya** bernilai rendah.
- **Kritik terhadap kebijakan** bukan radikalisme. Menyampaikan kritik lewat jalur yang sah adalah hak warga. Yang ditolak adalah ajakan mengganti dasar negara atau memakai kekerasan.

## Contoh yang dibahas

*Seorang kenalan mengirimi Anda tautan grup yang mengajarkan bahwa hormat kepada bendera adalah perbuatan terlarang.*

| Respons | Nilai |
|---|---|
| Menolak bergabung, menjelaskan kepadanya bahwa hormat bendera adalah wujud cinta tanah air, dan melaporkan grup itu bila menyebarkan kebencian | 5 |
| Menolak bergabung dan menjelaskan pandangan saya kepadanya | 4 |
| Menolak bergabung | 3 |
| Bergabung untuk melihat isinya saja | 2 |
| Bergabung dan meneruskan tautannya kepada teman-teman | 1 |

## Ringkasan

- Nilai 5 = setia pada Pancasila, menolak tegas, melapor lewat jalur resmi, dan merangkul orang yang terpapar.
- Kritik yang sah bukan radikalisme; kekerasan dan intoleransi adalah radikalisme.`,
];

export const CPNS_BAB12: CpnsBab = {
  title: "Bab 12: Profesionalisme & Anti-Radikalisme",
  section: "TKP",
  lessons: [
    {
      title: "12.1 Profesionalisme",
      blocks: profesional,
      warmup: [
        tkp(
          "Anda mendapat tiga tugas dengan tenggat yang sama dari dua atasan berbeda. Anda …",
          [
            ["Menyusun prioritas dan menyepakati urutan penyelesaiannya dengan kedua atasan", 5],
            ["Mengerjakan tugas dari atasan langsung lebih dulu karena dialah yang menilai kinerja saya", 4],
            ["Lembur sendirian setiap malam agar ketiga tugas itu tetap selesai tepat pada waktunya", 3],
            ["Mengerjakan yang paling mudah lebih dulu", 2],
            ["Mengerjakan semuanya seadanya agar tepat waktu", 1],
          ],
          "Profesionalisme berarti mengatur prioritas dan berkomunikasi, bukan memaksakan diri atau menurunkan mutu.",
          ["Apakah atasan tahu ada tenggat yang bertabrakan?", "Kesepakatan prioritas lebih baik daripada menebak sendiri."]
        ),
        tkp(
          "Atasan meminta Anda mengubah tanggal pada dokumen agar terlihat diserahkan tepat waktu. Anda …",
          [
            ["Menolak dengan santun, menjelaskan bahwa itu pemalsuan, dan menawarkan surat keterangan terlambat", 5],
            ["Menolak perintah itu secara halus", 4],
            ["Memintanya memberikan perintah itu secara tertulis agar tanggung jawabnya jelas bila nanti diperiksa auditor", 3],
            ["Meminta rekan lain yang mengubahnya", 2],
            ["Mengubahnya karena itu perintah atasan", 1],
          ],
          "Perintah yang melanggar hukum tidak dituruti. Respons terbaik menolak sambil menawarkan jalan yang sah.",
          ["Apakah perintah itu sesuai aturan?", "Menolak sambil memberi jalan keluar bernilai paling tinggi."]
        ),
        tkp(
          "Menjelang pemilihan kepala daerah, seorang calon yang Anda kagumi mengajak Anda hadir di acara kampanyenya. Anda …",
          [
            ["Menolak dengan sopan karena ASN wajib netral dalam pemilihan", 5],
            ["Tidak hadir di acara kampanye itu", 4],
            ["Hadir tanpa memakai atribut kampanye agar tetap terlihat netral di depan warga", 2],
            ["Tidak hadir, tetapi menyukai unggahan kampanyenya di media sosial sebagai bentuk dukungan", 3],
            ["Hadir dan mengajak rekan-rekan kantor", 1],
          ],
          "Netralitas ASN melarang ikut kampanye dalam bentuk apa pun, termasuk dukungan di media sosial. Pilihan cukup disalurkan di bilik suara.",
          ["Apakah ASN boleh terlibat dalam kampanye?", "Dukungan di media sosial juga termasuk keberpihakan."]
        ),
        tkp(
          "Anda menyadari bahwa data yang Anda masukkan minggu lalu keliru dan sudah dipakai untuk rapat. Anda …",
          [
            ["Segera melaporkan kekeliruan itu kepada atasan, memberikan data yang benar, dan menjelaskan dampaknya", 5],
            ["Memperbaiki data di sistem dan memberi tahu atasan", 4],
            ["Memperbaiki data di sistem diam-diam", 3],
            ["Menunggu sampai ada yang menanyakannya", 2],
            ["Mengatakan bahwa data itu berasal dari unit lain", 1],
          ],
          "Mengakui kesalahan dan memastikan dampaknya diperbaiki adalah ciri profesional.",
          ["Apakah keputusan rapat ikut terpengaruh?", "Mengakui terbuka lebih tinggi daripada memperbaiki diam-diam."]
        ),
        tkp(
          "Anda ditawari hadiah tiket liburan oleh rekanan yang sedang mengikuti pengadaan di kantor Anda. Anda …",
          [
            ["Menolaknya, lalu melaporkan tawaran itu kepada unit pengendalian gratifikasi", 5],
            ["Menolaknya dengan tegas", 4],
            ["Menerimanya setelah pengadaan selesai", 2],
            ["Menerimanya lalu melaporkannya ke unit pengendalian gratifikasi dalam waktu yang ditentukan", 3],
            ["Menerimanya karena hadiah itu tidak akan memengaruhi keputusan saya dalam pengadaan", 1],
          ],
          "Hadiah dari pihak yang punya kepentingan adalah gratifikasi. Menolak dan melapor menutup celah konflik kepentingan.",
          ["Apa hubungan pemberi dengan pekerjaan Anda?", "Melapor membantu mencegah kejadian serupa."]
        ),
        tkp(
          "Pekerjaan Anda selalu selesai tepat waktu, tetapi Anda merasa cara kerja tim masih bisa jauh lebih cepat. Anda …",
          [
            ["Mencoba cara kerja baru pada pekerjaan saya, mengukur hasilnya, lalu membagikannya", 5],
            ["Mengusulkan cara kerja baru dalam rapat tim", 4],
            ["Mempertahankan cara kerja yang sudah terbukti karena perubahan bisa mengganggu ritme tim", 3],
            ["Mencari pekerjaan tambahan di luar kantor", 1],
            ["Menunggu atasan meminta perbaikan", 2],
          ],
          "Profesional tidak berhenti pada cukup baik. Perbaikan yang sudah diuji lebih mudah diterima tim.",
          ["Apakah cukup baik sudah yang terbaik?", "Usulan dengan bukti hasil bernilai paling tinggi."]
        ),
      ],
      check: [
        tkp(
          "Anda sakit pada hari tenggat sebuah laporan yang hampir selesai. Anda …",
          [
            ["Memberi tahu atasan dan menyerahkan bagian yang sudah selesai beserta catatan sisanya", 5],
            ["Memberi tahu atasan dan meminta perpanjangan waktu sampai saya cukup sehat untuk bekerja", 4],
            ["Memaksakan diri ke kantor untuk menyelesaikannya karena laporan itu tanggung jawab saya", 3],
            ["Mengirim laporan apa adanya tanpa penjelasan", 2],
            ["Tidak memberi kabar dan menyelesaikannya setelah sembuh", 1],
          ],
          "Tanggung jawab tetap dijaga lewat komunikasi dan serah terima yang jelas, tanpa memaksakan diri."
        ),
        tkp(
          "Rekan Anda meminta Anda mengisi daftar hadirnya karena ia akan datang terlambat. Anda …",
          [
            ["Menolak dan menyarankannya memberi tahu atasan tentang keterlambatannya", 5],
            ["Menolak dengan sopan", 4],
            ["Pura-pura lupa", 2],
            ["Mengisinya sekali ini saja", 1],
            ["Menyarankannya meminta tolong rekan lain yang datang lebih pagi daripada saya", 3],
          ],
          "Mengisi daftar hadir orang lain adalah ketidakjujuran. Respons terbaik menolak sambil memberi jalan yang benar."
        ),
        tkp(
          "Anda mendapat penilaian kinerja yang lebih rendah dari yang Anda harapkan. Anda …",
          [
            ["Meminta penjelasan atasan dan menyusun rencana perbaikan", 5],
            ["Menerimanya dan bekerja lebih keras agar penilaian tahun depan lebih baik", 4],
            ["Menerimanya tanpa bertanya", 3],
            ["Membandingkannya dengan nilai rekan-rekan", 2],
            ["Mengurangi semangat kerja karena merasa usaha saya selama ini tidak dihargai", 1],
          ],
          "Umpan balik dipakai untuk berkembang. Rencana perbaikan yang jelas bernilai tertinggi."
        ),
        tkp(
          "Saudara Anda melamar pekerjaan di instansi Anda, dan Anda menjadi salah satu penilai seleksi. Anda …",
          [
            ["Menyampaikan hubungan keluarga itu kepada panitia dan mundur dari penilaian pelamar itu", 5],
            ["Menilainya seobjektif mungkin seperti pelamar lain tanpa perlu memberi tahu panitia seleksi", 2],
            ["Menyampaikan hubungan itu kepada panitia", 4],
            ["Memberinya nilai sedikit lebih rendah agar tidak dituduh berpihak", 3],
            ["Memberinya bocoran soal wawancara", 1],
          ],
          "Konflik kepentingan dihindari dengan terbuka dan menyerahkan penilaian kepada orang lain."
        ),
        tkp(
          "Anda ditugaskan menangani pekerjaan yang membosankan dan berulang setiap hari. Anda …",
          [
            ["Mengerjakannya dengan teliti sambil mencari cara mengotomatiskannya", 5],
            ["Menyelesaikannya dengan cermat setiap hari", 4],
            ["Mengerjakannya sambil mendengarkan musik agar tidak bosan dan tetap bersemangat", 3],
            ["Mengerjakannya cepat-cepat tanpa memeriksa ulang", 2],
            ["Meminta dipindahkan ke pekerjaan lain yang lebih menantang dan sesuai kemampuan saya", 1],
          ],
          "Setiap tugas dikerjakan dengan mutu, dan pekerjaan yang berulang menjadi peluang perbaikan."
        ),
        tkp(
          "Seorang pejabat dari instansi lain meminta Anda memberikan salinan dokumen internal yang belum boleh dipublikasikan. Anda …",
          [
            ["Menolak dengan santun dan menyarankannya mengajukan permintaan resmi", 5],
            ["Tidak memberikannya", 4],
            ["Meminta izin atasan lebih dulu", 3],
            ["Memberikan ringkasan isinya secara lisan saja karena ia juga pejabat pemerintah", 2],
            ["Memberikannya karena ia pejabat", 1],
          ],
          "Kerahasiaan dokumen dijaga, dan permintaan dialihkan ke jalur resmi."
        ),
        tkp(
          "Anda dipromosikan menjadi kepala seksi, membawahi rekan-rekan yang dulu setingkat dengan Anda. Anda …",
          [
            ["Berbicara dengan setiap anggota, lalu menyepakati cara kerja tim bersama", 5],
            ["Membagi tugas dengan jelas sejak hari pertama agar semua tahu posisi masing-masing", 4],
            ["Tetap bersikap seperti rekan biasa", 3],
            ["Menjaga jarak dengan rekan-rekan lama agar tetap dihormati sebagai atasan", 2],
            ["Memberi tugas ringan kepada rekan-rekan dekat", 1],
          ],
          "Kepemimpinan profesional dibangun lewat komunikasi dan aturan main yang disepakati bersama, tanpa pilih kasih."
        ),
        tkp(
          "Anggaran kegiatan Anda tersisa di akhir tahun. Seorang rekan menyarankan menghabiskannya untuk perjalanan yang tidak perlu. Anda …",
          [
            ["Menolak, mencatat sisa anggaran itu dalam laporan, dan mengusulkan pemanfaatannya sesuai aturan atau dikembalikan", 5],
            ["Menolak dan mengembalikan sisa anggaran", 4],
            ["Bertanya kepada atasan apakah perjalanan itu boleh", 3],
            ["Mengikuti saran itu sebagian", 2],
            ["Setuju karena anggaran yang tidak terserap dianggap kinerja buruk", 1],
          ],
          "Anggaran dipakai untuk kebutuhan yang sah. Menghabiskannya tanpa keperluan adalah pemborosan uang negara."
        ),
        tkp(
          "Anda tidak setuju dengan keputusan atasan tentang cara melaksanakan sebuah program. Anda …",
          [
            ["Menyampaikan pendapat dan datanya secara santun, lalu menjalankan keputusan akhir sungguh-sungguh", 5],
            ["Melaksanakan keputusan itu sambil menyampaikan pendapat saya", 4],
            ["Melaksanakan keputusan itu tanpa berkomentar karena keputusan atasan tidak perlu dipersoalkan lagi", 3],
            ["Melaksanakannya setengah hati", 2],
            ["Menjalankan cara saya sendiri", 1],
          ],
          "Profesional menyampaikan perbedaan lewat jalur yang tepat, lalu tetap menjalankan keputusan bersama."
        ),
        tkp(
          "Seorang rekan menawarkan jasa joki untuk mengerjakan tugas pelatihan wajib Anda. Anda …",
          [
            ["Menolak dan mengerjakan tugas pelatihan itu sendiri", 5],
            ["Menolak karena khawatir ketahuan", 3],
            ["Menolak dan meminta waktu tambahan kepada penyelenggara", 4],
            ["Menerima tawaran itu karena pelatihannya tidak penting", 1],
            ["Meminta rekan itu mengerjakan sebagian saja", 2],
          ],
          "Integritas berlaku juga dalam pengembangan diri. Mengerjakan sendiri bernilai tertinggi; menolak karena takut ketahuan menunjukkan alasan yang keliru."
        ),
        tkp(
          "Atasan memuji hasil kerja tim di depan pimpinan, tetapi hanya menyebut nama Anda. Anda …",
          [
            ["Berterima kasih dan menyebutkan bahwa hasil itu kerja seluruh tim", 5],
            ["Berterima kasih, lalu menyampaikan pujian itu kepada tim setelah rapat", 4],
            ["Berterima kasih saja", 3],
            ["Diam saja", 2],
            ["Menerima pujian itu sebagai hasil kerja saya sendiri karena saya yang memimpin tim", 1],
          ],
          "Kejujuran dan penghargaan pada kerja tim adalah bagian dari profesionalisme."
        ),
        tkp(
          "Anda diminta menghadiri rapat penting pada hari yang sama dengan acara keluarga yang sudah lama direncanakan. Anda …",
          [
            ["Menimbang kepentingannya, lalu berkoordinasi agar rapat terwakili dan saya tetap mendapat hasilnya", 5],
            ["Menghadiri rapat dan menunda acara keluarga", 4],
            ["Meminta rekan mewakili tanpa memberi bekal informasi", 2],
            ["Menghadiri acara keluarga dan meminta notulen rapat karena acara itu sudah direncanakan jauh-jauh hari", 3],
            ["Tidak hadir di rapat tanpa memberi kabar", 1],
          ],
          "Profesional mengatur kepentingan dengan komunikasi, dan memastikan tanggung jawabnya tetap terpenuhi."
        ),
        tkp(
          "Anda melihat rekan kerja memakai mobil dinas untuk keperluan pribadi di akhir pekan. Anda …",
          [
            ["Mengingatkannya secara pribadi, dan melapor bila ia terus melakukannya", 5],
            ["Menegurnya empat mata tentang aturan mobil dinas", 4],
            ["Melaporkannya kepada atasan agar pemakaian mobil dinas diawasi lebih ketat", 3],
            ["Membiarkannya karena banyak yang melakukannya dan mobil itu toh sedang tidak dipakai", 2],
            ["Ikut menumpang mobil itu", 1],
          ],
          "Fasilitas negara hanya untuk kedinasan. Teguran pribadi lalu laporan bila berulang adalah urutan yang tepat."
        ),
        tkp(
          "Sebuah tugas baru mengharuskan Anda menguasai peraturan yang belum pernah Anda pelajari, dalam waktu satu minggu. Anda …",
          [
            ["Menyusun jadwal belajar, membaca peraturannya langsung, dan berdiskusi dengan yang menguasainya", 5],
            ["Membaca ringkasan peraturan itu", 4],
            ["Meminta rekan yang menguasainya mengerjakan bagian yang sulit agar hasil pekerjaannya tidak keliru", 3],
            ["Meminta tenggat diperpanjang", 2],
            ["Menolak tugas itu karena belum menguasai peraturannya", 1],
          ],
          "Kesiapan belajar cepat dan terencana adalah ciri ASN profesional."
        ),
        tkp(
          "Menjelang pemilu, grup percakapan kantor ramai dengan unggahan dukungan untuk calon tertentu. Anda …",
          [
            ["Mengingatkan di grup tentang kewajiban netralitas ASN", 5],
            ["Tidak ikut menanggapi unggahan itu", 3],
            ["Mengingatkan rekan yang mengunggah secara pribadi agar tidak membuat malu di grup", 4],
            ["Membagikan unggahan calon pilihan saya agar isi grup seimbang", 1],
            ["Keluar dari grup itu", 2],
          ],
          "Netralitas ASN dijaga bersama. Mengingatkan secara terbuka dan santun mencegah pelanggaran meluas."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "12.2 Anti-Radikalisme",
      blocks: radikal,
      warmup: [
        tkp(
          "Seorang teman lama mengajak Anda bergabung dengan kelompok yang ingin mengganti Pancasila dengan ideologi lain. Anda …",
          [
            ["Menolak dengan tegas, mengajaknya berdiskusi tentang Pancasila, dan melapor bila kelompok itu merekrut", 5],
            ["Menolak dengan tegas dan menjelaskan alasan saya", 4],
            ["Menolak dan tidak lagi berhubungan dengannya", 3],
            ["Menghadiri pertemuannya sekali untuk mengetahui isinya sebelum memutuskan sikap saya terhadap kelompok itu", 2],
            ["Bergabung karena ia teman lama", 1],
          ],
          "Ajakan mengganti dasar negara ditolak tegas. Merangkul teman lewat dialog dan melapor bila ada perekrutan bernilai tertinggi.",
          ["Apa yang terjadi pada teman Anda jika ia dijauhi?", "Respons terbaik menolak, merangkul, dan melapor bila perlu."]
        ),
        tkp(
          "Anda melihat poster di lingkungan Anda yang mengajak membenci pemeluk agama lain. Anda …",
          [
            ["Melaporkannya kepada pengurus lingkungan dan aparat agar ditertibkan", 5],
            ["Memberi tahu ketua RT tentang poster itu", 4],
            ["Mencopotnya sendiri tanpa melapor agar warga lain tidak sempat membacanya", 3],
            ["Membiarkannya karena bukan urusan saya", 2],
            ["Memotretnya dan menyebarkannya di media sosial dengan komentar marah agar orang tahu", 1],
          ],
          "Ajakan kebencian dilaporkan ke pihak berwenang agar ditangani sampai ke sumbernya. Menyebarkannya, walaupun untuk mengecam, ikut memperluas jangkauannya.",
          ["Apakah respons itu menghentikan penyebarnya?", "Mengecam di media sosial tetap ikut menyebarkan isi poster."]
        ),
        tkp(
          "Seorang rekan kerja mengkritik keras kebijakan pemerintah dalam rapat internal, dengan data dan usulan perbaikan. Anda …",
          [
            ["Menanggapi kritiknya berdasarkan data dan ikut membahas usulannya", 5],
            ["Mendengarkan kritiknya dengan terbuka", 4],
            ["Menyarankannya menyampaikan kritik itu secara tertulis", 3],
            ["Menegurnya karena ASN tidak boleh mengkritik kebijakan pemerintah di forum mana pun", 2],
            ["Melaporkannya sebagai pegawai yang radikal", 1],
          ],
          "Kritik yang disampaikan lewat jalur yang sah bukan radikalisme. Menganggapnya radikal justru keliru.",
          ["Apakah kritik sama dengan radikalisme?", "Kritik dengan data dan usulan adalah masukan."]
        ),
        tkp(
          "Anak tetangga Anda yang remaja mulai sering menonton video yang membenarkan kekerasan atas nama keyakinan. Anda …",
          [
            ["Membicarakannya baik-baik dengan orang tuanya dan mengajak remaja itu ke kegiatan positif", 5],
            ["Memberi tahu orang tuanya", 4],
            ["Menasihati remaja itu langsung", 3],
            ["Melarang anak saya bergaul dengannya agar tidak ikut terpengaruh tontonan yang berbahaya itu", 2],
            ["Membiarkannya karena itu urusan keluarganya dan saya tidak berhak ikut campur dalam pendidikan anak orang", 1],
          ],
          "Pencegahan paling efektif melibatkan keluarga dan lingkungan, serta memberi alternatif kegiatan yang positif.",
          ["Siapa yang paling dekat dengan remaja itu?", "Mengucilkan bisa membuatnya makin dekat dengan konten itu."]
        ),
        tkp(
          "Di sebuah forum daring, seseorang menyebarkan cara membuat bahan peledak dan mengajak menyerang tempat ibadah. Anda …",
          [
            ["Melaporkan unggahan itu ke platform dan ke kanal pengaduan resmi aparat, lalu menyimpan tautannya sebagai bukti", 5],
            ["Mengadukan unggahan itu lewat fitur laporan di forum", 4],
            ["Keluar dari forum itu", 3],
            ["Membalas unggahan itu dengan kecaman", 2],
            ["Mengabaikannya karena mungkin hanya gertakan", 1],
          ],
          "Ancaman kekerasan dilaporkan ke aparat yang berwenang lengkap dengan buktinya, bukan sekadar ditinggalkan.",
          ["Siapa yang berwenang menangani ancaman kekerasan?", "Bukti membantu aparat menindaklanjutinya."]
        ),
        tkp(
          "Dalam sebuah diskusi, seseorang berpendapat bahwa keberagaman membuat bangsa lemah, sehingga hanya satu kelompok yang layak memimpin. Anda …",
          [
            ["Menyampaikan dengan tenang bahwa setiap warga negara punya hak yang sama", 5],
            ["Menyatakan bahwa saya tidak sependapat dan meminta ia menjelaskan alasannya", 4],
            ["Mengalihkan topik diskusi", 3],
            ["Diam saja agar tidak berdebat", 2],
            ["Mengangguk agar diskusi tetap lancar", 1],
          ],
          "Pandangan yang menolak kesetaraan warga negara dijawab dengan argumen yang tenang berdasarkan nilai kebangsaan.",
          ["Nilai kebangsaan apa yang dipertanyakan?", "Menjawab dengan tenang dan berdasar lebih baik daripada diam."]
        ),
      ],
      check: [
        tkp(
          "Seorang pegawai baru di unit Anda menolak bekerja satu tim dengan rekan yang berbeda keyakinan. Anda …",
          [
            ["Mengajaknya bicara tentang nilai kebersamaan ASN, lalu tetap menugaskan tim sesuai kebutuhan", 5],
            ["Menjelaskan aturan bahwa pembagian tim tidak berdasarkan keyakinan dan memintanya untuk mematuhinya", 4],
            ["Melaporkannya kepada atasan", 3],
            ["Memindahkannya ke tim lain sesuai keinginannya agar suasana kerja di tim tetap tenang dan produktif", 2],
            ["Membiarkannya bekerja sendiri", 1],
          ],
          "Sikap intoleran di kantor diluruskan lewat dialog dan aturan, bukan dituruti."
        ),
        tkp(
          "Sebuah kelompok meminta izin memakai aula kantor untuk kajian yang ternyata menyebarkan ajaran anti-NKRI. Anda, sebagai pengelola aula, …",
          [
            ["Menolak permohonan itu dengan alasan yang jelas dan melaporkannya kepada pimpinan", 5],
            ["Tidak memberi izin pemakaian aula", 4],
            ["Meneruskan permohonan itu kepada atasan untuk diputuskan", 3],
            ["Mengizinkannya asal tidak mengganggu kegiatan kantor dan isi kajiannya diawasi petugas", 2],
            ["Mengizinkannya karena semua kelompok berhak memakai aula", 1],
          ],
          "Fasilitas negara tidak boleh dipakai untuk menyebarkan paham yang menentang NKRI."
        ),
        tkp(
          "Seorang mantan narapidana terorisme yang sudah mengikuti program deradikalisasi pindah ke lingkungan Anda. Sebagian warga ingin mengusirnya. Anda …",
          [
            ["Mengajak warga menerima dan mendampinginya, sambil berkoordinasi dengan aparat", 5],
            ["Menyapanya dan bersikap biasa kepadanya", 4],
            ["Tidak ikut campur karena urusan itu sebaiknya diselesaikan oleh pengurus lingkungan", 3],
            ["Mengawasinya diam-diam dan mencatat siapa saja yang ia temui setiap harinya di lingkungan", 2],
            ["Ikut mendukung pengusiran", 1],
          ],
          "Penerimaan masyarakat membantu mantan pelaku tidak kembali ke kelompok lamanya. Mengusirnya justru berisiko."
        ),
        tkp(
          "Anak Anda bercerita bahwa gurunya mengajarkan bahwa menyanyikan lagu kebangsaan itu terlarang. Anda …",
          [
            ["Memastikan ceritanya ke pihak sekolah, lalu melapor ke kepala sekolah atau dinas bila benar", 5],
            ["Menjelaskan kepada anak bahwa lagu kebangsaan adalah wujud cinta tanah air dan tetap boleh dinyanyikan", 4],
            ["Mendatangi guru itu dan memarahinya", 2],
            ["Memindahkan anak ke sekolah lain", 3],
            ["Membiarkannya karena itu urusan sekolah", 1],
          ],
          "Respons terbaik memastikan kebenarannya dan menempuh jalur resmi agar ajaran itu dihentikan bagi semua murid."
        ),
        tkp(
          "Anda menemukan bahwa seorang rekan kerja aktif membagikan konten yang menyebut kelompok lain sesat dan mengajak memusuhinya di media sosialnya. Anda …",
          [
            ["Mengajaknya berbicara pribadi, mengingatkan kode etik ASN, dan melapor bila ia tidak berhenti", 5],
            ["Melaporkannya kepada atasan", 4],
            ["Menegurnya lewat komentar di unggahannya agar para pengikutnya juga tahu bahwa isi unggahan itu keliru", 3],
            ["Berhenti mengikuti akunnya", 2],
            ["Membiarkannya karena itu akun pribadinya dan setiap orang bebas menyampaikan pendapatnya di sana", 1],
          ],
          "ASN terikat kode etik, juga di media sosial. Dialog lebih dulu, lalu laporan bila tidak berubah."
        ),
        tkp(
          "Di grup warga, beredar ajakan membubarkan paksa ibadah sebuah kelompok yang dianggap sesat. Anda …",
          [
            ["Mengingatkan di grup bahwa tindakan main hakim sendiri melanggar hukum dan menyarankan keberatan disampaikan kepada pihak berwenang", 5],
            ["Melaporkan ajakan itu kepada aparat setempat", 4],
            ["Tidak ikut dalam pembubaran itu", 3],
            ["Keluar dari grup warga", 2],
            ["Ikut menyetujui ajakan itu", 1],
          ],
          "Keberatan disalurkan lewat jalur hukum. Mencegah warga main hakim sendiri secara langsung bernilai tertinggi."
        ),
        tkp(
          "Saat upacara hari kemerdekaan, Anda melihat beberapa rekan bercanda dan tidak menghormati jalannya upacara. Anda …",
          [
            ["Mengingatkan mereka dengan isyarat agar mengikuti upacara dengan khidmat", 5],
            ["Mengingatkan mereka setelah upacara selesai agar tidak mengganggu jalannya upacara", 4],
            ["Menjauh dari mereka agar tidak ikut terganggu", 3],
            ["Diam saja", 2],
            ["Ikut bercanda", 1],
          ],
          "Upacara adalah wujud penghormatan kepada negara. Mengingatkan saat itu juga dengan cara yang tidak mengganggu paling tepat."
        ),
        tkp(
          "Seorang kenalan meminta sumbangan untuk yayasan yang belakangan diketahui mendanai kelompok kekerasan. Anda …",
          [
            ["Tidak menyumbang dan melaporkan yayasan itu kepada pihak berwenang", 5],
            ["Tidak menyumbang dan memperingatkan teman-teman agar tidak menyumbang", 4],
            ["Menolak memberi sumbangan dengan halus", 3],
            ["Menyumbang sedikit agar tidak menyinggung kenalan itu dan hubungan kami tetap baik", 2],
            ["Menyumbang karena tujuannya terdengar mulia", 1],
          ],
          "Pendanaan kelompok kekerasan harus diputus. Melapor ke pihak berwenang mencegah orang lain tertipu."
        ),
        tkp(
          "Anda diminta menyusun kegiatan untuk memperkuat wawasan kebangsaan pegawai muda di kantor. Anda …",
          [
            ["Menyusun diskusi interaktif dan kunjungan ke komunitas yang beragam", 5],
            ["Mengundang narasumber ternama untuk ceramah wawasan kebangsaan di aula kantor", 4],
            ["Membagikan materi bacaan tentang Pancasila", 3],
            ["Mengulang kegiatan tahun lalu", 2],
            ["Menunda kegiatan karena dianggap tidak mendesak", 1],
          ],
          "Wawasan kebangsaan lebih tertanam lewat pengalaman langsung dan dialog daripada ceramah satu arah."
        ),
        tkp(
          "Seorang warga datang ke kantor Anda dan menolak dilayani oleh petugas yang berbeda agama dengannya. Anda …",
          [
            ["Menjelaskan dengan sopan bahwa semua petugas melayani dengan aturan yang sama", 5],
            ["Melayaninya sendiri agar tidak terjadi keributan, lalu membicarakannya dengan atasan", 3],
            ["Menjelaskan aturan pelayanan kepadanya", 4],
            ["Memintanya datang lagi saat petugas lain bertugas agar ia bisa dilayani sesuai keinginannya", 2],
            ["Mengusirnya dari kantor", 1],
          ],
          "Pelayanan publik tidak membeda-bedakan petugas maupun warga. Respons terbaik meluruskan dengan sopan tanpa menuruti sikap intoleran."
        ),
        tkp(
          "Anda melihat rekan kerja Anda sering menyendiri, berhenti bergaul, dan mulai menyebut negara sebagai musuh. Anda …",
          [
            ["Mendekatinya, mengajaknya bercerita, dan berkonsultasi dengan atasan bila ada tanda bahaya", 5],
            ["Mengajaknya ikut kegiatan bersama tim", 4],
            ["Memberi tahu atasan tentang perubahan sikapnya", 3],
            ["Menjaga jarak darinya", 2],
            ["Menyebarkan kabar tentang sikapnya kepada rekan-rekan agar semua orang di kantor bisa lebih waspada", 1],
          ],
          "Tanda awal keterpaparan ditangani dengan merangkul, dan melibatkan atasan bila ada tanda bahaya."
        ),
        tkp(
          "Sebuah akun mengunggah ajakan menolak hasil pemilu dengan kekerasan, dan teman Anda bertanya apakah ia boleh ikut. Anda …",
          [
            ["Menyarankannya tidak ikut, menjelaskan jalur hukum sengketa pemilu, dan melaporkan akun itu", 5],
            ["Menyarankannya tidak ikut dan menjelaskan risiko hukum yang bisa ia hadapi bila ia tetap datang ke sana", 4],
            ["Memintanya tidak usah datang", 3],
            ["Menyerahkan keputusan kepadanya", 2],
            ["Mendukungnya ikut asal tidak bertindak anarkis karena menyampaikan pendapat adalah hak setiap warga negara", 1],
          ],
          "Sengketa pemilu punya jalur hukum. Ajakan kekerasan ditolak dan dilaporkan."
        ),
        tkp(
          "Dalam acara keagamaan yang Anda hadiri, penceramah menyatakan bahwa pemeluk agama lain boleh dimusuhi. Anda …",
          [
            ["Menyampaikan keberatan kepada pengurus dan mengusulkan penceramah yang menyejukkan", 5],
            ["Berbicara dengan penceramah itu secara pribadi setelah acara dan menyampaikan keberatan saya", 4],
            ["Tidak lagi menghadiri ceramahnya", 3],
            ["Mendengarkan tanpa menanggapi", 2],
            ["Membagikan rekaman ceramahnya karena dianggap tegas", 1],
          ],
          "Ceramah yang mengajak permusuhan diluruskan lewat pengurusnya agar tidak terulang bagi jemaah lain."
        ),
        tkp(
          "Seorang mahasiswa magang di kantor Anda bertanya mengapa Indonesia tidak berdasarkan agama tertentu saja. Anda …",
          [
            ["Menjelaskan sejarah kesepakatan para pendiri bangsa tentang Pancasila", 5],
            ["Menjelaskan bahwa Pancasila menjadi dasar negara karena Indonesia beragam", 4],
            ["Menyarankannya membaca buku sejarah", 3],
            ["Menghindari pertanyaan itu karena sensitif dan bisa menimbulkan salah paham di kantor", 2],
            ["Memarahinya karena pertanyaannya", 1],
          ],
          "Pertanyaan kritis dijawab dengan penjelasan sejarah yang jelas, bukan dihindari atau dimarahi."
        ),
        tkp(
          "Anda menerima video yang tampak memperlihatkan aparat menyerang kelompok agama tertentu, dengan ajakan balas dendam. Sumbernya tidak jelas. Anda …",
          [
            ["Tidak menyebarkannya, memeriksa kebenarannya ke sumber resmi, dan melaporkan ajakan itu", 5],
            ["Tidak menyebarkannya dan menunggu klarifikasi resmi", 4],
            ["Menanyakan kebenarannya di grup teman sambil meminta mereka tidak menyebarkannya dulu sebelum semuanya jelas", 3],
            ["Meneruskannya ke grup keluarga agar waspada", 2],
            ["Meneruskannya dengan ajakan yang sama", 1],
          ],
          "Konten provokatif sering dipakai untuk memicu kekerasan. Periksa, jangan sebarkan, dan laporkan ajakannya."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 12 — Profesionalisme & Anti-Radikalisme",
      minutes: 15,
      maxAttempts: 2,
      questions: tag("TKP", [
        tkp(
          "Anda menyelesaikan tugas lebih lambat dari tenggat karena salah memperkirakan waktu. Anda …",
          [
            ["Memberi tahu atasan sebelum tenggat dan menyampaikan waktu selesai yang realistis", 5],
            ["Lembur agar terlambatnya tidak terlalu lama dan atasan tidak perlu tahu kendalanya sama sekali", 4],
            ["Menyerahkan tugas begitu selesai tanpa penjelasan karena hasilnya yang paling penting", 3],
            ["Menyerahkan tugas setengah jadi tepat waktu", 2],
            ["Menyalahkan banyaknya tugas lain", 1],
          ],
          "Profesional mengomunikasikan kendala lebih awal dan memberi kepastian baru."
        ),
        tkp(
          "Rekanan proyek mengundang Anda makan malam mewah setelah serah terima pekerjaan yang Anda periksa. Anda …",
          [
            ["Menolak dengan sopan karena masih terkait pekerjaan yang saya periksa", 5],
            ["Menolak dan menyarankan pertemuan diadakan di kantor saja bila ada yang perlu dibahas", 4],
            ["Hadir tetapi membayar makanan sendiri agar tidak dianggap menerima pemberian", 3],
            ["Hadir bersama rekan satu tim", 2],
            ["Hadir karena pekerjaannya sudah selesai", 1],
          ],
          "Jamuan dari pihak yang pekerjaannya Anda periksa termasuk gratifikasi dan menimbulkan konflik kepentingan."
        ),
        tkp(
          "Anda diminta menggantikan rekan yang cuti, dan menemukan banyak pekerjaannya yang tertunda. Anda …",
          [
            ["Mendata pekerjaan yang tertunda, menyelesaikan yang mendesak, dan melaporkan sisanya", 5],
            ["Menyelesaikan pekerjaan yang mendesak saja", 4],
            ["Mengerjakan tugas baru dan membiarkan yang tertunda sampai ia kembali karena ia lebih paham", 3],
            ["Melaporkan bahwa rekan itu lalai", 2],
            ["Menolak mengerjakan tunggakan karena bukan tanggung jawab saya", 1],
          ],
          "Tanggung jawab saat menggantikan tugas mencakup pekerjaan yang tertunda, dikelola dengan prioritas dan laporan yang jelas."
        ),
        tkp(
          "Seorang anggota keluarga calon kepala daerah meminta Anda membagikan data penerima bantuan di wilayah Anda. Anda …",
          [
            ["Menolak karena data itu rahasia, lalu melaporkan permintaan itu kepada atasan", 5],
            ["Tidak memberikan data itu", 4],
            ["Memintanya mengajukan permintaan secara tertulis kepada kantor agar prosesnya resmi", 3],
            ["Memberikan jumlah penerimanya saja", 2],
            ["Memberikan datanya karena ia keluarga calon pemimpin yang nantinya akan mengurus daerah ini", 1],
          ],
          "Data warga dijaga, dan ASN netral dalam kontestasi politik."
        ),
        tkp(
          "Setelah pelatihan, Anda mendapat sertifikat keahlian yang tidak dimiliki rekan-rekan. Anda …",
          [
            ["Menerapkan keahlian itu dalam pekerjaan dan menawarkan berbagi pengetahuannya kepada tim", 5],
            ["Menerapkan keahlian itu dalam pekerjaan saya", 4],
            ["Menyimpan sertifikat itu untuk syarat kenaikan pangkat", 3],
            ["Menunggu ditugaskan pekerjaan yang sesuai", 2],
            ["Meminta tunjangan tambahan sebelum memakai keahlian itu karena sertifikatnya saya biayai sendiri", 1],
          ],
          "Pengembangan diri bernilai saat dipakai untuk pekerjaan dan dibagikan kepada tim."
        ),
        tkp(
          "Anda menemukan ketidaksesuaian antara laporan keuangan kegiatan dan bukti pengeluarannya. Anda …",
          [
            ["Menelusuri sumber selisihnya dan melaporkannya kepada atasan", 5],
            ["Melaporkannya kepada atasan", 4],
            ["Menanyakannya kepada bendahara", 3],
            ["Menyesuaikan laporan dengan bukti tanpa melapor agar tidak menimbulkan kecurigaan", 2],
            ["Membiarkannya karena selisihnya kecil dan bisa saja hanya salah ketik", 1],
          ],
          "Akuntabilitas keuangan menuntut selisih ditelusuri dan dilaporkan, berapa pun jumlahnya."
        ),
        tkp(
          "Seorang rekan sering mengambil alih pekerjaan Anda lalu mengakuinya sebagai hasil kerjanya. Anda …",
          [
            ["Membicarakannya langsung dengannya dan menyepakati pembagian tugas yang tertulis", 5],
            ["Menegurnya empat mata tentang hal itu", 4],
            ["Melaporkannya kepada atasan", 3],
            ["Membiarkannya agar tidak terjadi konflik karena yang penting pekerjaan kantor selesai", 2],
            ["Membalas dengan tidak membantunya", 1],
          ],
          "Masalah kerja diselesaikan langsung dengan orangnya dan diperjelas dengan aturan main."
        ),
        tkp(
          "Atasan memberi Anda tugas yang menurut Anda bukan bagian uraian jabatan Anda, tetapi mendesak bagi kantor. Anda …",
          [
            ["Mengerjakannya dengan baik dan mengusulkan pembagian tugas yang lebih jelas", 5],
            ["Menyelesaikan tugas itu dengan sungguh-sungguh", 4],
            ["Mengerjakannya sambil menyampaikan kepada atasan bahwa itu bukan bagian tugas saya", 3],
            ["Mengerjakannya seadanya", 2],
            ["Menolak karena bukan uraian jabatan saya dan bisa mengganggu tugas pokok saya", 1],
          ],
          "Profesional mendahulukan kebutuhan organisasi yang mendesak dan memperbaiki pembagian tugas lewat jalur yang tepat."
        ),
        tkp(
          "Anda diajak ikut berswafoto dengan calon legislatif sambil berpose mendukung nomor urutnya saat kunjungan ke kantor. Anda …",
          [
            ["Menolak dengan sopan karena ASN tidak boleh menunjukkan dukungan politik", 5],
            ["Berfoto tanpa berpose apa pun", 3],
            ["Menghindar diam-diam dari kerumunan", 4],
            ["Berfoto dengan pose itu tetapi tidak mengunggahnya agar tidak tersebar luas", 2],
            ["Berfoto dengan pose itu dan mengunggahnya", 1],
          ],
          "Pose dukungan termasuk pelanggaran netralitas, diunggah atau tidak."
        ),
        tkp(
          "Rekan Anda memalsukan tanda tangan atasan pada surat izin karena atasan sedang sulit dihubungi. Anda …",
          [
            ["Mengingatkannya bahwa itu pemalsuan dan membantu menghubungi pejabat pengganti", 5],
            ["Menegurnya karena tanda tangan itu palsu", 4],
            ["Melaporkannya kepada atasan setelah atasan bisa dihubungi agar ditindak sesuai aturan", 3],
            ["Membiarkannya karena niatnya baik dan surat itu memang sangat dibutuhkan hari itu", 2],
            ["Ikut menandatangani sebagai saksi", 1],
          ],
          "Niat baik tidak membenarkan pemalsuan. Respons terbaik menghentikannya dan memberi jalan yang sah."
        ),
        tkp(
          "Anda punya ide perbaikan layanan, tetapi atasan belum sempat menanggapinya selama sebulan. Anda …",
          [
            ["Menyusun ide itu dalam usulan singkat berisi manfaat dan biayanya, lalu meminta waktu untuk memaparkannya", 5],
            ["Mengingatkan atasan tentang ide itu", 4],
            ["Menunggu sampai atasan menanggapinya", 3],
            ["Menjalankannya sendiri tanpa izin", 2],
            ["Melupakan ide itu", 1],
          ],
          "Inisiatif yang profesional disampaikan dengan usulan yang siap diputuskan."
        ),
        tkp(
          "Anda bertugas sebagai pemeriksa berkas, dan berkas tetangga Anda sendiri ternyata tidak memenuhi syarat. Anda …",
          [
            ["Memprosesnya sesuai aturan seperti berkas lain dan menjelaskan kekurangannya", 5],
            ["Meminta rekan lain memeriksa berkas itu", 4],
            ["Memberi tahu tetangga itu secara pribadi agar segera melengkapi sebelum berkasnya diperiksa", 3],
            ["Meloloskannya karena kekurangannya kecil", 1],
            ["Menunda pemeriksaannya", 2],
          ],
          "Aturan berlaku sama untuk semua. Kedekatan pribadi tidak mengubah keputusan."
        ),
        tkp(
          "Kantor Anda mengadakan survei kepuasan pegawai, dan Anda kurang puas dengan beberapa kebijakan. Anda …",
          [
            ["Mengisi survei dengan jujur disertai saran perbaikan yang konkret", 5],
            ["Mengisi survei apa adanya", 4],
            ["Mengisi survei dengan nilai baik agar aman dan tidak dianggap pegawai yang suka mengeluh", 2],
            ["Tidak mengisi survei", 3],
            ["Mengeluhkan kebijakan itu di media sosial agar pimpinan cepat mendengarnya", 1],
          ],
          "Masukan yang jujur dan konstruktif lewat saluran yang disediakan membantu organisasi membaik."
        ),
        tkp(
          "Seorang tokoh di media sosial mengajak masyarakat tidak mengakui pemerintahan yang sah dan membentuk aturan sendiri. Banyak kenalan Anda membagikannya. Anda …",
          [
            ["Tidak membagikannya, meluruskan kenalan yang membagikannya, dan melaporkan konten itu", 5],
            ["Tidak membagikannya dan melaporkan konten itu", 4],
            ["Tidak ikut menyebarkannya", 3],
            ["Membagikannya dengan keterangan bahwa saya tidak setuju agar orang lain tahu ajakan itu keliru", 2],
            ["Ikut membagikannya", 1],
          ],
          "Ajakan menolak pemerintahan yang sah tidak disebarkan. Meluruskan kenalan dan melapor bernilai tertinggi."
        ),
        tkp(
          "Seorang rekan mengusulkan agar kantor hanya menerima pegawai honorer dari satu agama tertentu. Anda …",
          [
            ["Menolak usulan itu karena bertentangan dengan kesetaraan dan aturan kepegawaian", 5],
            ["Menyatakan tidak setuju secara pribadi kepada rekan itu setelah rapat selesai nanti", 4],
            ["Menyerahkan keputusan kepada atasan karena urusan penerimaan pegawai adalah wewenangnya", 3],
            ["Diam saja", 2],
            ["Mendukung usulan itu", 1],
          ],
          "Rekrutmen yang diskriminatif bertentangan dengan Pancasila dan aturan kepegawaian."
        ),
        tkp(
          "Anda bertugas di daerah perbatasan, dan beberapa warga terpengaruh propaganda yang mengajak memisahkan diri dari NKRI. Anda …",
          [
            ["Mendekati warga lewat tokoh setempat, mendengarkan keluhan mereka, dan memastikan layanan pemerintah benar-benar sampai", 5],
            ["Mengadakan sosialisasi wawasan kebangsaan", 4],
            ["Melaporkan keadaan itu kepada atasan", 3],
            ["Menghindari warga yang terpengaruh", 2],
            ["Mengancam warga yang terpengaruh", 1],
          ],
          "Rasa memiliki terhadap NKRI dibangun dengan mendengarkan dan menghadirkan layanan negara, bukan dengan ancaman."
        ),
        tkp(
          "Seorang rekan menyebarkan teori bahwa bencana yang terjadi adalah hukuman karena daerah itu dihuni kelompok tertentu. Anda …",
          [
            ["Mengingatkannya bahwa pernyataan itu menyudutkan kelompok tertentu", 5],
            ["Menyatakan tidak setuju dengan pendapatnya", 4],
            ["Mengalihkan pembicaraan ke topik lain agar suasana kerja tetap tenang", 3],
            ["Diam saja", 2],
            ["Ikut menyebarkannya", 1],
          ],
          "Pernyataan yang menyudutkan kelompok tertentu memupuk kebencian dan perlu dihentikan."
        ),
        tkp(
          "Anda diundang ke diskusi kampus yang membahas sejarah gerakan separatis dari sudut pandang akademis. Anda …",
          [
            ["Hadir dan mengikuti diskusinya secara kritis", 5],
            ["Hadir untuk mendengarkan", 4],
            ["Membaca ringkasan diskusinya saja", 3],
            ["Tidak hadir karena khawatir dianggap mendukung separatisme", 2],
            ["Melaporkan penyelenggaranya sebagai kelompok separatis", 1],
          ],
          "Kajian akademis bukan radikalisme. Memahami sejarah secara kritis justru memperkuat wawasan kebangsaan."
        ),
        tkp(
          "Seorang remaja di lingkungan Anda dijauhi teman-temannya setelah ayahnya ditangkap karena kasus terorisme. Anda …",
          [
            ["Mengajaknya tetap ikut kegiatan lingkungan dan meminta warga tidak menghukumnya", 5],
            ["Menyapanya dengan ramah bila bertemu", 4],
            ["Tidak ikut menjauhinya", 3],
            ["Melarang anak saya bergaul dengannya agar keluarga kami tidak ikut dicurigai tetangga", 2],
            ["Ikut menjauhinya", 1],
          ],
          "Anak tidak menanggung kesalahan orang tuanya. Pengucilan justru membuka jalan baginya ke kelompok yang sama."
        ),
        tkp(
          "Seseorang menawarkan pekerjaan bergaji besar di luar negeri, tetapi mensyaratkan Anda ikut pelatihan tertutup yang tidak jelas penyelenggaranya. Anda …",
          [
            ["Menolak, memeriksa tawaran itu ke instansi resmi, dan melaporkannya", 5],
            ["Menolak tawaran itu", 4],
            ["Menanyakan detail pelatihannya lebih dulu sebelum memutuskan menerima atau menolak", 3],
            ["Mempertimbangkannya karena gajinya besar dan bisa membantu ekonomi keluarga", 2],
            ["Menerimanya", 1],
          ],
          "Perekrutan kelompok kekerasan sering dibungkus tawaran kerja. Periksa ke instansi resmi dan laporkan."
        ),
        tkp(
          "Di kantor Anda, ada usulan menghapus perayaan hari besar semua agama agar tidak ada yang tersinggung. Anda …",
          [
            ["Mengusulkan agar perayaan tetap diadakan bergantian dan terbuka bagi semua pegawai", 5],
            ["Menyatakan bahwa perayaan itu sebaiknya tetap ada", 4],
            ["Mengikuti keputusan mayoritas", 3],
            ["Mendukung penghapusan agar aman", 2],
            ["Mengusulkan hanya perayaan agama mayoritas yang dipertahankan karena pesertanya paling banyak", 1],
          ],
          "Keberagaman dirayakan bersama, bukan dihindari atau dipilih sebagian."
        ),
        tkp(
          "Saat bertugas, Anda melihat sekelompok orang mengibarkan bendera organisasi terlarang di tempat umum. Anda …",
          [
            ["Melaporkannya kepada aparat keamanan dengan lokasi dan waktu yang jelas", 5],
            ["Melaporkannya kepada atasan", 4],
            ["Memotretnya untuk dokumentasi dan mengunggahnya agar masyarakat sekitar waspada", 3],
            ["Meninggalkan tempat itu", 2],
            ["Merebut benderanya sendiri karena pengibaran bendera itu jelas melanggar hukum", 1],
          ],
          "Pelanggaran hukum dilaporkan kepada aparat yang berwenang lengkap dengan informasinya. Bertindak sendiri berisiko dan bukan kewenangan Anda."
        ),
        tkp(
          "Seorang pegawai muda bertanya kepada Anda apakah ASN boleh mengikuti kajian keagamaan. Anda …",
          [
            ["Menjelaskan bahwa boleh, selama isinya tidak anti-Pancasila dan tidak mengajarkan kebencian", 5],
            ["Mengatakan bahwa ASN boleh mengikutinya", 4],
            ["Menyarankannya bertanya kepada atasan", 3],
            ["Menyarankannya tidak ikut kajian apa pun agar aman dan tidak dicurigai sebagai pegawai yang radikal", 2],
            ["Melarangnya karena kajian keagamaan berbahaya", 1],
          ],
          "Beragama adalah hak. Yang ditolak adalah ajaran kebencian dan anti-Pancasila, bukan kegiatan keagamaannya."
        ),
        tkp(
          "Anda ditugaskan membuat konten media sosial kantor tentang Hari Kesaktian Pancasila. Anda …",
          [
            ["Membuat konten yang mengaitkan Pancasila dengan keseharian anak muda", 5],
            ["Membuat konten berisi sejarah singkat Hari Kesaktian Pancasila lengkap dengan foto", 4],
            ["Membuat poster berisi teks lima sila", 3],
            ["Mengunggah ulang konten instansi lain", 2],
            ["Menunda pembuatan konten sampai hari terakhir agar bisa mengikuti tren terbaru", 1],
          ],
          "Nilai kebangsaan lebih mudah diterima bila dekat dengan kehidupan sasarannya."
        ),
        tkp(
          "Seorang kenalan berkata bahwa kekerasan boleh dipakai bila tujuannya baik. Anda …",
          [
            ["Menjelaskan bahwa di negara hukum tujuan apa pun harus dicapai dengan cara yang sah", 5],
            ["Menyatakan tidak setuju", 4],
            ["Mengganti topik pembicaraan", 3],
            ["Diam saja", 2],
            ["Setuju selama tujuannya memang baik dan kekerasan itu adalah jalan terakhir yang bisa ditempuh", 1],
          ],
          "Kekerasan tidak dibenarkan oleh tujuan apa pun. Menjelaskan dan mengajak berdiskusi bernilai tertinggi."
        ),
      ]),
    },
    ...BAB12_PAKET,
  ],
};
