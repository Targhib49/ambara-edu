import Link from "next/link";
import { db } from "@/lib/db";
import { isPlaceholderEmail } from "@/lib/students/placeholder";
import { requireTutor } from "@/lib/auth";
import { PageHeader, PageTabs } from "@/components/ui/PageHeader";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { btnSecondary } from "@/components/ui/styles";
import { getLanguage, getT } from "@/lib/i18n/server";
import { localeFor } from "@/lib/i18n/messages";
import { nowMs } from "@/lib/sessions/format";
import { studentOptions } from "@/lib/students/options";
import { courseOptions } from "@/lib/courses/options";
import { formatIDR } from "@/lib/billing/money";
import { planCharges, planOn } from "@/lib/billing/plan";
import { describePlan } from "@/lib/billing/text";
import { invoiceTotal, isLate, isOwed, outstanding, paidTotal } from "@/lib/billing/invoice";
import { currentMonth, dateInputValue, dateLabel, monthDates, monthInstants, monthLabel, parseMonth, todayDate } from "@/lib/billing/period";
import {
  BillingPlanForm,
  BillingStudentsTable,
  InvoicesTable,
  NewInvoiceForm,
  PaymentsTable,
  type BillingRow,
  type InvoiceRow,
  type MonthState,
  type PaymentRow,
} from "./billing-ui";

const TABS = ["students", "invoices", "payments"] as const;
type TabKey = (typeof TABS)[number];

/** Sessions that count toward a month: anything still going ahead or done. */
const COUNTED = ["CONFIRMED", "COMPLETED", "RESCHEDULE_REQUESTED_BY_STUDENT", "RESCHEDULE_REQUESTED_BY_TUTOR"] as const;

/**
 * Where the money lives. The month at a glance on top — what's waiting to be
 * paid, what last month brought in, and the sessions still to close out
 * (they're the usual reason a month looks emptier than it was) — then the
 * students, the invoices or the payments, one tab at a time.
 */
