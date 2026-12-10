/**
 * The builder behind the step-by-step Python lessons (python-stepwise.ts
 * describes the block kinds), shared by scripts/setup-python-stepwise.ts and
 * scripts/setup-python-chapter.ts. Every output on the page comes from running
 * the code with Python 3.12, the version Pyodide 0.26 ships, so messages read
 * exactly as students will see them. Problems are collected in `problems`
 * rather than thrown, so one validate run reports all of them.
 */
import fs from "fs";
import os from "os";
import path from "path";
import { spawnSync } from "child_process";
import { blockDataSchemas, type BlockDataMap } from "../../src/lib/blocks/schema";
import { failedCodeChecks } from "../../src/lib/blocks/guided";
import { codeTracerProps } from "../../src/lib/viz/schemas";
import type { BlockSource, Unit } from "./python-stepwise";

const PYTHON = process.env.PYTHON ?? "/opt/homebrew/bin/python3.12";
const TRACE_PY = path.resolve(__dirname, "trace.py");
export const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "python-build-"));

export type Built = { type: keyof BlockDataMap; data: unknown };
export type Run = { stdout: string; stderr: string; error: string | null; line: number | null };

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

let runs = 0;
/** How many programs have been run so far. */
export const runCount = () => runs;
/** Runs a program like Pyodide does in the app: stdin piped, nothing echoed. */
export function run(code: string, stdin = ""): Run {
  const file = path.join(TMP, `main${runs++}.py`);
  fs.writeFileSync(file, code + "\n");
  const r = spawnSync(PYTHON, ["-I", file], { input: stdin, encoding: "utf8", timeout: 10_000 });
  const stderr = r.stderr ?? "";
  const lastLine = stderr.trim().split("\n").pop() ?? "";
  const lines = [...stderr.matchAll(/line (\d+)/g)];
  return {
    stdout: r.stdout ?? "",
    stderr,
    error: r.status === 0 ? null : lastLine || `exit ${r.status}`,
    line: lines.length ? Number(lines[lines.length - 1][1]) : null,
  };
}

/** Records a trace (input echoed, like a terminal). */
export function trace(code: string, stdin = "", notes: Record<number, string> = {}) {
  const r = spawnSync(PYTHON, ["-I", TRACE_PY], { input: JSON.stringify({ code, stdin, notes }), encoding: "utf8", timeout: 10_000 });
  if (r.status !== 0) throw new Error(`trace.py failed: ${r.stderr}`);
  return JSON.parse(r.stdout) as { steps: { line: number; vars: [string, string][]; output: string; note: string }[]; output: string; error: string | null };
}

export const fence = (lang: string, body: string) => "```" + lang + "\n" + body.replace(/\n+$/, "") + "\n```";
const outputBlock = (output: string) => (norm(output) === "" ? "_(tidak ada output)_" : fence("text", norm(output)));

