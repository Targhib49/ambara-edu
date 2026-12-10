/**
 * Adds the two chapter tests of a revamped Basic Python chapter — Ujian Bab
 * and Ujian Tantangan Bab (format in scripts/content/python-tests.ts) — as
 * chapter-level quizzes at the end of that "Bab N: …" chapter.
 *
 *   npx tsx scripts/setup-python-tests.ts 1 validate   runs every program, every key through the real grader; no database
 *   npx tsx scripts/setup-python-tests.ts 1 plan       validate + what apply would do (read-only)
 *   npx tsx scripts/setup-python-tests.ts 1 apply      creates both tests as DRAFT
 *   npx tsx scripts/setup-python-tests.ts 1 publish    publishes them
 *   npx tsx scripts/setup-python-tests.ts 1 sync       rewrites a test nobody has started yet
 *   options: --course "<title>" (default "Basic Python")
 *
 * For the live site (only with Targhib's OK): npm run prod -- npx tsx scripts/setup-python-tests.ts 1 plan
 */
import "dotenv/config";
import fs from "fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { TMP, fail, problems, runCount } from "./content/python-build";
import { buildQuestion, type QuestionRow } from "./content/python-quiz-build";
import type { PyQuestion } from "./content/python-quiz";
import { TEST_POINTS, TEST_SETTINGS, TEST_SIZE, testTitle, type PyTestSet, type TestKind } from "./content/python-tests";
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

const TESTS: Record<string, PyTestSet> = { "1": TESTS_BAB1, "2": TESTS_BAB2, "3": TESTS_BAB3, "4": TESTS_BAB4, "5": TESTS_BAB5, "6": TESTS_BAB6, "7": TESTS_BAB7, "8": TESTS_BAB8, "9": TESTS_BAB9, "10": TESTS_BAB10, "11": TESTS_BAB11 };

/** Every chapter's after-lesson pair questions, which a test may not repeat. */
const PAIRS: Record<string, PyQuestion[]> = Object.fromEntries(
  [PYTHON_BAB1, PYTHON_BAB2, PYTHON_BAB3, PYTHON_BAB4, PYTHON_BAB7, PYTHON_BAB8, PYTHON_BAB9, PYTHON_BAB10, PYTHON_BAB11]
    .map((c) => [c.chapterTitle, c.lessons.flatMap((l) => [...l.warmup, ...l.check])] as const)
    .concat([PYTHON_BAB5, PYTHON_BAB6].map((u) => [u.chapterTitle, u.pairs.flatMap((p) => [...p.warmup, ...p.check])] as const))
);

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
const content = TESTS[key];
if (!content || !["validate", "plan", "apply", "publish", "sync"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-python-tests.ts <${Object.keys(TESTS).join("|")}> validate|plan|apply|publish|sync [--course <title>]`);
  process.exit(1);
}
const arg = (name: string) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const COURSE_TITLE = arg("--course") ?? "Basic Python";

type BuiltTest = { kind: TestKind; title: string; rows: QuestionRow[] };

/** What makes two questions the same: the program/prompt and the key. */
const sameness = (q: PyQuestion) => JSON.stringify(q, (k, v) => (["explanation", "hints", "points"].includes(k) ? undefined : v));

function build(): BuiltTest[] {
  const pairSigs = new Set((PAIRS[content.chapterTitle] ?? fail(content.chapterTitle, "no after-lesson pairs found for this chapter") ?? []).map(sameness));
  const seen = new Map<string, string>();
  return (["normal", "challenge"] as const).map((kind) => {
    const title = testTitle(content.chapterTitle, kind);
    const qs = content[kind];
    if (qs.length !== TEST_SIZE) fail(title, `${qs.length} questions, not ${TEST_SIZE}`);
    const rows = qs
      .map((q, i) => {
        const where = `${title} #${i + 1} (${q.kind})`;
        const sig = sameness(q);
        if (pairSigs.has(sig)) fail(where, "repeats an after-lesson pair question");
        const other = seen.get(sig);
        if (other) fail(where, `repeats ${other}`);
        seen.set(sig, where);
        if (q.hints?.length) fail(where, "tests show no hints; leave them out");
        return buildQuestion({ ...q, points: TEST_POINTS }, where, { warmup: false });
      })
      .filter((r): r is QuestionRow => r !== null);
    const total = rows.reduce((s, r) => s + r.points, 0);
    if (total !== TEST_SIZE * TEST_POINTS) fail(title, `worth ${total} points`);
    return { kind, title, rows };
  });
}

