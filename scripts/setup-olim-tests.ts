/**
 * Adds the Bab 1–6 chapter tests of "Persiapan Olimpiade Matematika SMP"
 * (scripts/content/olim-tests-bab<N>.ts; the format is in olim-tests-types.ts).
 *
 *   npx tsx scripts/setup-olim-tests.ts <1-6|all> validate   offline: sizes, points, house rules, repeats, keys through the real grader
 *   npx tsx scripts/setup-olim-tests.ts <bab> dump           offline: the answer keys as JSON, for scripts/check-olim-pairs.py t<bab>
 *   npx tsx scripts/setup-olim-tests.ts <bab> plan           read-only: the chapter's tests now and what apply would add
 *   npx tsx scripts/setup-olim-tests.ts <bab> apply          creates both tests as DRAFT, after the chapter's other quizzes
 *   npx tsx scripts/setup-olim-tests.ts <bab> publish        publishes them
 *
 * `final` in place of a Bab does the same for the course final
 * (content/olim-final.ts): one EXAM in a last chapter, "Ujian Akhir
 * Olimpiade", which apply creates after Bab 11 if it isn't there yet.
 *
 * `terpadu1`, `terpadu2` and `terpadu5` do the same for the Latihan Terpadu of
 * those Bab (content/olim-terpadu.ts): MASTERY practice, placed just before
 * the Bab's Ujian Bab, like the Bab 7–10 ones.
 *
 * Nothing existing is changed or deleted.
 */
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { gradeForQuiz, gradeQuestion } from "../src/lib/quiz/grading";
import { questionRow, type ChapterContent, type Question } from "./content/math-types";
import { TANTANGAN_SHORT, TANTANGAN_WORKED, UJIAN_SIZE, type OlimBabTests } from "./content/olim-tests-types";
import { TESTS_BAB1 } from "./content/olim-tests-bab1";
import { TESTS_BAB2 } from "./content/olim-tests-bab2";
import { TESTS_BAB3 } from "./content/olim-tests-bab3";
import { TESTS_BAB4 } from "./content/olim-tests-bab4";
import { TESTS_BAB5 } from "./content/olim-tests-bab5";
import { TESTS_BAB6 } from "./content/olim-tests-bab6";
import { TERPADU, TERPADU_SIZE } from "./content/olim-terpadu";
import { FINAL_ISIAN, FINAL_MC, FINAL_POINTS, FINAL_URAIAN, OLIM_FINAL } from "./content/olim-final";
import { isNew, type NewCheck, type NewWarmup, type OlimBabPairs } from "./content/olim-pairs-types";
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

const ALL = [TESTS_BAB1, TESTS_BAB2, TESTS_BAB3, TESTS_BAB4, TESTS_BAB5, TESTS_BAB6];
const CONTENT: Record<string, OlimBabTests> = Object.fromEntries(ALL.map((t) => [String(t.bab), t]));
const PAIRS: OlimBabPairs[] = [BAB1_PAIRS, BAB2_PAIRS, BAB3_PAIRS, BAB4_PAIRS, BAB5_PAIRS, BAB6_PAIRS, BAB7_PAIRS, BAB8_PAIRS, BAB9_PAIRS, BAB10_PAIRS];
const COURSE_TITLE = "Persiapan Olimpiade Matematika SMP";

const FINAL_CHAPTER = "Ujian Akhir Olimpiade";
const FINAL_TITLE = "Ujian Akhir — Olimpiade Matematika SMP";

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "plan";
const TERPADU_KEYS = TERPADU.map((t) => `terpadu${t.bab}`);
if (!(key in CONTENT) && key !== "final" && !TERPADU_KEYS.includes(key) && !(key === "all" && mode === "validate")) {
  console.error(`usage: npx tsx scripts/setup-olim-tests.ts <${Object.keys(CONTENT).join("|")}|final|${TERPADU_KEYS.join("|")}|all> <validate|dump|plan|apply|publish>`);
  process.exit(1);
}

