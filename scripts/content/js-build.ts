/**
 * Runs JavaScript and TypeScript for the Full Stack course builders, two ways:
 *
 *   runNode   real Node (the truth): expected outputs and answer keys come from here;
 *   app       the app's own worker (public/js-worker.js with js-inspect.js),
 *             replayed in a vm by verifyAppRuns(): every program run with
 *             runNode must print the same there, or the build fails. That is
 *             what guarantees a student's browser shows what the key says.
 *
 * Code goes through sucrase exactly as src/lib/js/runner.ts does (TypeScript
 * types stripped, import/export turned into CommonJS). Problems are collected
 * in `problems` rather than thrown, so one validate run reports them all.
 */
import fs from "fs";
import os from "os";
import path from "path";
import vm from "vm";
import { spawnSync } from "child_process";
import { transform } from "sucrase";
import ts from "typescript";

export type JsLanguage = "javascript" | "typescript";
export type Run = { stdout: string; stderr: string; error: string | null; errorName: string | null };

const root = path.resolve(__dirname, "../..");
export const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "js-build-"));
export const problems: string[] = [];
export const fail = (where: string, message: string) => problems.push(`${where}: ${message}`);

/** Judge-style comparison, same as the app's normalizeOutput. */
export const norm = (s: string) =>
  s
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .join("\n")
    .replace(/\n+$/, "");

/** The same transforms runner.ts picks. Throws on a syntax error. */
export function toJs(code: string, language: JsLanguage = "javascript"): string {
  const transforms: ("typescript" | "imports")[] = [];
  if (language === "typescript") transforms.push("typescript");
  if (/^\s*(import|export)\b/m.test(code)) transforms.push("imports");
  if (!transforms.length) return code;
  return transform(code, { transforms, production: true, disableESTransforms: true }).code;
}

// The worker gives programs a global readline() over the test's input; Node doesn't.
const READLINE_SHIM =
  'const readline = (() => { const l = require("fs").readFileSync(0, "utf8").split("\\n"); if (l[l.length - 1] === "") l.pop(); return () => (l.length ? l.shift() : null); })();';

type Recorded = { where: string; js: string; stdin: string; node: Run };
const recorded: Recorded[] = [];
let runs = 0;
export const runCount = () => runs;

// Express reads NODE_ENV; the builder's own may differ from a student's laptop, so leave it unset.
const CHILD_ENV: Record<string, string | undefined> = { ...process.env, NODE_PATH: path.join(root, "node_modules") };
delete CHILD_ENV.NODE_ENV;

