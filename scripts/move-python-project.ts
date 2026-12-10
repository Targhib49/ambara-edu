/**
 * Moves the live Rapor guided project ("Proyek Akhir: Sistem Rapor Sekolah")
 * from the old Modul 3 chapter into "Bab 11: Proyek Akhir" (Basic Python
 * revamp, Dec 2026). Only the quiz's chapter changes: its steps, students'
 * project progress and submissions stay attached to the same quiz row.
 *
 *   npx tsx scripts/move-python-project.ts plan    read-only: where the project is and where it would go
 *   npx tsx scripts/move-python-project.ts apply   backs up the quiz row, then moves it
 *   options: --course "<title>" (default "Basic Python")
 *
 * Run after setup-python-chapter.ts 11 apply (the chapter must exist), then
 * `project.ts sync content/projects/rapor-sekolah.ts` to repoint the step
 * lesson links at the Bab 11 lessons. For the live site (only with
 * Targhib's OK): npm run prod -- npx tsx scripts/move-python-project.ts plan
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import project from "../content/projects/rapor-sekolah";

const mode = process.argv[2];
if (mode !== "plan" && mode !== "apply") {
  console.error('usage: npx tsx scripts/move-python-project.ts plan|apply [--course "<title>"]');
  process.exit(1);
}
const i = process.argv.indexOf("--course");
const COURSE_TITLE = i >= 0 ? process.argv[i + 1] : "Basic Python";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

(async () => {
  const course = await db.course.findFirst({
    where: { title: COURSE_TITLE },
    select: { id: true, title: true, chapters: { select: { id: true, title: true } } },
  });
  if (!course) throw new Error(`No course titled "${COURSE_TITLE}"`);
  const target = course.chapters.find((c) => c.title === project.chapter);
  if (!target) throw new Error(`No chapter "${project.chapter}" yet — run setup-python-chapter.ts 11 apply first`);

  const quizzes = await db.quiz.findMany({
    where: { title: project.title, style: "PROJECT", chapter: { courseId: course.id } },
    select: {
      id: true, title: true, status: true, chapterId: true, lessonId: true, createdAt: true,
      chapter: { select: { title: true } },
      _count: { select: { submissions: true, questions: true } },
    },
  });
  if (quizzes.length !== 1) throw new Error(`expected one PROJECT quiz "${project.title}" in ${course.title}, found ${quizzes.length}`);
  const q = quizzes[0];
  console.log(`${course.title} · ${q.title} (${q.status}, ${q._count.questions} steps, ${q._count.submissions} submissions)`);
  console.log(`  now in:  ${q.chapter.title}${q.lessonId ? " (attached to a lesson)" : ""}`);
  console.log(`  target:  ${target.title}`);

  if (q.chapterId === target.id && !q.lessonId) {
    console.log("✓ already in place — nothing to do");
    return;
  }
  if (mode === "plan") {
    console.log("→ apply would move it (steps, progress and submissions stay with it)");
    return;
  }

  const dir = path.resolve("backups/projects");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `move-python-project-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify({ quiz: q, target }, null, 1));
  console.log(`backup → ${file}`);

  await db.quiz.update({ where: { id: q.id }, data: { chapterId: target.id, lessonId: null } });
  console.log(`✓ moved into ${target.title}. Next: npx tsx scripts/project.ts sync content/projects/rapor-sekolah.ts`);
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
