/**
 * The builder behind the revamped C++ chapters (Dec 2026), shared by
 * scripts/setup-cpp-chapter.ts and cpp-quiz-build.ts. Every output on a page
 * comes from compiling and running the code with GCC (the server compiles
 * with gcc 13.2, C++17), so nothing a student reads is typed by hand:
 *
 *   md       Markdown as written
 *   example  code plus its real output
 *   mistake  broken code, what really happens (compile error, crash or wrong output), the fix
 *   trace    a cpp_trace animation; its steps are written by hand, but each
 *            step's output must be the start of the real output, and the last
 *            step's must be all of it
 *   lab      a linked_list_lab animation
 *   board    an mcu_board (MCU Lab) editor; the target output is the solution's real output
 *   guided   a GUIDED_CODE block; each step's expected output is its solution's real output
 *   try      a task, a C++ editor, and the target output of a solution
 *
 * Compiled programs are cached by source in the system temp folder, so a
 * second validate run is quick. Problems are collected in `problems` rather
 * than thrown, so one run reports all of them.
 */
import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import { spawn, spawnSync } from "child_process";
import { blockDataSchemas, type BlockDataMap } from "../../src/lib/blocks/schema";
import { failedCodeChecks } from "../../src/lib/blocks/guided";
import { cppTraceProps, linkedListLabProps, mcuBoardProps } from "../../src/lib/viz/schemas";

/**
 * The compiler. The server uses gcc 13.2; set CPP_BUILD_CXX to a working GCC when there is
 * one. The default is the system compiler (Apple clang on a Mac): for these
 * standard programs it prints the same, and the compile-error questions only
 * use errors both compilers report on the same line.
 */
export const CXX = process.env.CPP_BUILD_CXX ?? "/usr/bin/g++";
const CACHE = path.join(os.tmpdir(), "cpp-build-cache");
fs.mkdirSync(CACHE, { recursive: true });

export type Built = { type: keyof BlockDataMap; data: unknown };
/** What a program did. `compileError` is GCC's first error line, `errorLine` its line number. */
export type Run = { compiled: boolean; compileError: string; errorLine: number | null; stdout: string; crashed: boolean; timedOut: boolean };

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

/** The program a function test runs, exactly as the server builds it (src/lib/cpp/wandbox.ts). */
export const withCall = (code: string, call?: string) => (call ? `${code}\n\nint main() {\n${call}\n    return 0;\n}\n` : code);

let runs = 0;
export const runCount = () => runs;

const hash = (s: string) => crypto.createHash("sha256").update(CXX + "\0" + s).digest("hex").slice(0, 24);

function compileResult(dir: string): { ok: boolean; log: string } | null {
  const f = path.join(dir, "compile.json");
  return fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, "utf8")) as { ok: boolean; log: string }) : null;
}

function firstError(log: string): { text: string; line: number | null } {
  const m = log.match(/main\.cpp:(\d+):\d+: (?:fatal )?error: (.*)/);
  return m ? { text: m[2], line: Number(m[1]) } : { text: log.trim().split("\n")[0] ?? "", line: null };
}

function finish(dir: string, compiled: { ok: boolean; log: string }, out: { stdout: string; status: number | null; signal: string | null; timedOut: boolean } | null): Run {
  if (!compiled.ok) {
    const e = firstError(compiled.log);
    return { compiled: false, compileError: e.text, errorLine: e.line, stdout: "", crashed: false, timedOut: false };
  }
  return { compiled: true, compileError: "", errorLine: null, stdout: out!.stdout, crashed: out!.status !== 0 || !!out!.signal, timedOut: out!.timedOut };
}

