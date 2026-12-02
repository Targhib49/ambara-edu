"use client";

import Link from "next/link";
import { LinkPendingIndicator } from "@/components/ui/LinkPendingIndicator";
import { usePathname } from "next/navigation";
import { createCollapsibleStore } from "@/lib/ui/collapsibleStore";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import { mobileNav } from "@/lib/ui/mobileNavStore";
import { initialsFor } from "@/lib/ui/palette";
import { BeakerIcon, BookIcon, GridIcon, ChevronLeftIcon, HomeIcon, CloseIcon } from "@/components/ui/icons";

const { useOpen, setOpen } = createCollapsibleStore("lms:studentNavOpen");

// Four places: quizzes live with their course or in the Playground's Arena
// latihan, so neither needs its own entry any more.
const NAV_ITEMS = [
  { href: "/dashboard", label: "nav.dashboard" as MessageKey, icon: HomeIcon, also: [] as string[] },
  { href: "/courses", label: "nav.myCourses" as MessageKey, icon: BookIcon, also: ["/quizzes"] },
  { href: "/explore", label: "nav.explore" as MessageKey, icon: GridIcon, also: ["/syllabus"] },
  { href: "/playground", label: "nav.playground" as MessageKey, icon: BeakerIcon, also: [] as string[] },
] as const;

/** "AmbaraEdu" in two tones: the name in ink, "Edu" in the brand blue. */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="font-display text-lg font-extrabold tracking-tight text-ink">
      {compact ? (
        <>
          A<span className="text-brand">E</span>
        </>
      ) : (
        <>
          Ambara<span className="text-brand">Edu</span>
        </>
      )}
    </span>
  );
}

function isActive(pathname: string, href: string, also: readonly string[]) {
  return [href, ...also].some((h) => pathname === h || pathname.startsWith(`${h}/`));
}

function NavLinks({
  pathname,
  showLabels,
  onLinkClick,
}: {
  pathname: string;
  showLabels: boolean;
  onLinkClick?: () => void;
}) {
  const t = useT();
  return (
    <nav aria-label={t("nav.main")} className="flex flex-1 flex-col gap-1 px-3 py-2">
      {NAV_ITEMS.map(({ href, label, icon: Icon, also }) => {
        const active = isActive(pathname, href, also);
        const text = t(label);
        return (
          <Link
            key={href}
            href={href}
            title={text}
            onClick={onLinkClick}
            aria-current={active ? "page" : undefined}
            className={`flex h-11 items-center gap-3 rounded-control px-3.5 text-sm ${
              active ? "bg-brand-soft font-semibold text-brand-ink" : "text-ink-soft hover:bg-surface-muted hover:text-ink"
            }`}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {showLabels && <span className="truncate">{text}</span>}
            {showLabels && <LinkPendingIndicator className="ml-auto" />}
          </Link>
        );
      })}
    </nav>
  );
}

function ProfileChip({ name, showLabels, onClick }: { name: string; showLabels: boolean; onClick?: () => void }) {
  const t = useT();
  return (
    <Link
      href="/profile"
      onClick={onClick}
      className="mx-3 mb-3 flex items-center gap-2.5 rounded-control bg-canvas p-2.5 hover:bg-surface-sunken"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ffe2cc] text-xs font-semibold text-[#8a3a06]">
        {initialsFor(name)}
      </span>
      {showLabels && (
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-ink">{name}</span>
          <span className="text-xs text-ink-subtle">{t("nav.seeProfile")}</span>
        </span>
      )}
    </Link>
  );
}

// Mirrors TutorSidebar's behaviour (collapse, mobile drawer) in the student
// side's lighter look.
export function StudentSidebar({ name }: { name: string }) {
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
          {open && <Wordmark />}
        </div>
        <NavLinks pathname={pathname} showLabels={open} />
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
          <button
            aria-label={t("nav.closeMenu")}
            onClick={() => mobileNav.setOpen(false)}
            className="absolute inset-0 bg-black/30"
          />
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
            <NavLinks pathname={pathname} showLabels onLinkClick={() => mobileNav.setOpen(false)} />
            <ProfileChip name={name} showLabels onClick={() => mobileNav.setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
