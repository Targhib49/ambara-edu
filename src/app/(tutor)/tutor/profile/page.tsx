import Link from "next/link";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import type { Translate } from "@/lib/i18n/translate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AccountDetailsForm, ChangePasswordForm } from "@/components/ui/ProfileForms";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { ensureCalendarToken } from "@/lib/actions/booking";
import { feedUrlFor } from "@/lib/sessions/feedUrl";
import { formatMinuteOfDay } from "@/lib/scheduling";
import { initialsFor } from "@/lib/ui/palette";
import { nowMs } from "@/lib/sessions/format";
import { CopyLinkButton } from "./CopyLinkButton";

const panel = "flex flex-col gap-3 rounded-[22px] border border-line bg-surface p-[22px]";
const DAY_MS = 24 * 60 * 60 * 1000;

export default async function TutorProfilePage() {
  const tutor = await requireTutor();
  const t = await getT();

  const [studentCount, courseCount, windows, recent, token] = await Promise.all([
    db.user.count({ where: { role: "STUDENT" } }),
    db.course.count({ where: { status: { not: "ARCHIVED" } } }),
    db.availability.findMany({ where: { tutorId: tutor.id, active: true }, select: { weekday: true, startMinute: true, durationMinutes: true } }),
    // What the sessions have actually been about lately.
    db.session.findMany({
      where: { tutorId: tutor.id, courseId: { not: null }, status: { not: "CANCELLED" }, startTime: { gte: new Date(nowMs() - 90 * DAY_MS) } },
      distinct: ["courseId"],
      select: { course: { select: { title: true, subject: true } } },
    }),
    ensureCalendarToken(),
  ]);
  const feedUrl = await feedUrlFor(token);
  const subjects = [...new Set(recent.map((s) => s.course?.subject?.trim() || s.course?.title).filter((x): x is string => !!x))].sort();
  const hours = availabilitySummary(windows, t);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-[18px] px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <Breadcrumbs items={[{ label: t("nav.home"), href: "/tutor" }, { label: t("profile.title") }]} />

      <section className="flex flex-wrap items-center gap-[18px] rounded-[24px] bg-brand-soft px-6 py-[22px]">
        <span className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border-4 border-surface bg-ink font-display text-[22px] font-extrabold text-white">
          {initialsFor(tutor.name)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h1 className="truncate font-display text-[26px] font-extrabold text-ink">{tutor.name}</h1>
          <span className="text-ink-soft">{t("tutorProfile.meta", { students: studentCount, courses: courseCount })}</span>
        </div>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-2">
        <AccountDetailsForm
          name={tutor.name}
          email={tutor.email}
          withLanguage
          title={t("tutorProfile.account")}
          nameLabel={t("tutorProfile.displayName")}
          emailLabel={t("tutorProfile.signInEmail")}
        />

        <div className="flex flex-col gap-4">
          <section className={panel}>
            <h2 className="font-display text-[17px] font-bold text-ink">{t("tutorProfile.teaching")}</h2>
            <Row label={t("tutorProfile.hours")}>
              <Link href="/tutor/sessions?tab=availability" className="text-right font-semibold text-brand-ink hover:underline">
                {hours ?? t("tutorProfile.setHours")} →
              </Link>
            </Row>
            <Row label={t("tutorProfile.feed")}>
              <CopyLinkButton url={feedUrl} label={t("tutorProfile.copyLink")} copiedLabel={t("calendarFeed.copied")} />
            </Row>
            <Row label={t("tutorProfile.subjects")}>
              <span className="text-right text-ink-muted">{subjects.length > 0 ? subjects.join(", ") : t("tutorProfile.noSubjects")}</span>
            </Row>
          </section>

          <section className={panel}>
            <h2 className="font-display text-[17px] font-bold text-ink">{t("tutorProfile.security")}</h2>
            <div>
              <SlideOverButton variant="secondary" icon="none" label={t("profile.changePassword")} title={t("profile.changePassword")}>
                <ChangePasswordForm bare />
              </SlideOverButton>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="shrink-0 text-ink">{label}</span>
      {children}
    </div>
  );
}

/**
 * "Sen–Sab, 14:00–20:00": the days the tutor takes bookings and the span of
 * hours across them. Runs of three or more days in a row collapse to a range.
 */
function availabilitySummary(windows: { weekday: number; startMinute: number; durationMinutes: number }[], t: Translate) {
  if (windows.length === 0) return null;
  // Monday first, the way the week reads in Indonesia.
  const order = (d: number) => (d + 6) % 7;
  const days = [...new Set(windows.map((w) => w.weekday))].sort((a, b) => order(a) - order(b));
  const runs: number[][] = [];
  for (const d of days) {
    const last = runs.at(-1);
    if (last && order(d) === order(last.at(-1)!) + 1) last.push(d);
    else runs.push([d]);
  }
  const short = (d: number) => t(`weekdayShort.${d}` as MessageKey);
  const dayText = runs
    .map((r) => (r.length >= 3 ? `${short(r[0])}–${short(r.at(-1)!)}` : r.map(short).join(", ")))
    .join(", ");
  const start = Math.min(...windows.map((w) => w.startMinute));
  const end = Math.max(...windows.map((w) => w.startMinute + w.durationMinutes));
  return `${dayText}, ${formatMinuteOfDay(start)}–${formatMinuteOfDay(end)}`;
}
