/**
 * Shapes for the Matematika SMP Kelas 7 tests (Targhib, 2026-12-03), read by
 * scripts/setup-math-tests.ts:
 *
 *   every Bab        Ujian Bab (normal: 90 min, 2 tries) + Ujian Tantangan Bab (120 min, 1 try)
 *   after Bab 3, 6   Persiapan UAS (120 min, 2 tries) + Ujian Akhir Semester (120 min, 1 try)
 *   last chapter     Ujian Akhir Kelas 7 + Ujian Akhir Tantangan (minus scoring: +4 / −1 / 0)
 *
 * Every test is 50 questions, timed, with the question and option order shuffled.
 * A normal test is worth 100 (2 points a question); the minus-scored one is
 * 50 multiple-choice questions at 4 points with a 1-point penalty, so 200 at most.
 */
import type { Question } from "./math-types";

export type TestQuiz = {
  title: string;
  style: "TRYOUT" | "EXAM";
  settings: { timeLimitMinutes: number; maxAttempts: number; randomizeQuestionOrder: true; wrongPenalty?: number };
  questions: Question[];
};

export type TestContent = {
  /** The chapter the tests close: "Bab N:" matches by prefix; otherwise the exact title, created at the end if missing. */
  chapterTitle: string;
  quizzes: TestQuiz[];
};

export const TEST_SIZE = 50;

const shuffled = { randomizeQuestionOrder: true as const };
const at = (points: number, qs: Question[]): Question[] => qs.map((q) => ({ ...q, points }));

export const normalTest = (title: string, qs: Question[]): TestQuiz => ({
  title, style: "TRYOUT", settings: { timeLimitMinutes: 90, maxAttempts: 2, ...shuffled }, questions: at(2, qs),
});
export const challengeTest = (title: string, qs: Question[]): TestQuiz => ({
  title, style: "EXAM", settings: { timeLimitMinutes: 120, maxAttempts: 1, ...shuffled }, questions: at(2, qs),
});
export const prepSemesterTest = (title: string, qs: Question[]): TestQuiz => ({
  title, style: "TRYOUT", settings: { timeLimitMinutes: 120, maxAttempts: 2, ...shuffled }, questions: at(2, qs),
});
export const semesterTest = (title: string, qs: Question[]): TestQuiz => ({
  title, style: "EXAM", settings: { timeLimitMinutes: 120, maxAttempts: 1, ...shuffled }, questions: at(2, qs),
});
export const finalTest = semesterTest;
/** +4 right, −1 wrong, 0 blank. */
export const minusTest = (title: string, qs: Question[]): TestQuiz => ({
  title, style: "EXAM", settings: { timeLimitMinutes: 120, maxAttempts: 1, wrongPenalty: 1, ...shuffled }, questions: at(4, qs),
});

/**
 * Questions taken over from an archived quiz (reuse is allowed). The old
 * "[Sesi N]" tag goes, since the Sesi numbers changed in the remake.
 */
export function reuse(quizzes: { title: string; questions: Question[] }[], title: string, indices: number[]): Question[] {
  const quiz = quizzes.find((q) => q.title === title);
  if (!quiz) throw new Error(`reuse: no quiz "${title}"`);
  return indices.map((i) => {
    const q = quiz.questions[i];
    if (!q) throw new Error(`reuse: "${title}" has no question #${i}`);
    return { ...q, prompt: q.prompt.replace(/^\[[^\]]*\]\s*/, "") };
  });
}

/** One question from every Sesi's Uji pemahaman, at the same position (reuse is allowed). */
export function fromPairs(pairs: { sesi: { check: { title: string; questions: Question[] } }[] }, index: number): Question[] {
  return pairs.sesi.map((s) => reuse([s.check], s.check.title, [index])[0]);
}
