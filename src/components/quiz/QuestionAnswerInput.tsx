"use client";

import { CodeAnswer } from "@/components/quiz/CodeAnswer";
import { FillBlanksAnswer } from "@/components/quiz/FillBlanksAnswer";
import { OrderLinesAnswer } from "@/components/quiz/OrderLinesAnswer";
import { MathText } from "@/components/quiz/MathText";
import { WorkedAnswer } from "@/components/quiz/WorkedAnswer";
import type { TestCase } from "@/lib/quiz/schema";
import type { CodeLanguage, SqlOptions } from "@/lib/quiz/codeRunner";
import type { QuestionStructure } from "@/lib/quiz/forms";
import { PART_LETTERS } from "@/lib/quiz/format";
import { useT } from "@/lib/i18n/client";
import type { QuestionType } from "@/generated/prisma/enums";
import { OPTION_LETTERS } from "@/lib/quiz/letters";

export type QuestionForForm = {
  id: string;
  type: QuestionType;
  prompt: string;
  points: number;
  options: string[];
  testCases: TestCase[]; // CODE questions only, [] otherwise
  /** CODE only: what the editor starts with (code to fix or complete). */
  starterCode?: string;
  /** CODE only: the language the tests run in; Python when omitted. */
  language?: CodeLanguage;
  /** CODE in SQL only: the dataset and how rows are compared. */
  sql?: SqlOptions;
  /**
   * Display order for choice options, as indexes into `options`. The student
   * sees fresh A–D labels in this order, but the answer still records the
   * authored letter — so grading, stored answers and the tutor's review never
   * need to know a shuffle happened. Omitted means authored order.
   */
  optionOrder?: number[];
  /** Step prompts, parts, or solution lines — the structured types only. */
  structure?: QuestionStructure;
  /** The subtest it belongs to in a sectioned test (CPNS: TWK, TIU, TKP). */
  section?: string;
};

const fieldCls =
  "w-full rounded-md border border-line-strong px-3 py-2 text-sm focus:border-focus focus:outline-none";

const LETTERS = OPTION_LETTERS;

/**
 * Renders the answer control for one question, fully controlled by
 * `response`/`onChange` — used both by the untimed all-on-one-page form and
 * the timed one-question-at-a-time form, so a question that mounts/unmounts
 * as the student navigates never loses what they already typed.
 */
