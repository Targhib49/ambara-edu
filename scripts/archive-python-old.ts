/**
 * Archives the old Basic Python chapters (Modul 1–3) once the revamp is live
 * (Targhib, 2026-12-04: "archive them", Roderick's unreviewed submissions
 * included — they are kept, not reviewed first).
 *
 *   npx tsx scripts/archive-python-old.ts plan    read-only: lists what apply would archive
 *   npx tsx scripts/archive-python-old.ts apply   backs up the rows to JSON, then archives
 *   options: --course "<title>" (default "Basic Python")
 *
 * Kept: every "Bab N: …" chapter and "Ujian Akhir Basic Python". Every other
 * chapter: its lessons become DRAFT, its quizzes are archived, the chapter
 * is titled "[Arsip] …" and moved after the kept chapters (kept ones keep
 * their relative order). A chapter with nothing published is hidden from
 * students. Archiving = DRAFT + "[Arsip] " title (a lesson quiz is also
 * detached from its lesson), as in archive-math-old.ts. Nothing is deleted, so
 * submissions, scores and progress survive.
 *
 * Refuses while a guided project (PROJECT quiz) is still in an old chapter —
 * move it first (move-python-project.ts + project.ts sync) — and while any of
 * Bab 1–11 or the final is missing or unpublished, so students never land on
 * an empty course. For the live site (only with Targhib's OK):
 *   npm run prod -- npx tsx scripts/archive-python-old.ts plan
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { FINAL_CHAPTER, FINAL_TITLE } from "./content/python-final";

const mode = process.argv[2];
if (mode !== "plan" && mode !== "apply") {
  console.error('usage: npx tsx scripts/archive-python-old.ts plan|apply [--course "<title>"]');
  process.exit(1);
}
const i = process.argv.indexOf("--course");
const COURSE_TITLE = i >= 0 ? process.argv[i + 1] : "Basic Python";
const ARSIP = "[Arsip] ";
const BAB = /^Bab (\d+): /;
const keep = (title: string) => BAB.test(title) || title === FINAL_CHAPTER;

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

(async () => {
  const course = await db.course.findFirst({
    where: { title: COURSE_TITLE },
    include: {
      chapters: {
        orderBy: { order: "asc" },
        include: {
          lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, status: true } },
          quizzes: { select: { id: true, title: true, status: true, style: true, lessonId: true, _count: { select: { submissions: true } } } },
        },
      },
    },
  });
  if (!course) throw new Error(`No course titled "${COURSE_TITLE}"`);
  console.log(`${course.title} (${course.status})`);

  // Guard: the new structure must be live before the old one goes.
  const blockers: string[] = [];
  for (let n = 1; n <= 11; n++) {
    const ch = course.chapters.find((c) => c.title.startsWith(`Bab ${n}: `));
    if (!ch) blockers.push(`Bab ${n} is missing`);
    else if (!ch.lessons.some((l) => l.status === "PUBLISHED")) blockers.push(`${ch.title} has no published lesson`);
  }
  const final = course.chapters.find((c) => c.title === FINAL_CHAPTER)?.quizzes.find((q) => q.title === FINAL_TITLE);
  if (!final) blockers.push(`${FINAL_TITLE} is missing`);
  else if (final.status !== "PUBLISHED") blockers.push(`${FINAL_TITLE} is not published`);

  const archiveQuiz: { id: string; title: string; detach: boolean }[] = [];
  const draftLesson: { id: string; title: string }[] = [];
  const renameChapter: { id: string; title: string }[] = [];
  let submissions = 0;

  for (const ch of course.chapters) {
    if (keep(ch.title)) {
      console.log(`KEEP    ${ch.title}`);
      continue;
    }
    console.log(`ARCHIVE ${ch.title}`);
    if (!ch.title.startsWith(ARSIP)) renameChapter.push({ id: ch.id, title: ARSIP + ch.title });
    for (const l of ch.lessons) {
      if (l.status === "DRAFT") continue;
      draftLesson.push({ id: l.id, title: l.title });
      console.log(`  lesson ${l.title} → DRAFT`);
    }
    for (const q of ch.quizzes) {
      if (q.style === "PROJECT") blockers.push(`guided project "${q.title}" is still in ${ch.title} — run move-python-project.ts first`);
      if (q.status === "DRAFT" && q.title.startsWith(ARSIP)) continue;
      archiveQuiz.push({ id: q.id, title: q.title, detach: !!q.lessonId });
      submissions += q._count.submissions;
      console.log(`  quiz   ${q.status.padEnd(9)} ${q.lessonId ? "(lesson) " : "(chapter)"} ${q.title} · ${q._count.submissions} submissions (kept) → archive`);
    }
  }
  // Kept chapters first, archived ones after, each group in its current order.
  const ordered = [...course.chapters.filter((c) => keep(c.title)), ...course.chapters.filter((c) => !keep(c.title))];
  const reorder = ordered.map((c, n) => ({ id: c.id, title: c.title, from: c.order, order: n })).filter((c) => c.from !== c.order);
  for (const c of reorder) console.log(`  order ${c.title}: [${c.from}] → [${c.order}]`);
  console.log(`\n${archiveQuiz.length} quizzes to archive (${submissions} submissions kept) · ${draftLesson.length} lessons to DRAFT · ${renameChapter.length} chapters renamed · ${reorder.length} chapters reordered`);

  if (blockers.length) {
    console.error(`\n✗ not ready to archive:\n- ${blockers.join("\n- ")}`);
    process.exitCode = 1;
    return;
  }
  if (mode === "plan") {
    console.log("plan only — nothing changed.");
    return;
  }
  if (!archiveQuiz.length && !draftLesson.length && !renameChapter.length && !reorder.length) {
    console.log("✓ nothing left to archive");
    return;
  }

  const dir = path.resolve("backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `archive-python-old-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify({ course, archiveQuiz, draftLesson, renameChapter, reorder }, null, 1));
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
      for (const c of reorder) await tx.chapter.update({ where: { id: c.id }, data: { order: c.order } });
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
