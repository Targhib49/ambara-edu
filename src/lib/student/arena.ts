import "server-only";
import { db } from "@/lib/db";
import { ARENA_STYLES } from "@/lib/quiz/styles";
import { isPracticable } from "@/lib/quiz/practice";
import { nowMs } from "@/lib/sessions/format";
import { dailyStreak, weekDays } from "@/lib/student/activity";

/**
 * Everything in the Arena latihan for one student: the daily quiz's state and
 * the practice quizzes (drills, mastery sets, mixed reviews) from their
 * courses, with how far they've got in each.
 */
export async function loadArena(studentId: string) {
  const now = nowMs();
  const days = weekDays(now);
  const [quizzes, streak, weekRuns] = await Promise.all([
    db.quiz.findMany({
      where: {
        status: "PUBLISHED",
        style: { in: [...ARENA_STYLES] },
        chapter: { course: { status: "PUBLISHED", enrollments: { some: { studentId } } } },
        OR: [{ lessonId: null }, { lesson: { status: "PUBLISHED" } }],
      },
      orderBy: [{ chapter: { order: "asc" } }, { createdAt: "asc" }],
      select: {
        id: true,
        title: true,
        style: true,
        reviewCount: true,
        drillTarget: true,
        chapter: { select: { id: true, title: true, order: true, course: { select: { id: true, title: true } } } },
        questions: { select: { type: true, points: true, correctAnswer: true } },
        practiceProgress: { where: { studentId }, select: { masteredIds: true, completedAt: true, bestScore: true, updatedAt: true } },
      },
    }),
    dailyStreak(studentId, now),
    db.dailyQuizRun.findMany({ where: { studentId, day: { in: days } }, select: { day: true } }),
  ]);
  const items = quizzes.map((q) => {
    const p = q.practiceProgress[0];
    return {
      id: q.id,
      title: q.title,
      style: q.style,
      course: q.chapter.course.title,
      courseId: q.chapter.course.id,
      chapter: q.chapter.title,
      chapterId: q.chapter.id,
      chapterOrder: q.chapter.order,
      /** When the student last touched it; null if never. */
      playedAt: p?.updatedAt ?? null,
      done: p?.completedAt != null,
      mastered: p?.masteredIds.length ?? 0,
      total: q.questions.filter(isPracticable).length,
      best: p?.bestScore ?? null,
      target: q.drillTarget,
      reviewCount: q.reviewCount,
    };
  });
  return {
    drills: items.filter((i) => i.style === "DRILL"),
    mastery: items.filter((i) => i.style === "MASTERY"),
    reviews: items.filter((i) => i.style === "REVIEW"),
    streak,
    week: { days, done: new Set(weekRuns.map((r) => r.day)) },
  };
}