/** Compiles (once per distinct source) and runs a program, stdin piped. */
export function run(code: string, stdin = ""): Run {
  runs++;
  const dir = path.join(CACHE, hash(code));
  let compiled = compileResult(dir);
  if (!compiled) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "main.cpp"), code + "\n");
    const c = spawnSync(CXX, ["-std=c++17", "-O0", "-o", "prog", "main.cpp"], { cwd: dir, encoding: "utf8", timeout: 60_000 });
    compiled = { ok: c.status === 0, log: c.stderr ?? "" };
    fs.writeFileSync(path.join(dir, "compile.json"), JSON.stringify(compiled));
  }
  if (!compiled.ok) return record(code, stdin, finish(dir, compiled, null));
  const r = spawnSync(path.join(dir, "prog"), [], { input: stdin, encoding: "utf8", timeout: 3000 });
  const timedOut = r.error?.message.includes("ETIMEDOUT") ?? false;
  return record(code, stdin, finish(dir, compiled, { stdout: r.stdout ?? "", status: r.status, signal: r.signal, timedOut }));
}

/** With CPP_RECORD=<file>, every run is appended there as a JSON line, to replay on the real grader (Wandbox's GCC). */
function record(code: string, stdin: string, r: Run): Run {
  if (process.env.CPP_RECORD) fs.appendFileSync(process.env.CPP_RECORD, JSON.stringify({ code, stdin, run: r }) + "\n");
  return r;
}

/** Many programs at once (for line-order checks): compiles in parallel. */
export async function runMany(codes: string[], stdin = "", width = 8): Promise<Run[]> {
  const results: Run[] = new Array(codes.length);
  let next = 0;
  const exec = (cmd: string, args: string[], cwd: string, input?: string, timeout = 60_000) =>
    new Promise<{ stdout: string; stderr: string; status: number | null; signal: string | null; timedOut: boolean }>((resolve) => {
      const p = spawn(cmd, args, { cwd });
      let stdout = "";
      let stderr = "";
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        p.kill("SIGKILL");
      }, timeout);
      p.stdout.on("data", (d) => (stdout += d));
      p.stderr.on("data", (d) => (stderr += d));
      p.on("close", (status, signal) => {
        clearTimeout(timer);
        resolve({ stdout, stderr, status, signal, timedOut });
      });
      p.stdin.on("error", () => undefined);
      p.stdin.end(input ?? "");
    });
  async function worker() {
    while (next < codes.length) {
      const i = next++;
      runs++;
      const code = codes[i];
      const dir = path.join(CACHE, hash(code));
      let compiled = compileResult(dir);
      if (!compiled) {
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "main.cpp"), code + "\n");
        const c = await exec(CXX, ["-std=c++17", "-O0", "-o", "prog", "main.cpp"], dir);
        compiled = { ok: c.status === 0, log: c.stderr };
        fs.writeFileSync(path.join(dir, "compile.json"), JSON.stringify(compiled));
      }
      if (!compiled.ok) {
        results[i] = finish(dir, compiled, null);
        continue;
      }
      const r = await exec(path.join(dir, "prog"), [], dir, stdin, 2000);
      results[i] = finish(dir, compiled, r);
    }
  }
  await Promise.all(Array.from({ length: width }, worker));
  return results;
}

export const fence = (lang: string, body: string) => "```" + lang + "\n" + body.replace(/\n+$/, "") + "\n```";
const outputBlock = (output: string) => (norm(output) === "" ? "_(no output)_" : fence("text", norm(output)));

/** Trims the blank first line and trailing space of a template literal. */
export const cpp = (source: string) => source.replace(/^\n/, "").replace(/\s+$/, "");
export const md = (...lines: string[]): BlockSource => ({ kind: "md", text: lines.join("\n") });

type TraceStep = {
  line: number;
  also?: number;
  note: string;
  stack?: { name: string; type: string; value: string; state?: string }[];
  heap?: { addr: string; type: string; value: string; state?: string }[];
  arrows?: { from: string; to: string; dangling?: boolean }[];
  /** Everything printed so far. */
  output?: string;
};

export type GuidedStepSource = {
  title: string;
  instructions: string;
  stdin?: string;
  hints?: string[];
  codeChecks?: { pattern: string; message: string }[];
  /** The whole program once this step is done. Never reaches the page. */
  solution: string;
};

