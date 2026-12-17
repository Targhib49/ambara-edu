/**
 * Builds the CPNS SKD course (Dec 2026, docs/cpns-course-proposal.md) one
 * Bab at a time from scripts/content/cpns-*.ts: lessons (Markdown), the
 * Pemanasan (WARMUP) + Uji pemahaman (CHECK) after each lesson, and the
 * Bab's tests. A test whose questions carry subtests (TWK/TIU/TKP) gets
 * Quiz.sectionRules, so its result shows a score and pass line per subtest.
 *
 *   npx tsx scripts/setup-cpns.ts <bab> validate   every key through the real grader, figures written; no database
 *   npx tsx scripts/setup-cpns.ts <bab> plan       validate + where the Bab goes and what apply writes (read-only)
 *   npx tsx scripts/setup-cpns.ts <bab> apply      adds the Bab, all DRAFT (creates the course, DRAFT, the first time)
 *   npx tsx scripts/setup-cpns.ts <bab> apply --replace   rebuilds a Bab nobody has worked in yet (backup first)
 *   npx tsx scripts/setup-cpns.ts <bab> apply --add-tests  on a Bab that exists (live, with students' work): creates
 *                                                         only the tests whose titles aren't in it yet, DRAFT; touches nothing else
 *   npx tsx scripts/setup-cpns.ts <bab> publish    publishes the Bab's lessons and quizzes (not the course)
 *   npx tsx scripts/setup-cpns.ts all validate     checks every Bab, including duplicates across the course
 *
 * <bab> is a Bab number (1, 2, 7, 10, 13 …). Tryouts live in Bab 13.
 * Runs against whatever `.env` points at — the local stack. Production only
 * with Targhib's OK: npm run prod -- npx tsx scripts/setup-cpns.ts 1 plan
 *
 * Figures (TIU figural) are SVGs written to public/figures/cpns/ on validate;
 * they ship with the code, so push them before publishing a Bab that uses them.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { blockDataSchemas } from "../src/lib/blocks/schema";
import { sectionRulesSchema } from "../src/lib/quiz/sections";
import { buildQuestion, problems, fail, signature, type QuestionRow } from "./content/cpns-build";
import { writeFigures } from "./content/cpns-figures";
import type { CpnsBab, CpnsTest, Subtest } from "./content/cpns-types";
import { CPNS_BAB1 } from "./content/cpns-bab1";
import { CPNS_BAB2 } from "./content/cpns-bab2";
import { CPNS_BAB3 } from "./content/cpns-bab3";
import { CPNS_BAB4 } from "./content/cpns-bab4";
import { CPNS_BAB5 } from "./content/cpns-bab5";
import { CPNS_BAB6 } from "./content/cpns-bab6";
import { CPNS_BAB8 } from "./content/cpns-bab8";
import { CPNS_BAB9 } from "./content/cpns-bab9";
import { CPNS_BAB7 } from "./content/cpns-bab7";
import { CPNS_BAB10 } from "./content/cpns-bab10";
import { CPNS_BAB11 } from "./content/cpns-bab11";
import { CPNS_BAB12 } from "./content/cpns-bab12";
import { CPNS_BAB13 } from "./content/cpns-bab13";

export const COURSE = {
  title: "Persiapan SKD CPNS",
  description:
    "Persiapan Seleksi Kompetensi Dasar (SKD) CPNS: TWK, TIU, dan TKP. Materi ringkas dengan contoh soal, latihan setelah setiap pelajaran, ujian per bab, dan tryout lengkap 110 soal 100 menit dengan nilai dan ambang batas per subtes seperti CAT BKN. Semua soal disusun sendiri.",
  subject: "CPNS",
  curriculum: "SKD CAT BKN",
  level: "Umum",
};

const BABS: Record<string, CpnsBab> = { "1": CPNS_BAB1, "2": CPNS_BAB2, "3": CPNS_BAB3, "4": CPNS_BAB4, "5": CPNS_BAB5, "6": CPNS_BAB6, "7": CPNS_BAB7, "8": CPNS_BAB8, "9": CPNS_BAB9, "10": CPNS_BAB10, "11": CPNS_BAB11, "12": CPNS_BAB12, "13": CPNS_BAB13 };

/** Exam order and labels; pass lines come from each test. */
const SECTION_ORDER: Subtest[] = ["TWK", "TIU", "TKP"];

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
if (!(key === "all" || BABS[key]) || !["validate", "plan", "apply", "publish"].includes(mode) || (key === "all" && mode !== "validate")) {
  console.error(`usage: npx tsx scripts/setup-cpns.ts <${Object.keys(BABS).join("|")}|all> validate|plan|apply|publish [--replace]`);
  process.exit(1);
}

