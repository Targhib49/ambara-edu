"use client";

import { AccountMenu } from "@/components/ui/AccountMenu";
import { mobileNav } from "@/lib/ui/mobileNavStore";
import { MenuIcon } from "@/components/ui/icons";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useT } from "@/lib/i18n/client";

export function TutorTopBar({ userName, email }: { userName: string; email: string }) {
  const t = useT();
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface px-3 sm:px-6 lg:border-b-0 lg:bg-transparent">
      <button
        onClick={() => mobileNav.setOpen(true)}
        aria-label={t("nav.openMenu")}
        className="text-ink-subtle hover:text-ink lg:hidden"
      >
        <MenuIcon className="h-6 w-6" />
      </button>
      {/* ml-auto, not justify-between: the hamburger is hidden from lg up, and
          with one child left justify-between parks it against the left edge. */}
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <LanguageToggle />
        <AccountMenu name={userName} email={email} subtitle={t("account.roleTutor")} profileHref="/tutor/profile" />
      </div>
    </header>
  );
}
