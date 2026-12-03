/**
 * Clears Intermediate Math down to the new structure (Targhib, 2026-12-03):
 * Bab 1–5 keep only their lessons and each lesson's Pemanasan + Uji pemahaman
 * pair; everything older is archived.
 *
 *   npx tsx scripts/archive-math-old.ts plan     read-only: lists what apply would archive or edit
 *   npx tsx scripts/archive-math-old.ts apply    backs up the rows to JSON, then archives
 *
 * Run after setup-math-pairs.ts <bab> publish, so the pairs are already live.
 *
 * - Bab 1–5: every chapter-level quiz (Latihan Penguasaan, Terpadu, Drill,
 *   Try Out, Ujian, Persiapan UAS, UAS…) and any lesson quiz that is not
 *   the pair is archived.
 * - Any other chapter (the old Bab 5 onward): its lessons become DRAFT, its
 *   quizzes are archived and the chapter is titled "[Arsip] …". A chapter with
 *   nothing published is hidden from students.
 * - Closing-text lines in Bab 1–5 lessons that send students to those quizzes
 *   are removed or repointed at the pair.
 *
 * Archiving = DRAFT + "[Arsip] " title (a lesson quiz is also detached from its
 * lesson). Nothing is deleted, so submissions and scores survive.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const COURSE_ID = "e6865dd7-47ab-4b04-b7d3-0f073262c07d"; // Intermediate Math (Kelas VII); its title is changing
const KEEP_BAB = /^bab\s*[1-5]\b/i;
const PAIR = /— (Pemanasan|Uji pemahaman)$/;
const ARSIP = "[Arsip] ";
const BACKUP_DIR = path.resolve(__dirname, "../../Elementary Maths and Python/Mid Math/Buku/backups");

/** Closing-text lines that point at the quizzes being archived. */
const STALE_LINE = /Latihan Penguasaan|Latihan Terpadu|Drill Kilat|Try Out|Ujian —|Persiapan UAS|Ujian Akhir Semester|Latihan Mandiri/;

const mode = process.argv[2];
if (mode !== "plan" && mode !== "apply") {
  console.error("usage: archive-math-old.ts plan|apply");
  process.exit(1);
}
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

type Md = { id: string; markdown: string };

/** Drops the stale lines; a "Lanjut ke … Latihan Mandiri" line becomes the pair pointer. */
function cleanMarkdown(md: string, pointer: string | null): string {
  const out: string[] = [];
  for (const line of md.split("\n")) {
    if (!STALE_LINE.test(line)) { out.push(line); continue; }
    // Repoint "Lanjut ke **Sesi N — Latihan Mandiri** (…)." and keep the format
    // note after it; then drop only the sentences that name an archived quiz.
    const repointed = pointer ? line.replace(/^Lanjut ke \*\*[^*]*Latihan Mandiri\*\* \([^)]*\)\./, pointer) : line;
    const kept = repointed.split(/(?<=[.!?]) +/).filter((s) => s === pointer || s.startsWith(pointer ?? "\0") || !STALE_LINE.test(s));
    const text = kept.join(" ").trim();
    if (/[A-Za-z]/.test(text)) out.push(text);
  }
  // Collapse blank runs left behind and trailing blanks.
  return out.join("\n").replace(/\n{3,}/g, "\n\n").replace(/\n+$/, "");
}