const babNo = (title: string) => Number(title.match(/^Bab (\d+):/)?.[1] ?? NaN);
export const warmupTitle = (lesson: string) => `${lesson} — Pemanasan`;
export const checkTitle = (lesson: string) => `${lesson} — Uji pemahaman`;

type BuiltTest = { test: CpnsTest; rows: QuestionRow[]; sectionRules: unknown };
type BuiltBab = {
  bab: CpnsBab;
  lessons: { title: string; blocks: string[]; warmup: QuestionRow[]; check: QuestionRow[]; checkMinutes: number | null }[];
  tests: BuiltTest[];
};

function buildBab(bab: CpnsBab): BuiltBab {
  if (!Number.isFinite(babNo(bab.title))) fail(bab.title, 'the title must start with "Bab N:"');
  const section = bab.section ?? null;
  const lessons = bab.lessons.map((l) => {
    const rows = (qs: typeof l.warmup, label: string, warmup: boolean) =>
      qs.map((q, k) => buildQuestion(q, `${l.title} › ${label} ${k + 1}`, { warmup, section }));
    const warmup = rows(l.warmup, "Pemanasan", true);
    const check = rows(l.check, "Uji pemahaman", false);
    if (l.check.length > 0 && l.warmup.length === 0) fail(l.title, "an Uji pemahaman without a Pemanasan");
    if (l.blocks.length === 0) fail(l.title, "no lesson text");
    // Point at what comes next, in the house pattern.
    return { title: l.title, blocks: l.blocks, warmup, check, checkMinutes: l.check.length ? (l.checkMinutes ?? l.check.length) : null };
  });
  const tests = bab.tests.map((test) => {
    const rows = test.questions.map((q, k) => buildQuestion(q, `${test.title} › ${k + 1} (${q.section})`, { warmup: false, section: q.section }));
    const present = SECTION_ORDER.filter((s) => test.questions.some((q) => q.section === s));
    // Exam order: every TWK question before TIU, TIU before TKP.
    const seq = test.questions.map((q) => SECTION_ORDER.indexOf(q.section));
    if (seq.some((v, i) => i > 0 && v < seq[i - 1])) fail(test.title, "questions aren't in exam order (TWK, TIU, TKP)");
    const sectionRules =
      present.length > 1
        ? sectionRulesSchema.parse({
            sections: present.map((s) => ({ key: s, label: s, ...(test.passMin?.[s] !== undefined ? { passMin: test.passMin[s] } : {}) })),
            showRaw: true,
          })
        : null;
    return { test, rows, sectionRules };
  });
  return { bab, lessons, tests };
}

