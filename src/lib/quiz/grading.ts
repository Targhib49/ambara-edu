import type { QuestionType, SubmissionStatus } from "@/generated/prisma/enums";
import { parseCorrectAnswer, parseResponse } from "@/lib/quiz/schema";
import { projectStepShare } from "@/lib/projects/schema";

export type QuestionGrade = {
  status: "AUTO_GRADED" | "PENDING_REVIEW";
  correct: boolean | null; // null while pending review
  earnedPoints: number; // 0 while pending review
};

function tryParseResponse<K extends QuestionType>(type: K, response: unknown) {
  try {
    return parseResponse(type, response);
  } catch {
    return null;
  }
}

function safeRegexTest(pattern: string, flags: string, value: string) {
  try {
    return new RegExp(pattern, flags).test(value);
  } catch {
    return false;
  }
}

/**
 * Parses a plain decimal ("0.5"), a decimal written with a comma ("0,5" — how
 * an Indonesian student writes it) or a simple fraction ("1/2") into a number.
 *
 * Only a lone comma between digits is read as a decimal point. A dot stays a
 * decimal point, so "1.000" is still one, not a thousand — which is why plain
 * numbers belong in NUMERIC questions, not written answers.
 */
function parseNumericAnswer(s: string): number | null {
  const raw = s.trim();
  const trimmed = /^-?\d+,\d+$/.test(raw) ? raw.replace(",", ".") : raw;
  const fractionMatch = /^(-?\d+)\s*\/\s*(-?\d+)$/.exec(trimmed);
  if (fractionMatch) {
    const num = Number(fractionMatch[1]);
    const den = Number(fractionMatch[2]);
    if (den === 0 || !Number.isFinite(num) || !Number.isFinite(den)) return null;
    return num / den;
  }
  if (trimmed === "") return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

/**
 * Grades a single question's response. Never throws on a malformed response —
 * an unparseable answer is simply wrong, not review-worthy, except where the
 * spec calls for a pending_review fallback (short_text near-misses, code).
 */
export function gradeQuestion(
  question: { type: QuestionType; points: number; correctAnswer: unknown },
  response: unknown
): QuestionGrade {
  const { type, points } = question;

  switch (type) {
    case "CODE": {
      // Test results come from the client-side Pyodide runner (there is no
      // server-side Python). autoScore = points × fraction passed, but the
      // question always stays PENDING_REVIEW — the auto-score counts, and the
      // tutor still reviews code quality and can adjust via manualScore.
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const cases = correctAnswer.testCases;
      // An auto-graded question decides on its tests alone, so a blank one is
      // simply wrong rather than something for the tutor to look at.
      const auto = correctAnswer.autoGrade && cases.length > 0;
      if (!parsed || cases.length === 0) {
        return auto
          ? { status: "AUTO_GRADED", correct: false, earnedPoints: 0 }
          : { status: "PENDING_REVIEW", correct: null, earnedPoints: 0 };
      }
      // The tests never ran (the C++ compiler service was down): not the
      // student's fault, so the tutor marks it instead of the tests.
      if (parsed.unavailable) return { status: "PENDING_REVIEW", correct: null, earnedPoints: 0 };
      // Ignore any results beyond the question's own case count.
      const passed = parsed.testResults.slice(0, cases.length).filter((r) => r.passed).length;
      const earnedPoints = Math.round(points * (passed / cases.length) * 100) / 100;
      if (auto) return { status: "AUTO_GRADED", correct: passed === cases.length, earnedPoints };
      return { status: "PENDING_REVIEW", correct: null, earnedPoints };
    }

    case "FILL_BLANKS": {
      // Every gap carries the same weight, so half the gaps right is half the points.
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const given = parsed?.blanks ?? [];
      const right = correctAnswer.blanks.filter((blank, i) => blank.answers.some((a) => sameCode(a, given[i] ?? "", correctAnswer.language))).length;
      return {
        status: "AUTO_GRADED",
        correct: right === correctAnswer.blanks.length,
        earnedPoints: round2((points * right) / correctAnswer.blanks.length),
      };
    }

    case "ORDER_LINES": {
      // All or nothing: a program with two lines swapped is a different program.
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const given = parsed?.lines ?? [];
      const correct =
        given.length === correctAnswer.lines.length && correctAnswer.lines.every((line, i) => line.trimEnd() === (given[i] ?? "").trimEnd());
      return { status: "AUTO_GRADED", correct, earnedPoints: correct ? points : 0 };
    }

    case "MULTIPLE_CHOICE": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const correct = !!parsed && parsed.letter === correctAnswer.letter;
      // Graded options (CPNS TKP): every option earns its share, a blank earns 0.
      if (correctAnswer.scores) {
        const score = parsed ? (correctAnswer.scores[parsed.letter] ?? 0) : 0;
        return { status: "AUTO_GRADED", correct, earnedPoints: round2((points * score) / 5) };
      }
      return { status: "AUTO_GRADED", correct, earnedPoints: correct ? points : 0 };
    }

    case "MULTI_SELECT": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      if (!parsed) return { status: "AUTO_GRADED", correct: false, earnedPoints: 0 };
      const expected = new Set(correctAnswer.letters);
      const given = new Set(parsed.letters);
      const correct = expected.size === given.size && [...expected].every((l) => given.has(l));
      return { status: "AUTO_GRADED", correct, earnedPoints: correct ? points : 0 };
    }

    case "NUMERIC": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      if (!parsed) return { status: "AUTO_GRADED", correct: false, earnedPoints: 0 };
      const correct = Math.abs(parsed.value - correctAnswer.value) <= correctAnswer.tolerance;
      return { status: "AUTO_GRADED", correct, earnedPoints: correct ? points : 0 };
    }

    case "SHORT_TEXT": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      if (!parsed) return { status: "PENDING_REVIEW", correct: null, earnedPoints: 0 };
      const value = parsed.value.trim();
      // Fraction/decimal answers ("1/2" vs "0.5" vs "2/4") are equivalent —
      // if both sides parse as numbers we're confident enough to auto-grade
      // instead of sending an obviously-correct-just-differently-formatted
      // answer to manual review.
      if (correctAnswer.kind === "exact") {
        const studentNum = parseNumericAnswer(value);
        const correctNum = parseNumericAnswer(correctAnswer.value);
        if (studentNum !== null && correctNum !== null) {
          const correct = Math.abs(studentNum - correctNum) <= 1e-6;
          return { status: "AUTO_GRADED", correct, earnedPoints: correct ? points : 0 };
        }
      }
      const matched =
        correctAnswer.kind === "exact"
          ? value.toLowerCase() === correctAnswer.value.trim().toLowerCase()
          : safeRegexTest(correctAnswer.pattern, correctAnswer.flags, value);
      if (matched) return { status: "AUTO_GRADED", correct: true, earnedPoints: points };
      // A clean match auto-grades; anything else goes to pending review
      // rather than being marked wrong outright (spec §4).
      return { status: "PENDING_REVIEW", correct: null, earnedPoints: 0 };
    }

    case "STEPS": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const given = parsed?.steps ?? [];
      // Every step carries the same weight, so a half-finished problem scores half.
      const right = correctAnswer.steps.filter((step, i) => matchesWrittenAnswer(step.answer, given[i] ?? "")).length;
      const correct = right === correctAnswer.steps.length;
      return {
        status: "AUTO_GRADED",
        correct,
        earnedPoints: round2((points * right) / correctAnswer.steps.length),
      };
    }

    case "MULTI_PART": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const given = parsed?.parts ?? [];
      // Parts are weighted by their own marks — the exam-paper convention.
      const totalMarks = correctAnswer.parts.reduce((sum, part) => sum + part.marks, 0);
      const earnedMarks = correctAnswer.parts.reduce(
        (sum, part, i) => sum + (matchesWrittenAnswer(part.answer, given[i] ?? "") ? part.marks : 0),
        0
      );
      return {
        status: "AUTO_GRADED",
        correct: earnedMarks === totalMarks,
        earnedPoints: totalMarks === 0 ? 0 : round2((points * earnedMarks) / totalMarks),
      };
    }

    case "WORKED": {
      // Competition marking: a right final answer earns its share straight
      // away, and the working always goes to the tutor — which is the point
      // of the format, so this never auto-grades to "done".
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const rubricMarks = correctAnswer.rubric.reduce((sum, item) => sum + item.marks, 0);
      const totalMarks = correctAnswer.answerMarks + rubricMarks;
      const answered = correctAnswer.finalAnswer.trim() !== "" && matchesWrittenAnswer(correctAnswer.finalAnswer, parsed?.finalAnswer ?? "");
      const earnedPoints = answered && totalMarks > 0 ? round2((points * correctAnswer.answerMarks) / totalMarks) : 0;
      return { status: "PENDING_REVIEW", correct: null, earnedPoints };
    }

    case "FIND_MISTAKE": {
      const correctAnswer = parseCorrectAnswer(type, question.correctAnswer);
      const parsed = tryParseResponse(type, response);
      const foundLine = parsed?.lineIndex === correctAnswer.wrongIndex;
      const wantsCorrection = correctAnswer.correction.trim() !== "";
      if (!wantsCorrection) {
        return { status: "AUTO_GRADED", correct: foundLine, earnedPoints: foundLine ? points : 0 };
      }
      // Spotting the line and fixing it are worth half each.
      const fixed = matchesWrittenAnswer(correctAnswer.correction, parsed?.correction ?? "");
      const share = (foundLine ? 0.5 : 0) + (fixed ? 0.5 : 0);
      return { status: "AUTO_GRADED", correct: foundLine && fixed, earnedPoints: round2(points * share) };
    }

    case "PROJECT_STEP": {
      // The step's own checks ran in the browser and decided pass or fail;
      // what reaches the grade is how many tries it took. Like code, it always
      // goes to the tutor, who reads the finished project and can adjust.
      const parsed = tryParseResponse(type, response);
      const earned = parsed?.passed ? round2(points * projectStepShare(parsed.failedChecks)) : 0;
      return { status: "PENDING_REVIEW", correct: null, earnedPoints: earned };
    }
  }
}

