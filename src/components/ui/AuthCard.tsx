import type { ReactNode } from "react";
import { LanguageToggle } from "./LanguageToggle";
import { Wordmark } from "./StudentSidebar";

/**
 * The frame for the small signed-out pages (join, reset, forgot): logo and
 * language switch above one card. Callers wrap it in a LanguageProvider.
 */
export function AuthCard({ children }: { children: ReactNode }) {
  return (
    <main className="student-theme flex min-h-screen flex-1 flex-col items-center bg-canvas px-4 py-10 text-ink sm:py-16">
      <div className="w-full max-w-[420px]">
        <div className="mb-6 flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19 12 5l8 14" />
                <path d="M7.5 13.5h9" />
              </svg>
            </span>
            <Wordmark />
          </span>
          <LanguageToggle />
        </div>
        <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-8">{children}</div>
      </div>
    </main>
  );
}
