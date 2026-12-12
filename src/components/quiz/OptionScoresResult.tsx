import { MathText } from "@/components/quiz/MathText";
import { getT } from "@/lib/i18n/server";
import { correctAnswerSchemas, responseSchemas } from "@/lib/quiz/schema";
import { OPTION_LETTERS } from "@/lib/quiz/letters";

/**
 * After a graded-options question (CPNS TKP): every response with what it
 * scores, best first, and the student's pick marked. Listed by text, not
 * letter, because a shuffled try-out showed the options under other letters.
 */
export async function OptionScoresResult({
  options,
  correctAnswer,
  response,
}: {
  options: string[];
  correctAnswer: unknown;
  response: unknown;
}) {
  const answer = correctAnswerSchemas.MULTIPLE_CHOICE.safeParse(correctAnswer);
  if (!answer.success || !answer.data.scores) return null;
  const scores = answer.data.scores;
  const picked = responseSchemas.MULTIPLE_CHOICE.safeParse(response);
  const pickedLetter = picked.success ? picked.data.letter : null;
  const t = await getT();
  const rows = options
    .map((text, i) => ({ text, letter: OPTION_LETTERS[i], score: scores[OPTION_LETTERS[i]] ?? 0 }))
    .sort((a, b) => b.score - a.score);
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold text-ink-subtle">{t("quiz.optionScores")}</p>
      <ul className="space-y-1">
        {rows.map((row) => (
          <li
            key={row.letter}
            className={`flex items-start gap-2 rounded-md px-2 py-1 text-sm ${
              row.letter === pickedLetter ? "bg-brand-soft text-brand-ink" : "text-ink-soft"
            }`}
          >
            <span className="w-6 shrink-0 font-bold tabular-nums">{row.score}</span>
            <span className="min-w-0 flex-1">
              <MathText text={row.text} />
              {row.letter === pickedLetter && <span className="ml-1 text-xs font-semibold">({t("quiz.yourPick")})</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
