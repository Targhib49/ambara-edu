/**
 * Adds the Matematika SMP Kelas 7 tests (scripts/content/math-tests-*.ts; the
 * format is described in math-tests-types.ts).
 *
 *   npx tsx scripts/setup-math-tests.ts <1-6|final|all> validate   offline: every key, size, points and duplicates
 *   npx tsx scripts/setup-math-tests.ts <key> plan                 read-only: what exists, what apply would create
 *   npx tsx scripts/setup-math-tests.ts <key> apply                creates the tests as DRAFT (a missing final chapter too)
 *   npx tsx scripts/setup-math-tests.ts <key> publish              publishes them
 *   npx tsx scripts/setup-math-tests.ts <key> sync                 rewrites changed tests nobody has taken yet
 *
 * Chapter-level quizzes are listed by createdAt, so apply stamps them one
 * second apart in the content's order. Nothing is ever deleted that a student
 * has submitted.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { gradeForQuiz, gradeQuestion } from "../src/lib/quiz/grading";
import { questionRow, type Question } from "./content/math-types";
import { TEST_SIZE, type TestContent, type TestQuiz } from "./content/math-tests-types";
import { TESTS_BAB1 } from "./content/math-tests-bab1";
import { TESTS_BAB2 } from "./content/math-tests-bab2";
import { TESTS_BAB3 } from "./content/math-tests-bab3";
import { TESTS_BAB4 } from "./content/math-tests-bab4";
import { TESTS_BAB5 } from "./content/math-tests-bab5";
import { TESTS_BAB6 } from "./content/math-tests-bab6";
import { TESTS_FINAL } from "./content/math-tests-final";
import { BAB1_PAIRS } from "./content/math-bab1-pairs";
import { BAB2_PAIRS } from "./content/math-bab2-pairs";
import { BAB3_PAIRS } from "./content/math-bab3-pairs";
import { BAB4_PAIRS } from "./content/math-bab4-pairs";
import { BAB5_PAIRS } from "./content/math-bab5-pairs";
import { BAB6_PAIRS } from "./content/math-bab6-pairs";

const CONTENT: Record<string, TestContent> = {
  "1": TESTS_BAB1, "2": TESTS_BAB2, "3": TESTS_BAB3, "4": TESTS_BAB4, "5": TESTS_BAB5, "6": TESTS_BAB6, final: TESTS_FINAL,
};
const PAIRS = [BAB1_PAIRS, BAB2_PAIRS, BAB3_PAIRS, BAB4_PAIRS, BAB5_PAIRS, BAB6_PAIRS];
const BACKUP_DIR = path.resolve(__dirname, "../../Elementary Maths and Python/Mid Math/Buku/backups");

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "plan";
if (!(key in CONTENT) && !(key === "all" && mode === "validate")) {
  console.error(`usage: npx tsx scripts/setup-math-tests.ts <${Object.keys(CONTENT).join("|")}|all> <validate|plan|apply|publish|sync>`);
  process.exit(1);
}

/** The response a student who knows the answer gives, and one who doesn't. */
function responses(q: Question): { right: unknown; wrong: unknown } {
  switch (q.type) {
    case "MULTIPLE_CHOICE": return { right: { letter: q.answer }, wrong: { letter: q.answer === "A" ? "B" : "A" } };
    case "MULTI_SELECT": return { right: { letters: q.answer }, wrong: { letters: q.answer.slice(1) } };
    case "NUMERIC": return { right: { value: q.answer }, wrong: { value: q.answer + 1 } };
    case "FRACTION": return { right: { value: q.answer }, wrong: { value: "999/1000" } };
    case "STEPS": return { right: { steps: q.steps.map((s) => s.answer) }, wrong: { steps: q.steps.map(() => "x") } };
    case "MULTI_PART": return { right: { parts: q.parts.map((p) => p.answer) }, wrong: { parts: q.parts.map(() => "x") } };
    case "FIND_MISTAKE":
      return { right: { lineIndex: q.wrongIndex, correction: q.correction }, wrong: { lineIndex: q.wrongIndex === 0 ? 1 : 0, correction: "" } };
    case "CODE":
    case "WORKED":
      return { right: null, wrong: null };
  }
}

const norm = (s: string) => s.replace(/^\[[^\]]*\]\s*/, "").replace(/\s+/g, " ").trim().toLowerCase();
/** What makes a question the same question: its prompt and, for choices, its options. */
const sameness = (q: Question) => norm(q.prompt) + ("options" in q ? " | " + q.options.join(" | ") : "");

