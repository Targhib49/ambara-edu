"use client";

// Client for the SQL worker (public/vendor/pglite/sql-worker.js, built from
// src/lib/sql/worker.ts): real Postgres in the student's browser. The worker
// and its ~5 MB of files load on the first run, then stay cached. A run that
// takes too long is stopped by killing the worker.

import { canonicalResult, type SqlLine, type SqlResult } from "@/lib/sql/engine";

export type SqlRunResult = { lines: SqlLine[]; results: SqlResult[]; errors: number; error: string | null };
/** Where a run starts: a dataset from public/sql-datasets/ plus extra setup SQL. */
export type SqlSource = { dataset?: string; setup?: string };

const RUN_TIMEOUT_MS = 10_000;
/** The first run downloads and starts Postgres, which can take a while on a slow connection. */
const FIRST_RUN_TIMEOUT_MS = 60_000;

let worker: Worker | null = null;
let ready: Promise<void> | null = null;
let warm = false;
let nextId = 1;
let queue: Promise<unknown> = Promise.resolve();
const pending = new Map<number, (run: SqlRunResult) => void>();

function kill() {
  worker?.terminate();
  worker = null;
  ready = null;
  warm = false;
}

function ensureWorker(): Promise<void> {
  if (worker && ready) return ready;
  const w = new Worker("/vendor/pglite/sql-worker.js", { type: "module" });
  worker = w;
  ready = new Promise<void>((resolve, reject) => {
    w.onmessage = (event: MessageEvent<{ kind?: "ready"; id?: number } & Partial<SqlRunResult>>) => {
      const msg = event.data;
      if (msg.kind === "ready") return resolve();
      const done = msg.id !== undefined ? pending.get(msg.id) : undefined;
      if (done) {
        pending.delete(msg.id!);
        done({ lines: msg.lines ?? [], results: msg.results ?? [], errors: msg.errors ?? 0, error: msg.error ?? null });
      }
    };
    w.onerror = (event) => {
      reject(new Error(event.message || "The SQL runner crashed"));
      kill();
    };
  });
  return ready;
}

/** Runs a script on a fresh copy of its dataset. Never throws: problems come back as `error`. */
export async function runSql(code: string, source: SqlSource = {}): Promise<SqlRunResult> {
  const result = queue.then(async () => {
    try {
      await ensureWorker();
    } catch (err) {
      return { lines: [], results: [], errors: 0, error: err instanceof Error ? err.message : String(err) };
    }
    const id = nextId++;
    const limit = warm ? RUN_TIMEOUT_MS : FIRST_RUN_TIMEOUT_MS;
    return await new Promise<SqlRunResult>((resolve) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        kill();
        resolve({
          lines: [],
          results: [],
          errors: 0,
          error: `Stopped after ${limit / 1000} seconds: the query never finished. Is there a recursive query without an end, or a huge join?`,
        });
      }, limit);
      pending.set(id, (run) => {
        clearTimeout(timer);
        warm = true;
        resolve(run);
      });
      worker!.postMessage({ id, dataset: source.dataset ?? "blank", setup: source.setup ?? "", code });
    });
  });
  queue = result.catch(() => {});
  return result;
}

/** Everything a run printed, the way the output pane shows it and a guided step compares it. */
export function sqlStdout(run: SqlRunResult): string {
  return run.lines.map((l) => l.text).join("\n");
}

/**
 * Quiz test cases for SQL: each case runs the student's script on the
 * question's dataset plus the case's own data (`input`, extra setup SQL).
 * It passes when nothing failed and the last result's rows match
 * `expectedOutput` (made by canonicalResult from the reference answer).
 */
export async function runSqlTests(
  code: string,
  testCases: { input: string; expectedOutput: string }[],
  options: { dataset?: string; ordered?: boolean; names?: boolean }
): Promise<{ passed: boolean; actualOutput: string }[]> {
  const results: { passed: boolean; actualOutput: string }[] = [];
  for (const tc of testCases) {
    const run = await runSql(code, { dataset: options.dataset, setup: tc.input });
    const got = canonicalResult(run.results.at(-1), options);
    // Shown next to the expected rows, so in the same form; errors as psql printed them.
    const failed = run.error || run.errors ? (sqlStdout(run) + (run.error ? "\n" + run.error : "")).trim() : "";
    const shown = (failed || got).slice(0, 4000);
    results.push({ passed: !run.error && run.errors === 0 && got === tc.expectedOutput.trim(), actualOutput: shown });
  }
  return results;
}