function report(b: BuiltBab) {
  const pts = (rows: QuestionRow[]) => rows.reduce((s, r) => s + r.points, 0);
  console.log(`${b.bab.title}${b.bab.section ? ` [${b.bab.section}]` : ""}: ${b.lessons.length} lessons`);
  for (const l of b.lessons) {
    console.log(`  ${l.title}: ${l.blocks.length} blocks`);
    if (l.warmup.length) console.log(`    Pemanasan ${l.warmup.length} q`);
    if (l.check.length) console.log(`    Uji pemahaman ${l.check.length} q, ${pts(l.check)} pts, ${l.checkMinutes}′`);
  }
  for (const t of b.tests) {
    const per = SECTION_ORDER.map((s) => [s, t.rows.filter((r) => r.section === s).length] as const).filter(([, n]) => n > 0);
    console.log(
      `  ${t.test.title}: TRYOUT ${t.rows.length} q, ${pts(t.rows)} pts, ${t.test.minutes}′, ${t.test.maxAttempts} tries · ${per.map(([s, n]) => `${s} ${n}`).join(", ")}` +
        (t.test.passMin ? ` · pass ${Object.entries(t.test.passMin).map(([s, v]) => `${s} ${v}`).join("/")}` : "")
    );
  }
  // How evenly the answer letters fall.
  const all = [...b.lessons.flatMap((l) => [...l.warmup, ...l.check]), ...b.tests.flatMap((t) => t.rows)];
  const spread: Record<string, number> = {};
  for (const r of all) spread[r.correctAnswer.letter] = (spread[r.correctAnswer.letter] ?? 0) + 1;
  console.log(`  answer letters: ${Object.entries(spread).sort().map(([l, n]) => `${l} ${n}`).join(", ")}`);
  const c = tkpCues(all);
  if (c.n) console.log(`  TKP cues (of ${c.n}): 5 is longest ${c.longest}, in top two ${c.top2}, extends another ${c.extension}`);
}

/**
 * TKP answer cues. A student must not be able to score TKP by picking the
 * longest response, or the one that extends another response word for word.
 * Per Bab, over its TKP questions: the 5-point response is the longest in at
 * most 35%, one of the two longest in at most 60%, and an extension of another
 * response in at most 15%.
 */
export function tkpCues(rows: QuestionRow[]) {
  const tkp = rows.filter((r) => r.section === "TKP" && r.correctAnswer.scores);
  const key = (r: QuestionRow) => r.options["ABCDE".indexOf(r.correctAnswer.letter)];
  const rank = (r: QuestionRow) => r.options.filter((o) => o.length > key(r).length).length;
  const bare = (t: string) => t.toLowerCase().replace(/[.,;:]/g, "");
  const extendsOther = (r: QuestionRow) => r.options.some((o) => o !== key(r) && o.split(" ").length >= 2 && bare(key(r)).startsWith(bare(o) + " "));
  return { n: tkp.length, longest: tkp.filter((r) => rank(r) === 0).length, top2: tkp.filter((r) => rank(r) <= 1).length, extension: tkp.filter(extendsOther).length };
}

function checkTkpCues(b: BuiltBab) {
  const c = tkpCues([...b.lessons.flatMap((l) => [...l.warmup, ...l.check]), ...b.tests.flatMap((t) => t.rows)]);
  if (c.n < 10) return;
  const limits = { longest: 0.35, top2: 0.6, extension: 0.15 } as const;
  for (const k of ["longest", "top2", "extension"] as const)
    if (c[k] > limits[k] * c.n) fail(b.bab.title, `TKP cue: the 5-point response is ${k === "longest" ? "the longest" : k === "top2" ? "one of the two longest" : "an extension of another response"} in ${c[k]} of ${c.n} (limit ${Math.floor(limits[k] * c.n)})`);
}

/** No question may appear twice in the course: a test must not repeat a pair item, nor one Bab another. */
function checkDuplicates(built: BuiltBab[]) {
  const seen = new Map<string, string>();
  for (const b of built) {
    const items = [
      ...b.lessons.flatMap((l) => [...l.warmup, ...l.check].map((r) => [l.title, r] as const)),
      ...b.tests.flatMap((t) => t.rows.map((r) => [t.test.title, r] as const)),
    ];
    for (const [where, r] of items) {
      const sig = signature(r);
      if (seen.has(sig)) fail(where, `also in ${seen.get(sig)}: ${r.prompt.slice(0, 70)}`);
      else seen.set(sig, where);
    }
  }
}

