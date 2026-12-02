import "server-only";
import { db } from "@/lib/db";
import { GRADED_STYLES } from "@/lib/quiz/styles";
import { nowMs } from "@/lib/sessions/format";

export type TutorNavBadges = { sessions: number; quizzes: number };

/**
 * The counts on the tutor sidebar: sessions waiting on the tutor (over but not
 * closed, or a student asking to move) and answers waiting to be marked.
 */
export async function tutorNavBadges(tutorId: string): Promise<TutorNavBadges> {
  const now = nowMs();
  const [open, reschedule, toReview] = await Promise.all([
    db.session.findMany({
      where: { tutorId, status: "CONFIRMED", startTime: { lt: new Date(now) } },
      select: { startTime: true, durationMinutes: true },
    }),
    db.session.count({ where: { tutorId, status: "RESCHEDULE_REQUESTED_BY_STUDENT" } }),
    db.submission.count({ where: { status: "PENDING_REVIEW", quiz: { style: { in: GRADED_STYLES } } } }),
  ]);
  const ended = open.filter((s) => s.startTime.getTime() + s.durationMinutes * 60_000 <= now).length;
  return { sessions: ended + reschedule, quizzes: toReview };
}
