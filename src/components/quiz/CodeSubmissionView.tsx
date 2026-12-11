import { parseCorrectAnswer, parseResponse } from "@/lib/quiz/schema";
import { getT } from "@/lib/i18n/server";

/**
 * Read-only rendering of a submitted CODE answer: the student's code plus the
 * stored per-test-case results. Server component — used on both the student
 * results page and the tutor review page.
 */
export async function CodeSubmissionView({
  correctAnswer,
  response,
}: {
  correctAnswer: unknown;
  response: unknown;
}) {
  const t = await getT();
  let parsed: { code: string; testResults: { passed: boolean; actualOutput: string }[]; unavailable: boolean };
  try {
    parsed = parseResponse("CODE", response);
  } catch {
    return <p className="text-sm text-ink-subtle">{t("quiz.noAnswer")}</p>;
  }
  const testCases = (() => {
    try {
      return parseCorrectAnswer("CODE", correctAnswer).testCases;
    } catch {
      return [];
    }
  })();

  const passedCount = parsed.testResults.filter((r) => r.passed).length;

  return (
    <div className="space-y-2">
      <pre className="overflow-x-auto rounded-md bg-zinc-900 px-4 py-3 text-xs leading-relaxed text-zinc-100">
        {parsed.code || t("code.noCode")}
      </pre>
      {testCases.length > 0 && (
        <div className="rounded-md border border-line">
          <p className="border-b border-line bg-surface-muted px-3 py-1.5 text-xs font-medium text-ink-muted">
            {t("code.testsSummary", { passed: passedCount, total: testCases.length })}
            {parsed.unavailable ? t("code.runUnavailable") : parsed.testResults.length === 0 && t("code.beforeRunner")}
          </p>
          {parsed.testResults.slice(0, testCases.length).map((r, i) => (
            <div key={i} className="flex items-start gap-3 border-b border-line-soft px-3 py-2 text-xs last:border-b-0">
              <span
                className={`mt-0.5 rounded-full px-2 py-0.5 font-medium ${
                  r.passed ? "bg-success-soft text-success-ink" : "bg-danger-soft text-danger-ink"
                }`}
              >
                {r.passed ? "✓" : "✗"}
              </span>
              <div className="min-w-0 flex-1 space-y-0.5 font-mono">
                {testCases[i].call && <p className="truncate text-ink-subtle">{t("code.callLabel", { value: testCases[i].call! })}</p>}
                {testCases[i].input && (
                  <p className="truncate text-ink-subtle">{t("code.inputLabel", { value: testCases[i].input })}</p>
                )}
                <p className="truncate text-ink-subtle">{t("code.expectedLabel", { value: testCases[i].expectedOutput })}</p>
                <p className={`truncate ${r.passed ? "text-ink-soft" : "text-danger"}`}>
                  {t("code.gotLabel", { value: r.actualOutput.trim() || t("code.noOutput") })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
