/**
 * Content types and builders for the CPNS SKD course (Dec 2026). See
 * docs/cpns-course-proposal.md.
 *
 * Every question is a five-option multiple choice, as on the BKN CAT:
 * - `mc`: one right answer. Written with the right option first; the builder
 *   shuffles the five options by a hash of the prompt, so the answer letter
 *   is spread evenly and a rebuild gives the same order.
 * - `num`: a numerical MC whose right option is a value computed in code (an
 *   expression, never a typed-in result), with the distractors as values too.
 * - `tkp`: graded options. Each option carries a score 1–5 (all five
 *   different); the 5-point option is the answer letter.
 *
 * Explanations never name an option by letter: a shuffled try-out shows them
 * under other letters. They name the response by what it says.
 */

export type Subtest = "TWK" | "TIU" | "TKP";

type Base = {
  prompt: string;
  explanation: string;
  /** Step hints for a Pemanasan (2–4, each a nudge, never the answer). */
  hints?: string[];
};

export type McQ = Base & { kind: "mc"; right: string; wrong: [string, string, string, string] };
export type NumQ = Base & {
  kind: "num";
  /** The right value, computed in code. */
  value: number;
  /** Four wrong values. */
  wrong: [number, number, number, number];
  /** How a value is shown: default Indonesian number format. */
  format?: (n: number) => string;
};
export type TkpQ = Base & { kind: "tkp"; options: [TkpOption, TkpOption, TkpOption, TkpOption, TkpOption] };
export type TkpOption = [text: string, score: 1 | 2 | 3 | 4 | 5];
/** A figural item: prompt with a figure, five figure options (see cpns-figures.ts). */
export type FigQ = Base & { kind: "fig"; figure: string | null; right: string; wrong: [string, string, string, string] };

export type CpnsQ = McQ | NumQ | TkpQ | FigQ;
export type Tagged = CpnsQ & { section: Subtest };

export type CpnsLesson = {
  title: string;
  /** Markdown blocks, in order. */
  blocks: string[];
  /** Pemanasan (WARMUP). Empty = no pair after this lesson. */
  warmup: CpnsQ[];
  /** Uji pemahaman (CHECK). */
  check: CpnsQ[];
  /** Time limit for the Uji pemahaman, minutes (about one minute a question). */
  checkMinutes?: number;
};

export type CpnsTest = {
  title: string;
  minutes: number;
  maxAttempts: number;
  /** Questions in exam order, each tagged with its subtest. */
  questions: Tagged[];
  /** Pass lines per subtest, in points; absent = scores without a line. */
  passMin?: Partial<Record<Subtest, number>>;
};

export type CpnsBab = {
  /** "Bab N: …" */
  title: string;
  /** The subtest every question in this Bab belongs to; none for the orientation Bab. */
  section?: Subtest;
  lessons: CpnsLesson[];
  tests: CpnsTest[];
};

// ---------------------------------------------------------------- builders

export const mc = (prompt: string, right: string, wrong: [string, string, string, string], explanation: string, hints?: string[]): McQ => ({
  kind: "mc",
  prompt,
  right,
  wrong,
  explanation,
  hints,
});

export const num = (
  prompt: string,
  value: number,
  wrong: [number, number, number, number],
  explanation: string,
  opts: { hints?: string[]; format?: (n: number) => string } = {}
): NumQ => ({ kind: "num", prompt, value, wrong, explanation, ...opts });

export const tkp = (prompt: string, options: TkpQ["options"], explanation: string, hints?: string[]): TkpQ => ({
  kind: "tkp",
  prompt,
  options,
  explanation,
  hints,
});

export const fig = (prompt: string, figure: string | null, right: string, wrong: [string, string, string, string], explanation: string): FigQ => ({
  kind: "fig",
  prompt,
  figure,
  right,
  wrong,
  explanation,
});

export const tag = (section: Subtest, qs: CpnsQ[]): Tagged[] => qs.map((q) => ({ ...q, section }));

/** Indonesian number format: 1.250,5 */
export const id = (n: number) => {
  const r = Math.round(n * 1e6) / 1e6;
  return r.toLocaleString("id-ID", { maximumFractionDigits: 6 });
};
export const rp = (n: number) => `Rp${id(n)}`;
export const pct = (n: number) => `${id(n)}%`;
/** A fraction a/b in lowest terms, as text. */
export const frac = (a: number, b: number) => {
  const g = gcd(Math.abs(a), Math.abs(b));
  const [p, q] = [a / g, b / g];
  return q === 1 ? String(p) : `${p}/${q}`;
};
export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/**
 * A quantitative-comparison item. `xs` and `ys` are every value x and y can
 * take; the relation is decided from them, so "tidak dapat ditentukan" is
 * the key exactly when the values can fall either way.
 */
export function qc(prompt: string, xs: number[], ys: number[], explanation: string, hints?: string[]): McQ {
  const pairs = xs.flatMap((x) => ys.map((y) => x - y));
  const rel = pairs.every((d) => Math.abs(d) < 1e-9) ? "x = y" : pairs.every((d) => d > 1e-9) ? "x > y" : pairs.every((d) => d < -1e-9) ? "x < y" : "Hubungan x dan y tidak dapat ditentukan";
  const all = ["x > y", "x < y", "x = y", "Hubungan x dan y tidak dapat ditentukan", "x = 2y"];
  // The fifth option must not be a certain conclusion too, or the item has two keys.
  if (xs.every((x) => ys.every((y) => Math.abs(x - 2 * y) < 1e-9))) throw new Error(`qc "${prompt}": x = 2y always holds, a second key`);
  const wrong = all.filter((o) => o !== rel) as [string, string, string, string];
  return mc(prompt, rel, wrong, explanation, hints);
}

