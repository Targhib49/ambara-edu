"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { completeSession, tutorRespondToReschedule } from "@/lib/actions/sessions";
import { useT } from "@/lib/i18n/client";

export type RowAction =
  | { kind: "close"; sessionId: string }
  | { kind: "accept"; sessionId: string }
  | { kind: "link"; href: string; label: string; primary?: boolean };

/**
 * The action that settles a to-do, right on its row: close a finished session,
 * accept a student's new time, or jump to the page that handles the rest.
 */
export function HomeRowAction({ action, moreHref }: { action: RowAction; moreHref: string }) {
  const t = useT();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = (fn: () => Promise<unknown>) =>
    start(async () => {
      setError(null);
      const result = (await fn()) as { error?: string } | undefined;
      if (result && result.error) setError(result.error);
      else router.refresh();
    });

  const primary = "inline-flex h-9 items-center rounded-[9px] px-3.5 text-sm font-semibold disabled:opacity-50";
  const secondary = "inline-flex h-9 items-center rounded-[9px] border border-line-strong bg-surface px-3 text-sm font-semibold text-ink-soft hover:bg-surface-muted";

  if (action.kind === "link") {
    return (
      <Link href={action.href} className={action.primary ? `${primary} bg-brand text-white hover:bg-brand-hover` : secondary}>
        {action.label}
      </Link>
    );
  }
  return (
    <span className="flex flex-wrap items-center gap-2">
      {action.kind === "close" ? (
        <button
          type="button"
          disabled={pending}
          onClick={() => run(() => completeSession(action.sessionId, { attendance: "ATTENDED", notes: "" }))}
          className={`${primary} bg-success-soft text-success-ink hover:brightness-95`}
        >
          {pending ? t("action.saving") : t("home.action.done")}
        </button>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => run(() => tutorRespondToReschedule(action.sessionId, "accept"))}
          className={`${primary} bg-brand text-white hover:bg-brand-hover`}
        >
          {pending ? t("action.saving") : t("home.action.accept")}
        </button>
      )}
      <Link href={moreHref} className={secondary}>
        {action.kind === "close" ? t("home.action.otherOutcome") : t("home.action.proposeOther")}
      </Link>
      {error && <span className="w-full text-xs text-danger-ink">{error}</span>}
    </span>
  );
}
