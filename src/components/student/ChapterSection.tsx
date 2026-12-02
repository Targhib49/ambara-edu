import Link from "next/link";
import { CompletionMark } from "@/components/ui/CompletionMark";
import { ScoreRing } from "@/components/quiz/ScoreRing";
import { submissionStatusKey } from "@/lib/quiz/format";
import { getT } from "@/lib/i18n/server";
import type { ChapterStatus, CourseItem } from "@/lib/courseItems";

/**
 * One chapter of the course outline: a collapsible section whose rows are the
 * chapter's lessons and quizzes in order.
 *
 * Uses <details>/<summary> rather than React state so collapsing needs no
 * client JavaScript and keeps working before hydration.
 */
export async function ChapterSection({
  title,
  items,
  status,
  nextItemKey,
}: {
  title: string;
  items: CourseItem[];
  status: ChapterStatus;
  nextItemKey: string | null;
}) {
  const t = await getT();
  const statusLabel = status.complete
    ? t("outline.complete")
    : status.quizzesLeft === status.itemsLeft
      ? t(status.quizzesLeft === 1 ? "outline.quizLeft" : "outline.quizzesLeft", { n: status.quizzesLeft })
      : t(status.itemsLeft === 1 ? "outline.itemLeft" : "outline.itemsLeft", { n: status.itemsLeft });
  return (
    <details open className="group border-b border-line last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
        <h2 className="min-w-0 flex-1 font-medium text-ink">{title}</h2>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            status.complete ? "bg-success-soft text-success-ink" : "bg-surface-sunken text-ink-muted"
          }`}
        >
          {statusLabel}
        </span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-open:rotate-180"
          aria-hidden
        >
          <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>

      <ul className="pb-2">
        {items.map((item) => (
          <ItemRow key={item.key} item={item} isNext={item.key === nextItemKey} />
        ))}
      </ul>
    </details>
  );
}

async function ItemRow({ item, isNext }: { item: CourseItem; isNext: boolean }) {
  const t = await getT();
  return (
    <li>
      <Link
        href={item.href}
        className={`flex items-center gap-3 px-5 py-3 transition ${
          isNext ? "bg-brand-soft/70 hover:bg-brand-soft" : "hover:bg-surface-muted"
        }`}
      >
        <CompletionMark done={item.complete} />

        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-ink">{item.title}</span>
          <span className="block truncate text-xs text-ink-subtle">
            {t(item.labelKey)}
            {item.optional && item.complete && ` · ${t("outline.practiceDone")}`}
            {item.status && ` · ${t(submissionStatusKey(item.status))}`}
            {item.projectSteps && ` · ${t("project.inProgressSteps", { n: item.projectSteps.passed, total: item.projectSteps.total })}`}
            {item.scorePct !== null &&
              ` · ${t("outline.grade")}: ${item.scorePct.toFixed(item.scorePct % 1 === 0 ? 0 : 2)}%`}
          </span>
        </span>

        {isNext ? (
          <span className="shrink-0 rounded-md bg-brand px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white">
            {t("outline.getStarted")}
          </span>
        ) : (
          item.scorePct !== null && <ScoreRing pct={item.scorePct} size={34} />
        )}
      </Link>
    </li>
  );
}
