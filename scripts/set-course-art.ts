/**
 * Sets a course's cover and/or icon from local image files, plus optionally its
 * title, description and "under maintenance" flag. Same storage layout as the
 * tutor's upload form (course-covers/…, course-icons/…), and the replaced image
 * is removed only after the new one is stored.
 *
 *   npx tsx scripts/set-course-art.ts <courseId> [--cover file] [--icon file]
 *     [--title "…"] [--description "…"] [--maintenance on|off] [--apply]
 *
 * Without --apply it only prints what would change.
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const BUCKET = "attachments";
const TYPES: Record<string, string> = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };

const [courseId, ...rest] = process.argv.slice(2);
const flag = (name: string) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : undefined;
};
const apply = rest.includes("--apply");
if (!courseId) {
  console.error("usage: set-course-art.ts <courseId> [--cover file] [--icon file] [--title …] [--description …] [--maintenance on|off] [--apply]");
  process.exit(1);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, { auth: { persistSession: false } });

(async () => {
  const course = await db.course.findUniqueOrThrow({ where: { id: courseId } });
  console.log(`Course ${course.title} · maintenance=${course.maintenance} · cover=${course.coverImagePath ?? "-"} · icon=${course.iconImagePath ?? "-"}`);
  const data: Record<string, string | boolean | null> = {};
  const toRemove: string[] = [];

  for (const [kind, field, dir] of [["cover", "coverImagePath", "course-covers"], ["icon", "iconImagePath", "course-icons"]] as const) {
    const file = flag(kind);
    if (!file) continue;
    const ext = path.extname(file).toLowerCase();
    const type = TYPES[ext];
    if (!type) throw new Error(`${file}: use jpg, png or webp`);
    const bytes = fs.readFileSync(file);
    if (bytes.length > 3 * 1024 * 1024) throw new Error(`${file}: over 3 MB`);
    const dest = `${dir}/${courseId}/${randomUUID()}${ext === ".jpeg" ? ".jpg" : ext}`;
    console.log(`  ${kind}: ${path.basename(file)} (${Math.round(bytes.length / 1024)} KB) → ${dest}`);
    if (apply) {
      const { error } = await supabase.storage.from(BUCKET).upload(dest, bytes, { contentType: type });
      if (error) throw new Error(`upload ${kind}: ${error.message}`);
    }
    data[field] = dest;
    if (course[field]) toRemove.push(course[field]!);
  }
  const title = flag("title");
  if (title) { data.title = title; console.log(`  title: "${course.title}" → "${title}"`); }
  const description = flag("description");
  if (description !== undefined) { data.description = description; console.log(`  description → "${description}"`); }
  const m = flag("maintenance");
  if (m === "on" || m === "off") { data.maintenance = m === "on"; console.log(`  maintenance → ${m}`); }

  if (!apply) { console.log("plan only — add --apply to write."); return; }
  await db.course.update({ where: { id: courseId }, data });
  if (toRemove.length) await supabase.storage.from(BUCKET).remove(toRemove);
  console.log("✓ updated");
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => db.$disconnect());
