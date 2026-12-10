/**
 * Turns the questions of python-quiz.ts into question rows, running every
 * program with Python 3.12 so keys and expected outputs are real, and checking
 * each key against the app's own grader: the key earns full marks and a wrong
 * answer does not. Problems go to python-build's `problems` list.
 */
import { spawnSync } from "child_process";
import path from "path";
import type { QuestionType } from "../../src/generated/prisma/enums";
import { gradeQuestion } from "../../src/lib/quiz/grading";
import { isPracticeCorrect } from "../../src/lib/quiz/practice";
import { BLANK_MARK, correctAnswerSchemas } from "../../src/lib/quiz/schema";
import { fail, norm, run } from "./python-build";
import { ERROR, type PyQuestion, type PyTest } from "./python-quiz";

export type QuestionRow = {
  type: QuestionType;
  prompt: string;
  points: number;
  options: string[];
  correctAnswer: unknown;
  explanation: string;
  hints: string[];
};

const PYTHON = process.env.PYTHON ?? "/opt/homebrew/bin/python3.12";
const ORDERS_PY = path.resolve(__dirname, "orders.py");
const LETTERS = ["A", "B", "C", "D"] as const;

const codeBlock = (code: string) => "```python\n" + code.replace(/\n+$/, "") + "\n```";
const withCode = (prompt: string, code: string) => `${prompt}\n\n${codeBlock(code)}`;

/** What a program really does: its output, ending in ERROR if it stops with one. */
function outcome(code: string, stdin = ""): string {
  const r = run(code, stdin);
  if (!r.error) return norm(r.stdout);
  return norm(r.stdout) ? `${norm(r.stdout)}\n${ERROR}` : ERROR;
}

/** How an output option is shown: as code, so spaces and line breaks read exactly. */
function showOutput(option: string): string {
  if (option === ERROR) return "Program berhenti dengan error";
  if (option === "") return "(tidak ada output)";
  if (option.endsWith(`\n${ERROR}`)) return "```text\n" + option.slice(0, -ERROR.length - 1) + "\n```\nlalu program berhenti dengan error";
  if (option.includes("\n") || option.includes("`") || option !== option.trim()) return "```text\n" + option + "\n```";
  return "`" + option + "`";
}

/** A fixed shuffle (by prompt), so the right answer isn't always in the same place. */
function shuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const next = () => ((h = Math.imul(h ^ (h >>> 13), 1274126177)) >>> 0) / 4294967296;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The program a test runs: the student's code, then the test's call. */
const withCall = (code: string, test: PyTest) => (test.call ? `${code}\n\n${test.call}\n` : code);

function checkGrades(where: string, row: QuestionRow, right: unknown, wrong: unknown) {
  const g = gradeQuestion(row, right);
  if (g.correct !== true || g.earnedPoints !== row.points) fail(where, `the key is not accepted by the grader (${JSON.stringify(g)})`);
  if (!isPracticeCorrect(row, right)) fail(where, "the key fails the practice check");
  const w = gradeQuestion(row, wrong);
  if (w.correct === true || w.status !== "AUTO_GRADED") fail(where, `a wrong answer is not marked wrong (${JSON.stringify(w)})`);
}

