import { BLANK_MARK, parseCorrectAnswer } from "@/lib/quiz/schema";
import type { QuestionForForm } from "@/components/quiz/QuestionAnswerInput";
import type { QuestionType } from "@/generated/prisma/enums";

/**
 * The parts of a structured question the student needs to see — step prompts,
 * the parts and their marks, the lines of a worked solution. Deliberately
 * answer-free: correct answers never leave the server.
 */
export type QuestionStructure =
  | { kind: "steps"; steps: string[] }
  | { kind: "parts"; parts: { prompt: string; marks: number }[] }
  | { kind: "lines"; lines: string[]; wantsCorrection: boolean }
  /** A competition problem: whether it wants a stated answer as well as the working. */
  | { kind: "worked"; wantsFinalAnswer: boolean; submission: boolean }
  /** Code with gaps: the code around the gaps, so there is one more piece than gaps. */
  | { kind: "blanks"; pieces: string[] }
  /** Lines to put in order, shuffled, with any extra lines mixed in. */
  | { kind: "order"; pool: string[] };

type QuestionRow = {
  id: string;
  type: QuestionType;
  prompt: string;
  points: number;
  options: string[];
  correctAnswer: unknown;
  /** The subtest in a sectioned test (CPNS: TWK, TIU, TKP). */
  section?: string | null;
};

export function questionStructure(question: QuestionRow): QuestionStructure | undefined {
  try {
    switch (question.type) {
      case "STEPS":
        return { kind: "steps", steps: parseCorrectAnswer("STEPS", question.correctAnswer).steps.map((s) => s.prompt) };
      case "MULTI_PART":
        return {
          kind: "parts",
          parts: parseCorrectAnswer("MULTI_PART", question.correctAnswer).parts.map((p) => ({ prompt: p.prompt, marks: p.marks })),
        };
      case "WORKED": {
        const answer = parseCorrectAnswer("WORKED", question.correctAnswer);
        return { kind: "worked", wantsFinalAnswer: answer.finalAnswer.trim() !== "", submission: answer.submission };
      }
      case "FILL_BLANKS":
        return { kind: "blanks", pieces: parseCorrectAnswer("FILL_BLANKS", question.correctAnswer).code.split(BLANK_MARK) };
      case "ORDER_LINES": {
        const answer = parseCorrectAnswer("ORDER_LINES", question.correctAnswer);
        return { kind: "order", pool: shuffleLines([...answer.lines, ...answer.distractors], answer.lines, question.id) };
      }
      case "FIND_MISTAKE": {
        const answer = parseCorrectAnswer("FIND_MISTAKE", question.correctAnswer);
        return { kind: "lines", lines: answer.lines, wantsCorrection: answer.correction.trim() !== "" };
      }
      default:
        return undefined;
    }
  } catch {
    // A question saved by a newer build than this one: the player skips its
    // structure rather than taking the whole page down.
    return undefined;
  }
}

/**
 * The lines in an order fixed by the question id, so a reload shows the same
 * puzzle, and never already solved: if the shuffle happens to put the program
 * in order, it is turned by one.
 */
function shuffleLines(all: string[], answer: string[], seed: string): string[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const next = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const out = [...all];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  const solved = answer.every((line, i) => out[i] === line);
  return solved ? [...out.slice(1), out[0]] : out;
}

/** One question as the answering forms need it — never carrying its answer. */
export function toQuestionForForm(question: QuestionRow): QuestionForForm {
  return {
    id: question.id,
    type: question.type,
    prompt: question.prompt,
    points: question.points,
    options: question.options,
    ...(question.section ? { section: question.section } : {}),
    // Test cases are deliberately sent to the student; only CODE has any. A
    // hidden one is run with the rest but its input and output aren't shown.
    ...codeParts(question),
    structure: questionStructure(question),
  };
}

function codeParts(question: QuestionRow): Pick<QuestionForForm, "testCases" | "starterCode" | "language" | "sql"> {
  if (question.type !== "CODE") return { testCases: [] };
  try {
    const answer = parseCorrectAnswer("CODE", question.correctAnswer);
    return {
      testCases: answer.testCases,
      ...(answer.starterCode ? { starterCode: answer.starterCode } : {}),
      ...(answer.language !== "python" ? { language: answer.language } : {}),
      ...(answer.language === "sql" && answer.sql ? { sql: answer.sql } : {}),
    };
  } catch {
    return { testCases: [] };
  }
}
