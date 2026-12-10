/**
 * Builds one chapter of the revamped Basic Python course (Dec 2026): the
 * step-by-step lessons of a scripts/content/python-bab<N>.ts file, each
 * followed by its Pemanasan (WARMUP, step hints, ungraded) and Uji pemahaman
 * (CHECK, graded) — code-focused questions from python-quiz.ts.
 *
 *   npx tsx scripts/setup-python-chapter.ts 1 validate   runs every program, every key through the real grader; no database
 *   npx tsx scripts/setup-python-chapter.ts 1 plan       validate + where the chapter goes and what apply would write (read-only)
 *   npx tsx scripts/setup-python-chapter.ts 1 apply      adds the chapter: lessons and quizzes all DRAFT
 *   npx tsx scripts/setup-python-chapter.ts 1 apply --replace   rebuilds a chapter nobody has worked in yet
 *   npx tsx scripts/setup-python-chapter.ts 1 publish    publishes the chapter's lessons and quizzes
 *   options: --course "<title>" (default "Basic Python"), --create-course (local testing: makes a DRAFT course)
 *
 * Runs against whatever `.env` points at — the local stack. For the live site
 * (only with Targhib's OK): npm run prod -- npx tsx scripts/setup-python-chapter.ts 1 plan
 *
 * A "Bab N: …" chapter goes right after the course's last Bab chapter numbered
 * below N (first if there is none); the chapters from there move down one. `--replace`
 * refuses once any student has a submission, timed attempt, practice
 * progress, guided-exercise progress or lesson progress in the chapter.
 */
import "dotenv/config";
import fs from "fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { TMP, buildAll, fail, problems, runCount, type Built } from "./content/python-build";
import { buildQuestion, type QuestionRow } from "./content/python-quiz-build";
import { checkTitle, warmupTitle, type PyChapter } from "./content/python-quiz";
import { PYTHON_BAB1 } from "./content/python-bab1";
import { PYTHON_BAB2 } from "./content/python-bab2";
import { PYTHON_BAB3 } from "./content/python-bab3";
import { PYTHON_BAB4 } from "./content/python-bab4";
import { PYTHON_BAB7 } from "./content/python-bab7";
import { PYTHON_BAB8 } from "./content/python-bab8";
import { PYTHON_BAB9 } from "./content/python-bab9";
import { PYTHON_BAB10 } from "./content/python-bab10";
import { PYTHON_BAB11 } from "./content/python-bab11";

