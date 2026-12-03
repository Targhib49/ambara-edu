/**
 * Adds the after-lesson pair to Intermediate Math Sesi (Targhib, 2026-12-02):
 * a Pemanasan (WARMUP, step hints, ungraded) then an Uji pemahaman (CHECK,
 * graded, ~20 soal) from scripts/content/math-bab<N>-pairs.ts.
 *
 *   npx tsx scripts/setup-math-pairs.ts 1 validate   offline: shapes, house rules, every answer through the real grader
 *   npx tsx scripts/setup-math-pairs.ts 1 plan       read-only: the live lessons, their quizzes, and what apply/publish would do
 *   npx tsx scripts/setup-math-pairs.ts 1 apply      backup, then creates the pairs as DRAFT (old quizzes untouched)
 *   npx tsx scripts/setup-math-pairs.ts 1 publish    backup, then publishes the pairs and archives the quizzes they replace
 *   … --sesi 1,2          only these Sesi (numbers as in the lesson titles)
 *   … --create-course     LOCAL ONLY: first builds a local Intermediate Math Bab <N> from the content files to test on
 *
 * Students' work is never touched: apply only adds quizzes; publish archives
 * a replaced quiz (DRAFT, "[Arsip] " title, detached from its lesson), which
 * keeps its submissions. apply refuses a Sesi whose pair already exists.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { blockDataSchemas } from "../src/lib/blocks/schema";
import { gradeQuestion } from "../src/lib/quiz/grading";
import { isPracticeCorrect, isPracticable } from "../src/lib/quiz/practice";
import { questionRow, type Question } from "./content/math-types";
import type { BabPairs, SesiPair, WarmupQuestion } from "./content/math-pairs-types";
import { BAB1_PAIRS } from "./content/math-bab1-pairs";
import { BAB2_PAIRS } from "./content/math-bab2-pairs";
import { BAB3_PAIRS } from "./content/math-bab3-pairs";
import { BAB4_PAIRS } from "./content/math-bab4-pairs";
import { BAB5_PAIRS } from "./content/math-bab5-pairs";
import { BAB6_PAIRS } from "./content/math-bab6-pairs";
import { SESI as BAB1_SESI, CHAPTER_TITLE as BAB1_TITLE } from "./content/math-bab1";

const CONTENT: Record<string, BabPairs> = { "1": BAB1_PAIRS, "2": BAB2_PAIRS, "3": BAB3_PAIRS, "4": BAB4_PAIRS, "5": BAB5_PAIRS, "6": BAB6_PAIRS };
// The course was "Intermediate Math" until Dec 2026, then renamed to signal
// grade 7; local fixtures still carry the old name, so match either.
const COURSE_TITLES = ["Matematika SMP Kelas 7", "Intermediate Math"];
const COURSE_TITLE_MATCH = COURSE_TITLES.join(" / ");
const COURSE_WHERE = { OR: COURSE_TITLES.map((t) => ({ title: { contains: t, mode: "insensitive" as const } })) };
const BOOK_DIR = path.resolve(__dirname, "../../Elementary Maths and Python/Mid Math/Buku");
const BACKUP_DIR = path.join(BOOK_DIR, "backups");

const bab = process.argv[2] ?? "";
const mode = process.argv[3] ?? "plan";
const flag = (name: string) => {
  const i = process.argv.indexOf(name);
  return i < 0 ? undefined : process.argv[i + 1] ?? "";
};
const createCourse = process.argv.includes("--create-course");
const content = CONTENT[bab];
if (!content || !["validate", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-math-pairs.ts <${Object.keys(CONTENT).join("|")}> <validate|plan|apply|publish> [--sesi 1,2] [--create-course]`);
  process.exit(1);
}

const escapeRegExp = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sesiNo = (title: string) => Number(title.match(/^Sesi (\d+)/)?.[1] ?? NaN);
const only = flag("--sesi")?.split(",").map(Number);
const scope: SesiPair[] = content.sesi.filter((s) => !only || only.includes(sesiNo(s.lessonTitle)));
if (only && scope.length !== only.length) {
  console.error(`--sesi ${only.join(",")}: content has Sesi ${content.sesi.map((s) => sesiNo(s.lessonTitle)).join(", ")}`);
  process.exit(1);
}

// ─── Offline checks ────────────────────────────────────────────────────────

/** The response a student who knows the answer gives, and one who doesn't. */
function responses(q: Question): { right: unknown; wrong: unknown } {
  switch (q.type) {
    case "MULTIPLE_CHOICE":
      return { right: { letter: q.answer }, wrong: { letter: q.answer === "A" ? "B" : "A" } };
    case "MULTI_SELECT":
      return { right: { letters: q.answer }, wrong: { letters: q.answer.slice(1) } };
    case "NUMERIC":
      return { right: { value: q.answer }, wrong: { value: q.answer + 1 } };
    case "FRACTION":
      return { right: { value: q.answer }, wrong: { value: "999/1000" } };
    case "STEPS":
      return { right: { steps: q.steps.map((s) => s.answer) }, wrong: { steps: q.steps.map(() => "x") } };
    case "MULTI_PART":
      return { right: { parts: q.parts.map((p) => p.answer) }, wrong: { parts: q.parts.map(() => "x") } };
    case "FIND_MISTAKE":
      return {
        right: { lineIndex: q.wrongIndex, correction: q.correction },
        wrong: { lineIndex: q.wrongIndex === 0 ? 1 : 0, correction: "" },
      };
    case "CODE":
    case "WORKED":
      return { right: null, wrong: null };
  }
}

