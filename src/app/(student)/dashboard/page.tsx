import Link from "next/link";
import { GRADED_STYLES, quizStyleKey } from "@/lib/quiz/styles";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { StudentSessionRow } from "@/components/sessions/StudentSessionRow";
import { summarizeCourseProgress } from "@/lib/progress";
import { appClock, nowMs } from "@/lib/sessions/format";
import { getLanguage, getT } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import { courseTone } from "@/lib/ui/courseTone";
import { studyDaysThisWeek } from "@/lib/student/activity";
import { WeekRing } from "@/components/student/WeekRing";
import { ArrowRightIcon, RatioArt } from "@/components/student/art";
import { MaintenanceChip } from "@/components/student/MaintenanceChip";
import { courseCoverSrc, courseIconSrc } from "@/lib/courseImageRoute";

const GREETINGS: [number, MessageKey][] = [
  [11, "dash.greeting.morning"],
  [15, "dash.greeting.midday"],
  [19, "dash.greeting.afternoon"],
  [24, "dash.greeting.evening"],
];

const BOARD_OPENS_BEFORE_MS = 30 * 60_000;
const QUIZZES_SHOWN = 3;
const SCORES_SHOWN = 3;
const WEEK_GOAL = 5;

/**
 * The student's home: what to pick up next (one big Continue card), the next
 * session, what's waiting, and how the week and recent scores look. Bills live
 * on the profile, not here (Targhib, Dec 2026).
 */
