/**
 * Shapes for the after-lesson quiz pair of each Intermediate Math Sesi
 * (Targhib, 2026-12-02): a Pemanasan (WARMUP: guided, step hints, checked
 * instantly, not graded, 5–10 soal) followed by an Uji pemahaman (CHECK:
 * graded, about 20 soal). Read by scripts/setup-math-pairs.ts.
 *
 * The Uji pemahaman replaces the Sesi's old "Latihan Mandiri" and keeps its
 * questions, so students who did the old quiz meet familiar items; the old
 * quiz itself is archived (its submissions stay) when the pair is published.
 */
import type { Question } from "./math-types";

/** A Pemanasan question: any instantly checkable type, plus 2–4 step hints shown one at a time. */
export type WarmupQuestion = Exclude<Question, { type: "WORKED" | "CODE" }> & { hints: string[] };

export type SesiPair = {
  /** Exact title of the lesson the pair sits after. */
  lessonTitle: string;
  /** Exact title of the lesson quiz this pair replaces (archived on publish). */
  replaces?: string;
  warmup: { title: string; questions: WarmupQuestion[] };
  check: { title: string; timeLimitMinutes?: number; questions: Question[] };
};

export type BabPairs = { chapterMatch: RegExp; sesi: SesiPair[] };

/** House order for an Uji pemahaman: Dasar, then Menengah, then Tantangan. */
export function byTier(...groups: Question[][]): Question[] {
  const all = groups.flat();
  const rank = (q: Question) => (q.prompt.startsWith("[Dasar]") ? 0 : q.prompt.startsWith("[Menengah]") ? 1 : 2);
  return all.map((q, i) => ({ q, i })).sort((a, b) => rank(a.q) - rank(b.q) || a.i - b.i).map(({ q }) => q);
}
