"use client";

import { createContext, useContext, useState, useTransition } from "react";
import { updateQuestion, type UpdateQuestionInput } from "@/lib/actions/quizzes";
import { useT } from "@/lib/i18n/client";
import { PART_LETTERS } from "@/lib/quiz/format";
import type { QuestionType } from "@/generated/prisma/enums";
import { MAX_OPTIONS, OPTION_LETTERS } from "@/lib/quiz/letters";
import type { CodeLanguage } from "@/lib/quiz/codeRunner";

const inputCls =
  "w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm focus:border-focus focus:outline-none";
const labelCls = "mb-1 block text-xs font-medium text-ink-subtle";
const hintCls = "mt-1 text-xs text-ink-subtle";
const smallBtn =
  "rounded border border-line-strong bg-surface px-2 py-1 text-xs text-ink-muted hover:bg-surface-sunken disabled:opacity-40";

const LETTERS = OPTION_LETTERS;

/**
 * True inside a practice-style quiz: points mean nothing there (practice is
 * never scored), and the explanation is shown at different moments.
 */
export const PracticeQuizContext = createContext(false);

export type QuestionForEdit = {
  id: string;
  type: QuestionType;
  prompt: string;
  points: number;
  explanation: string;
  options: string[];
  correctAnswer: unknown;
};

function SaveButton({ pending, saved }: { pending: boolean; saved: boolean }) {
  const t = useT();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50"
    >
      {pending ? t("action.saving") : saved ? t("qEditor.saved") : t("action.save")}
    </button>
  );
}

/** Shared save plumbing every per-type editor below uses — matches the
 * validate-on-server, flash-"Saved"-for-2s pattern from BlockEditor. */
