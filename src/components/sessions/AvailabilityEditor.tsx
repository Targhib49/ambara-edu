"use client";

import { useActionState } from "react";
import {
  addAvailability,
  deleteAvailability,
  setAvailabilityActive,
  type AvailabilityState,
} from "@/lib/actions/availability";
import { formatMinuteOfDay, WEEKDAY_LABELS } from "@/lib/scheduling";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { weekdayKey } from "@/lib/sessions/format";
import { useT } from "@/lib/i18n/client";

const inputCls =
  "rounded-md border border-line-strong bg-surface px-3 py-2 text-sm focus:border-focus focus:outline-none";

export type AvailabilityRow = {
  id: string;
  weekday: number;
  startMinute: number;
  durationMinutes: number;
  active: boolean;
};

export function AvailabilityEditor({ windows }: { windows: AvailabilityRow[] }) {
  const t = useT();
  const [state, formAction] = useActionState<AvailabilityState, FormData>(addAvailability, {});

  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <h2 className="font-medium text-ink">{t("availability.title")}</h2>
      <p className="mt-1 text-sm text-ink-subtle">{t("availability.hint")}</p>

      {windows.length > 0 && (
        <ul className="mt-4 divide-y divide-line-soft rounded-lg border border-line">
          {windows.map((w) => (
            <li key={w.id} className="flex flex-wrap items-center gap-3 px-4 py-2.5">
              <span className={`min-w-0 flex-1 text-sm ${w.active ? "text-ink" : "text-ink-faint"}`}>
                <span className="font-medium">{t(weekdayKey(w.weekday))}</span>{" "}
                {formatMinuteOfDay(w.startMinute)}–
                {formatMinuteOfDay(w.startMinute + w.durationMinutes)}
                <span className="text-ink-faint"> · {t("count.minutes", { n: w.durationMinutes })}</span>
              </span>
              {!w.active && (
                <span className="rounded-full bg-surface-sunken px-2 py-0.5 text-xs text-ink-subtle">{t("availability.closed")}</span>
              )}
              <form action={setAvailabilityActive.bind(null, w.id, !w.active)}>
                <SubmitButton
                  pendingLabel="…"
                  className="text-xs text-ink-subtle hover:text-ink hover:underline disabled:opacity-50"
                >
                  {w.active ? t("availability.close") : t("availability.reopen")}
                </SubmitButton>
              </form>
              <form action={deleteAvailability.bind(null, w.id)}>
                <SubmitButton
                  pendingLabel="…"
                  className="text-xs text-danger hover:underline disabled:opacity-50"
                >
                  {t("action.delete")}
                </SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}

      <form action={formAction} className="mt-4 flex flex-wrap items-end gap-3">
        <label className="text-xs text-ink-subtle">
          {t("schedule.day")}
          <select name="weekday" defaultValue="1" className={`mt-1 block ${inputCls}`}>
            {WEEKDAY_LABELS.map((label, i) => (
              <option key={label} value={i}>
                {t(weekdayKey(i))}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs text-ink-subtle">
          {t("availability.starts")}
          <input type="time" name="startTime" defaultValue="16:00" required className={`mt-1 block ${inputCls}`} />
        </label>
        <label className="text-xs text-ink-subtle">
          {t("availability.minutes")}
          <input
            type="number"
            name="durationMinutes"
            defaultValue={60}
            min={15}
            step={15}
            required
            className={`mt-1 block w-24 ${inputCls}`}
          />
        </label>
        <SubmitButton
          pendingLabel={t("action.adding")}
          className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-50"
        >
          {t("availability.addWindow")}
        </SubmitButton>
      </form>

      {state.error && <p className="mt-2 text-sm text-danger">{state.error}</p>}
      {state.success && <p className="mt-2 text-sm text-success-ink">{state.success}</p>}
    </section>
  );
}
