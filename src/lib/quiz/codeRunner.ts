"use client";

// Client-side test-case runner for CODE quiz questions (spec §5 v2). Python
// runs in the Pyodide Web Worker (src/lib/pyodideWorker.ts) so runs never
// block the UI thread and infinite loops get terminated. C++ is compiled on
// the server (/api/run/cpp/tests); JavaScript and TypeScript run in their own
// worker (src/lib/js/runner.ts). Either way the outputs are compared here.

import { normalizeOutput, runTestCases as runInWorker } from "@/lib/pyodideWorker";
import type { TestCase, TestResult } from "@/lib/quiz/schema";
import type { CppCaseOutcome } from "@/app/api/run/cpp/tests/route";
import { runJsTests } from "@/lib/js/runner";
import { runSqlTests } from "@/lib/sql/runner";

export type CodeLanguage = "python" | "cpp" | "javascript" | "typescript" | "sql";
/** SQL questions: the dataset the tests run on, and how rows are compared (see the CODE schema). */
export type SqlOptions = { dataset: string; ordered?: boolean; names?: boolean };

/** The C++ compiler service couldn't be reached: the tests didn't run at all. */
export class CodeRunUnavailableError extends Error {
  constructor() {
    super("The C++ compiler could not be reached. Try again in a moment.");
  }
}

/**
 * Runs the student's code against every test case. A case with a `call` (a
 * function problem) runs the student's code followed by that call: for
 * Python the call is appended, for C++ it is the body of an appended main().
 */
export async function runTestCases(code: string, testCases: TestCase[], language: CodeLanguage = "python", sql?: SqlOptions): Promise<TestResult[]> {
  if (language === "sql") return runSqlTests(code, testCases, sql ?? { dataset: "blank" });
  if (language === "cpp") return runCpp(code, testCases);
  if (language === "javascript" || language === "typescript") return runJsTests(code, testCases, language);
  if (!testCases.some((tc) => tc.call)) return runInWorker(code, testCases);
  const results: TestResult[] = new Array(testCases.length);
  const plain = testCases.map((tc, i) => ({ tc, i })).filter(({ tc }) => !tc.call);
  if (plain.length > 0) {
    const out = await runInWorker(code, plain.map(({ tc }) => tc));
    plain.forEach(({ i }, k) => (results[i] = out[k]));
  }
  for (const [i, tc] of testCases.entries()) {
    if (!tc.call) continue;
    const [out] = await runInWorker(`${code}\n\n${tc.call}\n`, [tc]);
    results[i] = out;
  }
  return results;
}

async function runCpp(code: string, testCases: TestCase[]): Promise<TestResult[]> {
  let response: Response;
  try {
    response = await fetch("/api/run/cpp/tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, cases: testCases.map((tc) => ({ input: tc.input, ...(tc.call ? { call: tc.call } : {}) })) }),
    });
  } catch {
    throw new CodeRunUnavailableError();
  }
  if (response.status === 502) throw new CodeRunUnavailableError();
  if (!response.ok) throw new Error(response.status === 429 ? "Too many runs in a minute. Wait a moment and try again." : "The tests could not run.");
  const { outcomes } = (await response.json()) as { outcomes: CppCaseOutcome[] };
  return testCases.map((tc, i) => {
    const outcome = outcomes[i] ?? { output: "", ok: false };
    const actualOutput = outcome.output.slice(0, 4000);
    return { passed: outcome.ok && normalizeOutput(actualOutput) === normalizeOutput(tc.expectedOutput), actualOutput };
  });
}

/**
 * The response a CODE answer is submitted with: the code plus a fresh run of
 * its tests. When the compiler service is down the answer is still handed in,
 * flagged so the tutor marks it rather than the tests.
 */
export async function codeResponse(
  code: string,
  question: { testCases: TestCase[]; language?: CodeLanguage; sql?: SqlOptions }
): Promise<{ code: string; testResults: TestResult[]; unavailable?: boolean }> {
  if (!code.trim() || question.testCases.length === 0) return { code, testResults: [] };
  try {
    return { code, testResults: await runTestCases(code, question.testCases, question.language, question.sql) };
  } catch (err) {
    if (err instanceof CodeRunUnavailableError) return { code, testResults: [], unavailable: true };
    throw err;
  }
}
