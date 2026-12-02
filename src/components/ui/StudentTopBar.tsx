"use client";

import { AccountMenu } from "@/components/ui/AccountMenu";
import { mobileNav } from "@/lib/ui/mobileNavStore";
import { MenuIcon } from "@/components/ui/icons";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Wordmark } from "@/components/ui/StudentSidebar";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import type { StudentGroup } from "@/generated/prisma/enums";

const GROUP_KEYS = {
  JUNIOR_HIGH: "group.JUNIOR_HIGH",
  UNDERGRAD: "group.UNDERGRAD",
  GRAD: "group.GRAD",
} as const satisfies Record<StudentGroup, MessageKey>;

// Mirrors TutorTopBar; the account menu itself is shared, so the only
// differences left are where "Profile" points and what the subtitle says.
export function StudentTopBar({
  userName,
  email,
  studentGroup,
}: {
  userName: string;
  email: string;
  studentGroup: StudentGroup | null;
}) {
  const t = useT();
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface px-3 sm:px-6 lg:border-b-0 lg:bg-transparent">
      <button
        onClick={() => mobileNav.setOpen(true)}
        aria-label={t("nav.openMenu")}
        className="flex h-11 w-11 items-center justify-center rounded-control text-ink hover:bg-surface-muted lg:hidden"
      >
        <MenuIcon className="h-6 w-6" />
      </button>
      <span className="lg:hidden">
        <Wordmark />
      </span>
      {/* ml-auto, not justify-between: the hamburger is hidden from lg up, and
          with one child left justify-between parks it against the left edge. */}
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <LanguageToggle />
        <AccountMenu
          name={userName}
          email={email}
          subtitle={studentGroup ? t(GROUP_KEYS[studentGroup]) : t("account.roleStudent")}
          profileHref="/profile"
        />
      </div>
    </header>
  );
}