export default async function TutorBillingPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireTutor();
  const { tab: tabParam } = await searchParams;
  const tab: TabKey = (TABS as readonly string[]).includes(tabParam ?? "") ? (tabParam as TabKey) : "students";
  const t = await getT();
  const language = await getLanguage();
  const today = todayDate();
  const now = new Date(nowMs());

  const month = currentMonth();
  const { year, month: m } = parseMonth(month)!;
  const thisPeriod = monthDates(year, m).start;
  const lastPeriod = monthDates(m === 1 ? year - 1 : year, m === 1 ? 12 : m - 1).start;
  const { from, before } = monthInstants(year, m);

  const [students, invoices, payments, options, courses] = await Promise.all([
    db.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        email: true,
        billingPlans: { orderBy: { startsOn: "asc" }, include: { course: { select: { title: true } } } },
        sessionsAsStudent: {
          where: {
            OR: [
              { startTime: { gte: from, lt: before }, status: { in: [...COUNTED] } },
              { status: "CONFIRMED", startTime: { lt: now } },
            ],
          },
          select: { status: true, startTime: true },
        },
      },
    }),
    db.invoice.findMany({
      orderBy: [{ periodStart: "desc" }, { number: "desc" }],
      select: {
        id: true,
        number: true,
        studentId: true,
        periodStart: true,
        status: true,
        dueOn: true,
        student: { select: { name: true } },
        items: true,
        payments: { select: { amount: true } },
      },
    }),
    db.payment.findMany({
      orderBy: { paidOn: "desc" },
      select: {
        id: true,
        amount: true,
        paidOn: true,
        method: true,
        invoice: { select: { id: true, number: true, student: { select: { name: true } } } },
      },
    }),
    studentOptions(),
    courseOptions(),
  ]);

  const describe = (plan: Parameters<typeof describePlan>[2]) => describePlan(t, language, plan);
  const inMonth = (d: Date) => d.getTime() >= from.getTime() && d.getTime() < before.getTime();

  const rows: BillingRow[] = students.map((s) => {
    // One arrangement per subject, each the latest that has started.
    const subjects = [...new Set(s.billingPlans.map((p) => p.courseId))];
    const inForce = subjects.flatMap((courseId) => {
      const plan = planOn(s.billingPlans.filter((p) => p.courseId === courseId), today);
      return plan ? [plan] : [];
    });
    const mine = invoices.filter((i) => i.studentId === s.id);
    const owed = mine.filter((i) => isOwed(i.status)).reduce((sum, i) => sum + Math.max(0, outstanding(i.items, i.payments)), 0);

    const counted = s.sessionsAsStudent.filter((x) => inMonth(x.startTime));
    const monthDone = counted.filter((x) => x.status === "COMPLETED").length;
    const allowance = inForce.reduce((n, p) => n + (p.kind === "MONTHLY" ? (p.includedSessions ?? 0) : 0), 0);
    const monthOf = Math.max(allowance, counted.length) || null;

    const thisMonth = mine.filter((i) => i.periodStart.getTime() === thisPeriod.getTime());
    const invoice = thisMonth.find((i) => i.status !== "VOID") ?? thisMonth[0];
    const monthState: MonthState = invoice
      ? isLate(invoice.status, invoice.dueOn, today)
        ? "LATE"
        : invoice.status
      : inForce.length === 0 || inForce.some((p) => planCharges(p.kind))
        ? "NONE"
        : "NOT_CHARGED";

    return {
      id: s.id,
      name: s.name,
      email: isPlaceholderEmail(s.email) ? "" : s.email,
      plans: inForce.map((p) => ({ subject: p.course?.title ?? t("billing.plan.anySubject"), label: describe(p) })),
      monthDone,
      monthOf,
      unmarked: s.sessionsAsStudent.filter((x) => x.status === "CONFIRMED" && x.startTime.getTime() < now.getTime()).length,
      outstanding: owed,
      monthInvoiceId: invoice?.id ?? null,
      monthState,
    };
  });

  const invoiceRows: InvoiceRow[] = invoices.map((i) => ({
    id: i.id,
    number: i.number,
    studentName: i.student.name,
    periodLabel: monthLabel(i.periodStart, language),
    status: i.status,
    late: isLate(i.status, i.dueOn, today),
    total: invoiceTotal(i.items),
    outstanding: invoiceTotal(i.items) - paidTotal(i.payments),
  }));

  const paymentRows: PaymentRow[] = payments.map((p) => ({
    id: p.id,
    paidOn: dateInputValue(p.paidOn),
    paidOnLabel: dateLabel(p.paidOn, language),
    studentName: p.invoice.student.name,
    invoiceId: p.invoice.id,
    invoiceNumber: p.invoice.number,
    method: p.method,
    amount: p.amount,
  }));

  // The three numbers on top.
  const waiting = invoices.filter((i) => isOwed(i.status) && outstanding(i.items, i.payments) > 0);
  const totalOwed = rows.reduce((sum, r) => sum + r.outstanding, 0);
  const lateCount = waiting.filter((i) => isLate(i.status, i.dueOn, today)).length;
  const last = invoices.filter((i) => i.periodStart.getTime() === lastPeriod.getTime() && i.status !== "VOID");
  const lastPaid = last.reduce((sum, i) => sum + paidTotal(i.payments), 0);
  const unmarkedTotal = rows.reduce((sum, r) => sum + r.unmarked, 0);

  const monthFull = monthLabel(thisPeriod, language);
  const monthOnly = new Intl.DateTimeFormat(localeFor(language), { month: "long", timeZone: "UTC" });
  const monthName = monthOnly.format(thisPeriod);
  const lastMonthName = monthOnly.format(lastPeriod);

  const tile = "flex flex-col gap-1 rounded-card border p-5 shadow-sm";
  const tileLabel = "text-xs font-bold uppercase tracking-wide";
  const tileValue = "font-display text-2xl font-extrabold tabular-nums";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader
        crumbs={[{ label: t("nav.home"), href: "/tutor" }, { label: t("billing.title") }]}
        title={t("billing.title")}
        meta={t("billing.meta", { month: monthFull })}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/tutor/sessions/subjects" className={btnSecondary}>
              {t("subjects.link")}
            </Link>
            <SlideOverButton label={t("billing.plan.set")} title={t("billing.plan.set")} variant="secondary" icon="none">
              <BillingPlanForm students={options} courses={courses} defaultDate={dateInputValue(today)} />
            </SlideOverButton>
            <SlideOverButton label={t("billing.newInvoiceThisMonth")} title={t("billing.newInvoice")}>
              <NewInvoiceForm students={options} defaultMonth={month} />
            </SlideOverButton>
          </div>
        }
      />

      <div className="grid gap-3 md:grid-cols-3">
        <div className={`${tile} ${totalOwed > 0 ? "border-warning-line bg-warning-wash" : "border-line bg-surface"}`}>
          <span className={`${tileLabel} ${totalOwed > 0 ? "text-warning-ink" : "text-ink-subtle"}`}>{t("billing.outstanding")}</span>
          <span className={`${tileValue} ${totalOwed > 0 ? "text-warning-ink" : "text-ink"}`}>
            {totalOwed > 0 ? formatIDR(totalOwed, language) : t("billing.allSettled")}
          </span>
          <span className="text-sm text-ink-muted">
            {waiting.length > 0 ? t("billing.tile.unpaidMeta", { n: waiting.length, late: lateCount }) : t("billing.tile.unpaidNone")}
          </span>
        </div>
        <div className={`${tile} border-line bg-surface`}>
          <span className={`${tileLabel} text-ink-subtle`}>{t("billing.tile.paidIn", { month: lastMonthName })}</span>
          <span className={`${tileValue} text-ink`}>{formatIDR(lastPaid, language)}</span>
          <span className="text-sm text-ink-muted">
            {t("billing.tile.paidMeta", { paid: last.filter((i) => i.status === "PAID").length, total: last.length })}
          </span>
        </div>
        <div className={`${tile} border-line bg-surface`}>
          <span className={`${tileLabel} text-ink-subtle`}>{t("billing.tile.unclosed")}</span>
          <span className={`${tileValue} ${unmarkedTotal > 0 ? "text-warning-ink" : "text-ink"}`}>{unmarkedTotal}</span>
          {unmarkedTotal > 0 ? (
            <Link href="/tutor/sessions" className="text-sm font-semibold text-brand-ink hover:underline">
              {t("billing.tile.unclosedLink")}
            </Link>
          ) : (
            <span className="text-sm text-ink-muted">{t("billing.tile.allClosed")}</span>
          )}
        </div>
      </div>

      <PageTabs
        active={tab}
        tabs={[
          { key: "students", label: t("billing.tab.students"), href: "/tutor/billing", count: rows.length },
          { key: "invoices", label: t("billing.tab.invoices"), href: "/tutor/billing?tab=invoices", count: invoiceRows.length },
          { key: "payments", label: t("billing.tab.payments"), href: "/tutor/billing?tab=payments", count: paymentRows.length },
        ]}
      />

      {tab === "students" && (
        <BillingStudentsTable rows={rows} courses={courses} month={month} monthName={monthName} today={dateInputValue(today)} />
      )}
      {tab === "invoices" && <InvoicesTable rows={invoiceRows} />}
      {tab === "payments" && <PaymentsTable rows={paymentRows} />}
    </div>
  );
}
