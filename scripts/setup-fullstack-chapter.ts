/**
 * Builds one chapter of "Front End Development with React and Next.js",
 * course A of the Full Stack Developer path (Dec 2026):
 * the lessons of scripts/content/fullstack-ch<N>.ts, each followed by its
 * Warm-up (WARMUP, hints, ungraded) and Check (CHECK, graded), then the
 * chapter's Unit Test (TRYOUT, 60 min, 2 tries) and Challenge Test (EXAM,
 * 90 min, 1 try), 25 questions × 4 points each, never minus-scored.
 *
 *   npx tsx scripts/setup-fullstack-chapter.ts 4 validate   runs every program in Node and in the app's runner, every key through the real grader; no database
 *   npx tsx scripts/setup-fullstack-chapter.ts 4 plan       validate + where the chapter goes (read-only)
 *   npx tsx scripts/setup-fullstack-chapter.ts 4 apply      adds the chapter: lessons, pairs and tests all DRAFT
 *   npx tsx scripts/setup-fullstack-chapter.ts 4 apply --replace   rebuilds a chapter nobody has worked in yet
 *   npx tsx scripts/setup-fullstack-chapter.ts 4 publish    publishes the chapter's lessons and quizzes
 *   --create-course   makes the course as DRAFT when it doesn't exist yet
 *
 * Runs against whatever `.env` points at — the local stack. For the live site
 * (only with Targhib's OK): npm run prod -- npx tsx scripts/setup-fullstack-chapter.ts 4 plan
 *
 * Content using JavaScript code questions, the JS scratchpad or the web editor
 * needs the app code that runs them deployed first.
 */
import "dotenv/config";
import fs from "fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { TMP, problems, fail, runCount, verifyAppRuns } from "./content/js-build";
import { buildLesson, buildQuestion, runPageJobs, setLanguage, type Built, type QuestionRow } from "./content/fullstack-build";
import { closePageChecker, pageCheckCount } from "./content/page-check";
import {
  COURSE_DESCRIPTION,
  COURSE_TITLE,
  TEST_POINTS,
  TEST_SETTINGS,
  TEST_SIZE,
  checkTitle,
  testTitle,
  warmupTitle,
  type JsChapter,
  type JsQuestion,
} from "./content/fullstack-quiz";
import { FULLSTACK_CH1 } from "./content/fullstack-ch1";
import { FULLSTACK_CH2 } from "./content/fullstack-ch2";
import { FULLSTACK_CH3 } from "./content/fullstack-ch3";
import { FULLSTACK_CH4 } from "./content/fullstack-ch4";
import { FULLSTACK_CH5 } from "./content/fullstack-ch5";
import { FULLSTACK_CH6 } from "./content/fullstack-ch6";
import { FULLSTACK_CH7 } from "./content/fullstack-ch7";
import { FULLSTACK_CH8 } from "./content/fullstack-ch8";
import { FULLSTACK_CH9 } from "./content/fullstack-ch9";
import { FULLSTACK_CH10 } from "./content/fullstack-ch10";
import { FULLSTACK_CH11 } from "./content/fullstack-ch11";
import { FULLSTACK_CH12 } from "./content/fullstack-ch12";

