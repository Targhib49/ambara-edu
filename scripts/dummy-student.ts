/**
 * A throwaway student enrolled in every published course, for looking at the
 * student side as a student would. Created like "add by name" in the app: a
 * placeholder address and a password nobody knows, plus a one-time join link
 * where you choose the real email and password yourself.
 *
 *   npx tsx scripts/dummy-student.ts plan     read-only: what apply would do
 *   npx tsx scripts/dummy-student.ts apply    creates it (or re-enrols it and issues a fresh link)
 *   npx tsx scripts/dummy-student.ts remove   deletes it, its login and everything it did
 *
 * For the live site:  npm run prod -- npx tsx scripts/dummy-student.ts apply
 *
 * The student is found again by name, so apply is safe to repeat.
 */
import "dotenv/config";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const NAME = "Siswa Uji (dummy)";
const APP_URL = process.env.DUMMY_APP_URL ?? (process.env.DATABASE_URL?.includes("127.0.0.1") ? "http://localhost:3000" : "https://ambara-edu.vercel.app");
const INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const mode = process.argv[2];
if (mode !== "plan" && mode !== "apply" && mode !== "remove") {
  console.error("Usage: npx tsx scripts/dummy-student.ts plan|apply|remove");
  process.exit(1);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  console.log(`database: ${new URL(process.env.DATABASE_URL!).host}`);
  const existing = await db.user.findFirst({ where: { name: NAME, role: "STUDENT" } });
  const courses = await db.course.findMany({ where: { status: "PUBLISHED" }, select: { id: true, title: true }, orderBy: { title: "asc" } });

  if (mode === "remove") {
    if (!existing) return console.log("no dummy student — nothing to remove");
    console.log(`removing "${existing.name}" <${existing.email}> and everything it did`);
    await db.user.delete({ where: { id: existing.id } });
    const { error } = await supabase.auth.admin.deleteUser(existing.id);
    if (error) console.log(`  (login not removed: ${error.message})`);
    return console.log("✓ removed");
  }

  console.log(existing ? `"${NAME}" exists (${existing.email})` : `"${NAME}" will be created`);
  console.log(`enrolled in all ${courses.length} published courses:`);
  for (const c of courses) console.log(`  · ${c.title}`);
  if (mode === "plan") return console.log("\nplan only — nothing changed. Run with apply.");

  let userId = existing?.id;
  if (!userId) {
    const id = crypto.randomUUID();
    const email = `pending-${id}@invite.ambaraedu.invalid`;
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password: crypto.randomBytes(32).toString("base64url"), // nobody knows it; the join link sets the real one
      email_confirm: true,
    });
    if (error) throw new Error(`could not create the login: ${error.message}`);
    try {
      await db.user.create({ data: { id: data.user.id, email, name: NAME, role: "STUDENT", studentGroup: "JUNIOR_HIGH" } });
    } catch (e) {
      await supabase.auth.admin.deleteUser(data.user.id);
      throw e;
    }
    userId = data.user.id;
  }

  await db.enrollment.createMany({
    data: courses.map((c) => ({ studentId: userId!, courseId: c.id })),
    skipDuplicates: true,
  });

  const token = crypto.randomBytes(24).toString("base64url");
  const row = {
    kind: "JOIN" as const,
    tokenHash: crypto.createHash("sha256").update(token).digest("hex"),
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + INVITE_TTL_MS),
    suggestedEmail: null,
  };
  await db.studentInvite.upsert({ where: { userId }, create: { userId, ...row }, update: row });

  console.log(`\n✓ ready. Open this once, choose an email and password, and you're signed in as the student:`);
  console.log(`  ${APP_URL}/join/${token}`);
  console.log(`  (valid 7 days; run apply again for a new link, remove to clean up)`);
}

main()
  .catch((e) => {
    console.error(`✗ ${e instanceof Error ? e.message : String(e)}`);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
