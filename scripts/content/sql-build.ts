/**
 * Builds SQL lesson blocks and questions (the sql* kinds in fullstack-quiz.ts)
 * for course C. Every script runs on real PostgreSQL (PGlite) in Node, through
 * src/lib/sql/engine.ts, the same engine and printer the site's SQL worker
 * uses, so what a lesson shows and what a key expects is what students get.
 *
 * PGlite is async and the builders are not: each SQL block or question is
 * built with placeholders and queues a job here; runSqlJobs() (awaited by the
 * setup script) runs them, fills in outputs and keys, and checks every key
 * with the app's own grader, like the page jobs in fullstack-build.ts.
 */
import fs from "fs";
import path from "path";
import { PGlite } from "@electric-sql/pglite";
import { runScript, sqlOutput, canonicalResult, type SqlRun } from "../../src/lib/sql/engine";
import { gradeQuestion } from "../../src/lib/quiz/grading";
import { isPracticeCorrect } from "../../src/lib/quiz/practice";
import { BLANK_MARK, correctAnswerSchemas } from "../../src/lib/quiz/schema";
import { fail, fence } from "./js-build";
import { normalizeOutput } from "../../src/lib/pyodideWorker";
import { ERROR, type BlockSource, type JsQuestion, type SqlData } from "./fullstack-quiz";
import type { Built, QuestionRow } from "./fullstack-build";

const root = path.resolve(__dirname, "../..");
const LETTERS = ["A", "B", "C", "D"] as const;

let DATASET = "tutorbook-v1";
/** The chapter's dataset, for blocks and questions that don't name one. */
export function setSqlDataset(dataset: string | undefined) {
  DATASET = dataset ?? "tutorbook-v1";
}

const jobs: (() => Promise<unknown>)[] = [];
let runs = 0;
export const sqlRunCount = () => runs;
export async function runSqlJobs() {
  for (const job of jobs.splice(0)) await job();
}

// ───────────────────────────────────────────────────────────── running SQL

const snapshots = new Map<string, Promise<File | Blob>>();

function datasetSql(name: string): string {
  if (name === "blank") return "";
  const file = path.join(root, "public/sql-datasets", `${name}.sql`);
  if (!fs.existsSync(file)) throw new Error(`no dataset public/sql-datasets/${name}.sql`);
  return fs.readFileSync(file, "utf8");
}

/** A fresh database with the dataset and setup loaded, kept as files so every run starts from the same state. */
function snapshot(dataset: string, setup: string): Promise<File | Blob> {
  const key = dataset + "\u0000" + setup;
  let snap = snapshots.get(key);
  if (!snap) {
    snap = (async () => {
      const db = await PGlite.create();
      const run = await runScript(db, datasetSql(dataset) + "\n;\n" + setup, { quiet: true });
      if (run.errors) throw new Error(`the data didn't load (${dataset} + setup):\n${sqlOutput(run)}`);
      const blob = await db.dumpDataDir("none");
      await db.close();
      return blob;
    })();
    snapshots.set(key, snap);
  }
  return snap;
}

/** Runs a script on a fresh copy of its data. */
export async function runSql(code: string, data: SqlData = {}): Promise<SqlRun> {
  runs++;
  const db = await PGlite.create({ loadDataDir: await snapshot(data.dataset ?? DATASET, data.setup ?? "") });
  try {
    return await runScript(db, code);
  } finally {
    await db.close();
  }
}

/**
 * What a run prints, normalised the way the site compares outputs (trailing
 * spaces and blank lines go; leading spaces stay: psql starts its header line
 * with one).
 */
const out = (run: SqlRun) => normalizeOutput(sqlOutput(run));
const outputBlock = (text: string) => (text === "" ? "_(no output)_" : fence("text", text));
const sqlFence = (code: string) => fence("sql", code.trim());
const where_ = (data: SqlData) => ({ dataset: data.dataset ?? DATASET, ...(data.setup ? { setup: data.setup } : {}) });

/** The last result's rows as option text: one row per line, values joined by " | ", NULL as NULL. */
function rowsText(run: SqlRun): string {
  if (run.errors) return ERROR;
  const last = run.results.at(-1);
  if (!last) return "(no result)";
  if (!last.rows.length) return "(no rows)";
  return last.rows.map((r) => r.map((v) => (v === null ? "NULL" : v)).join(" | ")).join("\n");
}

// ───────────────────────────────────────────────────────────── blocks

type SqlBlock = Extract<BlockSource, { kind: "sqlExample" | "sqlMistake" | "sqlPad" | "sqlGuided" }>;

