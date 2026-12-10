import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { GAMES } from "@/lib/games/registry";
import { PYTHON_ITEM } from "@/lib/playground";
import { getLanguage, getT } from "@/lib/i18n/server";
import { loadPlayground } from "@/lib/student/playground";
import { fredoka } from "@/lib/ui/arcadeFont";
import { ArcadeMap, ISLAND_COLORS } from "@/components/playground/arcade/ArcadeMap";
import { MentalMathRecord, QuestCountdown } from "@/components/playground/arcade/ArcadeLive";

/**
 * The Playground, styled as an arcade (Targhib, Dec 2026: "a real playground
 * like a gaming website"): a HUD of streak / stars / records, today's quest,
 * the set to pick up again, an adventure map with one island per chapter,
 * game cabinets, the animation lab and the Python workshop. Nothing here is
 * graded; stars and records come from practice progress already stored.
 */

/** Cabinet colours per game: body, the shadow under it, the screen's rim. */
const CABINET: Record<string, { body: string; base: string; rim: string; screen: string }> = {
  "mental-math": { body: "#2a5cf0", base: "#1b3fae", rim: "#0a2a8a", screen: "#0b0f2e" },
  "python-wars": { body: "#1f7a54", base: "#12553a", rim: "#12553a", screen: "#06130d" },
  "data-sleuth": { body: "#c2621a", base: "#8a430f", rim: "#8a430f", screen: "#1a0e05" },
};
const CABINET_FALLBACK = { body: "#5b3df5", base: "#3a24b0", rim: "#3a24b0", screen: "#0b0f2e" };

