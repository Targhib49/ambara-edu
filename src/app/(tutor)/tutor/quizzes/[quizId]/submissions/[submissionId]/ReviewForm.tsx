"use client";

import { useState, useTransition } from "react";
import { reviewSubmission } from "@/lib/actions/quizzes";
import { useT } from "@/lib/i18n/client";
import type { SubmissionStatus } from "@/generated/prisma/enums";

export function ReviewForm({
  submissionId,
  autoScore,
  totalPoints,
  manualScore,
  feedback,
  status,
}: {
  submissionId: string;
  autoScore: number;
  totalPoints: number;
  manualScore: number | null;
  feedback: string;
  status: SubmissionStatus;
}) {
  const t = useT();
  const [pending, startTransition] = useTransition();
  const [score, setScore] = useState(String(manualScore ?? ""));
  const [note, setNote] = useState(feedback);
  const [saved, setSaved] = useState(false);

  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h2 className="mb-3 font-medium">{t("review.title")}</h2>
      <p className="mb-3 text-sm text-ink-muted">
        {t("reviewForm.autoSoFar", { score: autoScore, total: totalPoints })}
        {status === "REVIEWED" && ` ${t("reviewForm.alreadyReviewed")}`}
      </p>
      <label className="mb-1 block text-xs font-medium text-ink-subtle">
        {t("reviewForm.additionalPoints")}
      </label>
      <input
        type="number"
        value={score}
        onChange={(e) => {
          setScore(e.target.value);
          setSaved(false);
        }}
        min={0}
        step="any"
        className="w-32 rounded-md border border-line-strong px-3 py-2 text-sm focus:border-focus focus:outline-none"
      />
      <label className="mb-1 mt-3 block text-xs font-medium text-ink-subtle">{t("review.feedback")}</label>
      <textarea
        value={note}
        onChange={(e) => {
          setNote(e.target.value);
          setSaved(false);
        }}
        rows={3}
        className="w-full rounded-md border border-line-strong px-3 py-2 text-sm focus:border-focus focus:outline-none"
      />
      <button
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await reviewSubmission(submissionId, Number(score) || 0, note);
            setSaved(true);
          })
        }
        className="mt-3 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-50"
      >
        {pending ? t("action.saving") : saved ? t("qEditor.saved") : t("review.save")}
      </button>
    </div>
  );
}
