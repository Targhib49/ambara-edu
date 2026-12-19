/**
 * Builds one chapter of a Full Stack Developer path course (Dec 2026): keys
 * 1–13 are course A, "Front End Development with React and Next.js"
 * (scripts/content/fullstack-ch<N>.ts); b1, b2, … are course B, "Backend
 * Development with Node.js, Express and Prisma" (scripts/content/backend-ch<N>.ts);
 * c1, c2, … are course C, "Databases: SQL and PostgreSQL from Queries to
 * Advanced" (scripts/content/sql-ch<N>.ts), built by sql-build.ts on PGlite.
 * A chapter file's `course` says which course it goes in. It builds
 * the lessons, each followed by its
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
 * A project chapter (`kind: "project"`) has lessons with no pairs and, instead
 * of the two tests, one hand-in quiz (CLASSIC) of WORKED submission questions.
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
import { runSqlJobs, setSqlDataset, sqlRunCount } from "./content/sql-build";
import { parseCorrectAnswer } from "../src/lib/quiz/schema";
import {
  COURSE_A,
  TEST_POINTS,
  TEST_SETTINGS,
  TEST_SIZE,
  checkTitle,
  testTitle,
  warmupTitle,
  type JsChapter,
  type JsQuestion,
  type ProjectChapter,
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
import { FULLSTACK_CH13 } from "./content/fullstack-ch13";
import { BACKEND_CH1 } from "./content/backend-ch1";
import { BACKEND_CH2 } from "./content/backend-ch2";
import { BACKEND_CH3 } from "./content/backend-ch3";
import { BACKEND_CH4 } from "./content/backend-ch4";
import { BACKEND_CH5 } from "./content/backend-ch5";
import { BACKEND_CH6 } from "./content/backend-ch6";
import { BACKEND_CH7 } from "./content/backend-ch7";
import { BACKEND_CH8 } from "./content/backend-ch8";
import { BACKEND_CH9 } from "./content/backend-ch9";
import { BACKEND_CH10 } from "./content/backend-ch10";
import { SQL_CH1 } from "./content/sql-ch1";
import { SQL_CH2 } from "./content/sql-ch2";
import { SQL_CH3 } from "./content/sql-ch3";

const CHAPTERS: Record<string, JsChapter | ProjectChapter> = { "1": FULLSTACK_CH1, "2": FULLSTACK_CH2, "3": FULLSTACK_CH3, "4": FULLSTACK_CH4, "5": FULLSTACK_CH5, "6": FULLSTACK_CH6, "7": FULLSTACK_CH7, "8": FULLSTACK_CH8, "9": FULLSTACK_CH9, "10": FULLSTACK_CH10, "11": FULLSTACK_CH11, "12": FULLSTACK_CH12, "13": FULLSTACK_CH13, b1: BACKEND_CH1, b2: BACKEND_CH2, b3: BACKEND_CH3, b4: BACKEND_CH4, b5: BACKEND_CH5, b6: BACKEND_CH6, b7: BACKEND_CH7, b8: BACKEND_CH8, b9: BACKEND_CH9, b10: BACKEND_CH10, c1: SQL_CH1, c2: SQL_CH2, c3: SQL_CH3 };

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
const content = CHAPTERS[key];
if (!content || !["validate", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-fullstack-chapter.ts <${Object.keys(CHAPTERS).join("|")}> validate|plan|apply|publish [--replace] [--create-course]`);
  process.exit(1);
}
const COURSE = content.course ?? COURSE_A;
const COURSE_TITLE = COURSE.title;
const chapterNo = (title: string) => Number(title.match(/^Chapter (\d+):/)?.[1] ?? NaN);

type BuiltLesson = { title: string; blocks: Built[]; warmup: QuestionRow[]; check: QuestionRow[] };
type BuiltTest = { title: string; kind: "unit" | "challenge"; rows: QuestionRow[] };
type BuiltSubmission = { title: string; maxAttempts: number; rows: QuestionRow[] };

/** A project chapter's lessons (no pairs) and its hand-in. */
function buildProject(chapter: ProjectChapter): { lessons: BuiltLesson[]; submission: BuiltSubmission } {
  const { title, maxAttempts, items } = chapter.submission;
  const lessons = chapter.lessons.map((source) => {
    const lesson = buildLesson(source);
    return { title: lesson.title, blocks: lesson.blocks, warmup: [], check: [] };
  });
  if (items.length === 0) fail(title, "a hand-in needs at least one question");
  const rows = items.map((item, k): QuestionRow => {
    const where = `${title} ${k + 1}`;
    if (item.rubric.length === 0) fail(where, "a hand-in question needs a rubric");
    if (item.prompt.includes("**")) fail(where, "no **bold** in quiz prompts");
    const correctAnswer = { finalAnswer: "", answerMarks: 0, rubric: item.rubric, solution: item.solution ?? "", submission: true };
    try {
      parseCorrectAnswer("WORKED", correctAnswer);
    } catch (e) {
      fail(where, `not a valid WORKED answer: ${String(e)}`);
    }
    const points = item.rubric.reduce((s, r) => s + r.marks, 0);
    return { type: "WORKED", prompt: item.prompt, points, options: [], correctAnswer, explanation: "", hints: [] };
  });
  return { lessons, submission: { title, maxAttempts, rows } };
}

