import Link from "next/link";
import { GRADED_STYLES } from "@/lib/quiz/styles";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { ScheduleSessionForm } from "@/components/sessions/ScheduleSessionForm";
import { formatSessionShort, nowMs } from "@/lib/sessions/format";
import { summarizeCourseProgress } from "@/lib/progress";
import { failedChecksOf } from "@/lib/projects/progress";
import { formatSlotTime, toLocalParts } from "@/lib/scheduling";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { btnPrimary, btnSecondary, cardCls } from "@/components/ui/styles";
import { PillTabs } from "@/components/ui/PillTabs";
import { courseTone } from "@/lib/ui/courseTone";
import { localeFor } from "@/lib/i18n/messages";
import { jakartaDay } from "@/lib/student/activity";
import { loadCourseOutline } from "@/lib/student/courseOutline";
import { isLate } from "@/lib/billing/invoice";
import { monthLabel } from "@/lib/billing/period";
import { studentOptions } from "@/lib/students/options";
import { courseOptions } from "@/lib/courses/options";
import { getLanguage, getT } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import { ResetPasswordPanel } from "./ResetPasswordPanel";
import { NewInviteLinkPanel, ResetLinkPanel } from "@/components/students/InviteLink";
import { isPlaceholderEmail } from "@/lib/students/placeholder";
import {
  AssignCourseForm,
  DeleteStudentButton,
  StudentCoursesTable,
  StudentQuizTable,
  StudentSessionHistoryTable,
  type StudentCourseRow,
  type StudentQuizResultRow,
  type StudentSessionHistoryRow,
} from "./StudentDetailTables";
import { requireUuids } from "@/lib/params";
import { BillingOverview, loadBilling } from "@/components/profile/BillingOverview";
import { BillingPlanForm, NewInvoiceForm } from "../../billing/billing-ui";
import { currentMonth, dateInputValue, todayDate } from "@/lib/billing/period";

const GROUP_LABEL_KEYS = {
  JUNIOR_HIGH: "group.JUNIOR_HIGH",
  UNDERGRAD: "group.UNDERGRAD",
  GRAD: "group.GRAD",
} as const satisfies Record<string, MessageKey>;
const TABS = ["overview", "sessions", "billing", "progress", "account"] as const;
type TabKey = (typeof TABS)[number];
// Older links (and bookmarks) still point at the tabs Progress replaced.
const LEGACY_TABS: Record<string, TabKey> = { courses: "progress", quizzes: "progress" };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" });

