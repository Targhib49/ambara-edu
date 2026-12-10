/**
 * Adds the after-lesson pairs (Pemanasan + Uji pemahaman) to a Basic Python
 * chapter whose lessons already exist and may be live — the step-by-step if
 * and loop units — and gives the chapter its "Bab N: …" title. The lessons
 * themselves are never touched, so students' lesson and guided progress
 * stays valid.
 *
 *   npx tsx scripts/setup-python-pairs.ts 5 validate   runs every program, every key through the real grader; no database
 *   npx tsx scripts/setup-python-pairs.ts 5 plan       validate + what apply would do (read-only)
 *   npx tsx scripts/setup-python-pairs.ts 5 apply      renames the chapter, adds the pairs as DRAFT
 *   npx tsx scripts/setup-python-pairs.ts 5 apply --replace   rebuilds pairs no student has worked in yet
 *   npx tsx scripts/setup-python-pairs.ts 5 publish    publishes the pairs
 *   options: --course "<title>" (default "Basic Python")
 *
 * For the live site (only with Targhib's OK): npm run prod -- npx tsx scripts/setup-python-pairs.ts 5 plan
 */
import "dotenv/config";
import fs from "fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { TMP, fail, problems, runCount } from "./content/python-build";
import { buildQuestion, type QuestionRow } from "./content/python-quiz-build";
import { checkTitle, warmupTitle } from "./content/python-quiz";
import { PYTHON_BAB5, type LivePairs } from "./content/python-bab5";
import { PYTHON_BAB6 } from "./content/python-bab6";

