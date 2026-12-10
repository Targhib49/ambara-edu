/**
 * Short builders for the olympiad after-lesson pairs (olim-pairs-bab<N>.ts).
 * Pemanasan questions are 1 point and carry hints; Uji pemahaman questions take
 * a tier, which sets both the "[Dasar]" prompt tag and the points (1/2/3).
 */
import type { Letter, Question } from "./math-types";
import type { OlimPair, WarmupQuestion } from "./olim-pairs-types";

export const r = String.raw;
export const NEG = "Tulis bilangan negatif dengan tanda minus, misalnya -7.";
export const FRAC = "Tulis pecahan sebagai a/b, misalnya 3/4.";
export const BIG = "Tulis tanpa titik pemisah ribuan.";

// ─── Pemanasan ─────────────────────────────────────────────────────────────
export const wn = (prompt: string, answer: number, hints: string[], explanation: string): WarmupQuestion => ({ type: "NUMERIC", points: 1, prompt, answer, hints, explanation });
export const wf = (prompt: string, answer: string, hints: string[], explanation: string): WarmupQuestion => ({ type: "FRACTION", points: 1, prompt, answer, hints, explanation });
export const wmc = (prompt: string, options: string[], answer: Letter, hints: string[], explanation: string): WarmupQuestion => ({ type: "MULTIPLE_CHOICE", points: 1, prompt, options, answer, hints, explanation });
export const wsteps = (prompt: string, steps: [string, string][], hints: string[], explanation: string): WarmupQuestion => ({
  type: "STEPS", points: 1, prompt, steps: steps.map(([p, a]) => ({ prompt: p, answer: a })), hints, explanation,
});
export const wmistake = (prompt: string, lines: string[], wrongIndex: number, hints: string[], explanation: string): WarmupQuestion => ({
  type: "FIND_MISTAKE", points: 1, prompt, lines, wrongIndex, correction: "", hints, explanation,
});

// ─── Uji pemahaman ─────────────────────────────────────────────────────────
export type Tier = "D" | "M" | "T";
const TIER = { D: ["Dasar", 1], M: ["Menengah", 2], T: ["Tantangan", 3] } as const;
const tag = (t: Tier, p: string) => `[${TIER[t][0]}] ${p}`;
export const n = (t: Tier, prompt: string, answer: number, explanation: string): Question => ({ type: "NUMERIC", points: TIER[t][1], prompt: tag(t, prompt), answer, explanation });
export const f = (t: Tier, prompt: string, answer: string, explanation: string): Question => ({ type: "FRACTION", points: TIER[t][1], prompt: tag(t, prompt), answer, explanation });
export const mc = (t: Tier, prompt: string, options: string[], answer: Letter, explanation: string): Question => ({
  type: "MULTIPLE_CHOICE", points: TIER[t][1], prompt: tag(t, prompt), options, answer, explanation,
});

// ─── MS²C sesi lessons (Bab 7–10) ──────────────────────────────────────────
/** A sesi lesson keeps its Uji pemahaman (the old "Latihan — Sesi N", renamed by the merge) and gets a new Pemanasan. */
export const sesi = (lessonTitle: string, short: string, questions: WarmupQuestion[]): OlimPair => ({
  lessonTitle,
  warmup: { title: `Pemanasan — ${short}`, questions },
  check: { existing: `Uji pemahaman — ${short}` },
});
