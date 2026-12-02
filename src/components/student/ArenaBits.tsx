import Link from "next/link";
import { getLanguage, getT } from "@/lib/i18n/server";

/** The daily-quiz card: streak, this week's dots, and the start button. */
export async function DailyCard({
  streak,
  doneToday,
  days,
  doneDays,
  today,
  compact = false,
}: {
  streak: number;
  doneToday: boolean;
  days: string[];
  doneDays: Set<string>;
  today: string;
  compact?: boolean;
}) {
  const t = await getT();
  const language = await getLanguage();
  const weekday = new Intl.DateTimeFormat(language === "EN" ? "en-GB" : "id-ID", { weekday: "short", timeZone: "UTC" });
  return (
    <section aria-labelledby="daily-card" className="flex flex-col gap-3.5 rounded-[26px] border border-[#f7dcaa] bg-[#fff4e3] p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="daily-card" className="font-display text-[22px] font-extrabold text-ink">
          {t("daily.title")}
        </h2>
        <span className="inline-flex h-8 items-center rounded-full bg-surface px-3 text-[13px] font-semibold text-[#8f4206]">
          {doneToday ? t("arena.doneToday") : streak > 0 ? t("daily.streak", { n: streak }) : t("arena.notToday")}
        </span>
      </div>
      <p className="text-[#5c4320]">{t("arena.dailyBlurb")}</p>
      {!compact && (
        <ol aria-label={t("dash.thisWeek")} className="grid grid-cols-7 gap-1 text-center">
          {days.map((day) => {
            const [y, m, d] = day.split("-").map(Number);
            const on = doneDays.has(day);
            return (
              <li key={day} className="flex flex-col items-center gap-1.5">
                <span className={`h-[26px] w-[26px] rounded-full ${on ? "bg-[#f08a24]" : day === today ? "border-2 border-[#f08a24] bg-surface" : "bg-[#f1e3cf]"}`} />
                <span className={`text-[11px] ${day === today ? "font-bold text-[#8f4206]" : "text-[#5c4320]"}`}>{weekday.format(new Date(Date.UTC(y, m - 1, d, 12)))}</span>
              </li>
            );
          })}
        </ol>
      )}
      <Link href="/playground/daily" className="inline-flex h-12 items-center self-start rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink-soft">
        {doneToday ? t("arena.playAgain") : t("arena.startDaily")}
      </Link>
    </section>
  );
}

export const ARENA_ICON = {
  DRILL: { bg: "bg-[#fff1e0] text-[#a24a07]", d: "M13 2 4 14h7l-1 8 9-12h-7z" },
  MASTERY: { bg: "bg-brand-soft text-brand-ink", d: "M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" },
  REVIEW: { bg: "bg-[#efe8ff] text-[#6430d6]", d: "M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" },
} as const;

export function ArenaIcon({ kind }: { kind: keyof typeof ARENA_ICON }) {
  const icon = ARENA_ICON[kind];
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${icon.bg}`} aria-hidden>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={icon.d} />
      </svg>
    </span>
  );
}
