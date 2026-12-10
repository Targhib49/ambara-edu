/**
 * Builds one step-by-step chapter of Basic Python from a unit in
 * scripts/content/ (see python-stepwise.ts for the block kinds):
 *   --unit if     python-if.ts    "Percabangan: Langkah demi Langkah"
 *   --unit loop   python-loop.ts  "Perulangan: Langkah demi Langkah"
 *
 *   npx tsx scripts/setup-python-stepwise.ts validate --unit loop          runs every program, checks every step; no database
 *   npx tsx scripts/setup-python-stepwise.ts plan --unit loop              validate + what apply would do (read-only)
 *   npx tsx scripts/setup-python-stepwise.ts apply --unit loop             adds the chapter, all lessons DRAFT
 *   npx tsx scripts/setup-python-stepwise.ts apply --unit loop --replace   rebuilds the chapter's lessons if it already exists
 *   npx tsx scripts/setup-python-stepwise.ts publish --unit loop           publishes the chapter's draft lessons
 *   options: --course "<title>" (default "Basic Python"), --create-course (local testing: makes a DRAFT course)
 *
 * Runs against whatever `.env` points at — the local stack. For the live site:
 *   npm run prod -- npx tsx scripts/setup-python-stepwise.ts plan --unit loop
 *
 * Every output on the page comes from running the code with Python 3.12, the
 * version Pyodide 0.26 ships, so error messages read exactly as students will
 * see them. Validation fails (and nothing is written) when:
 *   - an example or a fix raises, or a "mistake" neither raises nor is shown wrong
 *   - a trace's predict options don't contain the real output exactly once
 *   - a guided step's solution fails its own code checks, or the previous
 *     step's program already passes it (every step must ask for something)
 *   - a "try" starter doesn't run, or a block fails its schema
 *
 * Lessons are added as DRAFT. `--replace` refuses if any lesson in the chapter
 * has a quiz attached or a student's saved guided-exercise progress.
 */
import "dotenv/config";
import fs from "fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { type BlockDataMap } from "../src/lib/blocks/schema";
import type { Unit } from "./content/python-stepwise";
import { TMP, buildAll, problems, runCount } from "./content/python-build";
import { PYTHON_IF } from "./content/python-if";
import { PYTHON_LOOP } from "./content/python-loop";

const UNITS: Record<string, Unit> = { if: PYTHON_IF, loop: PYTHON_LOOP };

