/**
 * Chapter tests for the revamped Basic Python course (Targhib, 2026-12-04):
 * every "Bab N" closes with two timed tests, written as code questions
 * (python-quiz.ts kinds) and built by scripts/setup-python-tests.ts.
 *
 *   Ujian Bab N            TRYOUT, 60 min, 2 tries
 *   Ujian Tantangan Bab N  EXAM,   90 min, 1 try
 *
 * Each is 25 questions at 4 points (100 in all), shuffled, auto-graded
 * (code questions too) and never minus-scored. A test question may not repeat
 * one from the chapter's after-lesson pairs or from the other test.
 */
import type { PyQuestion } from "./python-quiz";

export const TEST_SIZE = 25;
export const TEST_POINTS = 4;

export type PyTestSet = {
  /** The chapter the tests close, e.g. "Bab 1: Mengenal Python". */
  chapterTitle: string;
  normal: PyQuestion[];
  challenge: PyQuestion[];
};

export type TestKind = "normal" | "challenge";

export const TEST_SETTINGS = {
  normal: { style: "TRYOUT", timeLimitMinutes: 60, maxAttempts: 2, randomizeQuestionOrder: true },
  challenge: { style: "EXAM", timeLimitMinutes: 90, maxAttempts: 1, randomizeQuestionOrder: true },
} as const;

/** "Bab 1: Mengenal Python" → "Ujian Bab 1 — Mengenal Python" / "Ujian Tantangan Bab 1 — Mengenal Python". */
export function testTitle(chapterTitle: string, kind: TestKind): string {
  const m = chapterTitle.match(/^Bab (\d+): (.+)$/);
  if (!m) throw new Error(`not a "Bab N: …" title: ${chapterTitle}`);
  return `${kind === "normal" ? "Ujian" : "Ujian Tantangan"} Bab ${m[1]} — ${m[2]}`;
}
