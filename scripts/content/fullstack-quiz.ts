/**
 * The shared vocabulary of the Full Stack path's courses (Dec 2026), English. Lessons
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
 *   typeMistake  (TypeScript) the line the type checker reports, as FIND_MISTAKE
 *   pageQuery    a web page and a question about it; the key is what Chrome
 *                really computes (a style, a count, a text…)
 *   pageConsole  what the page's console shows once it has loaded
 *   pageMistake  the wrong line of one file of a page, proven by a page check
 *   pageBlanks   gaps in one file of a page, proven by a page check
 *
 * Page kinds and the web blocks are checked in real headless Chrome with the
 * site's own preview code (page-check.ts).
 *
 * SQL (course C, change E) has its own kinds, run on real Postgres (PGlite)
 * in Node by sql-build.ts, the same engine the site runs in the browser. Each
 * runs on a fresh copy of a dataset (public/sql-datasets/, default
 * tutorbook-v1) plus optional `setup` SQL:
 *   sqlExample  a query (or script) and what psql prints for it
 *   sqlMistake  broken SQL, what it really prints, why, and the fix
 *   sqlPad      a SQL scratchpad (CODE_EDITOR), with a task and target output when `solution` is given
 *   sqlGuided   a GUIDED_CODE block in SQL; each step's expected output is its solution's real output
 * and questions:
 *   sqlResult   "What does this return?": options are rows, one per line,
 *               values joined by " | " (NULL as NULL), in the query's order; or ERROR
 *   sqlValue    the one value a query returns, typed
 *   sqlWrite    CODE in SQL, auto-graded: the student's rows must match the
 *               solution's on the dataset and on each hidden `variants` setup
 *   sqlMistake  the wrong line (FIND_MISTAKE); `fixed` proves it
 *   sqlBlanks   [___] gaps; every accepted filling must return the same rows as the first
 *   sqlOrder    clauses to put in order; the right order must run
 *
 * A TypeScript chapter (`language: "typescript"`) also has the `typeError`
 * lesson block, and every program is type-checked in strict mode by the real
 * compiler. The site's editors don't type-check: they strip the types and run.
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
  /** TypeScript only: code the type checker rejects, its real error, why, and the fix (which must check clean). */
  | { kind: "typeError"; title: string; code: string; explain: string; fix: string }
  /** A web editor block; the page must load without errors (checked in Chrome). */
  | { kind: "web"; mode: "web" | "react"; files: Record<string, string>; tailwind?: boolean; /** the page is meant to show an uncaught error (it must). */ expectError?: boolean }
  /** A guided web exercise: each step's solution passes its checks in Chrome, and the files before it don't. */
  | { kind: "webGuided"; title: string; intro: string; starterFiles: Record<string, string>; steps: WebStepSource[]; tailwind?: boolean }
  /** SQL: the script and what psql prints. An error is allowed only with `expectError`. */
  | ({ kind: "sqlExample"; code: string; lead?: string; expectError?: boolean } & SqlData)
  | ({ kind: "sqlMistake"; title: string; code: string; explain: string; fix: string } & SqlData)
  | ({ kind: "sqlPad"; title?: string; task?: string; starterCode: string; solution?: string } & SqlData)
  | ({ kind: "sqlGuided"; title: string; intro: string; starterCode: string; steps: GuidedStepSource[] } & SqlData);

/** Where SQL runs: a dataset in public/sql-datasets/ (default: the chapter's, else tutorbook-v1) plus extra setup SQL. */
export type SqlData = { dataset?: string; setup?: string };

export type WebStepSource = {
  title: string;
  instructions: string;
  hints?: string[];
  /** Regexes over one file (`file`) or any file. */
  codeChecks?: { pattern: string; message: string; file?: string }[];
  /** Bodies of async functions of (document, $, $$, wait, logs), run in the page: throw or return false to fail. */
  domChecks?: { test: string; message: string }[];
  /** All files once this step is done. Never reaches the page. */
  solution: Record<string, string>;
};

