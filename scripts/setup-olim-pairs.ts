/**
 * Adds the after-lesson pair to the lessons of one Bab of the merged olympiad
 * course "Persiapan Olimpiade Matematika SMP" (Targhib, 2026-12-10): a
 * Pemanasan (WARMUP, step hints, ungraded) then an Uji pemahaman (CHECK,
 * graded) from scripts/content/olim-pairs-bab<N>.ts. Run after
 * scripts/merge-olympiad.ts, which creates the "Bab N: …" chapters.
 *
 * Three lesson kinds:
 *   Kelas 7 book lessons   both quizzes new
 *   Level 1–3 lessons      Pemanasan exists (old Langkah demi Langkah): apply adds hints; Uji new
 *   MS²C sesi lessons      Uji exists (old Latihan — Sesi N); Pemanasan new
 *
 *   npx tsx scripts/setup-olim-pairs.ts 2 validate   offline: shapes, house rules, repeats, every key through the real grader
 *   npx tsx scripts/setup-olim-pairs.ts 2 dump       offline: the new questions as JSON, for scripts/check-olim-pairs.py
 *   npx tsx scripts/setup-olim-pairs.ts 2 plan       read-only: the live lessons, their quizzes, and what apply/publish would do
 *   npx tsx scripts/setup-olim-pairs.ts 2 apply      backup, then creates the new quizzes as DRAFT and adds the hints
 *   npx tsx scripts/setup-olim-pairs.ts 2 publish    backup, then publishes them and points the lesson text at the pair
 *
 * Students' work is never touched: apply only adds quizzes (refusing a lesson
 * where they exist) and fills empty hint lists; publish flips our new quizzes
 * to PUBLISHED and rewrites one line of a Kelas 7 lesson's intro. For the live
 * site (only with Targhib's OK): npm run prod -- npx tsx scripts/setup-olim-pairs.ts 2 plan
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { blockDataSchemas } from "../src/lib/blocks/schema";
import { gradeQuestion } from "../src/lib/quiz/grading";
import { isPracticeCorrect, isPracticable } from "../src/lib/quiz/practice";
import { questionRow, type ChapterContent, type Question } from "./content/math-types";
import { isNew, type NewCheck, type NewWarmup, type OlimBabPairs, type OlimPair, type WarmupQuestion } from "./content/olim-pairs-types";
import { BAB1_PAIRS } from "./content/olim-pairs-bab1";
import { BAB2_PAIRS } from "./content/olim-pairs-bab2";
import { BAB3_PAIRS } from "./content/olim-pairs-bab3";
import { BAB4_PAIRS } from "./content/olim-pairs-bab4";
import { BAB5_PAIRS } from "./content/olim-pairs-bab5";
import { BAB6_PAIRS } from "./content/olim-pairs-bab6";
import { BAB7_PAIRS } from "./content/olim-pairs-bab7";
import { BAB8_PAIRS } from "./content/olim-pairs-bab8";
import { BAB9_PAIRS } from "./content/olim-pairs-bab9";
import { BAB10_PAIRS } from "./content/olim-pairs-bab10";
// Existing olympiad and Kelas 7 material, so a new question never repeats one.
import { KOMP7_LATIHAN } from "./content/komp7-latihan";
import { KOMP7_SIMULASI } from "./content/komp7-simulasi";
import { OLIM_ALJABAR_CHAPTER, OLIM_GEOMETRI_CHAPTER, OLIM_KOMBINATORIKA_CHAPTER, OLIM_TEORI_BILANGAN_CHAPTER } from "./content/olim-chapters";
import { OLIM_ALJABAR } from "./content/olim-aljabar";
import { OLIM_TEORI_BILANGAN } from "./content/olim-teori-bilangan";
import { OLIM_KOMBINATORIKA } from "./content/olim-kombinatorika";
import { OLIM_GEOMETRI } from "./content/olim-geometri";
import { LV_ALJABAR } from "./content/olim-lv-alj";
import { LV_TEORI_BILANGAN } from "./content/olim-lv-tb";
import { LV_KOMBINATORIKA } from "./content/olim-lv-kom";
import { LV_GEOMETRI } from "./content/olim-lv-geo";

const ALL = [BAB1_PAIRS, BAB2_PAIRS, BAB3_PAIRS, BAB4_PAIRS, BAB5_PAIRS, BAB6_PAIRS, BAB7_PAIRS, BAB8_PAIRS, BAB9_PAIRS, BAB10_PAIRS];
const CONTENT: Record<string, OlimBabPairs> = Object.fromEntries(ALL.map((b) => [String(b.bab), b]));
const COURSE_TITLE = "Persiapan Olimpiade Matematika SMP";
const BACKUP_DIR = path.resolve("backups");

const bab = process.argv[2] ?? "";
const mode = process.argv[3] ?? "plan";
const content = CONTENT[bab];
if (!content || !["validate", "dump", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-olim-pairs.ts <${Object.keys(CONTENT).join("|")}> <validate|dump|plan|apply|publish>`);
  process.exit(1);
}
const escapeRegExp = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The new quizzes of a pair, in student order (WARMUP before CHECK). */
const newQuizzes = (p: OlimPair) => [
  ...(isNew<NewWarmup>(p.warmup) ? [{ kind: "warmup" as const, title: p.warmup.title, questions: p.warmup.questions as Question[] }] : []),
  ...(isNew<NewCheck>(p.check) ? [{ kind: "check" as const, title: p.check.title, questions: p.check.questions, timeLimitMinutes: p.check.timeLimitMinutes }] : []),
];
const warmupTitle = (p: OlimPair) => (isNew<NewWarmup>(p.warmup) ? p.warmup.title : p.warmup.existing);
const checkTitle = (p: OlimPair) => (isNew<NewCheck>(p.check) ? p.check.title : p.check.existing);
const countOf = (p: OlimPair, which: "warmup" | "check", existing: Map<string, number>) => {
  const x = p[which];
  return "questions" in x ? x.questions.length : (existing.get(x.existing) ?? 0);
};