const CHAPTERS: Record<string, JsChapter> = { "1": FULLSTACK_CH1, "2": FULLSTACK_CH2, "3": FULLSTACK_CH3, "4": FULLSTACK_CH4, "5": FULLSTACK_CH5, "6": FULLSTACK_CH6, "7": FULLSTACK_CH7, "8": FULLSTACK_CH8, "9": FULLSTACK_CH9, "10": FULLSTACK_CH10, "11": FULLSTACK_CH11, "12": FULLSTACK_CH12 };

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
const content = CHAPTERS[key];
if (!content || !["validate", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-fullstack-chapter.ts <${Object.keys(CHAPTERS).join("|")}> validate|plan|apply|publish [--replace] [--create-course]`);
  process.exit(1);
}
const chapterNo = (title: string) => Number(title.match(/^Chapter (\d+):/)?.[1] ?? NaN);

type BuiltLesson = { title: string; blocks: Built[]; warmup: QuestionRow[]; check: QuestionRow[] };
type BuiltTest = { title: string; kind: "unit" | "challenge"; rows: QuestionRow[] };

const signature = (q: QuestionRow) => q.prompt + JSON.stringify(q.correctAnswer);

function build(): { lessons: BuiltLesson[]; tests: BuiltTest[] } {
  setLanguage(content.language ?? "javascript");
  if (!Number.isFinite(chapterNo(content.chapterTitle))) fail(content.chapterTitle, 'the chapter title must start with "Chapter N:"');
  const rows = (qs: JsQuestion[], label: string, warmup: boolean) =>
    qs.map((q, k) => buildQuestion(q, `${label} ${k + 1} (${q.kind})`, { warmup })).filter((r): r is QuestionRow => r !== null);

  const seen = new Set<string>();
  const lessons = content.lessons.map((pair) => {
    const lesson = buildLesson(pair.lesson);
    const warmup = rows(pair.warmup, `${lesson.title} › Warm-up`, true);
    const check = rows(pair.check, `${lesson.title} › Check`, false);
    if (warmup.length < 4) fail(lesson.title, `only ${warmup.length} Warm-up questions`);
    if (check.length < 8) fail(lesson.title, `only ${check.length} Check questions`);
    for (const q of [...warmup, ...check]) {
      if (seen.has(signature(q))) fail(lesson.title, `a question appears twice: ${q.prompt.slice(0, 60)}`);
      seen.add(signature(q));
    }
    const pointer = `Next: the **Warm-up** (${warmup.length} questions, with step-by-step hints), then the **Check** (${check.length} questions, graded).`;
    return { title: lesson.title, blocks: [...lesson.blocks, { type: "MARKDOWN" as const, data: { markdown: pointer } }], warmup, check };
  });

  const tests = (["unit", "challenge"] as const).map((kind) => {
    const source = kind === "unit" ? content.unitTest : content.challengeTest;
    const label = kind === "unit" ? "Unit Test" : "Challenge Test";
    // Every test question is worth the same.
    const built = rows(source.map((q) => ({ ...q, points: TEST_POINTS })), label, false);
    if (built.length !== TEST_SIZE) fail(label, `${built.length} questions; a test has ${TEST_SIZE}`);
    for (const q of built) {
      if (seen.has(signature(q))) fail(label, `repeats a question from a pair or the other test: ${q.prompt.slice(0, 60)}`);
      seen.add(signature(q));
    }
    return { title: testTitle(content.chapterTitle, kind), kind, rows: built };
  });
  return { lessons, tests };
}

async function main() {
  const { lessons, tests } = build();
  const replayed = await verifyAppRuns();
  try {
    await runPageJobs();
  } finally {
    await closePageChecker();
  }
  fs.rmSync(TMP, { recursive: true, force: true });
  const kinds = (rows: QuestionRow[]) => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.type] = (c[r.type] ?? 0) + 1;
    return Object.entries(c).map(([k, v]) => `${k} ${v}`).join(", ");
  };
  console.log(`${content.chapterTitle}: ${lessons.length} lessons, ${runCount()} Node runs, ${replayed} replayed in the app's runner, ${pageCheckCount()} pages checked in Chrome`);
  for (const l of lessons) {
    console.log(`  ${l.title}: ${l.blocks.length} blocks`);
    console.log(`    Warm-up ${l.warmup.length} q · ${kinds(l.warmup)}`);
    console.log(`    Check ${l.check.length} q, ${l.check.reduce((s, q) => s + q.points, 0)} points · ${kinds(l.check)}`);
  }
  for (const t of tests) console.log(`  ${t.title}: ${t.rows.length} q · ${kinds(t.rows)}`);
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("✓ every program ran as stated, the same in Node and in the app; every page passed its checks in Chrome; every key accepted and a wrong answer rejected by the real grader");
  if (mode === "validate") return;

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    let course = await db.course.findFirst({
      where: { title: COURSE_TITLE },
      select: { id: true, title: true, status: true, chapters: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } } },
    });
    if (!course && !process.argv.includes("--create-course")) {
      console.error(`No course titled "${COURSE_TITLE}". Pass --create-course to make it as DRAFT.`);
      process.exit(1);
    }
    const existing = course?.chapters.find((c) => c.title === content.chapterTitle);
    const quizTitles = [...lessons.flatMap((x) => [warmupTitle(x.title), checkTitle(x.title)]), ...tests.map((t) => t.title)];
    if (mode === "publish") {
      if (!existing) throw new Error(`No chapter "${content.chapterTitle}" in "${COURSE_TITLE}"`);
      const l = await db.lesson.updateMany({ where: { chapterId: existing.id, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      const q = await db.quiz.updateMany({ where: { chapterId: existing.id, title: { in: quizTitles }, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${l.count} lessons and ${q.count} quizzes of "${content.chapterTitle}" (course is ${course!.status})`);
      return;
    }

    const n = chapterNo(content.chapterTitle);
    const chapters = course?.chapters ?? [];
    const lower = chapters.filter((c) => chapterNo(c.title) < n);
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
    console.log(`  ${lessons.length} lessons + ${lessons.length * 2} after-lesson quizzes + ${tests.length} tests, all DRAFT.`);
    if (mode === "plan") return;

    if (!course) {
      const tutor = await db.user.findFirst({ where: { role: "TUTOR" }, orderBy: { createdAt: "asc" }, select: { id: true } });
      if (!tutor) throw new Error("No tutor account to own the course");
      const created = await db.course.create({
        data: { title: COURSE_TITLE, description: COURSE_DESCRIPTION, subject: "Programming", level: "University / adult", status: "DRAFT", ownerId: tutor.id },
        select: { id: true, title: true, status: true },
      });
      course = { ...created, chapters: [] };
      console.log(`✓ created the course "${COURSE_TITLE}" as DRAFT`);
    }
    const courseId = course.id;
    await db.$transaction(
      async (tx) => {
        let chapterId = existing?.id;
        if (chapterId) {
          await tx.quiz.deleteMany({ where: { chapterId } });
          await tx.lesson.deleteMany({ where: { chapterId } });
        } else {
          for (const c of [...chapters].reverse().filter((c) => c.order >= insertAt)) await tx.chapter.update({ where: { id: c.id }, data: { order: c.order + 1 } });
          chapterId = (await tx.chapter.create({ data: { courseId, title: content.chapterTitle, order: insertAt }, select: { id: true } })).id;
        }
        let stamp = Date.now();
        const questions = (rows: QuestionRow[]) => ({ create: rows.map((r, order) => ({ ...r, order, correctAnswer: r.correctAnswer as object })) });
        for (const [i, lesson] of lessons.entries()) {
          const created = await tx.lesson.create({
            data: { chapterId, title: lesson.title, order: i, status: "DRAFT", blocks: { create: lesson.blocks.map((b, order) => ({ type: b.type, order, data: b.data as object })) } },
            select: { id: true },
          });
          for (const [title, style, rows] of [
            [warmupTitle(lesson.title), "WARMUP", lesson.warmup],
            [checkTitle(lesson.title), "CHECK", lesson.check],
          ] as const) {
            // A second apart, so the pair lists the Warm-up first.
            await tx.quiz.create({ data: { chapterId, lessonId: created.id, title, style, status: "DRAFT", createdAt: new Date((stamp += 1000)), questions: questions(rows) } });
          }
        }
        for (const t of tests)
          await tx.quiz.create({
            data: { chapterId, lessonId: null, title: t.title, status: "DRAFT", ...TEST_SETTINGS[t.kind], createdAt: new Date((stamp += 1000)), questions: questions(t.rows) },
          });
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