export function buildSqlBlock(src: SqlBlock, where: string): Built[] {
  switch (src.kind) {
    case "sqlExample": {
      const block: Built = { type: "MARKDOWN", data: { markdown: "" } };
      jobs.push(async () => {
        const run = await runSql(src.code, src);
        if (run.errors && !src.expectError) fail(where, `the example fails:\n${out(run)}`);
        if (!run.errors && src.expectError) fail(where, "the example should fail with an error, and doesn't");
        block.data = { markdown: [src.lead ?? "", sqlFence(src.code), run.errors ? "**What Postgres says:**" : "**Result:**", outputBlock(out(run))].filter(Boolean).join("\n\n") };
      });
      return [block];
    }

    case "sqlMistake": {
      const block: Built = { type: "MARKDOWN", data: { markdown: "" } };
      jobs.push(async () => {
        const bad = await runSql(src.code, src);
        const good = await runSql(src.fix, src);
        if (good.errors) fail(where, `the fix fails:\n${out(good)}`);
        if (out(bad) === out(good)) fail(where, "the broken SQL prints the same as the fix");
        block.data = {
          markdown: [
            `### ${src.title}`,
            "",
            sqlFence(src.code),
            "",
            bad.errors ? "**What Postgres says:**" : "**What it returns** (no error, but wrong):",
            outputBlock(out(bad)),
            "",
            src.explain,
            "",
            "**The fix:**",
            "",
            sqlFence(src.fix),
            "",
            outputBlock(out(good)),
          ].join("\n"),
        };
      });
      return [block];
    }

    case "sqlPad": {
      const pad: Built = { type: "CODE_EDITOR", data: { language: "sql", starterCode: src.starterCode, ...where_(src) } };
      if (!src.solution) {
        jobs.push(async () => {
          const run = await runSql(src.starterCode, src);
          if (run.errors) fail(where, `the starter fails:\n${out(run)}`);
        });
        return [pad];
      }
      const task: Built = { type: "MARKDOWN", data: { markdown: "" } };
      jobs.push(async () => {
        const sol = await runSql(src.solution!, src);
        if (sol.errors) fail(where, `the solution fails:\n${out(sol)}`);
        const starter = await runSql(src.starterCode, src);
        if (out(starter) === out(sol)) fail(where, "the starter already prints the target");
        task.data = { markdown: [`### ✏️ ${src.title ?? "Try it"}`, "", src.task ?? "", "", "**Target result:**", "", outputBlock(out(sol))].join("\n") };
      });
      return [task, pad];
    }

    case "sqlGuided": {
      const block: Built = {
        type: "GUIDED_CODE",
        data: {
          language: "sql",
          ...where_(src),
          title: src.title,
          intro: src.intro,
          starterCode: src.starterCode,
          steps: src.steps.map((s) => ({ title: s.title, instructions: s.instructions, expectedOutput: "", stdin: "", hints: s.hints ?? [], codeChecks: s.codeChecks ?? [] })),
        },
      };
      jobs.push(async () => {
        const starter = await runSql(src.starterCode, src);
        if (starter.errors) fail(where, `the starter fails:\n${out(starter)}`);
        for (const [i, step] of src.steps.entries()) {
          const at = `${where} › step ${i + 1} "${step.title}"`;
          const sol = await runSql(step.solution, src);
          if (sol.errors) fail(at, `the solution fails:\n${out(sol)}`);
          const expected = out(sol);
          if (!expected) fail(at, "a step must print something to check");
          const { failedCodeChecks } = await import("../../src/lib/blocks/guided");
          const own = failedCodeChecks(step.solution, step.codeChecks ?? [], "sql");
          if (own.length) fail(at, `the solution fails its own code checks: ${own.join(" | ")}`);
          const before = i === 0 ? src.starterCode : src.steps[i - 1].solution;
          const prev = await runSql(before, src);
          if (out(prev) === expected && failedCodeChecks(before, step.codeChecks ?? [], "sql").length === 0) fail(at, "the SQL before this step already passes it");
          (block.data as { steps: { expectedOutput: string }[] }).steps[i].expectedOutput = expected;
        }
      });
      return [block];
    }
  }
}

// ───────────────────────────────────────────────────────────── questions

type SqlQuestion = Extract<JsQuestion, { kind: "sqlResult" | "sqlValue" | "sqlWrite" | "sqlMistake" | "sqlBlanks" | "sqlOrder" }>;
export const isSqlQuestion = (q: JsQuestion): q is SqlQuestion => q.kind.startsWith("sql");