export function buildQuestion(q: PyQuestion, where: string, { warmup }: { warmup: boolean }): QuestionRow | null {
  const hints = q.hints ?? [];
  if (warmup && hints.length === 0) fail(where, "a Pemanasan question needs at least one hint");
  const base = { explanation: q.explanation, hints: warmup ? hints : [] };
  // Prompts, explanations and hints are not Markdown (MathText): **bold** shows its asterisks.
  for (const text of ["prompt" in q ? q.prompt ?? "" : "", q.explanation, ...hints])
    if (/\*\*[^*\s`][^*`]*\*\*/.test(text.replace(/```[\s\S]*?```|`[^`\n]*`/g, ""))) fail(where, `**bold** is shown literally in quiz text: ${text.slice(0, 60)}`);

  let row: QuestionRow;
  let right: unknown;
  let wrong: unknown;

  switch (q.kind) {
    case "output": {
      const real = outcome(q.code, q.stdin ?? "");
      const options = shuffle(q.options, q.code);
      const hits = options.map((o, i) => ({ o, i })).filter(({ o }) => norm(o) === real);
      if (hits.length !== 1) fail(where, `the options match the real outcome ${hits.length} times; it is ${JSON.stringify(real)}`);
      if (new Set(q.options.map(norm)).size !== q.options.length) fail(where, "options repeat");
      if (options.length < 2 || options.length > 4) fail(where, "an output question needs 2–4 options");
      const answer = hits[0]?.i ?? 0;
      row = {
        type: "MULTIPLE_CHOICE",
        prompt: withCode(q.prompt ?? "Apa output program ini?", q.code) + (q.stdin ? `\n\nInput: ${q.stdin.trim().split("\n").join(", ")}` : ""),
        points: q.points ?? 1,
        options: options.map(showOutput),
        correctAnswer: { letter: LETTERS[answer] },
        ...base,
      };
      right = { letter: LETTERS[answer] };
      wrong = { letter: LETTERS[(answer + 1) % options.length] };
      break;
    }

    case "error":
    case "errorLine": {
      const r = run(q.code, q.stdin ?? "");
      if (!r.error) fail(where, "the program doesn't raise");
      const real = q.kind === "error" ? (r.error ?? "").split(":")[0].trim() : String(r.line);
      const shown = q.kind === "error" ? q.options : q.options.map((n) => `Baris ${n}`);
      const values = q.kind === "error" ? q.options : q.options.map(String);
      const order = shuffle(values.map((_, i) => i), q.code);
      const hits = order.filter((i) => values[i] === real);
      if (hits.length !== 1) fail(where, `the options match the real ${q.kind === "error" ? "error" : "line"} ${hits.length} times; it is ${real}`);
      const answer = order.indexOf(hits[0] ?? 0);
      row = {
        type: "MULTIPLE_CHOICE",
        prompt:
          withCode(q.prompt ?? (q.kind === "error" ? "Program ini berhenti dengan error. Error apa?" : "Di baris berapa Python melaporkan error-nya?"), q.code) +
          (q.stdin ? `\n\nInput: ${q.stdin.trim().split("\n").join(", ")}` : ""),
        points: q.points ?? 1,
        options: order.map((i) => (q.kind === "error" ? "`" + shown[i] + "`" : shown[i])),
        correctAnswer: { letter: LETTERS[answer] },
        ...base,
      };
      right = { letter: LETTERS[answer] };
      wrong = { letter: LETTERS[(answer + 1) % order.length] };
      break;
    }

    case "typed": {
      const r = run(q.code, q.stdin ?? "");
      if (r.error) fail(where, `the program raised ${r.error}`);
      const out = norm(r.stdout);
      if (out === "" || out.includes("\n")) fail(where, `a typed answer needs one line of output; got ${JSON.stringify(out)}`);
      row = {
        type: "FILL_BLANKS",
        prompt: withCode(q.prompt ?? "Ketik output program ini persis seperti yang muncul.", q.code),
        points: q.points ?? 1,
        options: [],
        correctAnswer: { code: BLANK_MARK, blanks: [{ answers: [out] }] },
        ...base,
      };
      right = { blanks: [out] };
      wrong = { blanks: [out + "x"] };
      break;
    }

    case "choice":
    case "multi": {
      const letters = q.kind === "choice" ? [LETTERS[q.answer]] : q.answer.map((i) => LETTERS[i]);
      if (q.options.length < 2 || q.options.length > 4) fail(where, "2–4 options");
      if (letters.some((l) => !l || "ABCD".indexOf(l) >= q.options.length)) fail(where, "the answer points past the options");
      row = {
        type: q.kind === "choice" ? "MULTIPLE_CHOICE" : "MULTI_SELECT",
        prompt: q.prompt,
        points: q.points ?? 1,
        options: q.options,
        correctAnswer: q.kind === "choice" ? { letter: letters[0] } : { letters },
        ...base,
      };
      right = q.kind === "choice" ? { letter: letters[0] } : { letters };
      const other = LETTERS.slice(0, q.options.length).find((l) => !letters.includes(l))!;
      wrong = q.kind === "choice" ? { letter: other } : { letters: [other] };
      break;
    }

    case "mistake": {
      const lines = q.code.split("\n");
      const i = q.wrongLine - 1;
      if (i < 0 || i >= lines.length) fail(where, "wrongLine is not a line of the code");
      const fixedCode = lines.map((l, j) => (j === i ? q.fixed : l)).join("\n");
      const bad = run(q.code, q.stdin ?? "");
      const good = run(fixedCode, q.stdin ?? "");
      if (good.error) fail(where, `the fixed program raised ${good.error}`);
      if (!bad.error && norm(bad.stdout) === norm(good.stdout)) fail(where, "the code is not wrong: it prints the same as the fixed one");
      row = {
        type: "FIND_MISTAKE",
        prompt: q.prompt ?? "Satu baris di program ini salah. Baris yang mana?",
        points: q.points ?? 1,
        options: [],
        correctAnswer: { lines, wrongIndex: Math.max(0, i), correction: "" },
        ...base,
      };
      right = { lineIndex: i, correction: "" };
      wrong = { lineIndex: (i + 1) % lines.length, correction: "" };
      break;
    }

    case "fix":
    case "write": {
      const tests = q.tests ?? [{ input: "" }];
      const testCases = tests.map((t, k) => {
        const r = run(withCall(q.solution, t), t.input ?? "");
        if (r.error) fail(`${where} › test ${k + 1}`, `the solution raised ${r.error}`);
        return { input: t.input ?? "", expectedOutput: norm(r.stdout), ...(t.call ? { call: t.call } : {}), ...(t.hidden ? { hidden: true } : {}) };
      });
      const starter = q.kind === "fix" ? q.starter : q.starter ?? "";
      if (q.kind === "fix") {
        const passes = testCases.every((tc, k) => {
          const r = run(withCall(starter, tests[k]), tc.input);
          return !r.error && norm(r.stdout) === tc.expectedOutput;
        });
        if (passes) fail(where, "the broken starter already passes every test");
      }
      if (testCases.some((tc) => tc.expectedOutput === "")) fail(where, "a test expects no output, so empty code would pass it");
      row = {
        type: "CODE",
        prompt: q.prompt,
        points: q.points ?? 3,
        options: [],
        correctAnswer: { testCases, starterCode: starter, autoGrade: true },
        // The model answer goes into the explanation, shown once it's graded.
        ...base,
        explanation: `${q.explanation}\n\n${codeBlock(q.solution)}`,
      };
      right = { code: q.solution, testResults: testCases.map(() => ({ passed: true, actualOutput: "" })) };
      wrong = { code: starter, testResults: testCases.map((_, k) => ({ passed: k > 0, actualOutput: "" })) };
      break;
    }

    case "blanks": {
      const gaps = q.code.split(BLANK_MARK).length - 1;
      if (gaps !== q.answers.length) fail(where, `${gaps} gaps but ${q.answers.length} answer lists`);
      const fill = (choice: (i: number) => string) => q.code.split(BLANK_MARK).reduce((acc, piece, i) => acc + (i === 0 ? "" : choice(i - 1)) + piece, "");
      const target = run(fill((i) => q.answers[i][0]), q.stdin ?? "");
      if (target.error) fail(where, `the code with the first answers raised ${target.error}`);
      q.answers.forEach((accepted, gi) =>
        accepted.slice(1).forEach((alt) => {
          const r = run(fill((i) => (i === gi ? alt : q.answers[i][0])), q.stdin ?? "");
          if (r.error || norm(r.stdout) !== norm(target.stdout)) fail(where, `gap ${gi + 1}: "${alt}" doesn't do the same as "${accepted[0]}"`);
        })
      );
      row = {
        type: "FILL_BLANKS",
        prompt: q.prompt,
        points: q.points ?? 2,
        options: [],
        correctAnswer: { code: q.code, blanks: q.answers.map((answers) => ({ answers })) },
        ...base,
      };
      right = { blanks: q.answers.map((a) => a[0]) };
      wrong = { blanks: q.answers.map(() => "") };
      break;
    }

    case "order": {
      const r = spawnSync(PYTHON, ["-I", ORDERS_PY], {
        input: JSON.stringify({ lines: q.lines, distractors: q.distractors ?? [], stdin: q.stdin ?? "" }),
        encoding: "utf8",
        timeout: 120_000,
      });
      if (r.status !== 0) fail(where, `orders.py failed: ${r.stderr}`);
      else {
        const res = JSON.parse(r.stdout) as { error: string | null; alternatives: string[][]; distractorFits: string[][] };
        if (res.error) fail(where, res.error);
        if (res.alternatives.length) fail(where, `another order prints the same: ${JSON.stringify(res.alternatives[0])}`);
        if (res.distractorFits.length) fail(where, `a distractor fits in: ${JSON.stringify(res.distractorFits[0])}`);
      }
      if (q.lines.length > 8) fail(where, "more than 8 lines can't be checked for a unique order");
      row = {
        type: "ORDER_LINES",
        prompt: q.prompt,
        points: q.points ?? 2,
        options: [],
        correctAnswer: { lines: q.lines, distractors: q.distractors ?? [] },
        ...base,
      };
      right = { lines: q.lines };
      // A real wrong order: the first rotation that differs (a symmetric program reversed is itself).
      const rotations = q.lines.map((_, k) => [...q.lines.slice(k), ...q.lines.slice(0, k)]);
      wrong = { lines: rotations.find((r) => r.join("\n") !== q.lines.join("\n")) ?? [] };
      break;
    }

    case "vars": {
      const probe = `${q.code}\n${q.vars.map((v) => `print(${v})`).join("\n")}\n`;
      const r = run(probe);
      if (r.error) fail(where, `the program raised ${r.error}`);
      const values = norm(r.stdout).split("\n");
      const steps = q.vars.map((v, i) => ({ prompt: `Isi \`${v}\` di akhir program`, answer: values[i] ?? "" }));
      row = {
        type: "STEPS",
        prompt: withCode(q.prompt ?? "Jalankan program ini di kepalamu. Apa isi variabelnya di akhir?", q.code),
        points: q.points ?? q.vars.length,
        options: [],
        correctAnswer: { steps },
        ...base,
      };
      right = { steps: steps.map((s) => s.answer) };
      wrong = { steps: steps.map(() => "salah") };
      break;
    }
  }

  const parsed = correctAnswerSchemas[row.type].safeParse(row.correctAnswer);
  if (!parsed.success) {
    fail(where, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
    return null;
  }
  row.correctAnswer = parsed.data;
  checkGrades(where, row, right, wrong);
  return row;
}
