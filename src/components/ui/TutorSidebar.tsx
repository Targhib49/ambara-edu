"use client";

import Link from "next/link";
import { LinkPendingIndicator } from "@/components/ui/LinkPendingIndicator";
import { usePathname } from "next/navigation";
import { createCollapsibleStore } from "@/lib/ui/collapsibleStore";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import { mobileNav } from "@/lib/ui/mobileNavStore";
import { initialsFor } from "@/lib/ui/palette";
import { Wordmark } from "@/components/ui/StudentSidebar";
import type { TutorNavBadges } from "@/lib/tutor/navBadges";
import { BeakerIcon, GridIcon, HomeIcon, BookIcon, ClipboardIcon, CalendarIcon, UsersIcon, ReceiptIcon, ChevronLeftIcon, CloseIcon } from "@/components/ui/icons";

const { useOpen, setOpen } = createCollapsibleStore("lms:tutorNavOpen");

type Item = { href: string; label: MessageKey; icon: typeof HomeIcon; exact: boolean; badge?: keyof TutorNavBadges };

// Grouped by the job at hand, so the list still reads at a glance as it grows.
const GROUPS: { label: MessageKey | null; items: Item[] }[] = [
  { label: null, items: [{ href: "/tutor", label: "nav.home", icon: HomeIcon, exact: true }] },
  {
    label: "nav.group.teaching",
    items: [
      { href: "/tutor/sessions", label: "nav.sessions", icon: CalendarIcon, exact: false, badge: "sessions" },
      { href: "/tutor/students", label: "nav.students", icon: UsersIcon, exact: false },
    ],
  },
  {
    label: "nav.group.material",
    items: [
      { href: "/tutor/courses", label: "nav.courses", icon: BookIcon, exact: false },
      { href: "/tutor/quizzes", label: "nav.quizzes", icon: ClipboardIcon, exact: false, badge: "quizzes" },
      { href: "/tutor/syllabi", label: "syllabus.title", icon: GridIcon, exact: false },
    ],
  },
  { label: "nav.group.business", items: [{ href: "/tutor/billing", label: "nav.billing", icon: ReceiptIcon, exact: false }] },
  { label: "nav.group.other", items: [{ href: "/tutor/playground", label: "nav.playground", icon: BeakerIcon, exact: false }] },
];

function NavLinks({
  pathname,
  showLabels,
  badges,
  onLinkClick,
}: {
  pathname: string;
  showLabels: boolean;
  badges: TutorNavBadges;
  onLinkClick?: () => void;
}) {
  const t = useT();
  return (
    <nav aria-label={t("nav.main")} className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-3 py-2">
      {GROUPS.map((group, gi) => (
        <div key={gi} className="flex flex-col gap-0.5">
          {group.label && showLabels && (
            <span className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-ink-subtle">{t(group.label)}</span>
          )}
          {group.items.map(({ href, label, icon: Icon, exact, badge }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            const text = t(label);
            const count = badge ? badges[badge] : 0;
            return (
              <Link
                key={href}
                href={href}
                title={text}
                onClick={onLinkClick}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-10 items-center gap-3 rounded-control px-3 text-sm ${
                  active ? "bg-brand-soft font-semibold text-brand-ink" : "text-ink-soft hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {showLabels && <span className="flex-1 truncate">{text}</span>}
                {count > 0 &&
                  (showLabels ? (
                    <span className="min-w-[22px] rounded-full bg-[#fff1e0] px-1.5 text-center text-xs font-bold leading-[22px] text-[#a24a07]">
                      {count}
                    </span>
                  ) : (
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#f08a24]" aria-label={String(count)} />
                  ))}
                {showLabels && <LinkPendingIndicator />}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function ProfileChip({ name, showLabels, onClick }: { name: string; showLabels: boolean; onClick?: () => void }) {
  const t = useT();
  return (
    <Link href="/tutor/profile" onClick={onClick} className="mx-3 mb-3 flex items-center gap-2.5 rounded-control bg-canvas p-2.5 hover:bg-surface-sunken">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">{initialsFor(name)}</span>
      {showLabels && (
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-ink">{name}</span>
          <span className="text-xs text-ink-subtle">{t("nav.tutorProfile")}</span>
        </span>
      )}
    </Link>
  );
}

export function TutorSidebar({ name, badges }: { name: string; badges: TutorNavBadges }) {
  const t = useT();
  const pathname = usePathname();
  const open = useOpen();
  const mobileOpen = mobileNav.useOpen();

  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 lg:flex ${
          open ? "w-60" : "w-[72px]"
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 px-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-brand text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 19 12 5l8 14" />
              <path d="M7.5 13.5h9" />
            </svg>
          </span>
          {open && (
            <span className="flex flex-col">
              <Wordmark />
              <span className="text-[11px] text-ink-subtle">{t("nav.tutorSpace")}</span>
            </span>
          )}
        </div>
        <NavLinks pathname={pathname} showLabels={open} badges={badges} />
        <ProfileChip name={name} showLabels={open} />
        <button
          onClick={() => setOpen(!open)}
          aria-label={t(open ? "nav.collapseSidebar" : "nav.expandSidebar")}
          className="flex h-10 items-center justify-center border-t border-line text-ink-subtle hover:bg-surface-muted hover:text-ink"
        >
          <ChevronLeftIcon className={`h-4 w-4 transition-transform ${open ? "" : "rotate-180"}`} />
        </button>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label={t("nav.closeMenu")} onClick={() => mobileNav.setOpen(false)} className="absolute inset-0 bg-black/30" />
          <aside className="relative flex h-full w-72 flex-col bg-surface">
            <div className="flex h-16 items-center justify-between gap-2 px-5">
              <Wordmark />
              <button
                onClick={() => mobileNav.setOpen(false)}
                aria-label={t("nav.closeMenu")}
                className="flex h-11 w-11 items-center justify-center rounded-control text-ink-subtle hover:bg-surface-muted"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <NavLinks pathname={pathname} showLabels badges={badges} onLinkClick={() => mobileNav.setOpen(false)} />
            <ProfileChip name={name} showLabels onClick={() => mobileNav.setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