/** A fixed shuffle (by seed), the same as fullstack-build's. */
function shuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const next = () => ((h = Math.imul(h ^ (h >>> 13), 1274126177)) >>> 0) / 4294967296;
  const o = [...items];
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [o[i], o[j]] = [o[j], o[i]];
  }
  return o;
}

function showOption(option: string): string {
  if (option === ERROR) return "It fails with an error";
  if (option === "(no rows)") return "(no rows)";
  return option.includes("\n") || option.includes("`") ? "```text\n" + option + "\n```" : "`" + option + "`";
}

/** The key must earn full marks with the app's grader, and a wrong answer must not. */
function finish(where: string, row: QuestionRow, right: unknown, wrong: unknown): void {
  const parsed = correctAnswerSchemas[row.type].safeParse(row.correctAnswer);
  if (!parsed.success) {
    fail(where, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
    return;
  }
  row.correctAnswer = parsed.data;
  const g = gradeQuestion(row, right);
  if (g.correct !== true || g.earnedPoints !== row.points) fail(where, `the key is not accepted by the grader (${JSON.stringify(g)})`);
  if (!isPracticeCorrect(row, right)) fail(where, "the key fails the practice check");
  const w = gradeQuestion(row, wrong);
  if (w.correct === true || w.status !== "AUTO_GRADED") fail(where, `a wrong answer is not marked wrong (${JSON.stringify(w)})`);
}

const withSql = (prompt: string, code: string) => `${prompt}\n\n${sqlFence(code)}`;
const fill = (code: string, choice: (i: number) => string) => code.split(BLANK_MARK).reduce((acc, piece, i) => acc + (i === 0 ? "" : choice(i - 1)) + piece, "");

export function buildSqlQuestion(q: SqlQuestion, where: string, base: { explanation: string; hints: string[] }): QuestionRow {
  switch (q.kind) {
    case "sqlResult": {
      const options = shuffle(q.options, q.code);
      if (options.length < 2 || options.length > 4) fail(where, "a result question needs 2–4 options");
      if (new Set(q.options).size !== q.options.length) fail(where, "options repeat");
      const row: QuestionRow = {
        type: "MULTIPLE_CHOICE",
        prompt: withSql(q.prompt ?? "What does this query return? (Rows in the order they come back; values joined by \" | \".)", q.code),
        points: q.points ?? 1,
        options: options.map(showOption),
        correctAnswer: { letter: "A" },
        ...base,
      };
      jobs.push(async () => {
        const real = rowsText(await runSql(q.code, q));
        const hits = options.map((o, i) => ({ o, i })).filter(({ o }) => o.trim() === real);
        if (hits.length !== 1) return fail(where, `the options match the real result ${hits.length} times; it is ${JSON.stringify(real)}`);
        const answer = hits[0].i;
        row.correctAnswer = { letter: LETTERS[answer] };
        finish(where, row, { letter: LETTERS[answer] }, { letter: LETTERS[(answer + 1) % options.length] });
      });
      return row;
    }

    case "sqlValue": {
      const row: QuestionRow = {
        type: "FILL_BLANKS",
        prompt: withSql(q.prompt ?? "This query returns one value. Type it exactly as Postgres shows it.", q.code),
        points: q.points ?? 1,
        options: [],
        correctAnswer: { code: BLANK_MARK, blanks: [{ answers: ["?"] }] },
        ...base,
      };
      jobs.push(async () => {
        const run = await runSql(q.code, q);
        const last = run.results.at(-1);
        if (run.errors || !last || last.rows.length !== 1 || last.columns.length !== 1 || last.rows[0][0] === null)
          return fail(where, `the query must return exactly one non-NULL value; it gives:\n${out(run)}`);
        const value = String(last.rows[0][0]);
        row.correctAnswer = { code: BLANK_MARK, blanks: [{ answers: [value] }] };
        finish(where, row, { blanks: [value] }, { blanks: [value + "9"] });
      });
      return row;
    }

    case "sqlWrite": {
      const dataset = q.dataset ?? DATASET;
      const options = { ordered: q.ordered ?? false, names: q.names ?? false };
      const variants = q.variants ?? [];
      const row: QuestionRow = {
        type: "CODE",
        prompt: q.prompt,
        points: q.points ?? 3,
        options: [],
        correctAnswer: {},
        ...base,
        explanation: `${q.explanation}\n\n${sqlFence(q.solution)}`,
      };
      jobs.push(async () => {
        const setups = ["", ...variants].map((v) => [q.setup ?? "", v].filter(Boolean).join("\n;\n"));
        const testCases: { input: string; expectedOutput: string; hidden?: boolean }[] = [];
        for (const [k, setup] of setups.entries()) {
          const sol = await runSql(q.solution, { dataset, setup });
          if (sol.errors) return fail(`${where} › test ${k + 1}`, `the solution fails:\n${out(sol)}`);
          const expected = canonicalResult(sol.results.at(-1), options);
          if (!sol.results.at(-1)) return fail(where, "the solution's last statement must be a query");
          if (k === 0 && sol.results.at(-1)!.rows.length === 0) fail(where, "the solution returns no rows on the dataset");
          if (k > 0 && expected === testCases[0].expectedOutput) fail(`${where} › variant ${k}`, "the variant doesn't change the answer, so it tests nothing extra");
          testCases.push({ input: setup, expectedOutput: expected, ...(k > 0 ? { hidden: true } : {}) });
        }
        const starter = q.starter ?? "";
        if (starter.trim()) {
          const st = await runSql(starter, { dataset, setup: setups[0] });
          if (!st.errors && canonicalResult(st.results.at(-1), options) === testCases[0].expectedOutput) fail(where, "the starter already passes");
        }
        row.correctAnswer = { testCases, starterCode: starter, autoGrade: true, language: "sql", sql: { dataset, ...options } };
        finish(
          where,
          row,
          { code: q.solution, testResults: testCases.map(() => ({ passed: true, actualOutput: "" })) },
          { code: starter, testResults: testCases.map((_, k) => ({ passed: k > 0, actualOutput: "" })) }
        );
      });
      return row;
    }

    case "sqlMistake": {
      const lines = q.code.split("\n");
      const i = q.wrongLine - 1;
      if (i < 0 || i >= lines.length) fail(where, "wrongLine is not a line of the code");
      if (lines.length > 12) fail(where, `a mistake question is at most 12 lines (${lines.length})`);
      const row: QuestionRow = {
        type: "FIND_MISTAKE",
        prompt: q.prompt ?? "One line of this SQL is wrong. Which one?",
        points: q.points ?? 1,
        options: [],
        correctAnswer: { lines, wrongIndex: Math.max(0, i), correction: "" },
        ...base,
      };
      jobs.push(async () => {
        const bad = await runSql(q.code, q);
        const good = await runSql(lines.map((l, j) => (j === i ? q.fixed : l)).join("\n"), q);
        if (good.errors) fail(where, `the fixed SQL fails:\n${out(good)}`);
        if (out(bad) === out(good)) fail(where, "the SQL is not wrong: it prints the same as the fixed one");
        finish(where, row, { lineIndex: i, correction: "" }, { lineIndex: (i + 1) % lines.length, correction: "" });
      });
      return row;
    }

    case "sqlBlanks": {
      const gaps = q.code.split(BLANK_MARK).length - 1;
      if (gaps !== q.answers.length) fail(where, `${gaps} gaps but ${q.answers.length} answer lists`);
      const row: QuestionRow = {
        type: "FILL_BLANKS",
        prompt: q.prompt,
        points: q.points ?? 2,
        options: [],
        correctAnswer: { code: q.code, blanks: q.answers.map((answers) => ({ answers })), language: "sql" },
        ...base,
      };
      jobs.push(async () => {
        const target = await runSql(fill(q.code, (i) => q.answers[i][0]), q);
        if (target.errors) fail(where, `the SQL with the first answers fails:\n${out(target)}`);
        for (const [gi, accepted] of q.answers.entries())
          for (const alt of accepted.slice(1)) {
            const r = await runSql(fill(q.code, (i) => (i === gi ? alt : q.answers[i][0])), q);
            if (r.errors || out(r) !== out(target)) fail(where, `gap ${gi + 1}: "${alt}" doesn't do the same as "${accepted[0]}"`);
          }
        finish(where, row, { blanks: q.answers.map((a) => a[0]) }, { blanks: q.answers.map(() => "") });
      });
      return row;
    }

    case "sqlOrder": {
      const row: QuestionRow = {
        type: "ORDER_LINES",
        prompt: q.prompt,
        points: q.points ?? 2,
        options: [],
        correctAnswer: { lines: q.lines, distractors: q.distractors ?? [] },
        ...base,
      };
      jobs.push(async () => {
        const real = await runSql(q.lines.join("\n"), q);
        if (real.errors) fail(where, `the right order fails:\n${out(real)}`);
        const rotations = q.lines.map((_, k) => [...q.lines.slice(k), ...q.lines.slice(0, k)]);
        finish(where, row, { lines: q.lines }, { lines: rotations.find((r) => r.join("\n") !== q.lines.join("\n")) ?? [] });
      });
      return row;
    }
  }
}
