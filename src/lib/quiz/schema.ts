import { z } from "zod";
import { QuestionType } from "@/generated/prisma/enums";
import { OPTION_LETTERS } from "@/lib/quiz/letters";
import { projectStepResponseSchema, projectStepSchema } from "@/lib/projects/schema";

const LETTER = z.enum(OPTION_LETTERS);

/** How a gap is written in a FILL_BLANKS question's code. */
export const BLANK_MARK = "[___]";

export const testCaseSchema = z.object({
  input: z.string(), // fed to the program as stdin
  expectedOutput: z.string(), // compared against captured stdout
  /**
   * Code run after the student's program, for a problem that asks for a
   * function ("def terbesar(angka): …"): `print(terbesar([3, 9, 2]))`. Its
   * output is what gets compared, so the student writes the function only.
   */
  call: z.string().optional(),
  /**
   * Run with the others but not shown before submitting: the student sees
   * only that it passed or failed, so the visible examples can't simply be
   * printed back. Checks still run in the browser (same trust model as every
   * code question), so this hides the answer from view, not from a determined
   * student — the review is the backstop.
   */
  hidden: z.boolean().optional(),
});
export type TestCase = z.infer<typeof testCaseSchema>;

/**
 * correctAnswer shape per question type — validated the same way ContentBlock.data
 * is (see src/lib/blocks/schema.ts). CODE questions imported before the runner
 * phase stored `{}` — the default keeps them parsing as "no test cases"
 * (manual review only).
 */
/** TKP-style graded options: every option earns 1–5 of 5, none is simply wrong. */
export const optionScoresSchema = z.partialRecord(LETTER, z.number().int().min(1).max(5));
export type OptionScores = z.infer<typeof optionScoresSchema>;

export const correctAnswerSchemas = {
  /**
   * `letter` is the right option. With `scores` (the CPNS TKP shape) every
   * option earns a share of the points instead: scores[letter] / 5. `letter`
   * must then be the 5-point option, so everything that only knows "the right
   * answer" (answer keys, mastery, the board) still points at the best one.
   */
  MULTIPLE_CHOICE: z
    .object({ letter: LETTER, scores: optionScoresSchema.optional() })
    .refine((a) => !a.scores || a.scores[a.letter] === 5, {
      message: "with scores, the answer letter must be the option that scores 5",
      path: ["scores"],
    }),
  MULTI_SELECT: z.object({ letters: z.array(LETTER).min(1) }),
  NUMERIC: z.object({ value: z.number(), tolerance: z.number().min(0) }),
  SHORT_TEXT: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("exact"), value: z.string().min(1) }),
    z.object({ kind: z.literal("regex"), pattern: z.string().min(1), flags: z.string().default("i") }),
  ]),
  CODE: z.object({
    testCases: z.array(testCaseSchema).max(20).default([]),
    /** What the editor starts with: broken code to fix, or a function header to fill in. */
    starterCode: z.string().default(""),
    /**
     * Grade on the tests alone (points × share passed) instead of sending the
     * question to the tutor's review queue. For practice-heavy courses where
     * every lesson has code questions; the tutor can still adjust on review.
     */
    autoGrade: z.boolean().default(false),
    /**
     * python runs in the browser (Pyodide); cpp is compiled on the server via
     * /api/run/cpp/tests. For cpp, a test's `call` is the body of a `main()`
     * appended to the student's code, so they write everything but main.
     * javascript/typescript run in the browser (public/js-worker.js); a
     * test's `call` is appended, like Python. sql runs on Postgres in the
     * browser (PGlite, public/vendor/pglite/): see `sql`.
     */
    language: z.enum(["python", "cpp", "javascript", "typescript", "sql"]).default("python"),
    /**
     * sql only. Each test runs the student's script on a fresh copy of
     * `dataset` (public/sql-datasets/<name>.sql) plus the test's `input`
     * (extra setup SQL, so hidden tests can use different rows). The last
     * result's rows are compared with `expectedOutput`, made by
     * canonicalResult (src/lib/sql/engine.ts) from the reference answer: in
     * any order unless `ordered`, column names only when `names`.
     */
    sql: z
      .object({ dataset: z.string().regex(/^[a-z0-9-]+$/), ordered: z.boolean().default(false), names: z.boolean().default(false) })
      .optional(),
  }),
  /**
   * Code with gaps. `code` marks each gap with [___]; `blanks[i].answers` are
   * the accepted fillings for the i-th gap, compared as code (spacing around
   * symbols doesn't matter, letter case does).
   */
  FILL_BLANKS: z
    .object({
      code: z.string().min(1),
      blanks: z.array(z.object({ answers: z.array(z.string().min(1)).min(1) })).min(1).max(10),
      /** In C++ 'a' (a char) and "a" (a string) differ; in Python they're the same string. In SQL keywords ignore case. */
      language: z.enum(["python", "cpp", "sql"]).default("python"),
    })
    .refine((a) => a.code.split(BLANK_MARK).length - 1 === a.blanks.length, {
      message: "the code needs exactly one [___] per blank",
      path: ["blanks"],
    }),
  /**
   * Lines of code to put in order. `lines` is the right program, top to
   * bottom, each with its indentation; `distractors` are extra lines that
   * belong nowhere and must be left out.
   */
  ORDER_LINES: z.object({
    lines: z.array(z.string().min(1)).min(2).max(15),
    distractors: z.array(z.string().min(1)).max(5).default([]),
  }),
  // A problem worked through in order: each step asks something and expects
  // one short answer, checked the same way a short text answer is.
  STEPS: z.object({
    steps: z.array(z.object({ prompt: z.string(), answer: z.string() })).min(1).max(10),
  }),
  // One stem with parts (a), (b), (c) — the Cambridge shape. `marks` weighs a
  // part against the others; the question's own points are split by them.
  MULTI_PART: z.object({
    parts: z.array(z.object({ prompt: z.string(), marks: z.number().positive(), answer: z.string() })).min(1).max(8),
  }),
  // A worked solution with exactly one wrong line. An empty `correction` means
  // spotting the line is the whole task.
  FIND_MISTAKE: z
    .object({
      lines: z.array(z.string()).min(2).max(12),
      wrongIndex: z.number().int().min(0),
      correction: z.string().default(""),
    })
    // A wrong line past the end would save fine and never be answerable.
    .refine((a) => a.wrongIndex < a.lines.length, { message: "wrongIndex must point at one of the lines", path: ["wrongIndex"] }),
  // One step of a guided project — see src/lib/projects/schema.ts.
  PROJECT_STEP: projectStepSchema,
  /**
   * A competition problem written out: the student shows the working and,
   * usually, states a final answer. The answer is checked on the spot; the
   * working is marked by the tutor against `rubric`, the way an olympiad
   * script is marked. `finalAnswer` empty means the problem is a proof, with
   * nothing to check automatically.
   */
  WORKED: z.object({
    finalAnswer: z.string().default(""),
    /** Marks for stating the right answer; the rest of the question's points ride on the working. */
    answerMarks: z.number().min(0).default(1),
    rubric: z.array(z.object({ point: z.string().min(1), marks: z.number().positive() })).max(10).default([]),
    /** The model solution, shown once the work has been marked. */
    solution: z.string().default(""),
    /**
     * A project hand-in rather than a problem: the box asks for links and
     * notes, not working, and there's never a final answer to state.
     */
    submission: z.boolean().default(false),
  }),
} as const satisfies Record<QuestionType, z.ZodType>;

