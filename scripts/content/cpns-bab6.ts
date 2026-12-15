/**
 * CPNS course, Bab 6 (TIU): Verbal II — Penalaran Analitis. Arrangements
 * (queues, seats, schedules, rankings) and logical puzzles (selection
 * rules, who-is-lying). Every puzzle's key is computed here by brute force
 * over all arrangements its rules allow, and the build fails unless the
 * rules decide the asked answer — so a puzzle can't ship with two keys or
 * none. Every question is our own.
 */
import { mc, tag, type CpnsBab, type McQ } from "./cpns-types";

// ------------------------------------------------------------ the solver

/** Every ordering of `items` (index 0 = first position). */
function perms<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items];
  return items.flatMap((x, i) => perms([...items.slice(0, i), ...items.slice(i + 1)]).map((p) => [x, ...p]));
}

/** Every subset of `items` of size k. */
function subsets<T>(items: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (items.length < k) return [];
  const [first, ...rest] = items;
  return [...subsets(rest, k - 1).map((s) => [first, ...s]), ...subsets(rest, k)];
}

/** Position (1-based) of each item in an ordering. */
const posOf = (order: string[]) => Object.fromEntries(order.map((x, i) => [x, i + 1])) as Record<string, number>;

/**
 * A puzzle MC whose key is computed: `ask` must give the same answer in
 * every arrangement of `space` that satisfies `ok`, and none of `wrong`
 * may equal it.
 */
function solved<T>(
  prompt: string,
  space: T[],
  ok: (t: T) => boolean,
  ask: (t: T) => string,
  wrong: [string, string, string, string],
  explanation: string,
  hints?: string[]
): McQ {
  const sols = space.filter(ok);
  if (sols.length === 0) throw new Error(`puzzle has no solution: ${prompt}`);
  const answers = new Set(sols.map(ask));
  if (answers.size !== 1) throw new Error(`puzzle answer not determined (${[...answers].join(" / ")}): ${prompt}`);
  const [right] = answers;
  if (wrong.includes(right)) throw new Error(`puzzle key is among the distractors: ${prompt}`);
  return mc(prompt, right, wrong, explanation, hints);
}

/**
 * "Which statement must be true?": exactly one statement holds in every
 * solution; each of the others fails in at least one.
 */
function mustBe<T>(
  prompt: string,
  space: T[],
  ok: (t: T) => boolean,
  statements: [string, (t: T) => boolean][],
  explanation: string,
  hints?: string[]
): McQ {
  const sols = space.filter(ok);
  if (sols.length === 0) throw new Error(`puzzle has no solution: ${prompt}`);
  const always = statements.filter(([, p]) => sols.every(p));
  if (always.length !== 1) throw new Error(`puzzle must have exactly one certain statement, has ${always.length}: ${prompt}`);
  const right = always[0][0];
  const wrong = statements.filter(([t]) => t !== right).map(([t]) => t) as [string, string, string, string];
  if (wrong.length !== 4) throw new Error(`mustBe needs five statements: ${prompt}`);
  return mc(prompt, right, wrong, explanation, hints);
}

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
const day = (order: string[], x: string) => DAYS[order.indexOf(x)];

// ------------------------------------------------------------ lessons

const urutan = [
  `## Mengapa materi ini diujikan

Soal penalaran analitis memberi beberapa **syarat** lalu bertanya posisi, urutan, atau pernyataan yang **pasti benar**. Satu set syarat sering dipakai untuk beberapa soal. Kuncinya bukan menebak, tetapi **menggambar**.`,

  `## Langkah kerja

1. **Gambar tempatnya**: kotak berderet untuk antrean atau rak, lingkaran untuk meja bundar, tabel untuk jadwal.
2. **Isi syarat yang pasti dulu**: "A paling kiri", "C pada hari Rabu".
3. **Gabungkan syarat berpasangan** menjadi blok: "B tepat di kanan A" → blok **A B**.
4. **Coba kemungkinan** blok yang tersisa, lalu coret yang melanggar syarat.
5. Baca pertanyaannya lagi: **"pasti benar"** berarti benar di semua kemungkinan yang tersisa; **"mungkin benar"** cukup benar di salah satunya.

**Kata kunci:**

| Kata | Arti |
|---|---|
| tepat di sebelah kanan | langsung bersebelahan, tidak ada yang di antaranya |
| di sebelah kanan (tanpa "tepat") | di mana saja di kanan, boleh ada yang di antaranya |
| di antara | di posisi yang lebih besar dari satu dan lebih kecil dari yang lain |
| tidak bersebelahan | ada minimal satu posisi di antara keduanya |`,

  `## Contoh

Lima berkas P, Q, R, S, T disusun di rak nomor 1–5 dari kiri. Syarat: Q di nomor 3; P tepat di sebelah kiri T; R tidak di ujung.

- Q di 3. R tidak di ujung, jadi R di 2 atau 4.
- Blok **P T** butuh dua nomor berurutan yang kosong: 1–2 atau 4–5.
- Jika R di 2: blok P T harus di 4–5, dan S di 1 → **S R Q P T**.
- Jika R di 4: blok P T harus di 1–2, dan S di 5 → **P T Q R S**.

Dua susunan mungkin. Maka "Q di tengah" **pasti benar**, sedangkan "S di ujung kiri" hanya **mungkin benar**.

**Perbandingan (lebih tinggi/lebih rendah):** tuliskan sebagai rantai, misalnya Dewi > Andi > Budi > Citra. Jika ada dua orang yang tidak pernah dibandingkan, urutan mereka **tidak dapat ditentukan**.`,

  `## Ringkasan

- Gambar, isi yang pasti, buat blok, uji kemungkinan.
- "Tepat di sebelah" = bersebelahan langsung.
- Pasti benar = benar di semua kemungkinan; mungkin benar = benar di salah satu.`,
];

const logis = [
  `## Soal aturan pemilihan

Soal jenis ini meminta memilih beberapa orang atau barang dengan aturan seperti:

- "Jika F dipilih, G juga dipilih" → **F → G** (tetapi G boleh dipilih tanpa F).
- "H dan I tidak boleh dipilih bersama" → paling banyak satu dari keduanya.
- "J harus dipilih" → isi dulu.

Cara cepat: **mulai dari aturan yang paling membatasi**, lalu periksa tiap pilihan jawaban terhadap semua aturan. Pilihan yang melanggar satu aturan saja langsung dicoret.

**Ingat kontraposisi**: "jika F dipilih, G dipilih" berarti juga "jika G **tidak** dipilih, F **tidak** dipilih".`,

  `## Soal siapa yang berbohong

Bentuknya: beberapa orang memberi pernyataan, dan diketahui **tepat satu** (atau tepat satu yang jujur). Langkahnya:

1. **Andaikan** satu kemungkinan, misalnya "pelakunya A".
2. Periksa setiap pernyataan: benar atau salah?
3. Hitung yang salah. Jika jumlahnya cocok dengan syarat soal, andaian itu yang benar.
4. Ulangi untuk kemungkinan lain, dan pastikan hanya satu yang cocok.

**Petunjuk:** cari dua pernyataan yang **saling bertentangan**. Salah satunya pasti bohong, sehingga orang lain pasti jujur.`,

  `## Ringkasan

- Aturan "jika X maka Y" juga berarti "jika bukan Y maka bukan X".
- Uji tiap pilihan jawaban terhadap semua aturan; coret yang melanggar.
- Soal bohong/jujur: andaikan, periksa, hitung, dan pastikan hanya satu andaian yang cocok.`,
];

