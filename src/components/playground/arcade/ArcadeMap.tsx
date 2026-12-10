"use client";

import Link from "next/link";
import { useState } from "react";
import { useT } from "@/lib/i18n/client";
import type { Island, IslandSet, MapCourse } from "@/lib/student/playground";

/** One colour per island, in order, repeating after ten. */
export const ISLAND_COLORS = ["#3ee0d0", "#4f7bff", "#9be15d", "#ff9f43", "#ff5c8a", "#c084fc", "#7dd3fc", "#fbbf24", "#f472b6", "#a78bfa"];
const colorOf = (i: number) => ISLAND_COLORS[i % ISLAND_COLORS.length];

/** Desktop: x in % across the map, y in px down it, zigzagging uphill to the right. */
function desktopSpot(i: number, n: number) {
  const x = n === 1 ? 50 : 6 + (i * 88) / (n - 1);
  const base = 290 - (n === 1 ? 0 : (i / (n - 1)) * 170);
  const y = Math.min(320, Math.max(100, base + (i % 2 ? -55 : 50)));
  return { x, y };
}
/** Phone: islands alternate sides down the screen. */
const PHONE_X = [22, 74, 28, 78, 20, 72, 30, 76, 24, 70];
const phoneX = (i: number) => PHONE_X[i % PHONE_X.length];
const ROW = 88;