export type BlockSource =
  | { kind: "md"; text: string }
  | { kind: "example"; code: string; stdin?: string; lead?: string }
  | { kind: "mistake"; title: string; code: string; explain: string; fix: string }
  | { kind: "trace"; title: string; code: string; steps: TraceStep[] }
  | { kind: "lab"; initial: number[]; ops?: ("insertAtFirst" | "insertAtLast" | "deleteKey" | "reverse")[] }
  | {
      kind: "board";
      title: string;
      starterCode: string;
      /** The finished program, when the starter is a task; absent when the starter is the demo itself. */
      solution?: string;
      leds: { pin: number; color: "red" | "yellow" | "green" | "blue" | "white" }[];
      segment?: boolean;
    }
  | { kind: "guided"; title: string; intro: string; starterCode: string; steps: GuidedStepSource[] }
  | { kind: "try"; title: string; task: string; starterCode: string; solution: string };

export type LessonSource = { title: string; blocks: BlockSource[] };

/** What a failed run looks like on the page. */
function describe(r: Run): string[] {
  if (!r.compiled) return ["**It doesn't compile.** GCC says:", fence("text", `error: ${r.compileError}`)];
  if (r.timedOut) return ["**It never finishes**: the loop runs forever."];
  if (r.crashed) return [norm(r.stdout) ? "**It prints this, then crashes:**" : "**It crashes** before printing anything.", ...(norm(r.stdout) ? [fence("text", norm(r.stdout))] : [])];
  return ["**It runs, but prints the wrong thing:**", outputBlock(r.stdout)];
}

const okRun = (r: Run) => r.compiled && !r.crashed && !r.timedOut;

