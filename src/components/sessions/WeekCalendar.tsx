"use client";

import { useMemo, useState } from "react";
import { useLanguage, useT } from "@/lib/i18n/client";
import { nowMs } from "@/lib/sessions/format";
import type { SessionStatus } from "@/generated/prisma/enums";

export type WeekSession = { id: string; label: string; startTime: string; durationMinutes: number; status: SessionStatus };

const FIRST_HOUR = 7;
const LAST_HOUR = 22;
const HOUR_PX = 48;
const DAY_MS = 86_400_000;
const TZ = "Asia/Jakarta";

const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
const hm = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false });

/** Monday (YYYY-MM-DD, Jakarta) of the week `offset` weeks from now. */
function mondayOf(offset: number) {
  const [y, m, d] = ymd.format(nowMs()).split("-").map(Number);
  const noon = Date.UTC(y, m - 1, d, 12);
  const weekday = (new Date(noon).getUTCDay() + 6) % 7;
  return noon + (offset * 7 - weekday) * DAY_MS;
}

function tone(s: WeekSession, now: number) {
  const ended = new Date(s.startTime).getTime() + s.durationMinutes * 60_000 <= now;
  if (s.status === "COMPLETED") return "bg-success-wash border-success-ink";
  if (s.status === "CANCELLED") return "bg-surface-sunken border-line-strong opacity-70 line-through";
  if (s.status === "RESCHEDULE_REQUESTED_BY_STUDENT" || s.status === "RESCHEDULE_REQUESTED_BY_TUTOR" || s.status === "AWAITING_RESCHEDULE" || (s.status === "CONFIRMED" && ended))
    return "bg-[#fff1e0] border-[#f08a24]";
  return "bg-brand-soft border-brand";
}

/**
 * A tutor's week, 07.00–22.00 in Jakarta time, one column per day: the quickest
 * way to see where the gaps are and what still needs closing out.
 */
export function WeekCalendar({ sessions, onSelectSession }: { sessions: WeekSession[]; onSelectSession: (id: string) => void }) {
  const t = useT();
  const locale = useLanguage() === "EN" ? "en-GB" : "id-ID";
  const [offset, setOffset] = useState(0);
  const now = nowMs();
  const monday = mondayOf(offset);
  const days = Array.from({ length: 7 }, (_, i) => monday + i * DAY_MS);
  const today = ymd.format(now);
  const dayName = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  const range = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });

  const byDay = useMemo(() => {
    const map = new Map<string, WeekSession[]>();
    for (const s of sessions) {
      const key = ymd.format(new Date(s.startTime));
      map.set(key, [...(map.get(key) ?? []), s]);
    }
    return map;
  }, [sessions]);

  const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => FIRST_HOUR + i);
  const height = hours.length * HOUR_PX;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setOffset(0)} className="h-9 rounded-[9px] border border-line-strong bg-surface px-3 text-sm font-semibold">
          {t("week.today")}
        </button>
        <button type="button" onClick={() => setOffset((o) => o - 1)} aria-label={t("week.prev")} className="h-9 w-9 rounded-[9px] border border-line-strong bg-surface">
          ‹
        </button>
        <button type="button" onClick={() => setOffset((o) => o + 1)} aria-label={t("week.next")} className="h-9 w-9 rounded-[9px] border border-line-strong bg-surface">
          ›
        </button>
        <span className="font-display text-[17px] font-bold text-ink">
          {range.format(days[0])} – {range.format(days[6])}
        </span>
      </div>
      <div className="overflow-x-auto rounded-card border border-line bg-surface">
        <div className="grid min-w-[760px]" style={{ gridTemplateColumns: "52px repeat(7, minmax(0, 1fr))" }}>
          <div className="border-b border-line-soft" />
          {days.map((d) => {
            const key = ymd.format(d);
            const isToday = key === today;
            return (
              <div key={key} className={`border-b border-l border-line-soft px-2 py-2.5 text-center ${isToday ? "bg-brand-soft" : ""}`}>
                <span className="block text-xs text-ink-muted">{dayName.format(d)}</span>
                <span className={`font-display text-[17px] font-extrabold ${isToday ? "text-brand-ink" : "text-ink"}`}>{new Date(d).getUTCDate()}</span>
              </div>
            );
          })}
          <div className="relative" style={{ height }}>
            {hours.map((h, i) => (
              <span key={h} className="absolute right-2 text-[11px] text-ink-subtle" style={{ top: i * HOUR_PX - 6 }}>
                {String(h).padStart(2, "0")}.00
              </span>
            ))}
          </div>
          {days.map((d) => {
            const key = ymd.format(d);
            return (
              <div
                key={key}
                className={`relative border-l border-line-soft ${key === today ? "bg-[#fbfcff]" : ""}`}
                style={{ height, backgroundImage: "linear-gradient(var(--color-line-soft) 1px, transparent 1px)", backgroundSize: `100% ${HOUR_PX}px` }}
              >
                {(byDay.get(key) ?? []).map((s) => {
                  const [hh, mm] = hm.format(new Date(s.startTime)).split(":").map(Number);
                  const top = Math.max(0, (hh - FIRST_HOUR + mm / 60) * HOUR_PX);
                  const h = Math.max(26, (s.durationMinutes / 60) * HOUR_PX - 4);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onSelectSession(s.id)}
                      className={`absolute left-1 right-1 flex flex-col overflow-hidden rounded-[10px] border-l-4 px-2 py-1 text-left text-xs text-ink hover:brightness-95 ${tone(s, now)}`}
                      style={{ top, height: h }}
                    >
                      <span className="font-bold">{hm.format(new Date(s.startTime)).replace(":", ".")}</span>
                      <span className="truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-soft">
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-brand" />{t("week.legend.confirmed")}</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-[#f08a24]" />{t("week.legend.action")}</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-success-ink" />{t("week.legend.done")}</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-line-strong" />{t("week.legend.cancelled")}</li>
      </ul>
    </div>
  );
}
