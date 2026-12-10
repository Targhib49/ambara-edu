/**
 * Bab 1–6 chapter tests for the merged olympiad course (approved proposal,
 * docs/olympiad-merge-proposal.md), read by scripts/setup-olim-tests.ts. Same
 * shape as the Bab 7–10 tests that came over from MS²C:
 *
 *   Ujian Bab N — <topic>            TRYOUT, 25 soal × 4 poin, 60 menit, 2 kali, urutan diacak
 *   Ujian Tantangan Bab N — <topic>  EXAM, 7 isian × 7 poin + 3 WORKED (51 poin), 90 menit, 1 kali
 *
 * Both are worth 100. WORKED answers are checked on submission; the working
 * goes to the tutor.
 */
import type { Question } from "./math-types";

export const UJIAN_SIZE = 25;
export const TANTANGAN_SHORT = 7;
export const TANTANGAN_WORKED = 3;

export type OlimBabTests = {
  bab: number;
  /** 25 questions; points are set to 4 by the tool. */
  ujian: Question[];
  /** 7 short answers (7 points each, set by the tool) then 3 WORKED with their own points. */
  tantangan: Question[];
};

type Worked = Extract<Question, { type: "WORKED" }>;
/** A WORKED question; `answer: ""` makes it a proof. */
export const worked = (points: number, prompt: string, answer: string, answerMarks: number, rubric: [string, number][], solution: string): Worked => ({
  type: "WORKED", points, prompt, answer, answerMarks, rubric: rubric.map(([point, marks]) => ({ point, marks })), solution,
  explanation: solution,
});

// Short builders; the tool sets the points (4 in an Ujian, 7 for a Tantangan short answer).
type Letter = "A" | "B" | "C" | "D";
export const N = (prompt: string, answer: number, explanation: string): Question => ({ type: "NUMERIC", points: 0, prompt, answer, explanation });
export const Fr = (prompt: string, answer: string, explanation: string): Question => ({ type: "FRACTION", points: 0, prompt, answer, explanation });
export const MC = (prompt: string, options: string[], answer: Letter, explanation: string): Question => ({ type: "MULTIPLE_CHOICE", points: 0, prompt, options, answer, explanation });
