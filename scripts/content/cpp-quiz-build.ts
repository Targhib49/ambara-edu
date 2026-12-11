/**
 * Turns the questions of cpp-quiz.ts into question rows. Every program is
 * compiled and run with GCC so keys and expected outputs are real, and every
 * key goes through the app's own grader: the key earns full marks and a wrong
 * answer does not. Problems go to cpp-build's `problems` list.
 */
import type { QuestionType } from "../../src/generated/prisma/enums";
import { gradeQuestion } from "../../src/lib/quiz/grading";
import { isPracticeCorrect } from "../../src/lib/quiz/practice";
import { BLANK_MARK, correctAnswerSchemas } from "../../src/lib/quiz/schema";
import { fail, norm, run, runMany, withCall, type Run } from "./cpp-build";
import { COMPILE, CRASH, type CppQuestion, type CppTest } from "./cpp-quiz";

export type QuestionRow = {
  type: QuestionType;
  prompt: string;
  points: number;
  options: string[];
  correctAnswer: unknown;
  explanation: string;
  hints: string[];
};

const LETTERS = ["A", "B", "C", "D"] as const;
const codeBlock = (code: string) => "```cpp\n" + code.replace(/\n+$/, "") + "\n```";
const withCode = (prompt: string, code: string) => `${prompt}\n\n${codeBlock(code)}`;
const inputNote = (stdin?: string) => (stdin ? `\n\nInput: ${stdin.trim().split("\n").join(", ")}` : "");

/** What a program really does, in the vocabulary of the options. */
export function outcome(r: Run): string {
  if (!r.compiled) return COMPILE;
  if (r.crashed || r.timedOut) return norm(r.stdout) ? `${norm(r.stdout)}\n${CRASH}` : CRASH;
  return norm(r.stdout);
}

function showOutput(option: string): string {
  if (option === COMPILE) return "It doesn't compile";
  if (option === CRASH) return "It crashes before printing anything";
  if (option === "") return "(no output)";
  if (option.endsWith(`\n${CRASH}`)) return "```text\n" + option.slice(0, -CRASH.length - 1) + "\n```\nthen it crashes";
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

function checkGrades(where: string, row: QuestionRow, right: unknown, wrong: unknown) {
  const g = gradeQuestion(row, right);
  if (g.correct !== true || g.earnedPoints !== row.points) fail(where, `the key is not accepted by the grader (${JSON.stringify(g)})`);
  if (!isPracticeCorrect(row, right)) fail(where, "the key fails the practice check");
  const w = gradeQuestion(row, wrong);
  if (w.correct === true || w.status !== "AUTO_GRADED") fail(where, `a wrong answer is not marked wrong (${JSON.stringify(w)})`);
}

function permutations<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items];
  return items.flatMap((x, i) => permutations([...items.slice(0, i), ...items.slice(i + 1)]).map((p) => [x, ...p]));
}

/** Line-order questions are checked in bulk, after the rest (they compile up to 720 programs each). */
const pendingOrders: { where: string; q: Extract<CppQuestion, { kind: "order" }> }[] = [];

export async function checkOrders() {
  for (const { where, q } of pendingOrders) {
    const fill = (lines: string[]) => q.harness.replace("@@LINES@@", lines.join("\n"));
    const target = run(fill(q.lines));
    if (!target.compiled || target.crashed) {
      fail(where, "the right order doesn't run cleanly");
      continue;
    }
    const want = norm(target.stdout);
    const others = permutations(q.lines.map((_, i) => i))
      .filter((p) => p.some((v, i) => v !== i))
      .map((p) => p.map((i) => q.lines[i]))
      .filter((p) => p.join("\n") !== q.lines.join("\n"));
    const results = await runMany(others.map(fill));
    const same = others.find((_, k) => outcome(results[k]) === want);
    if (same) fail(where, `another order prints the same: ${JSON.stringify(same)}`);
    const fits: string[][] = [];
    for (const d of q.distractors ?? []) for (let at = 0; at <= q.lines.length; at++) fits.push([...q.lines.slice(0, at), d, ...q.lines.slice(at)]);
    const dres = await runMany(fits.map(fill));
    const fit = fits.find((_, k) => outcome(dres[k]) === want);
    if (fit) fail(where, `a distractor fits in: ${JSON.stringify(fit)}`);
  }
  pendingOrders.length = 0;
}