const CHAPTERS: Record<string, PyChapter> = { "1": PYTHON_BAB1, "2": PYTHON_BAB2, "3": PYTHON_BAB3, "4": PYTHON_BAB4, "7": PYTHON_BAB7, "8": PYTHON_BAB8, "9": PYTHON_BAB9, "10": PYTHON_BAB10, "11": PYTHON_BAB11 };

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
const content = CHAPTERS[key];
if (!content || !["validate", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-python-chapter.ts <${Object.keys(CHAPTERS).join("|")}> validate|plan|apply|publish [--replace] [--course <title>] [--create-course]`);
  process.exit(1);
}
const arg = (name: string) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const COURSE_TITLE = arg("--course") ?? "Basic Python";
const babNo = (title: string) => Number(title.match(/^Bab (\d+):/)?.[1] ?? NaN);

type BuiltLesson = { title: string; blocks: Built[]; warmup: QuestionRow[]; check: QuestionRow[] };

function build(): BuiltLesson[] {
  if (!Number.isFinite(babNo(content.chapterTitle))) fail(content.chapterTitle, 'the chapter title must start with "Bab N:"');
  const lessons = buildAll({ chapterTitle: content.chapterTitle, lessons: content.lessons.map((l) => l.lesson) });
  return lessons.map((lesson, i) => {
    const pair = content.lessons[i];
    const rows = (qs: typeof pair.warmup, label: string, warmup: boolean) =>
      qs.map((q, k) => buildQuestion(q, `${lesson.title} › ${label} ${k + 1} (${q.kind})`, { warmup })).filter((r): r is QuestionRow => r !== null);
    const warmup = rows(pair.warmup, "Pemanasan", true);
    const check = rows(pair.check, "Uji pemahaman", false);
    if (warmup.length < 4) fail(lesson.title, `only ${warmup.length} Pemanasan questions`);
    if (check.length < 8) fail(lesson.title, `only ${check.length} Uji pemahaman questions`);
    const seen = new Set<string>();
    for (const q of [...warmup, ...check]) {
      const sig = q.prompt + JSON.stringify(q.correctAnswer);
      if (seen.has(sig)) fail(lesson.title, `a question appears twice: ${q.prompt.slice(0, 60)}`);
      seen.add(sig);
    }
    // The lesson ends by pointing at its pair.
    const pointer = `Lanjut ke **Pemanasan** (${warmup.length} soal, ada petunjuk langkah), lalu **Uji pemahaman** (${check.length} soal, dinilai).`;
    return { title: lesson.title, blocks: [...lesson.blocks, { type: "MARKDOWN", data: { markdown: pointer } }], warmup, check };
  });
}

async function main() {
  const lessons = build();
  fs.rmSync(TMP, { recursive: true, force: true });
  const kinds = (rows: QuestionRow[]) => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.type] = (c[r.type] ?? 0) + 1;
    return Object.entries(c).map(([k, v]) => `${k} ${v}`).join(", ");
  };
  console.log(`${content.chapterTitle}: ${lessons.length} lessons, ${runCount()} program runs`);
  for (const l of lessons) {
    console.log(`  ${l.title}: ${l.blocks.length} blocks`);
    console.log(`    Pemanasan ${l.warmup.length} q · ${kinds(l.warmup)}`);
    console.log(`    Uji pemahaman ${l.check.length} q, ${l.check.reduce((s, q) => s + q.points, 0)} poin · ${kinds(l.check)}`);
  }
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("✓ every program ran as stated; every key accepted and a wrong answer rejected by the real grader");
  if (mode === "validate") return;

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    let course = await db.course.findFirst({
      where: { title: COURSE_TITLE },
      select: { id: true, title: true, status: true, chapters: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } } },
    });
    if (!course && !process.argv.includes("--create-course")) {
      console.error(`No course titled "${COURSE_TITLE}". Pass --course "<title>", or --create-course to make a DRAFT one (local testing).`);
      process.exit(1);
    }
    const existing = course?.chapters.find((c) => c.title === content.chapterTitle);
    if (mode === "publish") {
      if (!existing) throw new Error(`No chapter "${content.chapterTitle}" in "${COURSE_TITLE}"`);
      const l = await db.lesson.updateMany({ where: { chapterId: existing.id, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      const titles = lessons.flatMap((x) => [warmupTitle(x.title), checkTitle(x.title)]);
      const q = await db.quiz.updateMany({ where: { chapterId: existing.id, title: { in: titles }, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${l.count} lessons and ${q.count} quizzes of "${content.chapterTitle}" (course is ${course!.status})`);
      return;
    }

    const n = babNo(content.chapterTitle);
    const chapters = course?.chapters ?? [];
    // Right after the last lower-numbered Bab (wherever it sits — on prod the
    // live Bab 5–6 come after the old Modul chapters), or first if there is none.
    const lower = chapters.filter((c) => babNo(c.title) < n);
    const insertAt = existing ? existing.order : lower.length ? Math.max(...lower.map((c) => c.order)) + 1 : 0;
    console.log(`\nCourse: ${course ? `"${course.title}" (${course.status})` : `"${COURSE_TITLE}" — will be created as DRAFT`}`);
    for (const c of chapters) console.log(`  [${c.order}] ${c.title}`);
    const replace = process.argv.includes("--replace");
    if (existing && !replace) {
      console.error(`Chapter "${content.chapterTitle}" already exists. Pass --replace to rebuild it.`);
      process.exit(1);
    }
    if (existing) {
      const work = await db.chapter.findUnique({
        where: { id: existing.id },
        select: {
          lessons: { select: { _count: { select: { progress: true } }, blocks: { select: { _count: { select: { guidedProgress: true } } } } } },
          quizzes: { select: { _count: { select: { submissions: true, timedSessions: true, practiceProgress: true } } } },
        },
      });
      const touched =
        work!.lessons.some((l) => l._count.progress > 0 || l.blocks.some((b) => b._count.guidedProgress > 0)) ||
        work!.quizzes.some((q) => q._count.submissions + q._count.timedSessions + q._count.practiceProgress > 0);
      if (touched) {
        console.error("Refusing --replace: a student has already worked in this chapter.");
        process.exit(1);
      }
      console.log(`→ "${content.chapterTitle}" [${existing.order}] will be rebuilt in place.`);
    } else console.log(`→ "${content.chapterTitle}" will be added at [${insertAt}]; the ${chapters.length - insertAt} chapter(s) from there move down one.`);
    console.log(`  ${lessons.length} lessons + ${lessons.length * 2} quizzes, all DRAFT.`);
    if (mode === "plan") return;

    if (!course) {
      const tutor = await db.user.findFirst({ where: { role: "TUTOR" }, orderBy: { createdAt: "asc" }, select: { id: true } });
      if (!tutor) throw new Error("No tutor account to own the course");
      const created = await db.course.create({
        data: { title: COURSE_TITLE, description: "Python dari nol.", subject: "Programming", status: "DRAFT", ownerId: tutor.id },
        select: { id: true, title: true, status: true },
      });
      course = { ...created, chapters: [] };
    }
    const courseId = course.id;
    await db.$transaction(
      async (tx) => {
        let chapterId = existing?.id;
        if (chapterId) {
          await tx.quiz.deleteMany({ where: { chapterId } });
          await tx.lesson.deleteMany({ where: { chapterId } });
        } else {
          // Shift from the bottom up, since (courseId, order) may be unique.
          for (const c of [...chapters].reverse().filter((c) => c.order >= insertAt))
            await tx.chapter.update({ where: { id: c.id }, data: { order: c.order + 1 } });
          chapterId = (await tx.chapter.create({ data: { courseId, title: content.chapterTitle, order: insertAt }, select: { id: true } })).id;
        }
        let stamp = Date.now();
        for (const [i, lesson] of lessons.entries()) {
          const created = await tx.lesson.create({
            data: {
              chapterId,
              title: lesson.title,
              order: i,
              status: "DRAFT",
              blocks: { create: lesson.blocks.map((b, order) => ({ type: b.type, order, data: b.data as object })) },
            },
            select: { id: true },
          });
          for (const [title, style, rows] of [
            [warmupTitle(lesson.title), "WARMUP", lesson.warmup],
            [checkTitle(lesson.title), "CHECK", lesson.check],
          ] as const) {
            await tx.quiz.create({
              data: {
                chapterId,
                lessonId: created.id,
                title,
                style,
                status: "DRAFT",
                // A second apart, so the pair lists Pemanasan first.
                createdAt: new Date((stamp += 1000)),
                questions: {
                  create: rows.map((r, order) => ({ ...r, order, correctAnswer: r.correctAnswer as object })),
                },
              },
            });
          }
        }
      },
      { timeout: 120_000 }
    );
    console.log(`✓ applied to "${course.title}" — everything DRAFT. Publish with: ${key} publish`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