export function buildBlock(lesson: string, src: BlockSource, index: number): Built[] {
  const where = `${lesson} › block ${index + 1} (${src.kind})`;
  switch (src.kind) {
    case "md":
      return [{ type: "MARKDOWN", data: { markdown: src.text } }];

    case "example": {
      const r = run(src.code, src.stdin ?? "");
      if (!okRun(r)) fail(where, `the example doesn't run cleanly: ${r.compileError || (r.crashed ? "crashed" : "timed out")}`);
      const parts = [src.lead ?? "", fence("cpp", src.code)];
      if (src.stdin) parts.push(`_With the input: ${src.stdin.trim().split("\n").join(", ")}_`);
      parts.push("**Output:**", outputBlock(r.stdout));
      return [{ type: "MARKDOWN", data: { markdown: parts.filter(Boolean).join("\n\n") } }];
    }

    case "mistake": {
      const bad = run(src.code);
      const good = run(src.fix);
      if (!okRun(good)) fail(where, "the fix doesn't run cleanly");
      if (okRun(bad) && norm(bad.stdout) === norm(good.stdout)) fail(where, "the broken code does the same as the fix");
      const fixedOut = norm(good.stdout) ? ["", fence("text", norm(good.stdout))] : [];
      return [
        {
          type: "MARKDOWN",
          data: {
            markdown: [`### ${src.title}`, "", fence("cpp", src.code), "", ...describe(bad), "", src.explain, "", "**The fix:**", "", fence("cpp", src.fix), ...fixedOut].join("\n"),
          },
        },
      ];
    }

    case "trace": {
      const r = run(src.code);
      if (!okRun(r)) fail(where, "the traced program doesn't run cleanly");
      const real = norm(r.stdout);
      let prev = "";
      src.steps.forEach((s, i) => {
        const out = norm(s.output ?? "");
        if (!real.startsWith(out)) fail(`${where} › step ${i + 1}`, `its output isn't the start of the real output ${JSON.stringify(real)}`);
        if (!out.startsWith(prev.trimEnd())) fail(`${where} › step ${i + 1}`, "its output loses text an earlier step printed");
        prev = out;
      });
      if (prev !== real) fail(where, `the last step's output ${JSON.stringify(prev)} isn't the real output ${JSON.stringify(real)}`);
      const props = { title: src.title, code: src.code, steps: src.steps };
      const parsed = cppTraceProps.safeParse(props);
      if (!parsed.success) fail(where, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
      return [{ type: "VISUALIZATION", data: { component: "cpp_trace", props: parsed.success ? parsed.data : props } }];
    }

    case "lab": {
      const props = linkedListLabProps.parse({ initial: src.initial, ...(src.ops ? { ops: src.ops } : {}) });
      return [{ type: "VISUALIZATION", data: { component: "linked_list_lab", props } }];
    }

    case "board": {
      const target = run(src.solution ?? src.starterCode);
      if (!okRun(target)) fail(where, "the board program doesn't run cleanly");
      if (src.solution) {
        const s = run(src.starterCode);
        if (!s.compiled) fail(where, "the starter doesn't compile");
        if (okRun(s) && norm(s.stdout) === norm(target.stdout)) fail(where, "the starter already prints the target output");
      }
      for (const line of norm(target.stdout).split("\n").filter((l) => l.startsWith("#"))) {
        const led = line.match(/^#LED\s+(\d+)\s+(ON|OFF)$/);
        if (led && !src.leds.some((l) => l.pin === Number(led[1]))) fail(where, `the program drives pin ${led[1]}, which the board doesn't have`);
        if (!led && !/^#SEG\s+\S?$/.test(line)) fail(where, `"${line}" starts with # but drives nothing`);
        if (/^#SEG/.test(line) && !src.segment) fail(where, "the program uses the display, but the board has none");
      }
      const props = {
        title: src.title,
        starterCode: src.starterCode,
        ...(src.solution ? { expectedOutput: norm(target.stdout) } : {}),
        stdin: "",
        leds: src.leds,
        segment: src.segment ?? false,
      };
      const parsed = mcuBoardProps.safeParse(props);
      if (!parsed.success) fail(where, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
      return [{ type: "VISUALIZATION", data: { component: "mcu_board", props } }];
    }

    case "guided": {
      const steps = src.steps.map((step, i) => {
        const at = `${where} › step ${i + 1} "${step.title}"`;
        const stdin = step.stdin ?? "";
        const sol = run(step.solution, stdin);
        if (!okRun(sol)) fail(at, `the solution doesn't run cleanly: ${sol.compileError}`);
        const expectedOutput = norm(sol.stdout);
        const own = failedCodeChecks(step.solution, step.codeChecks ?? [], "cpp");
        if (own.length) fail(at, `the solution fails its own code checks: ${own.join(" | ")}`);
        const before = i === 0 ? src.starterCode : src.steps[i - 1].solution;
        const prev = run(before, stdin);
        if (okRun(prev) && norm(prev.stdout) === expectedOutput && failedCodeChecks(before, step.codeChecks ?? [], "cpp").length === 0)
          fail(at, "the program before this step already passes it");
        return { title: step.title, instructions: step.instructions, expectedOutput, stdin, hints: step.hints ?? [], codeChecks: step.codeChecks ?? [] };
      });
      if (!run(src.starterCode).compiled) fail(where, "the starter code doesn't compile");
      return [{ type: "GUIDED_CODE", data: { language: "cpp", title: src.title, intro: src.intro, starterCode: src.starterCode, steps } }];
    }

    case "try": {
      const s = run(src.starterCode);
      if (!s.compiled) fail(where, "the starter doesn't compile");
      const sol = run(src.solution);
      if (!okRun(sol)) fail(where, "the solution doesn't run cleanly");
      if (okRun(s) && norm(s.stdout) === norm(sol.stdout)) fail(where, "the starter already prints the target");
      return [
        { type: "MARKDOWN", data: { markdown: [`### ✏️ ${src.title}`, "", src.task, "", "**Target output:**", "", outputBlock(sol.stdout)].join("\n") } },
        { type: "CODE_EDITOR", data: { language: "cpp", starterCode: src.starterCode, expectedOutput: norm(sol.stdout) } },
      ];
    }
  }
}

export function buildLesson(lesson: LessonSource): { title: string; blocks: Built[] } {
  const blocks = lesson.blocks.flatMap((b, i) => buildBlock(lesson.title, b, i));
  for (const [i, block] of blocks.entries()) {
    const parsed = blockDataSchemas[block.type].safeParse(block.data);
    if (!parsed.success) fail(`${lesson.title} › built block ${i + 1} (${block.type})`, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
    else block.data = parsed.data;
  }
  return { title: lesson.title, blocks };
}
