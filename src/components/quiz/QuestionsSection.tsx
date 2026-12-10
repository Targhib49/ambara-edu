"use client";

import { useState } from "react";
import { PracticeQuizContext, QuestionEditor, type QuestionForEdit } from "@/components/quiz/QuestionEditor";
import { MESSAGES } from "@/lib/i18n/messages";
import { deleteQuestion, moveQuestion, updateQuestionHints } from "@/lib/actions/quizzes";
import { useTransition } from "react";
import { formatCorrectAnswer } from "@/lib/quiz/format";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import type { QuestionType } from "@/generated/prisma/enums";

const smallBtn =
  "rounded border border-line-strong bg-surface px-2 py-1 text-xs text-ink-muted hover:bg-surface-sunken disabled:opacity-40";

const TYPE_KEYS: Record<QuestionType, MessageKey> = {
  MULTIPLE_CHOICE: "questionType.MULTIPLE_CHOICE",
  MULTI_SELECT: "questionType.MULTI_SELECT",
  NUMERIC: "questionType.NUMERIC",
  SHORT_TEXT: "questionType.SHORT_TEXT",
  CODE: "questionType.CODE",
  STEPS: "questionType.STEPS",
  MULTI_PART: "questionType.MULTI_PART",
  FIND_MISTAKE: "questionType.FIND_MISTAKE",
  PROJECT_STEP: "questionType.PROJECT_STEP",
  WORKED: "questionType.WORKED",
  FILL_BLANKS: "questionType.FILL_BLANKS",
  ORDER_LINES: "questionType.ORDER_LINES",
};

/**
 * One card per question, collapsed by default (a quiz can easily have 25 of
 * these — always-open forms would be unusable). A freshly-added question
 * still carrying its placeholder prompt ("New question") starts expanded so
 * the tutor can fill it in immediately without an extra click.
 */
/** The placeholder a new question starts with, in either language. */
const NEW_QUESTION_PROMPTS: string[] = [MESSAGES["qEditor.newQuestion"].ID, MESSAGES["qEditor.newQuestion"].EN];

