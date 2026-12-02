"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Combobox, type ComboOption } from "@/components/ui/Combobox";
import { SlideOverButton, useSlideOver } from "@/components/ui/SlideOver";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { btnPrimary, hintCls, inputCls, labelCls } from "@/components/ui/styles";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { createInvoice, setBillingPlan, type BillingResult } from "@/lib/actions/billing";
import { BILLING_KINDS, billingKindKey } from "@/lib/billing/plan";
import { INVOICE_STATUS_BADGE, LATE_BADGE, invoiceStatusKey } from "@/lib/billing/invoice";
import { formatIDR } from "@/lib/billing/money";
import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/translate";
import type { MessageKey } from "@/lib/i18n/messages";
import type { BillingKind, InvoiceStatus } from "@/generated/prisma/enums";

/** Where this month's invoice stands, as the per-student table shows it. */
export type MonthState = InvoiceStatus | "LATE" | "NONE" | "NOT_CHARGED";

export type BillingRow = {
  id: string;
  name: string;
  email: string;
  /** Server-formatted: every arrangement in force today, one per subject. */
  plans: { subject: string; label: string }[];
  /** Sessions this month marked done. */
  monthDone: number;
  /** What monthDone is out of: the monthly allowance, else what's scheduled. Null when there's neither. */
  monthOf: number | null;
  /** Sessions in the past still sitting at confirmed — they can't be invoiced until closed out. */
  unmarked: number;
  outstanding: number;
  monthInvoiceId: string | null;
  monthState: MonthState;
};

export type InvoiceRow = {
  id: string;
  number: string;
  studentName: string;
  periodLabel: string;
  status: InvoiceStatus;
  late: boolean;
  total: number;
  outstanding: number;
};

export type PaymentRow = {
  id: string;
  /** "2026-12-01", for sorting and the date filter. */
  paidOn: string;
  paidOnLabel: string;
  studentName: string;
  invoiceId: string;
  invoiceNumber: string;
  method: string;
  amount: number;
};

const STATE_BADGE: Record<MonthState, string> = {
  ...INVOICE_STATUS_BADGE,
  LATE: LATE_BADGE,
  NONE: "border border-line-strong bg-surface text-ink-muted",
  NOT_CHARGED: "bg-surface-sunken text-ink-subtle",
};

const stateLabel = (t: Translate, state: MonthState) =>
  state === "NONE" ? t("billing.state.none") : state === "NOT_CHARGED" ? t("billing.state.notCharged") : t(`invoice.status.${state}` as MessageKey);

export function StateChip({ state }: { state: MonthState }) {
  const t = useT();
  return (
    <span className={`inline-flex h-6 items-center whitespace-nowrap rounded-full px-2.5 text-xs font-semibold ${STATE_BADGE[state]}`}>
      {stateLabel(t, state)}
    </span>
  );
}

const linkCta = "inline-flex min-h-8 items-center rounded-control px-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-soft";

