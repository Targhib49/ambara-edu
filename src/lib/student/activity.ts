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

/**
 * The days this week the student did anything: opened a lesson, handed in a
 * quiz, practised, or took the daily quiz. Effort, not scores.
 */
export async function studyDaysThisWeek(studentId: string, now: number) {
  const days = weekDays(now);
  const since = new Date(now - 8 * DAY_MS);
  const [lessons, submissions, attempts, practice, daily] = await Promise.all([
    db.lessonProgress.findMany({ where: { studentId, lastViewedAt: { gte: since } }, select: { lastViewedAt: true } }),
    db.submission.findMany({ where: { studentId, updatedAt: { gte: since } }, select: { updatedAt: true } }),
    db.submissionAttempt.findMany({ where: { studentId, submittedAt: { gte: since } }, select: { submittedAt: true } }),
    db.practiceProgress.findMany({ where: { studentId, updatedAt: { gte: since } }, select: { updatedAt: true } }),
    db.dailyQuizRun.findMany({ where: { studentId, day: { in: days } }, select: { day: true } }),
  ]);
  const active = new Set<string>([
    ...lessons.map((r) => jakartaDay(r.lastViewedAt)),
    ...submissions.map((r) => jakartaDay(r.updatedAt)),
    ...attempts.map((r) => jakartaDay(r.submittedAt)),
    ...practice.map((r) => jakartaDay(r.updatedAt)),
    ...daily.map((r) => r.day),
  ]);
  return { days, active: days.filter((d) => active.has(d)), today: jakartaDay(now) };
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
