/**
 * CPNS course, Bab 6 (TIU verbal II, penalaran analitis): extra Ujian Bab
 * packages (Dec 2026). Paket B is the level of the first Ujian Bab; Paket C
 * uses six-person arrangements, conditional questions ("jika … maka"),
 * counting and two-liar puzzles. Every puzzle key is computed by the shared
 * solver (cpns-solver.ts), so a puzzle can't ship with two keys or none.
 * Every question is our own.
 */
import { mc, tag, type CpnsTest } from "./cpns-types";
import { day, mustBe, oneValid, perms, posOf, solved, subsets } from "./cpns-solver";

const adj = (o: string[], a: string, b: string) => Math.abs(posOf(o)[a] - posOf(o)[b]) === 1;
const has = (s: string[], x: string) => s.includes(x);

/** Every one-to-one assignment of `people` to `places`. */
function assign(people: string[], places: string[]): Record<string, string>[] {
  return perms(places).map((p) => Object.fromEntries(people.map((x, i) => [x, p[i]])));
}

// ------------------------------------------------------------ Paket B

// Clinic queue: Bayu, Fitri, Dewa, Cahya, Elsa.
const CLINIC = "Bayu, Cahya, Dewa, Elsa, dan Fitri mengantre di loket puskesmas. Dewa di urutan ketiga. Bayu berada di depan Fitri. Elsa tepat di belakang Cahya. Fitri tidak berada paling belakang.";
const clinic = perms(["Bayu", "Cahya", "Dewa", "Elsa", "Fitri"]);
const clinicOk = (o: string[]) => {
  const p = posOf(o);
  return p.Dewa === 3 && p.Bayu < p.Fitri && p.Elsa === p.Cahya + 1 && p.Fitri !== 5;
};

// Inspection week: Gudang, Lobi, Kantin, Parkir, Musala.
const INSPECT = "Lima area kantor (Gudang, Kantin, Lobi, Musala, Parkir) diperiksa Senin sampai Jumat, satu area per hari. Lobi diperiksa hari Selasa. Kantin diperiksa sehari sebelum Parkir. Musala diperiksa setelah Parkir. Gudang tidak diperiksa hari Jumat.";
const inspect = perms(["Gudang", "Kantin", "Lobi", "Musala", "Parkir"]);
const inspectOk = (o: string[]) => {
  const p = posOf(o);
  return p.Lobi === 2 && p.Parkir === p.Kantin + 1 && p.Musala > p.Parkir && p.Gudang !== 5;
};

// Audit team: 3 of Hadi, Intan, Jaka, Kirana, Lukman, Mega.
const AUDIT = "Tim audit beranggotakan tiga orang dipilih dari Hadi, Intan, Jaka, Kirana, Lukman, dan Mega. Mega harus dipilih. Hadi dan Intan tidak boleh dipilih bersama. Jika Jaka dipilih, Kirana juga dipilih. Lukman hanya dipilih jika Hadi dipilih.";
const audit3 = subsets(["Hadi", "Intan", "Jaka", "Kirana", "Lukman", "Mega"], 3);
const auditOk = (s: string[]) =>
  has(s, "Mega") && !(has(s, "Hadi") && has(s, "Intan")) && (!has(s, "Jaka") || has(s, "Kirana")) && (!has(s, "Lukman") || has(s, "Hadi"));
const nAudit = audit3.filter(auditOk).length;

// Scores: Raka > Nadia > Oki > Putri > Salsa.
const SCORES = "Nilai tes: Nadia lebih tinggi dari Oki. Putri lebih rendah dari Oki. Raka lebih tinggi dari Nadia. Salsa lebih rendah dari Putri.";
const scores = perms(["Nadia", "Oki", "Putri", "Raka", "Salsa"]);
const scoresOk = (o: string[]) => {
  const p = posOf(o); // 1 = highest
  return p.Nadia < p.Oki && p.Putri > p.Oki && p.Raka < p.Nadia && p.Salsa > p.Putri;
};

// Rooms and roles: Yoga, Zahra, Andre.
const ROLES = "Yoga, Zahra, dan Andre bertugas di ruang 1, 2, dan 3 (satu orang per ruang) sebagai notulen, moderator, dan operator (satu tugas per orang). Yoga di ruang 1. Operator berada di ruang 3. Andre bukan operator. Moderator tidak berada di ruang 1.";
const YZA = ["Yoga", "Zahra", "Andre"];
const roleSpace = assign(YZA, ["1", "2", "3"]).flatMap((room) => assign(YZA, ["notulen", "moderator", "operator"]).map((job) => ({ room, job })));
const rolesOk = (m: { room: Record<string, string>; job: Record<string, string> }) => {
  const who = (j: string) => YZA.find((x) => m.job[x] === j)!;
  return m.room.Yoga === "1" && m.room[who("operator")] === "3" && m.job.Andre !== "operator" && m.room[who("moderator")] !== "1";
};

