import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import { JoinSyllabusButton, RequestAccessForm, WithdrawRequestButton } from "./explore-ui";

export type OpenRequest = { id: string; status: "PENDING" | "AWAITING_PAYMENT" | "DECLINED"; reply: string; invoiceId: string | null };

/**
 * How a student gets into a syllabus they're not in yet: join it, or ask for
 * it — with where their request stands. Shared by the Explore list and the
 * preview a not-yet-enrolled student sees when opening one of its courses.
 */
export async function SyllabusAccess({
  syllabus,
  request,
  price,
}: {
  syllabus: { id: string; access: "OPEN" | "REQUEST" };
  request: OpenRequest | undefined;
  price: string | null;
}) {
  const t = await getT();
  if (syllabus.access === "OPEN") return <JoinSyllabusButton syllabusId={syllabus.id} />;
  return (
    <span className="flex min-w-0 flex-col items-start gap-1.5">
      {request?.status === "PENDING" && <span className="text-xs text-warning-ink">{t("syllabus.pending")}</span>}
      {request?.status === "AWAITING_PAYMENT" && (
        <span className="text-xs text-warning-ink">
          {t("syllabus.awaitingPayment")} — {t("syllabus.awaitingPaymentHint")}{" "}
          {request.invoiceId && (
            <Link href={`/billing/${request.invoiceId}`} className="font-medium text-brand-ink hover:underline">
              {t("studentBilling.title")} →
            </Link>
          )}
        </span>
      )}
      {request?.status === "DECLINED" && (
        <span className="text-xs text-ink-subtle">
          {t("syllabus.declined")}
          {request.reply && ` — ${request.reply}`}
        </span>
      )}
      {request?.status === "PENDING" ? (
        <WithdrawRequestButton requestId={request.id} />
      ) : request?.status === "AWAITING_PAYMENT" ? null : (
        <RequestAccessForm syllabusId={syllabus.id} price={price} />
      )}
    </span>
  );
}
