"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CompletionMark } from "@/components/ui/CompletionMark";

export type SidebarSection = {
  title?: string;
  /** Small counter beside the section title, e.g. "2/5". */
  meta?: string;
  items: { href: string; label: string; badge?: string; done?: boolean }[];
};

export function SidebarNav({ sections }: { sections: SidebarSection[] }) {
  const pathname = usePathname();
  return (
    <nav className="space-y-5">
      {sections.map((section, i) => (
        <div key={i}>
          {section.title && (
            <p className="mb-1.5 flex items-baseline gap-2 px-3 text-xs font-semibold uppercase tracking-wide text-ink-faint">
              <span className="min-w-0 flex-1">{section.title}</span>
              {section.meta && <span className="shrink-0 font-normal">{section.meta}</span>}
            </p>
          )}
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    // Long titles are cut off; the full one shows on hover.
                    title={item.label}
                    className={`flex items-center gap-2 rounded-md border-l-2 px-3 py-2 text-sm ${
                      active
                        ? "border-brand bg-brand-soft font-medium text-brand-ink"
                        : "border-transparent text-ink-muted hover:bg-surface-sunken hover:text-ink"
                    }`}
                  >
                    {item.done !== undefined && <CompletionMark done={item.done} />}
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto shrink-0 rounded-full bg-warning-soft px-2 py-0.5 text-[10px] font-medium text-warning-ink">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
