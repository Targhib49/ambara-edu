/**
 * The archive step of the olympiad merge (docs/olympiad-merge-proposal.md),
 * run after the new Pemanasan + Uji pemahaman pairs are live:
 *
 *   - Uji Naik Level / Uji Tuntas (12 CLASSIC quizzes on the level lessons)
 *     and the Review Campuran sets (REVIEW) are archived: "[Arsip] " title
 *     prefix, DRAFT, detached from their lesson. They are never deleted, so
 *     their submissions and practice rows stay.
 *   - Each level lesson's intro ends with a "kerjakan berurutan" list naming
 *     Langkah demi Langkah, Latihan, Drill and Uji Naik Level. That list is
 *     rewritten to Pemanasan → Drill → Uji pemahaman, with a line pointing at
 *     the Latihan set in the Playground.
 *
 *   npx tsx scripts/archive-olympiad-old.ts plan    read-only: prints every change
 *   npx tsx scripts/archive-olympiad-old.ts apply   backs up to backups/, then does it in one transaction
 *
 * Refuses if a level intro doesn't have the expected list, or if a lesson has
 * no live Uji pemahaman to point at. For the live site (only with Targhib's OK):
 *   npm run prod -- npx tsx scripts/archive-olympiad-old.ts plan
 */
import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const COURSE_TITLE = "Persiapan Olimpiade Matematika SMP";
const PREFIX = "[Arsip] ";
const mode = process.argv[2] ?? "plan";
if (!["plan", "apply"].includes(mode)) {
  console.error("usage: npx tsx scripts/archive-olympiad-old.ts <plan|apply>");
  process.exit(1);
}

const isOldTest = (title: string) => /^(Uji Naik Level|Uji Tuntas) — /.test(title);
/** From "Setelah itu kerjakan berurutan:" up to the closing "Kunci jawaban" line. */
const LIST = /Setelah itu kerjakan berurutan:\n\n1\. \*\*Langkah demi Langkah\*\*[\s\S]*?\n\n(?=Kunci jawaban)/;

function newList(level: number, bab: number, hasDrill: boolean): string {
  const goal = level < 3 ? `berarti kamu siap naik ke **Level ${level + 1}**.` : `berarti kamu tuntas di bab ini; lanjutkan ke **Ujian Bab ${bab}**.`;
  const steps = [
    "**Pemanasan** — soal yang dipecah menjadi langkah, dengan petunjuk kalau kamu buntu.",
    ...(hasDrill ? ["**Drill** — ronde cepat melawan waktu untuk melancarkan hitungan."] : []),
    `**Uji pemahaman** — skor **80 atau lebih** ${goal}`,
  ];
  return [
    "Setelah itu kerjakan berurutan:",
    "",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    "Mau latihan lagi? Set **Latihan** sepuluh soal untuk level ini ada di **Playground**.",
    "",
    "",
  ].join("\n");
}

async function main() {
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  try {
    const course = await db.course.findFirstOrThrow({
      where: { title: COURSE_TITLE },
      include: {
        chapters: {
          orderBy: { order: "asc" },
          include: {
            lessons: { orderBy: { order: "asc" }, include: { blocks: { orderBy: { order: "asc" } } } },
            quizzes: { include: { _count: { select: { submissions: true, practiceProgress: true } } } },
          },
        },
      },
    });

    const archive = course.chapters.flatMap((c) =>
      c.quizzes.filter((q) => !q.title.startsWith(PREFIX) && (isOldTest(q.title) || q.style === "REVIEW")).map((q) => ({ q, chapter: c.title }))
    );
    const intros: { id: string; lesson: string; data: Record<string, unknown>; before: string; after: string }[] = [];
    const problems: string[] = [];
    for (const c of course.chapters) {
      const bab = Number(c.title.match(/^Bab (\d+):/)?.[1]);
      for (const l of c.lessons) {
        const level = Number(l.title.match(/^Level (\d):/)?.[1]);
        if (!level) continue;
        const mine = c.quizzes.filter((q) => q.lessonId === l.id && q.status === "PUBLISHED");
        if (!mine.some((q) => q.style === "CHECK")) problems.push(`${l.title}: no live Uji pemahaman to point at`);
        const block = l.blocks.find((b) => b.type === "MARKDOWN" && typeof (b.data as { markdown?: string }).markdown === "string" && /Uji (Naik Level|Tuntas)|Langkah demi Langkah/.test((b.data as { markdown: string }).markdown));
        if (!block) continue; // already rewritten
        const before = (block.data as { markdown: string }).markdown;
        if (!LIST.test(before)) {
          problems.push(`${l.title}: intro mentions the old quizzes but not in the expected list`);
          continue;
        }
        const after = before.replace(LIST, newList(level, bab, mine.some((q) => q.style === "DRILL")));
        intros.push({ id: block.id, lesson: `${c.title} · ${l.title}`, data: block.data as Record<string, unknown>, before, after });
      }
    }

    console.log(`${course.title}\n\nArchive (→ "${PREFIX}…", DRAFT, detached from the lesson; nothing deleted):`);
    for (const { q, chapter } of archive)
      console.log(`  ${q.style.padEnd(7)} ${q.status.padEnd(9)} ${q.title}  [${chapter}] · ${q._count.submissions} submissions · ${q._count.practiceProgress} practice`);
    console.log(`\nLevel intros to rewrite: ${intros.length}`);
    // The full before/after for the first Level 1 and the first Level 3 intro; the rest follow the same pattern.
    const shown = [intros[0], intros.find((x) => x.lesson.includes("Level 3"))];
    const cut = (s: string) => s.slice(s.indexOf("Setelah itu"), s.indexOf("Kunci jawaban")).trimEnd().replace(/^/gm, "      ");
    for (const x of intros) {
      console.log(`  ${x.lesson}`);
      if (shown.includes(x)) console.log(`    before:\n${cut(x.before)}\n    after:\n${cut(x.after)}`);
    }
    if (problems.length) throw new Error(`\n✗ ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
    if (!archive.length && !intros.length) return console.log("\nnothing to do — already archived.");
    if (mode === "plan") return console.log(`\n${archive.length} quizzes to archive, ${intros.length} intros to rewrite.\nplan only — nothing changed.`);

    const dir = path.join(process.cwd(), "backups");
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `archive-olympiad-old-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
    fs.writeFileSync(file, JSON.stringify({ quizzes: archive.map(({ q }) => q), intros: intros.map(({ id, before }) => ({ id, markdown: before })) }, null, 2));
    console.log(`\nbackup → ${file}`);
    await db.$transaction(async (tx) => {
      for (const { q } of archive) await tx.quiz.update({ where: { id: q.id }, data: { title: PREFIX + q.title, status: "DRAFT", lessonId: null } });
      for (const x of intros) await tx.contentBlock.update({ where: { id: x.id }, data: { data: { ...x.data, markdown: x.after } } });
    }, { timeout: 120_000, maxWait: 20_000 }); // 27 small updates over the pooler take longer than Prisma's 5 s default
    console.log(`✓ archived ${archive.length} quizzes, rewrote ${intros.length} intros`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
