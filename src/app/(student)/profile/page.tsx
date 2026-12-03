import Link from "next/link";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { getLanguage, getT } from "@/lib/i18n/server";
import { localeFor } from "@/lib/i18n/messages";
import { ProfileForms } from "@/components/ui/ProfileForms";
import { EmailVerificationCard } from "@/components/student/EmailVerificationCard";
import { BillingOverview, loadBilling } from "@/components/profile/BillingOverview";
import { StudentSessions } from "@/components/profile/StudentSessions";
import { isEmailConfigured } from "@/lib/email";
import { GRADED_STYLES } from "@/lib/quiz/styles";
import { summarizeCourseProgress } from "@/lib/progress";
import { formatIDR } from "@/lib/billing/money";
import { dateLabel, monthLabel } from "@/lib/billing/period";
import { nowMs } from "@/lib/sessions/format";
import { formatSlotTime } from "@/lib/scheduling";
import { dailyStreak, jakartaDay, studyDaysThisMonth } from "@/lib/student/activity";
import { courseTone } from "@/lib/ui/courseTone";
import { initialsFor } from "@/lib/ui/palette";
import { btnPrimary, btnSecondary } from "@/components/ui/styles";

const TABS = ["overview", "sessions", "billing", "progress", "account"] as const;
type TabKey = (typeof TABS)[number];

const BOARD_OPENS_BEFORE_MS = 30 * 60_000;

/**
 * The student's one page about themselves: next lesson, what they owe, how
 * they're doing, and their account — the same tabs the tutor sees for them.
 * /sessions and /billing redirect to the Sessions and Billing tabs.
 */
export default async function StudentProfilePage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const student = await requireStudent();
  const t = await getT();
  const { tab: requested } = await searchParams;
  const tab: TabKey = (TABS as readonly string[]).includes(requested ?? "") ? (requested as TabKey) : "overview";

  const language = await getLanguage();
  const [header, scores, streak] = await Promise.all([loadHeader(student.id), loadScores(student.id), dailyStreak(student.id, nowMs())]);
  const meta = [
    t("profile.memberSince", { month: new Intl.DateTimeFormat(localeFor(language), { month: "long", year: "numeric" }).format(student.createdAt) }),
    t("profile.courseCount", { n: header.courses }),
    header.tutorName && t("profile.tutorIs", { name: header.tutorName }),
  ].filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <section className="flex flex-wrap items-center gap-5 rounded-[28px] bg-brand-soft p-6 sm:px-8 sm:py-7">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-surface bg-[#ffe2cc] font-display text-[28px] font-extrabold text-[#8a3a06]">
          {initialsFor(student.name)}
        </span>
        <div className="min-w-0 flex-[1_1_240px] space-y-1">
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-[30px]">{student.name}</h1>
          <p className="text-ink-soft">{meta.join(" · ")}</p>
        </div>
        <div className="flex gap-2.5">
          <HeaderStat value={scores.average ?? "—"} label={t("profile.statAverage")} />
          <HeaderStat value={streak.streak} label={t("profile.statStreak")} />
        </div>
      </section>
      <nav aria-label={t("profile.title")} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:self-start sm:px-0">
        <div className="flex gap-1.5 rounded-2xl border border-line bg-surface p-1.5">
          {TABS.map((key) => (
            <Link
              key={key}
              href={key === "overview" ? "/profile" : `/profile?tab=${key}`}
              aria-current={tab === key ? "page" : undefined}
              className={`inline-flex h-10 shrink-0 items-center rounded-[11px] px-4 font-semibold ${tab === key ? "bg-ink text-white" : "text-ink-soft hover:bg-surface-muted"}`}
            >
              {t(`profile.tab.${key}`)}
            </Link>
          ))}
        </div>
      </nav>

      {tab === "overview" && <Overview studentId={student.id} />}
      {tab === "sessions" && <StudentSessions studentId={student.id}/>}
      {tab === "billing" && (
        <div className="max-w-3xl">
          <BillingOverview studentId={student.id} viewer="student" />
        </div>
      )}
      {tab === "progress" && <Progress studentId={student.id} />}
      {tab === "account" && (
        <div className="space-y-8">
          <ProfileForms name={student.name} email={student.email} />
          {/* With no mailer there is nothing to confirm and nothing to resend, so
              the card would only describe a link that was never sent. */}
          {(isEmailConfigured() || student.emailVerifiedAt) && (
            <EmailVerificationCard email={student.email} verified={student.emailVerifiedAt !== null} />
          )}
        </div>
      )}
    </div>
  );
}

