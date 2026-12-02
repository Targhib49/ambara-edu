import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { Wordmark } from "@/components/ui/StudentSidebar";
import { getLanguage, getT } from "@/lib/i18n/server";
import { formatIDR } from "@/lib/billing/money";
import { invoiceTotal, isLate, paidTotal } from "@/lib/billing/invoice";
import { dateInputValue, dateLabel, monthLabel, todayDate } from "@/lib/billing/period";
import { invoiceText } from "@/lib/billing/text";
import { StateChip } from "../billing-ui";
import {
  AddItemForm,
  CopyInvoiceButton,
  DeletePaymentButton,
  InvoiceActions,
  InvoiceDetailsForm,
  RecordPaymentForm,
  RemoveItemButton,
} from "./InvoiceEditor";
import { requireUuids } from "@/lib/params";

const panel = "flex flex-col gap-3 rounded-card border border-line bg-surface p-5 shadow-sm";

/**
 * One invoice, laid out like the paper the family gets, with everything the
 * tutor does to it — send, add a line, record a payment — in the panel beside
 * it. A paid or void invoice is left read-only: the record of what was charged.
 */
export default async function InvoicePage({ params }: { params: Promise<{ invoiceId: string }> }) {
  const tutor = await requireTutor();
  const { invoiceId } = await params;
  requireUuids(invoiceId);
  const t = await getT();
  const language = await getLanguage();

  const invoice = await db.invoice.findUnique({
    where: { id: invoiceId },
    include: {
      student: { select: { id: true, name: true, email: true } },
      items: { orderBy: { order: "asc" } },
      payments: { orderBy: { paidOn: "asc" } },
      allowances: { include: { course: { select: { title: true } } } },
    },
  });
  if (!invoice) notFound();

  const total = invoiceTotal(invoice.items);
  const paid = paidTotal(invoice.payments);
  const remaining = total - paid;
  const editable = invoice.status === "DRAFT" || invoice.status === "SENT";
  const late = isLate(invoice.status, invoice.dueOn, todayDate());
  const state = late ? "LATE" : invoice.status;
  const month = monthLabel(invoice.periodStart, language);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <Breadcrumbs
        items={[
          { label: t("nav.home"), href: "/tutor" },
          { label: t("billing.title"), href: "/tutor/billing" },
          { label: `${invoice.student.name} · ${month}` },
        ]}
      />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Reads like the paper the family gets. */}
        <article className="flex min-w-0 flex-col gap-6 rounded-card border border-line bg-surface p-6 shadow-sm sm:p-9">
          <div className="flex flex-wrap justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xl">
                <Wordmark />
              </span>
              <span className="text-sm text-ink-muted">{t("invoice.from", { name: tutor.name })}</span>
            </div>
            <div className="flex flex-col gap-1 sm:text-right">
              <h1 className="font-display text-2xl font-extrabold text-ink">{t("invoice.heading", { month })}</h1>
              <span className="text-sm text-ink-muted">
                {invoice.dueOn
                  ? t("invoice.numberDue", { number: invoice.number, date: dateLabel(invoice.dueOn, language) })
                  : t("invoice.numberOnly", { number: invoice.number })}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-ink-muted">{t("invoice.for")}</span>
            <Link href={`/tutor/students/${invoice.student.id}?tab=billing`} className="text-base font-bold text-ink hover:text-brand-ink">
              {invoice.student.name}
            </Link>
          </div>

          <table className="w-full text-sm tabular-nums">
            <thead>
              <tr className="border-b border-line text-left text-xs text-ink-muted">
                <th className="py-2.5 font-semibold">{t("invoice.description")}</th>
                <th className="py-2.5 text-right font-semibold">{t("invoice.lineTotal")}</th>
                {editable && <th className="w-8" />}
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="border-b border-line-soft">
                  <td className="py-3 pr-4 text-ink">
                    {item.description}
                    {item.quantity !== 1 && (
                      <span className="block text-xs text-ink-muted">
                        {item.quantity} × {formatIDR(item.unitAmount, language)}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap py-3 text-right text-ink">{formatIDR(item.quantity * item.unitAmount, language)}</td>
                  {editable && (
                    <td className="py-3 pl-1 text-right">
                      <RemoveItemButton itemId={item.id} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td className="pt-4 font-bold text-ink">{t("invoice.total")}</td>
                <td className="whitespace-nowrap pt-4 text-right font-display text-2xl font-extrabold text-ink">{formatIDR(total, language)}</td>
                {editable && <td />}
              </tr>
              {paid > 0 && (
                <>
                  <tr>
                    <td className="pt-2 text-ink-muted">{t("invoice.paid")}</td>
                    <td className="pt-2 text-right text-success-ink">{formatIDR(paid, language)}</td>
                    {editable && <td />}
                  </tr>
                  <tr>
                    <td className="pt-1 text-ink-muted">{t("invoice.remaining")}</td>
                    <td className={`pt-1 text-right font-semibold ${remaining > 0 ? "text-warning-ink" : "text-success-ink"}`}>
                      {formatIDR(remaining, language)}
                    </td>
                    {editable && <td />}
                  </tr>
                </>
              )}
            </tfoot>
          </table>

          {invoice.allowances.length > 0 && (
            <div className="space-y-1 text-sm">
              <p className="text-xs font-semibold text-ink-muted">{t("invoice.sessionsUsed")}</p>
              {invoice.allowances.map((a) => (
                <p key={a.id} className="text-ink-soft">
                  <span className="font-medium text-ink">{a.course?.title ?? t("billing.plan.anySubject")}</span>{" "}
                  {t("billing.carry.used", { used: a.used + a.carryIn, granted: a.granted })}
                  {a.carryIn > 0 && ` · ${t("billing.carry.in", { n: a.carryIn })}`}
                  {a.carryOut > 0 && ` · ${t("billing.carry.out", { n: a.carryOut })}`}
                  {a.carryOut < 0 && ` · ${t("billing.carry.owed", { n: -a.carryOut })}`}
                </p>
              ))}
            </div>
          )}

          {invoice.note && <p className="whitespace-pre-line rounded-control bg-brand-soft/60 px-4 py-3 text-sm text-ink-soft">{invoice.note}</p>}
        </article>

        <aside className="flex flex-col gap-3">
          <section className={panel}>
            <span className="self-start">
              <StateChip state={state} />
            </span>
            <p className="text-sm text-ink-muted">{t(`invoice.statusHint.${state}`)}</p>
            <InvoiceActions invoiceId={invoice.id} number={invoice.number} status={invoice.status} />
            <CopyInvoiceButton
              text={invoiceText(
                {
                  number: invoice.number,
                  studentName: invoice.student.name,
                  periodLabel: month,
                  dueLabel: invoice.dueOn ? dateLabel(invoice.dueOn, language) : null,
                  items: invoice.items,
                  paid,
                  note: invoice.note,
                },
                language
              )}
            />
            {editable && (
              <>
                <SlideOverButton label={t("invoice.addItem")} title={t("invoice.addItem")} variant="secondary" icon="none" fullWidth>
                  <AddItemForm invoiceId={invoice.id} />
                </SlideOverButton>
                <SlideOverButton label={t("invoice.editDetails")} title={t("invoice.editDetails")} variant="secondary" icon="none" fullWidth>
                  <InvoiceDetailsForm
                    invoiceId={invoice.id}
                    note={invoice.note}
                    dueOn={invoice.dueOn ? dateInputValue(invoice.dueOn) : ""}
                  />
                </SlideOverButton>
              </>
            )}
          </section>

          <section className={panel}>
            <h2 className="font-display text-base font-bold text-ink">{t("invoice.payments")}</h2>
            {invoice.payments.length === 0 ? (
              <p className="text-sm text-ink-muted">{t("invoice.noPayments")}</p>
            ) : (
              <ul className="divide-y divide-line-soft">
                {invoice.payments.map((p) => (
                  <li key={p.id} className="flex items-center gap-2 py-2 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold tabular-nums text-ink">{formatIDR(p.amount, language)}</span>
                      <span className="block text-xs text-ink-subtle">
                        {dateLabel(p.paidOn, language)}
                        {p.method && ` · ${p.method}`}
                      </span>
                    </span>
                    {invoice.status !== "VOID" && <DeletePaymentButton paymentId={p.id} amount={p.amount} />}
                  </li>
                ))}
              </ul>
            )}
            {invoice.status !== "VOID" && (
              <span className="self-start">
                <SlideOverButton label={t("invoice.recordPayment")} title={t("invoice.recordPayment")} variant="small" icon="none">
                  <RecordPaymentForm invoiceId={invoice.id} remaining={remaining} today={dateInputValue(todayDate())} />
                </SlideOverButton>
              </span>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