type TestQuiz = {
  title: string;
  style: "TRYOUT" | "EXAM" | "MASTERY";
  settings: { timeLimitMinutes: number | null; maxAttempts: number | null; randomizeQuestionOrder: boolean; wrongPenalty?: number };
  questions: Question[];
};
/** A Bab's Latihan Terpadu: untimed Playground practice, 1 point a question. */
function terpaduQuiz(bab: number): TestQuiz {
  const t = TERPADU.find((x) => x.bab === bab)!;
  return {
    title: `Latihan Terpadu — ${TOPIC[bab]}`, style: "MASTERY", settings: { timeLimitMinutes: null, maxAttempts: null, randomizeQuestionOrder: false },
    questions: t.questions.map((q) => ({ ...q, points: 1 })),
  };
}
/** The course final: MC (+4/−1/0), then isian, then uraian, in that order. */
function finalQuiz(): TestQuiz {
  return {
    title: FINAL_TITLE, style: "EXAM", settings: { timeLimitMinutes: 150, maxAttempts: 1, randomizeQuestionOrder: false, wrongPenalty: 1 },
    questions: [
      ...OLIM_FINAL.mc.map((q) => ({ ...q, points: FINAL_POINTS.mc })),
      ...OLIM_FINAL.isian.map((q) => ({ ...q, points: FINAL_POINTS.isian })),
      ...OLIM_FINAL.uraian,
    ],
  };
}
/** The two tests of a Bab, titled after its chapter ("Bab 3: Aljabar Dasar" → "… Bab 3 — Aljabar Dasar"). */
function quizzesOf(t: OlimBabTests, topic: string): TestQuiz[] {
  return [
    { title: `Ujian Bab ${t.bab} — ${topic}`, style: "TRYOUT", settings: { timeLimitMinutes: 60, maxAttempts: 2, randomizeQuestionOrder: true }, questions: t.ujian.map((q) => ({ ...q, points: 4 })) },
    {
      title: `Ujian Tantangan Bab ${t.bab} — ${topic}`, style: "EXAM", settings: { timeLimitMinutes: 90, maxAttempts: 1, randomizeQuestionOrder: false },
      questions: t.tantangan.map((q) => (q.type === "WORKED" ? q : { ...q, points: 7 })),
    },
  ];
}
const TOPIC: Record<number, string> = {
  1: "Berhitung Cerdas", 2: "Soal Cerita dan Aritmetika Terapan", 3: "Aljabar Dasar", 4: "Teori Bilangan Dasar", 5: "Kombinatorika Dasar", 6: "Geometri Dasar",
};

/** Prompts compared without the tier tag, spaces, braces, the BIG/NEG/FRAC notes, and LaTeX spelling (\\cdot = \\times, \\dfrac = \\frac). */
const norm = (p: string) =>
  p.replace(/^\[(Dasar|Menengah|Tantangan)\]\s*/, "")
    .replace(/Tulis (tanpa titik pemisah ribuan|bilangan negatif[^.]*|pecahan sebagai[^.]*)\.( misalnya [^ ]+\.)?/g, "")
    .replace(/\\(cdot|times)/g, "×").replace(/\\dfrac/g, "\\frac").replace(/[{}\s]/g, "").toLowerCase();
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
  for (const b of PAIRS)
    for (const p of b.pairs)
      for (const x of [p.warmup, p.check]) if (isNew<NewWarmup | NewCheck>(x as NewWarmup)) add((x as NewWarmup).title, (x as NewWarmup).questions);
  return seen;
}

