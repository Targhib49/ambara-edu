/**
 * Quiz questions for the revamped C++ chapters (Dec 2026), written as code.
 * cpp-quiz-build.ts compiles and runs every program with GCC and builds the
 * answer keys from what really happens, so no output is typed by hand:
 *
 *   output       "What does this program print?" — pick an option; the right
 *                one is whichever equals the real outcome. COMPILE = it doesn't
 *                compile; CRASH = it crashes (after printing anything before it,
 *                e.g. "1\n2\n" + CRASH)
 *   typed        the same, but the student types the output (one line)
 *   compileLine  which line GCC rejects (options: line numbers)
 *   choice       a concept question with a fixed answer (0-based index)
 *   multi        several right options
 *   mistake      pick the wrong line (FIND_MISTAKE); `fixed` is the right line,
 *                used only to prove the program really is wrong
 *   fix          CODE that opens with broken code to repair
 *   write        CODE written from a starter; `call` tests append a main()
 *                that calls the student's functions (the server does the same)
 *   blanks       code with [___] gaps (FILL_BLANKS); every accepted filling
 *                must print the same as the first
 *   order        lines to put in order (ORDER_LINES), placed where `harness`
 *                says `@@LINES@@`; no other order may print the same, and no
 *                distractor may fit in anywhere
 *
 * Code questions are auto-graded from their tests (no review queue).
 */
import type { LessonSource } from "./cpp-build";

export const COMPILE = "!compile";
export const CRASH = "!crash";

export type CppTest = { input?: string; call?: string; hidden?: boolean };

type Base = {
  /** Default: 1 for reading questions, 2 for blanks/order, 3 for code. */
  points?: number;
  explanation: string;
  /** Step hints, shown one at a time in a Warm-up. Required there. */
  hints?: string[];
};

export type CppQuestion = Base &
  (
    | { kind: "output"; prompt?: string; code: string; stdin?: string; options: string[] }
    | { kind: "typed"; prompt?: string; code: string; stdin?: string }
    | { kind: "compileLine"; prompt?: string; code: string; options: number[] }
    | { kind: "choice"; prompt: string; options: string[]; answer: number }
    | { kind: "multi"; prompt: string; options: string[]; answer: number[] }
    | { kind: "mistake"; prompt?: string; code: string; wrongLine: number; fixed: string }
    | { kind: "fix"; prompt: string; starter: string; solution: string; tests?: CppTest[] }
    | { kind: "write"; prompt: string; starter?: string; solution: string; tests?: CppTest[] }
    | { kind: "blanks"; prompt: string; code: string; answers: string[][]; stdin?: string }
    | { kind: "order"; prompt: string; harness: string; lines: string[]; distractors?: string[] }
  );

/** One lesson with its after-lesson pair: a Warm-up (WARMUP) then a Check (CHECK). */
export type PairedLesson = { lesson: LessonSource; warmup: CppQuestion[]; check: CppQuestion[] };

/** A chapter: a slides lesson first (from a lecture deck), then the paired lessons. */
export type CppChapter = {
  /** "Chapter N: …" */
  chapterTitle: string;
  slides?: { title: string; file: string; outline: string };
  lessons: PairedLesson[];
};

export const warmupTitle = (lesson: string) => `${lesson} — Warm-up`;
export const checkTitle = (lesson: string) => `${lesson} — Check`;

/** A chapter test: TRYOUT, timed, a set number of tries. */
export type CppChapterTest = { title: string; timeLimitMinutes: number; maxAttempts: number; questions: CppQuestion[] };
