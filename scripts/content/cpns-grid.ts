/**
 * Shaded-grid figures for the CPNS course (Bab 9 and the tryouts). A grid
 * rule is exact, so every grid item is checked: the builders try a whole
 * family of rules (the eight turns and mirror images, colour inversion,
 * moving along every path through the grid, growing and shrinking) and throw
 * unless all the rules that fit the shown figures give the same answer.
 */
import { cellFile, stripFile, type Shape } from "./cpns-figures";
import { fig, type FigQ } from "./cpns-types";

// ------------------------------------------------------------ grid algebra

export type G = number[];
export const norm = (g: G) => [...new Set(g)].sort((a, b) => a - b);
const same = (a: G, b: G) => a.length === b.length && a.every((x, i) => x === b[i]);
const remap = (g: G, n: number, f: (r: number, c: number) => [number, number]) =>
  norm(
    g.map((i) => {
      const [r, c] = f(Math.floor(i / n), i % n);
      return r * n + c;
    })
  );

export type Fn = (g: G) => G;
function tools(n: number) {
  const m = n - 1;
  const all = Array.from({ length: n * n }, (_, i) => i);
  const rot: Fn = (g) => remap(g, n, (r, c) => [c, m - r]);
  const r2: Fn = (g) => rot(rot(g));
  const r3: Fn = (g) => rot(r2(g));
  const mirLR: Fn = (g) => remap(g, n, (r, c) => [r, m - c]);
  const mirTB: Fn = (g) => remap(g, n, (r, c) => [m - r, c]);
  const diag: Fn = (g) => remap(g, n, (r, c) => [c, r]);
  const anti: Fn = (g) => remap(g, n, (r, c) => [m - c, m - r]);
  const comp: Fn = (g) => all.filter((i) => !g.includes(i));
  const base: [Fn, string][] = [
    [norm, "tetap"],
    [rot, "diputar 90° searah jarum jam"],
    [r2, "diputar 180°"],
    [r3, "diputar 90° berlawanan arah jarum jam"],
    [mirLR, "dicerminkan kiri-kanan"],
    [mirTB, "dicerminkan atas-bawah"],
    [diag, "dicerminkan pada diagonal"],
    [anti, "dicerminkan pada diagonal lainnya"],
  ];
  const fam: [Fn, string][] = [...base, ...base.map(([f, d]): [Fn, string] => [(g) => comp(f(g)), d === "tetap" ? "warnanya dibalik" : `${d}, lalu warnanya dibalik`])];
  // Paths through the grid; a move shifts every shaded cell on the path k places along it.
  const border: number[] = [];
  for (let c = 0; c < n; c++) border.push(c);
  for (let r = 1; r < n; r++) border.push(r * n + m);
  for (let c = m - 1; c >= 0; c--) border.push(m * n + c);
  for (let r = m - 1; r >= 1; r--) border.push(r * n);
  const col = all.map((i) => (i % n) * n + Math.floor(i / n));
  const snake = all.map((i) => {
    const r = Math.floor(i / n);
    return r * n + (r % 2 ? m - (i % n) : i % n);
  });
  const snakeCol = snake.map((i) => (i % n) * n + Math.floor(i / n));
  const paths = [border, all, col, snake, snakeCol, ...(n === 4 ? [[5, 6, 10, 9]] : [])];
  return { n, all, rot, r2, r3, mirLR, mirTB, diag, anti, comp, fam, border, paths };
}
export const T3 = tools(3);
export const T4 = tools(4);
const tl = (n: number) => (n === 4 ? T4 : T3);

export const move = (path: number[], k: number): Fn => (g) =>
  norm(
    g.map((i) => {
      const j = path.indexOf(i);
      return j < 0 ? i : path[(j + k + path.length * 4) % path.length];
    })
  );
export const grow = (path: number[]): Fn => (g) => {
  const next = path.find((i) => !g.includes(i));
  return next === undefined ? g : norm([...g, next]);
};
export const shrink = (path: number[]): Fn => (g) => {
  const next = path.find((i) => g.includes(i));
  return next === undefined ? g : g.filter((i) => i !== next);
};

/** Every step rule the checker knows for an n×n grid. */
function rules(n: number): Fn[] {
  const t = tl(n);
  const out: Fn[] = t.fam.slice(1).map(([f]) => f);
  for (const p of t.paths) {
    for (let k = 1; k < p.length; k++) out.push(move(p, k));
    for (const q of [p, [...p].reverse()]) out.push(grow(q), shrink(q));
  }
  return out;
}
const RULES = { 3: rules(3), 4: rules(4) } as Record<number, Fn[]>;

const sym = (raw: G, n: number) => {
  const g = norm(raw);
  const t = tl(n);
  return [t.mirLR, t.mirTB, t.diag, t.anti, t.rot, t.r2].some((f) => same(f(g), g));
};
const chiral = (g: G, n: number) => {
  const t = tl(n);
  const imgs = t.fam.slice(0, 8).map(([f]) => f(g).join(","));
  return new Set(imgs).size === 8;
};

export const grid = (g: G, n = 3): Shape[] => [n === 3 ? { t: "grid", on: g } : { t: "grid", on: g, n }];
export const gfile = (g: G, n = 3) => cellFile(grid(g, n));