function responses(q: Question): { right: unknown; wrong: unknown } {
  switch (q.type) {
    case "MULTIPLE_CHOICE": return { right: { letter: q.answer }, wrong: { letter: q.answer === "A" ? "B" : "A" } };
    case "MULTI_SELECT": return { right: { letters: q.answer }, wrong: { letters: q.answer.slice(1) } };
    case "NUMERIC": return { right: { value: q.answer }, wrong: { value: q.answer + 1 } };
    case "FRACTION": return { right: { value: q.answer }, wrong: { value: "999/1000" } };
    case "STEPS": return { right: { steps: q.steps.map((s) => s.answer) }, wrong: { steps: q.steps.map(() => "x") } };
    case "MULTI_PART": return { right: { parts: q.parts.map((p) => p.answer) }, wrong: { parts: q.parts.map(() => "x") } };
    case "FIND_MISTAKE": return { right: { lineIndex: q.wrongIndex, correction: q.correction }, wrong: { lineIndex: q.wrongIndex === 0 ? 1 : 0, correction: "" } };
    case "WORKED": return { right: { finalAnswer: q.answer, working: "…" }, wrong: { finalAnswer: "999999", working: "…" } };
    case "CODE": return { right: null, wrong: null };
  }
}

function checkQuestion(q: Question, at: string, problems: string[]) {
  let row;
  try {
    row = questionRow(q);
  } catch (e) {
    problems.push(`${at}: ${(e as Error).message}`);
    return;
  }
  const texts = [q.prompt, q.explanation];
  if (q.type === "STEPS") texts.push(...q.steps.map((s) => s.prompt));
  if (q.type === "MULTI_PART") texts.push(...q.parts.map((p) => p.prompt));
  if (q.type === "WORKED") texts.push(q.solution, ...q.rubric.map((r) => r.point));
  if (q.type === "MULTIPLE_CHOICE" || q.type === "MULTI_SELECT") {
    texts.push(...q.options);
    if (q.options.length < 2 || q.options.length > 4) problems.push(`${at}: needs 2–4 options`);
    if (new Set(q.options).size !== q.options.length) problems.push(`${at}: duplicate options`);
    const letters = q.type === "MULTIPLE_CHOICE" ? [q.answer] : q.answer;
    for (const l of letters) if ("ABCD".indexOf(l) >= q.options.length) problems.push(`${at}: answer ${l} out of range`);
    if (q.options.some((o) => /\b(pilihan|opsi) [A-D]\b|\b[A-D] dan [A-D]\b|semua (benar|salah)/i.test(o)))
      problems.push(`${at}: an option refers to others, which breaks when options are shuffled`);
  }
  for (const t of texts) if ((t.match(/\$/g)?.length ?? 0) % 2) problems.push(`${at}: unbalanced $ in "${t.slice(0, 50)}…"`);
  for (const t of texts) if (/\*\*/.test(t)) problems.push(`${at}: Markdown bold in "${t.slice(0, 50)}…"`);
  if (q.type === "FIND_MISTAKE") for (const l of q.lines) if (/[$\\]/.test(l)) problems.push(`${at}: LaTeX in a FIND_MISTAKE line`);
  if (/^\[(Dasar|Menengah|Tantangan)\]/.test(q.prompt)) problems.push(`${at}: tests carry no tier tag`);
  if (!q.explanation.trim()) problems.push(`${at}: no explanation`);
  if (q.type === "CODE") problems.push(`${at}: no CODE in a maths test`);
  const graded = { type: row.type, points: q.points, correctAnswer: row.correctAnswer };
  const { right, wrong } = responses(q);
  const g = gradeQuestion(graded, right);
  const w = gradeQuestion(graded, wrong);
  if (q.type === "WORKED") {
    const total = (q.answerMarks ?? 1) + q.rubric.reduce((n, r) => n + r.marks, 0);
    if (q.answer && g.earnedPoints !== Math.round((q.points * (q.answerMarks ?? 1) * 100) / total) / 100) problems.push(`${at}: the stated answer earns ${g.earnedPoints}`);
    if (!q.answer && q.answerMarks) problems.push(`${at}: a proof has answerMarks 0`);
    if (w.earnedPoints !== 0) problems.push(`${at}: a wrong final answer earns ${w.earnedPoints}`);
  } else {
    if (g.status !== "AUTO_GRADED" || g.earnedPoints !== q.points) problems.push(`${at}: the key earns ${g.earnedPoints}/${q.points} (${g.status})`);
    if (w.earnedPoints !== 0) problems.push(`${at}: a wrong answer earns ${w.earnedPoints}`);
  }
}

