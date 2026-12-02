import "server-only";
import { db } from "@/lib/db";
import { isPracticable } from "@/lib/quiz/practice";
import { seededPermutation } from "@/lib/quiz/shuffle";

export const DAILY_SIZE = 5;

/**
 * Today's daily quiz for one student: DAILY_SIZE instantly-checkable questions
 * from chapters they have reached (Targhib, 2026-12-02), across all their
 * courses. Seeded by student and day, so the set stays the same all day and
 * changes at midnight Jakarta time. Nothing about the set is stored.
 *
 * "Reached" = any chapter up to the furthest one where they've opened a lesson.
 */
export async function drawDailySet(studentId: string, day: string) {
  const [enrollments, viewed] = await Promise.all([
    db.enrollment.findMany({ where: { studentId, course: { status: "PUBLISHED" } }, select: { courseId: true } }),
    db.lessonProgress.findMany({
      where: { studentId },
      select: { lesson: { select: { chapter: { select: { courseId: true, order: true } } } } },
    }),
  ]);
  const enrolled = new Set(enrollments.map((e) => e.courseId));
  const furthest = new Map<string, number>();
  for (const v of viewed) {
    const { courseId, order } = v.lesson.chapter;
    if (!enrolled.has(courseId)) continue;
    furthest.set(courseId, Math.max(furthest.get(courseId) ?? -Infinity, order));
  }
  if (furthest.size === 0) return [];

  const questions = await db.question.findMany({
    where: {
      quiz: {
        status: "PUBLISHED",
        style: { notIn: ["DRILL", "REVIEW", "PROJECT"] },
        OR: [{ lessonId: null }, { lesson: { status: "PUBLISHED" } }],
        chapter: { OR: [...furthest].map(([courseId, order]) => ({ courseId, order: { lte: order } })) },
      },
    },
    select: {
      id: true,
      type: true,
      prompt: true,
      points: true,
      options: true,
      explanation: true,
      correctAnswer: true,
      quiz: { select: { title: true, chapter: { select: { title: true, course: { select: { title: true } } } } } },
    },
    orderBy: { id: "asc" },
  });
  const pool = questions.filter(isPracticable);
  const order = seededPermutation(`${studentId}:${day}`, pool.length);
  return order.slice(0, Math.min(DAILY_SIZE, pool.length)).map((i) => pool[i]);
}
