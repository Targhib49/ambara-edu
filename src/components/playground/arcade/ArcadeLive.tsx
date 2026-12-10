"use client";

import { useSyncExternalStore } from "react";
import { MENTAL_MATH_BEST_KEY } from "@/lib/games/mentalMath";
import { useT } from "@/lib/i18n/client";

/** Bits of the arcade hub that only the browser knows: the clock and the game's local record. */

const WIB_MS = 7 * 3600_000;
const DAY_MS = 86_400_000;

function subscribeSecond(listener: () => void) {
  const id = window.setInterval(listener, 1000);
  return () => window.clearInterval(id);
}
const nowSecond = () => Math.floor(Date.now() / 1000);

/** Time left until the daily quiz resets at midnight WIB, as h:mm:ss. */
export function QuestCountdown() {
  const t = useT();
  const sec = useSyncExternalStore(subscribeSecond, nowSecond, () => null);
  if (sec === null) return null;
  const left = DAY_MS - ((sec * 1000 + WIB_MS) % DAY_MS);
  const s = Math.floor(left / 1000);
  const time = `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  return <span className="text-[13px] tabular-nums text-[#e4ddff]">{t("arcade.resetsIn", { time })}</span>;
}

function subscribeStorage(listener: () => void) {
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
function readBest() {
  try {
    return window.localStorage.getItem(MENTAL_MATH_BEST_KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

/** Mental Math Sprint's best round over all levels, kept in this browser only. */
export function MentalMathRecord() {
  const t = useT();
  const raw = useSyncExternalStore(subscribeStorage, readBest, () => "{}");
  let best = 0;
  try {
    best = Math.max(0, ...Object.values(JSON.parse(raw) as Record<string, number>).filter((n) => typeof n === "number"));
  } catch {
    best = 0;
  }
  return <span className="absolute left-2.5 top-2 font-mono text-[11px] text-[#9be15d]">{best > 0 ? t("arcade.recordShort", { n: best }) : t("arcade.newGame")}</span>;
}
