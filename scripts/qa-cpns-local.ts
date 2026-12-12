/**
 * Scratch, local only: a throwaway student enrolled in the CPNS course, with
 * the course and its Bab published locally so a browser check can see them.
 * `up` creates, `down` deletes the student and sets everything back to DRAFT.
 */
import "dotenv/config";
import fs from "fs";
import { randomBytes } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

if (!process.env.DATABASE_URL?.includes("127.0.0.1")) throw new Error("local only");
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, { auth: { autoRefreshToken: false, persistSession: false } });
const STATE = process.argv[3]!;
const EMAIL = "qa-cpns-throwaway@example.test";

(async () => {
  const course = await db.course.findFirstOrThrow({ where: { title: "Persiapan SKD CPNS" }, select: { id: true } });
  if (process.argv[2] === "up") {
    const password = randomBytes(12).toString("base64url");
    const { data, error } = await supabase.auth.admin.createUser({ email: EMAIL, password, email_confirm: true });
    if (error) throw error;
    await db.user.create({ data: { id: data.user.id, email: EMAIL, name: "QA CPNS (sementara)", role: "STUDENT" } });
    await db.enrollment.create({ data: { studentId: data.user.id, courseId: course.id } });
    await db.course.update({ where: { id: course.id }, data: { status: "PUBLISHED" } });
    await db.lesson.updateMany({ where: { chapter: { courseId: course.id } }, data: { status: "PUBLISHED" } });
    await db.quiz.updateMany({ where: { chapter: { courseId: course.id } }, data: { status: "PUBLISHED" } });
    fs.writeFileSync(STATE, JSON.stringify({ id: data.user.id, email: EMAIL, password }));
    console.log("up", course.id);
  } else {
    const s = JSON.parse(fs.readFileSync(STATE, "utf8"));
    await db.course.update({ where: { id: course.id }, data: { status: "DRAFT" } });
    await db.lesson.updateMany({ where: { chapter: { courseId: course.id } }, data: { status: "DRAFT" } });
    await db.quiz.updateMany({ where: { chapter: { courseId: course.id } }, data: { status: "DRAFT" } });
    // Their work, then the account.
    for (const m of ["submission", "submissionAttempt", "timedQuizSession", "practiceProgress", "lessonProgress", "enrollment"] as const)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (db[m] as any).deleteMany({ where: { studentId: s.id } });
    await db.user.delete({ where: { id: s.id } });
    await supabase.auth.admin.deleteUser(s.id);
    fs.rmSync(STATE);
    console.log("down");
  }
})().finally(() => db.$disconnect());
