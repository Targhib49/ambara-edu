import "server-only";
import { db } from "@/lib/db";

const DAY_MS = 86_400_000;
const jakartaDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" });

/** The calendar day in Jakarta, as YYYY-MM-DD: the unit streaks and "today" use. */
export function jakartaDay(at: Date | number): string {
  return jakartaDate.format(at);
}

/** Monday to Sunday of the week holding `now`, in Jakarta, as YYYY-MM-DD. */
export function weekDays(now: number): string[] {
  const today = jakartaDay(now);
  const [y, m, d] = today.split("-").map(Number);
  const noonUtc = Date.UTC(y, m - 1, d, 12);
  const weekday = (new Date(noonUtc).getUTCDay() + 6) % 7; // Monday = 0
  return Array.from({ length: 7 }, (_, i) => jakartaDay(noonUtc + (i - weekday) * DAY_MS));
}

/** Every Jakarta day since `since` on which the student did anything. */
async function activeDaysSince(studentId: string, since: Date, sinceDay: string) {
  const [lessons, submissions, attempts, practice, daily] = await Promise.all([
    db.lessonProgress.findMany({ where: { studentId, lastViewedAt: { gte: since } }, select: { lastViewedAt: true } }),
    db.submission.findMany({ where: { studentId, updatedAt: { gte: since } }, select: { updatedAt: true } }),
    db.submissionAttempt.findMany({ where: { studentId, submittedAt: { gte: since } }, select: { submittedAt: true } }),
    db.practiceProgress.findMany({ where: { studentId, updatedAt: { gte: since } }, select: { updatedAt: true } }),
    db.dailyQuizRun.findMany({ where: { studentId, day: { gte: sinceDay } }, select: { day: true } }),
  ]);
  return new Set<string>([
    ...lessons.map((r) => jakartaDay(r.lastViewedAt)),
    ...submissions.map((r) => jakartaDay(r.updatedAt)),
    ...attempts.map((r) => jakartaDay(r.submittedAt)),
    ...practice.map((r) => jakartaDay(r.updatedAt)),
    ...daily.map((r) => r.day),
  ]);
}

/**
 * The days this week the student did anything: opened a lesson, handed in a
 * quiz, practised, or took the daily quiz. Effort, not scores.
 */
export async function studyDaysThisWeek(studentId: string, now: number) {
  const days = weekDays(now);
  const active = await activeDaysSince(studentId, new Date(now - 8 * DAY_MS), days[0]);
  return { days, active: days.filter((d) => active.has(d)), today: jakartaDay(now) };
}

/** How many days this calendar month (Jakarta) the student did anything. */
export async function studyDaysThisMonth(studentId: string, now: number) {
  const monthStart = `${jakartaDay(now).slice(0, 7)}-01`;
  const active = await activeDaysSince(studentId, new Date(now - 32 * DAY_MS), monthStart);
  return [...active].filter((d) => d >= monthStart).length;
}

/**
 * Days in a row the daily quiz was finished, counting back from today — or
 * from yesterday, so the streak doesn't look broken before today's is done.
 */
export async function dailyStreak(studentId: string, now: number) {
  const runs = await db.dailyQuizRun.findMany({
    where: { studentId },
    orderBy: { day: "desc" },
    take: 60,
    select: { day: true },
  });
  const done = new Set(runs.map((r) => r.day));
  const today = jakartaDay(now);
  let cursor = done.has(today) ? now : now - DAY_MS;
  let streak = 0;
  while (done.has(jakartaDay(cursor))) {
    streak++;
    cursor -= DAY_MS;
  }
  return { streak, doneToday: done.has(today), today };
}
