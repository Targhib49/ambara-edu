"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useT } from "@/lib/i18n/client";

/**
 * Full-screen focus mode for answering: covers the sidebar and top bar so the
 * only things on screen are the questions and a way out. Used by every quiz
 * player once the student has pressed Mulai.
 */
export function FocusShell({
  title,
  subtitle,
  exitHref,
  right,
  progress,
  children,
}: {
  title: string;
  subtitle?: string;
  exitHref: string;
  right?: React.ReactNode;
  /** 0–100, drawn as a thin bar under the header. */
  progress?: number | null;
  children: React.ReactNode;
}) {
  const t = useT();
  // The page behind shouldn't scroll while the cover is up.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <div className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-canvas" role="dialog" aria-modal="true" aria-label={title}>
      <header className="sticky top-0 z-10 border-b border-line bg-surface">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-2 py-2.5 sm:px-6">
          <Link
            href={exitHref}
            className="inline-flex h-11 items-center gap-2 rounded-control px-3 font-semibold text-ink-soft hover:bg-surface-muted"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
            <span className="hidden sm:inline">{t("focus.exit")}</span>
          </Link>
          <div className="flex min-w-0 flex-[1_1_180px] flex-col">
            <span className="truncate font-semibold text-ink">{title}</span>
            {subtitle && <span className="truncate text-[13px] text-ink-subtle">{subtitle}</span>}
          </div>
          {right}
        </div>
        {progress !== undefined && progress !== null && (
          <div className="h-1 bg-surface-sunken">
            <div className="h-full bg-brand transition-[width]" style={{ width: `${progress}%` }} />
          </div>
        )}
      </header>
      <div className="flex flex-1 justify-center px-4 py-7 sm:py-10">{children}</div>
    </div>
  );
}