function HeaderStat({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex min-w-[84px] flex-col items-center rounded-2xl bg-surface px-4 py-2.5">
      <span className="font-display text-[22px] font-extrabold tabular-nums text-ink">{value}</span>
      <span className="text-xs text-ink-muted">{label}</span>
    </div>
  );
}

async function loadHeader(studentId: string) {
  const [courses, lastSession, anyTutor] = await Promise.all([
    db.enrollment.count({ where: { studentId, course: { status: "PUBLISHED" } } }),
    db.session.findFirst({ where: { studentId }, orderBy: { startTime: "desc" }, select: { tutor: { select: { name: true } } } }),
    db.user.findFirst({ where: { role: "TUTOR" }, orderBy: { createdAt: "asc" }, select: { name: true } }),
  ]);
  return { courses, tutorName: lastSession?.tutor.name ?? anyTutor?.name ?? null };
}

/** Graded results, newest first, each as a percentage once it has one. */
async function loadScores(studentId: string) {
  const submissions = await db.submission.findMany({
    // Practice never reaches a score, so only graded styles count here.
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
          style: true,
          questions: { select: { points: true } },
          chapter: { select: { course: { select: { title: true } } } },
        },
      },
    },
  });
  const results = submissions.map((s) => {
    const total = s.quiz.questions.reduce((n, q) => n + q.points, 0);
    const score = s.status === "REVIEWED" ? (s.autoScore ?? 0) + (s.manualScore ?? 0) : (s.autoScore ?? 0);
    return {
      id: s.id,
      quizId: s.quiz.id,
      title: s.quiz.title,
      style: s.quiz.style,
      course: s.quiz.chapter?.course.title ?? null,
      at: s.updatedAt,
      pct: s.status === "PENDING_REVIEW" || total === 0 ? null : Math.round((score / total) * 100),
    };
  });
  const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
  const scored = results.filter((r) => r.pct !== null) as ((typeof results)[number] & { pct: number })[];
  const thisMonth = jakartaDay(nowMs()).slice(0, 7);
  const prev = new Date(`${thisMonth}-01T12:00:00Z`);
  prev.setUTCMonth(prev.getUTCMonth() - 1);
  const lastMonth = prev.toISOString().slice(0, 7);
  const inMonth = (m: string) => scored.filter((r) => jakartaDay(r.at).startsWith(m)).map((r) => r.pct);
  const now = avg(inMonth(thisMonth));
  const before = avg(inMonth(lastMonth));
  return {
    results,
    average: avg(scored.map((r) => r.pct)),
    graded: scored.length,
    change: now !== null && before !== null ? now - before : null,
  };
}

async function loadCourses(studentId: string) {
  const enrollments = await db.enrollment.findMany({
    where: { studentId, course: { status: "PUBLISHED" } },
    orderBy: { createdAt: "asc" },
    select: {
      course: {
        select: {
          id: true,
          title: true,
          chapters: {
            select: {
              lessons: {
                where: { status: "PUBLISHED" },
                select: { id: true, progress: { where: { studentId }, select: { completedAt: true, lastViewedAt: true } } },
              },
            },
          },
        },
      },
    },
  });
  return enrollments.map(({ course }) => ({
    id: course.id,
    title: course.title,
    ...summarizeCourseProgress(course.chapters.flatMap((c) => c.lessons)),
  }));
}

const card = "flex flex-col gap-3.5 rounded-[24px] border border-line bg-surface p-5 sm:p-6";
const cardTitle = "font-display text-[17px] font-bold text-ink";

