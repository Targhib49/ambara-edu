"use client";

import { Fragment, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MathText } from "@/components/quiz/MathText";
import { saveTimedAnswers, submitQuizAnswers } from "@/lib/actions/quizzes";
import { codeResponse } from "@/lib/quiz/codeRunner";
import { formatCountdown, useCountdown } from "@/lib/quiz/countdown";
import { QuestionAnswerInput, type QuestionForForm } from "@/components/quiz/QuestionAnswerInput";
import { FocusShell } from "@/components/student/FocusShell";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";

const TYPE_LABEL: Record<string, MessageKey> = {
  MULTIPLE_CHOICE: "exam.type.choice",
  MULTI_SELECT: "exam.type.multi",
  NUMERIC: "exam.type.numeric",
  SHORT_TEXT: "exam.type.short",
  CODE: "exam.type.code",
  STEPS: "exam.type.steps",
  MULTI_PART: "exam.type.parts",
  FIND_MISTAKE: "exam.type.mistake",
  WORKED: "exam.type.worked",
  FILL_BLANKS: "exam.type.blanks",
  ORDER_LINES: "exam.type.order",
};

/**
 * Every graded quiz is answered here: one question per screen, a numbered
 * list to jump anywhere, flags to come back to, and a countdown when the quiz
 * is timed (it hands itself in when the clock runs out). Answers only leave
 * the browser on submit, as before.
 */
