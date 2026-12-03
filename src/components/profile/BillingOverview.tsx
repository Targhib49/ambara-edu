import Link from "next/link";
import { db } from "@/lib/db";
import { cardCls } from "@/components/ui/styles";
import { getLanguage, getT } from "@/lib/i18n/server";
import { formatIDR } from "@/lib/billing/money";
import { INVOICE_STATUS_BADGE, LATE_BADGE, invoiceStatusKey, invoiceTotal, isLate, isOwed, paidTotal } from "@/lib/billing/invoice";
import { currentMonth, dateLabel, monthInstants, monthLabel, parseMonth, todayDate } from "@/lib/billing/period";
import { planOn } from "@/lib/billing/plan";
import { creditTotal, sessionCredit } from "@/lib/billing/credit";
import { describePlan } from "@/lib/billing/text";

/** What a student owes, what's arranged, and what's paid. */
export async function loadBilling(studentId: string, viewer: "student" | "tutor") {
  const month = parseMonth(currentMonth())!;
  const { from, before } = monthInstants(month.year, month.month);
  const [invoices, plans, credits, monthSessions] = await Promise.all([
    db.invoice.findMany({
      // Drafts are the tutor's working copies; the student only sees what was sent.
      where: { studentId, ...(viewer === "student" ? { status: { not: "DRAFT" as const } } : {}) },
      orderBy: { periodStart: "desc" },
      include: { items: { orderBy: { order: "asc" } }, payments: { orderBy: { paidOn: "asc" } } },
    }),
    db.billingPlan.findMany({
      where: { studentId },
      orderBy: { startsOn: "asc" },
      include: { course: { select: { title: true } } },
    }),
    sessionCredit(studentId),
    db.session.findMany({
      where: { studentId, status: "COMPLETED", startTime: { gte: from, lt: before } },
      select: { courseId: true },
    }),
  ]);
  const owed = invoices
    .filter((i) => isOwed(i.status))
    .reduce((sum, i) => sum + Math.max(0, invoiceTotal(i.items) - paidTotal(i.payments)), 0);
  // One arrangement per subject: the latest that has started.
  const today = todayDate();
  const current = [...new Set(plans.map((p) => p.courseId))].flatMap((courseId) => {
    const plan = planOn(plans.filter((p) => p.courseId === courseId), today);
    return plan ? [plan] : [];
  });
  // Sessions done this month against each plan: its own subject, or for the
  // catch-all plan, every subject without a plan of its own.
  const ownSubjects = new Set(current.map((p) => p.courseId).filter(Boolean));
  const usedThisMonth = (courseId: string | null) =>
    monthSessions.filter((x) => (courseId ? x.courseId === courseId : !x.courseId || !ownSubjects.has(x.courseId))).length;
  const withUse = current.map((p) => ({ ...p, usedThisMonth: usedThisMonth(p.courseId) }));
  const open = invoices.filter((i) => isOwed(i.status) && invoiceTotal(i.items) - paidTotal(i.payments) > 0);
  const nextDue = open
    .map((i) => i.dueOn)
    .filter((d): d is Date => d !== null)
    .sort((a, b) => a.getTime() - b.getTime())[0] ?? null;
  return { invoices, plans: withUse, credits, owed, open, nextDue, today };
}

const owedCard = "flex flex-col gap-1.5 rounded-[24px] border border-warning-line bg-warning-wash p-5 sm:p-6";
const plainCard = "flex flex-col gap-1.5 rounded-[24px] border border-line bg-surface p-5 sm:p-6";
const cardLabel = "text-xs font-bold uppercase tracking-[0.08em]";

/**
 * The billing picture for one student, the same for both sides: the tutor's
 * copy also lists drafts and links into the invoice editor.
 */