function checkQuestion(q: Question, at: string, kind: "warmup" | "check", problems: string[]) {
  let row;
  try {
    row = questionRow(q);
  } catch (e) {
    problems.push(`${at}: ${(e as Error).message}`);
    return;
  }
  const texts = [q.prompt, q.explanation, ...(kind === "warmup" ? (q as WarmupQuestion).hints : [])];
  if (q.type === "STEPS") texts.push(...q.steps.map((s) => s.prompt));
  if (q.type === "MULTI_PART") texts.push(...q.parts.map((p) => p.prompt));
  if (q.type === "FIND_MISTAKE") texts.push(...q.lines);
  if (q.type === "MULTIPLE_CHOICE" || q.type === "MULTI_SELECT") texts.push(...q.options);
  for (const t of texts) if (/[$\\]/.test(t)) problems.push(`${at}: LaTeX in "${t.slice(0, 40)}…" (Unicode maths only)`);
  // A student types an ASCII minus; an answer written with "−" could never be matched.
  const written = q.type === "STEPS" ? q.steps.map((s) => s.answer) : q.type === "MULTI_PART" ? q.parts.map((p) => p.answer) : [];
  for (const w of written) if (w.includes("−")) problems.push(`${at}: written answer "${w}" uses the Unicode minus`);
  if (q.type === "MULTIPLE_CHOICE" || q.type === "MULTI_SELECT") {
    if (q.options.length < 2 || q.options.length > 4) problems.push(`${at}: needs 2–4 options`);
    if (new Set(q.options).size !== q.options.length) problems.push(`${at}: duplicate options`);
    const letters = q.type === "MULTIPLE_CHOICE" ? [q.answer] : q.answer;
    for (const l of letters) if ("ABCD".indexOf(l) >= q.options.length) problems.push(`${at}: answer ${l} out of range`);
  }
  if (q.type === "FIND_MISTAKE" && q.correction !== "") problems.push(`${at}: FIND_MISTAKE should use correction "" (house rule)`);

  const graded = { type: row.type, points: q.points, correctAnswer: row.correctAnswer };
  const { right, wrong } = responses(q);
  if (kind === "warmup") {
    if (!isPracticable(graded)) problems.push(`${at}: not instantly checkable, so a Pemanasan would skip it`);
    if (!isPracticeCorrect(graded, right)) problems.push(`${at}: the key is not accepted by isPracticeCorrect`);
    if (isPracticeCorrect(graded, wrong)) problems.push(`${at}: a wrong answer is accepted`);
    const hints = (q as WarmupQuestion).hints;
    if (hints.length < 2 || hints.length > 4) problems.push(`${at}: ${hints.length} hints (want 2–4)`);
  } else if (q.type === "CODE") {
    // Code always waits for the tutor; the auto-score comes from the browser runner, so there is no key to check here.
    if (q.tests.length === 0) problems.push(`${at}: a CODE question needs test cases`);
  } else {
    const g = gradeQuestion(graded, right);
    if (g.status !== "AUTO_GRADED" || g.earnedPoints !== q.points) problems.push(`${at}: the key earns ${g.earnedPoints}/${q.points} (${g.status})`);
    const w = gradeQuestion(graded, wrong);
    if (w.earnedPoints !== 0) problems.push(`${at}: a wrong answer earns ${w.earnedPoints}`);
  }
  if (kind === "check") {
    const tier = q.prompt.match(/^\[(Dasar|Menengah|Tantangan)\]/)?.[1];
    if (!tier) problems.push(`${at}: prompt lacks [Dasar]/[Menengah]/[Tantangan] tag`);
    else if (!{ Dasar: [1], Menengah: [2], Tantangan: [3, 4] }[tier]!.includes(q.points)) problems.push(`${at}: ${tier} worth ${q.points} pts`);
  }
}