function validateQuiz(quiz: TestQuiz, problems: string[]) {
  const penalty = quiz.settings.wrongPenalty ?? null;
  if (quiz.questions.length !== TEST_SIZE) problems.push(`${quiz.title}: ${quiz.questions.length} soal, not ${TEST_SIZE}`);
  const total = quiz.questions.reduce((n, q) => n + q.points, 0);
  if (total !== (penalty ? 4 * TEST_SIZE : 100)) problems.push(`${quiz.title}: worth ${total} points`);
  if (quiz.style === "EXAM" && quiz.settings.maxAttempts !== 1) problems.push(`${quiz.title}: an exam is one attempt`);
  quiz.questions.forEach((q, i) => {
    const at = `${quiz.title} #${i + 1}`;
    let row;
    try {
      row = questionRow(q);
    } catch (e) {
      problems.push(`${at}: ${(e as Error).message}`);
      return;
    }
    if (q.type === "CODE" || q.type === "WORKED") problems.push(`${at}: ${q.type} waits for the tutor; tests are auto-graded only`);
    if (penalty && q.type !== "MULTIPLE_CHOICE") problems.push(`${at}: a minus-scored test is multiple choice only`);
    const texts = [q.prompt, q.explanation];
    if (q.type === "MULTIPLE_CHOICE" || q.type === "MULTI_SELECT") {
      texts.push(...q.options);
      if (q.options.length < 2 || q.options.length > 4) problems.push(`${at}: needs 2–4 options`);
      if (new Set(q.options).size !== q.options.length) problems.push(`${at}: duplicate options`);
      const letters = q.type === "MULTIPLE_CHOICE" ? [q.answer] : q.answer;
      for (const l of letters) if ("ABCD".indexOf(l) >= q.options.length) problems.push(`${at}: answer ${l} out of range`);
      if (q.options.some((o) => /\b(pilihan|opsi) [A-D]\b|\b[A-D] dan [A-D]\b|semua (benar|salah)/i.test(o)))
        problems.push(`${at}: an option refers to others, which breaks when options are shuffled`);
    }
    for (const t of texts) if (/[$\\]/.test(t)) problems.push(`${at}: LaTeX in "${t.slice(0, 40)}…" (Unicode maths only)`);
    if (!q.explanation.trim()) problems.push(`${at}: no explanation`);
    const graded = { type: row.type, points: q.points, correctAnswer: row.correctAnswer };
    const { right, wrong } = responses(q);
    const g = gradeQuestion(graded, right);
    if (g.status !== "AUTO_GRADED" || g.earnedPoints !== q.points) problems.push(`${at}: the key earns ${g.earnedPoints}/${q.points} (${g.status})`);
    const w = gradeForQuiz({ wrongPenalty: penalty }, graded, wrong);
    if (w.earnedPoints !== -(penalty ?? 0)) problems.push(`${at}: a wrong answer earns ${w.earnedPoints}`);
    if (penalty && gradeForQuiz({ wrongPenalty: penalty }, graded, null).earnedPoints !== 0) problems.push(`${at}: a blank answer is not 0`);
  });
  const types = Object.entries(quiz.questions.reduce<Record<string, number>>((m, q) => ((m[q.type] = (m[q.type] ?? 0) + 1), m), {}))
    .map(([t, n]) => `${t} ${n}`).join(", ");
  console.log(`  ${quiz.style.padEnd(6)} ${quiz.title.padEnd(52)} ${quiz.questions.length} soal · ${total} poin · ${quiz.settings.timeLimitMinutes}′ · ${quiz.settings.maxAttempts}× ${penalty ? `· −${penalty}` : ""}  ${types}`);
}