export default async function StudentDashboardPage() {
  const student = await requireStudent();
  const t = await getT();
  const language = await getLanguage();
  const now = nowMs();
  const clock = appClock(new Date(now), language);

  const [enrollments, submissions, sessions, chapterTests, week] = await Promise.all([
    db.enrollment.findMany({
      where: { studentId: student.id, course: { status: "PUBLISHED" } },
      orderBy: { createdAt: "asc" },
      select: {
        course: {
          select: {
            id: true,
            title: true,
            coverImagePath: true,
            iconImagePath: true,
            maintenance: true,
            chapters: {
              orderBy: { order: "asc" },
              select: {
                title: true,
                lessons: {
                  where: { status: "PUBLISHED" },
                  orderBy: { order: "asc" },
                  select: {
                    id: true,
                    title: true,
                    quizzes: {
                      where: { status: "PUBLISHED", style: { in: GRADED_STYLES } },
                      select: { id: true, title: true, style: true },
                    },
                    progress: { where: { studentId: student.id }, select: { completedAt: true, lastViewedAt: true } },
                  },
                },
              },
            },
          },
        },
      },
    }),
    db.submission.findMany({
      where: { studentId: student.id },
      orderBy: { updatedAt: "desc" },
      select: {
        quizId: true,
        autoScore: true,
        manualScore: true,
        status: true,
        updatedAt: true,
        quiz: {
          select: {
            title: true,
            style: true,
            questions: { select: { points: true } },
            chapter: { select: { course: { select: { title: true } } } },
          },
        },
      },
    }),
    db.session.findMany({
      where: {
        studentId: student.id,
        OR: [
          { startTime: { gte: new Date(now - BOARD_OPENS_BEFORE_MS) }, status: { in: ["CONFIRMED", "PROPOSED"] } },
          { status: { in: ["RESCHEDULE_REQUESTED_BY_TUTOR", "AWAITING_RESCHEDULE"] } },
        ],
      },
      include: { tutor: { select: { name: true } } },
      orderBy: { startTime: "asc" },
      take: 1,
    }),
    db.quiz.findMany({
      where: {
        lessonId: null,
        status: "PUBLISHED",
        style: { in: GRADED_STYLES },
        chapter: { course: { status: "PUBLISHED", enrollments: { some: { studentId: student.id } } } },
      },
      select: { id: true, title: true, style: true, chapter: { select: { title: true, course: { select: { title: true } } } } },
    }),
    studyDaysThisWeek(student.id, now),
  ]);

  const submittedQuizIds = new Set(submissions.map((s) => s.quizId));

  const courses = enrollments.map(({ course }) => {
    const lessons = course.chapters.flatMap((c) => c.lessons.map((l) => ({ ...l, chapterTitle: c.title })));
    const summary = summarizeCourseProgress(lessons);
    const resume = summary.resumeLessonId ? lessons.find((l) => l.id === summary.resumeLessonId) : undefined;
    const lastViewed = Math.max(0, ...lessons.flatMap((l) => l.progress.map((p) => p.lastViewedAt.getTime())));
    return {
      id: course.id,
      title: course.title,
      coverSrc: courseCoverSrc(course),
      iconSrc: courseIconSrc(course),
      maintenance: course.maintenance,
      pct: summary.pct,
      done: summary.completed,
      total: summary.total,
      resume,
      lastViewed,
    };
  });
  // The big card is whatever the student touched last that still has a next lesson.
  const hero = [...courses].filter((c) => c.resume).sort((a, b) => b.lastViewed - a.lastViewed)[0];
  const others = courses.filter((c) => c !== hero);

  const due = [
    ...enrollments.flatMap(({ course }) =>
      course.chapters.flatMap((c) =>
        c.lessons.flatMap((l) =>
          l.quizzes
            .filter((q) => !submittedQuizIds.has(q.id))
            .map((q) => ({ id: q.id, title: q.title, style: q.style, course: course.title, context: l.title }))
        )
      )
    ),
    ...chapterTests
      .filter((q) => !submittedQuizIds.has(q.id))
      .map((q) => ({ id: q.id, title: q.title, style: q.style, course: q.chapter.course.title, context: q.chapter.title })),
  ];

  const scores = submissions.slice(0, SCORES_SHOWN).map((s) => {
    const total = s.quiz.questions.reduce((n, q) => n + q.points, 0);
    const earned = (s.autoScore ?? 0) + (s.status === "REVIEWED" ? (s.manualScore ?? 0) : 0);
    return {
      quizId: s.quizId,
      title: s.quiz.title,
      style: s.quiz.style,
      course: s.quiz.chapter.course.title,
      pct: total > 0 ? Math.round((earned / total) * 100) : 0,
      pending: s.status === "PENDING_REVIEW",
    };
  });
  const average = scores.length ? Math.round(scores.reduce((n, s) => n + s.pct, 0) / scores.length) : null;

  const waitingOnMe = sessions.filter((s) => s.status === "RESCHEDULE_REQUESTED_BY_TUTOR" || s.status === "AWAITING_RESCHEDULE");
  const greeting = t(GREETINGS.find(([until]) => clock.hour < until)?.[1] ?? "dash.greeting.evening");
  const summary = [
    waitingOnMe.length > 0 ? t("dash.summary.reply", { n: waitingOnMe.length }) : null,
    due.length > 0 ? t("dash.summary.quizzes", { n: due.length }) : null,
  ].filter(Boolean);
  const weekday = new Intl.DateTimeFormat(language === "EN" ? "en-GB" : "id-ID", { weekday: "short", timeZone: "UTC" });

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <header className="space-y-1">
        <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-3xl">
          {greeting}, {student.name.split(" ")[0]}
        </h1>
        <p className="text-[15px] text-ink-muted">{summary.length > 0 ? summary.join(" · ") : t("dash.summary.clear")}</p>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-7">
          {/* Continue: the one big thing to do next. */}
          {hero?.resume ? (
            <section aria-labelledby="hero-title" className="flex flex-wrap items-center gap-6 rounded-[28px] bg-brand-soft p-6 sm:p-8">
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
                <span className={`inline-flex h-8 items-center gap-2 self-start rounded-full bg-surface px-3 text-xs font-semibold ${courseTone(hero.title).ink}`}>
                  <span className={`h-2 w-2 rounded-full ${courseTone(hero.title).bar}`} />
                  <span className="line-clamp-1">{hero.title}</span>
                </span>
                {hero.maintenance && <MaintenanceChip label={t("course.maintenance")} />}
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-ink">{hero.done > 0 ? t("dash.pickUp") : t("dash.upNextFor")}</p>
                  <h2 id="hero-title" className="font-display text-2xl font-extrabold leading-tight tracking-tight text-ink [text-wrap:balance] sm:text-[32px]">
                    {hero.resume.title}
                  </h2>
                  <p className="text-[15px] text-ink-soft">{hero.resume.chapterTitle}</p>
                </div>
                <div className="flex max-w-md items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface" role="progressbar" aria-valuenow={hero.pct} aria-valuemin={0} aria-valuemax={100} aria-label={t("dash.courseProgress")}>
                    <div className="h-full rounded-full bg-brand" style={{ width: `${hero.pct}%` }} />
                  </div>
                  <span className="text-[13px] font-semibold tabular-nums text-ink-soft">
                    {t("dash.lessonsOf", { n: hero.done, total: hero.total })}
                  </span>
                </div>
                <Link
                  href={`/courses/${hero.id}/lessons/${hero.resume.id}`}
                  className="inline-flex h-12 items-center gap-2.5 self-start rounded-full bg-brand px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(42,92,240,0.6)] hover:bg-brand-hover"
                >
                  {hero.done > 0 ? t("dash.continueLearning") : t("dash.startLearning")}
                  <ArrowRightIcon className="h-[18px] w-[18px]" />
                </Link>
              </div>
              <div className="hidden flex-[0_0_260px] justify-center sm:flex">
                {hero.coverSrc ? (
                  // Signed URL behind a redirect — not something next/image can optimise.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={hero.coverSrc} alt="" className="aspect-[16/9] w-[260px] rounded-[20px] object-cover shadow-sm" />
                ) : (
                  <RatioArt />
                )}
              </div>
            </section>
          ) : (
            courses.length === 0 && (
              <section className="rounded-[28px] bg-brand-soft p-8">
                <p className="font-display text-xl font-extrabold text-ink">{t("dash.noCourses")}</p>
                <Link href="/explore" className="mt-3 inline-block font-semibold text-brand-ink hover:underline">
                  {t("dash.exploreCourses")} →
                </Link>
              </section>
            )
          )}

          {others.length > 0 && (
            <section aria-labelledby="courses-title" className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="courses-title" className="font-display text-lg font-bold text-ink">
                  {hero ? t("dash.otherCourses") : t("dash.study")}
                </h2>
                <Link href="/courses" className="text-sm font-semibold text-brand-ink hover:underline">
                  {t("dash.allCourses")} →
                </Link>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {others.map((c) => {
                  const tone = courseTone(c.title);
                  return (
                    <article key={c.id} className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-[18px]">
                      <div className="flex items-start justify-between gap-2">
                        {c.iconSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={c.iconSrc} alt="" loading="lazy" className="h-11 w-11 rounded-[14px] object-cover" />
                        ) : (
                          <span className={`h-11 w-11 rounded-[14px] ${tone.soft}`} aria-hidden />
                        )}
                        {c.maintenance && <MaintenanceChip label={t("course.maintenance")} />}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h3 className="line-clamp-2 text-[15px] font-semibold text-ink">{c.title}</h3>
                        <p className="truncate text-[13px] text-ink-subtle">
                          {c.resume ? t("dash.upNext", { title: c.resume.title }) : c.total > 0 ? t("dash.courseDone") : "—"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-sunken">
                          <div className={`h-full ${tone.bar}`} style={{ width: `${c.pct}%` }} />
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-ink-muted">{c.pct}%</span>
                      </div>
                      <Link
                        href={c.resume ? `/courses/${c.id}/lessons/${c.resume.id}` : `/courses/${c.id}`}
                        className={`mt-auto inline-flex h-11 items-center justify-center rounded-control font-semibold ${tone.soft} ${tone.ink}`}
                      >
                        {c.resume ? (c.done > 0 ? t("dash.continue") : t("dash.start")) : t("dash.openCourse")}
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {due.length > 0 && (
            <section aria-labelledby="quizzes-heading" className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="quizzes-heading" className="font-display text-lg font-bold text-ink">
                  {t("dash.quizzesWaiting", { n: due.length })}
                </h2>
                {due.length > QUIZZES_SHOWN && (
                  <Link href="/quizzes" className="text-sm font-semibold text-brand-ink hover:underline">
                    {t("dash.moreQuizzes", { n: due.length - QUIZZES_SHOWN })}
                  </Link>
                )}
              </div>
              <ul className="divide-y divide-line-soft overflow-hidden rounded-[20px] border border-line bg-surface">
                {due.slice(0, QUIZZES_SHOWN).map((q) => {
                  const tone = courseTone(q.course);
                  return (
                    <li key={q.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
                      <span className={`inline-flex h-[26px] items-center rounded-full px-2.5 text-xs font-semibold ${tone.soft} ${tone.ink}`}>
                        {t(quizStyleKey(q.style))}
                      </span>
                      <span className="flex min-w-0 flex-[1_1_200px] flex-col">
                        <span className="truncate font-semibold text-ink">{q.title}</span>
                        <span className="truncate text-[13px] text-ink-subtle">
                          {q.course} · {q.context}
                        </span>
                      </span>
                      <Link href={`/quizzes/${q.id}`} className="inline-flex h-11 items-center rounded-control bg-ink px-5 font-semibold text-white hover:bg-ink-soft">
                        {t("dash.doQuiz")}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <div className="space-y-5">
          <section aria-labelledby="next-heading" className="space-y-4 rounded-[24px] border border-line bg-surface p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="next-heading" className="font-display text-[17px] font-bold text-ink">
                {t("profile.nextSession")}
              </h2>
              <Link href="/profile?tab=sessions" className="text-[13px] font-semibold text-brand-ink hover:underline">
                {t("dash.allSessions")} →
              </Link>
            </div>
            {sessions.length === 0 ? (
              <p className="text-sm text-ink-subtle">
                {t("dash.noSessionsScheduled")}{" "}
                <Link href="/profile?tab=sessions" className="font-semibold text-brand-ink hover:underline">
                  {t("sessions.book")}
                </Link>
              </p>
            ) : (
              sessions.map((s) => (
                <StudentSessionRow
                  key={s.id}
                  isPast={false}
                  session={{
                    id: s.id,
                    tutorId: s.tutorId,
                    tutorName: s.tutor.name,
                    startTime: s.startTime.toISOString(),
                    durationMinutes: s.durationMinutes,
                    status: s.status,
                    notes: s.notes,
                    statusReason: s.statusReason,
                    proposedAltTime: s.proposedAltTime?.toISOString() ?? null,
                    boardOpen: s.startTime.getTime() - BOARD_OPENS_BEFORE_MS <= now,
                  }}
                />
              ))
            )}
          </section>

          <section aria-labelledby="week-title" className="space-y-4 rounded-[24px] border border-line bg-surface p-5">
            <h2 id="week-title" className="font-display text-[17px] font-bold text-ink">
              {t("dash.thisWeek")}
            </h2>
            <div className="flex items-center gap-4">
              <WeekRing done={week.active.length} goal={WEEK_GOAL} label={t("dash.studyDays")} />
              <div className="min-w-0 space-y-1">
                <p className="text-[15px] font-semibold text-ink">
                  {week.active.length >= WEEK_GOAL
                    ? t("dash.weekGoalMet")
                    : t("dash.weekDaysLeft", { n: WEEK_GOAL - week.active.length })}
                </p>
                <Link href="/playground/daily" className="text-[13px] font-semibold text-brand-ink hover:underline">
                  {t("dash.dailyQuizLink")} →
                </Link>
              </div>
            </div>
            <ol aria-label={t("dash.thisWeek")} className="grid grid-cols-7 gap-1 text-center">
              {week.days.map((day) => {
                const on = week.active.includes(day);
                const isToday = day === week.today;
                const [y, m, d] = day.split("-").map(Number);
                return (
                  <li key={day} className="flex flex-col items-center gap-1.5">
                    <span
                      aria-label={on ? t("dash.dayStudied") : isToday ? t("dash.today") : undefined}
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        on ? "bg-brand text-white" : isToday ? "border-2 border-brand bg-surface" : "bg-surface-sunken"
                      }`}
                    >
                      {on && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m5 12 5 5 9-10" />
                        </svg>
                      )}
                    </span>
                    <span className={`text-[11px] ${isToday ? "font-bold text-brand-ink" : "text-ink-muted"}`}>
                      {weekday.format(new Date(Date.UTC(y, m - 1, d, 12)))}
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>

          {scores.length > 0 && (
            <section aria-labelledby="scores-title" className="space-y-3.5 rounded-[24px] border border-line bg-surface p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="scores-title" className="font-display text-[17px] font-bold text-ink">
                  {t("dash.recentScores")}
                </h2>
                {average !== null && (
                  <span className="text-[13px] text-ink-muted">
                    {t("dash.average")} <strong className="tabular-nums text-ink">{average}</strong>
                  </span>
                )}
              </div>
              <ul className="space-y-3">
                {scores.map((s) => {
                  const tone = courseTone(s.course);
                  return (
                    <li key={s.quizId}>
                      <Link href={`/quizzes/${s.quizId}`} className="block space-y-1.5 rounded-control hover:bg-surface-muted">
                        <span className="flex items-baseline gap-2">
                          <span className="min-w-0 flex-1 truncate font-semibold text-ink">{s.title}</span>
                          <span className="font-display text-base font-extrabold tabular-nums text-ink">
                            {s.pending ? "…" : s.pct}
                          </span>
                        </span>
                        <span className="flex items-center gap-2">
                          <span className={`max-w-[45%] truncate text-xs font-semibold ${tone.ink}`}>{s.course}</span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-sunken">
                            <span className={`block h-full ${tone.bar}`} style={{ width: `${s.pct}%` }} />
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href="/profile?tab=progress" className="text-[13px] font-semibold text-brand-ink hover:underline">
                {t("dash.allScores")} →
              </Link>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
