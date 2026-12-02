import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";
import { loadArena } from "@/lib/student/arena";
import { ArenaIcon, DailyCard } from "@/components/student/ArenaBits";

/**
 * Arena latihan: extra practice that never counts toward a grade or a level —
 * the daily quiz, fluency drills, mastery sets and mixed reviews.
 */
export default async function ArenaPage() {
  const student = await requireStudent();
  const t = await getT();
  const arena = await loadArena(student.id);

  const sections = [
    { kind: "DRILL" as const, title: t("quizStyle.DRILL"), blurb: t("arena.drillBlurb"), items: arena.drills },
    { kind: "MASTERY" as const, title: t("quizStyle.MASTERY"), blurb: t("arena.masteryBlurb"), items: arena.mastery },
    { kind: "REVIEW" as const, title: t("quizStyle.REVIEW"), blurb: t("arena.reviewBlurb"), items: arena.reviews },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <nav aria-label={t("nav.breadcrumb")} className="flex gap-2 text-[13px] text-ink-subtle">
        <Link href="/playground" className="font-medium text-brand-ink hover:underline">
          {t("nav.playground")}
        </Link>
        <span aria-hidden>›</span>
        <span>{t("playground.arena")}</span>
      </nav>
      <header className="space-y-1.5">
        <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-3xl">{t("playground.arena")}</h1>
        <p className="text-[15px] text-ink-muted">{t("arena.intro")}</p>
      </header>

      <DailyCard
        streak={arena.streak.streak}
        doneToday={arena.streak.doneToday}
        days={arena.week.days}
        doneDays={arena.week.done}
        today={arena.streak.today}
      />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-3">
        {sections.map((s) => (
          <section key={s.kind} aria-labelledby={`arena-${s.kind}`} className="space-y-3.5 rounded-[24px] border border-line bg-surface p-5">
            <div className="flex items-center gap-3">
              <ArenaIcon kind={s.kind} />
              <div className="min-w-0">
                <h2 id={`arena-${s.kind}`} className="font-display text-[17px] font-bold text-ink">
                  {s.title}
                </h2>
                <p className="text-[13px] text-ink-subtle">{s.blurb}</p>
              </div>
            </div>
            {s.items.length === 0 ? (
              <p className="rounded-xl bg-surface-muted px-3.5 py-3 text-sm text-ink-subtle">{t("arena.noneYet")}</p>
            ) : (
              <ul className="space-y-2">
                {s.items.map((q) => (
                  <li key={q.id}>
                    <Link href={`/quizzes/${q.id}`} className="flex flex-col gap-2 rounded-xl bg-surface-muted px-3.5 py-3 hover:bg-surface-sunken">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="min-w-0 truncate font-medium text-ink">{q.title}</span>
                        <span className="shrink-0 text-[13px] text-ink-muted">
                          {q.style === "DRILL"
                            ? q.best !== null
                              ? t("arena.best", { n: q.best })
                              : t("arena.notTried")
                            : q.style === "MASTERY"
                              ? q.done
                                ? `✓ ${t("arena.mastered")}`
                                : `${q.mastered} / ${q.total}`
                              : t("arena.questions", { n: q.reviewCount ?? 10 })}
                        </span>
                      </span>
                      <span className="truncate text-xs text-ink-subtle">{q.course} · {q.chapter}</span>
                      {q.style === "MASTERY" && q.total > 0 && (
                        <span className="h-1.5 overflow-hidden rounded-full bg-line">
                          <span className={`block h-full ${q.done ? "bg-[#1f9d55]" : "bg-brand"}`} style={{ width: `${(q.mastered / q.total) * 100}%` }} />
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