(async () => {
  const course = await db.course.findUniqueOrThrow({
    where: { id: COURSE_ID },
    include: {
      chapters: {
        orderBy: { order: "asc" },
        include: {
          lessons: { orderBy: { order: "asc" }, include: { blocks: true, quizzes: { include: { questions: { select: { id: true } } } } } },
          quizzes: { include: { _count: { select: { submissions: true } } } },
        },
      },
    },
  });
  console.log(`Course ${course.title} (${course.status})`);

  const archiveQuiz: { id: string; title: string; detach: boolean }[] = [];
  const draftLesson: { id: string; title: string }[] = [];
  const renameChapter: { id: string; title: string }[] = [];
  const editBlock: { id: string; before: string; after: string; lesson: string }[] = [];

  for (const ch of course.chapters) {
    const keep = KEEP_BAB.test(ch.title);
    console.log(`\n${keep ? "KEEP   " : "ARCHIVE"} ${ch.title}`);
    if (!keep && !ch.title.startsWith(ARSIP)) renameChapter.push({ id: ch.id, title: ARSIP + ch.title });
    for (const q of ch.quizzes) {
      if (q.title.startsWith(ARSIP) && q.status === "DRAFT") continue;
      const isPair = !!q.lessonId && PAIR.test(q.title);
      if (keep && isPair) continue;
      archiveQuiz.push({ id: q.id, title: q.title, detach: !!q.lessonId });
      console.log(`  quiz ${q.status.padEnd(9)} ${q.lessonId ? "(lesson) " : "(chapter)"} ${q.title}  · ${q._count.submissions} submissions → archive`);
    }
    for (const l of ch.lessons) {
      if (!keep) {
        if (l.status !== "DRAFT") { draftLesson.push({ id: l.id, title: l.title }); console.log(`  lesson ${l.title} → DRAFT`); }
        continue;
      }
      const pairs = l.quizzes.filter((q) => PAIR.test(q.title));
      const w = pairs.find((q) => q.title.endsWith("Pemanasan"));
      const c = pairs.find((q) => q.title.endsWith("Uji pemahaman"));
      const pointer = w && c ? `Lanjut ke **Pemanasan** (${w.questions.length} soal, ada petunjuk langkah), lalu **Uji pemahaman** (${c.questions.length} soal, dinilai).` : null;
      if (!w || !c) console.log(`  ⚠ ${l.title}: pair missing (run setup-math-pairs publish first)`);
      for (const b of l.blocks) {
        if (b.type !== "MARKDOWN") continue;
        const md = (b.data as Md).markdown;
        if (!STALE_LINE.test(md)) continue;
        const after = cleanMarkdown(md, pointer);
        if (after === md) continue;
        editBlock.push({ id: b.id, before: md, after, lesson: l.title });
        const gone = md.split("\n").filter((x) => STALE_LINE.test(x));
        console.log(`  text ${l.title}:`);
        for (const g of gone) console.log(`      − ${g.slice(0, 150)}`);
        const before = new Set(md.split("\n"));
        for (const n of after.split("\n").filter((x) => !before.has(x))) console.log(`      + ${n.slice(0, 150)}`);
      }
    }
  }
  console.log(`\n${archiveQuiz.length} quizzes to archive · ${draftLesson.length} lessons to DRAFT · ${renameChapter.length} chapters renamed · ${editBlock.length} text blocks edited`);

  if (mode === "plan") {
    console.log("plan only — nothing changed.");
    return;
  }

  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const file = path.join(BACKUP_DIR, `archive-math-old-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify({ course, archiveQuiz, draftLesson, renameChapter, editBlock }, null, 1));
  console.log(`backup → ${file}`);

  await db.$transaction(
    async (tx) => {
      for (const q of archiveQuiz)
        await tx.quiz.update({
          where: { id: q.id },
          data: { status: "DRAFT", title: q.title.startsWith(ARSIP) ? q.title : ARSIP + q.title, ...(q.detach ? { lessonId: null } : {}) },
        });
      for (const l of draftLesson) await tx.lesson.update({ where: { id: l.id }, data: { status: "DRAFT" } });
      for (const c of renameChapter) await tx.chapter.update({ where: { id: c.id }, data: { title: c.title } });
      for (const b of editBlock) await tx.contentBlock.update({ where: { id: b.id }, data: { data: { markdown: b.after } } });
    },
    { timeout: 60_000 }
  );
  console.log("✓ archived");
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