function useSave(questionId: string) {
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const save = (input: UpdateQuestionInput) =>
    startTransition(async () => {
      const result = await updateQuestion(questionId, input);
      if (result.error) {
        setError(result.error);
        return;
      }
      setError(null);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  return { pending, saved, error, save };
}

function MetaFields({
  prompt,
  setPrompt,
  points,
  setPoints,
  explanation,
  setExplanation,
}: {
  prompt: string;
  setPrompt: (v: string) => void;
  points: number;
  setPoints: (v: number) => void;
  explanation: string;
  setExplanation: (v: string) => void;
}) {
  const t = useT();
  const practice = useContext(PracticeQuizContext);
  return (
    <>
      <div>
        <label className={labelCls}>{t("qEditor.prompt")}</label>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={2} className={inputCls} />
      </div>
      <div hidden={practice}>
        <label className={labelCls}>{t("qEditor.points")}</label>
        <input
          type="number"
          step="0.5"
          min="0"
          value={points}
          onChange={(e) => setPoints(Number(e.target.value))}
          className={`${inputCls} w-24`}
        />
      </div>
      <div>
        <label className={labelCls}>{t(practice ? "qEditor.explanationPractice" : "qEditor.explanation")}</label>
        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          rows={2}
          className={inputCls}
        />
      </div>
    </>
  );
}

function ChoiceEditor({ question, multi }: { question: QuestionForEdit; multi: boolean }) {
  const t = useT();
  const initialLetters = multi
    ? ((question.correctAnswer as { letters?: string[] })?.letters ?? [])
    : (() => {
        const letter = (question.correctAnswer as { letter?: string })?.letter;
        return letter ? [letter] : [];
      })();

  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [options, setOptions] = useState<string[]>(
    question.options.length ? question.options : ["Option A", "Option B"]
  );
  const [correctIdx, setCorrectIdx] = useState<Set<number>>(
    new Set(initialLetters.map((l) => LETTERS.indexOf(l as (typeof LETTERS)[number])).filter((i) => i >= 0))
  );
  // Graded options (CPNS TKP): a 1–5 score per option instead of one right answer.
  const initialScores = multi ? undefined : (question.correctAnswer as { scores?: Record<string, number> })?.scores;
  const [scores, setScores] = useState<number[] | null>(
    initialScores ? options.map((_, i) => initialScores[LETTERS[i]] ?? 1) : null
  );
  const { pending, saved, error, save } = useSave(question.id);

  function toggleScored(on: boolean) {
    // Start from the current right answer: it scores 5, the rest 1 until set.
    setScores(on ? options.map((_, i) => (correctIdx.has(i) ? 5 : 1)) : null);
  }

  function setScore(i: number, value: number) {
    setScores((prev) => (prev ? prev.map((s, idx) => (idx === i ? value : s)) : prev));
  }

  function toggleCorrect(i: number) {
    setCorrectIdx((prev) => {
      if (!multi) return new Set([i]);
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function updateOption(i: number, value: string) {
    setOptions((prev) => prev.map((o, idx) => (idx === i ? value : o)));
  }

  function addOption() {
    if (options.length >= MAX_OPTIONS) return;
    setOptions((prev) => [...prev, ""]);
    setScores((prev) => (prev ? [...prev, 1] : prev));
  }

  function removeOption(i: number) {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, idx) => idx !== i));
    setScores((prev) => (prev ? prev.filter((_, idx) => idx !== i) : prev));
    setCorrectIdx((prev) => {
      const next = new Set<number>();
      for (const idx of prev) {
        if (idx === i) continue;
        next.add(idx > i ? idx - 1 : idx);
      }
      return next;
    });
  }

  function handleSubmit() {
    const letters = [...correctIdx].sort((a, b) => a - b).map((i) => LETTERS[i]);
    if (scores) {
      // The 5-point option is the answer; the schema refuses a set without one.
      const best = scores.indexOf(5);
      save({
        prompt,
        points,
        explanation,
        options,
        correctAnswer: {
          letter: LETTERS[best >= 0 ? best : 0],
          scores: Object.fromEntries(scores.map((s, i) => [LETTERS[i], s])),
        },
      });
      return;
    }
    save({
      prompt,
      points,
      explanation,
      options,
      correctAnswer: multi ? { letters } : { letter: letters[0] },
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label className={labelCls}>
          {t(multi ? "qEditor.optionsMulti" : scores ? "qEditor.optionsScored" : "qEditor.options")}
        </label>
        {!multi && (
          <label className="mb-1.5 flex items-center gap-2 text-xs text-ink-muted">
            <input type="checkbox" checked={!!scores} onChange={(e) => toggleScored(e.target.checked)} />
            {t("qEditor.scoredOptions")}
          </label>
        )}
        <div className="space-y-1.5">
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              {scores ? (
                <select
                  value={scores[i] ?? 1}
                  onChange={(e) => setScore(i, Number(e.target.value))}
                  className="rounded-md border border-line px-1 py-0.5 text-xs"
                  aria-label={t("qEditor.optionScore", { letter: LETTERS[i] })}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={multi ? "checkbox" : "radio"}
                  checked={correctIdx.has(i)}
                  onChange={() => toggleCorrect(i)}
                />
              )}
              <span className="w-5 text-xs text-ink-faint">{LETTERS[i]}.</span>
              <input
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                className={`${inputCls} flex-1`}
              />
              <button
                type="button"
                onClick={() => removeOption(i)}
                disabled={options.length <= 2}
                className="text-xs text-red-500 disabled:opacity-30"
                aria-label={t("qEditor.removeOption")}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        {options.length < MAX_OPTIONS && (
          <button type="button" onClick={addOption} className={`${smallBtn} mt-1.5`}>
            {t("qEditor.addOption")}
          </button>
        )}
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function NumericEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const ca = question.correctAnswer as { value?: number; tolerance?: number };
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [value, setValue] = useState(ca.value ?? 0);
  const [tolerance, setTolerance] = useState(ca.tolerance ?? 0);
  const { pending, saved, error, save } = useSave(question.id);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ prompt, points, explanation, options: [], correctAnswer: { value, tolerance } });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div className="flex gap-3">
        <div>
          <label className={labelCls}>{t("qEditor.correctValue")}</label>
          <input
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className={`${inputCls} w-32`}
          />
        </div>
        <div>
          <label className={labelCls}>{t("qEditor.tolerance")}</label>
          <input
            type="number"
            step="any"
            min="0"
            value={tolerance}
            onChange={(e) => setTolerance(Number(e.target.value))}
            className={`${inputCls} w-32`}
          />
        </div>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function ShortTextEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const ca = question.correctAnswer as {
    kind?: "exact" | "regex";
    value?: string;
    pattern?: string;
    flags?: string;
  };
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [kind, setKind] = useState<"exact" | "regex">(ca.kind ?? "exact");
  const [value, setValue] = useState(ca.value ?? "");
  const [pattern, setPattern] = useState(ca.pattern ?? "");
  const [flags, setFlags] = useState(ca.flags ?? "i");
  const { pending, saved, error, save } = useSave(question.id);

  function handleSubmit() {
    const correctAnswer =
      kind === "exact" ? { kind: "exact" as const, value } : { kind: "regex" as const, pattern, flags };
    save({ prompt, points, explanation, options: [], correctAnswer });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-1.5">
          <input type="radio" checked={kind === "exact"} onChange={() => setKind("exact")} />
          {t("qEditor.exactMatch")}
        </label>
        <label className="flex items-center gap-1.5">
          <input type="radio" checked={kind === "regex"} onChange={() => setKind("regex")} />
          {t("qEditor.regexPattern")}
        </label>
      </div>
      {kind === "exact" ? (
        <div>
          <label className={labelCls}>{t("qEditor.correctAnswer")}</label>
          <input value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />
        </div>
      ) : (
        <div className="flex gap-3">
          <div className="flex-1">
            <label className={labelCls}>{t("qEditor.pattern")}</label>
            <input
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className={`${inputCls} font-mono`}
              placeholder={String.raw`^\d+$`}
            />
          </div>
          <div>
            <label className={labelCls}>{t("qEditor.flags")}</label>
            <input value={flags} onChange={(e) => setFlags(e.target.value)} className={`${inputCls} w-16`} />
          </div>
        </div>
      )}
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

type EditCase = { input: string; expectedOutput: string; call?: string; hidden?: boolean };

function CodeQuestionEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const ca = question.correctAnswer as { testCases?: EditCase[]; starterCode?: string; autoGrade?: boolean; language?: CodeLanguage; sql?: unknown };
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [testCases, setTestCases] = useState<EditCase[]>(ca.testCases ?? []);
  const [starterCode, setStarterCode] = useState(ca.starterCode ?? "");
  const [autoGrade, setAutoGrade] = useState(ca.autoGrade ?? false);
  const [language, setLanguage] = useState<CodeLanguage>(ca.language ?? "python");
  const { pending, saved, error, save } = useSave(question.id);

  function updateCase(i: number, patch: Partial<EditCase>) {
    setTestCases((prev) => prev.map((tc, idx) => (idx === i ? { ...tc, ...patch } : tc)));
  }

  function addCase() {
    setTestCases((prev) => (prev.length >= 20 ? prev : [...prev, { input: "", expectedOutput: "" }]));
  }

  function removeCase(i: number) {
    setTestCases((prev) => prev.filter((_, idx) => idx !== i));
  }

  // An empty call or an unticked "hidden" is left out, so plain cases stay plain.
  const cleanCases = testCases.map(({ call, hidden, ...tc }) => ({
    ...tc,
    ...(call?.trim() ? { call } : {}),
    ...(hidden ? { hidden: true } : {}),
  }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ prompt, points, explanation, options: [], correctAnswer: { testCases: cleanCases, starterCode, autoGrade, language, ...(language === "sql" && ca.sql ? { sql: ca.sql } : {}) } });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label htmlFor={`lang-${question.id}`} className={labelCls}>{t("qEditor.codeLanguage")}</label>
        <select
          id={`lang-${question.id}`}
          value={language}
          onChange={(e) => setLanguage(e.target.value as CodeLanguage)}
          className={inputCls}
        >
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          {/* SQL questions come from scripts: their expected output is the reference answer's rows (canonicalResult). */}
          {ca.language === "sql" && <option value="sql">SQL</option>}
        </select>
        <p className={hintCls}>{t("qEditor.codeLanguageHint")}</p>
      </div>
      <div>
        <label className={labelCls}>{t("qEditor.starterCode")}</label>
        <textarea
          value={starterCode}
          onChange={(e) => setStarterCode(e.target.value)}
          rows={Math.min(10, Math.max(2, starterCode.split("\n").length))}
          className={`${inputCls} font-mono text-xs`}
          spellCheck={false}
        />
        <p className={hintCls}>{t("qEditor.starterCodeHint")}</p>
      </div>
      <div>
        <label className={labelCls}>{t("qEditor.testCases")}</label>
        <div className="space-y-2">
          {testCases.map((tc, i) => (
            <div key={i} className="space-y-1.5 rounded-md border border-line p-2">
              <div className="flex items-start gap-2">
                <textarea
                  value={tc.input}
                  onChange={(e) => updateCase(i, { input: e.target.value })}
                  placeholder="stdin"
                  rows={1}
                  className={`${inputCls} flex-1 font-mono text-xs`}
                />
                <textarea
                  value={tc.expectedOutput}
                  onChange={(e) => updateCase(i, { expectedOutput: e.target.value })}
                  placeholder={t("qEditor.expectedOutput")}
                  rows={1}
                  className={`${inputCls} flex-1 font-mono text-xs`}
                />
                <button
                  type="button"
                  onClick={() => removeCase(i)}
                  className="mt-2 text-xs text-red-500"
                  aria-label={t("qEditor.removeTestCase")}
                >
                  ✕
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  value={tc.call ?? ""}
                  onChange={(e) => updateCase(i, { call: e.target.value })}
                  placeholder={t("qEditor.callPlaceholder")}
                  className={`${inputCls} min-w-0 flex-1 font-mono text-xs`}
                />
                <label className="flex items-center gap-1.5 text-xs text-ink-subtle">
                  <input type="checkbox" checked={tc.hidden ?? false} onChange={(e) => updateCase(i, { hidden: e.target.checked })} />
                  {t("qEditor.hiddenTest")}
                </label>
              </div>
            </div>
          ))}
        </div>
        {testCases.length < 20 && (
          <button type="button" onClick={addCase} className={`${smallBtn} mt-1.5`}>
            {t("qEditor.addTestCase")}
          </button>
        )}
      </div>
      <label className="flex items-start gap-2 text-sm text-ink-soft">
        <input type="checkbox" checked={autoGrade} onChange={(e) => setAutoGrade(e.target.checked)} className="mt-1" />
        <span>
          {t("qEditor.autoGrade")}
          <span className={`block ${hintCls}`}>{t("qEditor.autoGradeHint")}</span>
        </span>
      </label>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

/** Code with gaps: the code with [___] in each gap, then the accepted fillings per gap. */
function FillBlanksEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const stored = question.correctAnswer as { code?: string; blanks?: { answers: string[] }[]; language?: "python" | "cpp" | "sql" };
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [code, setCode] = useState(stored?.code ?? "");
  const [answers, setAnswers] = useState<string[]>((stored?.blanks ?? []).map((b) => b.answers.join(" | ")));
  const { pending, saved, error, save } = useSave(question.id);
  const gaps = code.split("[___]").length - 1;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const blanks = Array.from({ length: gaps }, (_, i) => ({
          answers: (answers[i] ?? "").split("|").map((a) => a.trim()).filter(Boolean),
        }));
        save({ prompt, points, explanation, options: [], correctAnswer: { code, blanks, ...(stored?.language && stored.language !== "python" ? { language: stored.language } : {}) } });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label className={labelCls}>{t("qEditor.blankCode")}</label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={Math.min(12, Math.max(3, code.split("\n").length))}
          className={`${inputCls} font-mono text-xs`}
          spellCheck={false}
        />
        <p className={hintCls}>{t("qEditor.blankCodeHint")}</p>
      </div>
      {gaps > 0 && (
        <div className="space-y-1.5">
          <label className={labelCls}>{t("qEditor.blankAnswers")}</label>
          {Array.from({ length: gaps }, (_, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-xs text-ink-faint">[{i + 1}]</span>
              <input
                value={answers[i] ?? ""}
                onChange={(e) => setAnswers((prev) => Array.from({ length: gaps }, (_, j) => (j === i ? e.target.value : prev[j] ?? "")))}
                className={`${inputCls} flex-1 font-mono`}
              />
            </div>
          ))}
        </div>
      )}
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

/** Lines to put in order: the right program, then any extra lines that belong nowhere. */
function OrderLinesEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const stored = question.correctAnswer as { lines?: string[]; distractors?: string[] };
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [lines, setLines] = useState((stored?.lines ?? []).join("\n"));
  const [distractors, setDistractors] = useState((stored?.distractors ?? []).join("\n"));
  const { pending, saved, error, save } = useSave(question.id);
  const split = (text: string) => text.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() !== "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ prompt, points, explanation, options: [], correctAnswer: { lines: split(lines), distractors: split(distractors) } });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label className={labelCls}>{t("qEditor.orderLines")}</label>
        <textarea
          value={lines}
          onChange={(e) => setLines(e.target.value)}
          rows={Math.min(15, Math.max(3, lines.split("\n").length))}
          className={`${inputCls} font-mono text-xs`}
          spellCheck={false}
        />
        <p className={hintCls}>{t("qEditor.orderLinesHint")}</p>
      </div>
      <div>
        <label className={labelCls}>{t("qEditor.distractors")}</label>
        <textarea
          value={distractors}
          onChange={(e) => setDistractors(e.target.value)}
          rows={2}
          className={`${inputCls} font-mono text-xs`}
          spellCheck={false}
        />
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

type Step = { prompt: string; answer: string };

/** A problem worked through in order: each step asks something and expects one answer. */
function StepsEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const stored = (question.correctAnswer as { steps?: Step[] })?.steps;
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [steps, setSteps] = useState<Step[]>(stored?.length ? stored : [{ prompt: "", answer: "" }]);
  const { pending, saved, error, save } = useSave(question.id);

  const update = (i: number, patch: Partial<Step>) =>
    setSteps((prev) => prev.map((step, j) => (j === i ? { ...step, ...patch } : step)));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ prompt, points, explanation, options: [], correctAnswer: { steps } });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label className={labelCls}>{t("qEditor.steps")}</label>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-5 shrink-0 text-xs text-ink-faint">{i + 1}.</span>
              <input
                value={step.prompt}
                onChange={(e) => update(i, { prompt: e.target.value })}
                placeholder={t("qEditor.stepPrompt")}
                className={`${inputCls} flex-1`}
              />
              <input
                value={step.answer}
                onChange={(e) => update(i, { answer: e.target.value })}
                placeholder={t("qEditor.stepAnswer")}
                className={`${inputCls} w-32`}
              />
              <button
                type="button"
                onClick={() => setSteps((prev) => prev.filter((_, j) => j !== i))}
                disabled={steps.length <= 1}
                aria-label={t("qEditor.removeStep")}
                className="text-xs text-red-500 disabled:opacity-30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        {steps.length < 10 && (
          <button type="button" onClick={() => setSteps((prev) => [...prev, { prompt: "", answer: "" }])} className={`${smallBtn} mt-1.5`}>
            {t("qEditor.addStep")}
          </button>
        )}
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

type Part = { prompt: string; marks: number; answer: string };

/** One stem with parts (a), (b), (c), each carrying its own marks. */
function MultiPartEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const stored = (question.correctAnswer as { parts?: Part[] })?.parts;
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [parts, setParts] = useState<Part[]>(stored?.length ? stored : [{ prompt: "", marks: 1, answer: "" }]);
  const { pending, saved, error, save } = useSave(question.id);

  const update = (i: number, patch: Partial<Part>) =>
    setParts((prev) => prev.map((part, j) => (j === i ? { ...part, ...patch } : part)));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ prompt, points, explanation, options: [], correctAnswer: { parts } });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label className={labelCls}>{t("qEditor.parts")}</label>
        <div className="space-y-2">
          {parts.map((part, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-5 shrink-0 text-xs text-ink-faint">({PART_LETTERS[i] ?? i + 1})</span>
              <input
                value={part.prompt}
                onChange={(e) => update(i, { prompt: e.target.value })}
                placeholder={t("qEditor.partPrompt")}
                className={`${inputCls} flex-1`}
              />
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={part.marks}
                onChange={(e) => update(i, { marks: Math.max(0.5, Number(e.target.value)) })}
                aria-label={t("qEditor.partMarks")}
                className={`${inputCls} w-20`}
              />
              <input
                value={part.answer}
                onChange={(e) => update(i, { answer: e.target.value })}
                placeholder={t("qEditor.stepAnswer")}
                className={`${inputCls} w-32`}
              />
              <button
                type="button"
                onClick={() => setParts((prev) => prev.filter((_, j) => j !== i))}
                disabled={parts.length <= 1}
                aria-label={t("qEditor.removePart")}
                className="text-xs text-red-500 disabled:opacity-30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        {parts.length < 8 && (
          <button
            type="button"
            onClick={() => setParts((prev) => [...prev, { prompt: "", marks: 1, answer: "" }])}
            className={`${smallBtn} mt-1.5`}
          >
            {t("qEditor.addPart")}
          </button>
        )}
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

/** A worked solution with one wrong line for the student to spot, and optionally fix. */
function FindMistakeEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const stored = question.correctAnswer as { lines?: string[]; wrongIndex?: number; correction?: string };
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [lines, setLines] = useState<string[]>(stored?.lines?.length ? stored.lines : ["", ""]);
  const [wrongIndex, setWrongIndex] = useState(stored?.wrongIndex ?? 0);
  const [correction, setCorrection] = useState(stored?.correction ?? "");
  const { pending, saved, error, save } = useSave(question.id);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({
          prompt,
          points,
          explanation,
          options: [],
          correctAnswer: { lines, wrongIndex: Math.min(wrongIndex, lines.length - 1), correction },
        });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div>
        <label className={labelCls}>{t("qEditor.lines")}</label>
        <div className="space-y-1.5">
          {lines.map((line, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="radio"
                checked={wrongIndex === i}
                onChange={() => setWrongIndex(i)}
                aria-label={t("qEditor.lineN", { n: i + 1 })}
              />
              <span className="w-5 shrink-0 text-xs text-ink-faint">#{i + 1}</span>
              <input
                value={line}
                onChange={(e) => setLines((prev) => prev.map((l, j) => (j === i ? e.target.value : l)))}
                className={`${inputCls} flex-1 font-mono`}
              />
              <button
                type="button"
                onClick={() => {
                  setLines((prev) => prev.filter((_, j) => j !== i));
                  setWrongIndex((prev) => (prev >= i && prev > 0 ? prev - 1 : prev));
                }}
                disabled={lines.length <= 2}
                aria-label={t("qEditor.removeLine")}
                className="text-xs text-red-500 disabled:opacity-30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        {lines.length < 12 && (
          <button type="button" onClick={() => setLines((prev) => [...prev, ""])} className={`${smallBtn} mt-1.5`}>
            {t("qEditor.addLine")}
          </button>
        )}
      </div>
      <div>
        <label className={labelCls}>{t("qEditor.correction")}</label>
        <input value={correction} onChange={(e) => setCorrection(e.target.value)} className={`${inputCls} max-w-sm`} />
        <p className="mt-1 text-xs text-ink-faint">{t("qEditor.correctionHint")}</p>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

/** Client component: dispatches to the type-specific structured editor. */
export function QuestionEditor({ question }: { question: QuestionForEdit }) {
  switch (question.type) {
    case "MULTIPLE_CHOICE":
      return <ChoiceEditor question={question} multi={false} />;
    case "MULTI_SELECT":
      return <ChoiceEditor question={question} multi={true} />;
    case "NUMERIC":
      return <NumericEditor question={question} />;
    case "SHORT_TEXT":
      return <ShortTextEditor question={question} />;
    case "CODE":
      return <CodeQuestionEditor question={question} />;
    case "STEPS":
      return <StepsEditor question={question} />;
    case "MULTI_PART":
      return <MultiPartEditor question={question} />;
    case "FIND_MISTAKE":
      return <FindMistakeEditor question={question} />;
    case "WORKED":
      return <WorkedEditor question={question} />;
    case "FILL_BLANKS":
      return <FillBlanksEditor question={question} />;
    case "ORDER_LINES":
      return <OrderLinesEditor question={question} />;
    case "PROJECT_STEP":
      // A step belongs to its project and is written with it, not one by one here.
      return <ProjectStepNotice />;
    default: {
      const _exhaustive: never = question.type;
      return _exhaustive;
    }
  }
}

type RubricItem = { point: string; marks: number };

/**
 * A competition problem: the answer to check, the scheme the working is
 * marked against, and the model solution the student reads afterwards.
 */
function WorkedEditor({ question }: { question: QuestionForEdit }) {
  const t = useT();
  const stored = question.correctAnswer as {
    finalAnswer?: string;
    answerMarks?: number;
    rubric?: RubricItem[];
    solution?: string;
    submission?: boolean;
  } | null;
  const [prompt, setPrompt] = useState(question.prompt);
  const [points, setPoints] = useState(question.points);
  const [explanation, setExplanation] = useState(question.explanation);
  const [finalAnswer, setFinalAnswer] = useState(stored?.finalAnswer ?? "");
  const [answerMarks, setAnswerMarks] = useState(stored?.answerMarks ?? 1);
  const [rubric, setRubric] = useState<RubricItem[]>(stored?.rubric?.length ? stored.rubric : [{ point: "", marks: 1 }]);
  const [solution, setSolution] = useState(stored?.solution ?? "");
  const { pending, saved, error, save } = useSave(question.id);

  const update = (i: number, patch: Partial<RubricItem>) => setRubric((prev) => prev.map((item, j) => (j === i ? { ...item, ...patch } : item)));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // An empty marking point would be a mark nobody can award.
        save({
          prompt,
          points,
          explanation,
          options: [],
          // submission isn't edited here; keep it, so a project hand-in stays one.
          correctAnswer: { finalAnswer, answerMarks, rubric: rubric.filter((r) => r.point.trim() !== ""), solution, submission: stored?.submission ?? false },
        });
      }}
      className="space-y-3"
    >
      <MetaFields
        prompt={prompt}
        setPrompt={setPrompt}
        points={points}
        setPoints={setPoints}
        explanation={explanation}
        setExplanation={setExplanation}
      />
      <div className="flex flex-wrap gap-3">
        <div className="min-w-[12rem] flex-1">
          <label className={labelCls} htmlFor={`final-${question.id}`}>
            {t("worked.finalAnswer")}
          </label>
          <input
            id={`final-${question.id}`}
            value={finalAnswer}
            onChange={(e) => setFinalAnswer(e.target.value)}
            placeholder="42"
            className={inputCls}
          />
        </div>
        <div className="w-28">
          <label className={labelCls} htmlFor={`amarks-${question.id}`}>
            {t("worked.answerMarks")}
          </label>
          <input
            id={`amarks-${question.id}`}
            type="number"
            min="0"
            step="0.5"
            value={answerMarks}
            onChange={(e) => setAnswerMarks(Math.max(0, Number(e.target.value)))}
            className={inputCls}
          />
        </div>
      </div>
      <p className={hintCls}>{t("worked.answerMarksHint")}</p>

      <div>
        <label className={labelCls}>{t("worked.rubric")}</label>
        <p className={hintCls}>{t("worked.rubricHint")}</p>
        <div className="mt-1.5 space-y-2">
          {rubric.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={item.point}
                onChange={(e) => update(i, { point: e.target.value })}
                placeholder={t("worked.rubricPoint")}
                className={`${inputCls} flex-1`}
              />
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={item.marks}
                onChange={(e) => update(i, { marks: Math.max(0.5, Number(e.target.value)) })}
                aria-label={t("worked.marks")}
                className={`${inputCls} w-20`}
              />
              <button
                type="button"
                onClick={() => setRubric((prev) => prev.filter((_, j) => j !== i))}
                disabled={rubric.length <= 1}
                aria-label={t("qEditor.removePart")}
                className="text-xs text-red-500 disabled:opacity-30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        {rubric.length < 10 && (
          <button type="button" onClick={() => setRubric((prev) => [...prev, { point: "", marks: 1 }])} className={`${smallBtn} mt-1.5`}>
            {t("worked.addRubric")}
          </button>
        )}
      </div>

      <div>
        <label className={labelCls} htmlFor={`sol-${question.id}`}>
          {t("worked.solution")}
        </label>
        <textarea
          id={`sol-${question.id}`}
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          rows={5}
          className={inputCls}
        />
        <p className={hintCls}>{t("worked.solutionHint")}</p>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function ProjectStepNotice() {
  const t = useT();
  return <p className="rounded-md bg-indigo-50 px-3 py-2 text-sm text-indigo-800">{t("qEditor.projectStepNotice")}</p>;
}