// ------------------------------------------------------------ puzzles

/** Exactly one of the listed candidates satisfies the rules; it is the key. */
function oneValid<T>(prompt: string, options: [string, T][], ok: (t: T) => boolean, explanation: string, hints?: string[]): McQ {
  const valid = options.filter(([, t]) => ok(t));
  if (valid.length !== 1 || options.length !== 5) throw new Error(`oneValid needs five options and exactly one valid, has ${valid.length}: ${prompt}`);
  const right = valid[0][0];
  const wrong = options.filter(([t]) => t !== right).map(([t]) => t) as [string, string, string, string];
  return mc(prompt, right, wrong, explanation, hints);
}

// Queue: Cici first, Ani right behind Budi, Dedi not last.
const p4 = perms(["Ani", "Budi", "Cici", "Dedi"]);
const queue = (o: string[]) => {
  const p = posOf(o);
  return p.Cici === 1 && p.Ani === p.Budi + 1 && p.Dedi !== 4;
};
const QUEUE = "Ani, Budi, Cici, dan Dedi mengantre di satu loket. Cici paling depan. Ani tepat di belakang Budi. Dedi tidak berada paling belakang.";

// Shelf: S R Q P T.
const p5 = perms(["P", "Q", "R", "S", "T"]);
const shelf = (o: string[]) => {
  const p = posOf(o);
  return p.Q === 3 && p.T === p.P + 1 && p.R !== 1 && p.R !== 5 && p.S === 1;
};
const SHELF = "Lima berkas P, Q, R, S, T disusun di rak nomor 1–5 dari kiri. Q di nomor 3. P tepat di sebelah kiri T. R tidak di ujung. S di nomor 1.";

// Training schedule Mon–Fri: N O M K L.
const k5 = perms(["K", "L", "M", "N", "O"]);
const schedule = (o: string[]) => {
  const p = posOf(o);
  return p.M === 3 && p.K < p.L && p.O === p.N + 1 && p.K !== 1;
};
const SCHEDULE = "Lima pelatihan K, L, M, N, O dijadwalkan Senin sampai Jumat, satu per hari. M pada hari Rabu. K lebih awal dari L. O tepat sehari setelah N. K tidak pada hari Senin.";

// Desks 1–5: Gita Irfan Hana Fajar Joko.
const team5 = perms(["Fajar", "Gita", "Hana", "Irfan", "Joko"]);
const desks = (o: string[]) => {
  const p = posOf(o);
  return p.Gita === 1 && Math.abs(p.Hana - p.Irfan) === 1 && p.Joko > p.Fajar && p.Irfan !== 5 && p.Hana !== 2 && Math.abs(p.Fajar - p.Gita) > 1;
};
const DESKS = "Gita, Fajar, Hana, Irfan, dan Joko menempati meja nomor 1–5 berderet. Gita di meja 1. Hana dan Irfan bersebelahan. Joko di meja bernomor lebih besar dari Fajar. Irfan tidak di meja 5. Hana tidak di meja 2. Fajar tidak bersebelahan dengan Gita.";

// Heights (o[0] tallest): Umi > Sinta > Rafi > {Tono, Vino}.
const heights = perms(["Rafi", "Sinta", "Tono", "Umi", "Vino"]);
const heightRules = (o: string[]) => {
  const p = posOf(o);
  return p.Sinta < p.Rafi && p.Rafi < p.Tono && p.Umi < p.Sinta && p.Vino > p.Rafi;
};
const HEIGHTS = "Tinggi badan: Sinta lebih tinggi dari Rafi. Rafi lebih tinggi dari Tono. Umi lebih tinggi dari Sinta. Vino lebih pendek dari Rafi.";

// Parking bays 1–5: V X Y W Z or Y X Z W V.
const vz = perms(["V", "W", "X", "Y", "Z"]);
const parking = (o: string[]) => {
  const p = posOf(o);
  return p.X === 2 && Math.abs(p.W - p.X) > 1 && p.Y < p.Z && (p.V === 1 || p.V === 5) && p.W !== 1 && p.W !== 5;
};
const PARKING = "Lima kendaraan dinas (V, W, X, Y, Z) diparkir berderet di petak 1–5. X di petak 2. W tidak bersebelahan dengan X. Y di petak bernomor lebih kecil dari Z. V di salah satu ujung. W tidak di ujung.";

// Selection A: choose 3 of Fajar, Gita, Hana, Irfan, Joko.
const pick3 = subsets(["Fajar", "Gita", "Hana", "Irfan", "Joko"], 3);
const has = (s: string[], x: string) => s.includes(x);
const selection = (s: string[]) => has(s, "Joko") && (!has(s, "Fajar") || has(s, "Gita")) && !(has(s, "Hana") && has(s, "Irfan"));
const SELECT = "Dari lima calon (Fajar, Gita, Hana, Irfan, Joko) akan dipilih tiga orang untuk tim. Joko harus dipilih. Jika Fajar dipilih, Gita juga dipilih. Hana dan Irfan tidak boleh dipilih bersama.";
const nTeams = pick3.filter(selection).length;

// Selection B: choose 3 of six.
const pick3b = subsets(["Ade", "Bima", "Candra", "Dian", "Eko", "Fani"], 3);
const committee = (s: string[]) =>
  !(has(s, "Ade") && has(s, "Bima")) && (!has(s, "Candra") || has(s, "Dian")) && (!has(s, "Eko") || has(s, "Fani")) && (has(s, "Bima") || has(s, "Fani"));
const COMMITTEE =
  "Panitia beranggotakan tiga orang dipilih dari Ade, Bima, Candra, Dian, Eko, dan Fani. Ade dan Bima tidak boleh dipilih bersama. Jika Candra dipilih, Dian juga dipilih. Jika Eko dipilih, Fani juga dipilih. Bima atau Fani (atau keduanya) harus dipilih.";
const team = (...xs: string[]) => xs;

// Who broke the printer? Exactly one liar. Key: Xena.
const printer = (c: string) => [c !== "Wawan", c === "Yudi", c !== "Yudi", c === "Xena" || c === "Wawan"].filter((t) => !t).length === 1;
// Who took the store key? Exactly one honest. Key: Ilham.
const storeKey = (c: string) => [c === "Hesti", c === "Jihan", c !== "Ilham", c !== "Jihan"].filter(Boolean).length === 1;
// Who left the AC on? Exactly one liar. Key: Made.
const acOn = (c: string) => [c === "Laras", c !== "Laras", c !== "Kurnia", c === "Made"].filter((t) => !t).length === 1;

// Matching: Lina/Maya/Nino × city × field.
type Match = { city: Record<string, string>; job: Record<string, string> };
const MN = ["Lina", "Maya", "Nino"];
const matchSpace: Match[] = perms(["Medan", "Makassar", "Malang"]).flatMap((c) =>
  perms(["keuangan", "hukum", "humas"]).map((j) => ({ city: Object.fromEntries(MN.map((x, i) => [x, c[i]])), job: Object.fromEntries(MN.map((x, i) => [x, j[i]])) }))
);
const matchRules = ({ city, job }: Match) =>
  city.Lina !== "Medan" && MN.every((x) => city[x] !== "Makassar" || job[x] === "hukum") && job.Nino === "humas" && city.Maya !== "Makassar" && city.Maya !== "Malang";