// Shelf: four folders W, X, Y, Z in slots 1–4.
const FOLDERS = "Empat map (W, X, Y, Z) disusun di rak bernomor 1–4 dari kiri. Y tidak di ujung. X tepat di sebelah kanan W. Z di sebelah kiri Y.";
const folders = perms(["W", "X", "Y", "Z"]);
const foldersOk = (o: string[]) => {
  const p = posOf(o);
  return p.Y !== 1 && p.Y !== 4 && p.X === p.W + 1 && p.Z < p.Y;
};

const paketB: CpnsTest = {
  title: "Ujian Bab 6 — Penalaran Analitis (Paket B)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    solved(`${CLINIC} Siapa yang paling depan?`, clinic, clinicOk, (o) => o[0], ["Cahya", "Dewa", "Elsa", "Fitri"], "Pasangan Cahya–Elsa tidak bisa di 1–2 (Bayu dan Fitri lalu di 4–5, Fitri paling belakang). Jadi Cahya–Elsa di 4–5, Bayu 1, Fitri 2."),
    solved(`${CLINIC} Siapa yang tepat di belakang Dewa?`, clinic, clinicOk, (o) => o[posOf(o).Dewa], ["Bayu", "Elsa", "Fitri", "Tidak ada"], "Susunannya Bayu, Fitri, Dewa, Cahya, Elsa. Tepat di belakang Dewa adalah Cahya."),
    mustBe(
      `${CLINIC} Pernyataan yang pasti benar adalah …`,
      clinic,
      clinicOk,
      [
        ["Fitri tepat di depan Dewa", (o) => posOf(o).Dewa === posOf(o).Fitri + 1],
        ["Elsa di urutan keempat", (o) => posOf(o).Elsa === 4],
        ["Bayu tepat di depan Cahya", (o) => posOf(o).Cahya === posOf(o).Bayu + 1],
        ["Cahya paling belakang", (o) => posOf(o).Cahya === 5],
        ["Dewa bersebelahan dengan Elsa", (o) => adj(o, "Dewa", "Elsa")],
      ],
      "Susunan satu-satunya: Bayu, Fitri, Dewa, Cahya, Elsa."
    ),
    solved(`${INSPECT} Area yang diperiksa hari Kamis adalah …`, inspect, inspectOk, (o) => o[3], ["Gudang", "Kantin", "Musala", "Lobi"], "Kantin–Parkir tidak bisa di 4–5 (Musala harus sesudahnya), jadi Kantin Rabu dan Parkir Kamis, Musala Jumat, Gudang Senin."),
    solved(`${INSPECT} Area yang diperiksa hari Senin adalah …`, inspect, inspectOk, (o) => o[0], ["Kantin", "Lobi", "Musala", "Parkir"], "Susunannya Gudang, Lobi, Kantin, Parkir, Musala."),
    solved(`${INSPECT} Musala diperiksa pada hari …`, inspect, inspectOk, (o) => day(o, "Musala"), ["Senin", "Rabu", "Kamis", "Selasa"], "Musala harus setelah Parkir (Kamis), jadi Jumat."),
    solved(
      `${AUDIT} Jika Jaka dipilih, anggota ketiga adalah …`,
      audit3.filter((s) => has(s, "Jaka")),
      auditOk,
      (s) => s.find((x) => x !== "Jaka" && x !== "Mega")!,
      ["Hadi", "Intan", "Lukman", "Tidak dapat ditentukan"],
      "Mega wajib, dan Jaka mewajibkan Kirana. Tim: Mega, Jaka, Kirana."
    ),
    solved(
      `${AUDIT} Jika Lukman dipilih, anggota ketiga adalah …`,
      audit3.filter((s) => has(s, "Lukman")),
      auditOk,
      (s) => s.find((x) => x !== "Lukman" && x !== "Mega")!,
      ["Intan", "Jaka", "Kirana", "Tidak dapat ditentukan"],
      "Lukman hanya dipilih jika Hadi dipilih. Tim: Mega, Lukman, Hadi."
    ),
    mc(
      `${AUDIT} Berapa banyak susunan tim yang memenuhi semua aturan?`,
      String(nAudit),
      ["2", "3", "5", "6"].filter((x) => x !== String(nAudit)).slice(0, 4) as [string, string, string, string],
      "Mega ditambah dua orang: Hadi–Kirana, Hadi–Lukman, Intan–Kirana, atau Jaka–Kirana. Jadi 4 susunan."
    ),
    solved(`${SCORES} Siapa yang nilainya tertinggi ketiga?`, scores, scoresOk, (o) => o[2], ["Nadia", "Putri", "Raka", "Salsa"], "Urutannya Raka, Nadia, Oki, Putri, Salsa."),
    solved(`${SCORES} Siapa yang nilainya paling rendah?`, scores, scoresOk, (o) => o[4], ["Oki", "Putri", "Nadia", "Tidak dapat ditentukan"], "Salsa di bawah Putri, Putri di bawah Oki, dan seterusnya: Salsa paling rendah."),
    mustBe(
      `${SCORES} Pernyataan yang pasti benar adalah …`,
      scores,
      scoresOk,
      [
        ["Nilai Raka lebih tinggi dari nilai Putri", (o) => posOf(o).Raka < posOf(o).Putri],
        ["Nilai Oki tertinggi kedua", (o) => posOf(o).Oki === 2],
        ["Nilai Nadia paling tinggi", (o) => posOf(o).Nadia === 1],
        ["Nilai Salsa lebih tinggi dari nilai Putri", (o) => posOf(o).Salsa < posOf(o).Putri],
        ["Nilai Putri tertinggi ketiga", (o) => posOf(o).Putri === 3],
      ],
      "Raka di atas Nadia, Nadia di atas Oki, Oki di atas Putri: Raka pasti di atas Putri."
    ),
    solved(
      "Proyektor ruang rapat rusak, dan yang merusaknya salah satu dari Tia, Umar, Vera, atau Wulan. Tia: \"Umar pelakunya.\" Umar: \"Wulan pelakunya.\" Vera: \"Bukan saya.\" Wulan: \"Umar berbohong.\" Jika hanya satu orang yang berkata jujur, siapa pelakunya?",
      ["Tia", "Umar", "Vera", "Wulan"],
      (c) => {
        const said = [c === "Umar", c === "Wulan", c !== "Vera"];
        return [...said, !said[1]].filter(Boolean).length === 1;
      },
      (c) => c,
      ["Tia", "Umar", "Wulan", "Tidak dapat ditentukan"],
      "Uji tiap kemungkinan. Jika Vera pelakunya: Tia salah, Umar salah, Vera salah, Wulan benar (Umar memang berbohong) — tepat satu yang jujur. Kemungkinan lain memberi dua atau tiga orang jujur."
    ),
    solved(`${ROLES} Siapa yang menjadi notulen?`, roleSpace, rolesOk, (m) => YZA.find((x) => m.job[x] === "notulen")!, ["Zahra", "Andre", "Tidak ada", "Tidak dapat ditentukan"], "Operator di ruang 3 bukan Yoga (ruang 1) dan bukan Andre, jadi Zahra. Moderator tidak di ruang 1, jadi Andre moderator dan Yoga notulen."),
    solved(`${ROLES} Andre bertugas di ruang …`, roleSpace, rolesOk, (m) => `ruang ${m.room.Andre}`, ["ruang 1", "ruang 3", "ruang 1 atau 3", "tidak dapat ditentukan"], "Yoga di ruang 1 dan Zahra (operator) di ruang 3, jadi Andre di ruang 2."),
    solved(`${ROLES} Tugas Zahra adalah …`, roleSpace, rolesOk, (m) => m.job.Zahra, ["notulen", "moderator", "tidak bertugas", "tidak dapat ditentukan"], "Hanya Zahra yang dapat menjadi operator di ruang 3."),
    solved(`${FOLDERS} Map yang berada di nomor 1 adalah …`, folders, foldersOk, (o) => o[0], ["W", "X", "Y", "Tidak dapat ditentukan"], "Y di 2 atau 3. Jika Y di 2, Z di 1, lalu W–X di 3–4: Z, Y, W, X. Jika Y di 3, W–X harus di 1–2 dan Z di sebelah kiri Y tidak mungkin. Jadi Z di nomor 1."),
    solved(`${FOLDERS} Map yang berada di nomor 4 adalah …`, folders, foldersOk, (o) => o[3], ["W", "Y", "Z", "Tidak dapat ditentukan"], "Susunannya Z, Y, W, X."),
    solved(`${FOLDERS} Map yang tepat di sebelah kanan Y adalah …`, folders, foldersOk, (o) => o[posOf(o).Y], ["X", "Z", "Tidak ada", "Tidak dapat ditentukan"], "Susunannya Z, Y, W, X. Tepat di kanan Y adalah W."),
    mc(
      "Jika tiga hari sebelum kemarin adalah hari Kamis, maka lusa adalah hari …",
      "Rabu",
      ["Senin", "Selasa", "Kamis", "Minggu"],
      "Tiga hari sebelum kemarin = empat hari sebelum hari ini. Kamis + 4 = Senin (hari ini), dan lusa = Rabu."
    ),
    mc(
      "Rina berjalan 6 km ke timur, lalu 8 km ke utara. Jarak Rina dari titik awal adalah …",
      "10 km",
      ["14 km", "12 km", "8 km", "2 km"],
      "Lintasannya membentuk segitiga siku-siku: √(6² + 8²) = √100 = 10 km."
    ),
    mc(
      "Jika MEJA disandikan menjadi OGLC, maka PINTU disandikan menjadi …",
      "RKPVW",
      ["QJOUV", "RKOVW", "SLQWX", "RKPUW"],
      "Setiap huruf digeser dua langkah ke depan: M→O, E→G, J→L, A→C. Maka P→R, I→K, N→P, T→V, U→W."
    ),
    mc(
      "Dalam soal penalaran analitis, jawaban \"tidak dapat ditentukan\" tepat dipilih apabila …",
      "aturan yang ada memungkinkan lebih dari satu jawaban untuk pertanyaan itu",
      ["soalnya terlalu panjang untuk dikerjakan", "tidak ada susunan yang memenuhi aturan", "jawaban yang benar tidak tercantum di pilihan lain", "aturan menyebutkan nama yang tidak ditanyakan"],
      "Jika semua susunan sah memberi jawaban yang sama, jawabannya dapat ditentukan; jika berbeda-beda, tidak dapat ditentukan."
    ),
    mc(
      "Aturan \"Lukman hanya dipilih jika Hadi dipilih\" berarti …",
      "jika Lukman dipilih, Hadi pasti dipilih",
      ["jika Hadi dipilih, Lukman pasti dipilih", "Lukman dan Hadi harus selalu dipilih bersama", "Lukman tidak boleh dipilih jika Hadi dipilih", "Hadi hanya dipilih jika Lukman dipilih"],
      "'p hanya jika q' setara dengan 'jika p maka q'. Hadi boleh dipilih tanpa Lukman."
    ),
    mc(
      "Syarat \"Z di sebelah kiri Y\" pada deretan rak berarti …",
      "Z berada di nomor yang lebih kecil daripada Y, tidak harus berdampingan",
      ["Z tepat berdampingan di kiri Y", "Z berada di ujung kiri", "Y berada di ujung kanan", "Z dan Y tidak boleh berdampingan"],
      "Berbeda dengan 'tepat di sebelah kiri', 'di sebelah kiri' hanya menuntut urutan, bukan berdampingan."
    ),
  ]),
};