export type CorrectAnswerMap = {
  [K in QuestionType]: z.infer<(typeof correctAnswerSchemas)[K]>;
};

export function parseCorrectAnswer<K extends QuestionType>(type: K, data: unknown): CorrectAnswerMap[K] {
  return correctAnswerSchemas[type].parse(data) as CorrectAnswerMap[K];
}

export const testResultSchema = z.object({
  passed: z.boolean(),
  actualOutput: z.string(),
});
export type TestResult = z.infer<typeof testResultSchema>;

/**
 * Shape of a student's response per question type. CODE test results are
 * produced by the client-side Pyodide runner at submit time (spec §5 v2 —
 * there is no server-side Python, so the tutor review pass is the backstop
 * for anything that looks off). Pre-runner submissions lack the field.
 */
export const responseSchemas = {
  MULTIPLE_CHOICE: z.object({ letter: LETTER }),
  MULTI_SELECT: z.object({ letters: z.array(LETTER) }),
  NUMERIC: z.object({ value: z.number() }),
  SHORT_TEXT: z.object({ value: z.string() }),
  CODE: z.object({
    code: z.string(),
    testResults: z.array(testResultSchema).default([]),
    /** The tests couldn't run (the C++ compiler service was down): the tutor marks it. */
    unavailable: z.boolean().default(false),
  }),
  STEPS: z.object({ steps: z.array(z.string()).default([]) }),
  MULTI_PART: z.object({ parts: z.array(z.string()).default([]) }),
  FILL_BLANKS: z.object({ blanks: z.array(z.string()).default([]) }),
  /** The program as the student built it, top to bottom. */
  ORDER_LINES: z.object({ lines: z.array(z.string()).default([]) }),
  FIND_MISTAKE: z.object({
    lineIndex: z.number().int().min(0).nullable().default(null),
    correction: z.string().default(""),
  }),
  PROJECT_STEP: projectStepResponseSchema,
  WORKED: z.object({ working: z.string().default(""), finalAnswer: z.string().default("") }),
} as const satisfies Record<QuestionType, z.ZodType>;

export type ResponseMap = {
  [K in QuestionType]: z.infer<(typeof responseSchemas)[K]>;
};

export function parseResponse<K extends QuestionType>(type: K, data: unknown): ResponseMap[K] {
  return responseSchemas[type].parse(data) as ResponseMap[K];
}

export const submissionAnswerSchema = z.object({
  questionId: z.string(),
  response: z.unknown(),
});
export const submissionAnswersSchema = z.array(submissionAnswerSchema);
export type SubmissionAnswer = z.infer<typeof submissionAnswerSchema>;