export function QuestionsSection({
  questions,
  practice = false,
  withHints = false,
}: {
  questions: (QuestionForEdit & { hints?: string[] })[];
  practice?: boolean;
  /** A Pemanasan: each question also gets step hints. */
  withHints?: boolean;
}) {
  const t = useT();
  // Questions whose open/closed state the tutor flipped. A question still
  // carrying its placeholder prompt starts open — including one added after the
  // page loaded — so it can be filled in without an extra click.
  const [toggled, setToggled] = useState<Set<string>>(() => new Set());
  const isExpanded = (q: QuestionForEdit) => NEW_QUESTION_PROMPTS.includes(q.prompt) !== toggled.has(q.id);

  function toggle(id: string) {
    setToggled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  if (questions.length === 0) {
    return <p className="text-sm text-ink-subtle">{t("qSection.empty")}</p>;
  }

  return (
    <PracticeQuizContext.Provider value={practice}>
    <div className="space-y-3">
      {questions.map((q, i) => {
        const expanded = isExpanded(q);
        return (
          <div key={q.id} className={`rounded-2xl bg-surface ${expanded ? "border-2 border-brand-line" : "border border-line"}`}>
            <div className="flex min-h-14 items-center gap-3 px-4 py-2.5">
              <button
                type="button"
                onClick={() => toggle(q.id)}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
              >
                <span className="shrink-0 rounded-full bg-surface-sunken px-2 py-0.5 text-xs font-medium text-ink-subtle">
                  Q{i + 1}
                </span>
                <span className="shrink-0 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-ink">
                  {t(TYPE_KEYS[q.type])}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-ink">{q.prompt}</span>
                {withHints && (
                  <span className={`shrink-0 text-xs font-semibold ${(q.hints?.length ?? 0) > 0 ? "text-success-ink" : "text-warning-ink"}`}>
                    {(q.hints?.length ?? 0) > 0 ? t("qEditor.hintCount", { n: q.hints!.length }) : t("qEditor.noHints")}
                  </span>
                )}
                {!practice && (
                  <span className="shrink-0 text-xs text-ink-faint">
                    {t(q.points === 1 ? "qSection.pt" : "quizTable.pts", { n: q.points })}
                  </span>
                )}
                <span className="shrink-0 text-xs text-ink-faint">{expanded ? "▲" : "▼"}</span>
              </button>
              <div className="flex shrink-0 gap-1.5">
                <form action={moveQuestion.bind(null, q.id, "up")}>
                  <SubmitButton pendingLabel="" className={smallBtn} disabled={i === 0} title={t("lessonEditor.moveUp")}>↑</SubmitButton>
                </form>
                <form action={moveQuestion.bind(null, q.id, "down")}>
                  <SubmitButton pendingLabel="" className={smallBtn} disabled={i === questions.length - 1} title={t("lessonEditor.moveDown")}>↓</SubmitButton>
                </form>
                <form action={deleteQuestion.bind(null, q.id)}>
                  <ConfirmButton message={t("qSection.deleteConfirm")} className={`${smallBtn} text-danger`}>
                    {t("action.delete")}
                  </ConfirmButton>
                </form>
              </div>
            </div>
            {expanded ? (
              <div className="border-t border-line-soft p-4">
                <QuestionEditor question={q} />
                {withHints && <HintsEditor questionId={q.id} initial={q.hints ?? []} />}
              </div>
            ) : (
              <p className="border-t border-line-soft px-4 py-2 text-xs text-ink-subtle">
                {t("qSection.correct", { answer: formatCorrectAnswer(q.type, q.correctAnswer, q.options) })}
              </p>
            )}
          </div>
        );
      })}
    </div>
    </PracticeQuizContext.Provider>
  );
}

/** Step hints for a Pemanasan question, one row per step, shown one at a time. */
function HintsEditor({ questionId, initial }: { questionId: string; initial: string[] }) {
  const t = useT();
  const [steps, setSteps] = useState<string[]>(initial.length ? initial : [""]);
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const update = (i: number, v: string) => setSteps((prev) => prev.map((x, j) => (j === i ? v : x)));
  return (
    <div className="mt-4 space-y-2.5 rounded-2xl border border-warning-line bg-warning-wash p-4">
      <p className="text-sm font-bold text-warning-ink">{t("qEditor.hintSteps")}</p>
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          <label htmlFor={`hint-${questionId}-${i}`} className="w-[72px] shrink-0 text-xs font-bold text-warning-ink">
            {t("warmup.step", { n: i + 1 })}
          </label>
          <input
            id={`hint-${questionId}-${i}`}
            value={step}
            onChange={(e) => update(i, e.target.value)}
            placeholder={i === 0 ? t("qEditor.hintFirstPlaceholder") : ""}
            className="h-10 min-w-0 flex-1 rounded-[9px] border border-warning-line bg-surface px-3 text-sm focus:border-focus focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSteps((prev) => (prev.length === 1 ? [""] : prev.filter((_, j) => j !== i)))}
            aria-label={t("qEditor.removeHintStep", { n: i + 1 })}
            className="h-10 w-10 shrink-0 rounded-[9px] border border-warning-line bg-surface text-ink-subtle hover:text-danger"
          >
            ×
          </button>
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSteps((prev) => [...prev, ""])}
          className="h-9 rounded-[9px] border border-dashed border-warning-line bg-surface px-3 text-sm font-semibold text-warning-ink"
        >
          + {t("qEditor.addHintStep")}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              await updateQuestionHints(questionId, steps);
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            })
          }
          className="h-9 rounded-[9px] bg-brand px-3.5 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-50"
        >
          {pending ? t("action.saving") : saved ? t("qEditor.saved") : t("qEditor.saveHints")}
        </button>
      </div>
    </div>
  );
}