// ------------------------------------------------------------ Paket C

// Row of six: Ardi, Bunga, Cakra, Delia, Evan, Farah.
const ROW = "Enam peserta (Ardi, Bunga, Cakra, Delia, Evan, Farah) duduk berderet di kursi 1–6 dari kiri. Cakra tepat di sebelah kiri Delia. Ardi dan Bunga tidak bersebelahan. Evan di kursi 4. Farah di salah satu ujung. Bunga duduk di sebelah kanan Delia.";
const row = perms(["Ardi", "Bunga", "Cakra", "Delia", "Evan", "Farah"]);
const rowOk = (o: string[]) => {
  const p = posOf(o);
  return p.Delia === p.Cakra + 1 && !adj(o, "Ardi", "Bunga") && p.Evan === 4 && (p.Farah === 1 || p.Farah === 6) && p.Bunga > p.Delia;
};

// Audit week: Gizi, Hukum, IT, Jalan, Kesehatan.
const AUDITS = "Lima audit (Gizi, Hukum, IT, Jalan, Kesehatan) dijadwalkan Senin sampai Jumat, satu audit per hari. Audit IT tidak pada hari Senin. Audit Hukum sehari setelah audit Gizi. Audit Jalan pada hari Rabu atau Kamis. Audit Kesehatan lebih awal daripada audit IT.";
const audits = perms(["Gizi", "Hukum", "IT", "Jalan", "Kesehatan"]);
const auditsOk = (o: string[]) => {
  const p = posOf(o);
  return p.IT !== 1 && p.Hukum === p.Gizi + 1 && (p.Jalan === 3 || p.Jalan === 4) && p.Kesehatan < p.IT;
};