async function main() {
  const builtAll = Object.values(BABS).map(buildBab);
  checkDuplicates(builtAll);
  builtAll.forEach(checkTkpCues);
  const figures = writeFigures();
  const targets = key === "all" ? builtAll : [builtAll[Object.keys(BABS).indexOf(key)]];
  for (const b of targets) report(b);
  console.log(`  figures: ${figures} SVG files in public/figures/cpns/`);
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("✓ every key accepted and every other option scored as stated by the real grader; no duplicates across the course");
  if (mode === "validate") return;

  const built = targets[0];
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    let course = await db.course.findFirst({
      where: { title: COURSE.title },
      select: { id: true, title: true, status: true, access: true, chapters: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } } },
    });
    const existing = course?.chapters.find((c) => c.title === built.bab.title);
    const quizTitles = [...built.lessons.flatMap((l) => (l.warmup.length ? [warmupTitle(l.title)] : []).concat(l.check.length ? [checkTitle(l.title)] : [])), ...built.tests.map((t) => t.test.title)];

    if (mode === "publish") {
      if (!course || !existing) throw new Error(`No chapter "${built.bab.title}" in "${COURSE.title}"`);
      const l = await db.lesson.updateMany({ where: { chapterId: existing.id, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      const q = await db.quiz.updateMany({ where: { chapterId: existing.id, title: { in: quizTitles }, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${l.count} lessons and ${q.count} quizzes of "${built.bab.title}" (course is ${course.status})`);
      return;
    }

    if (!course) console.log(`\nCourse "${COURSE.title}" doesn't exist yet → apply creates it (DRAFT, ENROLLED, maintenance off).`);
    else {
      console.log(`\nCourse: "${course.title}" (${course.status}, ${course.access})`);
      for (const c of course.chapters) console.log(`  [${c.order}] ${c.title}`);
    }
    const chapters = course?.chapters ?? [];
    const n = babNo(built.bab.title);
    const higher = chapters.filter((c) => babNo(c.title) > n);
    const lower = chapters.filter((c) => babNo(c.title) < n);
    const insertAt = existing
      ? existing.order
      : higher.length
        ? Math.min(...higher.map((c) => c.order))
        : lower.length
          ? Math.max(...lower.map((c) => c.order)) + 1
          : chapters.length
            ? Math.max(...chapters.map((c) => c.order)) + 1
            : 0;
    const replace = process.argv.includes("--replace");
    const addTests = process.argv.includes("--add-tests");
    if (replace && addTests) throw new Error("--replace and --add-tests don't go together");
    if (addTests) {
      if (!course || !existing) throw new Error(`--add-tests needs "${built.bab.title}" to exist already`);
      const have = new Set((await db.quiz.findMany({ where: { chapterId: existing.id }, select: { title: true } })).map((q) => q.title));
      const fresh = built.tests.filter((t) => !have.has(t.test.title));
      console.log(`→ "${built.bab.title}" [${existing.order}]: ${fresh.length} new test(s), DRAFT; nothing else changes.`);
      for (const t of fresh) console.log(`  + ${t.test.title} (${t.rows.length} q)`);
      if (mode === "plan" || fresh.length === 0) return;
      const chapterId = existing.id;
      let stamp = Date.now();
      await db.$transaction(
        async (tx) => {
          for (const t of fresh) await tx.quiz.create({ data: tryoutData(chapterId, t, new Date((stamp += 1000))) });
        },
        { timeout: 120_000 }
      );
      console.log(`✓ added ${fresh.length} test(s) to "${built.bab.title}" — DRAFT. Publish with: ${key} publish`);
      return;
    }
    if (existing && !replace) {
      console.error(`"${built.bab.title}" already exists. Pass --replace to rebuild it, or --add-tests to add only new tests.`);
      process.exit(1);
    }
    if (existing) {
      const work = await db.chapter.findUnique({
        where: { id: existing.id },
        select: {
          lessons: { select: { _count: { select: { progress: true } } } },
          quizzes: { select: { _count: { select: { submissions: true, timedSessions: true, practiceProgress: true, submissionAttempts: true } } } },
        },
      });
      const touched =
        work!.lessons.some((l) => l._count.progress > 0) ||
        work!.quizzes.some((q) => q._count.submissions + q._count.timedSessions + q._count.practiceProgress + q._count.submissionAttempts > 0);
      if (touched) {
        console.error("Refusing --replace: a student has already worked in this Bab.");
        process.exit(1);
      }
      console.log(`→ "${built.bab.title}" [${existing.order}] will be rebuilt in place.`);
    } else console.log(`→ "${built.bab.title}" will be added at [${insertAt}].`);
    console.log(`  ${built.lessons.length} lessons + ${quizTitles.length} quizzes, all DRAFT.`);
    if (mode === "plan") return;

    if (!course) {
      const owner = await db.user.findFirst({ where: { role: "TUTOR" }, orderBy: { createdAt: "asc" }, select: { id: true, name: true } });
      if (!owner) throw new Error("no tutor account to own the course");
      course = {
        ...(await db.course.create({
          data: { ...COURSE, status: "DRAFT", access: "ENROLLED", maintenance: false, ownerId: owner.id },
          select: { id: true, title: true, status: true, access: true },
        })),
        chapters: [],
      };
      console.log(`✓ created course "${COURSE.title}" (DRAFT), owner ${owner.name}`);
    }
    if (existing) {
      const snapshot = await db.chapter.findUnique({
        where: { id: existing.id },
        include: { lessons: { include: { blocks: true } }, quizzes: { include: { questions: true } } },
      });
      fs.mkdirSync("backups", { recursive: true });
      const file = path.join("backups", `cpns-bab-${key}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
      fs.writeFileSync(file, JSON.stringify(snapshot, null, 2));
      console.log(`  backup: ${file}`);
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
          chapterId = (await tx.chapter.create({ data: { courseId, title: built.bab.title, order: insertAt }, select: { id: true } })).id;
        }
        let stamp = Date.now();
        const questions = (rows: QuestionRow[]) => ({ create: rows.map((r, i) => ({ ...r, order: i, correctAnswer: r.correctAnswer as object })) });
        for (const [order, lesson] of built.lessons.entries()) {
          const pointer = lesson.check.length
            ? `Berikutnya: **Pemanasan** (${lesson.warmup.length} soal, dengan petunjuk), lalu **Uji pemahaman** (${lesson.check.length} soal, dinilai, ${lesson.checkMinutes} menit).`
            : lesson.warmup.length
              ? `Berikutnya: **Pemanasan** (${lesson.warmup.length} soal, dengan petunjuk).`
              : null;
          const blocks = [...lesson.blocks, ...(pointer ? [pointer] : [])];
          const created = await tx.lesson.create({
            data: {
              chapterId,
              title: lesson.title,
              order,
              status: "DRAFT",
              blocks: { create: blocks.map((markdown, i) => ({ type: "MARKDOWN", order: i, data: blockDataSchemas.MARKDOWN.parse({ markdown }) })) },
            },
            select: { id: true },
          });
          if (lesson.warmup.length)
            await tx.quiz.create({
              data: { chapterId, lessonId: created.id, title: warmupTitle(lesson.title), style: "WARMUP", status: "DRAFT", createdAt: new Date((stamp += 1000)), questions: questions(lesson.warmup) },
            });
          if (lesson.check.length)
            await tx.quiz.create({
              data: {
                chapterId,
                lessonId: created.id,
                title: checkTitle(lesson.title),
                style: "CHECK",
                status: "DRAFT",
                timeLimitMinutes: lesson.checkMinutes,
                createdAt: new Date((stamp += 1000)),
                questions: questions(lesson.check),
              },
            });
        }
        for (const t of built.tests) await tx.quiz.create({ data: tryoutData(chapterId!, t, new Date((stamp += 1000))) });
      },
      { timeout: 120_000 }
    );
    console.log(`✓ applied to "${course.title}" — everything DRAFT. Publish with: ${key} publish`);
  } finally {
    await db.$disconnect();
  }
}

/** The quiz row for one test (Ujian Bab, tryout): DRAFT, timed, shuffled. */
function tryoutData(chapterId: string, t: BuiltTest, createdAt: Date) {
  return {
    chapterId,
    title: t.test.title,
    style: "TRYOUT" as const,
    status: "DRAFT" as const,
    timeLimitMinutes: t.test.minutes,
    maxAttempts: t.test.maxAttempts,
    // Shuffled within each subtest (sections) or across the test.
    randomizeQuestionOrder: true,
    ...(t.sectionRules ? { sectionRules: t.sectionRules as object } : {}),
    createdAt,
    questions: { create: t.rows.map((r, i) => ({ ...r, order: i, correctAnswer: r.correctAnswer as object })) },
  };
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