export function QuestionAnswerInput({
  question,
  response,
  onChange,
}: {
  question: QuestionForForm;
  response: unknown;
  onChange: (response: unknown) => void;
}) {
  const t = useT();
  const order = question.optionOrder ?? question.options.map((_, i) => i);

  if (question.type === "MULTIPLE_CHOICE") {
    return (
      <div className="space-y-2">
        {order.map((original, position) => {
          const opt = question.options[original];
          const selected = (response as { letter?: string } | undefined)?.letter === LETTERS[original];
          return (
            <button
              key={original}
              type="button"
              onClick={() => onChange({ letter: LETTERS[original] })}
              className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition ${
                selected
                  ? "border-focus bg-brand-soft text-blue-900"
                  : "border-line text-ink-soft hover:border-line-strong hover:bg-surface-muted"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-medium ${
                  selected ? "border-brand bg-brand text-white" : "border-line-strong text-ink-faint"
                }`}
              >
                {selected ? "✓" : LETTERS[position]}
              </span>
              <MathText text={opt} />
            </button>
          );
        })}
      </div>
    );
  }

  if (question.type === "MULTI_SELECT") {
    const selectedLetters = (response as { letters?: string[] } | undefined)?.letters ?? [];
    function toggle(letter: string) {
      const letters = selectedLetters.includes(letter)
        ? selectedLetters.filter((l) => l !== letter)
        : [...selectedLetters, letter];
      onChange({ letters });
    }
    return (
      <div className="space-y-2">
        {order.map((original, position) => {
          const opt = question.options[original];
          const selected = selectedLetters.includes(LETTERS[original]);
          return (
            <button
              key={original}
              type="button"
              onClick={() => toggle(LETTERS[original])}
              className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition ${
                selected
                  ? "border-focus bg-brand-soft text-blue-900"
                  : "border-line text-ink-soft hover:border-line-strong hover:bg-surface-muted"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs font-medium ${
                  selected ? "border-brand bg-brand text-white" : "border-line-strong text-ink-faint"
                }`}
              >
                {selected ? "✓" : LETTERS[position]}
              </span>
              <MathText text={opt} />
            </button>
          );
        })}
      </div>
    );
  }

  if (question.type === "NUMERIC") {
    const value = (response as { value?: number } | undefined)?.value;
    return (
      <input
        type="number"
        step="any"
        value={value ?? ""}
        onChange={(e) => onChange({ value: Number(e.target.value) })}
        className="w-40 rounded-md border border-line-strong px-3 py-2 text-sm focus:border-focus focus:outline-none"
      />
    );
  }

  if (question.type === "SHORT_TEXT") {
    const value = (response as { value?: string } | undefined)?.value ?? "";
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange({ value: e.target.value })}
        className="w-full max-w-md rounded-md border border-line-strong px-3 py-2 text-sm focus:border-focus focus:outline-none"
      />
    );
  }

  if (question.type === "STEPS" && question.structure?.kind === "steps") {
    const given = (response as { steps?: string[] } | undefined)?.steps ?? [];
    const steps = question.structure.steps;
    return (
      <ol className="space-y-3">
        {steps.map((stepPrompt, i) => (
          <li key={i} className="flex flex-wrap items-center gap-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface-sunken text-xs font-medium text-ink-muted">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 text-sm text-ink-soft"><MathText text={stepPrompt} /></span>
            <input
              value={given[i] ?? ""}
              onChange={(e) =>
                onChange({ steps: steps.map((_, j) => (j === i ? e.target.value : given[j] ?? "")) })
              }
              aria-label={t("answer.stepAnswer", { n: i + 1 })}
              className={`${fieldCls} sm:w-40`}
            />
          </li>
        ))}
      </ol>
    );
  }

  if (question.type === "MULTI_PART" && question.structure?.kind === "parts") {
    const given = (response as { parts?: string[] } | undefined)?.parts ?? [];
    const parts = question.structure.parts;
    return (
      <ol className="space-y-3">
        {parts.map((part, i) => (
          <li key={i} className="flex flex-wrap items-center gap-3">
            <span className="shrink-0 text-sm font-medium text-ink-subtle">({PART_LETTERS[i] ?? i + 1})</span>
            <span className="min-w-0 flex-1 text-sm text-ink-soft"><MathText text={part.prompt} /></span>
            <span className="shrink-0 text-xs text-ink-faint">{t("answer.marks", { n: part.marks })}</span>
            <input
              value={given[i] ?? ""}
              onChange={(e) =>
                onChange({ parts: parts.map((_, j) => (j === i ? e.target.value : given[j] ?? "")) })
              }
              aria-label={t("answer.partAnswer", { part: PART_LETTERS[i] ?? i + 1 })}
              className={`${fieldCls} sm:w-40`}
            />
          </li>
        ))}
      </ol>
    );
  }

  if (question.type === "WORKED" && question.structure?.kind === "worked") {
    const given = response as { working?: string; finalAnswer?: string } | undefined;
    const { wantsFinalAnswer, submission } = question.structure;
    return (
      <WorkedAnswer
        submission={submission}
        working={given?.working ?? ""}
        finalAnswer={given?.finalAnswer ?? ""}
        wantsFinalAnswer={wantsFinalAnswer}
        onChange={(patch: { working?: string; finalAnswer?: string }) =>
          onChange({ working: given?.working ?? "", finalAnswer: given?.finalAnswer ?? "", ...patch })
        }
      />
    );
  }

  if (question.type === "FIND_MISTAKE" && question.structure?.kind === "lines") {
    const given = response as { lineIndex?: number | null; correction?: string } | undefined;
    const { lines, wantsCorrection } = question.structure;
    const update = (patch: { lineIndex?: number | null; correction?: string }) =>
      onChange({ lineIndex: given?.lineIndex ?? null, correction: given?.correction ?? "", ...patch });
    return (
      <div className="space-y-3">
        <p className="text-xs text-ink-subtle">{t("answer.pickWrongLine")}</p>
        <ol className="space-y-1.5">
          {lines.map((line, i) => {
            const picked = given?.lineIndex === i;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => update({ lineIndex: i })}
                  className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left font-mono text-sm transition ${
                    picked ? "border-red-400 bg-danger-wash text-red-900" : "border-line text-ink-soft hover:border-line-strong hover:bg-surface-muted"
                  }`}
                >
                  <span className="shrink-0 text-xs text-ink-faint">#{i + 1}</span>
                  {/* pre-wrap keeps the indentation when the lines are code */}
                  <span className="min-w-0 whitespace-pre-wrap">{line}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {wantsCorrection && (
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-subtle">{t("answer.correction")}</label>
            <input
              value={given?.correction ?? ""}
              onChange={(e) => update({ correction: e.target.value })}
              className={`${fieldCls} max-w-sm`}
            />
          </div>
        )}
      </div>
    );
  }

  if (question.type === "FILL_BLANKS" && question.structure?.kind === "blanks") {
    const given = (response as { blanks?: string[] } | undefined)?.blanks ?? [];
    return <FillBlanksAnswer pieces={question.structure.pieces} given={given} onChange={(blanks) => onChange({ blanks })} />;
  }

  if (question.type === "ORDER_LINES" && question.structure?.kind === "order") {
    const given = (response as { lines?: string[] } | undefined)?.lines ?? [];
    return <OrderLinesAnswer pool={question.structure.pool} given={given} onChange={(lines) => onChange({ lines })} />;
  }

  // CODE
  const initialCode = (response as { code?: string } | undefined)?.code;
  return (
    <CodeAnswer
      testCases={question.testCases}
      initialCode={initialCode}
      starterCode={question.starterCode}
      language={question.language}
      sql={question.sql}
      onCodeChange={(code) => onChange({ code })}
    />
  );
}
