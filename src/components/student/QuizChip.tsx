import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import { isGradedStyle, quizStyleKey } from "@/lib/quiz/styles";
import type { OutlineQuiz } from "@/lib/student/courseOutline";

/** One quiz under a lesson: "Pemanasan ✓", "Uji pemahaman · 18/20" or "… · belum". */
export async function QuizChip({ quiz }: { quiz: OutlineQuiz }) {
  const t = await getT();
  const name = t(quizStyleKey(quiz.style));
  const graded = isGradedStyle(quiz.style);
  const label = !quiz.done
    ? `${name} · ${t("outline.notYet")}`
    : quiz.pending
      ? `${name} · ${t("outline.waitingMark")}`
      : graded && quiz.earned !== null
        ? `${name} · ${formatPoints(quiz.earned)}/${formatPoints(quiz.possible)}`
        : `${name} ✓`;
  return (
    <Link
      href={`/quizzes/${quiz.id}`}
      title={quiz.title}
      className={`inline-flex min-h-7 items-center rounded-lg px-2.5 text-xs font-semibold hover:brightness-95 ${
        !quiz.done
          ? "border border-dashed border-line-strong text-ink-muted"
          : graded
            ? "bg-surface-sunken text-ink"
            : "bg-[#e2f5e9] text-[#157a3c]"
      }`}
    >
      {label}
    </Link>
  );
}

function formatPoints(n: number) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
