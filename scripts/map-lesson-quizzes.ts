/**
 * Moves existing lesson quizzes into the after-lesson pair (Targhib,
 * 2026-12-02): mastery practice on a lesson becomes its Pemanasan (WARMUP),
 * a classic quiz on a lesson becomes its Uji pemahaman (CHECK). Chapter
 * tests, drills, reviews and projects keep their style.
 *
 *   npx tsx scripts/map-lesson-quizzes.ts plan    read-only: what apply would change
 *   npx tsx scripts/map-lesson-quizzes.ts apply   changes them
 *
 * For the live site:  npm run prod -- npx tsx scripts/map-lesson-quizzes.ts plan
 *
 * Run this only AFTER the code that knows WARMUP and CHECK is deployed: older
 * code reading a quiz in a style it doesn't know fails the whole page (the
 * September enum outage). The migration that adds the styles is safe to run
 * before the deploy; this is the step that isn't. Running it twice is harmless.
 */
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const mode = process.argv[2];
if (mode !== "plan" && mode !== "apply") {
  console.error("Usage: npx tsx scripts/map-lesson-quizzes.ts plan|apply");
  process.exit(1);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
  const moves = [
    { from: "MASTERY", to: "WARMUP", label: "Pemanasan" },
    { from: "CLASSIC", to: "CHECK", label: "Uji pemahaman" },
  ] as const;
  for (const m of moves) {
    const quizzes = await db.quiz.findMany({
      where: { style: m.from, lessonId: { not: null } },
      select: { id: true, title: true, chapter: { select: { course: { select: { title: true } } } } },
      orderBy: { title: "asc" },
    });
    console.log(`\n${m.from} on a lesson → ${m.to} (${m.label}): ${quizzes.length}`);
    for (const q of quizzes) console.log(`  · ${q.chapter.course.title} — ${q.title}`);
    if (mode === "apply" && quizzes.length > 0) {
      const { count } = await db.quiz.updateMany({ where: { style: m.from, lessonId: { not: null } }, data: { style: m.to } });
      console.log(`  changed ${count}`);
    }
  }
  if (mode === "plan") console.log("\nplan only: nothing changed. Run with apply to make these changes.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