// ─── Offline checks ────────────────────────────────────────────────────────

/** The old level "Langkah demi Langkah" sets, under the title the merge gave them. */
const LANGKAH = new Map<string, Question[]>();
for (const c of [LV_ALJABAR, LV_TEORI_BILANGAN, LV_KOMBINATORIKA, LV_GEOMETRI])
  for (const l of c.levels) for (const q of l.quizzes) if (q.title.startsWith("Langkah demi Langkah — ")) LANGKAH.set(q.title.replace("Langkah demi Langkah — ", "Pemanasan — "), q.questions);

/** Prompts already in use elsewhere, compared without spaces and the [tier] tag. */
const norm = (p: string) => p.replace(/^\[(Dasar|Menengah|Tantangan)\]\s*/, "").replace(/\s+/g, "");
function existingPrompts(): Map<string, string> {
  const seen = new Map<string, string>();
  const add = (where: string, qs: Question[]) => qs.forEach((q) => seen.set(norm(q.prompt), where));
  const chapters: ChapterContent[] = [...KOMP7_LATIHAN, KOMP7_SIMULASI, OLIM_ALJABAR_CHAPTER, OLIM_TEORI_BILANGAN_CHAPTER, OLIM_KOMBINATORIKA_CHAPTER, OLIM_GEOMETRI_CHAPTER];
  for (const c of chapters) for (const q of c.quizzes) add(q.title, q.questions);
  for (const b of [OLIM_ALJABAR, OLIM_TEORI_BILANGAN, OLIM_KOMBINATORIKA, OLIM_GEOMETRI]) for (const s of b.sesi) add(s.quiz.title, s.quiz.questions);
  for (const c of [LV_ALJABAR, LV_TEORI_BILANGAN, LV_KOMBINATORIKA, LV_GEOMETRI]) {
    for (const l of c.levels) for (const q of l.quizzes) add(q.title, q.questions);
    for (const q of c.closing) add(q.title, q.questions);
  }
  for (const other of ALL) if (String(other.bab) !== bab) for (const p of other.pairs) for (const q of newQuizzes(p)) add(q.title, q.questions);
  return seen;
}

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
      return { right: { lineIndex: q.wrongIndex, correction: q.correction }, wrong: { lineIndex: q.wrongIndex === 0 ? 1 : 0, correction: "" } };
    case "CODE":
    case "WORKED":
      return { right: null, wrong: null };
  }
}