const MATCH =
  "Lina, Maya, dan Nino ditempatkan di tiga kota berbeda (Medan, Makassar, Malang) dan tiga bidang berbeda (keuangan, hukum, humas). Lina tidak di Medan. Pegawai yang di Makassar bekerja di bidang hukum. Nino bekerja di bidang humas. Maya tidak di Makassar dan tidak di Malang.";

// Round table: chairs 1–6 clockwise, Agus at 1.
const roundSpace = perms(["Bella", "Cahyo", "Desi", "Edo", "Fitri"]).map((o) => ["Agus", ...o]);
const seat = (o: string[], x: string) => o.indexOf(x); // 0..5
const nextTo = (o: string[], a: string, b: string) => [1, 5].includes((seat(o, a) - seat(o, b) + 6) % 6);
const round = (o: string[]) =>
  (seat(o, "Desi") - seat(o, "Agus") + 6) % 6 === 3 && seat(o, "Bella") === 1 && !nextTo(o, "Cahyo", "Bella") && nextTo(o, "Edo", "Desi") && !nextTo(o, "Edo", "Agus") && nextTo(o, "Cahyo", "Agus");
const ROUND =
  "Enam orang duduk mengelilingi meja bundar di kursi nomor 1–6 yang berurutan searah jarum jam. Agus di kursi 1 dan Bella di kursi 2. Desi duduk berhadapan dengan Agus. Cahyo tidak bersebelahan dengan Bella, tetapi bersebelahan dengan Agus. Edo bersebelahan dengan Desi, tetapi tidak bersebelahan dengan Agus.";

// Six seats in a row: A B F C D E or A B D C F E.
const six = perms(["Aldi", "Beni", "Citra", "Dina", "Erik", "Fira"]);
const sixRules = (o: string[]) => {
  const p = posOf(o);
  return p.Beni === p.Aldi + 1 && p.Citra === 4 && p.Dina !== 1 && p.Dina !== 6 && p.Erik > p.Citra && Math.abs(p.Fira - p.Citra) === 1;
};
const SIX = "Enam peserta (Aldi, Beni, Citra, Dina, Erik, Fira) duduk berderet di kursi 1–6. Beni tepat di sebelah kanan Aldi. Citra di kursi 4. Dina tidak di ujung. Erik di kursi bernomor lebih besar dari Citra. Fira bersebelahan dengan Citra.";

// Five offices on floors 1–5 (1 = bottom): A K P B H or A P K B H.
const offices = perms(["Arsip", "Bendahara", "Humas", "Kepegawaian", "Perencanaan"]);
const officeRules = (o: string[]) => {
  const p = posOf(o);
  return p.Arsip === 1 && p.Humas > p.Bendahara && Math.abs(p.Kepegawaian - p.Perencanaan) === 1 && p.Bendahara !== 2;
};
const OFFICES = "Lima bagian (Arsip, Bendahara, Humas, Kepegawaian, Perencanaan) menempati lantai 1–5 sebuah gedung, satu bagian per lantai (lantai 1 paling bawah). Arsip di lantai 1. Humas di lantai yang lebih tinggi dari Bendahara. Kepegawaian dan Perencanaan di lantai yang berdekatan. Bendahara tidak di lantai 2.";

// Ranking of branch sales: Pusat > Utara > Selatan > Barat > Timur.
const branches = perms(["Barat", "Pusat", "Selatan", "Timur", "Utara"]);
const branchRules = (o: string[]) => {
  const p = posOf(o);
  return p.Utara < p.Selatan && p.Timur > p.Barat && p.Barat > p.Selatan && p.Pusat === 1;
};
const BRANCH = "Penjualan lima kantor cabang: Utara lebih besar dari Selatan. Timur lebih kecil dari Barat. Barat lebih kecil dari Selatan. Pusat yang terbesar.";

// Guests queue: Oka Qori Puti Sasa Rio.
const guests = perms(["Oka", "Puti", "Qori", "Rio", "Sasa"]);
const guestRules = (o: string[]) => {
  const p = posOf(o);
  return p.Rio === 5 && p.Oka < p.Puti && p.Puti - p.Oka > 1 && p.Sasa === p.Rio - 1 && p.Qori !== 1;
};
const GUESTS = "Lima tamu (Oka, Puti, Qori, Rio, Sasa) mengantre. Rio paling belakang. Oka di depan Puti, tetapi tidak tepat di depannya. Sasa tepat di depan Rio. Qori bukan yang paling depan.";

