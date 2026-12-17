/**
 * The CPNS puzzle solver (moved out of cpns-bab6.ts, Dec 2026, so the extra
 * Bab 6 packages can use it): every puzzle key is computed by brute force over
 * all arrangements its rules allow, and the build fails unless the rules
 * decide the asked answer.
 */
import { mc, type McQ } from "./cpns-types";

// ------------------------------------------------------------ the solver

/** Every ordering of `items` (index 0 = first position). */
export function perms<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items];
  return items.flatMap((x, i) => perms([...items.slice(0, i), ...items.slice(i + 1)]).map((p) => [x, ...p]));
}

/** Every subset of `items` of size k. */
export function subsets<T>(items: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (items.length < k) return [];
  const [first, ...rest] = items;
  return [...subsets(rest, k - 1).map((s) => [first, ...s]), ...subsets(rest, k)];
}

/** Position (1-based) of each item in an ordering. */
export const posOf = (order: string[]) => Object.fromEntries(order.map((x, i) => [x, i + 1])) as Record<string, number>;

/**
 * A puzzle MC whose key is computed: `ask` must give the same answer in
 * every arrangement of `space` that satisfies `ok`, and none of `wrong`
 * may equal it.
 */
export function solved<T>(
  prompt: string,
  space: T[],
  ok: (t: T) => boolean,
  ask: (t: T) => string,
  wrong: [string, string, string, string],
  explanation: string,
  hints?: string[]
): McQ {
  const sols = space.filter(ok);
  if (sols.length === 0) throw new Error(`puzzle has no solution: ${prompt}`);
  const answers = new Set(sols.map(ask));
  if (answers.size !== 1) throw new Error(`puzzle answer not determined (${[...answers].join(" / ")}): ${prompt}`);
  const [right] = answers;
  if (wrong.includes(right)) throw new Error(`puzzle key is among the distractors: ${prompt}`);
  return mc(prompt, right, wrong, explanation, hints);
}

/**
 * "Which statement must be true?": exactly one statement holds in every
 * solution; each of the others fails in at least one.
 */
export function mustBe<T>(
  prompt: string,
  space: T[],
  ok: (t: T) => boolean,
  statements: [string, (t: T) => boolean][],
  explanation: string,
  hints?: string[]
): McQ {
  const sols = space.filter(ok);
  if (sols.length === 0) throw new Error(`puzzle has no solution: ${prompt}`);
  const always = statements.filter(([, p]) => sols.every(p));
  if (always.length !== 1) throw new Error(`puzzle must have exactly one certain statement, has ${always.length}: ${prompt}`);
  const right = always[0][0];
  const wrong = statements.filter(([t]) => t !== right).map(([t]) => t) as [string, string, string, string];
  if (wrong.length !== 4) throw new Error(`mustBe needs five statements: ${prompt}`);
  return mc(prompt, right, wrong, explanation, hints);
}

export const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
export const day = (order: string[], x: string) => DAYS[order.indexOf(x)];

/** Exactly one of the listed candidates satisfies the rules; it is the key. */
export function oneValid<T>(prompt: string, options: [string, T][], ok: (t: T) => boolean, explanation: string, hints?: string[]): McQ {
  const valid = options.filter(([, t]) => ok(t));
  if (valid.length !== 1 || options.length !== 5) throw new Error(`oneValid needs five options and exactly one valid, has ${valid.length}: ${prompt}`);
  const right = valid[0][0];
  const wrong = options.filter(([t]) => t !== right).map(([t]) => t) as [string, string, string, string];
  return mc(prompt, right, wrong, explanation, hints);
}