function validate(keys: string[]) {
  const problems: string[] = [];
  const seen = existingPrompts();
  const ours = new Map<string, string>();
  const all: [string, TestQuiz][] = [...ALL.flatMap((t) => quizzesOf(t, TOPIC[t.bab]).map((q) => [String(t.bab), q] as [string, TestQuiz])), ["final", finalQuiz()], ...TERPADU.map((t) => [`terpadu${t.bab}`, terpaduQuiz(t.bab)] as [string, TestQuiz])];
  for (const [owner, quiz] of all) {
    const mine = keys.includes(owner);
    for (const [i, q] of quiz.questions.entries()) {
      const at = `${quiz.title} #${i + 1}`;
      const k = norm(q.prompt);
      if (mine && seen.has(k)) problems.push(`${at}: repeats a question from "${seen.get(k)}"`);
      if (mine && ours.has(k)) problems.push(`${at}: repeats ${ours.get(k)}`);
      ours.set(k, at);
      if (mine) checkQuestion(q, at, problems);
    }
    if (!mine) continue;
    const total = quiz.questions.reduce((n, q) => n + q.points, 0);
    const nWorked = quiz.questions.filter((q) => q.type === "WORKED").length;
    if (owner === "final") checkFinal(quiz, total, problems);
    else if (quiz.style === "MASTERY") {
      if (quiz.questions.length !== TERPADU_SIZE) problems.push(`${quiz.title}: ${quiz.questions.length} soal, not ${TERPADU_SIZE}`);
      if (quiz.questions.some((q) => q.points !== 1 || q.type === "WORKED")) problems.push(`${quiz.title}: practice questions are 1 point and auto-graded`);
    } else {
      if (total !== 100) problems.push(`${quiz.title}: worth ${total} points, not 100`);
      if (quiz.style === "TRYOUT") {
        if (quiz.questions.length !== UJIAN_SIZE) problems.push(`${quiz.title}: ${quiz.questions.length} soal, not ${UJIAN_SIZE}`);
        if (nWorked) problems.push(`${quiz.title}: WORKED belongs in the Tantangan`);
      } else {
        if (quiz.questions.length !== TANTANGAN_SHORT + TANTANGAN_WORKED || nWorked !== TANTANGAN_WORKED)
          problems.push(`${quiz.title}: want ${TANTANGAN_SHORT} short answers + ${TANTANGAN_WORKED} WORKED`);
        if (quiz.questions.slice(TANTANGAN_SHORT).some((q) => q.type !== "WORKED")) problems.push(`${quiz.title}: WORKED questions go last`);
      }
    }
    const types = Object.entries(quiz.questions.reduce<Record<string, number>>((m, q) => ((m[q.type] = (m[q.type] ?? 0) + 1), m), {})).map(([ty, n]) => `${ty} ${n}`).join(", ");
    console.log(`  ${quiz.style.padEnd(6)} ${quiz.title.padEnd(58)} ${quiz.questions.length} soal · ${total} poin · ${quiz.settings.timeLimitMinutes ?? "∞"}′ · ${quiz.settings.maxAttempts ?? "∞"}×  ${types}`);
  }
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n  ` + problems.join("\n  "));
    process.exit(1);
  }
  console.log("\n✓ content valid; every key accepted and a wrong answer rejected by the real grader; no repeats");
}

/** The final's shape, and its minus scoring through the real gradeForQuiz: −1 for a wrong MC, 0 for a blank MC or any wrong isian. */
function checkFinal(quiz: TestQuiz, total: number, problems: string[]) {
  const want = FINAL_MC * FINAL_POINTS.mc + FINAL_ISIAN * FINAL_POINTS.isian + FINAL_URAIAN * FINAL_POINTS.uraian;
  if (total !== want) problems.push(`${quiz.title}: worth ${total} points, not ${want}`);
  const kinds = quiz.questions.map((q) => (q.type === "MULTIPLE_CHOICE" ? "A" : q.type === "WORKED" ? "C" : "B")).join("");
  if (kinds !== "A".repeat(FINAL_MC) + "B".repeat(FINAL_ISIAN) + "C".repeat(FINAL_URAIAN)) problems.push(`${quiz.title}: want ${FINAL_MC} MC, ${FINAL_ISIAN} isian, ${FINAL_URAIAN} uraian in that order, got ${kinds}`);
  for (const q of quiz.questions) if (q.type === "WORKED" && q.points !== FINAL_POINTS.uraian) problems.push(`${quiz.title}: an uraian is worth ${q.points}`);
  const penalty = { wrongPenalty: quiz.settings.wrongPenalty ?? null };
  for (const [i, q] of quiz.questions.entries()) {
    const at = `${quiz.title} #${i + 1}`;
    const row = questionRow(q);
    const graded = { type: row.type, points: q.points, correctAnswer: row.correctAnswer };
    const { right, wrong } = responses(q);
    const g = gradeForQuiz(penalty, graded, right).earnedPoints;
    const w = gradeForQuiz(penalty, graded, wrong).earnedPoints;
    const b = gradeForQuiz(penalty, graded, null).earnedPoints;
    const wantRight = q.type === "WORKED" ? g : q.points;
    if (g !== wantRight) problems.push(`${at}: the key earns ${g}`);
    if (w !== (q.type === "MULTIPLE_CHOICE" ? -1 : 0)) problems.push(`${at}: a wrong answer earns ${w}`);
    if (b !== 0) problems.push(`${at}: a blank answer earns ${b}`);
  }
}