function checkTexts(texts: string[], at: string, problems: string[]) {
  // MathText renders $…$; an odd number of dollars leaves raw LaTeX on screen.
  for (const t of texts) if ((t.match(/\$/g)?.length ?? 0) % 2) problems.push(`${at}: unbalanced $ in "${t.slice(0, 50)}…"`);
  for (const t of texts) if (/\*\*/.test(t)) problems.push(`${at}: Markdown bold in "${t.slice(0, 50)}…" (MathText is not Markdown)`);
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
  if (q.type === "MULTIPLE_CHOICE" || q.type === "MULTI_SELECT") texts.push(...q.options);
  checkTexts(texts, at, problems);
  if (q.type === "FIND_MISTAKE") for (const l of q.lines) if (/[$\\]/.test(l)) problems.push(`${at}: LaTeX in a FIND_MISTAKE line (plain text only)`);
  const written = q.type === "STEPS" ? q.steps.map((s) => s.answer) : q.type === "MULTI_PART" ? q.parts.map((p) => p.answer) : [];
  for (const w of written) if (w.includes("−")) problems.push(`${at}: written answer "${w}" uses the Unicode minus`);
  if (q.type === "MULTIPLE_CHOICE" || q.type === "MULTI_SELECT") {
    if (q.options.length < 2 || q.options.length > 4) problems.push(`${at}: needs 2–4 options`);
    if (new Set(q.options).size !== q.options.length) problems.push(`${at}: duplicate options`);
    const letters = q.type === "MULTIPLE_CHOICE" ? [q.answer] : q.answer;
    for (const l of letters) if ("ABCD".indexOf(l) >= q.options.length) problems.push(`${at}: answer ${l} out of range`);
  }
  if (q.type === "FIND_MISTAKE" && q.correction !== "") problems.push(`${at}: FIND_MISTAKE should use correction "" (house rule)`);
  if (q.type === "WORKED") problems.push(`${at}: no WORKED questions in the pairs (they need manual marking)`);

  const graded = { type: row.type, points: q.points, correctAnswer: row.correctAnswer };
  const { right, wrong } = responses(q);
  if (kind === "warmup") {
    if (!isPracticable(graded)) problems.push(`${at}: not instantly checkable, so a Pemanasan would skip it`);
    if (!isPracticeCorrect(graded, right)) problems.push(`${at}: the key is not accepted by isPracticeCorrect`);
    if (isPracticeCorrect(graded, wrong)) problems.push(`${at}: a wrong answer is accepted`);
    const hints = (q as WarmupQuestion).hints;
    if (hints.length < 2 || hints.length > 4) problems.push(`${at}: ${hints.length} hints (want 2–4)`);
  } else if (q.type !== "CODE") {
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
  const seen = existingPrompts();
  const ours = new Map<string, string>();
  console.log(`Bab ${content.bab}`);
  for (const s of content.pairs) {
    const w = s.warmup;
    const c = s.check;
    if (!warmupTitle(s).startsWith("Pemanasan — ")) problems.push(`${warmupTitle(s)}: should start "Pemanasan — "`);
    if (!checkTitle(s).startsWith("Uji pemahaman — ")) problems.push(`${checkTitle(s)}: should start "Uji pemahaman — "`);
    if (isNew<NewWarmup>(w)) {
      if (w.questions.length < 5 || w.questions.length > 10) problems.push(`${w.title}: ${w.questions.length} soal (want 5–10)`);
      w.questions.forEach((q, i) => checkQuestion(q, `${w.title} #${i + 1}`, "warmup", problems));
    } else {
      const old = LANGKAH.get(w.existing);
      if (!old) problems.push(`${w.existing}: not an old Langkah demi Langkah set`);
      else if (old.length !== w.hints.length) problems.push(`${w.existing}: ${w.hints.length} hint lists for ${old.length} soal`);
      w.hints.forEach((h, i) => {
        if (h.length < 2 || h.length > 4) problems.push(`${w.existing} #${i + 1}: ${h.length} hints (want 2–4)`);
        checkTexts(h, `${w.existing} #${i + 1}`, problems);
      });
    }
    if (isNew<NewCheck>(c)) {
      const min = isNew<NewWarmup>(w) ? 18 : 14;
      if (c.questions.length < min || c.questions.length > 22) problems.push(`${c.title}: ${c.questions.length} soal (want ${min}–22)`);
      c.questions.forEach((q, i) => checkQuestion(q, `${c.title} #${i + 1}`, "check", problems));
    } else if (isNew<NewWarmup>(w) === false) problems.push(`${s.lessonTitle}: nothing new`);
    for (const nq of newQuizzes(s))
      for (const [i, q] of nq.questions.entries()) {
        const key = norm(q.prompt);
        const at = `${nq.title} #${i + 1}`;
        if (seen.has(key)) problems.push(`${at}: repeats a question from "${seen.get(key)}"`);
        if (ours.has(key)) problems.push(`${at}: repeats ${ours.get(key)}`);
        ours.set(key, at);
      }
    const line = [
      isNew<NewWarmup>(w) ? `Pemanasan ${w.questions.length} soal` : `Pemanasan ada (+ petunjuk)`,
      isNew<NewCheck>(c)
        ? `Uji ${c.questions.length} soal (${["Dasar", "Menengah", "Tantangan"].map((t) => c.questions.filter((q) => q.prompt.startsWith(`[${t}]`)).length).join("/")}) ${c.questions.reduce((n, q) => n + q.points, 0)} poin`
        : "Uji ada",
    ];
    console.log(`  ${s.lessonTitle.padEnd(48)} ${line.join(" · ")}`);
  }
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n  ` + problems.join("\n  "));
    process.exit(1);
  }
  console.log("\n✓ content valid; every key accepted and a wrong answer rejected by the real grader; no repeats");
}

function dump() {
  const out = content.pairs.flatMap((p) =>
    newQuizzes(p).flatMap(({ title, questions }) =>
      questions.map((q, i) => ({
        quiz: title,
        n: i + 1,
        type: q.type,
        answer: "answer" in q ? q.answer : null,
        steps: q.type === "STEPS" ? q.steps.map((s) => s.answer) : q.type === "MULTI_PART" ? q.parts.map((s) => s.answer) : null,
        wrongIndex: q.type === "FIND_MISTAKE" ? q.wrongIndex : null,
        options: "options" in q ? q.options : null,
      }))
    )
  );
  console.log(JSON.stringify(out));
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

/** The intro line the Kelas 7 book lessons end with, before the pair existed. */
const oldPointer = (latihan: string) => new RegExp(`Setelah selesai membaca, kerjakan \\*\\*${escapeRegExp(latihan)}\\*\\* di bab ini\\. Jawabanmu langsung diperiksa\\.`);
const newPointer = (p: OlimPair, counts: Map<string, number>) =>
  `Setelah selesai membaca, kerjakan **Pemanasan** (${countOf(p, "warmup", counts)} soal, ada petunjuk langkah), lalu **Uji pemahaman** (${countOf(p, "check", counts)} soal, dinilai).` +
  (p.latihan ? ` Mau latihan lagi? **${p.latihan}** ada di Playground.` : "");

async function main() {
  validate();
  if (mode === "validate") return;

  const course = await db.course.findFirst({ where: { title: COURSE_TITLE }, include: { chapters: true } });
  if (!course) throw new Error(`no course titled "${COURSE_TITLE}"`);
  const chapter = course.chapters.find((c) => c.title.startsWith(`Bab ${content.bab}: `));
  if (!chapter) throw new Error(`no "Bab ${content.bab}: …" chapter — run scripts/merge-olympiad.ts first`);
  const lessons = await db.lesson.findMany({
    where: { chapterId: chapter.id },
    include: {
      quizzes: {
        include: { _count: { select: { submissions: true, practiceProgress: true } }, questions: { orderBy: { order: "asc" }, select: { id: true, order: true, hints: true, prompt: true } } },
        orderBy: { createdAt: "asc" },
      },
      blocks: { where: { type: "MARKDOWN" } },
    },
  });

  console.log(`\nCourse  ${course.title} (${course.status})\nChapter ${chapter.title}`);
  const work: { pair: OlimPair; lesson: (typeof lessons)[number] }[] = [];
  const counts = new Map<string, number>();
  const problems: string[] = [];
  for (const pair of content.pairs) {
    const lesson = lessons.find((l) => l.title === pair.lessonTitle);
    if (!lesson) {
      problems.push(`no lesson titled "${pair.lessonTitle}" in ${chapter.title}`);
      continue;
    }
    for (const q of lesson.quizzes) counts.set(q.title, q.questions.length);
    console.log(`\n  ${lesson.status.padEnd(9)} ${lesson.title}`);
    const mine = new Set(newQuizzes(pair).map((q) => q.title));
    for (const q of lesson.quizzes) {
      const role = mine.has(q.title) ? "(ours)" : q.title === warmupTitle(pair) || q.title === checkTitle(pair) ? "(reused)" : "(left as it is)";
      console.log(`      ${q.style.padEnd(7)} ${q.status.padEnd(9)} ${q.title}  ${q.questions.length} soal · ${q._count.submissions} submissions · ${q._count.practiceProgress} practice  ${role}`);
    }
    const ours = lesson.quizzes.filter((q) => mine.has(q.title));
    if (mode === "apply" && ours.length) problems.push(`${lesson.title}: the new quizzes already exist; apply refuses to run twice`);
    if (mode === "publish" && ours.length !== mine.size) problems.push(`${lesson.title}: run apply first (found ${ours.length} of ${mine.size} new quizzes)`);
    // The reused quiz must be there, with the expected style; an old Pemanasan must still match the content file.
    if (!isNew<NewWarmup>(pair.warmup)) {
      const old = lesson.quizzes.find((q) => q.title === warmupTitle(pair));
      const src = LANGKAH.get(warmupTitle(pair))!;
      if (!old || old.style !== "WARMUP") problems.push(`${lesson.title}: no WARMUP "${warmupTitle(pair)}" to reuse`);
      else if (old.questions.length !== src.length || old.questions.some((q, i) => q.prompt !== src[i].prompt)) problems.push(`${old.title}: live questions differ from olim-lv content, so the hints would land on the wrong soal`);
      else if (old.questions.some((q) => q.hints.length)) console.log(`      hints: already set on ${old.title} (apply leaves them)`);
      else if (mode === "plan" || mode === "apply") console.log(`      ~ ${old.title}: add 2–4 hints to each of ${old.questions.length} soal`);
    }
    if (!isNew<NewCheck>(pair.check)) {
      const old = lesson.quizzes.find((q) => q.title === checkTitle(pair));
      if (!old || old.style !== "CHECK") problems.push(`${lesson.title}: no CHECK "${checkTitle(pair)}" to reuse`);
    }
    if (mode === "apply" || mode === "plan") for (const nq of newQuizzes(pair)) console.log(`      + ${nq.kind === "warmup" ? "WARMUP" : "CHECK "} DRAFT ${nq.title} (${nq.questions.length} soal)`);
    const pointer = pair.latihan && lesson.blocks.some((b) => oldPointer(pair.latihan!).test((b.data as { markdown?: string }).markdown ?? ""));
    console.log(`      intro: ${pointer ? "points at the Latihan set → rewritten on publish" : "no old pointer line (left as it is)"}`);
    work.push({ pair, lesson });
  }
  if (problems.length) throw new Error(problems.join("\n"));
  if (mode === "plan") {
    console.log("\nplan only — nothing changed. `apply` adds the new quizzes as DRAFT; `publish` then makes them live.");
    return;
  }

  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const backupFile = path.join(BACKUP_DIR, `olim-pairs-bab${bab}-${mode}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  const quizzesFull = await db.quiz.findMany({ where: { lessonId: { in: work.map((w) => w.lesson.id) } }, include: { questions: true } });
  fs.writeFileSync(backupFile, JSON.stringify({ course: { id: course.id, title: course.title }, chapter, lessons: work.map((w) => ({ ...w.lesson, quizzes: undefined })), quizzes: quizzesFull }, null, 1));
  console.log(`\nbackup → ${backupFile}`);

  for (const { pair, lesson } of work) {
    if (mode === "apply") {
      await db.$transaction(async (tx) => {
        let at = Date.now();
        // One second apart so createdAt order matches the student order. A new
        // Pemanasan on a sesi lesson must sort before the old Uji, so it borrows a
        // time just before that quiz's.
        const oldCheck = lesson.quizzes.find((q) => q.title === checkTitle(pair) && !isNew<NewCheck>(pair.check));
        for (const nq of newQuizzes(pair)) {
          const createdAt = nq.kind === "warmup" && oldCheck ? new Date(oldCheck.createdAt.getTime() - 1000) : new Date(at);
          await tx.quiz.create({
            data: {
              chapterId: chapter.id, lessonId: lesson.id, title: nq.title, style: nq.kind === "warmup" ? "WARMUP" : "CHECK", status: "DRAFT", createdAt,
              timeLimitMinutes: nq.kind === "check" ? (nq.timeLimitMinutes ?? null) : null,
              questions: { create: nq.questions.map((q, i) => questionData(q, i)) },
            },
          });
          at += 1000;
        }
        if (!isNew<NewWarmup>(pair.warmup)) {
          const old = lesson.quizzes.find((q) => q.title === warmupTitle(pair))!;
          const hints = pair.warmup.hints;
          for (const [i, q] of old.questions.entries()) if (!q.hints.length) await tx.question.update({ where: { id: q.id }, data: { hints: hints[i] } });
        }
      });
      console.log(`✓ ${lesson.title}: new quizzes added as DRAFT${isNew<NewWarmup>(pair.warmup) ? "" : ", hints added to the Pemanasan"}`);
    } else {
      await db.$transaction(async (tx) => {
        const mine = newQuizzes(pair).map((q) => q.title);
        await tx.quiz.updateMany({ where: { lessonId: lesson.id, title: { in: mine } }, data: { status: "PUBLISHED" } });
        if (!pair.latihan) return;
        const re = oldPointer(pair.latihan);
        const block = lesson.blocks.find((b) => re.test((b.data as { markdown?: string }).markdown ?? ""));
        if (!block) return;
        const markdown = (block.data as { markdown: string }).markdown.replace(re, newPointer(pair, counts));
        await tx.contentBlock.update({ where: { id: block.id }, data: { data: blockDataSchemas.MARKDOWN.parse({ ...(block.data as object), markdown }) } });
      });
      console.log(`✓ ${lesson.title}: PUBLISHED`);
    }
  }
  console.log("\ndone.");
}

if (mode === "dump") dump();
else
  main()
    .catch((e) => {
      console.error(e instanceof Error ? e.message : e);
      process.exitCode = 1;
    })
    .finally(() => db.$disconnect());
