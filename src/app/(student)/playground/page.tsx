import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { CourseVizList, GamesGrid, ToolsGrid } from "@/components/playground/PlaygroundCards";
import { courseVisualizations } from "@/lib/playground/courseVisualizations";
import { getT } from "@/lib/i18n/server";
import { loadArena } from "@/lib/student/arena";
import { ArenaIcon, DailyCard } from "@/components/student/ArenaBits";

/**
 * The Playground holds everything that's for practice or fun rather than a
 * grade (Targhib, Dec 2026): Arena latihan, games, the animations from the
 * student's courses, and tools. It took over the old Quiz and Arena entries.
 */
export default async function PlaygroundPage() {
  const student = await requireStudent();
  const t = await getT();
  const [courses, arena] = await Promise.all([courseVisualizations({ studentId: student.id }), loadArena(student.id)]);

  const tiles = [
    { kind: "DRILL" as const, title: t("quizStyle.DRILL"), meta: t("arena.count", { n: arena.drills.length }) },
    { kind: "MASTERY" as const, title: t("quizStyle.MASTERY"), meta: t("arena.count", { n: arena.mastery.length }) },
    { kind: "REVIEW" as const, title: t("quizStyle.REVIEW"), meta: t("arena.count", { n: arena.reviews.length }) },
  ];
  const sectionLinks = [
    { href: "#arena", label: t("playground.arena") },
    { href: "#games", label: t("playground.games") },
    { href: "#anim", label: t("playground.fromYourCourses") },
    { href: "#tools", label: t("playground.tools") },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-3xl">{t("playground.title")}</h1>
          <p className="text-[15px] text-ink-muted">{t("playground.hubIntro")}</p>
        </div>
        <nav aria-label={t("playground.sections")} className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {sectionLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm ${i === 0 ? "bg-ink font-semibold text-white" : "border border-line-strong bg-surface text-ink"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      <section id="arena" aria-labelledby="pa-title" className="scroll-mt-6 space-y-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="pa-title" className="font-display text-xl font-extrabold text-ink">
            {t("playground.arena")}
          </h2>
          <Link href="/playground/arena" className="font-semibold text-brand-ink hover:underline">
            {t("arena.open")} →
          </Link>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-3 xl:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div className="sm:col-span-3 xl:col-span-1">
          <DailyCard
            compact
            streak={arena.streak.streak}
            doneToday={arena.streak.doneToday}
            days={arena.week.days}
            doneDays={arena.week.done}
            today={arena.streak.today}
          />
          </div>
          {tiles.map((tile) => (
            <Link key={tile.kind} href="/playground/arena" className="flex flex-col gap-2 rounded-[22px] border border-line bg-surface p-5 hover:border-brand-line">
              <ArenaIcon kind={tile.kind} />
              <span className="text-[15px] font-semibold text-ink">{tile.title}</span>
              <span className="text-[13px] text-ink-subtle">{tile.meta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="games" aria-labelledby="pg-title" className="scroll-mt-6 space-y-3.5">
        <h2 id="pg-title" className="font-display text-xl font-extrabold text-ink">
          {t("playground.games")}
        </h2>
        <GamesGrid basePath="/playground" />
      </section>

      <section id="anim" aria-labelledby="pn-title" className="scroll-mt-6 space-y-3.5">
        <h2 id="pn-title" className="font-display text-xl font-extrabold text-ink">
          {t("playground.fromYourCourses")}
        </h2>
        <CourseVizList courses={courses} basePath="/playground" emptyText={t("playground.noCourseAnimations")} />
      </section>

      <section id="tools" aria-labelledby="pt-title" className="scroll-mt-6 space-y-3.5">
        <h2 id="pt-title" className="font-display text-xl font-extrabold text-ink">
          {t("playground.tools")}
        </h2>
        <ToolsGrid basePath="/playground" />
      </section>
    </div>
  );
}
