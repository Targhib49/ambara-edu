/**
 * Shapes for the after-lesson pairs of the merged olympiad course
 * "Persiapan Olimpiade Matematika SMP" (Targhib, 2026-12-10; structure in
 * docs/olympiad-merge-proposal.md). Read by scripts/setup-olim-pairs.ts.
 *
 * Each lesson gets a Pemanasan (WARMUP: step hints, checked instantly, not
 * graded, 5–10 soal) and an Uji pemahaman (CHECK: graded, in three tiers —
 * [Dasar] 1 poin, [Menengah] 2 poin, [Tantangan] 3–4 poin). Kelas 7 book
 * lessons get both new (about 18–20 soal in the Uji); level lessons reuse their
 * Pemanasan and get a new Uji of about 15; MS²C sesi reuse their Uji and get a
 * new Pemanasan.
 *
 * Unlike the Kelas 7 school course, prompts here may use $…$ maths: MathText
 * renders it in prompts, options, explanations, hints and step labels. Only
 * FIND_MISTAKE lines are plain text, so they use Unicode maths.
 */
import type { Question } from "./math-types";

export type WarmupQuestion = Exclude<Question, { type: "WORKED" | "CODE" }> & { hints: string[] };

export type NewWarmup = { title: string; questions: WarmupQuestion[] };
/** A Pemanasan that already exists (the level lessons' old "Langkah demi Langkah"); apply adds these hints, one list per question in order. */
export type ExistingWarmup = { existing: string; hints: string[][] };
export type NewCheck = { title: string; timeLimitMinutes?: number; questions: Question[] };
/** An Uji pemahaman that already exists (the MS²C "Latihan — Sesi N", renamed by the merge). */
export type ExistingCheck = { existing: string };

export type OlimPair = {
  lessonTitle: string;
  latihan?: string; // Playground set the lesson text pointed at; publish rewrites that line
  warmup: NewWarmup | ExistingWarmup;
  check: NewCheck | ExistingCheck;
};

export type OlimBabPairs = { bab: number; pairs: OlimPair[] };

export const isNew = <T extends NewWarmup | NewCheck>(x: T | ExistingWarmup | ExistingCheck): x is T => "questions" in x;