function validate() {
  const problems: string[] = [];
  for (const s of scope) {
    const w = s.warmup.questions;
    const c = s.check.questions;
    if (!s.warmup.title.endsWith("— Pemanasan")) problems.push(`${s.warmup.title}: title should end "— Pemanasan"`);
    if (!s.check.title.endsWith("— Uji pemahaman")) problems.push(`${s.check.title}: title should end "— Uji pemahaman"`);
    if (w.length < 5 || w.length > 10) problems.push(`${s.warmup.title}: ${w.length} soal (want 5–10)`);
    if (c.length < 18 || c.length > 22) problems.push(`${s.check.title}: ${c.length} soal (want about 20)`);
    w.forEach((q, i) => checkQuestion(q, `${s.warmup.title} #${i + 1}`, "warmup", problems));
    c.forEach((q, i) => checkQuestion(q, `${s.check.title} #${i + 1}`, "check", problems));
    const prompts = [...w, ...c].map((q) => q.prompt);
    for (const p of new Set(prompts)) if (prompts.filter((x) => x === p).length > 1) problems.push(`${s.lessonTitle}: prompt used twice: "${p.slice(0, 50)}…"`);
    const tiers = ["Dasar", "Menengah", "Tantangan"].map((t) => c.filter((q) => q.prompt.startsWith(`[${t}]`)).length);
    const pts = c.reduce((n, q) => n + q.points, 0);
    console.log(`  ${s.lessonTitle.padEnd(58)} Pemanasan ${w.length} soal · Uji ${c.length} soal (${tiers.join("/")}) ${pts} poin${s.check.timeLimitMinutes ? ` · ${s.check.timeLimitMinutes} mnt` : ""}`);
  }
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n  ` + problems.join("\n  "));
    process.exit(1);
  }
  console.log("\n✓ content valid; every key accepted and a wrong answer rejected by the real grader");
}

// ─── Database ──────────────────────────────────────────────────────────────

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

const questionData = (q: Question | WarmupQuestion, order: number) => ({
  order,
  prompt: q.prompt,
  points: q.points,
  explanation: q.explanation,
  hints: "hints" in q ? q.hints : [],
  ...questionRow(q),
});

/** LOCAL ONLY: a stand-in for the live course's Bab, built from the lesson content files. */
async function buildLocalCourse() {
  const host = new URL(process.env.DATABASE_URL!).hostname;
  if (host !== "127.0.0.1" && host !== "localhost") throw new Error(`--create-course is for the local stack only (database is ${host})`);
  if (bab !== "1") throw new Error("--create-course only knows Bab 1 so far");
  if (await db.course.findFirst({ where: COURSE_WHERE })) {
    console.log("local course already exists; --create-course skipped");
    return;
  }
  const tutor = await db.user.findFirst({ where: { role: "TUTOR" } });
  if (!tutor) throw new Error("no tutor user in the local database");
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const course = await db.course.create({
    data: { title: "Intermediate Math (Kelas VII) — lokal", ownerId: tutor.id, status: "PUBLISHED", subject: "Matematika", level: "Kelas VII" },
  });
  const chapter = await db.chapter.create({ data: { courseId: course.id, title: BAB1_TITLE, order: 0 } });
  for (const [i, s] of BAB1_SESI.entries()) {
    const lesson = await db.lesson.create({ data: { chapterId: chapter.id, title: s.title, order: i, status: "PUBLISHED" } });
    const blocks = [];
    for (const b of s.blocks) {
      if (b.type === "MARKDOWN") blocks.push({ type: "MARKDOWN" as const, data: blockDataSchemas.MARKDOWN.parse({ markdown: b.markdown }) });
      if (b.type === "CODE_EDITOR") blocks.push({ type: "CODE_EDITOR" as const, data: blockDataSchemas.CODE_EDITOR.parse({ starterCode: b.starterCode }) });
      if (b.type === "PDF") {
        const bytes = fs.readFileSync(path.join(BOOK_DIR, b.dir, `${b.dir}.pdf`));
        const storagePath = `${lesson.id}/${randomUUID()}-${b.fileName}`;
        const { error } = await supabase.storage.from("attachments").upload(storagePath, bytes, { contentType: "application/pdf" });
        if (error) throw new Error(`upload ${b.fileName}: ${error.message}`);
        blocks.push({
          type: "FILE_ATTACHMENT" as const,
          data: blockDataSchemas.FILE_ATTACHMENT.parse({ storagePath, fileName: b.fileName, mimeType: "application/pdf", sizeBytes: bytes.length, display: "inline" }),
        });
      }
    }
    await db.contentBlock.createMany({ data: blocks.map((b, order) => ({ lessonId: lesson.id, order, ...b })) });
    // As production has it since the 2026-12-02 mapping: the old Latihan Mandiri is the lesson's CHECK.
    await db.quiz.create({
      data: {
        chapterId: chapter.id,
        lessonId: lesson.id,
        title: s.quiz.title,
        style: "CHECK",
        status: "PUBLISHED",
        questions: { create: (s.quiz.questions as Question[]).map((q, order) => questionData(q, order)) },
      },
    });
  }
  const students = await db.user.findMany({ where: { role: "STUDENT" }, select: { id: true } });
  await db.enrollment.createMany({ data: students.map((s) => ({ studentId: s.id, courseId: course.id })), skipDuplicates: true });
  console.log(`local course built: ${course.title}, ${BAB1_SESI.length} lessons, ${students.length} students enrolled`);
}

async function main() {
  validate();
  if (mode === "validate") return;
  if (createCourse) await buildLocalCourse();

  const courses = await db.course.findMany({ where: COURSE_WHERE, include: { chapters: true } });
  if (courses.length !== 1) throw new Error(`expected exactly one course matching "${COURSE_TITLE_MATCH}", found ${courses.length}`);
  const course = courses[0];
  const chapter = course.chapters.find((c) => content.chapterMatch.test(c.title));
  if (!chapter) throw new Error(`course has no chapter matching ${content.chapterMatch}`);
  const lessons = await db.lesson.findMany({
    where: { chapterId: chapter.id },
    include: { quizzes: { include: { _count: { select: { submissions: true, practiceProgress: true, questions: true } } }, orderBy: { createdAt: "asc" } } },
  });

  console.log(`\nCourse  ${course.title} (${course.status})\nChapter ${chapter.title}`);
  const work: { pair: SesiPair; lesson: (typeof lessons)[number] }[] = [];
  const problems: string[] = [];
  for (const pair of scope) {
    const lesson = lessons.find((l) => l.title === pair.lessonTitle);
    if (!lesson) {
      problems.push(`no lesson titled "${pair.lessonTitle}"`);
      continue;
    }
    console.log(`\n  ${lesson.status.padEnd(9)} ${lesson.title}`);
    for (const q of lesson.quizzes) {
      const role = pair.replaces && q.title === pair.replaces ? "→ archived on publish" : q.title === pair.warmup.title || q.title === pair.check.title ? "(ours)" : "(left as it is)";
      console.log(`      ${q.style.padEnd(7)} ${q.status.padEnd(9)} ${q.title}  ${q._count.questions} soal · ${q._count.submissions} submissions · ${q._count.practiceProgress} practice  ${role}`);
    }
    const ours = lesson.quizzes.filter((q) => q.title === pair.warmup.title || q.title === pair.check.title);
    if (mode === "apply" && ours.length) problems.push(`${lesson.title}: the pair already exists; apply refuses to run twice`);
    if (mode === "publish" && ours.length !== 2) problems.push(`${lesson.title}: run apply first (found ${ours.length} of 2 pair quizzes)`);
    if (pair.replaces && !lesson.quizzes.some((q) => q.title === pair.replaces)) console.log(`      note: no quiz titled "${pair.replaces}" to archive`);
    if (mode === "apply" || mode === "plan") console.log(`      + WARMUP DRAFT ${pair.warmup.title} (${pair.warmup.questions.length} soal)\n      + CHECK  DRAFT ${pair.check.title} (${pair.check.questions.length} soal)`);
    work.push({ pair, lesson });
  }
  if (problems.length) throw new Error(problems.join("\n"));
  if (mode === "plan") {
    console.log("\nplan only — nothing changed. `apply` adds the pairs as DRAFT; `publish` then makes them live.");
    return;
  }

  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const local = ["127.0.0.1", "localhost"].includes(new URL(process.env.DATABASE_URL!).hostname);
  const backupFile = path.join(BACKUP_DIR, `${local ? "local-" : ""}bab${bab}-pairs-${mode}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  const quizzesFull = await db.quiz.findMany({ where: { lessonId: { in: work.map((w) => w.lesson.id) } }, include: { questions: true } });
  const blocksFull = await db.contentBlock.findMany({ where: { lessonId: { in: work.map((w) => w.lesson.id) }, type: "MARKDOWN" } });
  fs.writeFileSync(backupFile, JSON.stringify({ course: { id: course.id, title: course.title }, chapter, quizzes: quizzesFull, markdownBlocks: blocksFull }, null, 2));
  console.log(`\nbackup → ${backupFile}`);

  for (const { pair, lesson } of work) {
    if (mode === "apply") {
      await db.$transaction(async (tx) => {
        const base = Date.now();
        // WARMUP first, one second apart, so createdAt order matches the student order too.
        await tx.quiz.create({
          data: {
            chapterId: chapter.id, lessonId: lesson.id, title: pair.warmup.title, style: "WARMUP", status: "DRAFT", createdAt: new Date(base),
            questions: { create: pair.warmup.questions.map((q, i) => questionData(q, i)) },
          },
        });
        await tx.quiz.create({
          data: {
            chapterId: chapter.id, lessonId: lesson.id, title: pair.check.title, style: "CHECK", status: "DRAFT", createdAt: new Date(base + 1000),
            timeLimitMinutes: pair.check.timeLimitMinutes ?? null,
            questions: { create: pair.check.questions.map((q, i) => questionData(q, i)) },
          },
        });
      });
      console.log(`✓ ${lesson.title}: pair added as DRAFT`);
    } else {
      await db.$transaction(async (tx) => {
        await tx.quiz.updateMany({ where: { lessonId: lesson.id, title: { in: [pair.warmup.title, pair.check.title] } }, data: { status: "PUBLISHED" } });
        if (!pair.replaces) return; // a remade Sesi (Bab 4 on): no old quiz, and its closing text already names the pair
        for (const old of lesson.quizzes.filter((q) => q.title === pair.replaces))
          await tx.quiz.update({ where: { id: old.id }, data: { status: "DRAFT", lessonId: null, title: `[Arsip] ${old.title}` } });
        // The lesson's closing text still sends students to the old quiz; point it at the pair.
        const pointer = new RegExp(`Lanjut ke \\*\\*${escapeRegExp(pair.replaces)}\\*\\* \\(\\d+ soal\\)\\.`);
        const blocks = await tx.contentBlock.findMany({ where: { lessonId: lesson.id, type: "MARKDOWN" } });
        const target = blocks.find((b) => pointer.test((b.data as { markdown?: string }).markdown ?? ""));
        if (target) {
          const markdown = (target.data as { markdown: string }).markdown.replace(
            pointer,
            `Lanjut ke **Pemanasan** (${pair.warmup.questions.length} soal, ada petunjuk langkah), lalu **Uji pemahaman** (${pair.check.questions.length} soal, dinilai).`
          );
          await tx.contentBlock.update({ where: { id: target.id }, data: { data: blockDataSchemas.MARKDOWN.parse({ ...(target.data as object), markdown }) } });
        } else console.log(`  note: no "Lanjut ke **${pair.replaces}**" line in the lesson to update`);
      });
      console.log(pair.replaces ? `✓ ${lesson.title}: pair PUBLISHED, "${pair.replaces}" archived, closing text updated` : `✓ ${lesson.title}: pair PUBLISHED`);
    }
  }
  console.log("\ndone.");
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
