"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";
import { isPracticeCorrect } from "@/lib/quiz/practice";
import { drawDailySet } from "@/lib/student/daily";
import { jakartaDay } from "@/lib/student/activity";
import { nowMs } from "@/lib/sessions/format";

export type DailyCheckResult = { error: string } | { correct: boolean; explanation: string };

/** Checks one answer, refusing any question that isn't in today's set. */
export async function checkDailyAnswer(questionId: string, response: unknown): Promise<DailyCheckResult> {
  const t = await getT();
  const student = await requireStudent();
  const set = await drawDailySet(student.id, jakartaDay(nowMs()));
  const question = set.find((q) => q.id === questionId);
  if (!question) return { error: t("practice.unavailable") };
  return { correct: isPracticeCorrect(question, response), explanation: question.explanation };
}

/**
 * Records today's run for the streak. Played again the same day, the better
 * score is kept; the day only counts once.
 */
export async function recordDailyRun(rawCorrect: number, rawTotal: number): Promise<{ error?: string }> {
  const t = await getT();
  const student = await requireStudent();
  const day = jakartaDay(nowMs());
  const set = await drawDailySet(student.id, day);
  if (set.length === 0) return { error: t("practice.unavailable") };
  const total = set.length;
  const correct = Math.max(0, Math.min(Math.floor(Number(rawCorrect) || 0), total));
  void rawTotal;
  const existing = await db.dailyQuizRun.findUnique({ where: { studentId_day: { studentId: student.id, day } } });
  await db.dailyQuizRun.upsert({
    where: { studentId_day: { studentId: student.id, day } },
    create: { studentId: student.id, day, correct, total },
    update: { correct: Math.max(existing?.correct ?? 0, correct), total },
  });
  revalidatePath("/playground", "layout");
  revalidatePath("/dashboard");
  return {};
}