/** Picks four distinct wrong grids, none equal to the key. */
function pickWrong(key: G, candidates: G[], where: string): [string, string, string, string] & string[] {
  const seen = new Set([key.join(",")]);
  const out: G[] = [];
  for (const c of candidates) {
    const k = c.join(",");
    if (seen.has(k) || c.length === 0) continue;
    seen.add(k);
    out.push(c);
    if (out.length === 4) break;
  }
  if (out.length < 4) throw new Error(`${where}: not enough distinct wrong figures`);
  return out as unknown as [string, string, string, string];
}

// ------------------------------------------------------------ item builders

export const SERIES = "Perhatikan pola gambar di bawah. Gambar yang tepat untuk menggantikan tanda tanya adalah …";
export const ANALOGY = "Perhatikan hubungan gambar di bawah. Gambar yang tepat untuk menggantikan tanda tanya adalah …";
export const ODD = "Empat dari lima gambar berikut mengikuti aturan yang sama. Gambar yang tidak sekelompok adalah …";

/**
 * A : T(A) = C : ?, with T one of the 16 turns, mirror images and colour
 * inversions. Throws unless every rule in that family taking A to T(A) also
 * takes C to the same answer.
 */
export function analogy(a: G, c: G, which: number, n = 3): FigQ {
  const t = tl(n);
  const [f, desc] = t.fam[which];
  const b = f(a);
  const key = f(c);
  const answers = new Set(t.fam.filter(([g]) => same(g(a), b)).map(([g]) => g(c).join(",")));
  if (answers.size !== 1) throw new Error(`analogy ${a}→${b} : ${c} has ${answers.size} answers`);
  if (same(a, b)) throw new Error(`analogy ${a}: the first pair is identical`);
  const wrong = pickWrong(key, [norm(c), t.rot(c), t.r3(c), t.r2(c), t.mirLR(c), t.mirTB(c), t.diag(c), t.comp(c), t.anti(c)], `analogy ${a}`);
  return fig(
    ANALOGY,
    stripFile([grid(a, n), grid(b, n), grid(c, n)], { gaps: [":", "=", ":"] }),
    gfile(key, n),
    wrong.map((g) => gfile(g as unknown as G, n)) as [string, string, string, string],
    `Gambar kedua adalah gambar pertama yang ${desc}. Terapkan aturan yang sama pada gambar ketiga.`
  );
}

/** Four turns of a chiral pattern and one mirror image: the mirror image is the odd one. */
export function oddTurn(p: G, k: number, n = 3): FigQ {
  const t = tl(n);
  if (!chiral(p, n)) throw new Error(`oddTurn ${p}: the pattern has a symmetry`);
  const turns = [norm(p), t.rot(p), t.r2(p), t.r3(p)];
  const odd = t.mirLR(turns[k % 4]);
  return fig(
    ODD,
    null,
    gfile(odd, n),
    turns.map((g) => gfile(g, n)) as [string, string, string, string],
    "Empat gambar adalah satu pola yang sama dalam posisi diputar. Gambar yang tidak sekelompok adalah cerminan pola itu: ia tidak dapat diperoleh dengan memutar, hanya dengan membalik."
  );
}

/** Four patterns with a line or turn of symmetry, one without; all shade the same number of cells. */
export function oddSym(syms: G[], odd: G, n = 3): FigQ {
  if (syms.length !== 4 || !syms.every((g) => sym(g, n)) || sym(odd, n)) throw new Error(`oddSym ${odd}: symmetry check fails`);
  if (!syms.every((g) => g.length === odd.length)) throw new Error(`oddSym ${odd}: counts differ`);
  return fig(
    ODD,
    null,
    gfile(odd, n),
    syms.map((g) => gfile(g, n)) as [string, string, string, string],
    "Banyak kotak hitam di semua gambar sama. Bedanya, empat gambar simetris (ada garis cermin atau putaran yang membuatnya tetap sama), sedangkan satu gambar tidak simetris sama sekali."
  );
}

/** Four patterns shading k cells, one shading a different number. */
export function oddCount(group: G[], odd: G, explanation: string, n = 3): FigQ {
  const k = group[0].length;
  if (!group.every((g) => g.length === k) || odd.length === k) throw new Error(`oddCount ${odd}: counts`);
  return fig(ODD, null, gfile(odd, n), group.map((g) => gfile(g, n)) as [string, string, string, string], explanation);
}

/**
 * A series from `start` by `step`, `shown` figures then "?". Throws unless
 * every known rule that fits the shown figures predicts the same next one.
 */
export function series(start: G, step: Fn, shown: number, explanation: string, n = 3): FigQ {
  const terms = [norm(start)];
  while (terms.length < shown) terms.push(step(terms[terms.length - 1]));
  const key = step(terms[terms.length - 1]);
  const fits = RULES[n].filter((r) => terms.every((g, i) => i === 0 || same(r(terms[i - 1]), g)));
  const answers = new Set(fits.map((r) => r(terms[terms.length - 1]).join(",")));
  if (!answers.has(key.join(",")) || answers.size !== 1) throw new Error(`series from ${start}: ${answers.size} answers (${[...answers].join(" | ")})`);
  const t = tl(n);
  const last = terms[terms.length - 1];
  const wrong = pickWrong(
    key,
    [step(key), last, t.mirLR(key), t.rot(key), t.mirTB(key), t.r3(key), terms[terms.length - 2], t.comp(key), t.r2(key), t.comp(t.mirLR(key)), t.comp(t.rot(key))],
    `series from ${start}`
  );
  return fig(SERIES, stripFile(terms.map((g) => grid(g, n))), gfile(key, n), wrong.map((g) => gfile(g as unknown as G, n)) as [string, string, string, string], explanation);
}

export const b3 = T3.border;
export const b4 = T4.border;