// Task force: 4 of Rani, Sandi, Tegar, Uli, Viko, Wina, Yusuf.
const FORCE = "Satgas beranggotakan empat orang dipilih dari Rani, Sandi, Tegar, Uli, Viko, Wina, dan Yusuf. Tepat satu dari Rani dan Sandi dipilih. Jika Tegar dipilih, Uli tidak dipilih. Jika Viko dipilih, Wina juga dipilih. Yusuf hanya dipilih jika Sandi dipilih.";
const force4 = subsets(["Rani", "Sandi", "Tegar", "Uli", "Viko", "Wina", "Yusuf"], 4);
const forceOk = (s: string[]) =>
  has(s, "Rani") !== has(s, "Sandi") && !(has(s, "Tegar") && has(s, "Uli")) && (!has(s, "Viko") || has(s, "Wina")) && (!has(s, "Yusuf") || has(s, "Sandi"));
const team = (...xs: string[]) => xs;
const nForce = force4.filter(forceOk).length;

// Postings: Gani, Hesti, Iwan, Jesi → Ambon, Bitung, Cilacap, Dumai.
const POSTS = "Empat pegawai (Gani, Hesti, Iwan, Jesi) ditempatkan di Ambon, Bitung, Cilacap, dan Dumai, satu orang per kota. Gani tidak di Ambon dan tidak di Dumai. Hesti di Bitung atau Cilacap. Iwan di Dumai. Jesi tidak di Cilacap.";
const GHIJ = ["Gani", "Hesti", "Iwan", "Jesi"];
const posts = assign(GHIJ, ["Ambon", "Bitung", "Cilacap", "Dumai"]);
const postsOk = (m: Record<string, string>) =>
  m.Gani !== "Ambon" && m.Gani !== "Dumai" && (m.Hesti === "Bitung" || m.Hesti === "Cilacap") && m.Iwan === "Dumai" && m.Jesi !== "Cilacap";