const signature = (q: QuestionRow) => q.prompt + JSON.stringify(q.correctAnswer);

function build(): { lessons: BuiltLesson[]; tests: BuiltTest[]; submission?: BuiltSubmission } {
  if (!Number.isFinite(chapterNo(content.chapterTitle))) fail(content.chapterTitle, 'the chapter title must start with "Chapter N:"');
  if ("kind" in content && content.kind === "project") {
    setLanguage("javascript");
    return { ...buildProject(content), tests: [] };
  }
  const chapter = content as JsChapter;
  setLanguage(chapter.language ?? "javascript");
  setSqlDataset(chapter.dataset);
  const rows = (qs: JsQuestion[], label: string, warmup: boolean) =>
    qs.map((q, k) => buildQuestion(q, `${label} ${k + 1} (${q.kind})`, { warmup })).filter((r): r is QuestionRow => r !== null);

  const seen = new Set<string>();
  const lessons = chapter.lessons.map((pair) => {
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
    const source = kind === "unit" ? chapter.unitTest : chapter.challengeTest;
    const label = kind === "unit" ? "Unit Test" : "Challenge Test";
    // Every test question is worth the same.
    const built = rows(source.map((q) => ({ ...q, points: TEST_POINTS })), label, false);
    if (built.length !== TEST_SIZE) fail(label, `${built.length} questions; a test has ${TEST_SIZE}`);
    for (const q of built) {
      if (seen.has(signature(q))) fail(label, `repeats a question from a pair or the other test: ${q.prompt.slice(0, 60)}`);
      seen.add(signature(q));
    }
    return { title: testTitle(chapter.chapterTitle, kind), kind, rows: built };
  });
  return { lessons, tests };
}

async function main() {
  const { lessons, tests, submission } = build();
  const replayed = await verifyAppRuns();
  try {
    await runPageJobs();
  } finally {
    await closePageChecker();
  }
  await runSqlJobs();
  fs.rmSync(TMP, { recursive: true, force: true });
  const kinds = (rows: QuestionRow[]) => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.type] = (c[r.type] ?? 0) + 1;
    return Object.entries(c).map(([k, v]) => `${k} ${v}`).join(", ");
  };
  console.log(`${content.chapterTitle}: ${lessons.length} lessons, ${runCount()} Node runs, ${replayed} replayed in the app's runner, ${pageCheckCount()} pages checked in Chrome${sqlRunCount() ? `, ${sqlRunCount()} SQL runs on PostgreSQL (PGlite)` : ""}`);
  for (const l of lessons) {
    console.log(`  ${l.title}: ${l.blocks.length} blocks`);
    if (l.warmup.length) console.log(`    Warm-up ${l.warmup.length} q · ${kinds(l.warmup)}`);
    if (l.check.length) console.log(`    Check ${l.check.length} q, ${l.check.reduce((s, q) => s + q.points, 0)} points · ${kinds(l.check)}`);
  }
  for (const t of tests) console.log(`  ${t.title}: ${t.rows.length} q · ${kinds(t.rows)}`);
  if (submission)
    console.log(`  ${submission.title}: ${submission.rows.length} q, ${submission.rows.reduce((s, q) => s + q.points, 0)} points · ${kinds(submission.rows)}, ${submission.maxAttempts} attempts, marked by the tutor`);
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
    const quizTitles = [
      ...lessons.flatMap((x) => [warmupTitle(x.title), checkTitle(x.title)]),
      ...tests.map((t) => t.title),
      ...(submission ? [submission.title] : []),
    ];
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
    if (submission) console.log(`  ${lessons.length} lessons + the hand-in "${submission.title}", all DRAFT.`);
    else console.log(`  ${lessons.length} lessons + ${lessons.length * 2} after-lesson quizzes + ${tests.length} tests, all DRAFT.`);
    if (mode === "plan") return;

    if (!course) {
      const tutor = await db.user.findFirst({ where: { role: "TUTOR" }, orderBy: { createdAt: "asc" }, select: { id: true } });
      if (!tutor) throw new Error("No tutor account to own the course");
      const created = await db.course.create({
        data: { title: COURSE_TITLE, description: COURSE.description, subject: "Programming", level: "University / adult", status: "DRAFT", ownerId: tutor.id },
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
            if (rows.length === 0) continue; // a project lesson has no pair
            // A second apart, so the pair lists the Warm-up first.
            await tx.quiz.create({ data: { chapterId, lessonId: created.id, title, style, status: "DRAFT", createdAt: new Date((stamp += 1000)), questions: questions(rows) } });
          }
        }
        for (const t of tests)
          await tx.quiz.create({
            data: { chapterId, lessonId: null, title: t.title, status: "DRAFT", ...TEST_SETTINGS[t.kind], createdAt: new Date((stamp += 1000)), questions: questions(t.rows) },
          });
        if (submission)
          await tx.quiz.create({
            data: {
              chapterId,
              lessonId: null,
              title: submission.title,
              status: "DRAFT",
              style: "CLASSIC",
              maxAttempts: submission.maxAttempts,
              createdAt: new Date((stamp += 1000)),
              questions: questions(submission.rows),
            },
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
