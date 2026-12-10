/**
 * The Basic Python final (content in scripts/content/python-final.ts):
 * one EXAM in its own last chapter, "Ujian Akhir Basic Python".
 *
 *   npx tsx scripts/setup-python-final.ts validate|plan|apply|publish|sync [--course <title>]
 *
 * validate  runs every solution and starter against its tests and checks the
 *           keys with the real grader; refuses a problem that repeats any
 *           chapter test or after-lesson pair question.
 * apply     creates the chapter (at the end of the course) if it is missing,
 *           and the final as DRAFT.
 * publish   publishes the final (and the chapter has no status of its own).
 * sync      rewrites the final while nobody has started it.
 *
 * Run from the repo root (dotenv reads ./.env).
 */
import "dotenv/config";
import fs from "fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { TMP, fail, problems, runCount } from "./content/python-build";
import { buildQuestion, type QuestionRow } from "./content/python-quiz-build";
import type { PyQuestion } from "./content/python-quiz";
import { FINAL, FINAL_CHAPTER, FINAL_POINTS, FINAL_SETTINGS, FINAL_TITLE } from "./content/python-final";
import { PYTHON_BAB1 } from "./content/python-bab1";
import { PYTHON_BAB2 } from "./content/python-bab2";
import { PYTHON_BAB3 } from "./content/python-bab3";
import { PYTHON_BAB4 } from "./content/python-bab4";
import { PYTHON_BAB5 } from "./content/python-bab5";
import { PYTHON_BAB6 } from "./content/python-bab6";
import { PYTHON_BAB7 } from "./content/python-bab7";
import { PYTHON_BAB8 } from "./content/python-bab8";
import { PYTHON_BAB9 } from "./content/python-bab9";
import { PYTHON_BAB10 } from "./content/python-bab10";
import { PYTHON_BAB11 } from "./content/python-bab11";
import { TESTS_BAB1 } from "./content/python-tests-bab1";
import { TESTS_BAB2 } from "./content/python-tests-bab2";
import { TESTS_BAB3 } from "./content/python-tests-bab3";
import { TESTS_BAB4 } from "./content/python-tests-bab4";
import { TESTS_BAB5 } from "./content/python-tests-bab5";
import { TESTS_BAB6 } from "./content/python-tests-bab6";
import { TESTS_BAB7 } from "./content/python-tests-bab7";
import { TESTS_BAB8 } from "./content/python-tests-bab8";
import { TESTS_BAB9 } from "./content/python-tests-bab9";
import { TESTS_BAB10 } from "./content/python-tests-bab10";
import { TESTS_BAB11 } from "./content/python-tests-bab11";

const mode = process.argv[2] ?? "";
if (!["validate", "plan", "apply", "publish", "sync"].includes(mode)) {
  console.error("usage: npx tsx scripts/setup-python-final.ts validate|plan|apply|publish|sync [--course <title>]");
  process.exit(1);
}
const i = process.argv.indexOf("--course");
const COURSE_TITLE = i >= 0 ? process.argv[i + 1] : "Basic Python";

/** Every question already used elsewhere in the course. */
const USED: PyQuestion[] = [
  ...[PYTHON_BAB1, PYTHON_BAB2, PYTHON_BAB3, PYTHON_BAB4, PYTHON_BAB7, PYTHON_BAB8, PYTHON_BAB9, PYTHON_BAB10, PYTHON_BAB11].flatMap((c) =>
    c.lessons.flatMap((l) => [...l.warmup, ...l.check])
  ),
  ...[PYTHON_BAB5, PYTHON_BAB6].flatMap((u) => u.pairs.flatMap((p) => [...p.warmup, ...p.check])),
  ...[TESTS_BAB1, TESTS_BAB2, TESTS_BAB3, TESTS_BAB4, TESTS_BAB5, TESTS_BAB6, TESTS_BAB7, TESTS_BAB8, TESTS_BAB9, TESTS_BAB10, TESTS_BAB11].flatMap(
    (t) => [...t.normal, ...t.challenge]
  ),
];
const sameness = (q: PyQuestion) => JSON.stringify(q, (k, v) => (["explanation", "hints", "points"].includes(k) ? undefined : v));