export async function BillingOverview({ studentId, viewer }: { studentId: string; viewer: "student" | "tutor" }) {
  const t = await getT();
  const language = await getLanguage();
  const { invoices, plans, credits, owed, open, nextDue, today } = await loadBilling(studentId, viewer);
  const external = plans.find((p) => p.kind === "EXTERNAL");
  const invoiceHref = (id: string) => (viewer === "tutor" ? `/tutor/billing/${id}` : `/billing/${id}`);

  return (
    <div className="space-y-4">
      {viewer === "student" && external && (
        <p className="rounded-card border border-line bg-surface p-4 text-sm text-ink-muted">
          {t("studentBilling.external", { payer: external.payer || t("billing.kind.EXTERNAL") })}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <section className={plainCard}>
          <h2 className={`${cardLabel} text-ink-muted`}>{viewer === "student" ? t("profile.yourPlan") : t("billing.plan")}</h2>
          {plans.length === 0 ? (
            <p className="text-sm text-ink-subtle">{t("profile.noPlan")}</p>
          ) : (
            plans.map((p) => (
              <div key={p.id} className="space-y-1">
                <p className="font-display text-lg font-extrabold text-ink">{describePlan(t, language, p)}</p>
                <p className="text-sm text-ink-muted">{p.course?.title ?? t("billing.plan.anySubject")}</p>
                {p.kind === "MONTHLY" && p.includedSessions ? (
                  <div className="flex items-center gap-2.5 pt-1">
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-sunken">
                      <span
                        className="block h-full rounded-full bg-brand"
                        style={{ width: `${Math.min(100, Math.round((p.usedThisMonth / p.includedSessions) * 100))}%` }}
                      />
                    </span>
                    <span className="shrink-0 text-[13px] tabular-nums text-ink-soft">
                      {t("profile.planUsed", { used: p.usedThisMonth, of: p.includedSessions })}
                    </span>
                  </div>
                ) : null}
              </div>
            ))
          )}
        </section>
        <section className={owed > 0 ? owedCard : plainCard}>
          <h2 className={`${cardLabel} ${owed > 0 ? "text-warning-ink" : "text-ink-muted"}`}>{t("studentBilling.owed")}</h2>
          <p className="font-display text-[26px] font-extrabold tabular-nums text-ink">
            {formatIDR(owed, language)}
          </p>
          <p className={`text-sm ${owed > 0 ? "text-warning-ink" : "text-ink-muted"}`}>
            {owed === 0
              ? t("studentBilling.settled")
              : nextDue
                ? t("profile.owedMeta", { n: open.length, date: dateLabel(nextDue, language) })
                : t("profile.owedMetaNoDue", { n: open.length })}
          </p>
        </section>
      </div>

      {credits.length > 0 && (
        <div className="rounded-[24px] border border-brand-line bg-brand-soft/60 p-5">
          <p className="font-semibold text-brand-ink">{t("studentBilling.credit", { n: creditTotal(credits) })}</p>
          <p className="mt-0.5 text-sm text-brand-ink/80">
            {credits
              .map((c) => (c.subject ? t("billing.owesSubject", { subject: c.subject, n: c.sessions }) : t("billing.owes", { n: c.sessions })))
              .join(" · ")}
          </p>
          {viewer === "student" && (
            <>
              <p className="mt-1 text-sm text-brand-ink/80">{t("studentBilling.creditHint")}</p>
              <Link href="/profile?tab=sessions" className="mt-1 inline-block text-sm font-semibold text-brand-ink hover:underline">
                {t("studentBilling.book")}
              </Link>
            </>
          )}
        </div>
      )}

      {invoices.length === 0 ? (
        <p className={`${cardCls} p-6 text-center text-sm text-ink-subtle`}>{viewer === "tutor" ? t("profile.noInvoices") : t("studentBilling.none")}</p>
      ) : (
        <ul className="overflow-hidden rounded-[22px] border border-line bg-surface">
          {invoices.map((invoice) => {
            const total = invoiceTotal(invoice.items);
            const remaining = total - paidTotal(invoice.payments);
            const late = isLate(invoice.status, invoice.dueOn, today);
            const label = late
              ? t("invoice.status.LATE")
              : viewer === "student" && invoice.status === "SENT"
                ? t("studentBilling.status.SENT")
                : t(invoiceStatusKey(invoice.status));
            return (
              <li key={invoice.id} className="border-b border-line-soft last:border-b-0">
                <Link href={invoiceHref(invoice.id)} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 hover:bg-surface-muted">
                  <span className="min-w-0 flex-[1_1_160px]">
                    <span className="block font-semibold text-ink">{monthLabel(invoice.periodStart, language)}</span>
                    <span className="block truncate font-mono text-xs text-ink-subtle">
                      {invoice.number}
                      {invoice.dueOn && ` · ${t("invoice.due", { date: dateLabel(invoice.dueOn, language) })}`}
                    </span>
                  </span>
                  <span className="shrink-0 text-right tabular-nums">
                    <span className="block text-ink">{formatIDR(total, language)}</span>
                    {remaining > 0 && invoice.status === "SENT" && remaining !== total && (
                      <span className="block text-xs text-warning-ink">
                        {t("invoice.remaining")}: {formatIDR(remaining, language)}
                      </span>
                    )}
                  </span>
                  <span
                    className={`inline-flex h-[26px] shrink-0 items-center rounded-full px-2.5 text-xs font-semibold ${
                      late ? LATE_BADGE : viewer === "student" && invoice.status === "SENT" ? "bg-warning-soft text-warning-ink" : INVOICE_STATUS_BADGE[invoice.status]
                    }`}
                  >
                    {label}
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-brand-ink">{t("billing.cta.view")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
