/**
 * Figures for TIU figural items, drawn as SVG by code so every figure is our
 * own and the rule behind a series is exact. A figure is a list of cells; a
 * cell is a 100×100 frame holding a few shapes.
 *
 * `cellFile(shapes)` and `stripFile(cells, …)` return a public path
 * (/figures/cpns/<hash>.svg) and remember the SVG; `writeFigures()` writes
 * them all to public/figures/cpns/. The file name is a hash of the SVG, so a
 * rebuild gives the same names and identical figures share one file.
 */
import fs from "fs";
import path from "path";
import { createHash } from "crypto";

export type Shape =
  | { t: "poly"; n: number; r?: number; rot?: number; fill?: boolean; at?: Pos }
  | { t: "circle"; r?: number; fill?: boolean; at?: Pos }
  | { t: "dots"; count: number }
  | { t: "arrow"; angle: number }
  | { t: "corner"; corner: 0 | 1 | 2 | 3; fill?: boolean }
  /** An n×n grid (default 3) with the listed cells shaded, numbered row by row from 0. */
  | { t: "grid"; on: number[]; n?: number }
  /** A circle with one half shaded; the shaded half faces `angle` (0 = up, clockwise). */
  | { t: "half"; angle: number };
type Pos = [number, number];

const INK = "#1f2937";
const files = new Map<string, string>();

function polyPoints(n: number, r: number, rot: number, [cx, cy]: Pos) {
  // Point up by default; `rot` turns clockwise in degrees.
  return Array.from({ length: n }, (_, i) => {
    const a = ((-90 + rot + (360 / n) * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

function shapeSvg(s: Shape): string {
  const stroke = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  switch (s.t) {
    case "poly":
      // A square sits flat (a point-up square would read as a diamond); other polygons point up.
      return `<polygon points="${polyPoints(s.n, s.r ?? 34, s.rot ?? (s.n === 4 ? 45 : 0), s.at ?? [50, 52])}" fill="${s.fill ? INK : "none"}" ${stroke}/>`;
    case "circle": {
      const [cx, cy] = s.at ?? [50, 50];
      return `<circle cx="${cx}" cy="${cy}" r="${s.r ?? 32}" fill="${s.fill ? INK : "none"}" ${stroke}/>`;
    }
    case "dots": {
      // Dots on a 3-column grid, filled row by row, centred.
      const out: string[] = [];
      const cols = s.count <= 4 ? 2 : 3;
      const rows = Math.ceil(s.count / cols);
      for (let i = 0; i < s.count; i++) {
        const row = Math.floor(i / cols);
        const inRow = row === rows - 1 ? s.count - cols * (rows - 1) : cols;
        const col = i % cols;
        const x = 50 + (col - (inRow - 1) / 2) * 24;
        const y = 50 + (row - (rows - 1) / 2) * 24;
        out.push(`<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`);
      }
      return out.join("");
    }
    case "arrow": {
      // An arrow from the centre, pointing up at 0°, turned clockwise.
      return `<g transform="rotate(${s.angle} 50 50)"><line x1="50" y1="80" x2="50" y2="24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><polygon points="50,12 38,30 62,30" fill="${INK}"/></g>`;
    }
    case "corner": {
      // A small square in one corner: 0 top-left, 1 top-right, 2 bottom-right, 3 bottom-left.
      const [x, y] = [[10, 10], [70, 10], [70, 70], [10, 70]][s.corner];
      return `<rect x="${x}" y="${y}" width="20" height="20" fill="${s.fill === false ? "none" : INK}" ${stroke}/>`;
    }
    case "grid": {
      const n = s.n ?? 3;
      const size = 72 / n;
      const out: string[] = [];
      for (let i = 0; i < n * n; i++) {
        const [x, y] = [14 + (i % n) * size, 14 + Math.floor(i / n) * size];
        out.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" fill="${s.on.includes(i) ? INK : "none"}" stroke="${INK}" stroke-width="2"/>`);
      }
      return out.join("");
    }
    case "half":
      return `<g transform="rotate(${s.angle} 50 50)"><circle cx="50" cy="50" r="32" fill="none" ${stroke}/><path d="M 18 50 A 32 32 0 0 1 82 50 Z" fill="${INK}" ${stroke}/></g>`;
  }
}

function cellBody(shapes: Shape[], x = 0) {
  return `<g transform="translate(${x} 0)"><rect x="2" y="2" width="96" height="96" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>${shapes.map(shapeSvg).join("")}</g>`;
}

function remember(svg: string): string {
  const name = createHash("sha1").update(svg).digest("hex").slice(0, 12);
  files.set(name, svg);
  return `/figures/cpns/${name}.svg`;
}

/** One cell as a figure file: an answer option. */
export function cellFile(shapes: Shape[]): string {
  return remember(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${cellBody(shapes)}</svg>`);
}

/**
 * A row of cells, as in a series or an analogy. `gaps` puts text between
 * cells (":" or "="), and a trailing "?" cell is added when `ask` is set.
 */
export function stripFile(cells: Shape[][], { ask = true, gaps }: { ask?: boolean; gaps?: string[] } = {}): string {
  const step = 116;
  const parts: string[] = [];
  const all = ask ? [...cells, null] : cells;
  all.forEach((cell, i) => {
    const x = i * step;
    if (cell) parts.push(cellBody(cell, x));
    else
      parts.push(
        `<g transform="translate(${x} 0)"><rect x="2" y="2" width="96" height="96" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/><text x="50" y="66" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="#64748b">?</text></g>`
      );
    const gap = gaps?.[i];
    if (gap && i < all.length - 1)
      parts.push(`<text x="${x + 108}" y="60" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${INK}">${gap}</text>`);
  });
  const width = all.length * step - 16;
  return remember(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 100" width="${width}" height="100">${parts.join("")}</svg>`);
}

/** Writes every figure built so far; returns how many. */
export function writeFigures(dir = path.resolve(__dirname, "../../public/figures/cpns")): number {
  fs.mkdirSync(dir, { recursive: true });
  // The folder holds only these figures: clear what an earlier build left behind.
  for (const f of fs.readdirSync(dir)) if (f.endsWith(".svg") && !files.has(f.slice(0, -4))) fs.rmSync(path.join(dir, f));
  for (const [name, svg] of files) fs.writeFileSync(path.join(dir, `${name}.svg`), svg);
  return files.size;
}

export const figureCount = () => files.size;
