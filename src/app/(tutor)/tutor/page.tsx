import Link from "next/link";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { appClock, nowMs, formatSessionTime } from "@/lib/sessions/format";
import { formatSlotTime } from "@/lib/scheduling";
import { StatusBadge } from "@/components/sessions/StatusBadge";
import { Badge, type Tone } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { GRADED_STYLES } from "@/lib/quiz/styles";
import { outstanding } from "@/lib/billing/invoice";
import { formatIDR } from "@/lib/billing/money";
import { dateLabel, todayDate } from "@/lib/billing/period";
import { PLACEHOLDER_EMAIL_DOMAIN, isPlaceholderEmail } from "@/lib/students/placeholder";
import { getLanguage, getT } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import { HomeRowAction, type RowAction } from "@/components/tutor/HomeRowAction";
import { jakartaDay, weekDays } from "@/lib/student/activity";

function greetingKey(hour: number): MessageKey {
  if (hour < 12) return "tutor.greeting.morning";
  if (hour < 18) return "tutor.greeting.afternoon";
  return "tutor.greeting.evening";
}

/** Each to-do shows its first few items by name; the rest are behind "view all". */
const SHOWN_PER_TODO = 3;

type TodoItem = { key: string; href: string; title: string; detail: string; action: RowAction };
type Todo = { key: string; title: string; tone: Tone; items: TodoItem[]; allHref: string };

/**
 * The tutor's home: what needs doing, then today's lessons. Every to-do is
 * something only the tutor can move forward, listed by name so it can be
 * acted on from here; a group with nothing in it doesn't show at all.
 */
