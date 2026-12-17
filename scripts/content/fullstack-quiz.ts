/**
 * The shared vocabulary of the Full Stack course (Dec 2026), English. Lessons
 * and questions are written as code; scripts/setup-fullstack-chapter.ts builds
 * them with fullstack-build.ts, running every program in real Node and again
 * in the app's own runner, so no output on the page or in a key is typed by hand.
 *
 * Lesson blocks:
 *   md       Markdown
 *   example  code plus its real output
 *   crash    a program that throws: what it printed first, then the error
 *   mistake  broken code, what really happens, the fix and its output
 *   guided   a GUIDED_CODE block (JavaScript); each step's expected output is
 *            its solution's real output, and the program before the step must not pass
 *   try      a task, a JS scratchpad, and the target output of a solution
 *   web      a web editor block (HTML/CSS/JS or React files), shown as is
 *
 * Question kinds (as python-quiz.ts, minus Python-only ones):
 *   output   "What does this print?": options; the key is whichever equals the
 *            real output (ERROR = throws at once; lines then ERROR = prints, then throws)
 *   typed    the same, typed (one line of output)
 *   error    which error it throws (options: error names, e.g. "TypeError")
 *   choice / multi   concept questions with fixed answers (0-based)
 *   mistake  pick the wrong line (FIND_MISTAKE); `fixed` proves it is wrong
 *   fix / write  CODE, auto-graded from tests; `call` tests for functions
 *   blanks   [___] gaps; every accepted filling must print the same as the first
 *   order    lines to put in order: no other order may print the same
 *   vars     the values of variables at the end (STEPS), as console.log prints them
 */

/** An option that stands for "the program throws". */
export const ERROR = "!error";

export type JsTest = { input?: string; call?: string; hidden?: boolean };

export type GuidedStepSource = {
  title: string;
  instructions: string;
  stdin?: string;
  hints?: string[];
  codeChecks?: { pattern: string; message: string }[];
  /** The whole program once this step is done. Never reaches the page. */
  solution: string;
};

export type BlockSource =
  | { kind: "md"; text: string }
  | { kind: "example"; code: string; lead?: string; lang?: "javascript" | "typescript" }
  | { kind: "crash"; code: string; lead?: string }
  | { kind: "mistake"; title: string; code: string; explain: string; fix: string }
  | { kind: "guided"; title: string; intro: string; starterCode: string; steps: GuidedStepSource[] }
  | { kind: "try"; title: string; task: string; starterCode: string; solution: string }
  | { kind: "web"; mode: "web" | "react"; files: Record<string, string> };

export type LessonSource = { title: string; blocks: BlockSource[] };

type Base = {
  /** Default: 1 for reading questions, 2 for blanks/order, 3 for code. */
  points?: number;
  explanation: string;
  /** Step hints, shown one at a time in a Warm-up. Required there. */
  hints?: string[];
};

export type JsQuestion = Base &
  (
    | { kind: "output"; prompt?: string; code: string; options: string[] }
    | { kind: "typed"; prompt?: string; code: string }
    | { kind: "error"; prompt?: string; code: string; options: string[] }
    | { kind: "choice"; prompt: string; options: string[]; answer: number }
    | { kind: "multi"; prompt: string; options: string[]; answer: number[] }
    | { kind: "mistake"; prompt?: string; code: string; wrongLine: number; fixed: string }
    | { kind: "fix"; prompt: string; starter: string; solution: string; tests?: JsTest[] }
    | { kind: "write"; prompt: string; starter?: string; solution: string; tests?: JsTest[] }
    | { kind: "blanks"; prompt: string; code: string; answers: string[][] }
    | { kind: "order"; prompt: string; lines: string[]; distractors?: string[] }
    | { kind: "vars"; prompt?: string; code: string; vars: string[] }
  );

/** One lesson with its pair: a Warm-up (WARMUP, hints) then a Check (CHECK, graded). */
export type PairedLesson = { lesson: LessonSource; warmup: JsQuestion[]; check: JsQuestion[] };

export type JsChapter = {
  /** "Chapter N: …" */
  chapterTitle: string;
  lessons: PairedLesson[];
  /** 25 each, closing the chapter. A test question may not repeat a pair question or the other test. */
  unitTest: JsQuestion[];
  challengeTest: JsQuestion[];
};

export const COURSE_TITLE = "Full Stack Web Development with Next.js";
export const COURSE_DESCRIPTION =
  "Build and ship real web apps: HTML, CSS and JavaScript, then TypeScript, React, Next.js, Postgres and Prisma, ending with a full app of your own on a live URL. For learners who can already program a little.";

export const warmupTitle = (lesson: string) => `${lesson} — Warm-up`;
export const checkTitle = (lesson: string) => `${lesson} — Check`;

export const TEST_SIZE = 25;
export const TEST_POINTS = 4;
export const TEST_SETTINGS = {
  unit: { style: "TRYOUT", timeLimitMinutes: 60, maxAttempts: 2, randomizeQuestionOrder: true },
  challenge: { style: "EXAM", timeLimitMinutes: 90, maxAttempts: 1, randomizeQuestionOrder: true },
} as const;

/** "Chapter 4: JavaScript Essentials" → "Chapter 4 Unit Test — JavaScript Essentials". */
export function testTitle(chapterTitle: string, kind: "unit" | "challenge"): string {
  const m = chapterTitle.match(/^Chapter (\d+): (.+)$/);
  if (!m) throw new Error(`not a "Chapter N: …" title: ${chapterTitle}`);
  return `Chapter ${m[1]} ${kind === "unit" ? "Unit Test" : "Challenge Test"} — ${m[2]}`;
}

export const md = (...lines: string[]): BlockSource => ({ kind: "md", text: lines.join("\n") });
/** Code written as a template literal: drops the first newline and trailing space. */
export const js = (source: string) => source.replace(/^\n/, "").replace(/\s+$/, "");

export const GUIDED_TAIL =
  "Do one step, then press **✓ Check step**. Your program runs and its output is compared with the *Expected output*. Once it matches, the next step opens and you keep building on the same code. Your code is saved as you go.";