function arg(name: string) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const mode = process.argv[2];
  const unit = UNITS[arg("--unit") ?? ""];
  if (!["validate", "plan", "apply", "publish"].includes(mode) || !unit) {
    console.log(`usage: setup-python-stepwise.ts validate | plan | apply [--replace] | publish  --unit ${Object.keys(UNITS).join("|")} [--course <title>] [--create-course]`);
    process.exit(1);
  }
  const CHAPTER_TITLE = unit.chapterTitle;
  if (mode === "publish") return publish(CHAPTER_TITLE);

  const lessons = buildAll(unit);
  const counts = lessons.map((l) => {
    const by = (t: string) => l.blocks.filter((b) => b.type === t).length;
    const guided = l.blocks.find((b) => b.type === "GUIDED_CODE")?.data as BlockDataMap["GUIDED_CODE"] | undefined;
    return `  ${l.title}: ${l.blocks.length} blocks (${by("VISUALIZATION")} trace, ${guided?.steps.length ?? 0} guided steps, ${by("CODE_EDITOR")} scratchpads)`;
  });
  console.log(`Built ${lessons.length} lessons, ${runCount()} program runs:\n${counts.join("\n")}`);
  fs.rmSync(TMP, { recursive: true, force: true });
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("✓ every program ran as stated, every step checked");
  if (mode === "validate") return;

  if (process.argv.includes("--dump")) {
    fs.writeFileSync(arg("--dump")!, JSON.stringify(lessons, null, 2));
  }

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const courseTitle = arg("--course") ?? "Basic Python";
    let course = await db.course.findFirst({ where: { title: courseTitle }, select: { id: true, title: true, status: true } });
    if (!course && !process.argv.includes("--create-course")) {
      console.error(`No course titled "${courseTitle}". Pass --course "<title>", or --create-course to make a DRAFT one (local testing).`);
      process.exit(1);
    }
    const chapter = course
      ? await db.chapter.findFirst({
          where: { courseId: course.id, title: CHAPTER_TITLE },
          select: { id: true, lessons: { select: { id: true, title: true, _count: { select: { quizzes: true } }, blocks: { where: { type: "GUIDED_CODE" }, select: { _count: { select: { guidedProgress: true } } } } } } },
        })
      : null;
    const replace = process.argv.includes("--replace");

    console.log(`\nCourse: ${course ? `"${course.title}" (${course.status})` : `"${courseTitle}" — will be created as DRAFT`}`);
    if (chapter && !replace) {
      console.error(`Chapter "${CHAPTER_TITLE}" already exists. Pass --replace to rebuild its lessons.`);
      process.exit(1);
    }
    if (chapter) {
      const blocked = chapter.lessons.filter((l) => l._count.quizzes > 0 || l.blocks.some((b) => b._count.guidedProgress > 0));
      if (blocked.length) {
        console.error(`Refusing --replace: these lessons have quizzes or students' saved progress: ${blocked.map((l) => l.title).join(", ")}`);
        process.exit(1);
      }
      console.log(`Chapter exists: its ${chapter.lessons.length} lessons will be replaced.`);
    } else console.log(`Chapter "${CHAPTER_TITLE}" will be added at the end of the course.`);
    console.log(`${lessons.length} lessons, all DRAFT.`);
    if (mode === "plan") return;

    if (!course) {
      const tutor = await db.user.findFirst({ where: { role: "TUTOR" }, orderBy: { createdAt: "asc" }, select: { id: true } });
      if (!tutor) throw new Error("No tutor account to own the course");
      course = await db.course.create({
        data: { title: courseTitle, description: "Python dari nol.", subject: "Programming", status: "DRAFT", ownerId: tutor.id },
        select: { id: true, title: true, status: true },
      });
    }
    const courseId = course.id;
    await db.$transaction(
      async (tx) => {
        let chapterId = chapter?.id;
        if (chapterId) await tx.lesson.deleteMany({ where: { chapterId } });
        else {
          const last = await tx.chapter.findFirst({ where: { courseId }, orderBy: { order: "desc" }, select: { order: true } });
          chapterId = (await tx.chapter.create({ data: { courseId, title: CHAPTER_TITLE, order: (last?.order ?? -1) + 1 }, select: { id: true } })).id;
        }
        for (const [i, lesson] of lessons.entries()) {
          await tx.lesson.create({
            data: {
              chapterId,
              title: lesson.title,
              order: i,
              status: "DRAFT",
              blocks: { create: lesson.blocks.map((b, order) => ({ type: b.type, order, data: b.data as object })) },
            },
          });
        }
      },
      { timeout: 60_000 }
    );
    console.log(`✓ applied to "${course.title}".`);
  } finally {
    await db.$disconnect();
  }
}

/** Publishes the chapter's draft lessons — the tutor's call, after reviewing them. */
async function publish(chapterTitle: string) {
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const courseTitle = arg("--course") ?? "Basic Python";
    const chapter = await db.chapter.findFirst({
      where: { title: chapterTitle, course: { title: courseTitle } },
      select: { id: true, course: { select: { status: true } }, lessons: { select: { title: true, status: true } } },
    });
    if (!chapter) {
      console.error(`No chapter "${chapterTitle}" in "${courseTitle}".`);
      process.exit(1);
    }
    const { count } = await db.lesson.updateMany({ where: { chapterId: chapter.id, status: "DRAFT" }, data: { status: "PUBLISHED" } });
    console.log(`✓ published ${count} lesson(s) of "${chapterTitle}" (${chapter.lessons.length} in the chapter). Course is ${chapter.course.status}.`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