export function ArcadeMap({ courses, here, hereCourse }: { courses: MapCourse[]; here: string | null; hereCourse: string | null }) {
  const t = useT();
  const [courseId, setCourseId] = useState(hereCourse ?? courses[0]?.id ?? null);
  const course = courses.find((c) => c.id === courseId) ?? courses[0];
  const [picked, setPicked] = useState<string | null>(here);
  // A pick from another course falls back to the "you are here" island, else the first.
  const selected =
    course?.islands.find((i) => i.chapterId === picked) ??
    course?.islands.find((i) => i.chapterId === here) ??
    course?.islands[0] ??
    null;
  const [phoneOpen, setPhoneOpen] = useState<string | null>(here);

  return (
    <section aria-labelledby="map-h" className="overflow-hidden rounded-[32px] border-2 border-[#2a3175] bg-[#121848]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
        <div>
          <h2 id="map-h" className="font-arcade text-[26px] font-bold sm:text-[28px]">
            {t("arcade.map")}
          </h2>
          <p className="text-sm text-[#a9b1e6]">{t("arcade.mapHint")}</p>
        </div>
        {courses.length > 1 && (
          <div role="tablist" aria-label={t("arcade.courses")} className="flex max-w-full gap-1.5 overflow-x-auto rounded-2xl bg-[#0b0f2e] p-1.5">
            {courses.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={c.id === course?.id}
                onClick={() => setCourseId(c.id)}
                className={`h-10 shrink-0 rounded-xl px-4 text-sm font-bold ${c.id === course?.id ? "bg-[#ffcc33] text-[#2b1d00]" : "text-[#c9d0ff] hover:text-white"}`}
              >
                {c.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {!course ? (
        <p className="px-7 py-12 text-center text-[#c9d0ff]">{t("arcade.mapEmpty")}</p>
      ) : (
        <>
          {/* Desktop: the islands across one landscape, the picked island's sets underneath. */}
          <div className="hidden lg:block">
            <DesktopMap islands={course.islands} here={here} selected={selected?.chapterId ?? null} onPick={setPicked} />
            {selected && (
              <div className="border-t-2 border-[#2a3175] bg-[#0f1440] px-7 pb-7 pt-6">
                <IslandPanel island={selected} index={course.islands.indexOf(selected)} courseId={course.id} />
              </div>
            )}
          </div>
          {/* Phone and tablet: a path down the screen, each island opening in place. */}
          <ol className="relative px-1 pb-4 pt-4 lg:hidden">
            {course.islands.map((island, i) => {
              const open = phoneOpen === island.chapterId;
              const x = phoneX(i);
              const left = x < 50;
              return (
                <li key={island.chapterId} className="relative">
                  <div className="relative" style={{ height: ROW }}>
                    {i > 0 && (
                      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 overflow-visible" style={{ top: -ROW / 2, height: ROW }} width="100%" viewBox={`0 0 100 ${ROW}`} preserveAspectRatio="none">
                        <path d={`M${phoneX(i - 1)} 0 L${x} ${ROW}`} fill="none" stroke="#ffcc33" strokeWidth="5" strokeDasharray="2 13" strokeLinecap="round" opacity=".8" vectorEffect="non-scaling-stroke" />
                      </svg>
                    )}
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-label={t("arcade.islandAria", { n: island.num, title: island.title, stars: island.stars, total: island.starTotal })}
                      onClick={() => setPhoneOpen(open ? null : island.chapterId)}
                      className="absolute inset-0 z-[1] cursor-pointer"
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 z-[1] grid h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 font-arcade text-[26px] font-bold text-[#0b0f2e] shadow-[0_5px_0_rgba(0,0,0,.35)] ${island.chapterId === here ? "arcade-here" : ""} ${open ? "border-white" : "border-white/35"}`}
                      style={{ left: `${x}%`, background: colorOf(i) }}
                    >
                      {island.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 z-[1] flex max-w-[58%] -translate-y-1/2 flex-col gap-1 ${left ? "items-start text-left" : "items-end text-right"}`}
                      style={left ? { left: `calc(${x}% + 40px)` } : { right: `calc(${100 - x}% + 40px)` }}
                    >
                      <span className="text-sm font-bold leading-tight text-[#eef1ff]">{island.title}</span>
                      <StarPill island={island} extra={island.chapterId === here ? ` · ${t("arcade.hereShort")}` : ""} />
                    </span>
                  </div>
                  {open && (
                    <div className="relative z-[2] mx-2 mb-4 mt-1 rounded-[22px] border-2 border-[#2a3175] bg-[#0f1440] p-3 sm:mx-6">
                      <IslandPanel island={island} index={i} courseId={course.id} compact />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}

function StarPill({ island, extra = "" }: { island: Island; extra?: string }) {
  if (island.starTotal === 0 && !extra) return null;
  const full = island.starTotal > 0 && island.stars === island.starTotal;
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${full ? "bg-[#ffcc33] text-[#2b1d00]" : "bg-[#0b0f2e] text-[#ffcc33]"}`}>
      {island.starTotal > 0 ? `★ ${island.stars}/${island.starTotal}` : ""}
      {extra}
    </span>
  );
}

function DesktopMap({ islands, here, selected, onPick }: { islands: Island[]; here: string | null; selected: string | null; onPick: (id: string) => void }) {
  const t = useT();
  const spots = islands.map((_, i) => desktopSpot(i, islands.length));
  const hereIndex = islands.findIndex((i) => i.chapterId === here);
  return (
    <div className="relative mt-2 h-[430px]">
      <svg aria-hidden="true" width="100%" height="430" viewBox="0 0 1000 430" preserveAspectRatio="none" className="absolute inset-0">
        <path d="M0 430 L0 360 Q120 330 250 370 T520 350 L520 430Z" fill="#163a5a" />
        <path d="M600 430 L640 240 L700 300 L760 170 L830 260 L900 120 L1000 230 L1000 430Z" fill="#1e2466" />
        <path d="M880 150 L900 120 L922 152Z M745 195 L760 170 L776 197Z" fill="#e8ecff" />
        <path
          d={spots.map((s, i) => `${i ? "L" : "M"}${s.x * 10} ${s.y}`).join(" ")}
          fill="none"
          stroke="#ffcc33"
          strokeWidth="5"
          strokeDasharray="2 14"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity=".8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {islands.map((island, i) => {
        const on = island.chapterId === selected;
        return (
          <button
            key={island.chapterId}
            type="button"
            aria-pressed={on}
            aria-label={t("arcade.islandAria", { n: island.num, title: island.title, stars: island.stars, total: island.starTotal })}
            onClick={() => onPick(island.chapterId)}
            className="absolute flex w-[116px] -translate-x-1/2 flex-col items-center gap-1.5 transition-transform hover:scale-[1.07]"
            style={{ left: `${spots[i].x}%`, top: spots[i].y - (on ? 60 : 55) }}
          >
            <span className="h-5">
              <StarPill island={island} />
            </span>
            <span
              className={`grid place-items-center rounded-full border-4 font-arcade font-bold text-[#0b0f2e] shadow-[0_6px_0_rgba(0,0,0,.35)] ${on ? "h-[66px] w-[66px] border-white text-[30px]" : "h-14 w-14 border-white/35 text-[26px]"} ${island.chapterId === here ? "arcade-here" : ""}`}
              style={{ background: colorOf(i) }}
            >
              {island.num}
            </span>
            <span className={`text-center text-xs font-bold leading-tight [text-shadow:0_1px_2px_#000] ${on ? "text-white" : "text-[#c9d0ff]"}`}>{island.title}</span>
          </button>
        );
      })}
      {hereIndex >= 0 && (
        <span
          className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-[#ffcc33] px-2.5 py-1 text-[11px] font-extrabold text-[#2b1d00]"
          style={{ left: `${spots[hereIndex].x}%`, top: spots[hereIndex].y - 92 }}
        >
          {t("arcade.here")}
        </span>
      )}
    </div>
  );
}

function IslandPanel({ island, index, courseId, compact = false }: { island: Island; index: number; courseId: string; compact?: boolean }) {
  const t = useT();
  const color = colorOf(index);
  const cards = [
    ...island.sets.map((s) => <SetCard key={s.id} set={s} color={color} compact={compact} />),
    ...island.drills.map((d) => (
      <CardShell key={d.id} href={`/quizzes/${d.id}`} compact={compact}>
        <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-[13px] bg-[#3ee0d0] text-[#0b0f2e] ${compact ? "h-9 w-9" : "h-11 w-11"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
          </svg>
        </span>
        <CardText title={d.title} sub={t("arcade.kindDrill")} compact={compact} />
        <span className="shrink-0 whitespace-nowrap text-[13px] font-extrabold text-[#3ee0d0]">{d.best !== null ? t("arcade.record", { n: d.best }) : t("arcade.playShort")}</span>
      </CardShell>
    )),
  ];
  return (
    <div className="flex flex-col gap-4">
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <span className="grid h-[52px] w-[52px] place-items-center rounded-full font-arcade text-[26px] font-bold text-[#0b0f2e]" style={{ background: color }}>
              {island.num}
            </span>
            <div>
              <h3 className="font-arcade text-2xl font-bold">{t("arcade.islandTitle", { n: island.num, title: island.title })}</h3>
              <p className="text-[13px] text-[#a9b1e6]">
                {t("arcade.islandMeta", { sets: island.sets.length + (island.boss ? 1 : 0), drills: island.drills.length, stars: island.stars, total: island.starTotal })}
              </p>
            </div>
          </div>
          <Link href={`/courses/${courseId}`} className="text-sm font-bold text-[#ffcc33] hover:text-[#ffe08a]">
            {t("arcade.examLink")}
          </Link>
        </div>
      )}
      {cards.length > 0 && <div className={`grid gap-2.5 ${compact ? "" : "grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3.5"}`}>{cards}</div>}
      {island.boss && <BossCard set={island.boss} compact={compact} />}
      {compact && (
        <Link href={`/courses/${courseId}`} className="pt-0.5 text-center text-xs font-bold text-[#ffcc33]">
          {t("arcade.examLink")}
        </Link>
      )}
    </div>
  );
}

function CardShell({ href, compact, children }: { href: string; compact: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`flex min-w-0 items-center gap-3 bg-[#1a2058] text-[#eef1ff] transition hover:-translate-y-0.5 hover:bg-[#222a6e] ${compact ? "rounded-[15px] px-3 py-2.5" : "rounded-[20px] px-4 py-3.5"}`}
    >
      {children}
    </Link>
  );
}

function CardText({ title, sub, compact }: { title: string; sub: string; compact: boolean }) {
  return (
    <span className="min-w-0 flex-1">
      <span className={`block font-bold leading-snug ${compact ? "text-[13px]" : "text-[15px]"}`}>{title}</span>
      <span className={`mt-0.5 block text-[#a9b1e6] ${compact ? "text-[11px]" : "text-xs"}`}>{sub}</span>
    </span>
  );
}

function SetCard({ set, color, compact }: { set: IslandSet; color: string; compact: boolean }) {
  const t = useT();
  const review = set.kind === "REVIEW";
  const size = compact ? "h-9 w-9 text-[15px]" : "h-11 w-11 text-lg";
  return (
    <CardShell href={`/quizzes/${set.id}`} compact={compact}>
      {set.done ? (
        <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-[13px] bg-[#ffcc33] font-arcade font-bold text-[#2b1d00] ${size}`}>
          ★
        </span>
      ) : (
        <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-[13px] border-2 bg-[#0b0f2e] font-arcade font-bold ${size}`} style={{ color, borderColor: color }}>
          {review ? "↺" : set.mastered}
        </span>
      )}
      <CardText
        title={set.title}
        sub={review ? t("arcade.kindReview", { n: set.reviewCount ?? 10 }) : t("arcade.kindMastery", { n: set.total })}
        compact={compact}
      />
      <span className={`shrink-0 whitespace-nowrap text-[13px] font-extrabold ${set.done ? "text-[#ffcc33]" : "text-[#c9d0ff]"}`}>
        {set.done ? t("arcade.done") : review || set.mastered === 0 ? t("arcade.start") : `${set.mastered}/${set.total}`}
      </span>
    </CardShell>
  );
}

function BossCard({ set, compact }: { set: IslandSet; compact: boolean }) {
  const t = useT();
  return (
    <Link
      href={`/quizzes/${set.id}`}
      className={`flex flex-wrap items-center justify-between gap-3 bg-[#ff5c8a] text-white transition hover:-translate-y-0.5 ${compact ? "rounded-2xl p-3" : "rounded-[22px] px-5 py-4"}`}
    >
      <span className="flex min-w-0 flex-1 items-center gap-3">
        <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl bg-[#ffcc33] text-[#2b1d00] ${compact ? "h-10 w-10" : "h-[52px] w-[52px]"}`}>
          <svg width={compact ? 24 : 30} height={compact ? 24 : 30} viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 8l4.5 3.5L12 4l4.5 7.5L21 8l-2 11H5z" />
          </svg>
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] font-extrabold tracking-[.08em] text-[#ffe3ec]">{t("arcade.boss")}</span>
          <span className={`block font-arcade font-bold leading-tight ${compact ? "text-[15px]" : "text-xl"}`}>{set.title}</span>
        </span>
      </span>
      <span
        className={`inline-flex items-center rounded-[14px] bg-white font-arcade font-bold text-[#b0164d] shadow-[0_4px_0_#9c1243] ${compact ? "h-9 px-3 text-sm" : "h-11 px-5 text-[17px]"}`}
      >
        {set.done ? t("arcade.bossBeaten") : set.mastered > 0 ? `${t("arcade.fightShort")} · ${set.mastered}/${set.total}` : t("arcade.fight", { n: set.total })}
      </span>
    </Link>
  );
}