/** Page options shared by the page question kinds. */
type PageOpts = {
  files: Record<string, string>;
  tailwind?: boolean;
  /** preview width in px (375 = phone). */
  width?: number;
  /** The page is meant to throw an uncaught error (it must); pageConsole then compares the console.log lines only. */
  expectError?: boolean;
};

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
    /** TypeScript only: the one line the type checker reports (FIND_MISTAKE); `fixed` must check clean. */
    | { kind: "typeMistake"; prompt?: string; code: string; wrongLine: number; fixed: string }
    /** A page question: the key is whichever option equals `expression` evaluated in the loaded page (Chrome). */
    | ({ kind: "pageQuery"; prompt: string; expression: string; options: string[] } & PageOpts)
    /** What the page's console shows after loading: the key is the real log, line by line. */
    | ({ kind: "pageConsole"; prompt?: string; options: string[] } & PageOpts)
    /** FIND_MISTAKE over one file of a page: `check` (a domCheck body) fails as written and passes with `fixed`. */
    | ({ kind: "pageMistake"; prompt: string; file: string; wrongLine: number; fixed: string; check: string } & PageOpts)
    /** FILL_BLANKS over one file of a page: every accepted filling passes `check`, and an empty gap doesn't. */
    | ({ kind: "pageBlanks"; prompt: string; file: string; answers: string[][]; check: string } & PageOpts)
    | ({ kind: "sqlResult"; prompt?: string; code: string; options: string[] } & SqlData)
    | ({ kind: "sqlValue"; prompt?: string; code: string } & SqlData)
    | ({
        kind: "sqlWrite";
        prompt: string;
        starter?: string;
        solution: string;
        /** Rows must come in the solution's order (the task asks for one). */
        ordered?: boolean;
        /** Column names must match too (the task names them). */
        names?: boolean;
        /** Extra setup SQL for hidden tests, so a hard-coded answer fails. */
        variants?: string[];
      } & SqlData)
    | ({ kind: "sqlMistake"; prompt?: string; code: string; wrongLine: number; fixed: string } & SqlData)
    | ({ kind: "sqlBlanks"; prompt: string; code: string; answers: string[][] } & SqlData)
    | ({ kind: "sqlOrder"; prompt: string; lines: string[]; distractors?: string[] } & SqlData)
  );

/** One lesson with its pair: a Warm-up (WARMUP, hints) then a Check (CHECK, graded). */
export type PairedLesson = { lesson: LessonSource; warmup: JsQuestion[]; check: JsQuestion[] };

export type JsChapter = {
  /** Which course the chapter belongs to; default course A. */
  course?: CourseInfo;
  /** "Chapter N: …" */
  chapterTitle: string;
  /**
   * typescript: every program is type-checked (strict) as well as run, and
   * must check clean unless the block or question is about a type error.
   * Default javascript.
   */
  language?: "javascript" | "typescript";
  /** SQL chapters: the dataset SQL blocks and questions use unless they name one. Default tutorbook-v1. */
  dataset?: string;
  lessons: PairedLesson[];
  /** 25 each, closing the chapter. A test question may not repeat a pair question or the other test. */
  unitTest: JsQuestion[];
  challengeTest: JsQuestion[];
};

/** One graded hand-in question of a project: the student's links and notes, marked by the tutor against `rubric`. */
export type SubmissionItem = {
  prompt: string;
  /** What earns the marks; the question is worth their sum. */
  rubric: { point: string; marks: number }[];
  /** Shown to the student once their hand-in has been marked. */
  solution?: string;
};

/**
 * A project chapter: lessons with no Warm-up or Check (guided exercises in
 * them are practice), then one hand-in quiz (CLASSIC) of WORKED questions
 * flagged `submission`, which the tutor marks.
 */
export type ProjectChapter = {
  kind: "project";
  course?: CourseInfo;
  /** "Chapter N: …" */
  chapterTitle: string;
  lessons: LessonSource[];
  submission: { title: string; maxAttempts: number; items: SubmissionItem[] };
};

export type CourseInfo = { title: string; description: string };

/** Course A of the "Full Stack Developer" path (docs/fullstack-course-proposal.md). */
export const COURSE_A: CourseInfo = {
  title: "Front End Development with React and Next.js",
  description:
    "Build modern front ends: HTML, CSS and Tailwind, JavaScript and TypeScript, then React from the component lifecycle to advanced patterns, and Next.js, ending with an app of your own on a live URL. For learners who can already program a little. Part of the Full Stack Developer path.",
};
/** Course B: chapter files set `course: COURSE_B`. */
export const COURSE_B: CourseInfo = {
  title: "Backend Development with Node.js, Express and Prisma",
  description:
    "Build the server side of a web app: Node.js and its event loop, HTTP and REST API design, Express, Prisma and PostgreSQL, authentication and security, modern backend architecture, caching, jobs and real time, testing, and shipping to production, ending with a real API of your own. For learners who know JavaScript. Part of the Full Stack Developer path.",
};

/** Course C of the "Full Stack Developer" path. Every query runs on real PostgreSQL in the browser (PGlite, change E). */
export const COURSE_C: CourseInfo = {
  title: "Databases: SQL and PostgreSQL from Queries to Advanced",
  description:
    "Learn SQL on real PostgreSQL, right in your browser: queries, joins, aggregation, subqueries and CTEs, window functions, changing data and constraints, schema design, indexes and query plans, transactions, and databases in production, ending with a schema and queries of your own. No experience needed. Part of the Full Stack Developer path.",
};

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
