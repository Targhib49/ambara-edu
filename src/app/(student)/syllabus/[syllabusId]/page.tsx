import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";
import { syllabusSteps } from "@/lib/syllabus/access";
import { refreshSyllabusAccess } from "@/lib/syllabus/grant";
import { requireUuids } from "@/lib/params";

/**
 * A syllabus as the student walks it: the courses in order, what they've
 * scored, and which one is next. Opening this page also opens any course
 * whose gate they've since passed, so the next step is ready when they are.
 */
export default async function StudentSyllabusPage({ params }: { params: Promise<{ syllabusId: string }> }) {
  const student = await requireStudent();
  const { syllabusId } = await params;
  requireUuids(syllabusId);
  const t = await getT();

  const syllabus = await db.syllabus.findUnique({
    where: { id: syllabusId },
    select: { id: true, title: true, description: true, status: true },
  });
  if (!syllabus || syllabus.status !== "PUBLISHED") notFound();

  const joined = await db.enrollment.findFirst({ where: { studentId: student.id, syllabusId }, select: { studentId: true } });
  if (!joined) notFound();

  await refreshSyllabusAccess(student.id, syllabusId);
  const steps = await syllabusSteps(student.id, syllabusId);
  const done = steps.filter((s) => s.passed).length;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <nav aria-label={t("nav.breadcrumb")} className="flex gap-2 text-[13px] text-ink-subtle">
        <Link href="/explore" className="font-medium text-brand-ink hover:underline">
          {t("nav.explore")}
        </Link>
        <span aria-hidden>›</span>
        <span className="truncate">{syllabus.title}</span>
      </nav>
      <section className="space-y-2 rounded-[28px] border border-[#f7dcaa] bg-[#fff4e3] p-6 sm:p-8">
        <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-ink [text-wrap:balance] sm:text-3xl">{syllabus.title}</h1>
        <p className="text-[15px] text-[#5c4320]">{syllabus.description || t("syllabus.subtitle")}</p>
        <p className="text-sm font-semibold text-[#8f4206]">{t("syllabus.passedOf", { n: done, total: steps.length })}</p>
      </section>

      <ol className="flex flex-col">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          const current = step.unlocked && !step.passed;
          return (
            <li key={step.id} className="flex gap-4">
              <div className="flex w-11 shrink-0 flex-col items-center">
                <Bullet index={i} passed={step.passed} locked={!step.unlocked} current={current} />
                {!last && <span className={`w-[3px] flex-1 ${step.passed ? "bg-[#1f9d55]" : "bg-line"}`} aria-hidden />}
              </div>
              <div className={`mb-5 min-w-0 flex-1 ${last ? "" : ""}`}>
                {step.unlocked ? (
                  <div className={`space-y-3 rounded-[22px] bg-surface p-5 ${current ? "border-2 border-[#f7c48f]" : "border border-line"}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="min-w-0">
                        <span className={`block text-xs font-bold uppercase tracking-wider ${step.passed ? "text-[#157a3c]" : "text-[#a24a07]"}`}>
                          {step.passed ? t("syllabus.levelPassed", { n: i + 1 }) : t("syllabus.levelNow", { n: i + 1 })}
                        </span>
                        <span className="block font-display text-lg font-extrabold text-ink">{step.title}</span>
                      </span>
                      <span className="text-[13px] text-ink-muted">
                        <strong className="font-display text-xl text-ink">{step.score.pct}</strong> / {t("syllabus.needs", { n: step.passScore })}
                      </span>
                    </div>
                    {!step.passed && (
                      <div className="relative h-2.5 rounded-full bg-[#f1e9dc]">
                        <div className="h-full rounded-full bg-[#f08a24]" style={{ width: `${Math.min(100, step.score.pct)}%` }} />
                        <span className="absolute -top-1 h-[18px] w-[3px] rounded bg-ink" style={{ left: `${Math.min(100, step.passScore)}%` }} aria-hidden />
                      </div>
                    )}
                    <Link href={`/courses/${step.courseId}`} className="inline-flex h-11 items-center rounded-full bg-brand px-5 font-semibold text-white hover:bg-brand-hover">
                      {step.score.submitted > 0 ? t("syllabus.continue") : t("syllabus.start")}
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-1 rounded-[22px] border border-dashed border-line-strong bg-surface-muted p-5">
                    <span className="block text-xs font-bold uppercase tracking-wider text-ink-subtle">{t("syllabus.levelLocked", { n: i + 1 })}</span>
                    <span className="block font-semibold text-ink-soft">{step.title}</span>
                    <span className="block text-sm text-ink-muted">
                      {step.gate.state === "locked" &&
                        `${t("syllabus.locked", { course: step.gate.afterTitle, needed: step.gate.needed })} · ${t("syllabus.lockedNow", { have: step.gate.have })}`}
                    </span>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="rounded-[20px] bg-brand-soft px-5 py-4 text-sm leading-relaxed text-ink-soft">{t("syllabus.howLevels")}</p>
    </div>
  );
}

function Bullet({ index, passed, locked, current }: { index: number; passed?: boolean; locked?: boolean; current?: boolean }) {
  const base = "grid h-11 w-11 shrink-0 place-items-center rounded-full font-display font-extrabold";
  if (passed) return <span className={`${base} bg-[#1f9d55] text-white`} aria-hidden>✓</span>;
  if (locked) return <span className={`${base} bg-line text-ink-subtle`} aria-hidden>🔒</span>;
  return <span className={`${base} ${current ? "border-4 border-[#f08a24] bg-surface text-[#a24a07]" : "bg-brand-soft text-brand-ink"}`} aria-hidden>{index + 1}</span>;
}