// Race: Nana, Momo, Kiki, Lala in that order; Ojan not first or last.
const RACE = "Lima pelari (Kiki, Lala, Momo, Nana, Ojan) menyelesaikan lomba tanpa ada yang finis bersamaan. Kiki finis lebih dulu dari Lala. Momo finis setelah Nana tetapi sebelum Kiki. Ojan tidak finis pertama dan tidak finis terakhir.";
const race = perms(["Kiki", "Lala", "Momo", "Nana", "Ojan"]);
const raceOk = (o: string[]) => {
  const p = posOf(o);
  return p.Kiki < p.Lala && p.Nana < p.Momo && p.Momo < p.Kiki && p.Ojan !== 1 && p.Ojan !== 5;
};

// Round table of six, seats 1–6 clockwise; opposite = 3 seats apart.
const ROUND = "Enam orang duduk mengelilingi meja bundar di kursi 1–6 yang berurutan searah jarum jam; kursi yang berhadapan berselisih tiga nomor (1–4, 2–5, 3–6). Arga di kursi 1, dan Bilqis berhadapan dengan Arga. Cika bersebelahan dengan Bilqis. Dimas tidak bersebelahan dengan Arga. Fauzan berhadapan dengan Cika. Eli duduk di kursi bernomor genap.";
const round = perms(["Arga", "Bilqis", "Cika", "Dimas", "Eli", "Fauzan"]);
const seat = (o: string[], x: string) => posOf(o)[x];
const opposite = (o: string[], a: string, b: string) => Math.abs(seat(o, a) - seat(o, b)) === 3;
const nextTo = (o: string[], a: string, b: string) => [1, 5].includes(Math.abs(seat(o, a) - seat(o, b)));
const roundOk = (o: string[]) =>
  seat(o, "Arga") === 1 && opposite(o, "Bilqis", "Arga") && nextTo(o, "Cika", "Bilqis") && !nextTo(o, "Dimas", "Arga") && opposite(o, "Fauzan", "Cika") && seat(o, "Eli") % 2 === 0;

// Liars: exactly two of four lie.
const LIARS = ["Aris", "Bela", "Citra", "Dodi"];