async function Overview({ studentId }: { studentId: string }) {
  const t = await getT();
  const language = await getLanguage();
  const locale = localeFor(language);
  const now = nowMs();
  const [next, billing, courses] = await Promise.all([
    db.session.findFirst({
      // Anything waiting on the student comes first, whatever its date; then the next one booked.
      where: { studentId, status: { in: ["RESCHEDULE_REQUESTED_BY_TUTOR", "AWAITING_RESCHEDULE"] } },
      orderBy: { startTime: "asc" },
      include: { course: { select: { title: true } }, tutor: { select: { name: true } } },
    }).then(
      (waiting) =>
        waiting ??
        db.session.findFirst({
          where: { studentId, startTime: { gte: new Date(now - BOARD_OPENS_BEFORE_MS) }, status: { in: ["CONFIRMED", "PROPOSED"] } },
          orderBy: { startTime: "asc" },
          include: { course: { select: { title: true } }, tutor: { select: { name: true } } },
        })
    ),
    loadBilling(studentId, "student"),
    loadCourses(studentId),
  ]);
  const part = (opts: Intl.DateTimeFormatOptions, at: Date) => new Intl.DateTimeFormat(locale, { ...opts, timeZone: "Asia/Jakarta" }).format(at);
  const oldestOpen = [...billing.open].sort((a, b) => a.periodStart.getTime() - b.periodStart.getTime())[0];
  const needsYou = next && (next.status === "RESCHEDULE_REQUESTED_BY_TUTOR" || next.status === "AWAITING_RESCHEDULE");
  const boardOpen = next && !needsYou && next.status === "CONFIRMED" && next.startTime.getTime() - BOARD_OPENS_BEFORE_MS <= now;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-2">
      <section aria-labelledby="po-next" className={card}>
        <h2 id="po-next" className={cardTitle}>
          {t("profile.nextSession")}
        </h2>
        {next ? (
          <>
            <div className="flex items-center gap-3.5">
              <div className="flex h-[66px] w-[60px] shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-soft">
                <span className="text-[11px] font-bold uppercase text-brand-ink">{part({ weekday: "short" }, next.startTime)}</span>
                <span className="font-display text-[22px] font-extrabold leading-none text-ink">{part({ day: "numeric" }, next.startTime)}</span>
                <span className="text-[11px] text-ink-muted">{part({ month: "short" }, next.startTime)}</span>
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="truncate font-semibold text-ink">{next.course?.title ?? next.tutor.name}</p>
                <p className="text-ink-muted">
                  {formatSlotTime(next.startTime)} – {formatSlotTime(new Date(next.startTime.getTime() + next.durationMinutes * 60_000))} WIB
                </p>
                {needsYou && (
                  <span className="inline-flex h-6 items-center rounded-full bg-warning-soft px-2.5 text-xs font-semibold text-warning-ink">
                    {t("profile.needsYou")}
                  </span>
                )}
              </div>
            </div>
            {boardOpen ? (
              <Link href={`/board/${next.id}`} className={`${btnPrimary} h-11`}>
                {t("profile.openBoard")}
              </Link>
            ) : (
              <Link href="/profile?tab=sessions" className={`${btnSecondary} h-11`}>
                {t("profile.manageSession")}
              </Link>
            )}
          </>
        ) : (
          <>
            <p className="text-ink-muted">{t("studentPage.nothingBooked")}</p>
            <Link href="/profile?tab=sessions" className={`${btnPrimary} h-11 self-start`}>
              {t("sessions.book")}
            </Link>
          </>
        )}
      </section>

      <section
        aria-labelledby="po-owed"
        className={`flex flex-col gap-2 rounded-[24px] border p-5 sm:p-6 ${billing.owed > 0 ? "border-warning-line bg-warning-wash" : "border-line bg-surface"}`}
      >
        <h2 id="po-owed" className={`text-xs font-bold uppercase tracking-[0.08em] ${billing.owed > 0 ? "text-warning-ink" : "text-ink-muted"}`}>
          {t("studentBilling.owed")}
        </h2>
        <p className="font-display text-[28px] font-extrabold tabular-nums text-ink">{formatIDR(billing.owed, language)}</p>
        <p className={billing.owed > 0 ? "text-warning-ink" : "text-ink-muted"}>
          {oldestOpen
            ? oldestOpen.dueOn
              ? t("profile.owedFor", { month: monthLabel(oldestOpen.periodStart, language), date: dateLabel(oldestOpen.dueOn, language) })
              : t("profile.owedForNoDue", { month: monthLabel(oldestOpen.periodStart, language) })
            : t("profile.allPaid")}
        </p>
        <Link
          href="/profile?tab=billing"
          className={`mt-1 inline-flex h-10 items-center self-start rounded-[10px] px-3.5 font-semibold ${
            billing.owed > 0 ? "bg-surface text-warning-ink hover:bg-surface-muted" : "border border-line-strong text-ink hover:bg-surface-muted"
          }`}
        >
          {t("profile.seeBilling")}
        </Link>
      </section>

      <section aria-labelledby="po-courses" className={`${card} lg:col-span-2`}>
        <h2 id="po-courses" className={cardTitle}>
          {t("profile.coursesTaken")}
        </h2>
        {courses.length === 0 ? (
          <p className="text-sm text-ink-subtle">{t("profile.noCourses")}</p>
        ) : (
          <ul className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 tabular-nums sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)_auto]">
            {courses.map((c) => (
              <li key={c.id} className="contents">
                <Link href={`/courses/${c.id}`} className="truncate font-semibold text-ink hover:text-brand-ink">
                  {c.title}
                </Link>
                <span className="order-last col-span-2 h-2 overflow-hidden rounded-full bg-surface-sunken sm:order-none sm:col-span-1">
                  <span className={`block h-full rounded-full ${courseTone(c.title).bar}`} style={{ width: `${c.pct}%` }} />
                </span>
                <span className="text-sm text-ink-soft">{c.pct}%</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

async function Progress({ studentId }: { studentId: string }) {
  const t = await getT();
  const language = await getLanguage();
  const now = nowMs();
  const [scores, days, opened] = await Promise.all([
    loadScores(studentId),
    studyDaysThisMonth(studentId, now),
    db.lessonProgress.count({ where: { studentId, lesson: { status: "PUBLISHED" } } }),
  ]);
  const checks = new Set(scores.results.filter((r) => r.style === "CHECK").map((r) => r.quizId)).size;
  const dateFmt = new Intl.DateTimeFormat(localeFor(language), { day: "numeric", month: "short", timeZone: "Asia/Jakarta" });
  const stat = "flex flex-col gap-1 rounded-[20px] border border-line bg-surface px-5 py-4";
  const statValue = "font-display text-[28px] font-extrabold tabular-nums text-ink";

  return (
    <div className="space-y-5">
      <div className="grid gap-3.5 md:grid-cols-3">
        <div className={stat}>
          <span className="text-ink-muted">{t("profile.statAvgScore")}</span>
          <span className={statValue}>{scores.average ?? "—"}</span>
          <span
            className={`text-[13px] ${scores.change !== null && scores.change > 0 ? "text-success-ink" : scores.change !== null && scores.change < 0 ? "text-warning-ink" : "text-ink-muted"}`}
          >
            {scores.change === null
              ? t("profile.statGraded", { n: scores.graded })
              : scores.change > 0
                ? t("profile.statUp", { n: scores.change })
                : scores.change < 0
                  ? t("profile.statDown", { n: -scores.change })
                  : t("profile.statSame")}
          </span>
        </div>
        <div className={stat}>
          <span className="text-ink-muted">{t("profile.statChecks")}</span>
          <span className={statValue}>{checks}</span>
          <span className="text-[13px] text-ink-muted">{t("profile.statChecksOf", { n: opened })}</span>
        </div>
        <div className={stat}>
          <span className="text-ink-muted">{t("profile.statDays")}</span>
          <span className={statValue}>{days}</span>
          <span className="text-[13px] text-ink-muted">{t("profile.statDaysHint")}</span>
        </div>
      </div>

      <section aria-labelledby="pp-scores" className={card}>
        <h2 id="pp-scores" className={cardTitle}>
          {t("profile.recentScores")}
        </h2>
        {scores.results.length === 0 ? (
          <p className="text-sm text-ink-subtle">{t("studentPage.noQuizzes")}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm tabular-nums">
              <thead>
                <tr className="text-left text-xs text-ink-muted">
                  <th className="px-2.5 py-2 font-semibold">{t("profile.col.quiz")}</th>
                  <th className="hidden px-2.5 py-2 font-semibold sm:table-cell">{t("profile.col.course")}</th>
                  <th className="px-2.5 py-2 font-semibold">{t("profile.col.date")}</th>
                  <th className="px-2.5 py-2 text-right font-semibold">{t("profile.col.score")}</th>
                </tr>
              </thead>
              <tbody>
                {scores.results.slice(0, 10).map((r) => (
                  <tr key={r.id} className="border-t border-line-soft">
                    <td className="px-2.5 py-3 font-semibold">
                      <Link href={`/quizzes/${r.quizId}`} className="text-ink hover:text-brand-ink">
                        {r.title}
                      </Link>
                    </td>
                    <td className={`hidden px-2.5 py-3 sm:table-cell ${r.course ? courseTone(r.course).ink : "text-ink-subtle"}`}>{r.course ?? "—"}</td>
                    <td className="whitespace-nowrap px-2.5 py-3 text-ink-muted">{dateFmt.format(r.at)}</td>
                    <td className="whitespace-nowrap px-2.5 py-3 text-right font-bold text-ink">
                      {r.pct === null ? <span className="text-xs font-semibold text-warning-ink">{t("profile.awaitingGrade")}</span> : r.pct}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
