import { sameCode } from "@/lib/quiz/grading";
import { BLANK_MARK, parseCorrectAnswer, parseResponse } from "@/lib/quiz/schema";
import { getT } from "@/lib/i18n/server";

/**
 * A FILL_BLANKS or ORDER_LINES answer shown as code, the way the student
 * built it: each gap holds their filling, marked right or wrong; an ordered
 * program is shown line by line. With `withKey` (the tutor's review) the
 * right version follows.
 */
export async function CodeReadingResult({
  type,
  correctAnswer,
  response,
  withKey = false,
}: {
  type: "FILL_BLANKS" | "ORDER_LINES";
  correctAnswer: unknown;
  response: unknown;
  withKey?: boolean;
}) {
  const t = await getT();
  const pre = "overflow-x-auto whitespace-pre rounded-lg border border-line bg-surface-muted p-3 font-mono text-sm leading-7 text-ink";

  if (type === "FILL_BLANKS") {
    const key = safe(() => parseCorrectAnswer("FILL_BLANKS", correctAnswer));
    if (!key) return null;
    const given = safe(() => parseResponse("FILL_BLANKS", response))?.blanks ?? [];
    const pieces = key.code.split(BLANK_MARK);
    return (
      <div className="space-y-2">
        <p className="text-xs font-semibold text-ink-subtle">{t("answer.yourCode")}</p>
        <pre className={pre}>
          {pieces.map((piece, i) => {
            if (i === pieces.length - 1) return <span key={i}>{piece}</span>;
            const value = (given[i] ?? "").trim();
            const right = key.blanks[i]?.answers.some((a) => sameCode(a, value, key.language)) ?? false;
            return (
              <span key={i}>
                {piece}
                <mark className={`rounded px-1 ${right ? "bg-success-soft text-success-ink" : "bg-danger-soft text-danger-ink line-through"}`}>
                  {value || "___"}
                </mark>
              </span>
            );
          })}
        </pre>
        {withKey && (
          <>
            <p className="text-xs font-semibold text-ink-subtle">{t("answer.rightCode")}</p>
            <pre className={pre}>
              {pieces.map((piece, i) => (
                <span key={i}>
                  {piece}
                  {i < pieces.length - 1 && <mark className="rounded bg-success-soft px-1 text-success-ink">{key.blanks[i]?.answers[0]}</mark>}
                </span>
              ))}
            </pre>
          </>
        )}
      </div>
    );
  }

  const key = safe(() => parseCorrectAnswer("ORDER_LINES", correctAnswer));
  if (!key) return null;
  const given = safe(() => parseResponse("ORDER_LINES", response))?.lines ?? [];
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-ink-subtle">{t("answer.yourProgram")}</p>
      {given.length === 0 ? (
        <p className="text-sm text-ink-subtle">{t("quiz.noAnswer")}</p>
      ) : (
        <pre className={pre}>
          {given.map((line, i) => (
            <div key={i} className={line.trimEnd() === key.lines[i]?.trimEnd() ? "" : "bg-danger-wash"}>
              {line}
            </div>
          ))}
        </pre>
      )}
      {withKey && (
        <>
          <p className="text-xs font-semibold text-ink-subtle">{t("answer.rightCode")}</p>
          <pre className={pre}>{key.lines.join("\n")}</pre>
        </>
      )}
    </div>
  );
}

function safe<T>(fn: () => T): T | null {
  try {
    return fn();
  } catch {
    return null;
  }
}