function build(): QuestionRow[] {
  const used = new Set(USED.map(sameness));
  const rows = FINAL.map((q, n) => {
    const where = `${FINAL_TITLE} #${n + 1} (${q.kind})`;
    if (q.kind !== "write" && q.kind !== "fix") fail(where, "the final is code problems only (write / fix)");
    if (q.hints?.length) fail(where, "the final shows no hints; leave them out");
    if (q.kind === "write" || q.kind === "fix") {
      const tests = q.tests ?? [];
      if (tests.length < 3) fail(where, `${tests.length} tests; a final problem needs at least 3`);
      if (!tests.some((t) => t.hidden)) fail(where, "needs at least one hidden test");
    }
    if (used.has(sameness(q))) fail(where, "repeats a question used elsewhere in the course");
    return buildQuestion({ ...q, points: FINAL_POINTS }, where, { warmup: false });
  }).filter((r): r is QuestionRow => r !== null);
  const total = rows.reduce((s, r) => s + r.points, 0);
  if (total !== 100) fail(FINAL_TITLE, `worth ${total} points, not 100`);
  return rows;
}

async function main() {
  const rows = build();
  fs.rmSync(TMP, { recursive: true, force: true });
  const s = FINAL_SETTINGS;
  console.log(`${FINAL_CHAPTER}: ${runCount()} program runs`);
  console.log(`  ${s.style} ${FINAL_TITLE} · ${rows.length} soal · ${rows.reduce((n, r) => n + r.points, 0)} poin · ${s.timeLimitMinutes}′ · ${s.maxAttempts}×`);
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("✓ every solution passes its tests, every starter fails, every key accepted by the real grader");
  if (mode === "validate") return;

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const course = await db.course.findFirst({
      where: { title: COURSE_TITLE },
      select: { id: true, title: true, chapters: { select: { id: true, title: true, order: true } } },
    });
    if (!course) throw new Error(`No course titled "${COURSE_TITLE}"`);
    let chapter = course.chapters.find((c) => c.title === FINAL_CHAPTER) ?? null;
    const order = Math.max(-1, ...course.chapters.map((c) => c.order)) + 1;
    const live = chapter
      ? await db.quiz.findFirst({
          where: { chapterId: chapter.id, title: FINAL_TITLE },
          select: { id: true, status: true, _count: { select: { submissions: true, timedSessions: true } } },
        })
      : null;
    console.log(`\n${course.title} · ${FINAL_CHAPTER}${chapter ? "" : ` (not there yet: apply creates it at order ${order})`}`);
    if (live) console.log(`  ${live.status} ${FINAL_TITLE} (${live._count.submissions} submissions, ${live._count.timedSessions} started)`);

    const data = {
      title: FINAL_TITLE,
      ...FINAL_SETTINGS,
      questions: { create: rows.map((r, n) => ({ ...r, order: n, correctAnswer: r.correctAnswer as object })) },
    };

    if (mode === "plan") {
      console.log(live ? "→ exists; sync rewrites it while nobody has started" : `→ apply would create, as DRAFT: ${FINAL_TITLE}`);
      return;
    }
    if (mode === "apply") {
      if (live) throw new Error("already created — use sync");
      if (!chapter) {
        chapter = await db.chapter.create({ data: { courseId: course.id, title: FINAL_CHAPTER, order }, select: { id: true, title: true, order: true } });
        console.log(`✓ created chapter ${FINAL_CHAPTER} at order ${order}`);
      }
      await db.quiz.create({ data: { chapterId: chapter.id, lessonId: null, status: "DRAFT", ...data } });
      console.log(`✓ created DRAFT ${FINAL_TITLE}`);
      return;
    }
    if (mode === "publish") {
      if (!live) throw new Error("not created yet — run apply first");
      await db.quiz.update({ where: { id: live.id }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${FINAL_TITLE}`);
      return;
    }
    // sync
    if (!live) throw new Error("not created yet — run apply first");
    if (live._count.submissions || live._count.timedSessions) {
      console.log(`  keep ${FINAL_TITLE} (already started — not rewritten)`);
      return;
    }
    await db.$transaction(
      async (tx) => {
        await tx.question.deleteMany({ where: { quizId: live.id } });
        await tx.quiz.update({ where: { id: live.id }, data });
      },
      { timeout: 120_000 }
    );
    console.log(`  rewrite ${FINAL_TITLE}`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
