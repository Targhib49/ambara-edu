/**
 * Quiz questions for the Basic Python chapters (Dec 2026 revamp), written as
 * code. scripts/setup-python-chapter.ts runs every program with Python 3.12
 * (the version Pyodide ships) and builds the answer keys and expected outputs
 * from what really happens, so no output is typed by hand:
 *
 *   output   "Apa output program ini?" — pick from options; the right one is
 *            whichever option equals the real output (ERROR = it raises at
 *            once; lines then ERROR on the last line = it prints, then stops)
 *   typed    the same, but the student types the output (a one-line output)
 *   error    which error the program stops with (options: error names)
 *   errorLine  which line Python reports it on (options: line numbers)
 *   choice   a concept question with a fixed answer (0-based index)
 *   multi    several right options
 *   mistake  pick the wrong line (FIND_MISTAKE); `fixed` is the right line,
 *            used only to prove the program really is wrong
 *   fix      CODE that opens with broken code to repair ("Perbaiki kode")
 *   write    CODE written from scratch, or a function to fill in (`call` tests)
 *   blanks   code with [___] gaps (FILL_BLANKS); every accepted filling must
 *            produce the same output as the first
 *   order    lines to put in order (ORDER_LINES); no other order of the lines
 *            may print the same thing, and no distractor may fit in anywhere
 *   vars     the value of variables when the program ends (STEPS)
 *
 * Code questions are auto-graded from their tests (no review queue).
 */
import type { LessonSource } from "./python-stepwise";

/** An option that stands for "the program stops with an error". */
export const ERROR = "!error";

export type PyTest = { input?: string; call?: string; hidden?: boolean };

type Base = {
  /** Default: 1 for reading questions, 2 for blanks/order, 3 for code. */
  points?: number;
  explanation: string;
  /** Step hints, shown one at a time in a Pemanasan. Required there. */
  hints?: string[];
};

export type PyQuestion = Base &
  (
    | { kind: "output"; prompt?: string; code: string; stdin?: string; options: string[] }
    | { kind: "typed"; prompt?: string; code: string; stdin?: string }
    /** Which error the program stops with: options are error names ("NameError"). */
    | { kind: "error"; prompt?: string; code: string; stdin?: string; options: string[] }
    /** Which line Python reports the error on: options are line numbers. */
    | { kind: "errorLine"; prompt?: string; code: string; stdin?: string; options: number[] }
    | { kind: "choice"; prompt: string; options: string[]; answer: number }
    | { kind: "multi"; prompt: string; options: string[]; answer: number[] }
    | { kind: "mistake"; prompt?: string; code: string; wrongLine: number; fixed: string; stdin?: string }
    | { kind: "fix"; prompt: string; starter: string; solution: string; tests?: PyTest[] }
    | { kind: "write"; prompt: string; starter?: string; solution: string; tests?: PyTest[] }
    | { kind: "blanks"; prompt: string; code: string; answers: string[][]; stdin?: string }
    | { kind: "order"; prompt: string; lines: string[]; distractors?: string[]; stdin?: string }
    | { kind: "vars"; prompt?: string; code: string; vars: string[] }
  );

/** One lesson with its after-lesson pair: a Pemanasan (WARMUP) then an Uji pemahaman (CHECK). */
export type PairedLesson = { lesson: LessonSource; warmup: PyQuestion[]; check: PyQuestion[] };

export type PyChapter = {
  /** "Bab N: …" — placed after the course's lower-numbered Bab chapters. */
  chapterTitle: string;
  lessons: PairedLesson[];
};

/** Pair quiz titles, in the house pattern "<lesson> — Pemanasan". */
export const warmupTitle = (lesson: string) => `${lesson} — Pemanasan`;
export const checkTitle = (lesson: string) => `${lesson} — Uji pemahaman`;
