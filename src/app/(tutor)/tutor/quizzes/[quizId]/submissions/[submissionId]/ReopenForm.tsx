"use client";

import { useState, useTransition } from "react";
import { cancelReopen, reopenSubmission } from "@/lib/actions/quizzes";
import { useT } from "@/lib/i18n/client";

/**
 * Lets the tutor reopen a handed-in timed test with its answers and the time
 * that was left, e.g. when the session ended before the test did.
 */
export function ReopenForm({
  submissionId,
  timeLimitMinutes,
  timeUsedSeconds,
  reopenedMinutesLeft,
  otherAttemptInProgress,
}: {
  submissionId: string;
  timeLimitMinutes: number;
  timeUsedSeconds: number | null;
  /** Minutes left on a reopen the student hasn't handed in yet, else null. */
  reopenedMinutesLeft: number | null;
  otherAttemptInProgress: boolean;
}) {
  const t = useT();
  const [pending, startTransition] = useTransition();
  const usedMinutes = timeUsedSeconds !== null ? Math.ceil(timeUsedSeconds / 60) : null;
  const [minutes, setMinutes] = useState(
    String(usedMinutes !== null ? Math.max(1, timeLimitMinutes - usedMinutes) : timeLimitMinutes)
  );

  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h2 className="mb-1 font-medium">{t("reopen.title")}</h2>
      <p className="mb-3 text-sm text-ink-muted">{t("reopen.help")}</p>

      {reopenedMinutesLeft !== null ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="min-w-0 text-sm text-success-ink">{t("reopen.open", { minutes: reopenedMinutesLeft })}</p>
          <button
            type="button"
            disabled={pending}
            onClick={() => startTransition(() => cancelReopen(submissionId))}
            className="rounded-md border border-line-strong px-3 py-1.5 text-sm hover:bg-surface-muted disabled:opacity-50"
          >
            {t("reopen.cancel")}
          </button>
        </div>
      ) : otherAttemptInProgress ? (
        <p className="text-sm text-ink-subtle">{t("reopen.inProgress")}</p>
      ) : (
        <>
          <p className="mb-3 text-xs text-ink-subtle">
            {usedMinutes !== null
              ? t("reopen.usedHint", { used: Math.min(usedMinutes, timeLimitMinutes), limit: timeLimitMinutes })
              : t("reopen.unknownHint", { limit: timeLimitMinutes })}
          </p>
          <label className="mb-1 block text-xs font-medium text-ink-subtle" htmlFor="reopen-minutes">
            {t("reopen.minutesLeft")}
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id="reopen-minutes"
              type="number"
              min={1}
              max={timeLimitMinutes}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-32 rounded-md border border-line-strong px-3 py-2 text-sm focus:border-focus focus:outline-none"
            />
            <button
              type="button"
              disabled={pending || !(Number(minutes) >= 1)}
              onClick={() => startTransition(() => reopenSubmission(submissionId, Number(minutes)))}
              className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-50"
            >
              {t("reopen.button")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
