"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { QuestionAnswerInput, type QuestionForForm } from "@/components/quiz/QuestionAnswerInput";
import { MathText } from "@/components/quiz/MathText";
import { checkDailyAnswer, recordDailyRun } from "@/lib/actions/daily";
import { runTestCases } from "@/lib/quiz/codeRunner";
import { useT } from "@/lib/i18n/client";

type Phase = { kind: "answering" } | { kind: "checked"; correct: boolean; explanation: string };

/**
 * The daily quiz: today's five questions, each checked on the spot. Finishing
 * records the day for the streak. Each segment of the progress bar wears the
 * colour of the course its question came from.
 */
export function DailyPlayer({
  questions,
  sources,
  barClasses,
}: {
  questions: QuestionForForm[];
  /** "Course · Chapter", one per question. */
  sources: string[];
  /** Course colour class per question, for the progress segments. */
  barClasses: string[];
}) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [response, setResponse] = useState<unknown>(undefined);
  const [phase, setPhase] = useState<Phase>({ kind: "answering" });
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const total = questions.length;
  const current = questions[index];

  function check() {
    if (!current || response === undefined) return;
    const question = current;
    startTransition(async () => {
      setError(null);
      let answer = response;
      if (question.type === "CODE") {
        const code = (response as { code?: string }).code ?? "";
        try {
          answer = { code, testResults: code.trim() ? await runTestCases(code, question.testCases, question.language, question.sql) : [] };
        } catch (err) {
          // Practice can simply be tried again, so nothing is checked.
          setError(err instanceof Error ? err.message : String(err));
          return;
        }
      }
      const result = await checkDailyAnswer(question.id, answer);
      if ("error" in result) {
        setError(result.error);
        return;
      }
      if (result.correct) setScore((n) => n + 1);
      setPhase({ kind: "checked", correct: result.correct, explanation: result.explanation });
    });
  }

  function next() {
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setResponse(undefined);
      setPhase({ kind: "answering" });
      return;
    }
    const finalScore = score;
    setDone(true);
    startTransition(async () => {
      const saved = await recordDailyRun(finalScore, total);
      if (saved.error) setError(saved.error);
    });
  }

  if (done) {
    return (
      <div className="w-full max-w-[560px] space-y-4 rounded-[28px] bg-[#fff4e3] p-8 text-center">
        <p className="font-display text-2xl font-extrabold text-ink">{t("daily.doneTitle")}</p>
        <p className="text-ink-soft">{t("daily.doneScore", { n: score, total })}</p>
        {error && <p className="text-sm text-danger-ink">{error}</p>}
        <Link href="/playground/arena" className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-semibold text-white">
          {t("daily.backToArena")}
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[720px] space-y-5">
      <ol aria-label={t("daily.progress", { n: index + 1, total })} className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
        {questions.map((q, i) => (
          <li key={q.id} className={`h-2 rounded-full ${i < index || (i === index && phase.kind === "checked") ? barClasses[i] : i === index ? `${barClasses[i]} opacity-40` : "bg-line"}`} />
        ))}
      </ol>
      <section aria-labelledby="daily-q" className="space-y-5 rounded-[28px] border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-[26px] items-center rounded-full bg-surface-sunken px-2.5 text-xs font-semibold text-ink-soft">{sources[index]}</span>
          <span className="text-[13px] text-ink-subtle">{t("daily.progress", { n: index + 1, total })}</span>
        </div>
        <div id="daily-q" className="text-lg font-semibold text-ink">
          <MathText text={current.prompt} />
        </div>
        <fieldset disabled={phase.kind !== "answering" || pending} className="contents">
          <QuestionAnswerInput key={current.id} question={current} response={response} onChange={setResponse} />
        </fieldset>
        {phase.kind === "checked" && (
          <div className={`rounded-2xl border px-4 py-3 ${phase.correct ? "border-[#bfe6cc] bg-[#edf9f1] text-[#1f4d32]" : "border-danger-line bg-danger-wash text-danger-ink"}`}>
            <p className="font-semibold">{phase.correct ? t("practice.correct") : t("practice.wrong")}</p>
            {phase.explanation && (
              <p className="mt-1 whitespace-pre-line text-sm">
                <MathText text={phase.explanation} />
              </p>
            )}
          </div>
        )}
        {error && <p className="text-sm text-danger-ink">{error}</p>}
        <div className="flex justify-end border-t border-line-soft pt-4">
          {phase.kind === "answering" ? (
            <button type="button" onClick={check} disabled={pending || response === undefined} className="h-12 rounded-[14px] bg-brand px-7 font-semibold text-white disabled:opacity-50">
              {pending ? t("practice.checking") : t("daily.check")}
            </button>
          ) : (
            <button type="button" onClick={next} disabled={pending} className="h-12 rounded-[14px] bg-brand px-7 font-semibold text-white">
              {index + 1 < total ? t("review.next") : t("review.finish")}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
