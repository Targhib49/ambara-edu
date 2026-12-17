/**
 * CPNS course, Bab 5 (TIU verbal I): extra Ujian Bab packages (Dec 2026).
 * Paket B is the level of the first Ujian Bab; Paket C uses rarer words,
 * tighter analogies, and multi-premise or contrapositive logic. Word meanings
 * follow KBBI; every question is our own.
 */
import { mc, tag, type CpnsTest } from "./cpns-types";

const NO = "Tidak dapat ditarik kesimpulan";

const paketB: CpnsTest = {
  title: "Ujian Bab 5 — Sinonim, Antonim, Analogi & Silogisme (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    mc("Sinonim kata FLUKTUASI adalah …", "naik turun", ["kenaikan tajam", "penurunan", "kestabilan", "perputaran"], "Fluktuasi berarti gejala turun naik, misalnya harga."),
    mc("Sinonim kata KREDIBEL adalah …", "dapat dipercaya", ["dapat dipinjam", "berpendidikan tinggi", "terkenal", "berpengalaman"], "Kredibel berarti dapat dipercaya."),
    mc("Sinonim kata SPORADIS adalah …", "kadang-kadang", ["terus-menerus", "serentak", "tersebar merata", "sangat cepat"], "Sporadis berarti tidak tentu, kadang-kadang ada, terjadi di sana-sini."),
    mc("Sinonim kata INTEGRAL adalah …", "menyeluruh", ["terpisah", "sebagian", "terhitung", "sederhana"], "Integral berarti meliputi seluruh bagian yang perlu untuk menjadikan lengkap; utuh."),
    mc("Antonim kata LABIL adalah …", "stabil", ["goyah", "lemah", "mudah berubah", "rapuh"], "Labil berarti goyah atau mudah berubah; lawannya stabil."),
    mc("Antonim kata AMATIR adalah …", "profesional", ["pemula", "penggemar", "sukarelawan", "awam"], "Amatir dilakukan atas dasar kesenangan, bukan sebagai mata pencaharian; lawannya profesional."),
    mc("Antonim kata ANTIPATI adalah …", "simpati", ["empati", "apati", "benci", "curiga"], "Antipati berarti rasa tidak suka; lawannya simpati. Apati berarti acuh tak acuh."),
    mc("Antonim kata PERMANEN adalah …", "sementara", ["tetap", "abadi", "lama", "kokoh"], "Permanen berarti tetap atau tidak untuk sementara."),
    mc("MOBIL : BENSIN = MANUSIA : …", "MAKANAN", ["KAKI", "RUMAH", "PAKAIAN", "TENAGA"], "Bensin adalah sumber energi mobil; makanan adalah sumber energi manusia."),
    mc("KOKI : DAPUR = PETANI : …", "SAWAH", ["CANGKUL", "PADI", "PANEN", "PUPUK"], "Dapur adalah tempat kerja koki; sawah adalah tempat kerja petani."),
    mc("GULA : MANIS = GARAM : …", "ASIN", ["LAUT", "PUTIH", "DAPUR", "KRISTAL"], "Manis adalah rasa gula; asin adalah rasa garam."),
    mc("ULAT : KUPU-KUPU = BERUDU : …", "KATAK", ["IKAN", "KOLAM", "TELUR", "CAPUNG"], "Ulat berkembang menjadi kupu-kupu; berudu berkembang menjadi katak."),
    mc(
      "Pasangan kata yang hubungannya sama dengan IKAN : INSANG adalah …",
      "MANUSIA : PARU-PARU",
      ["BURUNG : SAYAP", "KUCING : KUMIS", "POHON : AKAR", "ULAR : SISIK"],
      "Insang adalah alat pernapasan ikan; paru-paru adalah alat pernapasan manusia."
    ),
    mc(
      "Pasangan kata yang hubungannya sama dengan PENGECUT : PEMBERANI adalah …",
      "HEMAT : BOROS",
      ["RAJIN : TEKUN", "CEPAT : KILAT", "PANDAI : CERDAS", "TINGGI : MENJULANG"],
      "Pengecut dan pemberani berlawanan makna, seperti hemat dan boros. Pasangan lain bersinonim atau bertingkat."
    ),
    mc(
      "Semua pegawai bagian layanan mengenakan batik setiap hari Kamis. Hari ini Kamis, dan Sinta tidak mengenakan batik. Kesimpulannya …",
      "Sinta bukan pegawai bagian layanan",
      ["Sinta pegawai bagian layanan", "Sinta lupa mengenakan batik", "Semua yang tidak berbatik bukan pegawai", NO],
      "Semua A adalah B; Sinta bukan B; maka Sinta bukan A."
    ),
    mc(
      "Jika target tercapai, tim mendapat bonus. Tim tidak mendapat bonus. Kesimpulannya …",
      "Target tidak tercapai",
      ["Target tercapai", "Bonus ditunda", "Tim tidak bekerja keras", NO],
      "Modus tollens: jika p maka q; bukan q; maka bukan p."
    ),
    mc(
      "Jika server diperbarui, aplikasi berhenti sementara. Server sedang diperbarui. Kesimpulannya …",
      "Aplikasi berhenti sementara",
      ["Aplikasi tetap berjalan", "Server rusak", "Aplikasi berhenti selamanya", NO],
      "Modus ponens: jika p maka q; p; maka q."
    ),
    mc(
      "Semua peserta diklat menginap di asrama. Sebagian peserta diklat berasal dari Papua. Kesimpulannya …",
      "Sebagian peserta yang berasal dari Papua menginap di asrama",
      ["Semua yang menginap di asrama berasal dari Papua", "Semua peserta berasal dari Papua", "Peserta dari Papua tidak menginap di asrama", NO],
      "Peserta dari Papua termasuk peserta diklat, dan semua peserta diklat menginap di asrama."
    ),
    mc(
      "Tidak ada pegawai honorer yang mendapat tunjangan kinerja. Sebagian staf perpustakaan adalah pegawai honorer. Kesimpulannya …",
      "Sebagian staf perpustakaan tidak mendapat tunjangan kinerja",
      ["Semua staf perpustakaan tidak mendapat tunjangan kinerja", "Semua staf perpustakaan adalah pegawai honorer", "Sebagian pegawai honorer mendapat tunjangan kinerja", NO],
      "Staf perpustakaan yang honorer tidak mendapat tunjangan kinerja; tentang staf yang lain tidak ada keterangan."
    ),
    mc(
      "Dokumen dikirim melalui pos atau surel. Jika dikirim melalui surel, dokumen tiba hari ini. Dokumen tidak tiba hari ini. Kesimpulannya …",
      "Dokumen dikirim melalui pos",
      ["Dokumen dikirim melalui surel", "Dokumen hilang", "Dokumen dikirim melalui pos dan surel", NO],
      "Tidak tiba hari ini → bukan surel (modus tollens). Karena pos atau surel, maka pos."
    ),
    mc(
      "Ingkaran dari \"Tidak ada pegawai yang terlambat\" adalah …",
      "Ada pegawai yang terlambat",
      ["Semua pegawai terlambat", "Semua pegawai tidak terlambat", "Ada pegawai yang tidak terlambat", "Sebagian besar pegawai tepat waktu"],
      "Ingkaran 'tidak ada A yang B' adalah 'ada A yang B'."
    ),
    mc(
      "Ingkaran dari \"Jika listrik padam, genset menyala\" adalah …",
      "Listrik padam dan genset tidak menyala",
      ["Jika listrik tidak padam, genset tidak menyala", "Listrik tidak padam dan genset menyala", "Jika genset menyala, listrik padam", "Listrik padam atau genset menyala"],
      "Ingkaran 'jika p maka q' adalah 'p dan bukan q'."
    ),
    mc(
      "Jika pegawai lembur, ia pulang malam. Rina pulang malam. Kesimpulannya …",
      NO,
      ["Rina lembur", "Rina tidak lembur", "Semua yang pulang malam lembur", "Rina tidak pulang malam"],
      "Membenarkan akibat tidak sah: Rina bisa pulang malam karena alasan lain."
    ),
    mc(
      "Jika tarif listrik naik, biaya produksi naik. Jika biaya produksi naik, harga barang naik. Kesimpulannya …",
      "Jika tarif listrik naik, harga barang naik",
      ["Jika harga barang naik, tarif listrik naik", "Jika tarif listrik tidak naik, harga barang tidak naik", "Harga barang pasti naik", NO],
      "Silogisme hipotetis: p → q dan q → r, maka p → r."
    ),
    mc(
      "Semua pegawai berprestasi dikirim ke pelatihan. Semua yang dikirim ke pelatihan mendapat sertifikat. Dewi pegawai berprestasi. Kesimpulannya …",
      "Dewi mendapat sertifikat",
      ["Dewi tidak mendapat sertifikat", "Semua yang bersertifikat berprestasi", "Dewi belum tentu ikut pelatihan", NO],
      "Dewi berprestasi → dikirim ke pelatihan → mendapat sertifikat."
    ),
  ]),
};