async function main() {
  const tests = build();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`${content.chapterTitle}: tests, ${runCount()} program runs`);
  for (const t of tests) {
    const s = TEST_SETTINGS[t.kind];
    const c: Record<string, number> = {};
    for (const r of t.rows) c[r.type] = (c[r.type] ?? 0) + 1;
    console.log(`  ${s.style.padEnd(6)} ${t.title} · ${t.rows.length} soal · ${t.rows.reduce((n, r) => n + r.points, 0)} poin · ${s.timeLimitMinutes}′ · ${s.maxAttempts}×`);
    console.log(`         ${Object.entries(c).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  }
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("✓ every program ran as stated; every key accepted and a wrong answer rejected by the real grader");
  if (mode === "validate") return;

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const course = await db.course.findFirst({
      where: { title: COURSE_TITLE },
      select: { title: true, chapters: { select: { id: true, title: true } } },
    });
    if (!course) throw new Error(`No course titled "${COURSE_TITLE}"`);
    const chapter = course.chapters.find((c) => c.title === content.chapterTitle);
    if (!chapter) throw new Error(`No chapter "${content.chapterTitle}" in "${COURSE_TITLE}" — build the chapter first`);
    const existing = await db.quiz.findMany({
      where: { chapterId: chapter.id, title: { in: tests.map((t) => t.title) } },
      select: { id: true, title: true, status: true, createdAt: true, _count: { select: { submissions: true, timedSessions: true } } },
    });
    console.log(`\n${course.title} · ${chapter.title}`);
    for (const q of existing) console.log(`  ${q.status.padEnd(9)} ${q.title} (${q._count.submissions} submissions, ${q._count.timedSessions} started)`);

    const data = (t: BuiltTest, createdAt: Date) => ({
      title: t.title,
      ...TEST_SETTINGS[t.kind],
      createdAt,
      questions: { create: t.rows.map((r, order) => ({ ...r, order, correctAnswer: r.correctAnswer as object })) },
    });

    if (mode === "plan") {
      const missing = tests.filter((t) => !existing.some((q) => q.title === t.title));
      if (missing.length) console.log(`→ apply would create, as DRAFT: ${missing.map((t) => t.title).join(", ")}`);
      else console.log("→ both exist; sync rewrites those nobody has started");
      return;
    }
    if (mode === "apply") {
      if (existing.length) throw new Error(`already created (${existing.map((q) => q.title).join(", ")}) — use sync`);
      // A second apart, so Ujian Bab lists before Ujian Tantangan.
      const base = Date.now();
      for (const [i, t] of tests.entries()) {
        await db.quiz.create({ data: { chapterId: chapter.id, lessonId: null, status: "DRAFT", ...data(t, new Date(base + i * 1000)) } });
        console.log(`✓ created DRAFT ${t.title}`);
      }
      return;
    }
    if (mode === "publish") {
      if (existing.length !== tests.length) throw new Error(`expected ${tests.length} tests from apply, found ${existing.length}`);
      const r = await db.quiz.updateMany({ where: { id: { in: existing.map((q) => q.id) } }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${r.count} tests in ${chapter.title}`);
      return;
    }
    // sync
    await db.$transaction(
      async (tx) => {
        for (const [i, t] of tests.entries()) {
          const live = existing.find((q) => q.title === t.title);
          if (!live) {
            await tx.quiz.create({ data: { chapterId: chapter.id, lessonId: null, status: "DRAFT", ...data(t, new Date(Date.now() + i * 1000)) } });
            console.log(`  create  ${t.title} (DRAFT)`);
          } else if (live._count.submissions || live._count.timedSessions) {
            console.log(`  keep    ${t.title} (already started — not rewritten)`);
          } else {
            await tx.question.deleteMany({ where: { quizId: live.id } });
            await tx.quiz.update({ where: { id: live.id }, data: data(t, live.createdAt) });
            console.log(`  rewrite ${t.title}`);
          }
        }
      },
      { timeout: 120_000 }
    );
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
