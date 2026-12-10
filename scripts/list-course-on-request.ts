/**
 * Puts one course on Explore as "ask for access": a published one-course
 * syllabus, access REQUEST, price 0. A student who isn't in the course sees it
 * on Explore (and a preview when opening it), asks, and is enrolled the moment
 * the tutor approves in /tutor/syllabi. Students already enrolled are left as
 * they are and don't see the offer.
 *
 *   npx tsx scripts/list-course-on-request.ts "<course title>" [--description "…"] [--apply]
 *
 * Without --apply it only prints what would change. A second run changes
 * nothing.
 */
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const [courseTitle, ...rest] = process.argv.slice(2);
const flag = (name: string) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : undefined;
};
const apply = rest.includes("--apply");
if (!courseTitle) {
  console.error('usage: list-course-on-request.ts "<course title>" [--description "…"] [--apply]');
  process.exit(1);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

(async () => {
  const course = await db.course.findFirstOrThrow({
    where: { title: courseTitle },
    select: { id: true, title: true, status: true, access: true, description: true, _count: { select: { enrollments: true } } },
  });
  console.log(`Course ${course.title} (${course.status}, access ${course.access}) · ${course._count.enrollments} enrolled`);
  if (course.status !== "PUBLISHED") throw new Error("the course isn't published");
  if (course.access === "OPEN") throw new Error("the course is already open to everyone — nothing to ask for");

  const existing = await db.syllabus.findFirst({
    where: { title: course.title, courses: { some: { courseId: course.id } } },
    select: { id: true, status: true, access: true, price: true, description: true, _count: { select: { courses: true } } },
  });
  const description = flag("description") ?? existing?.description ?? course.description;
  if (existing) {
    const changes: Record<string, unknown> = {};
    if (existing.status !== "PUBLISHED") changes.status = "PUBLISHED";
    if (existing.access !== "REQUEST") changes.access = "REQUEST";
    if (existing.price !== 0) changes.price = 0;
    if (existing.description !== description) changes.description = description;
    console.log(`Syllabus exists (${existing._count.courses} course): ${Object.keys(changes).length ? JSON.stringify(changes) : "nothing to change"}`);
    if (apply && Object.keys(changes).length) {
      await db.syllabus.update({ where: { id: existing.id }, data: changes });
      console.log("✓ updated");
    }
    return;
  }
  console.log(`→ create syllabus "${course.title}" · PUBLISHED · by request · free\n  description: ${description || "(none)"}`);
  if (!apply) return console.log("plan only — nothing changed. Add --apply.");
  await db.$transaction(async (tx) => {
    const s = await tx.syllabus.create({
      data: { title: course.title, description, status: "PUBLISHED", access: "REQUEST", price: 0 },
      select: { id: true },
    });
    await tx.syllabusCourse.create({ data: { syllabusId: s.id, courseId: course.id, order: 0, requiresPrevious: false } });
    console.log(`✓ created syllabus ${s.id}`);
  });
})().finally(() => db.$disconnect());