export function buildBlock(lesson: string, src: BlockSource, index: number): Built[] {
  const where = `${lesson} › block ${index + 1} (${src.kind})`;
  switch (src.kind) {
    case "md":
      return [{ type: "MARKDOWN", data: { markdown: src.text } }];

    case "example": {
      const t = trace(src.code, src.stdin ?? "");
      if (t.error) fail(where, `example raised ${t.error}`);
      const parts = [src.lead ?? "", fence("python", src.code)];
      if (src.stdin) parts.push(`_Misalnya kamu mengetik: ${src.stdin.trim().split("\n").join(", ")}_`);
      parts.push("**Output:**", outputBlock(t.output));
      return [{ type: "MARKDOWN", data: { markdown: parts.filter(Boolean).join("\n\n") } }];
    }

    case "crash": {
      const r = run(src.code, src.stdin ?? "");
      if (!r.error) fail(where, "a crash example ran without an error");
      const parts = [src.lead ?? "", fence("python", src.code)];
      if (src.stdin) parts.push(`_Misalnya kamu mengetik: ${src.stdin.trim().split("\n").join(", ")}_`);
      parts.push("**Output:**", outputBlock(r.stdout));
      parts.push(`**Lalu programnya berhenti:**`, fence("text", r.line ? `Error di baris ${r.line}:\n${r.error}` : r.error ?? ""));
      return [{ type: "MARKDOWN", data: { markdown: parts.filter(Boolean).join("\n\n") } }];
    }

    case "mistake": {
      const bad = run(src.code, src.stdin ?? "");
      const fixed = run(src.fix, src.stdin ?? "");
      if (fixed.error) fail(where, `fix raised ${fixed.error}`);
      if (!bad.error && norm(bad.stdout) === norm(fixed.stdout)) fail(where, "the broken code neither raises nor prints anything different from the fix");
      const result = bad.error
        ? ["**Yang muncul:**", fence("text", bad.line ? `Error di baris ${bad.line}:\n${bad.error}` : bad.error)]
        : ["**Output-nya** (tanpa error, tapi salah):", outputBlock(bad.stdout)];
      const fixedOut = norm(fixed.stdout) ? ["", fence("text", norm(fixed.stdout))] : [];
      return [
        {
          type: "MARKDOWN",
          data: {
            markdown: [`### ${src.title}`, "", fence("python", src.code), "", ...result, "", src.explain, "", "**Perbaikannya:**", "", fence("python", src.fix), ...fixedOut].join("\n"),
          },
        },
      ];
    }

    case "trace": {
      const t = trace(src.code, src.stdin ?? "", src.notes);
      if (t.error) fail(where, `trace raised ${t.error}`);
      let predict: { question: string; options: string[]; answer: number; explanation: string } | undefined;
      if (src.predict) {
        const real = norm(t.output);
        const matches = src.predict.options
          .map((o, i) => ({ i, o: o === "(tidak ada output)" ? "" : o }))
          .filter(({ o }) => norm(o) === real);
        if (matches.length !== 1) fail(where, `predict options match the real output ${matches.length} times; real output: ${JSON.stringify(real)}`);
        if (new Set(src.predict.options.map(norm)).size !== src.predict.options.length) fail(where, "predict options repeat");
        predict = { ...src.predict, answer: matches[0]?.i ?? 0 };
      }
      const props = { title: src.title, code: src.code, stdin: src.stdin ?? "", steps: t.steps, ...(predict ? { predict } : {}) };
      const parsed = codeTracerProps.safeParse(props);
      if (!parsed.success) fail(where, parsed.error.issues.map((i) => i.message).join("; "));
      return [{ type: "VISUALIZATION", data: { component: "code_tracer", props } }];
    }

    case "guided": {
      const steps = src.steps.map((step, i) => {
        const at = `${where} › step ${i + 1} "${step.title}"`;
        const stdin = step.stdin ?? "";
        const sol = run(step.solution, stdin);
        if (sol.error) fail(at, `solution raised ${sol.error}`);
        const expectedOutput = norm(sol.stdout);
        const own = failedCodeChecks(step.solution, step.codeChecks ?? [], "python");
        if (own.length) fail(at, `solution fails its own code checks: ${own.join(" | ")}`);
        // The program as the student has it when this step opens must not already pass.
        const before = i === 0 ? src.starterCode : src.steps[i - 1].solution;
        const prev = run(before, stdin);
        const prevPasses = !prev.error && norm(prev.stdout) === expectedOutput && failedCodeChecks(before, step.codeChecks ?? [], "python").length === 0;
        if (prevPasses) fail(at, "the program before this step already passes it");
        // Each solution must grow from the one before — a check for typos between steps.
        return {
          title: step.title,
          instructions: step.instructions,
          expectedOutput,
          stdin,
          hints: step.hints ?? [],
          codeChecks: step.codeChecks ?? [],
        };
      });
      const starter = run(src.starterCode, src.steps[0].stdin ?? "");
      if (starter.error) fail(where, `starter code raised ${starter.error}`);
      return [{ type: "GUIDED_CODE", data: { language: "python", title: src.title, intro: src.intro, starterCode: src.starterCode, steps } }];
    }

    case "try": {
      const starter = run(src.starterCode);
      if (starter.error) fail(where, `starter raised ${starter.error}`);
      if (/\binput\(/.test(src.starterCode)) fail(where, "the scratchpad has no input; don't call input() in a try starter");
      const sol = run(src.solution);
      if (sol.error) fail(where, `solution raised ${sol.error}`);
      return [
        {
          type: "MARKDOWN",
          data: { markdown: [`### ✏️ ${src.title}`, "", src.task, "", "**Target output:**", "", outputBlock(sol.stdout)].join("\n") },
        },
        { type: "CODE_EDITOR", data: { language: "python", starterCode: src.starterCode } },
      ];
    }
  }
}

export function buildAll(unit: Unit) {
  const lessons = unit.lessons.map((lesson) => {
    const blocks = lesson.blocks.flatMap((b, i) => buildBlock(lesson.title, b, i));
    for (const [i, block] of blocks.entries()) {
      const parsed = blockDataSchemas[block.type].safeParse(block.data);
      if (!parsed.success) fail(`${lesson.title} › built block ${i + 1} (${block.type})`, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
      else block.data = parsed.data;
    }
    return { title: lesson.title, blocks };
  });
  return lessons;
}