function validate(keys: string[]) {
  const problems: string[] = [];
  for (const k of keys) {
    console.log(`\n${CONTENT[k].chapterTitle}`);
    for (const quiz of CONTENT[k].quizzes) validateQuiz(quiz, problems);
  }
  // A question appears in at most one test; reuse from the after-lesson pairs is reported, not refused.
  const seen = new Map<string, string>();
  for (const c of Object.values(CONTENT))
    for (const quiz of c.quizzes)
      for (const [i, q] of quiz.questions.entries()) {
        const n = sameness(q);
        const other = seen.get(n);
        if (other && (keys.includes(Object.keys(CONTENT).find((k) => CONTENT[k] === c)!)))
          problems.push(`${quiz.title} #${i + 1} repeats ${other}: "${q.prompt.slice(0, 60)}…"`);
        seen.set(n, `${quiz.title} #${i + 1}`);
      }
  const pairPrompts = new Set(PAIRS.flatMap((b) => b.sesi.flatMap((s) => [...s.warmup.questions, ...s.check.questions].map((q) => sameness(q as Question)))));
  for (const k of keys)
    for (const quiz of CONTENT[k].quizzes) {
      const n = quiz.questions.filter((q) => pairPrompts.has(sameness(q))).length;
      if (n) console.log(`  · ${quiz.title}: ${n} question(s) also in an after-lesson pair`);
    }
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n  ` + problems.join("\n  "));
    process.exit(1);
  }
  console.log("\n✓ content valid; every key accepted and a wrong answer rejected by the real grader");
}

async function main() {
  const keys = key === "all" ? Object.keys(CONTENT) : [key];
  validate(keys);
  if (mode === "validate") return;
  if (!["plan", "apply", "publish", "sync"].includes(mode)) throw new Error(`unknown mode "${mode}"`);
  const content = CONTENT[key];

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const course = await db.course.findFirstOrThrow({
      where: { OR: ["Matematika SMP Kelas 7", "Intermediate Math"].map((t) => ({ title: { contains: t, mode: "insensitive" as const } })) },
      include: { chapters: true },
    });
    const byPrefix = /^Bab \d+:$/.test(content.chapterTitle);
    let chapter = course.chapters.find((c) => (byPrefix ? c.title.startsWith(content.chapterTitle) : c.title === content.chapterTitle)) ?? null;
    const titles = content.quizzes.map((q) => q.title);

    if (!chapter) {
      if (byPrefix) throw new Error(`no chapter "${content.chapterTitle}…" in ${course.title}`);
      const order = Math.max(-1, ...course.chapters.map((c) => c.order)) + 1;
      console.log(`\n${course.title} · ${content.chapterTitle} (not there yet: apply creates it at order ${order})`);
      if (mode === "plan") {
        console.log(`apply would create, in this order, as DRAFT:\n  ${titles.join("\n  ")}`);
        return;
      }
      if (mode !== "apply") throw new Error("run apply first");
      chapter = await db.chapter.create({ data: { courseId: course.id, title: content.chapterTitle, order } });
      console.log("✓ chapter created");
    }

    const existing = await db.quiz.findMany({
      where: { chapterId: chapter.id, lessonId: null },
      orderBy: { createdAt: "asc" },
      include: { _count: { select: { submissions: true, questions: true, timedSessions: true } } },
    });
    console.log(`\n${course.title} · ${chapter.title} — chapter-level quizzes now:`);
    for (const q of existing) console.log(`  ${q.status.padEnd(9)} ${q.style.padEnd(8)} ${q.title} (${q._count.questions} soal, ${q._count.submissions} submissions)`);
    const mine = existing.filter((q) => titles.includes(q.title));

    if (mode === "plan") {
      if (mine.length) console.log(`\nalready created: ${mine.map((q) => `${q.title} (${q.status})`).join(", ")}`);
      const missing = titles.filter((t) => !mine.some((q) => q.title === t));
      if (missing.length) console.log(`\napply would create, in this order, as DRAFT:\n  ${missing.join("\n  ")}`);
      return;
    }

    const create = (quiz: TestQuiz, createdAt: Date) => ({
      chapterId: chapter!.id,
      lessonId: null,
      title: quiz.title,
      style: quiz.style,
      status: "DRAFT" as const,
      createdAt,
      ...quiz.settings,
      questions: { create: quiz.questions.map((q, order) => ({ order, prompt: q.prompt, points: q.points, explanation: q.explanation, ...questionRow(q) })) },
    });

    if (mode === "apply") {
      if (mine.length) throw new Error(`already created (${mine.map((q) => q.title).join(", ")}) — use sync`);
      const base = Date.now();
      for (const [i, quiz] of content.quizzes.entries()) {
        await db.quiz.create({ data: create(quiz, new Date(base + i * 1000)) });
        console.log(`✓ created DRAFT ${quiz.style} ${quiz.title}`);
      }
      return;
    }

    if (mode === "sync") {
      const full = await db.quiz.findMany({ where: { id: { in: mine.map((q) => q.id) } }, include: { questions: { orderBy: { order: "asc" } }, _count: { select: { submissions: true, timedSessions: true } } } });
      fs.mkdirSync(BACKUP_DIR, { recursive: true });
      const file = path.join(BACKUP_DIR, `tests-${key}-before-sync-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
      fs.writeFileSync(file, JSON.stringify(full, null, 1));
      console.log(`backup → ${file}`);
      const base = full.length ? Math.min(...full.map((q) => q.createdAt.getTime())) : Date.now();
      await db.$transaction(async (tx) => {
        for (const [i, quiz] of content.quizzes.entries()) {
          const createdAt = new Date(base + i * 1000);
          const live = full.find((q) => q.title === quiz.title);
          if (!live) {
            await tx.quiz.create({ data: create(quiz, createdAt) });
            console.log(`  create  ${quiz.title}`);
            continue;
          }
          if (live._count.submissions || live._count.timedSessions) {
            console.log(`  keep    ${quiz.title} (already taken — not rewritten)`);
            continue;
          }
          await tx.question.deleteMany({ where: { quizId: live.id } });
          const { questions, chapterId: _c, lessonId: _l, status: _s, ...rest } = create(quiz, createdAt);
          await tx.quiz.update({ where: { id: live.id }, data: { ...rest, questions } });
          console.log(`  rewrite ${quiz.title}`);
        }
      }, { timeout: 120_000 });
      return;
    }

    // publish
    if (mine.length !== content.quizzes.length) throw new Error(`expected ${content.quizzes.length} tests from apply, found ${mine.length}`);
    await db.quiz.updateMany({ where: { id: { in: mine.map((q) => q.id) } }, data: { status: "PUBLISHED" } });
    console.log(`✓ published ${mine.length} tests in ${chapter.title}`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
