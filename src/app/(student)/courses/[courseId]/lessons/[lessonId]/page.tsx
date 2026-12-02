import Link from "next/link";
import { isArenaStyle, isGradedStyle, quizStyleKey } from "@/lib/quiz/styles";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { BlockRenderer } from "@/components/blocks/renderers";
import { LessonCompletion } from "@/components/student/LessonCompletion";
import { getT } from "@/lib/i18n/server";
import { requireUuids } from "@/lib/params";
import { loadCourseOutline } from "@/lib/student/courseOutline";
import { QuizChip } from "@/components/student/QuizChip";

export default async function StudentLessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  requireUuids(courseId, lessonId);
  const student = await requireStudent();
  const t = await getT();

  const [lesson, outline] = await Promise.all([
    db.lesson.findFirst({
      where: {
        id: lessonId,
        status: "PUBLISHED",
        chapter: {
          courseId,
          course: { status: "PUBLISHED", enrollments: { some: { studentId: student.id } } },
        },
      },
      include: {
        chapter: { select: { id: true, title: true, course: { select: { title: true } } } },
        blocks: { orderBy: { order: "asc" } },
        quizzes: {
          where: { status: "PUBLISHED" },
          select: {
            id: true,
            title: true,
            style: true,
            timeLimitMinutes: true,
            questions: { select: { id: true } },
            practiceProgress: { where: { studentId: student.id }, select: { completedAt: true } },
            submissions: { where: { studentId: student.id }, select: { id: true } },
          },
          orderBy: { createdAt: "asc" },
        },
        progress: { where: { studentId: student.id }, select: { completedAt: true } },
      },
    }),
    loadCourseOutline(courseId, student.id),
  ]);
  if (!lesson || !outline) notFound();

  const flat = outline.chapters.flatMap((c) => c.lessons);
  const idx = flat.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
  const chapter = outline.chapters.find((c) => c.id === lesson.chapter.id);

  // The after-lesson pair comes first, in order; any other lesson quiz after.
  const warmup = lesson.quizzes.filter((q) => q.style === "WARMUP");
  const check = lesson.quizzes.filter((q) => q.style === "CHECK");
  const otherGraded = lesson.quizzes.filter((q) => q.style !== "CHECK" && isGradedStyle(q.style));
  const extraPractice = lesson.quizzes.filter((q) => isArenaStyle(q.style));
  const steps = [
    ...warmup.map((q) => ({ q, tone: "warm" as const })),
    ...check.map((q) => ({ q, tone: "check" as const })),
    ...otherGraded.map((q) => ({ q, tone: "check" as const })),
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <nav aria-label={t("nav.breadcrumb")} className="flex flex-wrap gap-2 text-[13px] text-ink-subtle">
        <Link href={`/courses/${courseId}`} className="font-medium text-brand-ink hover:underline">
          {lesson.chapter.course.title}
        </Link>
        <span aria-hidden>›</span>
        <span>{lesson.chapter.title}</span>
      </nav>

      <header className="space-y-1.5">
        <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-ink [text-wrap:balance] sm:text-[28px]">
          {lesson.title}
        </h1>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          <article className="space-y-5 rounded-[24px] border border-line bg-surface p-5 sm:p-8">
            {withoutRepeatedTitle(lesson.blocks, lesson.title).map((block) => (
              <BlockRenderer key={block.id} block={block} />
            ))}
            {lesson.blocks.length === 0 && <p className="text-sm text-ink-subtle">{t("studentLesson.noContent")}</p>}
          </article>

          <LessonCompletion lessonId={lesson.id} initialComplete={lesson.progress[0]?.completedAt != null} />

          {steps.length > 0 && (
            <section aria-labelledby="after-title" className="space-y-3">
              <h2 id="after-title" className="font-display text-lg font-bold text-ink">
                {t("lesson.afterReading")}
              </h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3.5">
                {steps.map(({ q, tone }, i) => {
                  const done = isGradedStyle(q.style) ? q.submissions.length > 0 : q.practiceProgress[0]?.completedAt != null;
                  return (
                    <article
                      key={q.id}
                      className={`flex flex-col gap-3 rounded-[22px] p-5 ${tone === "warm" ? "bg-brand-soft" : "border border-line bg-surface"}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`flex h-[30px] w-[30px] items-center justify-center rounded-full font-bold text-white ${tone === "warm" ? "bg-brand" : "bg-ink"}`}>
                          {i + 1}
                        </span>
                        <h3 className="font-display text-[19px] font-extrabold text-ink">{t(quizStyleKey(q.style))}</h3>
                        {done && <span className="ml-auto text-xs font-semibold text-[#157a3c]">✓ {t("lesson.done")}</span>}
                      </div>
                      <p className="text-ink-soft">
                        {q.style === "WARMUP"
                          ? t("lesson.warmupBlurb", { n: q.questions.length })
                          : q.timeLimitMinutes
                            ? t("lesson.checkBlurbTimed", { n: q.questions.length, m: q.timeLimitMinutes })
                            : t("lesson.checkBlurb", { n: q.questions.length })}
                      </p>
                      <Link
                        href={`/quizzes/${q.id}`}
                        className={`mt-auto inline-flex h-12 items-center justify-center rounded-full font-semibold text-white ${tone === "warm" ? "bg-brand hover:bg-brand-hover" : "bg-ink hover:bg-ink-soft"}`}
                      >
                        {done ? t("lesson.openAgain") : t("lesson.startNamed", { name: t(quizStyleKey(q.style)) })}
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {extraPractice.length > 0 && (
            <section className="flex flex-wrap items-center gap-2 rounded-[20px] border border-line bg-surface px-5 py-4">
              <span className="text-sm font-semibold text-ink">{t("lesson.extraPractice")}</span>
              {extraPractice.map((q) => (
                <Link key={q.id} href={`/quizzes/${q.id}`} className="inline-flex min-h-9 items-center rounded-lg bg-[#fff1e0] px-3 text-sm font-semibold text-[#8f4206] hover:brightness-95">
                  {q.title}
                </Link>
              ))}
            </section>
          )}

          <nav className="flex items-stretch justify-between gap-3">
            {prev ? (
              <Link href={`/courses/${courseId}/lessons/${prev.id}`} className="max-w-[48%] rounded-control border border-line bg-surface px-4 py-3 text-sm hover:border-brand-line">
                <span className="block text-xs text-ink-subtle">← {t("studentLesson.previous")}</span>
                <span className="mt-0.5 block truncate font-semibold text-ink">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/courses/${courseId}/lessons/${next.id}`} className="ml-auto max-w-[48%] rounded-control border border-line bg-surface px-4 py-3 text-right text-sm hover:border-brand-line">
                <span className="block text-xs text-ink-subtle">{t("studentLesson.next")} →</span>
                <span className="mt-0.5 block truncate font-semibold text-ink">{next.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>

        {chapter && (
          <aside aria-labelledby="outline-title" className="space-y-1 rounded-[24px] border border-line bg-surface p-5 lg:sticky lg:top-4">
            <h2 id="outline-title" className="mb-2.5 font-display text-base font-bold text-ink">
              {chapter.title}
            </h2>
            {chapter.lessons.map((l) => {
              const current = l.id === lesson.id;
              return (
                <div key={l.id} className="space-y-1">
                  <Link
                    href={`/courses/${courseId}/lessons/${l.id}`}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-11 items-center gap-2.5 rounded-[10px] px-2.5 text-sm ${current ? "bg-brand-soft font-semibold text-brand-ink" : "text-ink-soft hover:bg-surface-muted"}`}
                  >
                    {l.complete ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f9d55" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" role="img" aria-label={t("lesson.completed")}>
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    ) : (
                      <span className={`h-[18px] w-[18px] shrink-0 rounded-full border-2 ${current ? "border-brand bg-surface" : "border-line-strong"}`} aria-hidden />
                    )}
                    <span className="line-clamp-2">{l.title}</span>
                  </Link>
                  {l.quizzes.length > 0 && (
                    <div className="flex flex-wrap gap-1 pb-1 pl-9">
                      {l.quizzes.map((q) => (
                        <QuizChip key={q.id} quiz={q} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {chapter.tests.map((q) => (
              <Link key={q.id} href={`/quizzes/${q.id}`} className="flex min-h-11 items-center gap-2.5 rounded-[10px] px-2.5 text-sm text-ink-soft hover:bg-surface-muted">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a24a07" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                  <path d="M12 8v4l2.5 2.5" />
                  <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                </svg>
                <span className="line-clamp-2">{q.title}</span>
              </Link>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
}

/**
 * Lessons are often written with their own title as the first heading, which
 * then sits directly under the page's title saying the same thing. When the
 * first block opens with a top-level heading equal to the lesson title, that
 * one line is dropped; any other opening heading is left alone.
 */
function withoutRepeatedTitle<B extends { type: string; data: unknown }>(blocks: B[], title: string): B[] {
  const [first, ...rest] = blocks;
  if (!first || first.type !== "MARKDOWN") return blocks;
  const markdown = (first.data as { markdown?: unknown } | null)?.markdown;
  if (typeof markdown !== "string") return blocks;
  const match = markdown.match(/^\s*#[ \t]+(.+?)[ \t]*#*[ \t]*(?:\r?\n|$)/);
  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  if (!match || !same(match[1], title)) return blocks;
  const remaining = markdown.slice(match[0].length).replace(/^\s+/, "");
  if (!remaining) return rest;
  return [{ ...first, data: { ...(first.data as object), markdown: remaining } }, ...rest];
}