const paketC: CpnsTest = {
  title: "Ujian Bab 6 — Penalaran Analitis (Paket C)",
  minutes: 25,
  maxAttempts: 2,
  questions: tag("TIU", [
    solved(`${ROW} Siapa yang pasti duduk di kursi 6?`, row, rowOk, (o) => o[5], ["Ardi", "Bunga", "Delia", "Tidak dapat ditentukan"], "Cakra–Delia tidak bisa di 5–6 (Bunga harus di kanan Delia). Di 2–3, Farah harus di 6 (jika di 1, Ardi–Bunga terpaksa bersebelahan di 5–6). Di 1–2, Farah juga di 6. Pada semua susunan, kursi 6 milik Farah."),
    mustBe(
      `${ROW} Pernyataan yang pasti benar adalah …`,
      row,
      rowOk,
      [
        ["Delia duduk di sebelah kiri Evan", (o) => seat(o, "Delia") < seat(o, "Evan")],
        ["Ardi di kursi 1", (o) => seat(o, "Ardi") === 1],
        ["Bunga di kursi 5", (o) => seat(o, "Bunga") === 5],
        ["Cakra di kursi 1", (o) => seat(o, "Cakra") === 1],
        ["Ardi bersebelahan dengan Evan", (o) => adj(o, "Ardi", "Evan")],
      ],
      "Tiga susunan sah: Ardi, Cakra, Delia, Evan, Bunga, Farah; Cakra, Delia, Bunga, Evan, Ardi, Farah; Cakra, Delia, Ardi, Evan, Bunga, Farah. Delia selalu di kursi 2 atau 3, di kiri Evan."
    ),
    solved(`${ROW} Jika Ardi di kursi 1, siapa yang duduk di kursi 5?`, row.filter((o) => o[0] === "Ardi"), rowOk, (o) => o[4], ["Cakra", "Delia", "Farah", "Tidak dapat ditentukan"], "Ardi di 1 → Cakra–Delia di 2–3, Farah di 6, Bunga di 5."),
    solved(`${ROW} Jika Bunga di kursi 3, Ardi duduk di kursi …`, row.filter((o) => o[2] === "Bunga"), rowOk, (o) => `kursi ${seat(o, "Ardi")}`, ["kursi 1", "kursi 2", "kursi 6", "tidak dapat ditentukan"], "Bunga di 3 → Cakra–Delia di 1–2, Farah di 6, sisa kursi 5 untuk Ardi (tidak bersebelahan dengan Bunga)."),
    solved(`${AUDITS} Jika audit Gizi hari Senin, audit IT pada hari …`, audits.filter((o) => o[0] === "Gizi"), auditsOk, (o) => day(o, "IT"), ["Selasa", "Rabu", "Kamis", "Tidak dapat ditentukan"], "Gizi Senin, Hukum Selasa. Rabu–Jumat untuk Jalan, Kesehatan, IT dengan Kesehatan sebelum IT dan Jalan di Rabu/Kamis: IT selalu Jumat."),
    solved(
      `${AUDITS} Jika audit Jalan hari Rabu dan audit Hukum hari Jumat, audit Kesehatan pada hari …`,
      audits.filter((o) => day(o, "Jalan") === "Rabu" && day(o, "Hukum") === "Jumat"),
      auditsOk,
      (o) => day(o, "Kesehatan"),
      ["Selasa", "Kamis", "Jumat", "Tidak dapat ditentukan"],
      "Hukum Jumat → Gizi Kamis. Senin–Selasa untuk Kesehatan dan IT; IT tidak Senin, jadi Kesehatan Senin."
    ),
    mustBe(
      `${AUDITS} Pernyataan yang pasti benar adalah …`,
      audits,
      auditsOk,
      [
        ["Audit Gizi tidak pada hari Rabu", (o) => day(o, "Gizi") !== "Rabu"],
        ["Audit IT pada hari Jumat", (o) => day(o, "IT") === "Jumat"],
        ["Audit Kesehatan pada hari Senin", (o) => day(o, "Kesehatan") === "Senin"],
        ["Audit Jalan pada hari Kamis", (o) => day(o, "Jalan") === "Kamis"],
        ["Audit Hukum pada hari Selasa", (o) => day(o, "Hukum") === "Selasa"],
      ],
      "Jika Gizi Rabu, Hukum Kamis, dan Jalan tidak punya tempat (Rabu dan Kamis terisi). Empat susunan lain sah, dan pada semuanya Gizi bukan hari Rabu."
    ),
    mustBe(
      `${FORCE} Jika Rani dipilih, pernyataan yang pasti benar adalah …`,
      force4.filter((s) => has(s, "Rani")),
      forceOk,
      [
        ["Wina dipilih", (s) => has(s, "Wina")],
        ["Tegar dipilih", (s) => has(s, "Tegar")],
        ["Uli dipilih", (s) => has(s, "Uli")],
        ["Yusuf dipilih", (s) => has(s, "Yusuf")],
        ["Sandi dipilih", (s) => has(s, "Sandi")],
      ],
      "Rani dipilih → Sandi dan Yusuf tidak. Tiga kursi dari Tegar, Uli, Viko, Wina: hanya Tegar–Viko–Wina atau Uli–Viko–Wina yang sah. Wina selalu ada."
    ),
    mc(
      `${FORCE} Berapa banyak susunan satgas yang memenuhi semua aturan?`,
      String(nForce),
      ["5", "6", "8", "9"].filter((x) => x !== String(nForce)).slice(0, 4) as [string, string, string, string],
      "Dengan Rani: 2 susunan. Dengan Sandi: tiga dari Tegar, Uli, Viko, Wina, Yusuf yang sah ada 5 (Tegar–Viko–Wina, Tegar–Wina–Yusuf, Uli–Viko–Wina, Uli–Wina–Yusuf, Viko–Wina–Yusuf). Jumlah 7."
    ),
    oneValid(
      `${FORCE} Susunan satgas yang memenuhi semua aturan adalah …`,
      [
        ["Sandi, Tegar, Wina, Yusuf", team("Sandi", "Tegar", "Wina", "Yusuf")],
        ["Rani, Tegar, Uli, Wina", team("Rani", "Tegar", "Uli", "Wina")],
        ["Rani, Sandi, Viko, Wina", team("Rani", "Sandi", "Viko", "Wina")],
        ["Sandi, Uli, Viko, Yusuf", team("Sandi", "Uli", "Viko", "Yusuf")],
        ["Rani, Uli, Wina, Yusuf", team("Rani", "Uli", "Wina", "Yusuf")],
      ],
      forceOk,
      "Tegar–Uli dilarang bersama; Rani–Sandi tidak boleh bersama; Viko tanpa Wina dilarang; Yusuf tanpa Sandi dilarang."
    ),
    solved(
      `${FORCE} Jika Yusuf dan Viko dipilih, dua anggota lainnya adalah …`,
      force4.filter((s) => has(s, "Yusuf") && has(s, "Viko")),
      forceOk,
      (s) => s.filter((x) => x !== "Yusuf" && x !== "Viko").join(" dan "),
      ["Rani dan Wina", "Sandi dan Tegar", "Tegar dan Wina", "Sandi dan Uli"],
      "Yusuf → Sandi; Viko → Wina. Empat orang: Sandi, Viko, Wina, Yusuf."
    ),
    solved(
      "Dokumen rahasia bocor, dan pelakunya salah satu dari Aris, Bela, Citra, atau Dodi. Aris: \"Pelakunya Citra.\" Bela: \"Pelakunya bukan Aris dan bukan Dodi.\" Citra: \"Pelakunya Bela.\" Dodi: \"Pelakunya bukan Citra.\" Jika tepat dua orang berbohong, siapa pelakunya?",
      LIARS,
      (c) => [c === "Citra", c !== "Aris" && c !== "Dodi", c === "Bela", c !== "Citra"].filter((x) => !x).length === 2,
      (c) => c,
      ["Aris", "Bela", "Dodi", "Tidak dapat ditentukan"],
      "Jika Citra pelakunya: Aris benar, Bela benar, Citra salah, Dodi salah — tepat dua pembohong. Jika Bela pelakunya, hanya Aris yang berbohong; jika Aris atau Dodi pelakunya, tiga orang berbohong."
    ),
    solved(`${POSTS} Jesi ditempatkan di …`, posts, postsOk, (m) => m.Jesi, ["Bitung", "Cilacap", "Dumai", "Tidak dapat ditentukan"], "Iwan di Dumai. Gani dan Hesti sama-sama hanya bisa di Bitung atau Cilacap, sehingga keduanya mengisi dua kota itu. Jesi di Ambon."),
    solved(`${POSTS} Jika Gani di Bitung, Hesti ditempatkan di …`, posts.filter((m) => m.Gani === "Bitung"), postsOk, (m) => m.Hesti, ["Ambon", "Bitung", "Dumai", "Tidak dapat ditentukan"], "Hesti hanya bisa di Bitung atau Cilacap; Bitung sudah diisi Gani."),
    solved(`${POSTS} Jika Hesti tidak di Cilacap, Gani ditempatkan di …`, posts.filter((m) => m.Hesti !== "Cilacap"), postsOk, (m) => m.Gani, ["Ambon", "Bitung", "Dumai", "Tidak dapat ditentukan"], "Hesti tidak di Cilacap → Hesti di Bitung. Gani tidak di Ambon atau Dumai, dan Bitung sudah terisi, jadi Gani di Cilacap."),
    solved(`${RACE} Siapa yang pasti finis pertama?`, race, raceOk, (o) => o[0], ["Momo", "Kiki", "Ojan", "Tidak dapat ditentukan"], "Urutan Nana–Momo–Kiki–Lala tetap; Ojan disisipkan di urutan 2, 3, atau 4. Nana selalu pertama."),
    solved(`${RACE} Jika Ojan finis tepat setelah Kiki, Momo finis di urutan …`, race.filter((o) => posOf(o).Ojan === posOf(o).Kiki + 1), raceOk, (o) => `ke-${posOf(o).Momo}`, ["ke-1", "ke-3", "ke-4", "tidak dapat ditentukan"], "Susunannya Nana, Momo, Kiki, Ojan, Lala: Momo ke-2."),
    mustBe(
      `${RACE} Pernyataan yang pasti benar adalah …`,
      race,
      raceOk,
      [
        ["Lala finis terakhir", (o) => o[4] === "Lala"],
        ["Ojan finis ketiga", (o) => posOf(o).Ojan === 3],
        ["Momo finis kedua", (o) => posOf(o).Momo === 2],
        ["Kiki finis keempat", (o) => posOf(o).Kiki === 4],
        ["Ojan finis sebelum Momo", (o) => posOf(o).Ojan < posOf(o).Momo],
      ],
      "Ojan bukan terakhir, dan Lala di belakang Kiki, Momo, serta Nana: Lala selalu terakhir."
    ),
    solved(`${ROUND} Siapa yang berhadapan dengan Dimas?`, round, roundOk, (o) => o.find((x) => opposite(o, x, "Dimas"))!, ["Arga", "Cika", "Fauzan", "Tidak dapat ditentukan"], "Bilqis di 4. Cika dan Dimas mengisi kursi 3 dan 5 (Cika di samping Bilqis, Dimas tidak di samping Arga). Fauzan berhadapan dengan Cika, Eli di kursi genap yang tersisa, yang selalu berhadapan dengan Dimas."),
    mustBe(
      `${ROUND} Pernyataan yang pasti benar adalah …`,
      round,
      roundOk,
      [
        ["Eli bersebelahan dengan Arga", (o) => nextTo(o, "Eli", "Arga")],
        ["Cika di kursi 3", (o) => seat(o, "Cika") === 3],
        ["Fauzan di kursi 2", (o) => seat(o, "Fauzan") === 2],
        ["Dimas bersebelahan dengan Eli", (o) => nextTo(o, "Dimas", "Eli")],
        ["Eli berhadapan dengan Cika", (o) => opposite(o, "Eli", "Cika")],
      ],
      "Eli selalu di kursi 2 atau 6, yaitu kedua tetangga Arga."
    ),
    mc(
      "Tanggal 1 suatu bulan jatuh pada hari Rabu. Tanggal 25 bulan itu jatuh pada hari …",
      "Sabtu",
      ["Jumat", "Kamis", "Minggu", "Rabu"],
      "Dari tanggal 1 ke 25 ada 24 hari; 24 = 3 × 7 + 3. Rabu + 3 hari = Sabtu."
    ),
    mc(
      "Jika hari ini hari Jumat, 100 hari lagi adalah hari …",
      "Minggu",
      ["Sabtu", "Senin", "Jumat", "Kamis"],
      "100 = 14 × 7 + 2. Jumat + 2 hari = Minggu."
    ),
    mc(
      "Toni menghadap utara. Ia berputar 90° searah jarum jam, lalu 180° searah jarum jam, lalu 45° berlawanan arah jarum jam. Sekarang Toni menghadap ke …",
      "barat daya",
      ["barat laut", "tenggara", "selatan", "barat"],
      "90 + 180 − 45 = 225° searah jarum jam dari utara: timur (90°), selatan (180°), barat daya (225°)."
    ),
    mc(
      "Jika TANI disandikan menjadi 20-1-14-9, maka BUMI disandikan menjadi …",
      "2-21-13-9",
      ["2-20-13-9", "1-21-12-9", "2-21-14-8", "3-22-13-10"],
      "Setiap huruf diganti nomor urutnya dalam alfabet: B = 2, U = 21, M = 13, I = 9."
    ),
    mc(
      "Dalam soal penalaran analitis, pernyataan yang \"tidak mungkin benar\" adalah pernyataan yang …",
      "salah pada setiap susunan yang memenuhi aturan",
      ["salah pada sedikitnya satu susunan yang memenuhi aturan", "benar pada setiap susunan yang memenuhi aturan", "tidak disebut dalam aturan", "benar pada tepat satu susunan"],
      "Tidak mungkin benar = tidak ada satu pun susunan sah yang membuatnya benar."
    ),
  ]),
};

export const BAB6_PAKET: CpnsTest[] = [paketB, paketC];
