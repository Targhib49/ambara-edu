import Link from "next/link";
import { notFound } from "next/navigation";
import { courseAdmission } from "@/lib/syllabus/access";
import { StartOpenCourseButton } from "@/app/(student)/explore/explore-ui";
import { SyllabusAccess, type OpenRequest } from "@/app/(student)/explore/SyllabusAccess";
import { formatIDR } from "@/lib/billing/money";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { nowMs, formatSessionTime } from "@/lib/sessions/format";
import { getLanguage, getT } from "@/lib/i18n/server";
import { requireUuids } from "@/lib/params";
import { loadCourseOutline, type OutlineChapter } from "@/lib/student/courseOutline";
import { QuizChip } from "@/components/student/QuizChip";
import { courseTone } from "@/lib/ui/courseTone";
import { ArrowRightIcon } from "@/components/student/art";
import { MaintenanceChip } from "@/components/student/MaintenanceChip";
import { courseCoverSrc, courseIconSrc } from "@/lib/courseImageRoute";

export default async function StudentCoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  requireUuids(courseId);
  const student = await requireStudent();
  const t = await getT();
  const language = await getLanguage();

  const course = await loadCourseOutline(courseId, student.id);
  // Not enrolled isn't always "no such course": it can be behind a gate they
  // haven't passed, or open to everyone and simply not started yet.
  if (!course) {
    const admission = await courseAdmission(student.id, courseId);
    if (admission.allowed === false && admission.reason === "locked") {
      return (
        <div className="mx-auto w-full max-w-lg px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-extrabold text-ink">{t("course.locked")}</h1>
          <p className="mt-2 text-sm text-ink-muted">
            {t("syllabus.locked", { course: admission.afterTitle, needed: admission.needed })} ·{" "}
            {t("syllabus.lockedNow", { have: admission.have })}
          </p>
          <Link href="/explore" className="mt-4 inline-block text-sm font-semibold text-brand-ink hover:underline">
            {admission.syllabusTitle} →
          </Link>
        </div>
      );
    }
    if (admission.allowed === false && admission.reason === "enroll-open") {
      const open = await db.course.findUniqueOrThrow({ where: { id: courseId }, select: { title: true, description: true } });
      return (
        <div className="mx-auto w-full max-w-lg px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-extrabold text-ink">{open.title}</h1>
          {open.description && <p className="mt-2 text-sm text-ink-muted">{open.description}</p>}
          <p className="mt-2 text-sm text-ink-subtle">{t("course.access.OPEN.hint")}</p>
          <div className="mt-4 flex justify-center">
            <StartOpenCourseButton courseId={courseId} />
          </div>
        </div>
      );
    }
    if (admission.allowed === false && admission.reason === "syllabus") {
      return <CoursePreview courseId={courseId} studentId={student.id} syllabusId={admission.syllabusId} />;
    }
    notFound();
  }

  const nextSession = await db.session.findFirst({
    where: { studentId: student.id, status: { in: ["CONFIRMED", "PROPOSED"] }, startTime: { gte: new Date(nowMs()) } },
    include: { tutor: { select: { name: true } } },
    orderBy: { startTime: "asc" },
  });

  const tone = courseTone(course.title);
  const bannerSrc = courseCoverSrc(course);
  const iconSrc = courseIconSrc(course);
  const lessons = course.chapters.flatMap((c) => c.lessons);
  const resume = lessons.find((l) => !l.complete);
  const pct = course.lessonCount ? Math.round((course.lessonsDone / course.lessonCount) * 100) : 0;
  // The chapter that holds the next lesson stays open; the others fold.
  const currentChapterId = course.chapters.find((c) => !c.complete)?.id ?? null;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <nav aria-label={t("nav.breadcrumb")} className="flex gap-2 text-[13px] text-ink-subtle">
        <Link href="/courses" className="font-medium text-brand-ink hover:underline">
          {t("nav.myCourses")}
        </Link>
        <span aria-hidden>›</span>
        <span className="truncate">{course.title}</span>
      </nav>

      <section className={`overflow-hidden rounded-[28px] ${tone.soft}`}>
        {bannerSrc && (
          // Signed URL behind a redirect — not something next/image can optimise.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bannerSrc} alt="" className="h-36 w-full object-cover sm:h-52" />
        )}
        <div className="flex flex-wrap items-center gap-6 p-6 sm:p-8">
        {iconSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={iconSrc}
            alt=""
            className={`h-[72px] w-[72px] shrink-0 rounded-[22px] object-cover ${bannerSrc ? "-mt-16 ring-4 ring-white sm:-mt-20 sm:h-[88px] sm:w-[88px]" : ""}`}
          />
        ) : (
          <span className={`flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[22px] ${tone.solid}`} aria-hidden>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 5h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z" />
              <path d="M22 5h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z" />
            </svg>
          </span>
        )}
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
          <div className="space-y-1">
            {course.maintenance && <MaintenanceChip label={t("course.maintenance")} className="mb-1" />}
            <h1 className="font-display text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[32px]">{course.title}</h1>
            <p className="text-[15px] text-ink-soft">
              {t("course.facts", { chapters: course.chapters.length, lessons: course.lessonCount })}
              {course.description ? ` · ${course.description}` : ""}
            </p>
            {course.maintenance && <p className="max-w-xl text-[13px] text-warning-ink">{t("course.maintenanceNotice")}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="flex max-w-sm flex-[1_1_240px] items-center gap-2.5">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface">
                <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-[13px] font-semibold tabular-nums text-ink-soft">
                {t("dash.lessonsOf", { n: course.lessonsDone, total: course.lessonCount })}
              </span>
            </div>
            {course.average !== null && (
              <span className="text-[13px] text-ink-soft">
                {t("course.avgScore")} <strong className="text-ink">{course.average}</strong>
              </span>
            )}
          </div>
        </div>
        {resume && (
          <Link
            href={`/courses/${course.id}/lessons/${resume.id}`}
            className="inline-flex h-12 max-w-full items-center gap-2.5 rounded-full bg-brand px-6 text-[15px] font-semibold text-white hover:bg-brand-hover"
          >
            <span className="truncate">
              {t(resume.viewed || course.lessonsDone > 0 ? "course.continueAt" : "course.startAt", { title: resume.title })}
            </span>
            <ArrowRightIcon className="h-[18px] w-[18px] shrink-0" />
          </Link>
        )}
        </div>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-labelledby="contents-title" className="min-w-0 space-y-3">
          <h2 id="contents-title" className="font-display text-lg font-bold text-ink">
            {t("course.contents")}
          </h2>
          {course.chapters.length === 0 && <p className="text-sm text-ink-subtle">{t("studentCourse.noPublishedLessons")}</p>}
          {course.chapters.map((chapter, i) => (
            <ChapterCard
              key={chapter.id}
              courseId={course.id}
              chapter={chapter}
              number={i + 1}
              open={chapter.id === currentChapterId}
              nextLessonId={resume?.id ?? null}
            />
          ))}
        </section>

        <div className="space-y-5">
          <section aria-labelledby="arena-title" className="space-y-3 rounded-[24px] border border-[#f7dcaa] bg-[#fff4e3] p-5">
            <h2 id="arena-title" className="font-display text-[17px] font-bold text-ink">
              {t("playground.arena")}
            </h2>
            <p className="text-sm text-[#5c4320]">{t("course.arenaBlurb")}</p>
            <Link href="/playground/daily" className="flex h-11 items-center justify-center rounded-control bg-ink font-semibold text-white hover:bg-ink-soft">
              {t("dash.dailyQuizLink")}
            </Link>
            <Link href="/playground/arena" className="block text-center text-[13px] font-semibold text-[#8f4206] hover:underline">
              {t("course.openArena")} →
            </Link>
          </section>

          <section aria-labelledby="scores-title" className="space-y-3 rounded-[24px] border border-line bg-surface p-5">
            <h2 id="scores-title" className="font-display text-[17px] font-bold text-ink">
              {t("course.scoresHere")}
            </h2>
            {course.scored.length === 0 ? (
              <p className="text-sm text-ink-subtle">{t("course.noScoresYet")}</p>
            ) : (
              <ul className="space-y-2.5">
                {course.scored.slice(-5).reverse().map((q) => (
                  <li key={q.id}>
                    <Link href={`/quizzes/${q.id}`} className="flex items-baseline gap-3 hover:underline">
                      <span className="min-w-0 flex-1 truncate text-ink">{q.title}</span>
                      <strong className="tabular-nums text-ink">{q.scorePct}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {nextSession && (
            <section className="flex items-center gap-3.5 rounded-[24px] border border-line bg-surface p-5">
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-ink">{t("course.nextSession")}</h2>
                <p className="text-[13px] text-ink-muted">
                  {formatSessionTime(nextSession.startTime, language)} · {nextSession.tutor.name}
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

async function ChapterCard({
  courseId,
  chapter,
  number,
  open,
  nextLessonId,
}: {
  courseId: string;
  chapter: OutlineChapter;
  number: number;
  open: boolean;
  nextLessonId: string | null;
}) {
  const t = await getT();
  const done = chapter.lessons.filter((l) => l.complete).length;
  const testScore = chapter.tests.find((q) => q.scorePct !== null)?.scorePct ?? null;
  return (
    <details open={open} className={`group overflow-hidden rounded-[20px] bg-surface ${open ? "border-2 border-brand-line" : "border border-line"}`}>
      <summary className={`flex cursor-pointer list-none items-center gap-3.5 px-5 py-4 [&::-webkit-details-marker]:hidden ${open ? "bg-[#f5f8ff]" : "hover:bg-surface-muted"}`}>
        {chapter.complete ? (
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#1f9d55] text-white" aria-label={t("outline.complete")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 12 5 5 9-10" />
            </svg>
          </span>
        ) : (
          <span className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-[3px] text-xs font-bold ${chapter.started ? "border-brand text-brand-ink" : "border-line-strong text-ink-muted"}`}>
            {number}
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-semibold text-ink">{chapter.title}</span>
          <span className="text-[13px] text-ink-subtle">
            {chapter.complete
              ? t("course.chapterDone", { n: chapter.lessons.length })
              : chapter.started
                ? t("course.chapterProgress", { done, total: chapter.lessons.length })
                : t("course.chapterNotStarted", { n: chapter.lessons.length })}
          </span>
        </span>
        {chapter.complete && testScore !== null ? (
          <span className="text-[13px] text-ink-muted">
            {t("course.chapterTest")} <strong className="text-[15px] text-ink">{testScore}</strong>
          </span>
        ) : (
          open && !chapter.complete && (
            <span className="hidden h-[26px] items-center rounded-full bg-brand-soft px-2.5 text-xs font-semibold text-brand-ink sm:inline-flex">
              {t("course.studying")}
            </span>
          )
        )}
      </summary>
      <ol>
        {chapter.lessons.map((lesson) => {
          const isNext = lesson.id === nextLessonId;
          return (
            <li key={lesson.id} className={`flex flex-col gap-2 border-t border-line-soft py-3.5 pl-5 pr-5 sm:pl-[68px] ${isNext ? "bg-[#fbfcff]" : ""}`}>
              <div className="flex flex-wrap items-center gap-2.5">
                {lesson.complete ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f9d55" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={t("lesson.completed")} className="shrink-0">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                ) : (
                  <span className={`h-[18px] w-[18px] shrink-0 rounded-full border-2 ${isNext ? "border-brand" : "border-line-strong"}`} aria-hidden />
                )}
                <Link href={`/courses/${courseId}/lessons/${lesson.id}`} className={`min-w-0 flex-[1_1_200px] hover:underline ${lesson.complete || isNext ? "font-semibold text-ink" : "text-ink-soft"}`}>
                  {lesson.title}
                </Link>
                {isNext && (
                  <Link href={`/courses/${courseId}/lessons/${lesson.id}`} className="inline-flex h-10 items-center rounded-control bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover">
                    {lesson.viewed ? t("dash.continue") : t("dash.start")}
                  </Link>
                )}
              </div>
              {lesson.quizzes.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pl-7">
                  {lesson.quizzes.map((q) => (
                    <QuizChip key={q.id} quiz={q} />
                  ))}
                </div>
              )}
            </li>
          );
        })}
        {chapter.tests.map((q) => (
          <li key={q.id} className="flex flex-wrap items-center gap-2.5 border-t border-line-soft py-3.5 pl-5 pr-5 sm:pl-[68px]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a24a07" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d="M12 8v4l2.5 2.5" />
              <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
            <Link href={`/quizzes/${q.id}`} className="min-w-0 flex-1 font-semibold text-ink hover:underline">
              {q.title}
            </Link>
            <QuizChip quiz={q} />
          </li>
        ))}
      </ol>
    </details>
  );
}

/**
 * A course a student isn't in yet but can see on Explore: its cover, what's
 * in it (chapter and lesson titles only), and how to get in.
 */
async function CoursePreview({ courseId, studentId, syllabusId }: { courseId: string; studentId: string; syllabusId: string }) {
  const t = await getT();
  const language = await getLanguage();
  const [course, syllabus, request] = await Promise.all([
    db.course.findUniqueOrThrow({
      where: { id: courseId },
      select: {
        id: true,
        title: true,
        description: true,
        coverImagePath: true,
        iconImagePath: true,
        chapters: {
          where: { lessons: { some: { status: "PUBLISHED" } } },
          orderBy: { order: "asc" },
          select: { id: true, title: true, lessons: { where: { status: "PUBLISHED" }, orderBy: { order: "asc" }, select: { id: true, title: true } } },
        },
      },
    }),
    db.syllabus.findUniqueOrThrow({ where: { id: syllabusId }, select: { id: true, access: true, price: true } }),
    db.syllabusRequest.findFirst({
      where: { studentId, syllabusId, status: { in: ["PENDING", "AWAITING_PAYMENT", "DECLINED"] } },
      select: { id: true, status: true, reply: true, invoiceId: true },
    }),
  ]);
  const cover = courseCoverSrc(course);
  const icon = courseIconSrc(course);
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      {cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} alt="" className="h-40 w-full rounded-[24px] object-cover sm:h-52" />
      )}
      <header className="flex items-start gap-4">
        {icon && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" className="size-16 shrink-0 rounded-2xl" />
        )}
        <div className="min-w-0 space-y-1.5">
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink">{course.title}</h1>
          {course.description && <p className="text-[15px] text-ink-muted">{course.description}</p>}
        </div>
      </header>
      <section className="space-y-3 rounded-[20px] border border-line bg-surface p-5">
        <p className="text-sm text-ink-muted">{syllabus.access === "REQUEST" ? t("syllabus.previewRequest") : t("syllabus.previewJoin")}</p>
        <SyllabusAccess
          syllabus={syllabus}
          request={(request ?? undefined) as OpenRequest | undefined}
          price={syllabus.price > 0 ? formatIDR(syllabus.price, language) : null}
        />
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-extrabold text-ink">{t("syllabus.previewTitle")}</h2>
        <ol className="space-y-2">
          {course.chapters.map((c) => (
            <li key={c.id} className="rounded-2xl border border-line bg-surface px-4 py-3">
              <span className="block font-semibold text-ink">{c.title}</span>
              <span className="mt-0.5 block text-xs text-ink-faint">{c.lessons.map((l) => l.title).join(" · ")}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
