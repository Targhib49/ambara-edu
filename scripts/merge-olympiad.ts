/**
 * Merges "Persiapan Kompetisi Matematika SMP — Kelas 7" into "Persiapan
 * Olimpiade Matematika SMP" (Targhib, 2026-12-10; the structure is in
 * docs/olympiad-merge-proposal.md). Everything is MOVED, never recreated, so
 * submissions, practice progress, lesson progress and timed sessions stay on
 * the same rows.
 *
 *   npx tsx scripts/merge-olympiad.ts plan    read-only: prints every move, rename and restyle
 *   npx tsx scripts/merge-olympiad.ts apply   backs up the rows to backups/, then does it in one transaction
 *
 * What apply does:
 *   Bagian 1 Fondasi (new chapters Bab 1–6): the Kelas 7 topic lessons and their
 *     chapter-level Latihan sets, plus the three Jalur Bertingkat level lessons of
 *     each olympiad topic WITH every quiz attached to them (a lesson quiz carries
 *     its own chapterId, so it is moved explicitly).
 *   Bagian 2 Pendalaman (Bab 7–10): the existing olympiad chapters, renamed, now
 *     holding only the MS²C sessions and the closing tests.
 *   Bab 11: the Kelas 7 "Simulasi Kompetisi" chapter, moved whole.
 *   Renames: Langkah demi Langkah → Pemanasan, Latihan — Sesi → Uji pemahaman,
 *     Try Out Penyisihan → Ujian Bab N, Simulasi Babak Final → Ujian Tantangan Bab N,
 *     Latihan Penguasaan → Latihan Terpadu. The level Latihan sets become MASTERY
 *     (Playground); the Pemanasan become WARMUP and the sesi sets CHECK if not already.
 *   The Kelas 7 course: everyone enrolled there is enrolled in the target, and
 *     the emptied course is set to ARCHIVED.
 *
 * Not done here (later, once the new Uji pemahaman quizzes are live): archiving
 * Uji Naik Level / Uji Tuntas and the REVIEW sets, and rewriting the level
 * intros that point at them.
 *
 * Refuses to run when a row it expects is missing or the merge already ran.
 * Nothing is deleted. For the live site (only with Targhib's OK):
 *   npm run prod -- npx tsx scripts/merge-olympiad.ts plan
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient, type QuizStyle } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const TARGET = "Persiapan Olimpiade Matematika SMP";
const SOURCE = "Persiapan Kompetisi Matematika SMP — Kelas 7";
const DESCRIPTION =
  "Persiapan kompetisi dan olimpiade matematika SMP dalam dua bagian. Fondasi: materi kompetisi kelas 7 dan jalur bertingkat per topik. Pendalaman: aljabar, teori bilangan, kombinatorika, dan geometri tingkat olimpiade, termasuk soal uraian yang dinilai dari prosesnya. Ditutup dengan simulasi kompetisi dan ujian akhir.";

/** Bagian 1: new chapters, filled from Kelas 7 chapters (by title) and olympiad level lessons (by olympiad chapter title). */
const FONDASI: { title: string; komp7: string[]; levelsFrom?: string }[] = [
  { title: "Bab 1: Berhitung Cerdas", komp7: ["Operasi Hitung Bilangan", "Alphametics / Cryptarithm"] },
  { title: "Bab 2: Soal Cerita dan Aritmetika Terapan", komp7: ["Pemecahan Masalah (Aplikasi)", "Aritmatika Sosial", "Rasio dan Perbandingan", "Jarak, Kecepatan, dan Waktu"] },
  { title: "Bab 3: Aljabar Dasar", komp7: ["Operasi Hitung Bentuk Aljabar", "Pertidaksamaan (Bilangan Rasional)"], levelsFrom: "Aljabar" },
  { title: "Bab 4: Teori Bilangan Dasar", komp7: ["Keterbagian Bilangan Bulat", "Pasangan Bilangan Bulat"], levelsFrom: "Teori Bilangan" },
  { title: "Bab 5: Kombinatorika Dasar", komp7: [], levelsFrom: "Kombinatorika" },
  { title: "Bab 6: Geometri Dasar", komp7: ["Luas Bangun Datar yang Beririsan", "Luas Arsiran Segiempat"], levelsFrom: "Geometri" },
];
/** Bagian 2: the existing olympiad chapters, renamed. */
const PENDALAMAN: { from: string; title: string; n: number; topic: string }[] = [
  { from: "Aljabar", title: "Bab 7: Aljabar Olimpiade", n: 7, topic: "Aljabar Olimpiade" },
  { from: "Teori Bilangan", title: "Bab 8: Teori Bilangan Olimpiade", n: 8, topic: "Teori Bilangan Olimpiade" },
  { from: "Kombinatorika", title: "Bab 9: Kombinatorika Olimpiade", n: 9, topic: "Kombinatorika Olimpiade" },
  { from: "Geometri", title: "Bab 10: Geometri Olimpiade", n: 10, topic: "Geometri Olimpiade" },
];
const SIMULASI = { from: "Simulasi Kompetisi", title: "Bab 11: Simulasi Kompetisi" };