export const CPNS_BAB6: CpnsBab = {
  title: "Bab 6: Verbal II — Penalaran Analitis",
  section: "TIU",
  lessons: [
    {
      title: "6.1 Posisi, Urutan, dan Jadwal",
      blocks: urutan,
      warmup: [
        solved(
          `${QUEUE} Siapa yang paling belakang?`,
          p4,
          queue,
          (o) => o[3],
          ["Budi", "Cici", "Dedi", "Tidak dapat ditentukan"],
          "Cici di posisi 1. Blok Budi–Ani di 2–3 atau 3–4. Jika di 2–3, Dedi terpaksa di 4, padahal ia tidak boleh paling belakang. Jadi Dedi 2, Budi 3, Ani 4.",
          ["Isi posisi Cici dulu.", "Budi dan Ani membentuk satu blok berurutan.", "Coba dua tempat untuk blok itu dan cek syarat Dedi."]
        ),
        solved(
          `${SHELF} Berkas di nomor 5 adalah …`,
          p5,
          shelf,
          (o) => o[4],
          ["P", "Q", "R", "S"],
          "S di 1 dan Q di 3. R tidak di ujung, jadi R di 2 atau 4. Jika R di 4, blok P–T tidak punya dua nomor berurutan yang kosong. Jadi R di 2 dan P–T di 4–5: S R Q P T.",
          ["Isi S dan Q dulu.", "Di mana blok P–T bisa masuk?", "R harus di nomor yang tersisa dan bukan ujung."]
        ),
        solved(
          `${SCHEDULE} Pelatihan pada hari Senin adalah …`,
          k5,
          schedule,
          (o) => o[0],
          ["K", "L", "M", "O"],
          "M Rabu. Blok N–O (N dulu) di Senin–Selasa atau Kamis–Jumat. Jika di Kamis–Jumat, K dan L mengisi Senin–Selasa dengan K lebih dulu, sehingga K hari Senin, padahal dilarang. Jadi N Senin, O Selasa, K Kamis, L Jumat.",
          ["Tempatkan M dulu.", "Blok N–O hanya bisa di awal atau akhir pekan.", "Uji blok di akhir pekan terhadap syarat K."]
        ),
        solved(
          `${HEIGHTS} Siapa yang paling tinggi?`,
          heights,
          heightRules,
          (o) => o[0],
          ["Sinta", "Rafi", "Vino", "Tidak dapat ditentukan"],
          "Rantainya Umi > Sinta > Rafi, lalu Tono dan Vino sama-sama lebih pendek dari Rafi. Yang paling tinggi pasti Umi, walaupun urutan Tono dan Vino tidak dapat ditentukan.",
          ["Tulis setiap perbandingan sebagai panah.", "Siapa yang tidak pernah lebih pendek dari siapa pun?"]
        ),
        solved(
          `${DESKS} Siapa yang duduk di meja 5?`,
          team5,
          desks,
          (o) => o[4],
          ["Fajar", "Hana", "Irfan", "Gita"],
          "Gita di 1, dan Fajar tidak di 2. Hana tidak di 2, jadi meja 2 diisi Irfan atau Joko. Joko harus di kanan Fajar, sehingga Joko tidak bisa di 2 (Fajar akan di 1). Maka Irfan di 2, Hana di 3 (bersebelahan), Fajar di 4, Joko di 5.",
          ["Gita sudah pasti; siapa yang bisa di meja 2?", "Fajar harus di kiri Joko.", "Hana dan Irfan harus bersebelahan."]
        ),
        mc(
          "Dalam soal penalaran analitis, pernyataan yang \"pasti benar\" adalah pernyataan yang …",
          "benar pada semua susunan yang memenuhi syarat",
          ["benar pada salah satu susunan yang memenuhi syarat", "paling sering muncul di pilihan jawaban", "tidak bertentangan dengan syarat pertama", "benar jika syarat terakhir diabaikan"],
          "Pasti benar berarti tidak ada satu pun susunan sah yang membuatnya salah. Jika hanya benar pada sebagian susunan, itu mungkin benar.",
          ["Bedakan 'pasti' dan 'mungkin'.", "Berapa banyak susunan yang harus membuatnya benar?"]
        ),
      ],
      check: [
        solved(`${QUEUE} Siapa yang berada di urutan kedua?`, p4, queue, (o) => o[1], ["Ani", "Budi", "Cici", "Tidak dapat ditentukan"], "Susunannya Cici, Dedi, Budi, Ani. Urutan kedua adalah Dedi."),
        solved(`${SHELF} Berkas yang tepat di sebelah kanan Q adalah …`, p5, shelf, (o) => o[3], ["R", "S", "T", "Tidak ada"], "Susunannya S R Q P T, jadi tepat di kanan Q ada P."),
        solved(
          `${SCHEDULE} Pelatihan L dilaksanakan pada hari …`,
          k5,
          schedule,
          (o) => day(o, "L"),
          ["Senin", "Selasa", "Rabu", "Kamis"],
          "N–O harus di Senin–Selasa (di akhir pekan, K terpaksa Senin). Kamis dan Jumat untuk K dan L dengan K lebih awal: L hari Jumat."
        ),
        solved(`${SCHEDULE} Pelatihan O dilaksanakan pada hari …`, k5, schedule, (o) => day(o, "O"), ["Senin", "Rabu", "Kamis", "Jumat"], "Susunannya N, O, M, K, L dari Senin sampai Jumat. O hari Selasa."),
        solved(`${HEIGHTS} Siapa yang berada di urutan ketiga dari yang tertinggi?`, heights, heightRules, (o) => o[2], ["Sinta", "Tono", "Vino", "Tidak dapat ditentukan"], "Umi > Sinta > Rafi, lalu Tono dan Vino di bawah Rafi. Urutan ketiga pasti Rafi."),
        mustBe(
          `${HEIGHTS} Pernyataan yang pasti benar adalah …`,
          heights,
          heightRules,
          [
            ["Umi lebih tinggi dari Vino", (o) => posOf(o).Umi < posOf(o).Vino],
            ["Tono yang paling pendek", (o) => o[4] === "Tono"],
            ["Vino yang paling pendek", (o) => o[4] === "Vino"],
            ["Tono lebih tinggi dari Vino", (o) => posOf(o).Tono < posOf(o).Vino],
            ["Sinta yang paling tinggi", (o) => o[0] === "Sinta"],
          ],
          "Umi > Sinta > Rafi > Vino, jadi Umi pasti lebih tinggi dari Vino. Tono dan Vino tidak pernah dibandingkan, sehingga siapa yang paling pendek tidak dapat dipastikan."
        ),
        solved(`${DESKS} Siapa yang duduk di meja 2?`, team5, desks, (o) => o[1], ["Fajar", "Hana", "Joko", "Gita"], "Fajar tidak di 2 (bersebelahan dengan Gita), Hana tidak di 2, dan Joko tidak di 2 karena harus di kanan Fajar. Maka Irfan di meja 2."),
        mustBe(
          `${DESKS} Pernyataan yang benar adalah …`,
          team5,
          desks,
          [
            ["Hana duduk di meja 3", (o) => posOf(o).Hana === 3],
            ["Fajar duduk di meja 3", (o) => posOf(o).Fajar === 3],
            ["Irfan duduk di sebelah Joko", (o) => Math.abs(posOf(o).Irfan - posOf(o).Joko) === 1],
            ["Joko duduk di meja 4", (o) => posOf(o).Joko === 4],
            ["Hana duduk di sebelah Gita", (o) => Math.abs(posOf(o).Hana - posOf(o).Gita) === 1],
          ],
          "Susunan yang memenuhi semua syarat hanya satu: Gita, Irfan, Hana, Fajar, Joko. Hana di meja 3."
        ),
        mc(
          "Syarat \"B tepat di sebelah kanan A\" pada deretan kursi berarti …",
          "B duduk langsung di kanan A tanpa ada orang di antaranya",
          ["B duduk di mana saja di kanan A", "A duduk langsung di kanan B", "A dan B duduk berhadapan", "ada tepat satu orang di antara A dan B"],
          "Kata 'tepat' berarti bersebelahan langsung."
        ),
        solved(
          "Empat rapat (Anggaran, Bidang, Cuti, Disiplin) diadakan berurutan dalam satu hari. Rapat Cuti bukan yang pertama dan bukan yang terakhir. Rapat Anggaran tepat sebelum rapat Disiplin. Rapat Bidang adalah yang terakhir. Rapat pertama adalah …",
          perms(["Anggaran", "Bidang", "Cuti", "Disiplin"]),
          (o) => {
            const p = posOf(o);
            return p.Cuti !== 1 && p.Cuti !== 4 && p.Disiplin === p.Anggaran + 1 && p.Bidang === 4;
          },
          (o) => o[0],
          ["Bidang", "Cuti", "Disiplin", "Tidak dapat ditentukan"],
          "Bidang ke-4. Blok Anggaran–Disiplin di 1–2 atau 2–3; jika di 2–3, Cuti terpaksa ke-1, padahal dilarang. Jadi Anggaran 1, Disiplin 2, Cuti 3."
        ),
        solved(`${PARKING} Kendaraan di petak 4 adalah …`, vz, parking, (o) => o[3], ["V", "X", "Y", "Z"], "W tidak di ujung (petak 1 dan 5) dan tidak di sebelah X (petak 1 dan 3). Satu-satunya petak untuk W adalah 4."),
        mustBe(
          `${PARKING} Pernyataan yang pasti benar adalah …`,
          vz,
          parking,
          [
            ["Y di petak bernomor lebih kecil dari W", (o) => posOf(o).Y < posOf(o).W],
            ["V di petak 1", (o) => posOf(o).V === 1],
            ["Z di petak 5", (o) => posOf(o).Z === 5],
            ["Y di petak 3", (o) => posOf(o).Y === 3],
            ["V bersebelahan dengan W", (o) => Math.abs(posOf(o).V - posOf(o).W) === 1],
          ],
          "W di petak 4. Dua susunan mungkin: V X Y W Z atau Y X Z W V. Pada keduanya Y berada di kiri W; pernyataan lain hanya benar pada salah satunya."
        ),
        solved(
          "Nilai ujian: Eka lebih tinggi dari Feri. Gina lebih rendah dari Feri. Hadi lebih tinggi dari Eka. Indah lebih rendah dari Gina. Siapa yang berada di urutan tengah?",
          perms(["Eka", "Feri", "Gina", "Hadi", "Indah"]),
          (o) => {
            const p = posOf(o);
            return p.Eka < p.Feri && p.Gina > p.Feri && p.Hadi < p.Eka && p.Indah > p.Gina;
          },
          (o) => o[2],
          ["Eka", "Gina", "Hadi", "Indah"],
          "Rantainya Hadi > Eka > Feri > Gina > Indah. Urutan tengah (ketiga) adalah Feri."
        ),
        solved(
          "Empat pegawai (Kiki, Lusi, Mira, Nina) mendapat jadwal piket Senin sampai Kamis, satu orang per hari. Lusi piket sehari setelah Kiki. Mira tidak piket hari Senin. Nina piket hari Kamis. Siapa yang piket hari Senin?",
          perms(["Kiki", "Lusi", "Mira", "Nina"]),
          (o) => {
            const p = posOf(o);
            return p.Lusi === p.Kiki + 1 && p.Mira !== 1 && p.Nina === 4;
          },
          (o) => o[0],
          ["Lusi", "Mira", "Nina", "Tidak dapat ditentukan"],
          "Nina Kamis. Senin bukan Mira dan bukan Lusi (Lusi setelah Kiki), jadi Senin Kiki, Selasa Lusi, Rabu Mira."
        ),
        mc(
          "Pernyataan yang \"mungkin benar\" dalam soal penalaran analitis adalah pernyataan yang …",
          "benar pada sedikitnya satu susunan yang memenuhi syarat",
          ["benar pada semua susunan yang memenuhi syarat", "tidak benar pada susunan mana pun", "hanya benar jika satu syarat dihapus", "selalu menjadi kunci jawaban"],
          "Mungkin benar cukup benar pada satu susunan sah. Pasti benar harus benar pada semuanya."
        ),
      ],
      checkMinutes: 15,
    },
    {
      title: "6.2 Aturan Pemilihan dan Siapa yang Berbohong",
      blocks: logis,
      warmup: [
        mustBe(
          `${SELECT} Pernyataan yang pasti benar adalah …`,
          pick3,
          selection,
          [
            ["Gita ada di tim", (s) => has(s, "Gita")],
            ["Fajar ada di tim", (s) => has(s, "Fajar")],
            ["Hana ada di tim", (s) => has(s, "Hana")],
            ["Irfan tidak ada di tim", (s) => !has(s, "Irfan")],
            ["Fajar tidak ada di tim", (s) => !has(s, "Fajar")],
          ],
          "Joko pasti ada, tersisa dua kursi. Jika Gita tidak dipilih, Fajar juga tidak boleh dipilih (kontraposisi), sehingga dua kursi harus diisi Hana dan Irfan, padahal keduanya dilarang bersama. Jadi Gita selalu ada.",
          ["Isi Joko dulu; tersisa dua kursi.", "Apa yang terjadi jika Gita tidak dipilih?", "Ingat: tanpa Gita, Fajar juga tidak boleh."]
        ),
        solved(
          `${SELECT} Jika Fajar dipilih, siapa dua anggota lainnya?`,
          pick3.filter((s) => has(s, "Fajar")),
          selection,
          (s) => s.filter((x) => x !== "Fajar").sort().join(" dan "),
          ["Gita dan Hana", "Hana dan Joko", "Irfan dan Joko", "Gita dan Irfan"],
          "Fajar dipilih → Gita dipilih. Joko wajib. Tiga kursi sudah penuh: Fajar, Gita, Joko.",
          ["Aturan apa yang aktif jika Fajar dipilih?", "Ingat juga orang yang wajib dipilih."]
        ),
        solved(
          "Printer kantor rusak, dan pelakunya salah satu dari Wawan, Xena, Yudi, atau Zaki. Wawan: \"Bukan saya.\" Xena: \"Yudi pelakunya.\" Yudi: \"Xena berbohong.\" Zaki: \"Pelakunya Xena atau Wawan.\" Jika hanya satu orang yang berbohong, siapa pelakunya?",
          ["Wawan", "Xena", "Yudi", "Zaki"],
          printer,
          (c) => c,
          ["Wawan", "Yudi", "Zaki", "Tidak dapat ditentukan"],
          "Xena dan Yudi saling bertentangan, jadi salah satunya pembohong dan Wawan serta Zaki jujur. Zaki jujur: pelakunya Xena atau Wawan. Wawan jujur: bukan Wawan. Jadi Xena pelakunya (dan Xena yang berbohong).",
          ["Cari dua pernyataan yang saling bertentangan.", "Jika salah satunya pasti bohong, siapa yang pasti jujur?", "Gabungkan pernyataan dua orang yang jujur itu."]
        ),
        mc(
          "Aturan \"Jika Rudi ikut, Sari juga ikut\" setara dengan …",
          "Jika Sari tidak ikut, Rudi tidak ikut",
          ["Jika Sari ikut, Rudi ikut", "Jika Rudi tidak ikut, Sari tidak ikut", "Rudi dan Sari selalu ikut bersama", "Rudi dan Sari tidak boleh ikut bersama"],
          "Kontraposisi: jika tidak q maka tidak p. Sari boleh ikut tanpa Rudi.",
          ["Gunakan kontraposisi.", "Ingat: Sari boleh ikut sendiri."]
        ),
        oneValid(
          `${COMMITTEE} Susunan panitia yang memenuhi semua aturan adalah …`,
          [
            ["Bima, Dian, dan Fani", team("Bima", "Dian", "Fani")],
            ["Ade, Bima, dan Fani", team("Ade", "Bima", "Fani")],
            ["Candra, Eko, dan Fani", team("Candra", "Eko", "Fani")],
            ["Ade, Candra, dan Dian", team("Ade", "Candra", "Dian")],
            ["Bima, Dian, dan Eko", team("Bima", "Dian", "Eko")],
          ],
          committee,
          "Ade bersama Bima dilarang. Candra tanpa Dian dilarang. Ade, Candra, Dian tidak memuat Bima maupun Fani. Eko tanpa Fani dilarang. Hanya Bima, Dian, Fani yang lolos semua aturan.",
          ["Periksa tiap pilihan terhadap satu aturan dulu.", "Coret yang melanggar, lanjutkan ke aturan berikutnya."]
        ),
        mc(
          "Dua orang memberi pernyataan yang saling bertentangan, dan diketahui hanya satu orang dari seluruh kelompok yang berbohong. Kesimpulan yang tepat adalah …",
          "pembohongnya salah satu dari kedua orang itu, dan semua orang lain jujur",
          ["keduanya berbohong", "keduanya jujur", "pembohongnya pasti orang ketiga", "tidak ada yang bisa disimpulkan"],
          "Dua pernyataan yang bertentangan tidak mungkin sama-sama benar, sehingga salah satunya bohong. Karena pembohong hanya satu, sisanya jujur.",
          ["Bisakah dua pernyataan yang bertentangan sama-sama benar?", "Berapa pembohong yang diizinkan soal?"]
        ),
      ],
      check: [
        solved(
          `${SELECT} Jika Hana dipilih, siapa dua anggota lainnya?`,
          pick3.filter((s) => has(s, "Hana")),
          selection,
          (s) => s.filter((x) => x !== "Hana").sort().join(" dan "),
          ["Fajar dan Joko", "Irfan dan Joko", "Fajar dan Gita", "Gita dan Irfan"],
          "Hana dipilih → Irfan tidak. Joko wajib. Kursi terakhir: Fajar tidak bisa (butuh Gita, kursi habis), jadi Gita."
        ),
        mc(
          `${SELECT} Berapa banyak susunan tim yang mungkin?`,
          String(nTeams),
          ["1", "2", "4", "5"].filter((x) => x !== String(nTeams)).concat(["6"]).slice(0, 4) as [string, string, string, string],
          "Susunan yang mungkin: Fajar–Gita–Joko, Gita–Hana–Joko, dan Gita–Irfan–Joko. Ada 3 susunan."
        ),
        solved(
          `${COMMITTEE} Jika Fani tidak dipilih, susunan panitianya adalah …`,
          pick3b.filter((s) => !has(s, "Fani")),
          committee,
          (s) => s.join(", ").replace(/, ([^,]+)$/, ", dan $1"),
          ["Ade, Candra, dan Dian", "Bima, Dian, dan Eko", "Bima, Candra, dan Eko", "Ade, Dian, dan Eko"],
          "Tanpa Fani, Bima wajib dipilih dan Eko tidak boleh. Ade tidak boleh bersama Bima. Tersisa Candra dan Dian untuk dua kursi, dan keduanya memang boleh bersama: Bima, Candra, Dian."
        ),
        mustBe(
          `${COMMITTEE} Jika Candra dipilih, pernyataan yang pasti benar adalah …`,
          pick3b.filter((s) => has(s, "Candra")),
          committee,
          [
            ["Dian dipilih", (s) => has(s, "Dian")],
            ["Bima dipilih", (s) => has(s, "Bima")],
            ["Fani dipilih", (s) => has(s, "Fani")],
            ["Ade dipilih", (s) => has(s, "Ade")],
            ["Eko dipilih", (s) => has(s, "Eko")],
          ],
          "Candra dipilih → Dian dipilih. Kursi ketiga bisa Bima atau Fani, sehingga hanya Dian yang pasti."
        ),
        mustBe(
          `${COMMITTEE} Jika Ade dipilih, pernyataan yang pasti benar adalah …`,
          pick3b.filter((s) => has(s, "Ade")),
          committee,
          [
            ["Fani dipilih", (s) => has(s, "Fani")],
            ["Dian dipilih", (s) => has(s, "Dian")],
            ["Eko dipilih", (s) => has(s, "Eko")],
            ["Bima dipilih", (s) => has(s, "Bima")],
            ["Candra dipilih", (s) => has(s, "Candra")],
          ],
          "Ade dipilih → Bima tidak, sehingga Fani wajib. Kursi ketiga bisa Dian atau Eko (Candra butuh Dian, dan kursinya tidak cukup)."
        ),
        mustBe(
          `${COMMITTEE} Jika Dian tidak dipilih, pernyataan yang pasti benar adalah …`,
          pick3b.filter((s) => !has(s, "Dian")),
          committee,
          [
            ["Eko dan Fani dipilih", (s) => has(s, "Eko") && has(s, "Fani")],
            ["Ade dipilih", (s) => has(s, "Ade")],
            ["Bima dipilih", (s) => has(s, "Bima")],
            ["Candra dipilih", (s) => has(s, "Candra")],
            ["Ade dan Bima dipilih", (s) => has(s, "Ade") && has(s, "Bima")],
          ],
          "Tanpa Dian, Candra tidak boleh dipilih. Tersisa Ade, Bima, Eko, Fani untuk tiga kursi, tanpa Ade bersama Bima: jadi Eko dan Fani pasti ada, ditambah Ade atau Bima."
        ),
        solved(
          "Kunci gudang hilang, dan yang mengambilnya salah satu dari Gilang, Hesti, Ilham, atau Jihan. Gilang: \"Hesti yang mengambil.\" Hesti: \"Jihan yang mengambil.\" Ilham: \"Bukan saya.\" Jihan: \"Hesti berbohong.\" Jika hanya satu orang yang jujur, siapa yang mengambil kunci?",
          ["Gilang", "Hesti", "Ilham", "Jihan"],
          storeKey,
          (c) => c,
          ["Gilang", "Hesti", "Jihan", "Tidak dapat ditentukan"],
          "Hesti dan Jihan saling bertentangan, jadi tepat satu dari mereka jujur. Karena yang jujur hanya satu, Gilang dan Ilham berbohong. Ilham berbohong: pelakunya Ilham. Periksa: Gilang salah, Hesti salah, Jihan benar — tepat satu yang jujur."
        ),
        solved(
          `${MATCH} Siapa yang ditempatkan di Medan?`,
          matchSpace,
          matchRules,
          (m) => MN.find((x) => m.city[x] === "Medan")!,
          ["Lina", "Nino", "Tidak ada", "Tidak dapat ditentukan"],
          "Nino di humas, jadi bukan di Makassar (Makassar = hukum). Maya juga bukan di Makassar, sehingga Lina di Makassar (bidang hukum). Maya tidak di Malang, jadi Maya di Medan dan Nino di Malang."
        ),
        solved(
          `${MATCH} Bidang yang dipegang Maya adalah …`,
          matchSpace,
          matchRules,
          (m) => m.job.Maya,
          ["hukum", "humas", "perencanaan", "Tidak dapat ditentukan"],
          "Lina di Makassar dengan bidang hukum, Nino di humas, jadi Maya di bidang keuangan."
        ),
        solved(
          `${ROUND} Siapa yang duduk di kursi 6?`,
          roundSpace,
          round,
          (o) => o[5],
          ["Desi", "Edo", "Fitri", "Bella"],
          "Desi berhadapan dengan Agus, jadi di kursi 4. Cahyo bersebelahan dengan Agus (kursi 2 atau 6); kursi 2 sudah Bella, jadi Cahyo di kursi 6 (dan memang tidak bersebelahan dengan Bella)."
        ),
        mustBe(
          `${ROUND} Pernyataan yang pasti benar adalah …`,
          roundSpace,
          round,
          [
            ["Edo dan Fitri duduk di kursi 3 dan 5", (o) => [2, 4].includes(seat(o, "Edo")) && [2, 4].includes(seat(o, "Fitri"))],
            ["Edo di kursi 3", (o) => seat(o, "Edo") === 2],
            ["Fitri di kursi 5", (o) => seat(o, "Fitri") === 4],
            ["Fitri bersebelahan dengan Agus", (o) => nextTo(o, "Fitri", "Agus")],
            ["Cahyo berhadapan dengan Bella", (o) => (seat(o, "Cahyo") - seat(o, "Bella") + 6) % 6 === 3],
          ],
          "Agus 1, Bella 2, Desi 4, Cahyo 6. Kursi 3 dan 5 untuk Edo dan Fitri; Edo bersebelahan dengan Desi di kedua kursi itu, jadi urutan mereka tidak dapat dipastikan."
        ),
        mc(
          "Aturan: jika proposal A disetujui, proposal B juga disetujui. Diketahui proposal B tidak disetujui. Kesimpulannya …",
          "proposal A tidak disetujui",
          ["proposal A disetujui", "proposal A dan B sama-sama disetujui", "proposal A ditunda", "Tidak dapat ditarik kesimpulan"],
          "Modus tollens: jika A maka B; tidak B; maka tidak A."
        ),
        solved(`${GUESTS} Siapa yang paling depan?`, guests, guestRules, (o) => o[0], ["Puti", "Qori", "Rio", "Sasa"], "Rio 5 dan Sasa 4. Oka, Puti, Qori di 1–3; Qori bukan 1; Oka di depan Puti tapi tidak tepat di depannya, jadi Oka 1 dan Puti 3, Qori 2."),
        oneValid(
          `${SELECT} Susunan tim yang memenuhi semua aturan adalah …`,
          [
            ["Gita, Irfan, dan Joko", team("Gita", "Irfan", "Joko")],
            ["Fajar, Hana, dan Joko", team("Fajar", "Hana", "Joko")],
            ["Hana, Irfan, dan Joko", team("Hana", "Irfan", "Joko")],
            ["Fajar, Gita, dan Hana", team("Fajar", "Gita", "Hana")],
            ["Gita, Hana, dan Irfan", team("Gita", "Hana", "Irfan")],
          ],
          selection,
          "Fajar tanpa Gita dilarang; Hana bersama Irfan dilarang; Joko wajib ada. Hanya Gita, Irfan, Joko yang lolos."
        ),
        mc(
          "Dalam soal 'tepat satu orang berbohong', langkah pertama yang paling efisien adalah …",
          "mencari dua pernyataan yang saling bertentangan",
          ["menganggap orang pertama berbohong", "menghitung jumlah orang", "memilih jawaban yang paling sering disebut", "mengabaikan pernyataan yang menyebut nama sendiri"],
          "Dua pernyataan yang bertentangan pasti memuat satu pembohong, sehingga semua orang lain langsung diketahui jujur."
        ),
      ],
      checkMinutes: 15,
    },
  ],
  tests: [
    {
      title: "Ujian Bab 6 — Penalaran Analitis",
      minutes: 25,
      maxAttempts: 2,
      questions: tag("TIU", [
        solved(`${SIX} Siapa yang duduk di kursi 6?`, six, sixRules, (o) => o[5], ["Dina", "Fira", "Citra", "Tidak dapat ditentukan"], "Erik di kursi 5 atau 6. Blok Aldi–Beni hanya muat di 1–2 (kursi 3–4 terhalang Citra). Fira di 3 atau 5, Dina tidak di ujung. Pada semua susunan sah, kursi 6 diisi Erik."),
        solved(`${SIX} Siapa yang duduk di kursi 2?`, six, sixRules, (o) => o[1], ["Aldi", "Citra", "Dina", "Fira"], "Blok Aldi–Beni hanya muat di kursi 1–2, jadi Beni di kursi 2."),
        mustBe(
          `${SIX} Pernyataan yang pasti benar adalah …`,
          six,
          sixRules,
          [
            ["Dina bersebelahan dengan Citra", (o) => Math.abs(posOf(o).Dina - posOf(o).Citra) === 1],
            ["Fira di kursi 3", (o) => posOf(o).Fira === 3],
            ["Dina di kursi 5", (o) => posOf(o).Dina === 5],
            ["Fira bersebelahan dengan Erik", (o) => Math.abs(posOf(o).Fira - posOf(o).Erik) === 1],
            ["Beni bersebelahan dengan Citra", (o) => Math.abs(posOf(o).Beni - posOf(o).Citra) === 1],
          ],
          "Dua susunan: Aldi, Beni, Fira, Citra, Dina, Erik atau Aldi, Beni, Dina, Citra, Fira, Erik. Dina dan Fira mengapit Citra, jadi Dina selalu bersebelahan dengan Citra."
        ),
        solved(`${OFFICES} Bendahara berada di lantai …`, offices, officeRules, (o) => `lantai ${posOf(o).Bendahara}`, ["lantai 2", "lantai 3", "lantai 5", "lantai 1"], "Bendahara bukan lantai 1 atau 2. Jika di lantai 3, Humas di 4 atau 5 dan dua lantai sisanya tidak berdekatan. Jadi Bendahara di lantai 4, Humas di 5, dan Kepegawaian–Perencanaan di 2–3."),
        solved(`${OFFICES} Humas berada di lantai …`, offices, officeRules, (o) => `lantai ${posOf(o).Humas}`, ["lantai 2", "lantai 3", "lantai 4", "lantai 1"], "Bendahara di lantai 4, dan Humas harus lebih tinggi: lantai 5."),
        mustBe(
          `${OFFICES} Pernyataan yang pasti benar adalah …`,
          offices,
          officeRules,
          [
            ["Kepegawaian berada di bawah Bendahara", (o) => posOf(o).Kepegawaian < posOf(o).Bendahara],
            ["Kepegawaian di lantai 2", (o) => posOf(o).Kepegawaian === 2],
            ["Perencanaan di lantai 3", (o) => posOf(o).Perencanaan === 3],
            ["Arsip bersebelahan lantai dengan Perencanaan", (o) => Math.abs(posOf(o).Arsip - posOf(o).Perencanaan) === 1],
            ["Humas berada di bawah Bendahara", (o) => posOf(o).Humas < posOf(o).Bendahara],
          ],
          "Kepegawaian dan Perencanaan menempati lantai 2–3 dalam urutan yang tidak dapat dipastikan, tetapi keduanya pasti di bawah Bendahara (lantai 4)."
        ),
        mc(
          `${SELECT} Berapa banyak susunan tim yang memenuhi semua aturan?`,
          String(nTeams),
          ["2", "4", "5", "6"].filter((x) => x !== String(nTeams)).slice(0, 4) as [string, string, string, string],
          "Gita selalu ada bersama Joko; kursi ketiga bisa Fajar, Hana, atau Irfan. Jadi ada 3 susunan."
        ),
        mustBe(
          `${COMMITTEE} Jika Eko dipilih, pernyataan yang pasti benar adalah …`,
          pick3b.filter((s) => has(s, "Eko")),
          committee,
          [
            ["Fani dipilih", (s) => has(s, "Fani")],
            ["Ade dipilih", (s) => has(s, "Ade")],
            ["Dian dipilih", (s) => has(s, "Dian")],
            ["Bima dipilih", (s) => has(s, "Bima")],
            ["Candra dipilih", (s) => has(s, "Candra")],
          ],
          "Eko dipilih → Fani dipilih. Kursi ketiga bisa Ade, Bima, atau Dian; Candra tidak mungkin karena butuh Dian."
        ),
        solved(
          `${COMMITTEE} Jika Ade dan Dian dipilih, anggota ketiga adalah …`,
          pick3b.filter((s) => has(s, "Ade") && has(s, "Dian")),
          committee,
          (s) => s.find((x) => x !== "Ade" && x !== "Dian")!,
          ["Bima", "Candra", "Eko", "Tidak dapat ditentukan"],
          "Ade dipilih → Bima tidak, sehingga Fani wajib. Kursi ketiga adalah Fani."
        ),
        oneValid(
          `${COMMITTEE} Pasangan yang dapat dipilih bersama dalam satu panitia adalah …`,
          [
            ["Candra dan Fani", team("Candra", "Dian", "Fani")],
            ["Ade dan Bima", team("Ade", "Bima", "Dian")],
            ["Candra dan Eko", team("Candra", "Eko", "Dian")],
            ["Ade dan Candra", team("Ade", "Candra", "Dian")],
            ["Bima dan Eko tanpa Fani", team("Bima", "Eko", "Dian")],
          ],
          committee,
          "Candra dan Fani bisa bersama Dian (Candra–Dian–Fani). Ade–Bima dilarang; Candra–Eko butuh Dian dan Fani sekaligus (empat orang); Ade–Candra butuh Dian dan Fani; Eko tanpa Fani dilarang."
        ),
        solved(
          "AC ruang rapat dibiarkan menyala semalaman oleh salah satu dari Kurnia, Laras, Made, atau Nanda. Kurnia: \"Laras pelakunya.\" Laras: \"Bukan saya.\" Made: \"Bukan Kurnia.\" Nanda: \"Made pelakunya.\" Jika hanya satu orang yang berbohong, siapa pelakunya?",
          ["Kurnia", "Laras", "Made", "Nanda"],
          acOn,
          (c) => c,
          ["Kurnia", "Laras", "Nanda", "Tidak dapat ditentukan"],
          "Kurnia dan Laras saling bertentangan, jadi salah satunya bohong dan Made serta Nanda jujur. Nanda jujur: Made pelakunya. Periksa: Kurnia salah, yang lain benar — tepat satu pembohong."
        ),
        solved(`${MATCH} Nino ditempatkan di kota …`, matchSpace, matchRules, (m) => m.city.Nino, ["Medan", "Makassar", "Jakarta", "Tidak dapat ditentukan"], "Lina di Makassar, Maya di Medan, jadi Nino di Malang."),
        solved(`${MATCH} Pegawai yang bekerja di bidang hukum adalah …`, matchSpace, matchRules, (m) => MN.find((x) => m.job[x] === "hukum")!, ["Maya", "Nino", "Tidak ada", "Tidak dapat ditentukan"], "Yang di Makassar bekerja di bidang hukum, dan yang di Makassar adalah Lina."),
        solved(`${BRANCH} Cabang dengan penjualan terbesar keempat adalah …`, branches, branchRules, (o) => o[3], ["Utara", "Selatan", "Timur", "Pusat"], "Pusat > Utara > Selatan > Barat > Timur. Urutan keempat adalah Barat."),
        solved(`${BRANCH} Cabang dengan penjualan terkecil adalah …`, branches, branchRules, (o) => o[4], ["Barat", "Selatan", "Utara", "Tidak dapat ditentukan"], "Rantainya Pusat > Utara > Selatan > Barat > Timur, jadi yang terkecil Timur."),
        solved(
          `${HEIGHTS} Jika diketahui pula Vino lebih tinggi dari Tono, siapa yang paling pendek?`,
          heights.filter((o) => posOf(o).Vino < posOf(o).Tono),
          heightRules,
          (o) => o[4],
          ["Vino", "Rafi", "Umi", "Tidak dapat ditentukan"],
          "Dengan tambahan itu rantainya lengkap: Umi > Sinta > Rafi > Vino > Tono. Yang paling pendek Tono."
        ),
        solved(`${GUESTS} Siapa yang berada di urutan ketiga?`, guests, guestRules, (o) => o[2], ["Oka", "Qori", "Rio", "Sasa"], "Susunannya Oka, Qori, Puti, Sasa, Rio. Urutan ketiga Puti."),
        solved(`${GUESTS} Siapa yang tepat di belakang Oka?`, guests, guestRules, (o) => o[1], ["Puti", "Rio", "Sasa", "Tidak ada"], "Susunannya Oka, Qori, Puti, Sasa, Rio. Tepat di belakang Oka adalah Qori."),
        solved(`${SCHEDULE} Pelatihan pada hari Kamis adalah …`, k5, schedule, (o) => o[3], ["L", "M", "N", "O"], "Susunannya N, O, M, K, L. Kamis: K."),
        mustBe(
          `${PARKING} Pernyataan yang pasti benar tentang kendaraan X adalah …`,
          vz,
          parking,
          [
            ["X bersebelahan dengan Y", (o) => Math.abs(posOf(o).X - posOf(o).Y) === 1],
            ["X bersebelahan dengan V", (o) => Math.abs(posOf(o).X - posOf(o).V) === 1],
            ["X bersebelahan dengan Z", (o) => Math.abs(posOf(o).X - posOf(o).Z) === 1],
            ["X bersebelahan dengan W", (o) => Math.abs(posOf(o).X - posOf(o).W) === 1],
            ["Y di petak 1", (o) => posOf(o).Y === 1],
          ],
          "Dua susunan: V X Y W Z atau Y X Z W V. X selalu bersebelahan dengan Y; tetangga X yang lain bisa V atau Z."
        ),
        solved(`${DESKS} Siapa yang duduk tepat di sebelah kanan Hana?`, team5, desks, (o) => o[posOf(o).Hana], ["Irfan", "Joko", "Gita", "Tidak ada"], "Susunannya Gita, Irfan, Hana, Fajar, Joko. Tepat di kanan Hana adalah Fajar."),
        solved(
          "Tiga laporan (Kinerja, Keuangan, Aset) harus diserahkan pada tiga hari berurutan, satu per hari. Laporan Aset tidak diserahkan pertama. Laporan Keuangan diserahkan sebelum laporan Kinerja. Laporan Kinerja tidak diserahkan terakhir. Laporan yang diserahkan pertama adalah …",
          perms(["Kinerja", "Keuangan", "Aset"]),
          (o) => {
            const p = posOf(o);
            return p.Aset !== 1 && p.Keuangan < p.Kinerja && p.Kinerja !== 3;
          },
          (o) => o[0],
          ["Kinerja", "Aset", "Laporan tahunan", "Tidak dapat ditentukan"],
          "Kinerja bukan terakhir dan harus setelah Keuangan, jadi Keuangan 1 dan Kinerja 2; Aset 3."
        ),
        mc(
          "Aturan \"X dan Y tidak boleh dipilih bersama\" berarti …",
          "paling banyak satu dari X dan Y yang dipilih",
          ["X dan Y harus dipilih salah satu", "jika X dipilih, Y harus dipilih", "X dan Y tidak boleh dipilih sama sekali", "X harus dipilih sebelum Y"],
          "Aturan itu hanya melarang keduanya bersamaan; boleh memilih salah satu atau tidak keduanya."
        ),
        mc(
          "Syarat \"A dan B tidak bersebelahan\" pada deretan kursi berarti …",
          "ada sedikitnya satu kursi di antara A dan B",
          ["A dan B duduk berhadapan", "A duduk di kanan B", "A dan B duduk di ujung yang berbeda", "tepat ada satu kursi di antara A dan B"],
          "Tidak bersebelahan berarti tidak berdampingan langsung; jumlah kursi di antaranya boleh satu atau lebih."
        ),
        mc(
          "Dalam soal pemilihan, aturan \"jika P dipilih, Q dipilih\" dilanggar oleh susunan …",
          "P dipilih tetapi Q tidak",
          ["Q dipilih tetapi P tidak", "P dan Q sama-sama dipilih", "P dan Q sama-sama tidak dipilih", "Q dipilih lebih dulu dari P"],
          "Implikasi hanya salah jika sebabnya terjadi dan akibatnya tidak."
        ),
      ]),
    },
  ],
};
