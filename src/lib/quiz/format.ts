import type { QuestionType, SubmissionStatus } from "@/generated/prisma/enums";
import type { MessageKey } from "@/lib/i18n/messages";
import { parseCorrectAnswer, parseResponse } from "@/lib/quiz/schema";

/** Dictionary key for a submission status. */
export const submissionStatusKey = (status: SubmissionStatus) => `submission.${status}` as MessageKey;

export const SUBMISSION_STATUS_BADGE_CLASS: Record<SubmissionStatus, string> = {
  AUTO_GRADED: "bg-green-100 text-green-700",
  PENDING_REVIEW: "bg-amber-100 text-amber-700",
  REVIEWED: "bg-blue-100 text-blue-700",
};

/** Parts read as (a), (b), (c) — the exam-paper convention. */
export const PART_LETTERS = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

function optionText(letter: string, options: string[], withLetter = true) {
  const idx = "ABCDE".indexOf(letter);
  if (!options[idx]) return letter;
  return withLetter ? `${letter}. ${options[idx]}` : options[idx];
}

export type FormatResponseOptions = {
  /**
   * Prefix choices with their authored letter. Turn it off where the student
   * saw the options shuffled — the letter they saw isn't the authored one, so
   * showing it would point at the wrong option.
   */
  letters?: boolean;
  /** What to show for an unanswered question, in the reader's language. */
  noAnswer?: string;
};

export function formatCorrectAnswer(type: QuestionType, correctAnswer: unknown, options: string[]): string {
  switch (type) {
    case "MULTIPLE_CHOICE": {
      const a = parseCorrectAnswer(type, correctAnswer);
      if (!a.scores) return optionText(a.letter, options);
      // Graded options (TKP): the best one, then what every option scores.
      const scores = Object.entries(a.scores).map(([letter, score]) => `${letter} ${score}`).join(" · ");
      return `${optionText(a.letter, options)} [${scores}]`;
    }
    case "MULTI_SELECT": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.letters.map((l) => optionText(l, options)).join(", ");
    }
    case "NUMERIC": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.tolerance > 0 ? `${a.value} ± ${a.tolerance}` : `${a.value}`;
    }
    case "SHORT_TEXT": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.kind === "exact" ? a.value : `/${a.pattern}/${a.flags}`;
    }
    case "STEPS": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.steps.map((step, i) => `${i + 1}. ${step.answer}`).join(" · ");
    }
    case "MULTI_PART": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.parts.map((part, i) => `(${PART_LETTERS[i] ?? i + 1}) ${part.answer}`).join(" · ");
    }
    case "WORKED": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.finalAnswer.trim() || "—";
    }
    case "FILL_BLANKS": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.blanks.map((blank, i) => `[${i + 1}] ${blank.answers.join(" / ")}`).join(" · ");
    }
    case "ORDER_LINES": {
      const a = parseCorrectAnswer(type, correctAnswer);
      return a.lines.map((line) => line.trim()).join(" ⏎ ");
    }
    case "FIND_MISTAKE": {
      const a = parseCorrectAnswer(type, correctAnswer);
      const line = `#${a.wrongIndex + 1}`;
      return a.correction.trim() ? `${line} → ${a.correction}` : line;
    }
    case "CODE": {
      const a = parseCorrectAnswer(type, correctAnswer);
      if (a.testCases.length === 0) return "(reviewed manually)";
      const cases = `${a.testCases.length} test case${a.testCases.length === 1 ? "" : "s"}`;
      return a.autoGrade ? `${cases}, auto-graded` : `${cases} + manual review`;
    }
    case "PROJECT_STEP": {
      // Where the step sits; its checks are the project's business.
      const a = parseCorrectAnswer(type, correctAnswer);
      return `${a.stage} › ${a.title}`;
    }
  }
}

export function formatResponse(
  type: QuestionType,
  response: unknown,
  options: string[],
  { letters = true, noAnswer = "(no answer)" }: FormatResponseOptions = {}
): string {
  switch (type) {
    case "MULTIPLE_CHOICE": {
      const r = safeParse(type, response);
      return r ? optionText(r.letter, options, letters) : noAnswer;
    }
    case "MULTI_SELECT": {
      const r = safeParse(type, response);
      return r && r.letters.length > 0 ? r.letters.map((l) => optionText(l, options, letters)).join(", ") : noAnswer;
    }
    case "NUMERIC": {
      const r = safeParse(type, response);
      return r ? String(r.value) : noAnswer;
    }
    case "SHORT_TEXT": {
      const r = safeParse(type, response);
      return r && r.value ? r.value : noAnswer;
    }
    case "STEPS": {
      const r = safeParse(type, response);
      const filled = r?.steps.filter((step) => step.trim() !== "") ?? [];
      return filled.length > 0 ? r!.steps.map((step, i) => `${i + 1}. ${step || "—"}`).join(" · ") : noAnswer;
    }
    case "MULTI_PART": {
      const r = safeParse(type, response);
      const filled = r?.parts.filter((part) => part.trim() !== "") ?? [];
      return filled.length > 0 ? r!.parts.map((part, i) => `(${PART_LETTERS[i] ?? i + 1}) ${part || "—"}`).join(" · ") : noAnswer;
    }
    case "WORKED": {
      const r = safeParse(type, response);
      const answer = r?.finalAnswer.trim();
      const working = r?.working.trim();
      if (!answer && !working) return noAnswer;
      return answer || working!.slice(0, 80);
    }
    case "FILL_BLANKS": {
      const r = safeParse(type, response);
      if (!r || r.blanks.every((blank) => blank.trim() === "")) return noAnswer;
      return r.blanks.map((blank, i) => `[${i + 1}] ${blank.trim() || "—"}`).join(" · ");
    }
    case "ORDER_LINES": {
      const r = safeParse(type, response);
      return r && r.lines.length > 0 ? r.lines.map((line) => line.trim()).join(" ⏎ ") : noAnswer;
    }
    case "FIND_MISTAKE": {
      const r = safeParse(type, response);
      if (!r || r.lineIndex === null) return noAnswer;
      return r.correction.trim() ? `#${r.lineIndex + 1} → ${r.correction}` : `#${r.lineIndex + 1}`;
    }
    case "CODE": {
      const r = safeParse(type, response);
      return r && r.code ? r.code : noAnswer;
    }
    case "PROJECT_STEP": {
      // ✓ with the failed checks before it passed, e.g. "✓ (2)".
      const r = safeParse(type, response);
      if (!r) return noAnswer;
      return r.passed ? (r.failedChecks > 0 ? `✓ (${r.failedChecks})` : "✓") : "✗";
    }
  }
}

function safeParse<K extends QuestionType>(type: K, response: unknown) {
  try {
    return parseResponse(type, response);
  } catch {
    return null;
  }
}