const UNITS: Record<string, LivePairs> = { "5": PYTHON_BAB5, "6": PYTHON_BAB6 };

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
const content = UNITS[key];
if (!content || !["validate", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-python-pairs.ts <${Object.keys(UNITS).join("|")}> validate|plan|apply|publish [--replace] [--course <title>]`);
  process.exit(1);
}
const arg = (name: string) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const COURSE_TITLE = arg("--course") ?? "Basic Python";

type BuiltPair = { lessonTitle: string; warmup: QuestionRow[]; check: QuestionRow[] };

function build(): BuiltPair[] {
  if (!/^Bab \d+:/.test(content.chapterTitle)) fail(content.chapterTitle, 'the chapter title must start with "Bab N:"');
  const titles = content.pairs.map((p) => p.lessonTitle);
  if (JSON.stringify(titles) !== JSON.stringify(content.lessonTitles))
    fail(content.chapterTitle, "the pairs must follow the unit's lessons one for one, in order");
  return content.pairs.map((pair) => {
    const rows = (qs: typeof pair.warmup, label: string, warmup: boolean) =>
      qs.map((q, k) => buildQuestion(q, `${pair.lessonTitle} › ${label} ${k + 1} (${q.kind})`, { warmup })).filter((r): r is QuestionRow => r !== null);
    const warmup = rows(pair.warmup, "Pemanasan", true);
    const check = rows(pair.check, "Uji pemahaman", false);
    if (warmup.length < 4) fail(pair.lessonTitle, `only ${warmup.length} Pemanasan questions`);
    if (check.length < 8) fail(pair.lessonTitle, `only ${check.length} Uji pemahaman questions`);
    const seen = new Set<string>();
    for (const q of [...warmup, ...check]) {
      const sig = q.prompt + JSON.stringify(q.correctAnswer);
      if (seen.has(sig)) fail(pair.lessonTitle, `a question appears twice: ${q.prompt.slice(0, 60)}`);
      seen.add(sig);
    }
    return { lessonTitle: pair.lessonTitle, warmup, check };
  });
}

async function main() {
  const pairs = build();
  fs.rmSync(TMP, { recursive: true, force: true });
  const kinds = (rows: QuestionRow[]) => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.type] = (c[r.type] ?? 0) + 1;
    return Object.entries(c).map(([k, v]) => `${k} ${v}`).join(", ");
  };
  console.log(`${content.chapterTitle} (pairs for ${pairs.length} existing lessons), ${runCount()} program runs`);
  for (const p of pairs) {
    console.log(`  ${p.lessonTitle}`);
    console.log(`    Pemanasan ${p.warmup.length} q · ${kinds(p.warmup)}`);
    console.log(`    Uji pemahaman ${p.check.length} q, ${p.check.reduce((s, q) => s + q.points, 0)} poin · ${kinds(p.check)}`);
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
      select: { id: true, title: true, status: true, chapters: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } } },
    });
    if (!course) throw new Error(`No course titled "${COURSE_TITLE}"`);
    const chapter = course.chapters.find((c) => c.title === content.chapterTitle) ?? course.chapters.find((c) => c.title === content.currentTitle);
    if (!chapter) throw new Error(`No chapter "${content.currentTitle}" or "${content.chapterTitle}" in "${COURSE_TITLE}"`);
    const lessons = await db.lesson.findMany({ where: { chapterId: chapter.id }, select: { id: true, title: true, status: true } });
    const lessonId = new Map(lessons.map((l) => [l.title, l.id]));
    const missing = content.lessonTitles.filter((t) => !lessonId.has(t));
    if (missing.length) throw new Error(`Lessons not found in "${chapter.title}": ${missing.join("; ")}`);
    const pairTitles = pairs.flatMap((p) => [warmupTitle(p.lessonTitle), checkTitle(p.lessonTitle)]);

    if (mode === "publish") {
      const q = await db.quiz.updateMany({ where: { chapterId: chapter.id, title: { in: pairTitles }, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${q.count} pair quizzes of "${chapter.title}" (course is ${course.status})`);
      return;
    }

    console.log(`\nCourse: "${course.title}" (${course.status})`);
    for (const c of course.chapters) console.log(`  [${c.order}] ${c.title}`);
    console.log(`Lessons in "${chapter.title}": ${lessons.length} (${lessons.filter((l) => l.status === "PUBLISHED").length} published) — left untouched`);
    if (chapter.title !== content.chapterTitle) console.log(`→ rename "${chapter.title}" → "${content.chapterTitle}"`);

    const existing = await db.quiz.findMany({
      where: { chapterId: chapter.id, title: { in: pairTitles } },
      select: { id: true, title: true, _count: { select: { submissions: true, timedSessions: true, practiceProgress: true } } },
    });
    const replace = process.argv.includes("--replace");
    if (existing.length && !replace) {
      console.error(`${existing.length} pair quiz(zes) already exist. Pass --replace to rebuild them.`);
      process.exit(1);
    }
    if (existing.some((q) => q._count.submissions + q._count.timedSessions + q._count.practiceProgress > 0)) {
      console.error("Refusing --replace: a student has already worked in one of these pairs.");
      process.exit(1);
    }
    if (existing.length) console.log(`→ ${existing.length} existing pair quizzes will be rebuilt (no student work in them).`);
    console.log(`→ ${pairs.length * 2} pair quizzes added, all DRAFT.`);
    if (mode === "plan") return;

    await db.$transaction(
      async (tx) => {
        if (chapter.title !== content.chapterTitle) await tx.chapter.update({ where: { id: chapter.id }, data: { title: content.chapterTitle } });
        if (existing.length) await tx.quiz.deleteMany({ where: { id: { in: existing.map((q) => q.id) } } });
        let stamp = Date.now();
        for (const pair of pairs) {
          for (const [title, style, rows] of [
            [warmupTitle(pair.lessonTitle), "WARMUP", pair.warmup],
            [checkTitle(pair.lessonTitle), "CHECK", pair.check],
          ] as const) {
            await tx.quiz.create({
              data: {
                chapterId: chapter.id,
                lessonId: lessonId.get(pair.lessonTitle)!,
                title,
                style,
                status: "DRAFT",
                // A second apart, so the pair lists Pemanasan first.
                createdAt: new Date((stamp += 1000)),
                questions: { create: rows.map((r, order) => ({ ...r, order, correctAnswer: r.correctAnswer as object })) },
              },
            });
          }
        }
      },
      { timeout: 120_000 }
    );
    console.log(`✓ applied to "${course.title}" — pairs DRAFT. Publish with: ${key} publish`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
