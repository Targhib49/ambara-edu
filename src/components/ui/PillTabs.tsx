import Link from "next/link";

export type PillTab = { key: string; label: string; href: string; count?: number };

/**
 * The profile-style tab bar: a white strip of pills, the current one dark.
 * Each tab is a link, so the page stays server-rendered and shareable.
 */
export function PillTabs({ tabs, active, label }: { tabs: PillTab[]; active: string; label: string }) {
  return (
    <nav aria-label={label} className="-mx-4 flex overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-1.5 rounded-2xl border border-line bg-surface p-1.5">
        {tabs.map((tab) => {
          const on = tab.key === active;
          return (
            <Link
              key={tab.key}
              href={tab.href}
              scroll={false}
              aria-current={on ? "page" : undefined}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[11px] px-4 font-semibold ${on ? "bg-ink text-white" : "text-ink-soft hover:bg-surface-muted"}`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${on ? "bg-white/20 text-white" : "bg-surface-sunken text-ink-subtle"}`}>
                  {tab.count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
