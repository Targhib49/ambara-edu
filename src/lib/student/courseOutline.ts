import "server-only";
import { db } from "@/lib/db";
import { isGradedStyle } from "@/lib/quiz/styles";
import type { QuizStyle } from "@/generated/prisma/enums";

export type OutlineQuiz = {
  id: string;
  title: string;
  style: QuizStyle;
  /** Graded: handed in. Practice: completed once. */
  done: boolean;
  /** Graded and marked: the percentage. */
  scorePct: number | null;
  /** Graded, handed in, still waiting for the tutor. */
  pending: boolean;
  /** Graded: points earned / possible, for "18/20". */
  earned: number | null;
  possible: number;
};

export type OutlineLesson = { id: string; title: string; complete: boolean; viewed: boolean; quizzes: OutlineQuiz[] };
export type OutlineChapter = {
  id: string;
  title: string;
  lessons: OutlineLesson[];
  tests: OutlineQuiz[];
  /** Every lesson and graded quiz done. */
  complete: boolean;
  started: boolean;
};

type QuizRow = {
  id: string;
  title: string;
  style: QuizStyle;
  questions: { points: number }[];
  submissions: { status: string; autoScore: number | null; manualScore: number | null }[];
  practiceProgress: { completedAt: Date | null }[];
};

function toOutlineQuiz(q: QuizRow): OutlineQuiz {
  const possible = q.questions.reduce((n, x) => n + x.points, 0);
  if (!isGradedStyle(q.style)) {
    return { id: q.id, title: q.title, style: q.style, done: q.practiceProgress[0]?.completedAt != null, scorePct: null, pending: false, earned: null, possible };
  }
  const s = q.submissions[0];
  if (!s) return { id: q.id, title: q.title, style: q.style, done: false, scorePct: null, pending: false, earned: null, possible };
  const earned = (s.autoScore ?? 0) + (s.status === "REVIEWED" ? (s.manualScore ?? 0) : 0);
  return {
    id: q.id,
    title: q.title,
    style: q.style,
    done: true,
    scorePct: possible > 0 ? Math.round((earned / possible) * 100) : null,
    pending: s.status === "PENDING_REVIEW",
    earned,
    possible,
  };
}

const quizSelect = (studentId: string) => ({
  id: true,
  title: true,
  style: true,
  questions: { select: { points: true } },
  submissions: { where: { studentId }, select: { status: true, autoScore: true, manualScore: true } },
  practiceProgress: { where: { studentId }, select: { completedAt: true } },
});

/**
 * A course as the student sees it: chapters in order, each lesson with the
 * quizzes that follow it (Pemanasan, Uji pemahaman…), then the chapter's own
 * tests. Practice styles that live in the Arena are left out here.
 */
export async function loadCourseOutline(courseId: string, studentId: string) {
  const course = await db.course.findFirst({
    where: { id: courseId, status: "PUBLISHED", enrollments: { some: { studentId } } },
    select: {
      id: true,
      title: true,
      description: true,
      coverImagePath: true,
      iconImagePath: true,
      maintenance: true,
      chapters: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          lessons: {
            where: { status: "PUBLISHED" },
            orderBy: { order: "asc" },
            select: {
              id: true,
              title: true,
              progress: { where: { studentId }, select: { completedAt: true, lastViewedAt: true } },
              quizzes: {
                where: { status: "PUBLISHED", style: { notIn: ["DRILL", "REVIEW", "MASTERY"] } },
                orderBy: { createdAt: "asc" },
                select: quizSelect(studentId),
              },
            },
          },
          quizzes: {
            where: { status: "PUBLISHED", lessonId: null, style: { notIn: ["DRILL", "REVIEW", "MASTERY"] } },
            orderBy: { createdAt: "asc" },
            select: quizSelect(studentId),
          },
        },
      },
    },
  });
  if (!course) return null;

  const chapters: OutlineChapter[] = course.chapters
    .map((c) => {
      const lessons: OutlineLesson[] = c.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        complete: l.progress[0]?.completedAt != null,
        viewed: l.progress.length > 0,
        // Pemanasan first, then Uji pemahaman, then anything else.
        quizzes: l.quizzes
          .map(toOutlineQuiz)
          .sort((a, b) => rank(a.style) - rank(b.style)),
      }));
      const tests = c.quizzes.map(toOutlineQuiz);
      const required = [...lessons.map((l) => l.complete), ...lessons.flatMap((l) => l.quizzes.filter((q) => isGradedStyle(q.style)).map((q) => q.done)), ...tests.filter((q) => isGradedStyle(q.style)).map((q) => q.done)];
      return {
        id: c.id,
        title: c.title,
        lessons,
        tests,
        complete: required.length > 0 && required.every(Boolean),
        started: lessons.some((l) => l.viewed) || tests.some((q) => q.done),
      };
    })
    .filter((c) => c.lessons.length > 0 || c.tests.length > 0);

  const lessons = chapters.flatMap((c) => c.lessons);
  const graded = chapters.flatMap((c) => [...c.lessons.flatMap((l) => l.quizzes), ...c.tests]).filter((q) => q.scorePct !== null && !q.pending);
  const average = graded.length ? Math.round(graded.reduce((n, q) => n + (q.scorePct ?? 0), 0) / graded.length) : null;

  return {
    id: course.id,
    title: course.title,
    description: course.description,
    coverImagePath: course.coverImagePath,
    iconImagePath: course.iconImagePath,
    maintenance: course.maintenance,
    chapters,
    lessonCount: lessons.length,
    lessonsDone: lessons.filter((l) => l.complete).length,
    average,
    scored: graded,
  };
}

function rank(style: QuizStyle) {
  return style === "WARMUP" ? 0 : style === "CHECK" ? 1 : 2;
}
