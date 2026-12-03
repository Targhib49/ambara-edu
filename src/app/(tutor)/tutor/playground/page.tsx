import Link from "next/link";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { PageHeader } from "@/components/ui/PageHeader";
import { CourseVizList } from "@/components/playground/PlaygroundCards";
import { courseVisualizations } from "@/lib/playground/courseVisualizations";
import { GAMES } from "@/lib/games/registry";
import { PYTHON_ITEM, VIZ_LIBRARY } from "@/lib/playground";
import { ARENA_STYLES } from "@/lib/quiz/styles";
import { jakartaDay } from "@/lib/student/activity";
import { nowMs } from "@/lib/sessions/format";
import { getT } from "@/lib/i18n/server";
import { LibrarySearch } from "./LibrarySearch";

const sectionTitle = "font-display text-[19px] font-bold text-ink";
const grid4 = "grid grid-cols-2 gap-3 lg:grid-cols-4";

/**
 * What students find in the Playground — the Arena latihan, the games — and
 * the animation library to draw on in lessons, on one page.
 */
export default async function TutorPlaygroundPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireTutor();
  const t = await getT();
  const { tab } = await searchParams;

  const courses = await courseVisualizations();
  const crumbs = [{ label: t("nav.home"), href: "/tutor" }, { label: t("playground.title"), href: "/tutor/playground" }];

  // The per-course list, one level down from the library.
  if (tab === "courses") {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
        <PageHeader crumbs={[...crumbs, { label: t("playground.courseAnimations") }]} title={t("playground.courseAnimations")} meta={t("playground.coursesHint")} />
        <CourseVizList courses={courses} basePath="/tutor/playground" emptyText={t("playground.noAnimationsYet")} />
      </div>
    );
  }

  const usage: Record<string, number> = {};
  for (const course of courses) for (const ch of course.chapters) for (const item of ch.items) usage[item.component] = (usage[item.component] ?? 0) + 1;

  const today = jakartaDay(nowMs());
  const [dailyToday, arenaCounts] = await Promise.all([
    db.dailyQuizRun.count({ where: { day: today } }),
    db.quiz.groupBy({ by: ["style"], where: { style: { in: [...ARENA_STYLES] }, status: "PUBLISHED" }, _count: { _all: true } }),
  ]);
  const setsOf = (style: string) => arenaCounts.find((c) => c.style === style)?._count._all ?? 0;
  const arena = [
    { key: "DRILL", title: t("quizStyle.DRILL") },
    { key: "MASTERY", title: t("quizStyle.MASTERY") },
    { key: "REVIEW", title: t("quizStyle.REVIEW") },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-[22px] px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader crumbs={[crumbs[0], { label: t("playground.title") }]} title={t("playground.title")} meta={t("tutorPlayground.meta")} />

      <section className="flex flex-col gap-3">
        <h2 className={sectionTitle}>{t("playground.arena")}</h2>
        <div className={grid4}>
          <div className="flex flex-col gap-1 rounded-[18px] border border-[#f7dcaa] bg-[#fff4e3] p-4">
            <span className="font-bold text-ink">{t("tutorPlayground.daily")}</span>
            <span className="text-[13px] text-[#5c4320]">{t("tutorPlayground.dailyToday", { n: dailyToday })}</span>
          </div>
          {arena.map((a) => (
            <Link
              key={a.key}
              href="/tutor/quizzes?view=arena"
              className="flex flex-col gap-1 rounded-[18px] border border-line bg-surface p-4 hover:border-brand-line"
            >
              <span className="font-bold text-ink">{a.title}</span>
              <span className="text-[13px] text-ink-muted">{t("tutorPlayground.sets", { n: setsOf(a.key) })}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={sectionTitle}>{t("playground.games")}</h2>
        <ul className={grid4}>
          {GAMES.map((game) => {
            const live = game.status === "live";
            const body = (
              <>
                <span aria-hidden className={`h-[70px] rounded-xl bg-gradient-to-br ${game.accent} ${live ? "" : "opacity-50 grayscale-[35%]"}`} />
                <span className="font-bold text-ink">{game.title}</span>
                <span className={`text-[13px] ${live ? "text-success-ink" : "text-ink-muted"}`}>
                  {live ? t("tutorPlayground.gameLive") : t("game.comingSoon")}
                </span>
              </>
            );
            const cls = "flex h-full flex-col gap-1.5 rounded-[18px] border border-line bg-surface p-4";
            return (
              <li key={game.slug}>
                {live ? (
                  <Link href={`/tutor/playground/games/${game.slug}`} className={`${cls} hover:border-brand-line`}>
                    {body}
                  </Link>
                ) : (
                  <div aria-disabled="true" className={cls}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <LibrarySearch
        basePath="/tutor/playground"
        items={VIZ_LIBRARY.map((item) => ({
          slug: item.slug,
          title: item.kind === "viz" ? item.title : "",
          blurb: item.blurbKey ? t(item.blurbKey) : null,
          used: item.kind === "viz" ? usage[item.data.component] ?? 0 : 0,
        }))}
      />

      <section className="flex flex-col gap-3">
        <h2 className={sectionTitle}>{t("playground.tools")}</h2>
        <div className={grid4}>
          <Link
            href={`/tutor/playground/${PYTHON_ITEM.slug}`}
            className="col-span-2 flex items-start gap-3 rounded-[18px] border border-line bg-surface p-4 hover:border-brand-line"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#17203a] font-mono text-sm font-bold text-emerald-400">py</span>
            <span className="min-w-0">
              <span className="block font-bold text-ink">{t(PYTHON_ITEM.titleKey)}</span>
              <span className="mt-0.5 block text-[13px] text-ink-muted">{t(PYTHON_ITEM.blurbKey)}</span>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