export function ExamForm({
  quizId,
  title,
  subtitle,
  exitHref,
  questions,
  startedAt,
  timeLimitMinutes,
  savedResponses,
}: {
  quizId: string;
  title: string;
  subtitle: string;
  exitHref: string;
  questions: QuestionForForm[];
  /** Timed quizzes only. */
  startedAt?: string;
  timeLimitMinutes?: number;
  /** Timed quizzes: answers saved so far, restored when the student comes back. */
  savedResponses?: Record<string, unknown>;
}) {
  const t = useT();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [responses, setResponses] = useState<Record<string, unknown>>(() => savedResponses ?? {});
  const [flags, setFlags] = useState<Set<string>>(() => new Set());
  const [index, setIndex] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const remainingMs = useCountdown(startedAt, timeLimitMinutes);
  const autoSubmitted = useRef(false);

  const timed = remainingMs !== null;
  const timeUp = remainingMs === 0;
  const timeLow = timed && remainingMs! > 0 && remainingMs! <= 5 * 60_000;
  const answered = questions.filter((q) => responses[q.id] !== undefined).length;
  const question = questions[index];
  const flagged = flags.has(question.id);

  function submit() {
    startTransition(async () => {
      const answers = [];
      for (const q of questions) {
        const response = responses[q.id];
        if (response === undefined) continue;
        if (q.type === "CODE") {
          const code = (response as { code?: string }).code ?? "";
          answers.push({ questionId: q.id, response: await codeResponse(code, q) });
        } else {
          answers.push({ questionId: q.id, response });
        }
      }
      await submitQuizAnswers(quizId, answers);
      router.push(`/quizzes/${quizId}`);
      router.refresh();
    });
  }

  // A timed attempt saves its answers as the student works (a moment after
  // the last change), so leaving the page or a lost connection keeps them.
  const lastSaved = useRef(JSON.stringify(savedResponses ?? {}));
  const [saveState, setSaveState] = useState<"saved" | "saving" | "failed">("saved");
  useEffect(() => {
    if (!startedAt) return;
    const json = JSON.stringify(responses);
    if (json === lastSaved.current) return;
    setSaveState("saving");
    const timer = setTimeout(async () => {
      try {
        const { ok } = await saveTimedAnswers(quizId, responses);
        if (ok) lastSaved.current = json;
        setSaveState(ok ? "saved" : "failed");
      } catch {
        setSaveState("failed");
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [responses, startedAt, quizId]);

  // Hand in exactly once when the clock runs out, whatever is answered.
  useEffect(() => {
    if (timeUp && !autoSubmitted.current && !pending) {
      autoSubmitted.current = true;
      submit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp]);

  function toggleFlag() {
    setFlags((prev) => {
      const next = new Set(prev);
      if (next.has(question.id)) next.delete(question.id);
      else next.add(question.id);
      return next;
    });
  }

  function go(i: number) {
    setIndex(Math.max(0, Math.min(questions.length - 1, i)));
    setSheetOpen(false);
  }

  const navigator = (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-2">
        {questions.map((q, i) => {
          const isAnswered = responses[q.id] !== undefined;
          const isCurrent = i === index;
          // A sectioned test (CPNS SKD) gets a heading where each subtest starts.
          const startsSection = !!q.section && q.section !== questions[i - 1]?.section;
          return (
            <Fragment key={q.id}>
              {startsSection && (
                <p className="col-span-5 pt-1 text-xs font-bold uppercase tracking-wider text-ink-subtle">{q.section}</p>
              )}
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={t("exam.navItem", { n: i + 1 }) + (isAnswered ? `, ${t("exam.answered")}` : "") + (flags.has(q.id) ? `, ${t("exam.flagged")}` : "")}
                className={`relative h-11 rounded-[10px] border-2 text-sm font-semibold tabular-nums ${
                  isAnswered ? "border-brand bg-brand text-white" : "border-line-strong bg-surface text-ink-soft"
                } ${isCurrent ? "!border-ink" : ""}`}
              >
                {i + 1}
                {flags.has(q.id) && (
                  <span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-surface bg-[#f08a24]" aria-hidden />
                )}
              </button>
            </Fragment>
          );
        })}
      </div>
      <ul className="grid grid-cols-2 gap-2 text-xs text-ink-soft">
        <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded bg-brand" />{t("exam.answered")}</li>
        <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border-2 border-line-strong" />{t("exam.empty")}</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#f08a24]" />{t("exam.flagged")}</li>
        <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border-2 border-ink" />{t("exam.current")}</li>
      </ul>
      <p className="border-t border-line-soft pt-3 text-sm tabular-nums text-ink-soft">
        {t("exam.summary", { a: answered, f: flags.size, e: questions.length - answered })}
      </p>
    </div>
  );

  return (
    <FocusShell
      title={title}
      subtitle={subtitle}
      exitHref={exitHref}
      progress={timed && timeLimitMinutes ? (remainingMs! / (timeLimitMinutes * 60_000)) * 100 : (answered / questions.length) * 100}
      right={
        <div className="flex items-center gap-2">
          {timed && (
            <span
              role="status"
              className={`hidden text-xs sm:inline ${saveState === "failed" ? "text-danger-ink" : "text-ink-subtle"}`}
            >
              {t(saveState === "saved" ? "exam.saved" : saveState === "saving" ? "exam.saving" : "exam.saveFailed")}
            </span>
          )}
          {timed && (
            <span
              role="timer"
              aria-label={t("takeQuiz.timeRemaining")}
              className={`inline-flex h-11 items-center gap-2 rounded-control px-3.5 font-mono text-lg tabular-nums ${
                timeLow || timeUp ? "bg-danger-soft text-danger-ink" : "bg-surface-sunken text-ink"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 8v4l2.5 2.5" />
                <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
              </svg>
              {formatCountdown(remainingMs ?? 0)}
            </span>
          )}
          <button
            type="button"
            onClick={() => setConfirming(true)}
            disabled={pending || timeUp}
            className="h-11 rounded-control bg-ink px-4 font-semibold text-white hover:bg-ink-soft disabled:opacity-50"
          >
            {t("exam.handIn")}
          </button>
        </div>
      }
    >
      <div className="grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-4">
          <fieldset disabled={timeUp || pending} className="contents">
            <section aria-labelledby="exam-q" className="space-y-5 rounded-[26px] border border-line bg-surface p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-xl font-extrabold text-ink">{t("exam.question", { n: index + 1 })}</span>
                {question.section && (
                  <span className="inline-flex h-[26px] items-center rounded-full bg-surface-sunken px-2.5 text-xs font-bold text-ink-soft">
                    {question.section}
                  </span>
                )}
                <span className="inline-flex h-[26px] items-center rounded-full bg-brand-soft px-2.5 text-xs font-semibold text-brand-ink">
                  {t(
                    question.structure?.kind === "worked" && question.structure.submission
                      ? "exam.type.submission"
                      : (TYPE_LABEL[question.type] ?? "exam.type.choice")
                  )}
                </span>
                {question.points !== 1 && <span className="text-xs text-ink-subtle">{t("exam.points", { n: question.points })}</span>}
                <span className="flex-1" />
                <button
                  type="button"
                  onClick={toggleFlag}
                  aria-pressed={flagged}
                  className={`inline-flex h-10 items-center gap-2 rounded-[10px] border px-3.5 text-sm font-semibold ${
                    flagged ? "border-[#f0c98a] bg-[#fff1e0] text-[#8f4206]" : "border-line-strong bg-surface text-ink-soft"
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 21V4h11l-2 4 2 4H5" />
                  </svg>
                  {flagged ? t("exam.flagged") : t("exam.flag")}
                </button>
              </div>
              <div id="exam-q" className="text-lg font-semibold leading-relaxed text-ink">
                <MathText text={question.prompt} />
              </div>
              <QuestionAnswerInput
                key={question.id}
                question={question}
                response={responses[question.id]}
                onChange={(r) => setResponses((prev) => ({ ...prev, [question.id]: r }))}
              />
            </section>
          </fieldset>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              className="h-12 rounded-[14px] border border-line-strong bg-surface px-5 font-semibold text-ink disabled:opacity-40"
            >
              ← {t("exam.question", { n: Math.max(1, index) })}
            </button>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="h-12 flex-1 rounded-[14px] border border-line-strong bg-brand-soft px-3 text-sm font-semibold text-ink lg:hidden"
            >
              {t("exam.listButton", { a: answered, total: questions.length })}
            </button>
            {index < questions.length - 1 ? (
              <button type="button" onClick={() => go(index + 1)} className="h-12 rounded-[14px] bg-brand px-6 font-semibold text-white hover:bg-brand-hover">
                {t("exam.question", { n: index + 2 })} →
              </button>
            ) : (
              <button type="button" onClick={() => setConfirming(true)} disabled={pending || timeUp} className="h-12 rounded-[14px] bg-ink px-6 font-semibold text-white disabled:opacity-50">
                {t("exam.handIn")}
              </button>
            )}
          </div>
        </div>

        <aside aria-label={t("exam.list")} className="hidden rounded-[24px] border border-line bg-surface p-5 lg:block lg:sticky lg:top-24">
          <h2 className="mb-4 font-display text-base font-bold text-ink">{t("exam.list")}</h2>
          {navigator}
        </aside>
      </div>

      {/* Phones: the list opens as a sheet from the bottom. */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label={t("exam.closeList")} onClick={() => setSheetOpen(false)} className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-x-0 bottom-0 space-y-4 rounded-t-[24px] bg-surface p-5 pb-8 shadow-2xl">
            <span className="mx-auto block h-1.5 w-10 rounded-full bg-line-strong" aria-hidden />
            <h2 className="font-display text-base font-bold text-ink">{t("exam.list")}</h2>
            {navigator}
            <button type="button" onClick={() => setSheetOpen(false)} className="h-12 w-full rounded-control bg-ink font-semibold text-white">
              {t("exam.closeList")}
            </button>
          </div>
        </div>
      )}

      {/* Hand-in check: says what's still empty or flagged before it's final. */}
      {(confirming || pending) && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
          <button type="button" aria-label={t("exam.keepGoing")} onClick={() => !pending && setConfirming(false)} className="absolute inset-0 bg-black/30" />
          <div role="alertdialog" aria-labelledby="handin-title" className="relative w-full max-w-md space-y-4 rounded-[24px] bg-surface p-6 shadow-2xl">
            <h2 id="handin-title" className="font-display text-xl font-extrabold text-ink">
              {t("exam.handInTitle")}
            </h2>
            <p className="text-ink-soft">
              {questions.length - answered > 0 || flags.size > 0
                ? t("exam.handInWarn", { e: questions.length - answered, f: flags.size })
                : t("exam.handInAllDone")}
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setConfirming(false)} disabled={pending} className="h-11 rounded-control border border-line-strong px-4 font-semibold text-ink">
                {t("exam.keepGoing")}
              </button>
              <button type="button" onClick={submit} disabled={pending} className="h-11 rounded-control bg-brand px-5 font-semibold text-white disabled:opacity-60">
                {pending
                  ? questions.some((q) => q.type === "CODE" && responses[q.id] !== undefined)
                    ? t("takeQuiz.runningAndSubmitting")
                    : t("takeQuiz.submitting")
                  : t("exam.handInConfirm")}
              </button>
            </div>
          </div>
        </div>
      )}
    </FocusShell>
  );
}