export default async function TutorDashboardPage() {
  const tutor = await requireTutor();
  const now = new Date(nowMs());
  const t = await getT();
  const language = await getLanguage();
  const clock = appClock(now, language);
  const today = todayDate();

  const week = weekDays(now.getTime());
  const weekStart = new Date(`${week[0]}T00:00:00+07:00`);
  const weekEndDate = new Date(`${week[6]}T23:59:59+07:00`);
  const [sessions, toReview, overdue, requests, pendingStudents, weekSessions, activeStudents, unpaidInvoices] = await Promise.all([
    db.session.findMany({
      // Upcoming, plus anything still open in the past (waiting on an outcome or a reply).
      where: {
        tutorId: tutor.id,
        OR: [
          { startTime: { gte: new Date(clock.dayStart(0)) }, status: { notIn: ["CANCELLED", "AWAITING_RESCHEDULE"] } },
          { status: { in: ["CONFIRMED", "RESCHEDULE_REQUESTED_BY_STUDENT"] } },
        ],
      },
      include: { student: { select: { name: true } } },
      orderBy: { startTime: "asc" },
    }),
    db.submission.findMany({
      where: { status: "PENDING_REVIEW", quiz: { style: { in: GRADED_STYLES } } },
      orderBy: { updatedAt: "asc" },
      select: { id: true, quizId: true, updatedAt: true, student: { select: { name: true } }, quiz: { select: { title: true } } },
    }),
    db.invoice.findMany({
      where: { status: "SENT", dueOn: { lt: today } },
      orderBy: { dueOn: "asc" },
      select: {
        id: true,
        number: true,
        dueOn: true,
        student: { select: { name: true } },
        items: { select: { quantity: true, unitAmount: true } },
        payments: { select: { amount: true } },
      },
    }),
    db.syllabusRequest.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "asc" },
      select: { id: true, syllabusId: true, createdAt: true, student: { select: { name: true } }, syllabus: { select: { title: true } } },
    }),
    db.user.findMany({
      where: { role: "STUDENT", email: { endsWith: `@${PLACEHOLDER_EMAIL_DOMAIN}` } },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, email: true, invite: { select: { kind: true, expiresAt: true } } },
    }),
    db.session.findMany({
      where: { tutorId: tutor.id, startTime: { gte: weekStart, lte: weekEndDate }, status: { not: "CANCELLED" } },
      select: { startTime: true, status: true },
    }),
    db.user.count({ where: { role: "STUDENT", enrollments: { some: {} } } }),
    db.invoice.findMany({
      where: { status: "SENT" },
      select: { items: { select: { quantity: true, unitAmount: true } }, payments: { select: { amount: true } } },
    }),
  ]);

  const nowTime = now.getTime();
  const todayStart = clock.dayStart(0);
  const tomorrowStart = clock.dayStart(1);
  const weekEnd = clock.dayStart(7);
  const endOf = (s: { startTime: Date; durationMinutes: number }) => s.startTime.getTime() + s.durationMinutes * 60_000;

  const rescheduleRequests = sessions.filter((s) => s.status === "RESCHEDULE_REQUESTED_BY_STUDENT");
  // Over but never closed out: these can't be billed until they're marked done.
  const toCloseOut = sessions.filter((s) => s.status === "CONFIRMED" && endOf(s) <= nowTime);
  const live = (s: (typeof sessions)[number]) => s.status !== "COMPLETED" && s.status !== "RESCHEDULE_REQUESTED_BY_STUDENT";
  const todaySessions = sessions.filter(
    (s) => s.startTime.getTime() >= todayStart && s.startTime.getTime() < tomorrowStart && s.status !== "CANCELLED"
  );
  const laterThisWeek = sessions.filter(
    (s) => s.startTime.getTime() >= tomorrowStart && s.startTime.getTime() < weekEnd && live(s)
  );
  const invites = pendingStudents.filter((s) => isPlaceholderEmail(s.email));

  const day = (d: Date) => dateLabel(d, language);
  const todos = (
    [
      {
        key: "reschedule",
        title: t("home.todo.reschedule"),
        tone: "warning",
        allHref: "/tutor/sessions",
        items: rescheduleRequests.map((s) => ({
          key: s.id,
          href: "/tutor/sessions",
          title: s.student.name,
          detail: s.proposedAltTime
            ? t("home.wantsMove", { from: formatSessionTime(s.startTime, language), to: formatSessionTime(s.proposedAltTime, language) })
            : formatSessionTime(s.startTime, language),
          action: { kind: "accept", sessionId: s.id } as RowAction,
        })),
      },
      {
        key: "closeOut",
        title: t("home.todo.closeOut"),
        tone: "warning",
        allHref: "/tutor/sessions",
        items: toCloseOut.map((s) => ({
          key: s.id,
          href: "/tutor/sessions",
          title: s.student.name,
          detail: formatSessionTime(s.startTime, language),
          action: { kind: "close", sessionId: s.id } as RowAction,
        })),
      },
      {
        key: "review",
        title: t("home.todo.review"),
        tone: "brand",
        allHref: "/tutor/quizzes",
        items: toReview.map((s) => ({
          key: s.id,
          href: `/tutor/quizzes/${s.quizId}/submissions/${s.id}`,
          title: s.student.name,
          detail: `${s.quiz.title} · ${t("home.submitted", { date: day(s.updatedAt) })}`,
          action: { kind: "link", href: `/tutor/quizzes/${s.quizId}/submissions/${s.id}`, label: t("home.action.grade"), primary: true } as RowAction,
        })),
      },
      {
        key: "overdue",
        title: t("home.todo.overdue"),
        tone: "danger",
        allHref: "/tutor/billing",
        items: overdue
          .map((i) => ({ ...i, owed: outstanding(i.items, i.payments) }))
          .filter((i) => i.owed > 0)
          .map((i) => ({
            key: i.id,
            href: `/tutor/billing/${i.id}`,
            title: i.student.name,
            detail: `${formatIDR(i.owed, language)} · ${t("home.dueOn", { date: i.dueOn ? day(i.dueOn) : "—" })}`,
            action: { kind: "link", href: `/tutor/billing/${i.id}`, label: t("home.action.recordPayment") } as RowAction,
          })),
      },
      {
        key: "requests",
        title: t("home.todo.requests"),
        tone: "brand",
        allHref: "/tutor/syllabi",
        items: requests.map((r) => ({
          key: r.id,
          href: `/tutor/syllabi/${r.syllabusId}`,
          title: r.student.name,
          detail: r.syllabus.title,
          action: { kind: "link", href: `/tutor/syllabi/${r.syllabusId}`, label: t("home.action.review"), primary: true } as RowAction,
        })),
      },
      {
        key: "invites",
        title: t("home.todo.invites"),
        tone: "neutral",
        allHref: "/tutor/students",
        items: invites.map((s) => {
          const expired = !s.invite || s.invite.kind !== "JOIN" || s.invite.expiresAt.getTime() <= nowTime;
          return {
            key: s.id,
            href: `/tutor/students/${s.id}?tab=account`,
            title: s.name,
            detail: expired ? t("home.inviteExpired") : t("home.inviteUntil", { date: day(s.invite!.expiresAt) }),
            action: { kind: "link", href: `/tutor/students/${s.id}?tab=account`, label: t("home.action.newLink") } as RowAction,
          };
        }),
      },
    ] satisfies Todo[]
  ).filter((todo) => todo.items.length > 0);

  const unpaid = unpaidInvoices.reduce((n, i) => n + Math.max(0, outstanding(i.items, i.payments)), 0);
  const perDay = week.map((d) => weekSessions.filter((s) => jakartaDay(s.startTime) === d).length);
  const maxPerDay = Math.max(1, ...perDay);
  const todayKey = jakartaDay(now);
  const weekday = new Intl.DateTimeFormat(language === "EN" ? "en-GB" : "id-ID", { weekday: "short", timeZone: "UTC" });
  const toDoCount = todos.reduce((n, todo) => n + todo.items.length, 0);
  const stats = [
    { href: "/tutor/sessions", label: t("home.stat.week"), value: String(weekSessions.length), sub: t("home.stat.weekSub", { done: weekSessions.filter((s) => s.status === "COMPLETED").length }) },
    { href: "/tutor/students", label: t("home.stat.students"), value: String(activeStudents), sub: t("home.stat.invites", { n: invites.length }) },
    { href: "/tutor/review", label: t("home.stat.review"), value: String(toReview.length), sub: toReview[0] ? t("home.stat.oldest", { date: day(toReview[0].updatedAt) }) : t("home.stat.none") },
    { href: "/tutor/billing", label: t("home.stat.unpaid"), value: formatIDR(unpaid, language), sub: t("home.stat.overdue", { n: todos.find((x) => x.key === "overdue")?.items.length ?? 0 }), warm: true },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <p className="text-[13px] text-ink-subtle">{clock.longDate()}</p>
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-3xl">
            {t(greetingKey(clock.hour))}, {tutor.name.split(" ")[0]}
          </h1>
          <p className="text-[15px] text-ink-muted">
            {todos.length === 0 ? t("home.summaryClear") : t("home.summary", { n: toDoCount })}
            {" · "}
            {t(todaySessions.length === 1 ? "home.todayCountOne" : "home.todayCount", { n: todaySessions.length })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/tutor/students?new=1" className="inline-flex h-11 items-center rounded-control border border-line-strong bg-surface px-4 font-semibold text-ink hover:bg-surface-muted">
            {t("home.addStudent")}
          </Link>
          <Link href="/tutor/sessions?new=1" className="inline-flex h-11 items-center rounded-control bg-brand px-4 font-semibold text-white hover:bg-brand-hover">
            + {t("home.scheduleSession")}
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((st) => (
          <Link
            key={st.label}
            href={st.href}
            className={`flex flex-col gap-0.5 rounded-2xl border px-4 py-3.5 hover:brightness-[0.98] ${st.warm ? "border-[#f7dcaa] bg-[#fff4e3]" : "border-line bg-surface"}`}
          >
            <span className={`text-xs ${st.warm ? "text-[#8f4206]" : "text-ink-muted"}`}>{st.label}</span>
            <span className="font-display text-[22px] font-extrabold tabular-nums text-ink">{st.value}</span>
            <span className={`text-xs ${st.warm ? "text-[#8f4206]" : "text-ink-muted"}`}>{st.sub}</span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="min-w-0 space-y-3.5" aria-labelledby="todo-heading">
          <h2 id="todo-heading" className="font-display text-lg font-bold text-ink">
            {t("home.todoTitle")}
          </h2>
          {todos.length === 0 ? (
            <Card className="text-sm text-ink-subtle">{t("home.allClear")}</Card>
          ) : (
            todos.map((todo) => (
              <Card key={todo.key} padding="none">
                <div className="flex items-center justify-between gap-3 border-b border-line-soft px-5 py-3.5">
                  <h3 className="flex items-center gap-2 font-semibold text-ink">
                    {todo.title}
                    <Badge tone={todo.tone}>{todo.items.length}</Badge>
                  </h3>
                  {todo.items.length > SHOWN_PER_TODO && (
                    <Link href={todo.allHref} className="shrink-0 text-xs font-semibold text-brand-ink hover:underline">
                      {t("home.more", { n: todo.items.length - SHOWN_PER_TODO })}
                    </Link>
                  )}
                </div>
                <ul className="divide-y divide-line-soft">
                  {todo.items.slice(0, SHOWN_PER_TODO).map((item) => (
                    <li key={item.key} className="flex flex-wrap items-center gap-x-3.5 gap-y-2 px-5 py-3">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${badgeColorForKey(item.title)}`}>
                        {initialsFor(item.title)}
                      </span>
                      <Link href={item.href} className="min-w-0 flex-[1_1_200px] hover:underline">
                        <span className="block truncate font-semibold text-ink">{item.title}</span>
                        <span className="block truncate text-[13px] text-ink-subtle">{item.detail}</span>
                      </Link>
                      <HomeRowAction action={item.action} moreHref={item.href} />
                    </li>
                  ))}
                </ul>
              </Card>
            ))
          )}
        </section>

        <div className="space-y-5">
          <Card padding="none" aria-labelledby="today-heading">
            <div className="flex items-baseline justify-between px-5 pb-2 pt-4">
              <h2 id="today-heading" className="font-display text-[17px] font-bold text-ink">
                {t("home.today")}
              </h2>
              <Link href="/tutor/sessions" className="text-[13px] font-semibold text-brand-ink hover:underline">
                {t("home.calendar")} →
              </Link>
            </div>
            {todaySessions.length === 0 ? (
              <p className="px-5 pb-5 text-sm text-ink-subtle">{t("home.noneToday")}</p>
            ) : (
              <ol className="space-y-2 px-3 pb-3">
                {todaySessions.map((s) => {
                  const nowOn = s.startTime.getTime() <= nowTime && endOf(s) > nowTime;
                  return (
                    <li key={s.id} className={`flex gap-3 rounded-[14px] p-3 ${nowOn ? "bg-brand-soft" : "border border-line-soft"}`}>
                      <span className="w-12 shrink-0 font-bold tabular-nums text-ink">{formatSlotTime(s.startTime)}</span>
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="truncate font-semibold text-ink">{s.student.name}</span>
                        <span className="text-xs text-ink-muted">
                          {nowOn ? t("home.happeningNow") : t("count.minutes", { n: s.durationMinutes })}
                        </span>
                        {nowOn && (
                          <Link href={`/board/${s.id}`} className="mt-1 inline-flex h-9 items-center self-start rounded-[9px] bg-brand px-3 text-[13px] font-semibold text-white">
                            {t("home.openBoard")}
                          </Link>
                        )}
                      </span>
                      {!nowOn && <StatusBadge status={s.status} />}
                    </li>
                  );
                })}
              </ol>
            )}
          </Card>

          <Card padding="none">
            <h2 className="px-5 pb-1 pt-4 font-display text-[17px] font-bold text-ink">{t("home.thisWeek")}</h2>
            <div className="grid h-28 grid-cols-7 items-end gap-1.5 px-5 pb-2" aria-label={t("home.weekChart")}>
              {week.map((d, i) => {
                const [y, m, dd] = d.split("-").map(Number);
                const future = d > todayKey;
                return (
                  <div key={d} className="flex h-full flex-col items-center justify-end gap-1.5">
                    <span className="text-[11px] font-semibold tabular-nums text-ink-muted">{perDay[i] || ""}</span>
                    <span
                      className={`w-full rounded-md ${d === todayKey ? "bg-brand" : future ? "border border-dashed border-brand-line bg-brand-soft" : "bg-[#c9d8ff]"}`}
                      style={{ height: `${Math.max(4, (perDay[i] / maxPerDay) * 64)}px` }}
                    />
                    <span className={`text-[11px] ${d === todayKey ? "font-bold text-brand-ink" : "text-ink-muted"}`}>{weekday.format(new Date(Date.UTC(y, m - 1, dd, 12)))}</span>
                  </div>
                );
              })}
            </div>
            {laterThisWeek.length > 0 && (
              <ul className="divide-y divide-line-soft border-t border-line-soft">
                {laterThisWeek.slice(0, 4).map((s) => (
                  <li key={s.id} className="flex items-center gap-3 px-5 py-2.5 text-sm">
                    <span className="min-w-0 flex-1 truncate text-ink">{s.student.name}</span>
                    <span className="shrink-0 text-ink-subtle">{formatSessionTime(s.startTime, language)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
