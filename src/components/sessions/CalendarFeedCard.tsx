"use client";

import { useState } from "react";
import { regenerateCalendarToken } from "@/lib/actions/booking";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { useT } from "@/lib/i18n/client";

/**
 * `url` is built on the server from the request's own host, so there is no env
 * var to keep in sync and — unlike reading window.location during render —
 * the server and client markup agree.
 */
export function CalendarFeedCard({ url }: { url: string }) {
  const t = useT();
  const [copied, setCopied] = useState(false);

  return (
    <section>
      <p className="text-sm text-ink-subtle">{t("calendarFeed.intro")}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <code className="min-w-0 flex-1 truncate rounded-md bg-surface-muted px-3 py-2 font-mono text-xs text-ink-muted">
          {url}
        </code>
        <button
          onClick={() => {
            void navigator.clipboard.writeText(url).then(
              () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              },
              () => setCopied(false)
            );
          }}
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink-soft hover:bg-surface-muted"
        >
          {copied ? t("calendarFeed.copied") : t("calendarFeed.copy")}
        </button>
        <form action={regenerateCalendarToken}>
          <SubmitButton
            pendingLabel={t("calendarFeed.replacing")}
            className="rounded-md px-3 py-2 text-xs text-ink-subtle hover:text-ink hover:underline disabled:opacity-50"
          >
            {t("calendarFeed.replace")}
          </SubmitButton>
        </form>
      </div>
      <p className="mt-2 text-xs text-ink-faint">{t("calendarFeed.replaceNote")}</p>
    </section>
  );
}