const LEVEL = /^Level [123]: /;
const MATERI = /^Materi Bab \d+: /;

const mode = process.argv[2];
if (mode !== "plan" && mode !== "apply") {
  console.error("usage: npx tsx scripts/merge-olympiad.ts plan|apply");
  process.exit(1);
}
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

const courseQuery = (title: string) =>
  db.course.findFirst({
    where: { title },
    include: {
      enrollments: { select: { studentId: true, source: true } },
      chapters: {
        orderBy: { order: "asc" },
        include: {
          lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } },
          quizzes: { orderBy: { createdAt: "asc" }, select: { id: true, title: true, style: true, lessonId: true, createdAt: true, _count: { select: { submissions: true } } } },
        },
      },
    },
  });
type Course = NonNullable<Awaited<ReturnType<typeof courseQuery>>>;
type Chapter = Course["chapters"][number];

type LessonMove = { id: string; title: string; newTitle: string; toChapter: string; order: number };
type QuizChange = { id: string; title: string; newTitle: string; style: QuizStyle; newStyle: QuizStyle; toChapter: string; subs: number };

(async () => {
  const target = await courseQuery(TARGET);
  const source = await courseQuery(SOURCE);
  const problems: string[] = [];
  if (!target) problems.push(`no course titled "${TARGET}"`);
  if (!source) problems.push(`no course titled "${SOURCE}"`);
  if (!target || !source) return fail(problems);
  if (target.chapters.some((c) => /^Bab \d+: /.test(c.title))) return fail([`"${TARGET}" already has Bab chapters — the merge has run`]);

  const byTitle = (course: Course, title: string): Chapter | undefined => {
    const found = course.chapters.filter((c) => c.title === title);
    if (found.length !== 1) problems.push(`"${course.title}": expected one chapter "${title}", found ${found.length}`);
    return found[0];
  };

  const lessons: LessonMove[] = [];
  const quizzes: QuizChange[] = [];
  // Chapter key → final title. A new chapter is keyed "new:<title>"; an existing one by its id.
  const chapterOrder: { key: string; title: string; from?: string }[] = [];

  const change = (q: Chapter["quizzes"][number], toChapter: string, newTitle = q.title, newStyle: QuizStyle = q.style) =>
    quizzes.push({ id: q.id, title: q.title, newTitle, style: q.style, newStyle, toChapter, subs: q._count.submissions });

  // ---- Bagian 1
  for (const spec of FONDASI) {
    const key = `new:${spec.title}`;
    chapterOrder.push({ key, title: spec.title });
    let order = 0;
    for (const t of spec.komp7) {
      const ch = byTitle(source, t);
      if (!ch) continue;
      if (!ch.lessons.some((l) => MATERI.test(l.title))) problems.push(`"${t}" has no "Materi Bab N" lesson`);
      for (const l of ch.lessons) lessons.push({ id: l.id, title: l.title, newTitle: l.title.replace(MATERI, ""), toChapter: key, order: order++ });
      for (const q of ch.quizzes) {
        if (q.lessonId && !ch.lessons.some((l) => l.id === q.lessonId)) problems.push(`${q.title}: attached to a lesson in another chapter`);
        change(q, key);
      }
    }
    if (spec.levelsFrom) {
      const ch = byTitle(target, spec.levelsFrom);
      if (!ch) continue;
      const levels = ch.lessons.filter((l) => LEVEL.test(l.title));
      if (levels.length !== 3) problems.push(`"${ch.title}": ${levels.length} level lessons, not 3`);
      for (const l of levels) {
        lessons.push({ id: l.id, title: l.title, newTitle: l.title, toChapter: key, order: order++ });
        for (const q of ch.quizzes.filter((q) => q.lessonId === l.id)) {
          if (q.title.startsWith("Langkah demi Langkah — ")) change(q, key, q.title.replace("Langkah demi Langkah — ", "Pemanasan — "), "WARMUP");
          else if (q.title.startsWith("Latihan — ")) change(q, key, q.title, "MASTERY");
          else if (q.style === "DRILL" || q.title.startsWith("Uji Naik Level — ") || q.title.startsWith("Uji Tuntas — ")) change(q, key);
          else problems.push(`level quiz with an unexpected title: ${q.title}`);
        }
      }
    }
  }

  // ---- Bagian 2
  for (const spec of PENDALAMAN) {
    const ch = byTitle(target, spec.from);
    if (!ch) continue;
    chapterOrder.push({ key: ch.id, title: spec.title, from: ch.title });
    const sesi = ch.lessons.filter((l) => !LEVEL.test(l.title));
    if (!sesi.every((l) => /^Sesi \d+: /.test(l.title))) problems.push(`"${ch.title}": a lesson that is neither a level nor a Sesi`);
    sesi.forEach((l, order) => {
      if (l.order !== order) lessons.push({ id: l.id, title: l.title, newTitle: l.title, toChapter: ch.id, order });
    });
    for (const q of ch.quizzes) {
      if (q.lessonId && sesi.some((l) => l.id === q.lessonId)) {
        if (!q.title.startsWith("Latihan — Sesi ")) problems.push(`sesi quiz with an unexpected title: ${q.title}`);
        else change(q, ch.id, q.title.replace("Latihan — ", "Uji pemahaman — "), "CHECK");
      } else if (q.lessonId) continue; // a level quiz, moved above
      else if (q.title.startsWith("Try Out Penyisihan — ")) change(q, ch.id, `Ujian Bab ${spec.n} — ${spec.topic}`);
      else if (q.title.startsWith("Simulasi Babak Final — ")) change(q, ch.id, `Ujian Tantangan Bab ${spec.n} — ${spec.topic}`);
      else if (q.title.startsWith("Latihan Penguasaan — ")) change(q, ch.id, `Latihan Terpadu — ${spec.topic}`);
      else if (q.style === "REVIEW") continue; // archived later
      else problems.push(`closing quiz with an unexpected title: ${q.title}`);
    }
    // Chapter tests list in createdAt order: Ujian Bab must come before Ujian Tantangan.
    const tryout = ch.quizzes.find((q) => q.title.startsWith("Try Out Penyisihan — "));
    const exam = ch.quizzes.find((q) => q.title.startsWith("Simulasi Babak Final — "));
    if (!tryout || !exam) problems.push(`"${ch.title}": missing its Try Out or Simulasi Babak Final`);
    else if (tryout.createdAt >= exam.createdAt) problems.push(`"${ch.title}": the Try Out was created after the Simulasi, so the tests would list in the wrong order`);
  }

  // ---- Bab 11
  const sim = byTitle(source, SIMULASI.from);
  if (sim) {
    if (sim.lessons.length) problems.push(`"${sim.title}" has lessons; expected tests only`);
    chapterOrder.push({ key: sim.id, title: SIMULASI.title, from: `${sim.title} (from ${SOURCE})` });
  }

  // Anything else in the target keeps its place after the new structure.
  const known = new Set(chapterOrder.map((c) => c.key));
  for (const c of target.chapters) if (!known.has(c.id)) chapterOrder.push({ key: c.id, title: c.title, from: c.title });

  // Every Kelas 7 lesson and quiz must have a destination.
  const movedLessons = new Set(lessons.map((l) => l.id));
  const movedQuizzes = new Set(quizzes.map((q) => q.id));
  for (const ch of source.chapters) {
    if (ch.id === sim?.id) continue;
    for (const l of ch.lessons) if (!movedLessons.has(l.id)) problems.push(`Kelas 7 lesson left behind: ${ch.title} / ${l.title}`);
    for (const q of ch.quizzes) if (!movedQuizzes.has(q.id)) problems.push(`Kelas 7 quiz left behind: ${ch.title} / ${q.title}`);
  }
  const newTitles = quizzes.map((q) => q.newTitle);
  for (const t of new Set(newTitles)) if (newTitles.filter((x) => x === t).length > 1) problems.push(`two quizzes would be titled "${t}"`);

  const enrol = source.enrollments.filter((e) => !target.enrollments.some((t) => t.studentId === e.studentId));

  // ---- print the plan
  console.log(`${target.title} (${target.status}) ← ${source.title} (${source.status})\n`);
  for (const [order, c] of chapterOrder.entries()) {
    const current = target.chapters.find((x) => x.id === c.key) ?? source.chapters.find((x) => x.id === c.key);
    const head = c.key.startsWith("new:") ? "NEW " : current && current.order === order && current.title === c.title ? "    " : "MOVE";
    console.log(`[${order}] ${head} ${c.title}${c.from && c.from !== c.title ? `   (was "${c.from}")` : ""}`);
    const ls = lessons.filter((l) => l.toChapter === c.key).sort((a, b) => a.order - b.order);
    for (const l of ls) console.log(`       L${l.order} ${l.newTitle}${l.newTitle !== l.title ? `   (was "${l.title}")` : ""}`);
    for (const q of quizzes.filter((q) => q.toChapter === c.key)) {
      const notes = [q.newTitle !== q.title ? `was "${q.title}"` : "", q.newStyle !== q.style ? `${q.style}→${q.newStyle}` : "", q.subs ? `${q.subs} submission(s) kept` : ""].filter(Boolean);
      console.log(`         ${q.newStyle.padEnd(7)} ${q.newTitle}${notes.length ? `   (${notes.join("; ")})` : ""}`);
    }
    // Quizzes that move with their chapter, unchanged (Simulasi Kompetisi, the REVIEW sets archived later).
    for (const q of current?.quizzes.filter((q) => !movedQuizzes.has(q.id)) ?? []) console.log(`         ${q.style.padEnd(7)} ${q.title}   (unchanged${q._count.submissions ? `; ${q._count.submissions} submission(s)` : ""})`);
  }
  const restyled = quizzes.filter((q) => q.newStyle !== q.style).length;
  const renamed = quizzes.filter((q) => q.newTitle !== q.title).length;
  console.log(`\n${lessons.length} lesson moves/reorders · ${quizzes.length} quizzes moved or kept (${renamed} renamed, ${restyled} restyled)`);
  console.log(`enrol in target: ${enrol.length} student(s) · then "${SOURCE}" → ARCHIVED (its emptied chapters stay with it)`);

  if (problems.length) return fail(problems);
  if (mode === "plan") {
    console.log("\nplan only — nothing changed.");
    return;
  }

  const dir = path.resolve("backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `merge-olympiad-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify({ target, source, chapterOrder, lessons, quizzes, enrol }, null, 1));
  console.log(`\nbackup → ${file}`);

  await db.$transaction(
    async (tx) => {
      // Park every target chapter at a high order first so the new numbering never collides mid-way.
      for (const c of target.chapters) await tx.chapter.update({ where: { id: c.id }, data: { order: 1000 + c.order } });
      const ids = new Map<string, string>();
      for (const [order, c] of chapterOrder.entries()) {
        if (c.key.startsWith("new:")) {
          const created = await tx.chapter.create({ data: { courseId: target.id, title: c.title, order }, select: { id: true } });
          ids.set(c.key, created.id);
        } else {
          await tx.chapter.update({ where: { id: c.key }, data: { courseId: target.id, title: c.title, order } });
          ids.set(c.key, c.key);
        }
      }
      for (const l of lessons) await tx.lesson.update({ where: { id: l.id }, data: { chapterId: ids.get(l.toChapter)!, order: l.order, title: l.newTitle } });
      for (const q of quizzes) await tx.quiz.update({ where: { id: q.id }, data: { chapterId: ids.get(q.toChapter)!, title: q.newTitle, style: q.newStyle } });
      for (const e of enrol) await tx.enrollment.create({ data: { studentId: e.studentId, courseId: target.id, source: e.source } });
      await tx.course.update({ where: { id: target.id }, data: { description: DESCRIPTION } });
      await tx.course.update({ where: { id: source.id }, data: { status: "ARCHIVED" } });

      // Sanity: nothing of the Kelas 7 course is left but its empty chapters.
      const left = await tx.lesson.count({ where: { chapter: { courseId: source.id } } });
      const leftQ = await tx.quiz.count({ where: { chapter: { courseId: source.id } } });
      if (left || leftQ) throw new Error(`${left} lessons / ${leftQ} quizzes still in "${SOURCE}" — rolled back`);
    },
    { timeout: 120_000 }
  );
  console.log("✓ merged");
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());

function fail(problems: string[]) {
  console.error(`\n✗ refusing:\n- ${problems.join("\n- ")}`);
  process.exitCode = 1;
}