const paketC: CpnsTest = {
  title: "Ujian Bab 5 — Sinonim, Antonim, Analogi & Silogisme (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    mc("Sinonim kata DIKOTOMI adalah …", "pembagian atas dua kelompok yang bertentangan", ["penyatuan dua pendapat", "perdebatan panjang", "keraguan dalam memilih salah satu dari dua pilihan yang sama baiknya", "pertentangan antarnegara"], "Dikotomi berarti pembagian atas dua kelompok yang saling bertentangan."),
    mc("Sinonim kata EKSODUS adalah …", "perpindahan besar-besaran", ["kedatangan wisatawan", "pengusiran", "perjalanan dinas", "pengungsian sementara karena banjir"], "Eksodus berarti kepergian atau perpindahan penduduk secara besar-besaran."),
    mc("Sinonim kata KOHESI adalah …", "keterpaduan", ["kerja sama", "kesimpulan", "keterbukaan", "kesesuaian makna"], "Kohesi berarti hubungan yang erat; perpaduan yang kokoh."),
    mc("Sinonim kata NIRLABA adalah …", "tidak mencari keuntungan", ["tidak memiliki modal", "merugi", "tidak membayar pajak", "milik pemerintah"], "Nir- berarti tidak atau tanpa; nirlaba berarti tidak bertujuan mencari laba."),
    mc("Antonim kata ARTIFISIAL adalah …", "alami", ["buatan", "palsu", "tiruan", "modern"], "Artifisial berarti buatan atau tidak alami."),
    mc("Antonim kata EKSPLISIT adalah …", "implisit", ["jelas", "tegas", "terbuka", "terperinci"], "Eksplisit berarti gamblang atau tersurat; implisit berarti tersirat."),
    mc("Antonim kata APATIS adalah …", "peduli", ["acuh", "malas", "pasif", "lesu"], "Apatis berarti acuh tak acuh atau tidak peduli."),
    mc("Antonim kata EFEMERAL adalah …", "abadi", ["sementara", "singkat", "fana", "sesaat"], "Efemeral berarti hanya berlangsung sebentar."),
    mc("GELAS : PECAH = KERTAS : …", "SOBEK", ["BASAH", "TULISAN", "PUTIH", "LIPAT"], "Pecah adalah kerusakan khas gelas; sobek adalah kerusakan khas kertas."),
    mc("KOMPAS : ARAH = JAM : …", "WAKTU", ["DINDING", "JARUM", "TANGAN", "DETIK"], "Kompas adalah alat untuk menunjukkan arah; jam untuk menunjukkan waktu."),
    mc("MALAS : BODOH = RAJIN : …", "PANDAI", ["GIAT", "MALAS", "LELAH", "TEKUN"], "Hubungan sebab dan akibat: malas menyebabkan bodoh, rajin menyebabkan pandai. Giat dan tekun adalah sinonim rajin."),
    mc("JARING : NELAYAN = SENAPAN : …", "PEMBURU", ["TENTARA", "PELURU", "HUTAN", "RUSA"], "Jaring adalah alat menangkap buruan bagi nelayan; senapan alat menangkap buruan bagi pemburu."),
    mc(
      "Pasangan kata yang hubungannya sama dengan WALI KOTA : KOTA adalah …",
      "NAKHODA : KAPAL",
      ["PILOT : BANDARA", "GURU : MURID", "MENTERI : PRESIDEN", "PETANI : SAWAH"],
      "Wali kota memimpin kota; nakhoda memimpin kapal."
    ),
    mc(
      "Pasangan kata yang hubungannya sama dengan MENCURI : PENJARA adalah …",
      "MELANGGAR LALU LINTAS : TILANG",
      ["HAKIM : PENGADILAN", "POLISI : PENJAHAT", "MENDERITA SAKIT : RUMAH SAKIT UMUM", "LAPAR : NASI"],
      "Hubungan pelanggaran dan hukumannya."
    ),
    mc(
      "Semua pegawai yang terlambat lebih dari tiga kali tidak mendapat tunjangan penuh. Semua pegawai bagian umum mendapat tunjangan penuh. Kesimpulannya …",
      "Tidak ada pegawai bagian umum yang terlambat lebih dari tiga kali",
      ["Semua pegawai bagian umum selalu tepat waktu", "Sebagian pegawai bagian umum terlambat lebih dari tiga kali", "Semua pegawai yang mendapat tunjangan penuh adalah pegawai bagian umum", NO],
      "Kontraposisi premis pertama: yang mendapat tunjangan penuh tidak terlambat lebih dari tiga kali. Pegawai bagian umum mendapat tunjangan penuh. Terlambat satu sampai tiga kali masih mungkin, jadi 'selalu tepat waktu' tidak pasti."
    ),
    mc(
      "Sebagian peserta lulus tes tulis. Semua yang lulus tes tulis mengikuti wawancara. Tidak ada peserta wawancara yang berusia di atas 35 tahun. Kesimpulannya …",
      "Sebagian peserta berusia tidak lebih dari 35 tahun",
      ["Semua peserta berusia tidak lebih dari 35 tahun", "Tidak ada peserta yang berusia di atas 35 tahun", "Semua peserta wawancara lulus tes tulis", NO],
      "Peserta yang lulus tes tulis ikut wawancara, dan peserta wawancara tidak ada yang di atas 35 tahun. Tentang peserta lain tidak ada keterangan."
    ),
    mc(
      "Jika tidak hujan, panen berhasil. Jika panen berhasil, harga beras turun. Harga beras tidak turun. Kesimpulannya …",
      "Hujan turun",
      ["Panen berhasil", "Tidak hujan", "Harga beras naik", NO],
      "Harga tidak turun → panen tidak berhasil → bukan 'tidak hujan', jadi hujan turun."
    ),
    mc(
      "Hanya pegawai yang lulus uji kompetensi yang boleh menjadi pejabat fungsional ahli. Tono tidak lulus uji kompetensi. Kesimpulannya …",
      "Tono tidak boleh menjadi pejabat fungsional ahli",
      ["Tono boleh menjadi pejabat fungsional ahli", "Tono akan mengulang uji kompetensi", "Semua yang lulus uji kompetensi menjadi pejabat fungsional ahli", NO],
      "'Hanya yang lulus boleh menjadi pejabat' berarti 'jika menjadi pejabat, ia lulus'. Tidak lulus → tidak boleh."
    ),
    mc(
      "Ingkaran dari \"Semua pegawai hadir dan tidak ada yang terlambat\" adalah …",
      "Ada pegawai yang tidak hadir atau ada pegawai yang terlambat",
      ["Semua pegawai tidak hadir dan semua terlambat", "Ada pegawai yang tidak hadir dan ada yang terlambat", "Tidak ada pegawai yang hadir atau semua terlambat", "Semua pegawai hadir tetapi ada yang terlambat"],
      "Ingkaran 'p dan q' adalah 'bukan p atau bukan q'. Bukan 'semua hadir' = ada yang tidak hadir; bukan 'tidak ada yang terlambat' = ada yang terlambat."
    ),
    mc(
      "Pernyataan yang setara dengan \"Jika ia tidak lulus, ia mengulang ujian\" adalah …",
      "Jika ia tidak mengulang ujian, ia lulus",
      ["Jika ia lulus, ia tidak mengulang ujian", "Jika ia mengulang ujian, ia tidak lulus", "Ia tidak lulus dan tidak mengulang ujian", "Ia tidak lulus atau ia mengulang ujian"],
      "Kontraposisi 'jika bukan p maka q' adalah 'jika bukan q maka p'. Pernyataan ini juga setara dengan 'ia lulus atau mengulang ujian'."
    ),
    mc(
      "Tidak ada aplikasi yang belum diuji boleh dirilis. Sebagian aplikasi baru belum diuji. Kesimpulannya …",
      "Sebagian aplikasi baru tidak boleh dirilis",
      ["Semua aplikasi baru tidak boleh dirilis", "Sebagian aplikasi baru sudah dirilis", "Semua aplikasi yang diuji boleh dirilis", NO],
      "Aplikasi baru yang belum diuji termasuk yang tidak boleh dirilis."
    ),
    mc(
      "Rapat ditunda jika dan hanya jika kepala dinas berhalangan. Rapat tidak ditunda. Kesimpulannya …",
      "Kepala dinas tidak berhalangan",
      ["Kepala dinas berhalangan", "Rapat dipimpin wakil kepala dinas", "Rapat dibatalkan", NO],
      "Pada biimplikasi, kedua pernyataan selalu sama nilainya: rapat tidak ditunda berarti kepala dinas tidak berhalangan."
    ),
    mc(
      "Jika anggaran terlambat, kegiatan diundur. Jika narasumber berhalangan, kegiatan diundur. Kegiatan tidak diundur. Kesimpulannya …",
      "Anggaran tidak terlambat dan narasumber tidak berhalangan",
      ["Anggaran terlambat atau narasumber berhalangan", "Anggaran tidak terlambat, tetapi narasumber berhalangan", "Kegiatan dibatalkan", NO],
      "Modus tollens pada kedua premis: tidak diundur → tidak terlambat, dan tidak diundur → tidak berhalangan."
    ),
    mc(
      "Semua pegawai yang mendaftar diklat adalah pegawai muda. Sebagian pegawai muda menyukai olahraga. Kesimpulannya …",
      NO,
      ["Sebagian pendaftar diklat menyukai olahraga", "Semua pendaftar diklat menyukai olahraga", "Semua pegawai muda mendaftar diklat", "Tidak ada pendaftar diklat yang menyukai olahraga"],
      "Pegawai muda yang menyukai olahraga belum tentu termasuk yang mendaftar diklat."
    ),
    mc(
      "Sebagian pegawai tidak memiliki NPWP. Semua penerima insentif memiliki NPWP. Kesimpulannya …",
      "Sebagian pegawai bukan penerima insentif",
      ["Semua pegawai bukan penerima insentif", "Sebagian penerima insentif tidak memiliki NPWP", "Semua pegawai yang memiliki NPWP menerima insentif", NO],
      "Pegawai yang tidak memiliki NPWP tidak mungkin penerima insentif."
    ),
  ]),
};

export const BAB5_PAKET: CpnsTest[] = [paketB, paketC];
