import { requireStudent } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";
import { nowMs } from "@/lib/sessions/format";
import { drawDailySet } from "@/lib/student/daily";
import { dailyStreak, jakartaDay } from "@/lib/student/activity";
import { toQuestionForForm } from "@/lib/quiz/forms";
import { courseTone } from "@/lib/ui/courseTone";
import { FocusShell } from "@/components/student/FocusShell";
import { DailyPlayer } from "./DailyPlayer";

/** Today's daily quiz, in focus mode. Part of the Playground's Arena latihan. */
export default async function DailyQuizPage() {
  const student = await requireStudent();
  const t = await getT();
  const now = nowMs();
  const [set, streak] = await Promise.all([drawDailySet(student.id, jakartaDay(now)), dailyStreak(student.id, now)]);

  return (
    <FocusShell
      title={t("daily.title")}
      subtitle={t("daily.subtitle")}
      exitHref="/playground/arena"
      right={
        streak.streak > 0 ? (
          <span className="inline-flex h-9 items-center rounded-full bg-[#fff1e0] px-3 text-[13px] font-semibold text-[#8f4206]">
            {t("daily.streak", { n: streak.streak })}
          </span>
        ) : undefined
      }
    >
      {set.length === 0 ? (
        <div className="w-full max-w-[560px] space-y-2 rounded-[28px] border border-line bg-surface p-8 text-center">
          <p className="font-display text-xl font-extrabold text-ink">{t("daily.emptyTitle")}</p>
          <p className="text-ink-soft">{t("daily.emptyBody")}</p>
        </div>
      ) : (
        <DailyPlayer
          questions={set.map(toQuestionForForm)}
          sources={set.map((q) => `${q.quiz.chapter.course.title} · ${q.quiz.chapter.title}`)}
          barClasses={set.map((q) => courseTone(q.quiz.chapter.course.title).bar)}
        />
      )}
    </FocusShell>
  );
}