export function BillingStudentsTable({
  rows,
  courses,
  month,
  monthName,
  today,
}: {
  rows: BillingRow[];
  courses: ComboOption[];
  /** "2026-12", what a new invoice from a row defaults to. */
  month: string;
  /** "Desember", for the column headers. */
  monthName: string;
  today: string;
}) {
  const t = useT();
  const columns: Column<BillingRow>[] = [
    {
      key: "name",
      header: t("billing.students"),
      sort: (r) => r.name.toLowerCase(),
      text: (r) => r.name,
      className: "min-w-[180px]",
      cell: (r) => (
        <div className="flex items-center gap-3">
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(r.name)}`}>
            {initialsFor(r.name)}
          </span>
          <Link href={`/tutor/students/${r.id}?tab=billing`} className="min-w-0 truncate font-semibold text-ink hover:text-brand-ink">
            {r.name}
          </Link>
        </div>
      ),
    },
    {
      key: "plan",
      header: t("billing.col.plan"),
      sort: (r) => r.plans.map((p) => p.label).join(" "),
      text: (r) => r.plans.map((p) => `${p.subject}: ${p.label}`).join("; "),
      hideBelow: "lg",
      className: "min-w-[180px] text-sm",
      cell: (r) =>
        r.plans.length === 0 ? (
          <span className="text-ink-subtle">{t("billing.plan.none")}</span>
        ) : (
          <span className="block space-y-0.5">
            {r.plans.map((p) => (
              <span key={p.subject} className="block text-ink-soft">
                {r.plans.length > 1 && <span className="text-ink-subtle">{p.subject} · </span>}
                {p.label}
              </span>
            ))}
          </span>
        ),
    },
    {
      key: "sessions",
      header: t("billing.col.sessions", { month: monthName }),
      sort: (r) => (r.monthOf ? r.monthDone / r.monthOf : r.monthDone),
      text: (r) => (r.monthOf ? `${r.monthDone} / ${r.monthOf}` : String(r.monthDone)),
      className: "min-w-[130px] text-sm",
      cell: (r) => (
        <span className="block">
          {r.monthOf ? (
            <span className="flex items-center gap-2" title={t("billing.sessionsHint")}>
              <span className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-sunken">
                <span className="block h-full rounded-full bg-brand" style={{ width: `${Math.min(100, Math.round((r.monthDone / r.monthOf) * 100))}%` }} />
              </span>
              <span className="tabular-nums text-ink-soft">
                {r.monthDone} / {r.monthOf}
              </span>
            </span>
          ) : (
            <span className="text-ink-faint">{r.monthDone || "—"}</span>
          )}
          {r.unmarked > 0 && <span className="mt-0.5 block text-xs text-warning-ink">{t("billing.unclosedShort", { n: r.unmarked })}</span>}
        </span>
      ),
    },
    {
      key: "invoice",
      header: t("billing.col.invoice", { month: monthName }),
      sort: (r) => r.monthState,
      text: (r) => stateLabel(t, r.monthState),
      cell: (r) => <StateChip state={r.monthState} />,
    },
    {
      key: "outstanding",
      header: t("billing.outstanding"),
      align: "right",
      sort: (r) => r.outstanding,
      text: (r) => (r.outstanding > 0 ? String(r.outstanding) : ""),
      className: "whitespace-nowrap tabular-nums",
      cell: (r) =>
        r.outstanding > 0 ? (
          <span className="font-semibold text-warning-ink">{formatIDR(r.outstanding)}</span>
        ) : (
          <span className="text-ink-faint">—</span>
        ),
    },
    {
      key: "action",
      header: "",
      align: "right",
      cell: (r) =>
        r.monthInvoiceId ? (
          <Link href={`/tutor/billing/${r.monthInvoiceId}`} className={linkCta}>
            {r.monthState === "DRAFT" ? t("billing.cta.send") : t("billing.cta.view")} →
          </Link>
        ) : r.plans.length === 0 ? (
          <SlideOverButton key="plan" label={t("billing.cta.setPlan")} title={t("billing.setPlanFor", { name: r.name })} variant="small" icon="none">
            <BillingPlanForm courses={courses} studentId={r.id} defaultDate={today} />
          </SlideOverButton>
        ) : r.monthState === "NONE" ? (
          <SlideOverButton key="create" label={t("billing.cta.create")} title={t("billing.newInvoiceFor", { name: r.name })} variant="small" icon="none">
            <NewInvoiceForm studentId={r.id} defaultMonth={month} />
          </SlideOverButton>
        ) : null,
    },
  ];
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(r) => r.id}
      search={{ placeholder: t("billing.students"), of: (r) => `${r.name} ${r.email}` }}
      empty={{ title: t("billing.noStudents") }}
      exportName="billing-students"
    />
  );
}

export function InvoicesTable({ rows }: { rows: InvoiceRow[] }) {
  const t = useT();
  const columns: Column<InvoiceRow>[] = [
    {
      key: "number",
      header: t("billing.invoices"),
      sort: (r) => r.number,
      text: (r) => r.number,
      className: "min-w-[200px]",
      cell: (r) => (
        <span className="block min-w-0">
          <span className="block truncate font-semibold text-ink">{r.studentName}</span>
          <span className="block truncate font-mono text-xs text-ink-subtle">{r.number}</span>
        </span>
      ),
    },
    {
      key: "period",
      header: t("billing.month"),
      sort: (r) => r.number,
      text: (r) => r.periodLabel,
      hideBelow: "lg",
      className: "whitespace-nowrap text-sm text-ink-muted",
      cell: (r) => r.periodLabel,
    },
    {
      key: "status",
      header: t("quizList.header.status"),
      sort: (r) => (r.late ? "LATE" : r.status),
      text: (r) => (r.late ? t("invoice.status.LATE") : t(invoiceStatusKey(r.status))),
      cell: (r) => <StateChip state={r.late ? "LATE" : r.status} />,
    },
    {
      key: "total",
      header: t("invoice.total"),
      align: "right",
      sort: (r) => r.total,
      text: (r) => String(r.total),
      className: "whitespace-nowrap tabular-nums",
      cell: (r) => (
        <span className="block">
          <span className="block font-medium text-ink">{formatIDR(r.total)}</span>
          {r.outstanding > 0 && r.status !== "VOID" && r.status !== "DRAFT" && (
            <span className="block text-xs text-warning-ink">
              {t("invoice.remaining")}: {formatIDR(r.outstanding)}
            </span>
          )}
        </span>
      ),
    },
  ];
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(r) => r.id}
      rowHref={(r) => `/tutor/billing/${r.id}`}
      tabs={[
        { key: "open", label: t("invoice.status.SENT"), match: (r) => r.status === "SENT" },
        { key: "draft", label: t("invoice.status.DRAFT"), match: (r) => r.status === "DRAFT" },
        { key: "all", label: t("status.all"), match: () => true },
      ]}
      initialTab="open"
      search={{ placeholder: t("billing.invoices"), of: (r) => `${r.studentName} ${r.number}` }}
      empty={{ title: t("billing.noInvoices") }}
      exportName="invoices"
    />
  );
}

export function PaymentsTable({ rows }: { rows: PaymentRow[] }) {
  const t = useT();
  const columns: Column<PaymentRow>[] = [
    {
      key: "paidOn",
      header: t("invoice.paidOn"),
      sort: (r) => r.paidOn,
      text: (r) => r.paidOn,
      className: "whitespace-nowrap text-sm text-ink-soft",
      cell: (r) => r.paidOnLabel,
    },
    {
      key: "student",
      header: t("billing.students"),
      sort: (r) => r.studentName.toLowerCase(),
      text: (r) => r.studentName,
      className: "min-w-[160px]",
      cell: (r) => <span className="font-semibold text-ink">{r.studentName}</span>,
    },
    {
      key: "invoice",
      header: t("billing.col.invoiceNumber"),
      sort: (r) => r.invoiceNumber,
      text: (r) => r.invoiceNumber,
      hideBelow: "lg",
      className: "whitespace-nowrap font-mono text-xs text-ink-subtle",
      cell: (r) => r.invoiceNumber,
    },
    {
      key: "method",
      header: t("invoice.method"),
      sort: (r) => r.method,
      text: (r) => r.method,
      hideBelow: "lg",
      className: "text-sm text-ink-muted",
      cell: (r) => r.method || "—",
    },
    {
      key: "amount",
      header: t("invoice.amount"),
      align: "right",
      sort: (r) => r.amount,
      text: (r) => String(r.amount),
      className: "whitespace-nowrap tabular-nums",
      cell: (r) => <span className="font-semibold text-success-ink">{formatIDR(r.amount)}</span>,
    },
  ];
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(r) => r.id}
      rowHref={(r) => `/tutor/billing/${r.invoiceId}`}
      initialSort={{ key: "paidOn", dir: "desc" }}
      dateOf={(r) => r.paidOn}
      search={{ placeholder: t("billing.students"), of: (r) => `${r.studentName} ${r.invoiceNumber} ${r.method}` }}
      empty={{ title: t("invoice.noPayments") }}
      exportName="payments"
    />
  );
}

/** Creates the month's draft, then goes straight to it for checking over. */
export function NewInvoiceForm({
  students,
  studentId,
  defaultMonth,
}: {
  students?: ComboOption[];
  /** Fixed when raised from a student's own page. */
  studentId?: string;
  defaultMonth: string;
}) {
  const t = useT();
  const router = useRouter();
  // The draft is worth checking over before it goes out, so open it. Done in
  // the action rather than an effect: raised from a table row, the form is
  // gone by the time the refreshed row renders.
  const [state, action] = useActionState(async (prev: BillingResult, form: FormData) => {
    const result = await createInvoice(prev, form);
    if (result.ok && result.invoiceId) router.push(`/tutor/billing/${result.invoiceId}`);
    return result;
  }, {} as BillingResult);
  return (
    <form action={action} className="space-y-4">
      <p className={hintCls}>{t("billing.newInvoiceHint")}</p>
      {studentId ? (
        <input type="hidden" name="studentId" value={studentId} />
      ) : (
        <div>
          <label className={labelCls}>{t("billing.students")}</label>
          <Combobox name="studentId" options={students ?? []} placeholder={t("action.pickStudent")} />
        </div>
      )}
      <div>
        <label className={labelCls} htmlFor="invoice-month">
          {t("billing.month")}
        </label>
        <input id="invoice-month" name="month" type="month" defaultValue={defaultMonth} className={inputCls} />
      </div>
      {state.error && (
        <p className="rounded-md bg-danger-wash px-3 py-2 text-sm text-danger-ink">
          {state.error}
          {state.invoiceId && (
            <Link href={`/tutor/billing/${state.invoiceId}`} className="ml-2 font-medium underline">
              {t("billing.invoices")}
            </Link>
          )}
        </p>
      )}
      <SubmitButton pendingLabel={t("action.adding")} className={btnPrimary}>
        {t("billing.newInvoice")}
      </SubmitButton>
    </form>
  );
}

/** A new arrangement from a given day; the old one still prices older invoices. */
export function BillingPlanForm({
  students,
  courses,
  studentId,
  defaultDate,
}: {
  students?: ComboOption[];
  /** The subject the arrangement covers; blank means every subject. */
  courses: ComboOption[];
  studentId?: string;
  defaultDate: string;
}) {
  const t = useT();
  const [state, action] = useActionState(setBillingPlan, {} as BillingResult);
  const [kind, setKind] = useState<BillingKind>("PER_SESSION");
  const slideOver = useSlideOver();
  const done = state.ok === true;
  useEffect(() => {
    if (done) slideOver?.close();
  }, [done, slideOver]);

  return (
    <form action={action} className="space-y-4">
      {studentId ? (
        <input type="hidden" name="studentId" value={studentId} />
      ) : (
        <div>
          <label className={labelCls}>{t("billing.students")}</label>
          <Combobox name="studentId" options={students ?? []} placeholder={t("action.pickStudent")} />
        </div>
      )}

      <div>
        <label className={labelCls} htmlFor="plan-course">
          {t("billing.plan.subject")}
        </label>
        <select id="plan-course" name="courseId" defaultValue="" className={inputCls}>
          <option value="">{t("billing.plan.anySubject")}</option>
          {courses.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <p className={hintCls}>{t("billing.plan.subjectHint")}</p>
      </div>

      <fieldset>
        <legend className={labelCls}>{t("billing.plan")}</legend>
        <div className="space-y-1.5">
          {BILLING_KINDS.map((k) => (
            <label key={k} className={`flex cursor-pointer gap-2 rounded-md border p-2.5 ${kind === k ? "border-focus bg-brand-soft/50" : "border-line"}`}>
              <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="mt-0.5" />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">{t(billingKindKey(k))}</span>
                <span className="block text-xs text-ink-subtle">{t(`${billingKindKey(k)}.hint` as never)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {(kind === "PER_SESSION" || kind === "MONTHLY") && (
        <div>
          <label className={labelCls} htmlFor="plan-amount">
            {kind === "PER_SESSION" ? t("billing.plan.amountPerSession") : t("billing.plan.amountPerMonth")}
          </label>
          <input id="plan-amount" name="amount" inputMode="numeric" placeholder="150000" className={inputCls} />
        </div>
      )}

      {kind === "MONTHLY" && (
        <div>
          <label className={labelCls} htmlFor="plan-included">
            {t("billing.plan.included")}
          </label>
          <input id="plan-included" name="includedSessions" inputMode="numeric" placeholder="8" className={inputCls} />
          <p className={hintCls}>{t("billing.plan.includedHint")}</p>
        </div>
      )}

      {kind === "EXTERNAL" && (
        <div>
          <label className={labelCls} htmlFor="plan-payer">
            {t("billing.plan.payer")}
          </label>
          <input id="plan-payer" name="payer" placeholder="Superprof" className={inputCls} />
        </div>
      )}

      <div>
        <label className={labelCls} htmlFor="plan-start">
          {t("billing.plan.startsOn")}
        </label>
        <input id="plan-start" name="startsOn" type="date" defaultValue={defaultDate} className={inputCls} />
      </div>

      <div>
        <label className={labelCls} htmlFor="plan-note">
          {t("billing.plan.note")}
        </label>
        <input id="plan-note" name="note" className={inputCls} />
      </div>

      {state.error && <p className="rounded-md bg-danger-wash px-3 py-2 text-sm text-danger-ink">{state.error}</p>}
      <SubmitButton pendingLabel={t("action.adding")} className={btnPrimary}>
        {t("billing.plan.set")}
      </SubmitButton>
    </form>
  );
}
