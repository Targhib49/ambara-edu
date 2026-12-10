"use client";

// Client-side test-case runner for CODE quiz questions (spec §5 v2). The
// actual execution lives in the Pyodide Web Worker (src/lib/pyodideWorker.ts)
// so runs never block the UI thread and infinite loops get terminated.

import { runTestCases as runInWorker } from "@/lib/pyodideWorker";
import type { TestCase, TestResult } from "@/lib/quiz/schema";

/**
 * Runs the student's code against every test case. A case with a `call`
 * (a function problem) runs the student's code followed by that call, so
 * cases that share the plain program still run together in one batch.
 */
export async function runTestCases(code: string, testCases: TestCase[]): Promise<TestResult[]> {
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