function dump(quizzes: TestQuiz[]) {
  const out = quizzes.flatMap(({ title, questions }) =>
    questions.map((q, i) => ({
      quiz: title, n: i + 1, type: q.type,
      answer: "answer" in q ? q.answer : null,
      steps: q.type === "STEPS" ? q.steps.map((s) => s.answer) : q.type === "MULTI_PART" ? q.parts.map((s) => s.answer) : null,
      wrongIndex: q.type === "FIND_MISTAKE" ? q.wrongIndex : null,
      options: "options" in q ? q.options : null,
    }))
  );
  console.log(JSON.stringify(out));
}

async function main() {
  if (mode === "dump") return dump(key === "final" ? [finalQuiz()] : key.startsWith("terpadu") ? [terpaduQuiz(Number(key.slice(7)))] : quizzesOf(CONTENT[key], TOPIC[CONTENT[key].bab]));
  validate(key === "all" ? [...Object.keys(CONTENT), "final", ...TERPADU_KEYS] : [key]);
  if (mode === "validate") return;
  if (!["plan", "apply", "publish"].includes(mode)) throw new Error(`unknown mode "${mode}"`);
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const course = await db.course.findFirstOrThrow({ where: { title: COURSE_TITLE }, include: { chapters: true } });
    let chapter;
    let quizzes: TestQuiz[];
    if (key === "final") {
      quizzes = [finalQuiz()];
      chapter = course.chapters.find((c) => c.title === FINAL_CHAPTER);
      if (!chapter) {
        const last = Math.max(...course.chapters.map((c) => c.order));
        const bab11 = course.chapters.find((c) => c.order === last);
        if (!bab11?.title.startsWith("Bab 11: ")) throw new Error(`the last chapter is "${bab11?.title}", expected Bab 11`);
        if (mode !== "apply") {
          console.log(`\nno "${FINAL_CHAPTER}" chapter yet; apply would add it after "${bab11.title}" (order ${last + 1}), then create as DRAFT:\n  ${FINAL_TITLE}\n\nplan only — nothing changed.`);
          if (mode === "publish") throw new Error("nothing to publish; run apply first");
          return;
        }
        chapter = await db.chapter.create({ data: { courseId: course.id, title: FINAL_CHAPTER, order: last + 1 } });
        console.log(`✓ created chapter "${FINAL_CHAPTER}" after "${bab11.title}"`);
      }
    } else {
      const bab = key.startsWith("terpadu") ? Number(key.slice(7)) : CONTENT[key].bab;
      chapter = course.chapters.find((c) => c.title.startsWith(`Bab ${bab}: `));
      if (!chapter) throw new Error(`no chapter "Bab ${bab}: …" in ${course.title}`);
      if (chapter.title !== `Bab ${bab}: ${TOPIC[bab]}`) throw new Error(`chapter is "${chapter.title}", expected "Bab ${bab}: ${TOPIC[bab]}"`);
      quizzes = key.startsWith("terpadu") ? [terpaduQuiz(bab)] : quizzesOf(CONTENT[key], TOPIC[bab]);
    }
    const titles = quizzes.map((q) => q.title);
    const existing = await db.quiz.findMany({
      where: { chapterId: chapter.id }, orderBy: { createdAt: "asc" },
      include: { _count: { select: { submissions: true, questions: true } } },
    });
    console.log(`\n${course.title} · ${chapter.title} — chapter-level quizzes now:`);
    for (const q of existing.filter((q) => !q.lessonId)) console.log(`  ${q.status.padEnd(9)} ${q.style.padEnd(8)} ${q.title} (${q._count.questions} soal, ${q._count.submissions} submissions)`);
    const mine = existing.filter((q) => titles.includes(q.title));

    if (mode === "plan") {
      if (mine.length) console.log(`\nalready created: ${mine.map((q) => `${q.title} (${q.status})`).join(", ")}`);
      const missing = titles.filter((x) => !mine.some((q) => q.title === x));
      if (missing.length) console.log(`\napply would create, in this order, as DRAFT:\n  ${missing.join("\n  ")}`);
      console.log("\nplan only — nothing changed.");
      return;
    }
    if (mode === "apply") {
      if (mine.length) throw new Error(`already created (${mine.map((q) => q.title).join(", ")}); apply refuses to run twice`);
      // After every quiz already in the chapter, a second apart. A Latihan Terpadu goes
      // just before the Bab's Ujian Bab instead (as in Bab 7–10), if that slot is free.
      let base = Math.max(Date.now(), ...existing.map((q) => q.createdAt.getTime() + 1000));
      const ujian = existing.find((q) => q.title.startsWith("Ujian Bab "));
      if (key.startsWith("terpadu") && ujian) {
        const slot = ujian.createdAt.getTime() - 500;
        const taken = existing.some((q) => q.createdAt.getTime() >= slot && q.createdAt < ujian.createdAt);
        if (!taken) base = slot;
      }
      for (const [i, quiz] of quizzes.entries()) {
        await db.quiz.create({
          data: {
            chapterId: chapter.id, lessonId: null, title: quiz.title, style: quiz.style, status: "DRAFT", createdAt: new Date(base + i * 1000), ...quiz.settings,
            questions: { create: quiz.questions.map((q, order) => ({ order, prompt: q.prompt, points: q.points, explanation: q.explanation, ...questionRow(q) })) },
          },
        });
        console.log(`✓ created DRAFT ${quiz.style} ${quiz.title}`);
      }
      return;
    }
    if (mine.length !== quizzes.length) throw new Error(`expected ${quizzes.length} tests from apply, found ${mine.length}`);
    await db.quiz.updateMany({ where: { id: { in: mine.map((q) => q.id) } }, data: { status: "PUBLISHED" } });
    console.log(`✓ published ${mine.length} test${mine.length === 1 ? "" : "s"} in ${chapter.title}`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