/**
 * Compares one short written answer with the expected one, the way SHORT_TEXT
 * does: trimmed and case-insensitive, and numerically when both sides are
 * numbers, so "0.5", "1/2" and "2/4" agree.
 */
export function matchesWrittenAnswer(expected: string, given: string): boolean {
  const left = expected.trim();
  const right = given.trim();
  if (right === "") return false;
  const expectedNum = parseNumericAnswer(left);
  const givenNum = parseNumericAnswer(right);
  if (expectedNum !== null && givenNum !== null) return Math.abs(expectedNum - givenNum) <= 1e-6;
  return left.toLowerCase() === right.toLowerCase();
}

/**
 * Grades a question the way its quiz scores it. A quiz with a wrongPenalty
 * (minus scoring: +4 right, −1 wrong, 0 blank) takes that many points off for
 * an answered multiple-choice question that is wrong; a blank one stays at 0.
 * Short answers and worked solutions in the same quiz are never minus-scored,
 * as in OSN, where only the multiple-choice part loses points.
 */
export function gradeForQuiz(
  quiz: { wrongPenalty: number | null },
  question: { type: QuestionType; points: number; correctAnswer: unknown },
  response: unknown
): QuestionGrade {
  const grade = gradeQuestion(question, response);
  if (!quiz.wrongPenalty || question.type !== "MULTIPLE_CHOICE" || grade.status !== "AUTO_GRADED" || grade.correct !== false || grade.earnedPoints !== 0) return grade;
  if (tryParseResponse(question.type, response) === null) return grade; // left blank
  return { ...grade, earnedPoints: -quiz.wrongPenalty };
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Whether a gap's filling is the same code as an accepted one. Spacing next
 * to symbols doesn't change Python's meaning (`x+1` is `x + 1`, `print (x)` is
 * `print(x)`), so it is ignored; spacing between words (`x in y`), everything
 * inside a string literal, and letter case all count; 'a' and "a" are the same.
 */
export function sameCode(expected: string, given: string, language: "python" | "cpp" | "sql" = "python"): boolean {
  const right = normalizeCode(given, language);
  return right !== "" && normalizeCode(expected, language) === right;
}

function normalizeCode(code: string, language: "python" | "cpp" | "sql"): string {
  // Split off string literals so the spacing inside them is kept as written.
  return code
    .trim()
    .split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/)
    .map((part, i) => {
      // 'teks' and "teks" are the same string in Python; in C++ 'a' is a char.
      if (i % 2 === 1) return language === "python" && part.startsWith("'") && !part.includes('"') ? `"${part.slice(1, -1)}"` : part;
      const spaced = part.replace(/\s+/g, " ").replace(/\s*([^\w\s])\s*/g, "$1");
      // SQL keywords and unquoted names ignore case ("SELECT" = "select"); 'text' and "Names" keep theirs.
      return language === "sql" ? spaced.toLowerCase() : spaced;
    })
    .join("");
}

/** Aggregates per-question grades into the Submission-level fields. */
export function aggregateSubmission(grades: QuestionGrade[]): {
  autoScore: number;
  status: SubmissionStatus;
} {
  const autoScore = grades.reduce((sum, g) => sum + g.earnedPoints, 0);
  const status: SubmissionStatus = grades.some((g) => g.status === "PENDING_REVIEW")
    ? "PENDING_REVIEW"
    : "AUTO_GRADED";
  return { autoScore, status };
}