export default async function PlaygroundPage() {
  const student = await requireStudent();
  const [t, language, data] = await Promise.all([getT(), getLanguage(), loadPlayground(student.id)]);
  const weekday = new Intl.DateTimeFormat(language === "EN" ? "en-GB" : "id-ID", { weekday: "short", timeZone: "UTC" });
  const doneDays = new Set(data.week.done);
  const { streak } = data;

  return (
    <div className={`${fredoka.variable} relative min-h-full overflow-hidden bg-[#0b0f2e] text-[#eef1ff]`}>
      <Starfield />
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 pb-16 pt-4 sm:px-6 lg:gap-7 lg:px-8 lg:pt-6">
        <header className="flex flex-wrap items-center justify-between gap-3.5">
          <h1 className="font-arcade text-[30px] font-bold leading-none tracking-[.01em] sm:text-[34px]">
            Play<span className="text-[#ffcc33]">ground</span>
          </h1>
          <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:gap-2.5">
            <Counter color="#ff7a45" title={t("arcade.streakTitle")} value={streak.streak} unit={t("arcade.streakUnit")} icon="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10Z" />
            <Counter color="#ffcc33" title={t("arcade.starsTitle")} value={data.stars} unit={`/ ${data.starTotal}`} icon="m12 2 3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z" />
            <Counter color="#3ee0d0" title={t("arcade.recordsTitle")} value={data.records} unit={t("arcade.recordsUnit")} icon="M7 4h10v3a5 5 0 0 1-10 0zM4 5h3v2a3 3 0 0 1-3-2zm13 0h3a3 3 0 0 1-3 2zM10 13h4v4h3v3H7v-3h3z" />
          </div>
        </header>

        <section aria-label={t("arcade.questLabel")} className="grid grid-cols-[minmax(0,1fr)] gap-[18px] lg:grid-cols-3">
          <div className="relative flex min-h-[220px] flex-col gap-4 overflow-hidden rounded-[28px] bg-[#5b3df5] p-5 sm:p-7 lg:col-span-2">
            <svg aria-hidden="true" width="360" height="260" viewBox="0 0 360 260" className="absolute -right-24 -top-8 sm:-right-8">
              <circle cx="230" cy="130" r="120" fill="#6d52ff" />
              <circle cx="230" cy="130" r="82" fill="#7f67ff" />
              <g fill="#ffcc33">
                <circle cx="160" cy="70" r="16" />
                <circle cx="216" cy="46" r="16" />
                <circle cx="270" cy="70" r="16" opacity=".45" />
                <circle cx="296" cy="124" r="16" opacity=".45" />
                <circle cx="270" cy="180" r="16" opacity=".45" />
              </g>
              <text x="196" y="150" fontFamily="var(--font-arcade)" fontWeight="700" fontSize="56" fill="#ffffff">
                ?
              </text>
            </svg>
            <div className="relative flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#ffcc33] px-3 py-1 text-xs font-extrabold tracking-[.06em] text-[#2b1d00]">{t("arcade.quest")}</span>
              <QuestCountdown />
            </div>
            <div className="relative max-w-[440px]">
              <h2 className="font-arcade text-[30px] font-bold leading-[1.05] sm:text-4xl">{t("daily.title")}</h2>
              <p className="mt-1.5 max-w-[300px] text-sm text-[#e4ddff] sm:max-w-none">{streak.doneToday ? t("arcade.questDone") : t("arcade.questBlurb")}</p>
            </div>
            <div className="relative mt-auto flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/playground/daily"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#ffcc33] px-7 font-arcade text-xl font-bold text-[#2b1d00] shadow-[0_5px_0_#b98a00] transition active:translate-y-1 active:shadow-none"
              >
                {streak.doneToday ? t("arcade.playAgain") : t("arcade.play")}
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4v16l13-8z" />
                </svg>
              </Link>
              <ol aria-label={t("arcade.weekLabel", { n: doneDays.size })} className="grid grid-cols-7 gap-1.5 sm:flex">
                {data.week.days.map((day) => {
                  const [y, m, d] = day.split("-").map(Number);
                  const on = doneDays.has(day);
                  const name = weekday.format(new Date(Date.UTC(y, m - 1, d, 12)));
                  return (
                    <li
                      key={day}
                      title={name}
                      className={`grid h-[30px] place-items-center rounded-[10px] text-xs font-extrabold sm:w-[34px] ${on ? "bg-[#ff7a45] text-white" : day === streak.today ? "border-2 border-dashed border-[#ffcc33] text-white" : "bg-white/15 text-[#e4ddff]"}`}
                    >
                      {name.slice(0, 1)}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {data.resume ? (
            <Link
              href={`/quizzes/${data.resume.id}`}
              className="flex flex-col gap-3 rounded-[28px] border-2 border-[#2a3175] bg-[#13184a] p-5 transition hover:-translate-y-1 hover:border-[#3a4398]"
            >
              <span className="text-xs font-extrabold tracking-[.08em] text-[#3ee0d0]">{t("arcade.resume")}</span>
              <span className="flex items-center gap-3.5">
                <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-[18px] bg-[#ff5c8a] font-arcade text-3xl font-bold text-white">
                  {data.resume.num ?? "★"}
                </span>
                <span className="min-w-0">
                  <span className="block font-arcade text-xl font-semibold leading-tight">{data.resume.title}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-[#a9b1e6]">
                    {data.resume.course} · {data.resume.chapter}
                  </span>
                </span>
              </span>
              <span aria-hidden="true" className="flex gap-1">
                {Array.from({ length: Math.min(data.resume.total, 20) }, (_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 flex-1 rounded ${i < Math.round((data.resume!.mastered / data.resume!.total) * Math.min(data.resume!.total, 20)) ? "bg-[#3ee0d0]" : "bg-[#2a3175]"}`}
                  />
                ))}
              </span>
              <span className="mt-auto flex justify-between gap-3 text-[13px] text-[#a9b1e6]">
                <span>{t("arcade.resumeRight", { n: data.resume.mastered, total: data.resume.total })}</span>
                <span className="font-bold text-[#3ee0d0]">{t("arcade.resumeGo")}</span>
              </span>
            </Link>
          ) : (
            <div className="flex flex-col justify-center gap-2 rounded-[28px] border-2 border-dashed border-[#2a3175] bg-[#13184a] p-5">
              <span className="text-xs font-extrabold tracking-[.08em] text-[#3ee0d0]">{t("arcade.resume")}</span>
              <p className="text-sm text-[#c9d0ff]">{t("arcade.resumeNone")}</p>
            </div>
          )}
        </section>

        <ArcadeMap courses={data.map.courses} here={data.map.here} hereCourse={data.map.hereCourse} />
        <div className="-mt-3 text-right">
          <Link href="/playground/arena" className="text-sm font-bold text-[#ffcc33] hover:text-[#ffe08a]">
            {t("arcade.allPractice")}
          </Link>
        </div>

        <section aria-labelledby="arc-h" className="flex flex-col gap-3.5">
          <h2 id="arc-h" className="font-arcade text-[26px] font-bold sm:text-[28px]">
            {t("arcade.arcade")}
          </h2>
          <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(230px,1fr))] sm:gap-5 sm:overflow-visible sm:px-0">
            {GAMES.map((game) => {
              const c = CABINET[game.slug] ?? CABINET_FALLBACK;
              const live = game.status === "live";
              const body = (
                <>
                  <span className="block text-center font-arcade text-[17px] font-bold uppercase tracking-[.02em] sm:text-[19px]">{game.title}</span>
                  <span className="relative block h-[130px] overflow-hidden rounded-[14px] border-4 sm:h-[150px]" style={{ background: c.screen, borderColor: c.rim }}>
                    {game.slug === "mental-math" ? (
                      <>
                        <svg aria-hidden="true" width="100%" height="100%" viewBox="0 0 220 140" preserveAspectRatio="xMidYMid slice">
                          <text x="16" y="56" fontFamily="var(--font-arcade)" fontWeight="700" fontSize="34" fill="#4f7bff">7×8</text>
                          <text x="98" y="112" fontFamily="var(--font-arcade)" fontWeight="700" fontSize="50" fill="#ffcc33">56</text>
                          <text x="170" y="54" fontFamily="var(--font-arcade)" fontWeight="700" fontSize="26" fill="#3ee0d0">½</text>
                          <rect x="16" y="122" width="120" height="6" rx="3" fill="#ff5c8a" />
                        </svg>
                        <MentalMathRecord />
                      </>
                    ) : live ? null : (
                      <span className="grid h-full place-items-center font-arcade text-lg font-bold tracking-[.2em] text-white/70">
                        <span>
                          {t("arcade.soon")}
                          <span className="arcade-cursor">_</span>
                        </span>
                      </span>
                    )}
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-white/80">{game.tagKeys.map((k) => t(k)).join(" · ")}</span>
                    {live && <span className="rounded-[10px] bg-[#ffcc33] px-3.5 py-1.5 font-arcade text-[15px] font-bold text-[#2b1d00]">{t("arcade.play")}</span>}
                  </span>
                </>
              );
              const cls = "flex h-full flex-col gap-2.5 rounded-[26px_26px_14px_14px] p-3 text-white";
              const style = { background: c.body, boxShadow: `0 8px 0 ${c.base}` };
              return (
                <li key={game.slug} className="w-[210px] shrink-0 snap-start sm:w-auto">
                  {live ? (
                    <Link href={`/playground/games/${game.slug}`} className={`${cls} transition hover:-translate-y-1`} style={style}>
                      {body}
                    </Link>
                  ) : (
                    <div aria-disabled="true" className={`${cls} opacity-80`} style={style}>
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
          <section aria-labelledby="lab-h" className="flex flex-col gap-3.5 rounded-[28px] border-2 border-[#2a3175] bg-[#13184a] p-4 sm:p-5">
            <h2 id="lab-h" className="font-arcade text-2xl font-bold">
              {t("arcade.lab")}
            </h2>
            {data.lab.length === 0 ? (
              <p className="text-sm text-[#a9b1e6]">{t("playground.noCourseAnimations")}</p>
            ) : (
              data.lab.map((g, i) => (
                <details key={g.key} className="group rounded-[18px] bg-[#1a2058]">
                  <summary className="flex cursor-pointer list-none items-center gap-3.5 p-3.5 [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl" style={{ background: `${ISLAND_COLORS[(i + 5) % ISLAND_COLORS.length]}33`, color: ISLAND_COLORS[(i + 5) % ISLAND_COLORS.length] }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
                        <path d="M7.5 15h9" />
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{g.title}</span>
                      <span className="block truncate text-xs text-[#a9b1e6]">{t("arcade.labCount", { n: g.items.length, course: g.course })}</span>
                    </span>
                    <span className="font-bold text-[#ffcc33] group-open:rotate-90 transition-transform" aria-hidden="true">
                      ›
                    </span>
                  </summary>
                  <ul className="max-h-72 space-y-1 overflow-y-auto px-3.5 pb-3.5">
                    {g.items.map((item) => (
                      <li key={item.blockId}>
                        <Link href={`/playground/viz/${item.blockId}`} className="flex items-baseline justify-between gap-3 rounded-xl px-3 py-2 text-sm hover:bg-[#222a6e]">
                          <span className="min-w-0 truncate">{item.lessonTitle}</span>
                          <span className="shrink-0 text-xs font-bold text-[#ffcc33]">{t("arcade.open")}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))
            )}
          </section>

          <section aria-labelledby="ws-h" className="flex flex-col gap-3.5 rounded-[28px] border-2 border-[#2a3175] bg-[#13184a] p-4 sm:p-5">
            <h2 id="ws-h" className="font-arcade text-2xl font-bold">
              {t("arcade.workshop")}
            </h2>
            <Link
              href={`/playground/${PYTHON_ITEM.slug}`}
              className="flex flex-col gap-2 rounded-[18px] border-2 border-[#2a3175] bg-[#05081c] p-4 font-mono transition hover:-translate-y-1 hover:border-[#3a4398]"
            >
              <span className="text-[13px] text-[#9be15d]">&gt;&gt;&gt; print(&quot;halo&quot;)</span>
              <span className="text-[13px] text-[#c9d0ff]">halo</span>
              <span className="text-[13px] text-[#9be15d]">
                &gt;&gt;&gt; <span className="arcade-cursor">▌</span>
              </span>
              <span className="mt-1 font-sans text-sm font-bold text-[#eef1ff]">
                {t(PYTHON_ITEM.titleKey)} <span className="font-medium text-[#a9b1e6]">· {t("arcade.workshopBlurb")}</span>
              </span>
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}

function Counter({ color, title, value, unit, icon }: { color: string; title: string; value: number; unit: string; icon: string }) {
  return (
    <div
      title={title}
      aria-label={`${title}: ${value}`}
      className="flex h-11 items-center justify-center gap-1.5 rounded-full border-2 bg-[#1a2058] pl-2.5 pr-3.5 font-arcade text-lg font-bold sm:justify-start sm:gap-2"
      style={{ borderColor: color }}
    >
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={color}>
        <path d={icon} />
      </svg>
      {value}
      <span className="font-sans text-[11px] font-semibold text-[#c9d0ff] sm:text-xs">{unit}</span>
    </div>
  );
}

function Starfield() {
  const stars = [
    [8, 40, 1.4, 0.7], [22, 120, 1, 0.5], [37, 30, 1.6, 0.8], [55, 90, 1, 0.5], [71, 22, 1.3, 0.7], [86, 140, 1.1, 0.6],
    [94, 60, 1.6, 0.8], [14, 720, 1.2, 0.5], [47, 980, 1, 0.4], [63, 1260, 1.4, 0.6], [90, 1500, 1.1, 0.5], [30, 1800, 1.3, 0.5],
  ];
  return (
    <svg aria-hidden="true" width="100%" height="100%" className="pointer-events-none absolute inset-0">
      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={`${x}%`} cy={y} r={r} fill="#ffffff" opacity={o} />
      ))}
    </svg>
  );
}
