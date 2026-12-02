"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DataTable, type Column, type Tab } from "@/components/ui/DataTable";
import { Combobox, type ComboOption } from "@/components/ui/Combobox";
import { useSlideOver } from "@/components/ui/SlideOver";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { btnPrimary, hintCls, inputCls, labelCls } from "@/components/ui/styles";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { createInvoice, setBillingPlan, type BillingResult } from "@/lib/actions/billing";
import { BILLING_KINDS, billingKindKey } from "@/lib/billing/plan";
import { INVOICE_STATUS_BADGE, invoiceStatusKey } from "@/lib/billing/invoice";
import { formatIDR } from "@/lib/billing/money";
import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/translate";
import type { BillingKind, InvoiceStatus } from "@/generated/prisma/enums";

export type BillingRow = {
  id: string;
  name: string;
  email: string;
  /** Server-formatted: every arrangement in force today, one per subject. */
  plans: { subject: string; label: string }[];
  /** Sessions marked done that no invoice covers yet. */
  uninvoiced: number;
  /** Sessions in the past still sitting at confirmed — they can't be invoiced until closed out. */
  unmarked: number;
  outstanding: number;
  /** Sessions they've paid for and not yet had, by subject. */
  owedSessions: { subject: string | null; sessions: number }[];
  lastInvoiceLabel: string | null;
};

export type InvoiceRow = {
  id: string;
  number: string;
  studentName: string;
  periodLabel: string;
  status: InvoiceStatus;
  total: number;
  outstanding: number;
};

const makeStudentColumns = (t: Translate): Column<BillingRow>[] => [
  {
    key: "name",
    header: t("billing.students"),
    sort: (r) => r.name.toLowerCase(),
    text: (r) => r.name,
    className: "min-w-[200px]",
    cell: (r) => (
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(r.name)}`}>
          {initialsFor(r.name)}
        </span>
        <span className="min-w-0">
          <Link href={`/tutor/students/${r.id}`} className="block truncate font-medium text-ink hover:text-brand-ink">
            {r.name}
          </Link>
          {r.plans.length === 0 ? (
            <span className="block truncate text-xs text-ink-subtle">{t("billing.plan.none")}</span>
          ) : (
            r.plans.map((p) => (
              <span key={p.subject} className="block truncate text-xs text-ink-subtle">
                <span className="text-ink-faint">{p.subject}:</span> {p.label}
              </span>
            ))
          )}
        </span>
      </div>
    ),
  },
  {
    key: "sessions",
    header: t("nav.sessions"),
    sort: (r) => r.uninvoiced * 100 + r.unmarked,
    text: (r) => `${r.uninvoiced} / ${r.unmarked}`,
    hideBelow: "lg",
    className: "text-xs",
    cell: (r) => (
      <span className="block space-y-0.5">
        {r.uninvoiced > 0 && <span className="block text-ink-soft">{t("billing.uninvoiced", { n: r.uninvoiced })}</span>}
        {r.unmarked > 0 && <span className="block text-warning-ink">{t("billing.unmarked", { n: r.unmarked })}</span>}
        {r.owedSessions.map((c, i) => (
          <span key={i} className="block text-brand-ink">
            {c.subject ? t("billing.owesSubject", { subject: c.subject, n: c.sessions }) : t("billing.owes", { n: c.sessions })}
          </span>
        ))}
        {r.uninvoiced === 0 && r.unmarked === 0 && r.owedSessions.length === 0 && <span className="block text-ink-faint">—</span>}
      </span>
    ),
  },
  {
    key: "lastInvoice",
    header: t("billing.lastInvoice"),
    sort: (r) => r.lastInvoiceLabel ?? "",
    text: (r) => r.lastInvoiceLabel ?? "",
    hideBelow: "xl",
    className: "whitespace-nowrap text-xs text-ink-subtle",
    cell: (r) => r.lastInvoiceLabel ?? "—",
  },
  {
    key: "outstanding",
    header: t("billing.outstanding"),
    align: "right",
    sort: (r) => r.outstanding,
    text: (r) => (r.outstanding > 0 ? String(r.outstanding) : ""),
    className: "whitespace-nowrap",
    cell: (r) =>
      r.outstanding > 0 ? (
        <span className="font-medium text-warning-ink">{formatIDR(r.outstanding)}</span>
      ) : (
        <span className="text-ink-faint">—</span>
      ),
  },
];

const makeInvoiceColumns = (t: Translate): Column<InvoiceRow>[] => [
  {
    key: "number",
    header: t("billing.invoices"),
    sort: (r) => r.number,
    text: (r) => r.number,
    className: "min-w-[200px]",
    cell: (r) => (
      <Link href={`/tutor/billing/${r.id}`} className="block min-w-0">
        <span className="block truncate font-medium text-ink">{r.studentName}</span>
        <span className="block truncate font-mono text-xs text-ink-subtle">{r.number}</span>
      </Link>
    ),
  },
  {
    key: "period",
    header: t("billing.month"),
    sort: (r) => r.periodLabel,
    text: (r) => r.periodLabel,
    hideBelow: "lg",
    className: "whitespace-nowrap text-sm text-ink-muted",
    cell: (r) => r.periodLabel,
  },
  {
    key: "status",
    header: t("quizList.header.status"),
    sort: (r) => r.status,
    text: (r) => t(invoiceStatusKey(r.status)),
    cell: (r) => (
      <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${INVOICE_STATUS_BADGE[r.status]}`}>
        {t(invoiceStatusKey(r.status))}
      </span>
    ),
  },
  {
    key: "total",
    header: t("invoice.total"),
    align: "right",
    sort: (r) => r.total,
    text: (r) => String(r.total),
    className: "whitespace-nowrap",
    cell: (r) => (
      <span className="block">
        <span className="block text-ink">{formatIDR(r.total)}</span>
        {r.outstanding > 0 && r.status !== "VOID" && (
          <span className="block text-xs text-warning-ink">{t("invoice.remaining")}: {formatIDR(r.outstanding)}</span>
        )}
      </span>
    ),
  },
];

const studentTabs = (t: Translate): Tab<BillingRow>[] => [
  { key: "all", label: t("status.all"), match: () => true },
  { key: "owing", label: t("billing.outstanding"), match: (r) => r.outstanding > 0 },
  { key: "toInvoice", label: t("billing.newInvoice"), match: (r) => r.uninvoiced > 0 },
];

export function BillingStudentsTable({ rows }: { rows: BillingRow[] }) {
  const t = useT();
  return (
    <DataTable
      rows={rows}
      columns={makeStudentColumns(t)}
      rowKey={(r) => r.id}
      tabs={studentTabs(t)}
      search={{ placeholder: t("billing.students"), of: (r) => `${r.name} ${r.email}` }}
      empty={{ title: t("billing.noStudents") }}
      exportName="billing-students"
    />
  );
}

export function InvoicesTable({ rows }: { rows: InvoiceRow[] }) {
  const t = useT();
  return (
    <DataTable
      rows={rows}
      columns={makeInvoiceColumns(t)}
      rowKey={(r) => r.id}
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
  const [state, action] = useActionState(createInvoice, {} as BillingResult);
  const router = useRouter();
  const invoiceId = state.ok ? state.invoiceId : undefined;
  // The draft is worth checking over before it goes out, so open it.
  useEffect(() => {
    if (invoiceId) router.push(`/tutor/billing/${invoiceId}`);
  }, [invoiceId, router]);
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