export function buildQuestion(q: CppQuestion, where: string, { warmup }: { warmup: boolean }): QuestionRow | null {
  const hints = q.hints ?? [];
  if (warmup && hints.length === 0) fail(where, "a Warm-up question needs at least one hint");
  const base = { explanation: q.explanation, hints: warmup ? hints : [] };
  for (const text of ["prompt" in q ? q.prompt ?? "" : "", q.explanation, ...hints])
    if (/\*\*[^*\s`][^*`]*\*\*/.test(text.replace(/```[\s\S]*?```|`[^`\n]*`/g, ""))) fail(where, `**bold** is shown literally in quiz text: ${text.slice(0, 60)}`);

  let row: QuestionRow;
  let right: unknown;
  let wrong: unknown;

  switch (q.kind) {
    case "output": {
      const real = outcome(run(q.code, q.stdin ?? ""));
      const options = shuffle(q.options, q.code);
      const hits = options.map((o, i) => ({ o, i })).filter(({ o }) => (o === COMPILE || o === CRASH || o.endsWith(CRASH) ? o : norm(o)) === real);
      if (hits.length !== 1) fail(where, `the options match the real outcome ${hits.length} times; it is ${JSON.stringify(real)}`);
      if (new Set(q.options.map(norm)).size !== q.options.length) fail(where, "options repeat");
      if (options.length < 2 || options.length > 4) fail(where, "an output question needs 2–4 options");
      const answer = hits[0]?.i ?? 0;
      row = {
        type: "MULTIPLE_CHOICE",
        prompt: withCode(q.prompt ?? "What does this program print?", q.code) + inputNote(q.stdin),
        points: q.points ?? 1,
        options: options.map(showOutput),
        correctAnswer: { letter: LETTERS[answer] },
        ...base,
      };
      right = { letter: LETTERS[answer] };
      wrong = { letter: LETTERS[(answer + 1) % options.length] };
      break;
    }

    case "compileLine": {
      const r = run(q.code);
      if (r.compiled) fail(where, "the program compiles");
      const real = String(r.errorLine);
      const order = shuffle(q.options.map((_, i) => i), q.code);
      const hits = order.filter((i) => String(q.options[i]) === real);
      if (hits.length !== 1) fail(where, `the options match GCC's error line ${hits.length} times; it is ${real} (${r.compileError})`);
      const answer = order.indexOf(hits[0] ?? 0);
      const numbered = q.code
        .split("\n")
        .map((l, i) => `${String(i + 1).padStart(2)}  ${l}`)
        .join("\n");
      row = {
        type: "MULTIPLE_CHOICE",
        prompt: withCode(q.prompt ?? "This program doesn't compile. Which line does the compiler reject?", numbered),
        points: q.points ?? 1,
        options: order.map((i) => `Line ${q.options[i]}`),
        correctAnswer: { letter: LETTERS[answer] },
        ...base,
      };
      right = { letter: LETTERS[answer] };
      wrong = { letter: LETTERS[(answer + 1) % order.length] };
      break;
    }

    case "typed": {
      const r = run(q.code, q.stdin ?? "");
      if (!r.compiled || r.crashed) fail(where, "the program doesn't run cleanly");
      const out = norm(r.stdout);
      if (out === "" || out.includes("\n")) fail(where, `a typed answer needs one line of output; got ${JSON.stringify(out)}`);
      row = {
        type: "FILL_BLANKS",
        prompt: withCode(q.prompt ?? "Type exactly what this program prints.", q.code) + inputNote(q.stdin),
        points: q.points ?? 1,
        options: [],
        correctAnswer: { code: BLANK_MARK, blanks: [{ answers: [out] }], language: "cpp" },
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
      const indent = lines[i]?.match(/^\s*/)?.[0] ?? "";
      const fixedCode = lines.map((l, j) => (j === i ? indent + q.fixed.trimStart() : l)).join("\n");
      const bad = run(q.code);
      const good = run(fixedCode);
      if (!good.compiled || good.crashed || good.timedOut) fail(where, "the fixed program doesn't run cleanly");
      if (outcome(bad) === outcome(good)) fail(where, "the code is not wrong: it does the same as the fixed one");
      row = {
        type: "FIND_MISTAKE",
        prompt: q.prompt ?? "One line of this program is wrong. Which one?",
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
      const tests: CppTest[] = q.tests ?? [{ input: "" }];
      const testCases = tests.map((t, k) => {
        const r = run(withCall(q.solution, t.call), t.input ?? "");
        if (!r.compiled || r.crashed || r.timedOut) fail(`${where} › test ${k + 1}`, `the solution doesn't run cleanly: ${r.compileError}`);
        return { input: t.input ?? "", expectedOutput: norm(r.stdout), ...(t.call ? { call: t.call } : {}), ...(t.hidden ? { hidden: true } : {}) };
      });
      const starter = q.kind === "fix" ? q.starter : q.starter ?? "";
      if (q.kind === "fix" || starter) {
        const passes = testCases.every((tc, k) => {
          const r = run(withCall(starter, tests[k].call), tc.input);
          return r.compiled && !r.crashed && norm(r.stdout) === tc.expectedOutput;
        });
        if (passes) fail(where, "the starter already passes every test");
        if (q.kind === "fix" && !run(withCall(starter, tests[0].call)).compiled) {
          /* a fix starter may fail to compile on purpose */
        }
      }
      if (testCases.some((tc) => tc.expectedOutput === "")) fail(where, "a test expects no output, so empty code would pass it");
      row = {
        type: "CODE",
        prompt: q.prompt,
        points: q.points ?? 3,
        options: [],
        correctAnswer: { testCases, starterCode: starter, autoGrade: true, language: "cpp" },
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
      if (!target.compiled || target.crashed) fail(where, `the code with the first answers doesn't run cleanly: ${target.compileError}`);
      q.answers.forEach((accepted, gi) =>
        accepted.slice(1).forEach((alt) => {
          const r = run(fill((i) => (i === gi ? alt : q.answers[i][0])), q.stdin ?? "");
          if (!r.compiled || r.crashed || norm(r.stdout) !== norm(target.stdout)) fail(where, `gap ${gi + 1}: "${alt}" doesn't do the same as "${accepted[0]}"`);
        })
      );
      row = {
        type: "FILL_BLANKS",
        prompt: q.prompt,
        points: q.points ?? 2,
        options: [],
        correctAnswer: { code: q.code, blanks: q.answers.map((answers) => ({ answers })), language: "cpp" },
        ...base,
      };
      right = { blanks: q.answers.map((a) => a[0]) };
      wrong = { blanks: q.answers.map(() => "") };
      break;
    }

    case "order": {
      if (q.lines.length > 6) fail(where, "more than 6 lines can't be checked for a unique order");
      if (!q.harness.includes("@@LINES@@")) fail(where, "the harness has no @@LINES@@");
      pendingOrders.push({ where, q });
      const shown = q.harness.replace(/^.*@@LINES@@.*$/m, "    // ← your lines go here");
      row = {
        type: "ORDER_LINES",
        prompt: withCode(q.prompt, shown),
        points: q.points ?? 2,
        options: [],
        correctAnswer: { lines: q.lines, distractors: q.distractors ?? [] },
        ...base,
      };
      right = { lines: q.lines };
      const rotations = q.lines.map((_, k) => [...q.lines.slice(k), ...q.lines.slice(0, k)]);
      wrong = { lines: rotations.find((r) => r.join("\n") !== q.lines.join("\n")) ?? [] };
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