function localDate(instant: Date) {
  const p = toLocalParts(instant);
  return `${p.year}-${String(p.month + 1).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
}

export default async function StudentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ studentId: string }>;
  searchParams: Promise<{ tab?: string; course?: string }>;
}) {
  const tutor = await requireTutor();
  const t = await getT();
  const language = await getLanguage();
  const { studentId } = await params;
  requireUuids(studentId);
  const { tab: requestedTab, course: requestedCourse } = await searchParams;
  const tab: TabKey = (TABS as readonly string[]).includes(requestedTab ?? "")
    ? (requestedTab as TabKey)
    : (LEGACY_TABS[requestedTab ?? ""] ?? "overview");

  const student = await db.user.findFirst({
    where: { id: studentId, role: "STUDENT" },
    select: {
      id: true,
      name: true,
      email: true,
      studentGroup: true,
      language: true,
      emailVerifiedAt: true,
      createdAt: true,
      invite: { select: { expiresAt: true } },
    },
  });
  if (!student) notFound();
  const invitePending = isPlaceholderEmail(student.email);

  const [enrollments, submissions, sessions, students, courses, billing] = await Promise.all([
    db.enrollment.findMany({
      where: { studentId },
      orderBy: { createdAt: "asc" },
      select: {
        createdAt: true,
        course: {
          select: {
            id: true,
            title: true,
            chapters: {
              orderBy: { order: "asc" },
              select: {
                lessons: {
                  where: { status: "PUBLISHED" },
                  orderBy: { order: "asc" },
                  select: { id: true, progress: { where: { studentId }, select: { completedAt: true, lastViewedAt: true } } },
                },
              },
            },
          },
        },
      },
    }),
    db.submission.findMany({
      // Graded styles only: results left on a quiz since switched to practice don't count.
      where: { studentId, quiz: { style: { in: GRADED_STYLES } } },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        status: true,
        autoScore: true,
        manualScore: true,
        updatedAt: true,
        quiz: {
          select: {
            id: true,
            title: true,
            questions: { select: { points: true } },
            lesson: { select: { title: true } },
            chapter: { select: { title: true, course: { select: { id: true, title: true } } } },
          },
        },
      },
    }),
    db.session.findMany({
      where: { studentId, tutorId: tutor.id },
      orderBy: { startTime: "desc" },
      select: {
        id: true,
        startTime: true,
        durationMinutes: true,
        status: true,
        attendance: true,
        notes: true,
        statusReason: true,
        courseId: true,
        course: { select: { title: true } },
      },
    }),
    studentOptions(),
    courseOptions(),
    loadBilling(studentId, "tutor"),
  ]);
  // Sessions reference the student with no cascade, so the database refuses to
  // delete a student who has any. Checked here so the button never offers it.
  const [sessionCount, warmupsNotDone] = await Promise.all([
    db.session.count({ where: { studentId } }),
    // Lessons they've opened whose Pemanasan they haven't finished.
    db.quiz.findMany({
      where: {
        style: "WARMUP",
        status: "PUBLISHED",
        lesson: { progress: { some: { studentId } } },
        practiceProgress: { none: { studentId, completedAt: { not: null } } },
      },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { id: true, lesson: { select: { title: true } } },
    }),
  ]);

  // Guided projects the student has started but not finished. A finished one
  // is a submission, listed with the quiz results; until then this is the only
  // place on the student's page that shows it.
  const openProjects = (
    await db.projectProgress.findMany({
      where: { studentId, completedAt: null, quiz: { status: "PUBLISHED" } },
      orderBy: { updatedAt: "desc" },
      select: {
        passedIds: true,
        failedChecks: true,
        updatedAt: true,
        quiz: {
          select: {
            id: true,
            title: true,
            chapter: { select: { title: true, course: { select: { title: true } } } },
            _count: { select: { questions: { where: { type: "PROJECT_STEP" } } } },
          },
        },
      },
    })
  ).map((p) => ({
    quizId: p.quiz.id,
    title: p.quiz.title,
    where: [p.quiz.chapter?.course.title, p.quiz.chapter?.title].filter(Boolean).join(" › "),
    passed: Math.min(Array.isArray(p.passedIds) ? p.passedIds.length : 0, p.quiz._count.questions),
    total: p.quiz._count.questions,
    failed: Object.values(failedChecksOf(p.failedChecks)).reduce((n, f) => n + f, 0),
    updatedLabel: dateFmt.format(p.updatedAt),
  }));

  const now = nowMs();

  const courseRows: StudentCourseRow[] = enrollments.map((e) => {
    const progress = summarizeCourseProgress(e.course.chapters.flatMap((c) => c.lessons));
    return {
      id: e.course.id,
      title: e.course.title,
      completed: progress.completed,
      total: progress.total,
      pct: progress.pct,
      enrolledLabel: dateFmt.format(e.createdAt),
    };
  });
  const lastViewed = new Map(
    enrollments.map((e) => {
      const times = e.course.chapters.flatMap((c) => c.lessons.flatMap((l) => l.progress.map((p) => p.lastViewedAt.getTime())));
      return [e.course.id, times.length ? Math.max(...times) : null] as const;
    })
  );

  const quizRows: StudentQuizResultRow[] = submissions.map((s) => {
    const total = s.quiz.questions.reduce((n, q) => n + q.points, 0);
    const score = s.status === "REVIEWED" ? (s.autoScore ?? 0) + (s.manualScore ?? 0) : s.autoScore ?? 0;
    const where = [s.quiz.chapter?.course.title, s.quiz.chapter?.title, s.quiz.lesson?.title].filter(Boolean).join(" › ");
    return {
      id: s.id,
      quizId: s.quiz.id,
      title: s.quiz.title,
      where,
      status: s.status,
      pct: s.status === "PENDING_REVIEW" || total === 0 ? null : Math.round((score / total) * 100),
      scoreLabel: s.status === "PENDING_REVIEW" ? t("studentPage.awaitingReview") : `${score}/${total}`,
      submittedLabel: dateFmt.format(s.updatedAt),
      submittedAt: s.updatedAt.toISOString(),
    };
  });

  const sessionRows: StudentSessionHistoryRow[] = sessions.map((s) => ({
    id: s.id,
    startTime: s.startTime.toISOString(),
    whenLabel: formatSessionShort(s.startTime, language),
    durationMinutes: s.durationMinutes,
    status: s.status,
    attendance: s.attendance,
    notes: s.status === "CANCELLED" || s.status === "AWAITING_RESCHEDULE" ? (s.statusReason ?? "") : s.notes,
  }));

  const graded = quizRows.filter((q) => q.pct !== null);
  const avgScore = graded.length ? Math.round(graded.reduce((n, q) => n + (q.pct ?? 0), 0) / graded.length) : null;
  // Still running counts as next: it's the one the board button is for.
  const nextSession = [...sessions]
    .reverse()
    .find((s) => s.startTime.getTime() + s.durationMinutes * 60_000 >= now && (s.status === "CONFIRMED" || s.status === "PROPOSED"));
  const pendingReview = quizRows.filter((q) => q.status === "PENDING_REVIEW").length;

  const base = `/tutor/students/${student.id}`;
  const projectsCard = openProjects.length > 0 && (
    <section className={cardCls}>
                <SectionHead title={t("studentPage.openProjects")} />
                <ul className="divide-y divide-line-soft">
                  {openProjects.map((p) => (
                    <li key={p.quizId}>
                      <Link href={`/tutor/quizzes/${p.quizId}`} className="block px-5 py-3 hover:bg-surface-muted">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="truncate text-sm font-medium text-ink">{p.title}</span>
                          <span className="shrink-0 text-xs tabular-nums text-ink-subtle">
                            {t("projectProgress.steps", { n: p.passed, total: p.total })}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-ink-subtle">
                          {p.where || "—"} · {t("projectProgress.failed", { n: p.failed })} · {t("studentPage.lastActive", { date: p.updatedLabel })}
                        </p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
                          <div className="h-full rounded-full bg-brand" style={{ width: `${p.total ? (p.passed / p.total) * 100 : 0}%` }} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
  );
  const enrolledIds = new Set(courseRows.map((c) => c.id));
  const progressCourse = tab === "progress" ? (courseRows.find((c) => c.id === requestedCourse) ?? courseRows[0]) : undefined;
  const outline = progressCourse ? ((await loadCourseOutline(progressCourse.id, student.id))?.chapters ?? null) : null;

  // Per-course average over marked results, for the course table.
  const courseAvg = new Map<string, number>();
  for (const c of courseRows) {
    const pcts = submissions.flatMap((sub) => {
      const row = quizRows.find((q) => q.id === sub.id);
      return sub.quiz.chapter?.course.id === c.id && row?.pct != null ? [row.pct] : [];
    });
    if (pcts.length) courseAvg.set(c.id, Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length));
  }
  const locale = localeFor(language);
  const relDays = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const lastLabel = (ms: number | null) => {
    if (ms === null) return t("studentPage.never");
    const days = Math.round((new Date(jakartaDay(ms)).getTime() - new Date(jakartaDay(now)).getTime()) / 86_400_000);
    return relDays.format(days, "day");
  };

  // What the tutor should look at next for this student.
  type Attention = { key: string; text: string; href?: string; action?: string; tone?: "warning" };
  const attention: Attention[] = [];
  for (const q of quizRows.filter((q) => q.status === "PENDING_REVIEW").slice(0, 3)) {
    attention.push({ key: `grade-${q.id}`, text: t("studentPage.toGrade", { quiz: q.title }), href: `/tutor/quizzes/${q.quizId}/submissions/${q.id}`, action: t("studentPage.gradeIt") });
  }
  const latest = quizRows.find((q) => q.pct !== null);
  if (latest && avgScore !== null && graded.length >= 3 && (latest.pct ?? 0) <= avgScore - 10) {
    attention.push({
      key: "drop",
      text: t("studentPage.scoreDrop", { quiz: latest.title, score: latest.pct ?? 0, avg: avgScore }),
      href: `/tutor/quizzes/${latest.quizId}/submissions/${latest.id}`,
      action: t("studentPage.see"),
      tone: "warning",
    });
  }
  for (const inv of billing.invoices.filter((i) => isLate(i.status, i.dueOn, billing.today))) {
    attention.push({ key: `late-${inv.id}`, text: t("studentPage.lateInvoice", { month: monthLabel(inv.periodStart, language) }), href: `/tutor/billing/${inv.id}`, action: t("studentPage.see"), tone: "warning" });
  }
  const unclosed = sessions.filter((x) => x.status === "CONFIRMED" && x.startTime.getTime() + x.durationMinutes * 60_000 < now).length;
  if (unclosed > 0) attention.push({ key: "unclosed", text: t("billing.unmarked", { n: unclosed }), href: `${base}?tab=sessions`, action: t("studentPage.see"), tone: "warning" });
  for (const w of warmupsNotDone) {
    if (w.lesson) attention.push({ key: `warm-${w.id}`, text: t("studentPage.warmupNotDone", { lesson: w.lesson.title }) });
  }
  if (courseRows.length === 0) attention.push({ key: "unenrolled", text: t("students.notEnrolled"), tone: "warning" });

  const allowance = nextSession
    ? billing.plans.find((p) => p.kind === "MONTHLY" && p.includedSessions && (p.courseId === nextSession.courseId || p.courseId === null))
    : undefined;
  const part = (opts: Intl.DateTimeFormatOptions, at: Date) => new Intl.DateTimeFormat(locale, { ...opts, timeZone: "Asia/Jakarta" }).format(at);
  const nextIsToday = nextSession && jakartaDay(nextSession.startTime) === jakartaDay(now);
  const boardOpen = nextSession && nextSession.status === "CONFIRMED" && nextSession.startTime.getTime() - 30 * 60_000 <= now;
  const card = "flex flex-col gap-3.5 rounded-[24px] border border-line bg-surface p-5 sm:p-6";
  const cardTitle = "font-display text-[17px] font-bold text-ink";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <nav aria-label={t("nav.breadcrumb")} className="flex gap-2 text-[13px] text-ink-subtle">
        <Link href="/tutor/students" className="font-medium text-brand-ink hover:underline">
          {t("nav.students")}
        </Link>
        <span aria-hidden>›</span>
        <span className="truncate">{student.name}</span>
      </nav>
      <section className="flex flex-wrap items-center gap-5 rounded-[24px] bg-brand-soft p-5 sm:p-6">
        <span className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border-4 border-surface font-display text-[22px] font-extrabold ${badgeColorForKey(student.name)}`}>
          {initialsFor(student.name)}
        </span>
        <div className="min-w-0 flex-[1_1_260px] space-y-1.5">
          <h1 className="truncate font-display text-[26px] font-extrabold tracking-tight text-ink">{student.name}</h1>
          <p className="text-ink-soft">
            {[
              student.studentGroup && t(GROUP_LABEL_KEYS[student.studentGroup]),
              invitePending ? null : student.email,
              t("studentPage.memberSince", { month: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(student.createdAt) }),
            ]
              .filter(Boolean)
              .join(" · ")}
            {invitePending && <span className="font-semibold text-warning-ink"> · {t("students.invitePending")}</span>}
          </p>
          {courseRows.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {courseRows.map((c) => (
                <span key={c.id} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${courseTone(c.title).soft} ${courseTone(c.title).ink}`}>
                  {c.title}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlideOverButton
            label={t("studentPage.scheduleSession")}
            title={t("studentPage.scheduleSessionTitle", { name: student.name })}
            description={t("studentPage.wibNote")}
          >
            <ScheduleSessionForm students={students} courses={courses} today={localDate(new Date(now))} defaultStudentId={student.id} />
          </SlideOverButton>
          <SlideOverButton
            label={t("studentDetail.assignCourse")}
            title={t("studentPage.assignCourseTitle", { name: student.name })}
            variant="secondary"
            icon="none"
          >
            <AssignCourseForm studentId={student.id} courses={courses.filter((c) => !enrolledIds.has(c.value))} />
          </SlideOverButton>
          <SlideOverButton label={t("billing.newInvoice")} title={t("billing.newInvoiceFor", { name: student.name })} variant="secondary" icon="none">
            <NewInvoiceForm studentId={student.id} defaultMonth={currentMonth()} />
          </SlideOverButton>
        </div>
      </section>

      <PillTabs
        label={t("profile.title")}
        active={tab}
        tabs={[
          { key: "overview", label: t("profile.tab.overview"), href: base },
          { key: "sessions", label: t("profile.tab.sessions"), href: `${base}?tab=sessions`, count: sessionRows.length },
          { key: "billing", label: t("profile.tab.billing"), href: `${base}?tab=billing` },
          { key: "progress", label: t("profile.tab.progress"), href: `${base}?tab=progress`, count: pendingReview || undefined },
          { key: "account", label: t("profile.tab.account"), href: `${base}?tab=account` },
        ]}
      />

      {tab === "overview" && (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-2">
          <section className={card}>
            <h2 className={cardTitle}>{t("profile.nextSession")}</h2>
            {nextSession ? (
              <>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-[66px] w-[72px] shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-soft">
                    <span className="text-[11px] font-bold uppercase text-brand-ink">
                      {nextIsToday ? t("studentPage.todayShort") : `${part({ weekday: "short" }, nextSession.startTime)} ${part({ day: "numeric" }, nextSession.startTime)}`}
                    </span>
                    <span className="font-display text-xl font-extrabold leading-tight text-ink">{formatSlotTime(nextSession.startTime)}</span>
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate font-semibold text-ink">
                      {[nextSession.course?.title, t("count.minutes", { n: nextSession.durationMinutes })].filter(Boolean).join(" · ")}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {t(`session.status.${nextSession.status}` as MessageKey)}
                      {allowance?.includedSessions
                        ? ` · ${t("studentPage.allowanceNote", { used: allowance.usedThisMonth, of: allowance.includedSessions })}`
                        : ""}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {boardOpen && (
                    <Link href={`/board/${nextSession.id}`} className={btnPrimary}>
                      {t("profile.openBoard")}
                    </Link>
                  )}
                  <Link href={`${base}?tab=sessions`} className={btnSecondary}>
                    {t("studentPage.seeSessions")}
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-ink-muted">{t("studentPage.nothingBooked")}</p>
            )}
          </section>

          <section className={card}>
            <h2 className={cardTitle}>{t("studentPage.attention")}</h2>
            {attention.length === 0 ? (
              <p className="text-ink-muted">{t("studentPage.allGood")}</p>
            ) : (
              <ul className="-mx-2 flex flex-col">
                {attention.map((a) => {
                  const inner = (
                    <>
                      <span className={`min-w-0 flex-1 ${a.tone === "warning" ? "text-warning-ink" : "text-ink"}`}>{a.text}</span>
                      {a.action && <span className="shrink-0 font-semibold text-brand-ink">{a.action}</span>}
                    </>
                  );
                  return (
                    <li key={a.key}>
                      {a.href ? (
                        <Link href={a.href} className="flex items-center gap-3 rounded-control px-2 py-2.5 text-sm hover:bg-surface-muted">
                          {inner}
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 px-2 py-2.5 text-sm">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {invitePending && (
            <section className="flex flex-col gap-2 rounded-[24px] border border-warning-line bg-warning-wash p-5 sm:p-6 lg:col-span-2">
              <h2 className="font-semibold text-warning-ink">{t("students.invitePending")}</h2>
              <p className="text-sm text-warning-ink/80">{t("profile.inviteHint", { name: student.name })}</p>
              <div>
                <SlideOverButton label={t("invite.newLink")} title={t("invite.newLinkTitle", { name: student.name })} variant="secondary" icon="none">
                  <NewInviteLinkPanel studentId={student.id} name={student.name} />
                </SlideOverButton>
              </div>
            </section>
          )}

          <section className={`${card} lg:col-span-2`}>
            <h2 className={cardTitle}>{t("nav.courses")}</h2>
            {courseRows.length === 0 ? (
              <p className="text-sm text-ink-subtle">{t("studentPage.noCourses")}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-sm tabular-nums">
                  <thead>
                    <tr className="text-left text-xs text-ink-muted">
                      <th className="py-2 pr-4 font-semibold">{t("studentPage.col.course")}</th>
                      <th className="py-2 pr-4 font-semibold">{t("studentPage.col.progress")}</th>
                      <th className="py-2 pr-4 text-right font-semibold">{t("studentPage.col.avg")}</th>
                      <th className="py-2 text-right font-semibold">{t("studentPage.col.last")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseRows.map((c) => (
                      <tr key={c.id} className="border-t border-line-soft">
                        <td className="py-3 pr-4 font-semibold">
                          <Link href={`${base}?tab=progress&course=${c.id}`} className="text-ink hover:text-brand-ink">
                            {c.title}
                          </Link>
                        </td>
                        <td className="w-[38%] py-3 pr-4">
                          <span className="flex items-center gap-2.5">
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-sunken">
                              <span className={`block h-full rounded-full ${courseTone(c.title).bar}`} style={{ width: `${c.pct}%` }} />
                            </span>
                            <span className="w-14 shrink-0 text-xs text-ink-muted">
                              {c.completed}/{c.total}
                            </span>
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-right font-bold text-ink">{courseAvg.get(c.id) ?? "—"}</td>
                        <td className="whitespace-nowrap py-3 text-right text-ink-muted">{lastLabel(lastViewed.get(c.id) ?? null)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {projectsCard && <div className="lg:col-span-2">{projectsCard}</div>}
        </div>
      )}

      {tab === "sessions" && <StudentSessionHistoryTable sessions={sessionRows} />}

      {tab === "billing" && (
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap justify-end gap-2">
            <SlideOverButton label={t("billing.plan.set")} title={t("billing.plan.set")} variant="secondary" icon="none">
              <BillingPlanForm studentId={student.id} courses={courses} defaultDate={dateInputValue(todayDate())} />
            </SlideOverButton>
            <SlideOverButton label={t("billing.newInvoice")} title={t("billing.newInvoice")}>
              <NewInvoiceForm studentId={student.id} defaultMonth={currentMonth()} />
            </SlideOverButton>
          </div>
          <BillingOverview studentId={student.id} viewer="tutor" />
        </div>
      )}

      {tab === "progress" && (
        <div className="space-y-6">
          {outline && progressCourse && (
            <section className={card}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={cardTitle}>{t("studentPage.perLesson", { course: progressCourse.title })}</h2>
                {courseRows.length > 1 && (
                  <div className="flex flex-wrap gap-1.5" aria-label={t("studentPage.pickCourse")}>
                    {courseRows.map((c) => (
                      <Link
                        key={c.id}
                        href={`${base}?tab=progress&course=${c.id}`}
                        scroll={false}
                        aria-current={c.id === progressCourse.id ? "page" : undefined}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${c.id === progressCourse.id ? "bg-ink text-white" : "border border-line bg-surface text-ink-soft hover:bg-surface-muted"}`}
                      >
                        {c.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm">
                  <thead>
                    <tr className="text-left text-xs text-ink-muted">
                      <th className="py-2 pr-4 font-semibold">{t("studentPage.col.lesson")}</th>
                      <th className="py-2 pr-4 font-semibold">{t("studentPage.col.material")}</th>
                      <th className="py-2 pr-4 font-semibold">{t("studentPage.col.warmup")}</th>
                      <th className="py-2 text-right font-semibold">{t("studentPage.col.check")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {outline.flatMap((ch) =>
                      ch.lessons.map((l) => {
                        const warm = l.quizzes.find((q) => q.style === "WARMUP");
                        const check = l.quizzes.find((q) => q.style === "CHECK");
                        return (
                          <tr key={l.id} className="border-t border-line-soft">
                            <td className="py-3 pr-4">
                              <span className="block font-semibold text-ink">{l.title}</span>
                              <span className="block text-xs text-ink-subtle">{ch.title}</span>
                            </td>
                            <td className={`py-3 pr-4 ${l.complete ? "text-success-ink" : l.viewed ? "text-ink-soft" : "text-ink-faint"}`}>
                              {l.complete ? t("studentPage.cell.done") : l.viewed ? t("studentPage.cell.opened") : t("studentPage.cell.notYet")}
                            </td>
                            <td className={`py-3 pr-4 ${warm?.done ? "text-success-ink" : "text-ink-faint"}`}>
                              {!warm ? t("studentPage.cell.none") : warm.done ? t("studentPage.cell.done") : t("studentPage.cell.notYet")}
                            </td>
                            <td className="py-3 text-right tabular-nums">
                              {!check ? (
                                <span className="text-ink-faint">{t("studentPage.cell.none")}</span>
                              ) : check.pending ? (
                                <span className="text-xs font-semibold text-warning-ink">{t("studentPage.cell.toGrade")}</span>
                              ) : check.scorePct !== null ? (
                                <span className="font-bold text-ink">{check.scorePct}</span>
                              ) : (
                                <span className="text-ink-faint">{t("studentPage.cell.notYet")}</span>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {projectsCard}
          <section className="space-y-2">
            <h2 className={cardTitle}>{t("studentPage.tabQuizResults")}</h2>
            <StudentQuizTable results={quizRows} />
          </section>
          <section className="space-y-2">
            <h2 className={cardTitle}>{t("nav.courses")}</h2>
            <StudentCoursesTable studentId={student.id} courses={courseRows} />
          </section>
        </div>
      )}

      {tab === "account" && (
        <div className="grid max-w-4xl grid-cols-[minmax(0,1fr)] items-start gap-6 md:grid-cols-2">
          <section className={`${cardCls} p-5`}>
            <h2 className="text-sm font-semibold text-ink">{t("profile.accountDetails")}</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-subtle">{t("createStudent.email")}</dt>
                <dd className="min-w-0 truncate text-right text-ink">
                  {invitePending ? <span className="text-warning-ink">{t("students.notJoinedYet")}</span> : student.email}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-subtle">{t("students.header.email")}</dt>
                <dd className="text-right text-ink">
                  {invitePending ? "—" : student.emailVerifiedAt ? t("students.verified") : t("students.pending")}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-subtle">{t("createStudent.group")}</dt>
                <dd className="text-right text-ink">{student.studentGroup ? t(GROUP_LABEL_KEYS[student.studentGroup]) : "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-subtle">{t("profile.language")}</dt>
                <dd className="text-right text-ink">{student.language === "EN" ? "English" : "Bahasa Indonesia"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-subtle">{t("profile.added")}</dt>
                <dd className="text-right text-ink">{dateFmt.format(student.createdAt)}</dd>
              </div>
            </dl>
          </section>

          <div className="space-y-6">
            <section className={`${cardCls} p-5`}>
              <h2 className="text-sm font-semibold text-ink">{t("profile.signIn")}</h2>
              <p className="mt-1 text-sm text-ink-subtle">
                {invitePending
                  ? student.invite && student.invite.expiresAt > new Date(now)
                    ? t("profile.inviteActive", { date: dateFmt.format(student.invite.expiresAt) })
                    : t("profile.inviteExpired")
                  : t("profile.resetHint")}
              </p>
              <div className="mt-3">
                {invitePending ? (
                  <SlideOverButton label={t("invite.newLink")} title={t("invite.newLinkTitle", { name: student.name })} variant="secondary" icon="none">
                    <NewInviteLinkPanel studentId={student.id} name={student.name} />
                  </SlideOverButton>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <SlideOverButton
                      label={t("resetLink.create")}
                      title={t("resetLink.title", { name: student.name })}
                      variant="secondary"
                      icon="none"
                    >
                      <ResetLinkPanel studentId={student.id} name={student.name} />
                    </SlideOverButton>
                    {/* The old way, for when a link can't reach them in time (say, mid-session). */}
                    <SlideOverButton
                      label={t("resetLink.tempInstead")}
                      title={t("studentPage.resetPasswordTitle", { name: student.name })}
                      variant="small"
                      icon="none"
                    >
                      <ResetPasswordPanel studentId={student.id} name={student.name} />
                    </SlideOverButton>
                  </div>
                )}
              </div>
            </section>

            <section className={`${cardCls} p-5`}>
              <h2 className="text-sm font-semibold text-ink">{t("profile.deleteTitle")}</h2>
              <p className="mt-1 text-sm text-ink-subtle">
                {sessionCount > 0
                  ? t(sessionCount === 1 ? "studentPage.deleteBlocked" : "studentPage.deleteBlockedPlural", { n: sessionCount })
                  : t("studentPage.deleteHint")}
              </p>
              <div className="mt-3">
                <DeleteStudentButton studentId={student.id} name={student.name} disabled={sessionCount > 0} />
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

async function SectionHead({ title, href }: { title: string; href?: string }) {
  const t = await getT();
  return (
    <div className="flex items-center justify-between px-5 pb-2 pt-4">
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      {href && (
        <Link href={href} className="text-xs font-medium text-brand-ink hover:underline">
          {t("studentPage.viewAll")}
        </Link>
      )}
    </div>
  );
}