/** Runs a program in real Node, the way a student's copy would print it. */
export function runNode(code: string, opts: { language?: JsLanguage; stdin?: string; where?: string } = {}): Run {
  const stdin = opts.stdin ?? "";
  let js: string;
  try {
    js = toJs(code, opts.language);
  } catch (e) {
    return { stdout: "", stderr: String(e), error: `SyntaxError: ${(e as Error).message}`, errorName: "SyntaxError" };
  }
  const file = path.join(TMP, `main${runs++}.cjs`);
  // The shim goes on the first line, so line numbers in errors still match.
  fs.writeFileSync(file, (/\breadline\s*\(/.test(js) ? READLINE_SHIM + " " : "") + js + "\n");
  // Programs may require("express"), "supertest" or "zod": the real ones, from the app's node_modules.
  const r = spawnSync(process.execPath, [file], {
    input: stdin,
    encoding: "utf8",
    timeout: 10_000,
    env: CHILD_ENV as NodeJS.ProcessEnv,
  });
  const stderr = r.stderr ?? "";
  let run: Run;
  if (r.status === 0) run = { stdout: r.stdout ?? "", stderr, error: null, errorName: null };
  else {
    const m = /^([A-Z][A-Za-z]*(?:Error|Exception))(?:: (.*))?$/m.exec(stderr);
    const thrown = /^Uncaught (.*)$/m.exec(stderr);
    const error = m ? `${m[1]}${m[2] ? `: ${m[2]}` : ""}` : thrown?.[1] ?? (r.signal ? `killed (${r.signal})` : `exit ${r.status}`);
    run = { stdout: r.stdout ?? "", stderr, error, errorName: m?.[1] ?? null };
  }
  recorded.push({ where: opts.where ?? "(program)", js, stdin, node: run });
  return run;
}

/** Replays every Node run in the app's worker and fails on any difference. */
export async function verifyAppRuns(): Promise<number> {
  const workerSrc = fs.readFileSync(path.join(root, "public/js-worker.js"), "utf8");
  const inspectSrc = fs.readFileSync(path.join(root, "public/js-inspect.js"), "utf8");
  let checked = 0;
  for (const rec of recorded) {
    const app = await runInWorker(workerSrc, inspectSrc, rec.js, rec.stdin);
    const nodeOut = norm(rec.node.stdout);
    const appOut = norm(app.stdout);
    if (nodeOut !== appOut) fail(rec.where, `the app's runner prints differently from Node.\n  node: ${JSON.stringify(nodeOut)}\n  app:  ${JSON.stringify(appOut)}`);
    const nodeName = rec.node.errorName ?? (rec.node.error ? "?" : null);
    const appName = app.error ? (/^Uncaught ([A-Za-z]+):/.exec(app.error)?.[1] ?? "?") : null;
    if (nodeName !== appName) fail(rec.where, `error differs: node ${rec.node.error ?? "none"} / app ${app.error ?? "none"}`);
    checked++;
  }
  return checked;
}

/** One run of public/js-worker.js in a fresh vm context, as the browser would. */
function runInWorker(workerSrc: string, inspectSrc: string, js: string, stdin: string): Promise<{ stdout: string; error: string | null }> {
  return new Promise((resolve) => {
    let onReject: ((ev: { reason: unknown; preventDefault(): void }) => void) | null = null;
    const ctx: Record<string, unknown> = {
      setTimeout,
      clearTimeout,
      setInterval,
      clearInterval,
      // Web APIs a browser worker has (a bare vm context doesn't).
      URL,
      URLSearchParams,
      Headers,
      Request,
      Response,
      FormData,
      Blob,
      TextEncoder,
      TextDecoder,
      atob,
      btoa,
      structuredClone,
      queueMicrotask,
      crypto: globalThis.crypto,
      importScripts: (file: string) =>
        vm.runInContext(file.includes("js-inspect") ? inspectSrc : fs.readFileSync(path.join(root, "public", file), "utf8"), context),
      addEventListener: (type: string, fn: typeof onReject) => {
        if (type === "unhandledrejection") onReject = fn;
      },
      removeEventListener: () => {
        onReject = null;
      },
      postMessage: (msg: { kind?: string; lines?: { stream: string; text: string }[]; error?: string | null }) => {
        if (msg.kind === "ready") return;
        process.off("unhandledRejection", rejection);
        clearTimeout(guard);
        resolve({ stdout: (msg.lines ?? []).filter((l) => l.stream === "stdout").map((l) => l.text).join("\n"), error: msg.error ?? null });
      },
    };
    ctx.self = ctx;
    const context = vm.createContext(ctx);
    const rejection = (reason: unknown) => onReject?.({ reason, preventDefault() {} });
    process.on("unhandledRejection", rejection);
    const guard = setTimeout(() => {
      process.off("unhandledRejection", rejection);
      resolve({ stdout: "", error: "Uncaught Timeout: the program never finished" });
    }, 8_000);
    vm.runInContext(workerSrc, context);
    (ctx.onmessage as (e: { data: unknown }) => void)({ data: { id: 1, code: js, stdin } });
  });
}

/** Every other order of `lines` (≤ 8) that prints the same, plus distractor fits — the JS twin of orders.py. */
export function orderAlternatives(lines: string[], distractors: string[], language: JsLanguage = "javascript") {
  const printed = (ls: string[]): string | null => {
    let out = "";
    let js: string;
    try {
      js = toJs(ls.join("\n"), language);
    } catch {
      return null;
    }
    const sandbox = { console: { log: (...a: unknown[]) => (out += a.map(String).join(" ") + "\n") } };
    try {
      vm.runInNewContext(js, sandbox, { timeout: 500 });
      return norm(out);
    } catch {
      return null;
    }
  };
  const want = printed(lines);
  const alternatives: string[][] = [];
  const seen = new Set<string>([lines.join("\n")]);
  const permute = (rest: string[], acc: string[]) => {
    if (!rest.length) {
      const key = acc.join("\n");
      if (seen.has(key)) return;
      seen.add(key);
      if (printed(acc) === want) alternatives.push([...acc]);
      return;
    }
    rest.forEach((l, i) => permute([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, l]));
  };
  permute(lines, []);
  const distractorFits: string[][] = [];
  for (const d of distractors)
    for (let at = 0; at <= lines.length; at++) {
      const withD = [...lines.slice(0, at), d, ...lines.slice(at)];
      if (printed(withD) === want) distractorFits.push(withD);
      for (let k = 0; k < lines.length; k++) {
        const swapped = lines.map((l, j) => (j === k ? d : l));
        if (printed(swapped) === want) distractorFits.push(swapped);
      }
    }
  return { real: printed(lines), alternatives, distractorFits };
}

export const fence = (lang: string, body: string) => "```" + lang + "\n" + body.replace(/\n+$/, "") + "\n```";

// ───────────────────────────────────────────────────────────── type checking


/** What the playground gives every program, as the type checker sees it (no DOM). */
const GLOBALS_D_TS = `
declare const console: { log(...args: unknown[]): void; error(...args: unknown[]): void; warn(...args: unknown[]): void; info(...args: unknown[]): void; table(...args: unknown[]): void };
declare function readline(): string | null;
declare function setTimeout(fn: (...args: unknown[]) => void, ms?: number): number;
declare function clearTimeout(id: number | undefined): void;
declare function setInterval(fn: (...args: unknown[]) => void, ms?: number): number;
declare function clearInterval(id: number | undefined): void;
`;
const TS_OPTIONS: ts.CompilerOptions = {
  strict: true,
  noEmit: true,
  target: ts.ScriptTarget.ES2022,
  lib: ["lib.es2023.d.ts"],
  types: [],
  noUnusedLocals: false,
};

export type TypeError_ = { line: number; code: number; message: string };

/** Real TypeScript diagnostics (strict mode) for one program, the way tsc reports them. */
export function typeErrors(code: string): TypeError_[] {
  const files: Record<string, string> = { "/main.ts": code, "/globals.d.ts": GLOBALS_D_TS };
  const host = ts.createCompilerHost(TS_OPTIONS);
  const getSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (name, lang, ...rest) => (name in files ? ts.createSourceFile(name, files[name], lang) : getSourceFile(name, lang, ...rest));
  const fileExists = host.fileExists.bind(host);
  host.fileExists = (name) => name in files || fileExists(name);
  const readFile = host.readFile.bind(host);
  host.readFile = (name) => files[name] ?? readFile(name);
  const program = ts.createProgram(["/main.ts", "/globals.d.ts"], TS_OPTIONS, host);
  return ts
    .getPreEmitDiagnostics(program)
    .filter((d) => d.file?.fileName === "/main.ts" || !d.file)
    .map((d) => ({
      line: d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : 0,
      code: d.code,
      message: ts.flattenDiagnosticMessageText(d.messageText, "\n"),
    }));
}

/** "line 3: Type 'string' is not assignable to type 'number'." as an editor would show it. */
export const showTypeErrors = (errors: TypeError_[]) => errors.map((e) => `line ${e.line}: ${e.message}`).join("\n");
