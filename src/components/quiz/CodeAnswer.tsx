"use client";

import { useEffect, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { editorLanguage } from "@/lib/code/editorLanguage";
import { runTestCases, type CodeLanguage, type SqlOptions } from "@/lib/quiz/codeRunner";
import type { TestCase, TestResult } from "@/lib/quiz/schema";
import { useT } from "@/lib/i18n/client";

type RunState = "idle" | "booting" | "running";

/**
 * Answer editor for CODE quiz questions: CodeMirror + an optional "Run tests"
 * preview of the visible test cases. The results shown here are informational —
 * the graded run happens at submit time in QuizTakeForm, so stale results
 * can never be submitted.
 */
export function CodeAnswer({
  testCases,
  initialCode,
  starterCode,
  language = "python",
  sql,
  onCodeChange,
}: {
  testCases: TestCase[];
  /** What the editor starts with before the student types: code to fix or complete. */
  starterCode?: string;
  /** Restores previously-typed code — needed when this component remounts
   * (e.g. navigating away from and back to the question in a one-at-a-time
   * exam flow), since CodeMirror otherwise always starts blank. */
  initialCode?: string;
  /** Python and JavaScript/TypeScript run in the browser; C++ is compiled on the server. */
  language?: CodeLanguage;
  /** SQL only: the dataset the tests run on, and how rows are compared. */
  sql?: SqlOptions;
  onCodeChange: (code: string) => void;
}) {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [runState, setRunState] = useState<RunState>("idle");
  const [results, setResults] = useState<TestResult[] | null>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    const view = new EditorView({
      doc: initialCode ?? starterCode ?? "",
      extensions: [
        basicSetup,
        editorLanguage(language),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onCodeChange(update.state.doc.toString());
            setResults(null); // edits invalidate the previewed results
          }
        }),
      ],
      parent: hostRef.current,
    });
    viewRef.current = view;
    return () => view.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function runPreview() {
    const view = viewRef.current;
    if (!view || runState !== "idle") return;
    const code = view.state.doc.toString();
    if (!code.trim()) return;
    try {
      setRunState("booting");
      const testResults = await runTestCases(code, testCases, language, sql);
      setResults(testResults);
    } catch (err) {
      setResults(
        testCases.map(() => ({
          passed: false,
          actualOutput: err instanceof Error ? err.message : String(err),
        }))
      );
    } finally {
      setRunState("idle");
    }
  }

  function resetToStarter() {
    const view = viewRef.current;
    if (!view || starterCode === undefined) return;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: starterCode } });
  }

  const passedCount = results?.filter((r) => r.passed).length ?? 0;
  const shown = testCases.filter((tc) => !tc.hidden);
  const hiddenCount = testCases.length - shown.length;

  return (
    <div className="overflow-hidden rounded-lg border border-line-strong">
      <div ref={hostRef} className="max-h-72 overflow-auto bg-surface text-sm [&_.cm-editor]:outline-none" />
      {shown.length > 0 && !results && (
        // The examples to aim for, before anything has run: LeetCode's "Contoh".
        <div className="space-y-1 border-t border-line bg-surface px-3 py-2 font-mono text-xs text-ink-subtle">
          {shown.map((tc, i) => (
            <p key={i} className="whitespace-pre-wrap break-words">
              {t("code.exampleN", { n: i + 1 })} {describeCase(tc, t)}
            </p>
          ))}
          {hiddenCount > 0 && <p className="font-sans">{t("code.hiddenCount", { n: hiddenCount })}</p>}
        </div>
      )}
      {(testCases.length > 0 || starterCode !== undefined) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-muted px-3 py-2">
          {testCases.length > 0 && (
            <button
              type="button"
              onClick={runPreview}
              disabled={runState !== "idle"}
              className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50"
            >
              {runState === "idle" ? t("code.runTests") : t("code.running")}
            </button>
          )}
          {testCases.length > 0 && (
            <span className="min-w-0 flex-1 text-xs text-ink-subtle">
              {results
                ? t(results.length === 1 ? "code.passedOne" : "code.passed", { passed: passedCount, total: results.length })
                : t(testCases.length === 1 ? "code.pendingOne" : "code.pending", { n: testCases.length })}
            </span>
          )}
          {starterCode !== undefined && (
            <button type="button" onClick={resetToStarter} className="ml-auto rounded-md px-2 py-1 text-xs text-ink-subtle hover:bg-surface-sunken hover:text-ink">
              ↺ {t("code.resetStarter")}
            </button>
          )}
        </div>
      )}
      {results && (
        <div className="divide-y divide-line-soft border-t border-line bg-surface">
          {results.map((r, i) => (
            <div key={i} className="flex items-start gap-3 px-3 py-2 text-xs">
              <span
                className={`mt-0.5 rounded-full px-2 py-0.5 font-medium ${
                  r.passed ? "bg-success-soft text-success-ink" : "bg-danger-soft text-danger-ink"
                }`}
              >
                {r.passed ? "✓" : "✗"}
              </span>
              {testCases[i]?.hidden ? (
                <p className="min-w-0 flex-1 text-ink-subtle">{t("code.hiddenTest")}</p>
              ) : (
                <div className="min-w-0 flex-1 space-y-0.5 font-mono">
                  {testCases[i]?.call && <p className="truncate text-ink-subtle">{t("code.callLabel", { value: testCases[i].call! })}</p>}
                  {testCases[i]?.input && (
                    <p className="truncate text-ink-subtle">{t("code.inputLabel", { value: testCases[i].input })}</p>
                  )}
                  <p className="truncate text-ink-subtle">{t("code.expectedLabel", { value: testCases[i]?.expectedOutput ?? "" })}</p>
                  <p className={`truncate ${r.passed ? "text-ink-soft" : "text-danger"}`}>
                    {t("code.gotLabel", { value: r.actualOutput.trim() || t("code.noOutput") })}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** One example as a line: what runs (the call, the input) and what it should print. */
function describeCase(tc: TestCase, t: ReturnType<typeof useT>): string {
  const parts = [
    tc.call ? t("code.callLabel", { value: tc.call }) : null,
    tc.input ? t("code.inputLabel", { value: tc.input.replace(/\n/g, " ⏎ ") }) : null,
    t("code.expectedLabel", { value: tc.expectedOutput.replace(/\n/g, " ⏎ ") }),
  ];
  return parts.filter(Boolean).join(" · ");
}
