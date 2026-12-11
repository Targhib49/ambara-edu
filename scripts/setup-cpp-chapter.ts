/**
 * Builds one chapter of the revamped C++ course (Dec 2026): an optional
 * lecture-slides lesson (the deck shown inline), the visual lessons of a
 * scripts/content/cpp-bab<N>.ts file each followed by its Warm-up (WARMUP,
 * step hints, ungraded) and Check (CHECK, graded), and the chapter's Unit
 * Test (TRYOUT) from cpp-tests-bab<N>.ts.
 *
 *   npx tsx scripts/setup-cpp-chapter.ts 8 validate   compiles and runs every program with GCC, every key through the real grader; no database
 *   npx tsx scripts/setup-cpp-chapter.ts 8 plan       validate + where the chapter goes and what apply would write (read-only)
 *   npx tsx scripts/setup-cpp-chapter.ts 8 apply      adds the chapter: lessons and quizzes all DRAFT
 *   npx tsx scripts/setup-cpp-chapter.ts 8 apply --replace   rebuilds a chapter nobody has worked in yet
 *   npx tsx scripts/setup-cpp-chapter.ts 8 publish    publishes the chapter's lessons and quizzes
 *   options: --course "<title>" (default: the C++ course)
 *
 * Runs against whatever `.env` points at — the local stack. For the live site
 * (only with Targhib's OK): npm run prod -- npx tsx scripts/setup-cpp-chapter.ts 8 plan
 *
 * Placement: a "Chapter N: …" chapter goes before the first higher-numbered
 * chapter, else after the last lower-numbered one, else at the end (before any
 * "[Arsip] …" chapter). `--replace` refuses once any student has worked in the
 * chapter, and writes a JSON backup to backups/ first. The deck PDFs are in
 * ../C++ (a sibling of this repo); the course stays ENROLLED access.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { blockDataSchemas } from "../src/lib/blocks/schema";
import { buildLesson, fail, problems, runCount, type Built } from "./content/cpp-build";
import { buildQuestion, checkOrders, type QuestionRow } from "./content/cpp-quiz-build";
import { checkTitle, warmupTitle, type CppChapter, type CppChapterTest } from "./content/cpp-quiz";
import { CPP_BAB1, CPP_TEST_BAB1 } from "./content/cpp-bab1";
import { CPP_BAB2, CPP_TEST_BAB2 } from "./content/cpp-bab2";
import { CPP_BAB3, CPP_TEST_BAB3 } from "./content/cpp-bab3";
import { CPP_BAB4, CPP_TEST_BAB4 } from "./content/cpp-bab4";
import { CPP_BAB5, CPP_TEST_BAB5 } from "./content/cpp-bab5";
import { CPP_BAB6, CPP_TEST_BAB6 } from "./content/cpp-bab6";
import { CPP_BAB7, CPP_TEST_BAB7 } from "./content/cpp-bab7";
import { CPP_BAB8 } from "./content/cpp-bab8";
import { CPP_TEST_BAB8 } from "./content/cpp-tests-bab8";

const CHAPTERS: Record<string, { chapter: CppChapter; test?: CppChapterTest }> = {
  "1": { chapter: CPP_BAB1, test: CPP_TEST_BAB1 },
  "2": { chapter: CPP_BAB2, test: CPP_TEST_BAB2 },
  "3": { chapter: CPP_BAB3, test: CPP_TEST_BAB3 },
  "4": { chapter: CPP_BAB4, test: CPP_TEST_BAB4 },
  "5": { chapter: CPP_BAB5, test: CPP_TEST_BAB5 },
  "6": { chapter: CPP_BAB6, test: CPP_TEST_BAB6 },
  "7": { chapter: CPP_BAB7, test: CPP_TEST_BAB7 },
  "8": { chapter: CPP_BAB8, test: CPP_TEST_BAB8 },
};

const key = process.argv[2] ?? "";
const mode = process.argv[3] ?? "";
const entry = CHAPTERS[key];
if (!entry || !["validate", "plan", "apply", "publish"].includes(mode)) {
  console.error(`usage: npx tsx scripts/setup-cpp-chapter.ts <${Object.keys(CHAPTERS).join("|")}> validate|plan|apply|publish [--replace] [--course <title>]`);
  process.exit(1);
}
const arg = (name: string) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const COURSE_TITLE = arg("--course") ?? "C++ Programming 2: Object-Oriented Programming";
const SOURCE_DIR = path.resolve(__dirname, "../../C++");
const BUCKET = "attachments";
const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;
const chapterNo = (title: string) => Number(title.match(/^Chapter (\d+):/)?.[1] ?? NaN);
const { chapter: content, test } = entry;

type BuiltLesson = { title: string; blocks: Built[]; warmup: QuestionRow[]; check: QuestionRow[] };

async function build() {
  if (!Number.isFinite(chapterNo(content.chapterTitle))) fail(content.chapterTitle, 'the chapter title must start with "Chapter N:"');
  const lessons: BuiltLesson[] = content.lessons.map((pair) => {
    const lesson = buildLesson(pair.lesson);
    const rows = (qs: typeof pair.warmup, label: string, warmup: boolean) =>
      qs.map((q, k) => buildQuestion(q, `${lesson.title} › ${label} ${k + 1} (${q.kind})`, { warmup })).filter((r): r is QuestionRow => r !== null);
    const warmup = rows(pair.warmup, "Warm-up", true);
    const check = rows(pair.check, "Check", false);
    if (warmup.length < 4) fail(lesson.title, `only ${warmup.length} Warm-up questions`);
    if (check.length < 6) fail(lesson.title, `only ${check.length} Check questions`);
    const pointer = `Next: the **Warm-up** (${warmup.length} questions, with step hints), then the **Check** (${check.length} questions, graded).`;
    return { title: lesson.title, blocks: [...lesson.blocks, { type: "MARKDOWN", data: { markdown: pointer } }], warmup, check };
  });
  const testRows = test ? test.questions.map((q, k) => buildQuestion(q, `${test.title} › ${k + 1} (${q.kind})`, { warmup: false })).filter((r): r is QuestionRow => r !== null) : [];
  await checkOrders();

  // No question may appear twice anywhere in the chapter: a test must not repeat a pair item.
  const seen = new Map<string, string>();
  const all = [...lessons.flatMap((l) => [...l.warmup.map((q) => [l.title, q] as const), ...l.check.map((q) => [l.title, q] as const)]), ...testRows.map((q) => [test!.title, q] as const)];
  for (const [where, q] of all) {
    const sig = q.prompt + JSON.stringify(q.correctAnswer);
    if (seen.has(sig)) fail(where, `a question also appears in ${seen.get(sig)}: ${q.prompt.slice(0, 60)}`);
    seen.set(sig, where);
  }

  let slides: { title: string; markdown: string; file: string; bytes: Buffer } | null = null;
  if (content.slides) {
    const file = path.join(SOURCE_DIR, content.slides.file);
    if (!fs.existsSync(file)) fail(content.slides.title, `no deck at ${file}`);
    else {
      const bytes = fs.readFileSync(file);
      if (bytes.length > MAX_UPLOAD_BYTES) fail(content.slides.title, "the deck is over the 3 MB upload limit");
      slides = { title: content.slides.title, markdown: content.slides.outline, file: content.slides.file, bytes };
    }
  }
  return { lessons, testRows, slides };
}

async function main() {
  const { lessons, testRows, slides } = await build();
  const kinds = (rows: QuestionRow[]) => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.type] = (c[r.type] ?? 0) + 1;
    return Object.entries(c).map(([k, v]) => `${k} ${v}`).join(", ");
  };
  console.log(`${content.chapterTitle}: ${lessons.length} lessons${slides ? " + slides" : ""}, ${runCount()} program runs`);
  if (slides) console.log(`  ${slides.title}: deck ${slides.file} (${Math.round(slides.bytes.length / 1024)} KB)`);
  for (const l of lessons) {
    const viz = l.blocks.filter((b) => b.type === "VISUALIZATION").map((b) => (b.data as { component: string }).component);
    console.log(`  ${l.title}: ${l.blocks.length} blocks${viz.length ? ` (${viz.join(", ")})` : ""}`);
    console.log(`    Warm-up ${l.warmup.length} q · ${kinds(l.warmup)}`);
    console.log(`    Check ${l.check.length} q, ${l.check.reduce((s, q) => s + q.points, 0)} pts · ${kinds(l.check)}`);
  }
  if (test) console.log(`  ${test.title}: TRYOUT ${testRows.length} q, ${testRows.reduce((s, q) => s + q.points, 0)} pts, ${test.timeLimitMinutes}′, ${test.maxAttempts} tries · ${kinds(testRows)}`);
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
      select: { id: true, title: true, status: true, access: true, chapters: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } } },
    });
    if (!course) throw new Error(`No course titled "${COURSE_TITLE}"`);
    const existing = course.chapters.find((c) => c.title === content.chapterTitle);
    const quizTitles = [...lessons.flatMap((x) => [warmupTitle(x.title), checkTitle(x.title)]), ...(test ? [test.title] : [])];

    if (mode === "publish") {
      if (!existing) throw new Error(`No chapter "${content.chapterTitle}" in "${COURSE_TITLE}"`);
      const l = await db.lesson.updateMany({ where: { chapterId: existing.id, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      const q = await db.quiz.updateMany({ where: { chapterId: existing.id, title: { in: quizTitles }, status: "DRAFT" }, data: { status: "PUBLISHED" } });
      console.log(`✓ published ${l.count} lessons and ${q.count} quizzes of "${content.chapterTitle}" (course is ${course.status})`);
      return;
    }

    const n = chapterNo(content.chapterTitle);
    const chapters = course.chapters;
    const higher = chapters.filter((c) => chapterNo(c.title) > n);
    const lower = chapters.filter((c) => chapterNo(c.title) < n);
    const archive = chapters.filter((c) => c.title.startsWith("[Arsip]"));
    const insertAt = existing
      ? existing.order
      : higher.length
        ? Math.min(...higher.map((c) => c.order))
        : lower.length
          ? Math.max(...lower.map((c) => c.order)) + 1
          : archive.length
            ? Math.min(...archive.map((c) => c.order))
            : chapters.length
              ? Math.max(...chapters.map((c) => c.order)) + 1
              : 0;
    console.log(`\nCourse: "${course.title}" (${course.status}, ${course.access})`);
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
    } else console.log(`→ "${content.chapterTitle}" will be added at [${insertAt}]; the chapter(s) from there move down one.`);
    console.log(`  ${lessons.length + (slides ? 1 : 0)} lessons + ${lessons.length * 2 + (test ? 1 : 0)} quizzes, all DRAFT.`);
    if (mode === "plan") return;

    // Back up what --replace removes.
    let oldFiles: string[] = [];
    if (existing) {
      const snapshot = await db.chapter.findUnique({
        where: { id: existing.id },
        include: { lessons: { include: { blocks: true } }, quizzes: { include: { questions: true } } },
      });
      fs.mkdirSync("backups", { recursive: true });
      const file = path.join("backups", `cpp-chapter-${key}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
      fs.writeFileSync(file, JSON.stringify(snapshot, null, 2));
      console.log(`  backup: ${file}`);
      oldFiles = snapshot!.lessons.flatMap((l) => l.blocks.filter((b) => b.type === "FILE_ATTACHMENT").map((b) => (b.data as { storagePath: string }).storagePath));
    }

    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, { auth: { autoRefreshToken: false, persistSession: false } });
    const slidesLessonId = randomUUID();
    let uploaded: string | null = null;
    if (slides) {
      const storagePath = `${slidesLessonId}/${randomUUID()}-${slides.file.replace(/[^A-Za-z0-9._-]+/g, "-")}`;
      const { error } = await supabase.storage.from(BUCKET).upload(storagePath, slides.bytes, { contentType: "application/pdf" });
      if (error) throw new Error(`upload ${slides.file}: ${error.message}`);
      uploaded = storagePath;
    }

    try {
      await db.$transaction(
        async (tx) => {
          let chapterId = existing?.id;
          if (chapterId) {
            await tx.quiz.deleteMany({ where: { chapterId } });
            await tx.lesson.deleteMany({ where: { chapterId } });
          } else {
            for (const c of [...chapters].reverse().filter((c) => c.order >= insertAt))
              await tx.chapter.update({ where: { id: c.id }, data: { order: c.order + 1 } });
            chapterId = (await tx.chapter.create({ data: { courseId: course.id, title: content.chapterTitle, order: insertAt }, select: { id: true } })).id;
          }
          let order = 0;
          if (slides && uploaded) {
            await tx.lesson.create({
              data: {
                id: slidesLessonId,
                chapterId,
                title: slides.title,
                order: order++,
                status: "DRAFT",
                blocks: {
                  create: [
                    { order: 0, type: "MARKDOWN", data: blockDataSchemas.MARKDOWN.parse({ markdown: slides.markdown }) },
                    {
                      order: 1,
                      type: "FILE_ATTACHMENT",
                      data: blockDataSchemas.FILE_ATTACHMENT.parse({ storagePath: uploaded, fileName: slides.file, mimeType: "application/pdf", sizeBytes: slides.bytes.length, display: "inline" }),
                    },
                  ],
                },
              },
            });
          }
          let stamp = Date.now();
          for (const lesson of lessons) {
            const created = await tx.lesson.create({
              data: {
                chapterId,
                title: lesson.title,
                order: order++,
                status: "DRAFT",
                blocks: { create: lesson.blocks.map((b, i) => ({ type: b.type, order: i, data: b.data as object })) },
              },
              select: { id: true },
            });
            for (const [title, style, rows] of [
              [warmupTitle(lesson.title), "WARMUP", lesson.warmup],
              [checkTitle(lesson.title), "CHECK", lesson.check],
            ] as const) {
              await tx.quiz.create({
                data: {
                  chapterId,
                  lessonId: created.id,
                  title,
                  style,
                  status: "DRAFT",
                  createdAt: new Date((stamp += 1000)),
                  questions: { create: rows.map((r, i) => ({ ...r, order: i, correctAnswer: r.correctAnswer as object })) },
                },
              });
            }
          }
          if (test) {
            await tx.quiz.create({
              data: {
                chapterId,
                title: test.title,
                style: "TRYOUT",
                status: "DRAFT",
                timeLimitMinutes: test.timeLimitMinutes,
                maxAttempts: test.maxAttempts,
                createdAt: new Date((stamp += 1000)),
                questions: { create: testRows.map((r, i) => ({ ...r, order: i, correctAnswer: r.correctAnswer as object })) },
              },
            });
          }
        },
        { timeout: 120_000 }
      );
    } catch (e) {
      if (uploaded) await supabase.storage.from(BUCKET).remove([uploaded]);
      throw e;
    }
    if (oldFiles.length) await supabase.storage.from(BUCKET).remove(oldFiles);
    console.log(`✓ applied to "${course.title}" — everything DRAFT. Publish with: ${key} publish`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
