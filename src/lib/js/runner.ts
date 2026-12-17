"use client";

// Client for the JavaScript worker (public/js-worker.js). Student JavaScript
// and TypeScript run off the main thread; a run that never ends (an endless
// loop, or a setInterval nobody clears) is stopped by killing the worker.
// TypeScript, JSX and import/export are turned into plain JavaScript here with
// sucrase, which is loaded only when first needed.

import { normalizeOutput } from "@/lib/pyodideWorker";

export type JsLanguage = "javascript" | "typescript";
export type JsLine = { stream: "stdout" | "stderr"; text: string };
export type JsRun = { lines: JsLine[]; error: string | null };

const RUN_TIMEOUT_MS = 8_000;

let worker: Worker | null = null;
let ready: Promise<void> | null = null;
let nextId = 1;
let queue: Promise<unknown> = Promise.resolve();
const pending = new Map<number, (run: JsRun) => void>();

function kill() {
  worker?.terminate();
  worker = null;
  ready = null;
}

function ensureWorker(): Promise<void> {
  if (worker && ready) return ready;
  const w = new Worker("/js-worker.js");
  worker = w;
  ready = new Promise<void>((resolve, reject) => {
    w.onmessage = (event: MessageEvent<{ kind?: "ready"; id?: number } & JsRun>) => {
      const msg = event.data;
      if (msg.kind === "ready") return resolve();
      const done = msg.id !== undefined ? pending.get(msg.id) : undefined;
      if (done) {
        pending.delete(msg.id!);
        done({ lines: msg.lines, error: msg.error });
      }
    };
    w.onerror = (event) => {
      reject(new Error(event.message || "The JavaScript runner crashed"));
      kill();
    };
  });
  return ready;
}

type Transform = "typescript" | "jsx" | "imports";

/** Turns TypeScript / JSX / modules into JavaScript the worker can run. Throws a SyntaxError-like message on bad code. */
export async function transpile(code: string, transforms: Transform[], options: { jsxRuntime?: "automatic" | "classic" } = {}): Promise<string> {
  if (transforms.length === 0) return code;
  const { transform } = await import("sucrase");
  return transform(code, {
    transforms,
    jsxRuntime: options.jsxRuntime ?? "automatic",
    production: true,
    disableESTransforms: true,
  }).code;
}

function transformsFor(code: string, language: JsLanguage): Transform[] {
  const t: Transform[] = [];
  if (language === "typescript") t.push("typescript");
  if (/^\s*(import|export)\b/m.test(code)) t.push("imports");
  return t;
}

/** Sucrase's parse errors read "Error transforming …: Unexpected token (3:5)"; keep the useful part. */
function syntaxMessage(err: unknown): string {
  const text = err instanceof Error ? err.message : String(err);
  const m = /\((\d+):(\d+)\)/.exec(text);
  const reason = text.replace(/^Error transforming[^:]*:\s*/, "").replace(/\s*\(\d+:\d+\)\s*$/, "");
  return `SyntaxError: ${reason}${m ? ` (line ${m[1]})` : ""}`;
}

/** Runs one program and collects what it printed. Never throws: problems come back as `error`. */
export async function runJs(code: string, language: JsLanguage = "javascript", stdin = ""): Promise<JsRun> {
  let js: string;
  try {
    js = await transpile(code, transformsFor(code, language));
  } catch (err) {
    return { lines: [], error: syntaxMessage(err) };
  }
  const result = queue.then(async () => {
    try {
      await ensureWorker();
    } catch (err) {
      return { lines: [], error: err instanceof Error ? err.message : String(err) };
    }
    const id = nextId++;
    return await new Promise<JsRun>((resolve) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        kill();
        resolve({
          lines: [],
          error: `Stopped after ${RUN_TIMEOUT_MS / 1000} seconds: the program never finished. Is there an endless loop, or a timer that never stops?`,
        });
      }, RUN_TIMEOUT_MS);
      pending.set(id, (run) => {
        clearTimeout(timer);
        resolve(run);
      });
      worker!.postMessage({ id, code: js, stdin });
    });
  });
  queue = result.catch(() => {});
  return result;
}

/** What a run printed to stdout, the way a test compares it. */
export function stdoutOf(run: JsRun): string {
  return run.lines
    .filter((l) => l.stream === "stdout")
    .map((l) => l.text)
    .join("\n");
}

/**
 * Quiz test cases: the program runs once per case, with the case's `call`
 * appended (a function problem). A case passes when stdout matches and
 * nothing was thrown.
 */
export async function runJsTests(
  code: string,
  testCases: { input: string; expectedOutput: string; call?: string }[],
  language: JsLanguage
): Promise<{ passed: boolean; actualOutput: string }[]> {
  const results: { passed: boolean; actualOutput: string }[] = [];
  for (const tc of testCases) {
    const run = await runJs(tc.call ? `${code}\n\n${tc.call}\n` : code, language, tc.input);
    const out = stdoutOf(run);
    const actualOutput = (out + (run.error ? (out ? "\n" : "") + run.error : "")).slice(0, 4000);
    results.push({ passed: !run.error && normalizeOutput(out) === normalizeOutput(tc.expectedOutput), actualOutput });
  }
  return results;
}
