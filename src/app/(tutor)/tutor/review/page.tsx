import Link from "next/link";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { getLanguage, getT } from "@/lib/i18n/server";
import { GRADED_STYLES, quizStyleKey } from "@/lib/quiz/styles";
import { PageHeader } from "@/components/ui/PageHeader";
import { dateLabel } from "@/lib/billing/period";
import { courseTone } from "@/lib/ui/courseTone";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";

/**
 * Everything waiting for the tutor's mark, oldest first: written working and
 * code the grader can't settle on its own. Each row opens the marking page.
 */
export default async function ReviewQueuePage() {
  await requireTutor();
  const t = await getT();
  const language = await getLanguage();
  const waiting = await db.submission.findMany({
    where: { status: "PENDING_REVIEW", quiz: { style: { in: GRADED_STYLES } } },
    orderBy: { updatedAt: "asc" },
    select: {
      id: true,
      quizId: true,
      updatedAt: true,
      student: { select: { name: true } },
      quiz: {
        select: {
          title: true,
          style: true,
          lesson: { select: { title: true } },
          chapter: { select: { title: true, course: { select: { title: true } } } },
        },
      },
    },
  });

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader
        crumbs={[{ label: t("nav.home"), href: "/tutor" }, { label: t("review.queueTitle") }]}
        title={t("review.queueTitle")}
        meta={waiting.length === 0 ? t("review.queueEmpty") : t("review.queueMeta", { n: waiting.length })}
      />
      {waiting.length > 0 && (
        <ul className="divide-y divide-line-soft overflow-hidden rounded-card border border-line bg-surface">
          {waiting.map((s) => {
            const tone = courseTone(s.quiz.chapter.course.title);
            return (
              <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${badgeColorForKey(s.student.name)}`}>
                  {initialsFor(s.student.name)}
                </span>
                <span className="flex min-w-0 flex-[1_1_240px] flex-col">
                  <span className="truncate font-semibold text-ink">
                    {s.student.name} · {s.quiz.title}
                  </span>
                  <span className="truncate text-[13px] text-ink-subtle">
                    <span className={`font-semibold ${tone.ink}`}>{s.quiz.chapter.course.title}</span> · {s.quiz.lesson?.title ?? s.quiz.chapter.title} · {t(quizStyleKey(s.quiz.style))}
                  </span>
                </span>
                <span className="text-[13px] text-ink-subtle">{t("home.submitted", { date: dateLabel(s.updatedAt, language) })}</span>
                <Link
                  href={`/tutor/quizzes/${s.quizId}/submissions/${s.id}`}
                  className="inline-flex h-10 items-center rounded-control bg-brand px-4 font-semibold text-white hover:bg-brand-hover"
                >
                  {t("home.action.grade")}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
