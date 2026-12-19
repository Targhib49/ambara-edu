/**
 * Builds Full Stack course lessons and questions (fullstack-quiz.ts describes
 * the kinds). Every program runs in real Node (js-build.ts) and the key is the
 * real result; verifyAppRuns() then replays each run in the app's worker.
 * Every key goes through the app's own grader: it earns full marks and a
 * wrong answer does not.
 */
import type { QuestionType } from "../../src/generated/prisma/enums";
import { blockDataSchemas, type BlockDataMap } from "../../src/lib/blocks/schema";
import { failedCodeChecks } from "../../src/lib/blocks/guided";
import { gradeQuestion } from "../../src/lib/quiz/grading";
import { isPracticeCorrect } from "../../src/lib/quiz/practice";
import { BLANK_MARK, correctAnswerSchemas } from "../../src/lib/quiz/schema";
import { fail, fence, norm, orderAlternatives, runNode, showTypeErrors, typeErrors, type JsLanguage, type Run } from "./js-build";
import { ERROR, type BlockSource, type JsQuestion, type JsTest, type LessonSource } from "./fullstack-quiz";
import { failedWebCodeChecks } from "../../src/lib/blocks/guided";
import { checkPage, queryPage } from "./page-check";
import { reactEntry } from "../../src/lib/web/files";
import { buildSqlBlock, buildSqlQuestion, isSqlQuestion } from "./sql-build";

/**
 * Page work runs in Chrome, which is async, while the builders are not: page
 * blocks and questions queue a job here, and runPageJobs() runs them all (the
 * setup script awaits it before reporting). Jobs fill in keys and report problems.
 */
const pageJobs: (() => Promise<void>)[] = [];
export async function runPageJobs() {
  for (const job of pageJobs.splice(0)) await job();
}
/** A page must load without uncaught errors, unless it is meant to show one. */
function pageErrors(where: string, expected: boolean | undefined, errors: string[]) {
  if (expected && !errors.length) fail(where, "the page should throw an error, and doesn't");
  if (!expected && errors.length) fail(where, `page errors: ${errors.join(" | ")}`);
}
const fileLang = (name: string) => name.split(".").pop() ?? "text";
/**
 * A page's files as labelled code blocks, HTML first. A pretend-server script
 * (Chapter 5's SERVER) is left out: the comment above it says what it answers.
 */
const showFiles = (files: Record<string, string>) =>
  Object.keys(files)
    .sort((a, b) => (a.endsWith(".html") ? -1 : b.endsWith(".html") ? 1 : a.localeCompare(b)))
    .map((n) => `\`${n}\`\n\n${fence(fileLang(n), files[n].replace(/<script data-pretend-server>[\s\S]*?<\/script>\n?/g, ""))}`)
    .join("\n\n");

export type Built = { type: keyof BlockDataMap; data: unknown };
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

/** The chapter's language: set once by the setup script before building. */
let LANG: JsLanguage = "javascript";
export function setLanguage(language: JsLanguage) {
  LANG = language;
}
const isTs = () => LANG === "typescript";
const codeFence = () => (isTs() ? "ts" : "js");
const run = (code: string, where: string): Run => runNode(code, { where, language: LANG });
/** In a TypeScript chapter, a program shown or used as a key must pass the type checker. */
function mustTypeCheck(code: string, where: string, what = "the code") {
  if (!isTs()) return;
  const errors = typeErrors(code);
  if (errors.length) fail(where, `${what} doesn't type-check:\n  ${showTypeErrors(errors).replace(/\n/g, "\n  ")}`);
}
const outputBlock = (output: string) => (norm(output) === "" ? "_(no output)_" : fence("text", norm(output)));

// ───────────────────────────────────────────────────────────── lessons

export function buildBlock(lesson: string, src: BlockSource, index: number): Built[] {
  const where = `${lesson} › block ${index + 1} (${src.kind})`;
  switch (src.kind) {
    case "sqlExample":
    case "sqlMistake":
    case "sqlPad":
    case "sqlGuided":
      return buildSqlBlock(src, where);

    case "md":
      return [{ type: "MARKDOWN", data: { markdown: src.text } }];

    case "example": {
      const language = src.lang ?? LANG;
      const r = runNode(src.code, { where, language });
      if (r.error) fail(where, `example threw ${r.error}`);
      if (language === "typescript") mustTypeCheck(src.code, where);
      const parts = [src.lead ?? "", fence(language === "typescript" ? "ts" : "js", src.code), "**Output:**", outputBlock(r.stdout)];
      return [{ type: "MARKDOWN", data: { markdown: parts.filter(Boolean).join("\n\n") } }];
    }

    case "crash": {
      const r = run(src.code, where);
      if (!r.error) fail(where, "a crash example ran without an error");
      mustTypeCheck(src.code, where);
      const parts = [src.lead ?? "", fence(codeFence(), src.code)];
      if (norm(r.stdout)) parts.push("**Output:**", outputBlock(r.stdout));
      parts.push("**Then the program stops:**", fence("text", `Uncaught ${r.error ?? ""}`));
      return [{ type: "MARKDOWN", data: { markdown: parts.filter(Boolean).join("\n\n") } }];
    }

    case "mistake": {
      const bad = run(src.code, where);
      const fixed = run(src.fix, where);
      if (fixed.error) fail(where, `fix threw ${fixed.error}`);
      mustTypeCheck(src.fix, where, "the fix");
      if (!bad.error && norm(bad.stdout) === norm(fixed.stdout)) fail(where, "the broken code neither throws nor prints anything different from the fix");
      const result = bad.error
        ? ["**What happens:**", fence("text", (norm(bad.stdout) ? norm(bad.stdout) + "\n" : "") + `Uncaught ${bad.error}`)]
        : ["**Its output** (no error, but wrong):", outputBlock(bad.stdout)];
      const fixedOut = norm(fixed.stdout) ? ["", fence("text", norm(fixed.stdout))] : [];
      return [
        {
          type: "MARKDOWN",
          data: { markdown: [`### ${src.title}`, "", fence(codeFence(), src.code), "", ...result, "", src.explain, "", "**The fix:**", "", fence(codeFence(), src.fix), ...fixedOut].join("\n") },
        },
      ];
    }

    case "guided": {
      const steps = src.steps.map((step, i) => {
        const at = `${where} › step ${i + 1} "${step.title}"`;
        const sol = run(step.solution, at);
        if (sol.error) fail(at, `solution threw ${sol.error}`);
        mustTypeCheck(step.solution, at, "the solution");
        const expectedOutput = norm(sol.stdout);
        if (!expectedOutput) fail(at, "a step must print something to check");
        const own = failedCodeChecks(step.solution, step.codeChecks ?? [], LANG);
        if (own.length) fail(at, `solution fails its own code checks: ${own.join(" | ")}`);
        const before = i === 0 ? src.starterCode : src.steps[i - 1].solution;
        const prev = run(before, at);
        const prevPasses = !prev.error && norm(prev.stdout) === expectedOutput && failedCodeChecks(before, step.codeChecks ?? [], LANG).length === 0;
        if (prevPasses) fail(at, "the program before this step already passes it");
        return { title: step.title, instructions: step.instructions, expectedOutput, stdin: "", hints: step.hints ?? [], codeChecks: step.codeChecks ?? [] };
      });
      const starter = run(src.starterCode, where);
      if (starter.error) fail(where, `starter code threw ${starter.error}`);
      return [{ type: "GUIDED_CODE", data: { language: LANG, title: src.title, intro: src.intro, starterCode: src.starterCode, steps } }];
    }

    case "try": {
      const starter = run(src.starterCode, where);
      if (starter.error) fail(where, `starter threw ${starter.error}`);
      const sol = run(src.solution, where);
      if (sol.error) fail(where, `solution threw ${sol.error}`);
      mustTypeCheck(src.solution, where, "the solution");
      if (norm(starter.stdout) === norm(sol.stdout)) fail(where, "the starter already prints the target");
      return [
        { type: "MARKDOWN", data: { markdown: [`### ✏️ ${src.title}`, "", src.task, "", "**Target output:**", "", outputBlock(sol.stdout)].join("\n") } },
        { type: "CODE_EDITOR", data: { language: LANG, starterCode: src.starterCode } },
      ];
    }

    case "typeError": {
      if (!isTs()) fail(where, "a typeError block needs a TypeScript chapter");
      const errors = typeErrors(src.code);
      if (!errors.length) fail(where, "the code type-checks: there is no error to show");
      mustTypeCheck(src.fix, where, "the fix");
      const fixed = run(src.fix, where);
      if (fixed.error) fail(where, `the fix threw ${fixed.error}`);
      const fixedOut = norm(fixed.stdout) ? ["", "**Output:**", "", fence("text", norm(fixed.stdout))] : [];
      return [
        {
          type: "MARKDOWN",
          data: {
            markdown: [`### ${src.title}`, "", fence("ts", src.code), "", "**TypeScript reports:**", fence("text", showTypeErrors(errors)), "", src.explain, "", "**The fix:**", "", fence("ts", src.fix), ...fixedOut].join("\n"),
          },
        },
      ];
    }

    case "web": {
      // The checker runs a page with App.jsx in React mode, so the mode must agree.
      if ((src.mode === "react") !== (reactEntry(src.files) !== null)) fail(where, "a react block needs App.jsx, and only a react block may have one");
      pageJobs.push(async () => {
        const r = await checkPage(src.files, [], { tailwind: src.tailwind });
        if (src.expectError && !r.errors.length) fail(where, "the page should show an error, and doesn't");
        if (!src.expectError && r.errors.length) fail(where, `the page has errors: ${r.errors.join(" | ")}`);
      });
      return [{ type: "CODE_EDITOR", data: { language: src.mode, starterCode: "", files: src.files, ...(src.tailwind ? { tailwind: true } : {}) } }];
    }

    case "webGuided": {
      const steps = src.steps.map((step, i) => {
        const at = `${where} › step ${i + 1} "${step.title}"`;
        const codeChecks = step.codeChecks ?? [];
        // A TypeError (usually reading a property of an element that isn't
        // there yet) fails the check with just its message, without the raw
        // "Cannot read properties of null" detail. Errors a check throws on
        // purpose (new Error("…")) still show their text.
        const domChecks = (step.domChecks ?? []).map((d) => ({
          ...d,
          test: `try {\n${d.test}\n} catch (e) {\n  if (e instanceof TypeError) return false;\n  throw e;\n}`,
        }));
        if (!codeChecks.length && !domChecks.length) fail(at, "a step needs at least one check");
        const own = failedWebCodeChecks(step.solution, codeChecks);
        if (own.length) fail(at, `solution fails its own code checks: ${own.join(" | ")}`);
        const before = i === 0 ? src.starterFiles : src.steps[i - 1].solution;
        const beforeCode = failedWebCodeChecks(before, codeChecks);
        pageJobs.push(async () => {
          const sol = await checkPage(step.solution, domChecks.map((d) => d.test), { tailwind: src.tailwind });
          if (sol.errors.length) fail(at, `the solution page has errors: ${sol.errors.join(" | ")}`);
          sol.results.forEach((r, k) => !r.ok && fail(at, `the solution fails its own page check "${domChecks[k].message}"${r.detail ? `: ${r.detail}` : ""}`));
          const prev = await checkPage(before, domChecks.map((d) => d.test), { tailwind: src.tailwind });
          if (beforeCode.length === 0 && prev.results.every((r) => r.ok)) fail(at, "the files before this step already pass it");
        });
        return { title: step.title, instructions: step.instructions, expectedOutput: "", stdin: "", hints: step.hints ?? [], codeChecks, domChecks };
      });
      pageJobs.push(async () => {
        const r = await checkPage(src.starterFiles, [], { tailwind: src.tailwind });
        if (r.errors.length) fail(where, `the starter page has errors: ${r.errors.join(" | ")}`);
      });
      return [
        {
          type: "GUIDED_CODE",
          data: {
            language: "web",
            title: src.title,
            intro: src.intro,
            starterCode: "",
            starterFiles: src.starterFiles,
            steps,
            ...(src.tailwind ? { tailwind: true } : {}),
            // React mode when the exercise has App.jsx, as the checker ran it.
            ...(reactEntry(src.starterFiles) ? { react: true } : {}),
          },
        },
      ];
    }
  }
}

export function buildLesson(lesson: LessonSource) {
  const blocks = lesson.blocks.flatMap((b, i) => buildBlock(lesson.title, b, i));
  for (const [i, block] of blocks.entries()) {
    const parsed = blockDataSchemas[block.type].safeParse(block.data);
    if (!parsed.success) fail(`${lesson.title} › built block ${i + 1} (${block.type})`, parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; "));
    else block.data = parsed.data;
  }
  return { title: lesson.title, blocks };
}

// ───────────────────────────────────────────────────────────── questions

const codeBlock = (code: string) => fence(codeFence(), code);
const withCode = (prompt: string, code: string) => `${prompt}\n\n${codeBlock(code)}`;

/** What a program really does: its output, ending in ERROR if it throws. */
function outcome(code: string, where: string): string {
  mustTypeCheck(code, where);
  const r = run(code, where);
  if (!r.error) return norm(r.stdout);
  return norm(r.stdout) ? `${norm(r.stdout)}\n${ERROR}` : ERROR;
}

function showOutput(option: string): string {
  if (option === ERROR) return "It throws an error";
  if (option === "") return "(no output)";
  if (option.endsWith(`\n${ERROR}`)) return "```text\n" + option.slice(0, -ERROR.length - 1) + "\n```\nthen it throws an error";
  if (option.includes("\n") || option.includes("`") || option !== option.trim()) return "```text\n" + option + "\n```";
  return "`" + option + "`";
}

/** A fixed shuffle (by seed), so the right answer isn't always in the same place. */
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

const withCall = (code: string, test: JsTest) => (test.call ? `${code}\n\n${test.call}\n` : code);

function checkGrades(where: string, row: QuestionRow, right: unknown, wrong: unknown) {
  const g = gradeQuestion(row, right);
  if (g.correct !== true || g.earnedPoints !== row.points) fail(where, `the key is not accepted by the grader (${JSON.stringify(g)})`);
  if (!isPracticeCorrect(row, right)) fail(where, "the key fails the practice check");
  const w = gradeQuestion(row, wrong);
  if (w.correct === true || w.status !== "AUTO_GRADED") fail(where, `a wrong answer is not marked wrong (${JSON.stringify(w)})`);
}

export function buildQuestion(q: JsQuestion, where: string, { warmup }: { warmup: boolean }): QuestionRow | null {
  const hints = q.hints ?? [];
  if (warmup && hints.length === 0) fail(where, "a Warm-up question needs at least one hint");
  const base = { explanation: q.explanation, hints: warmup ? hints : [] };
  // Prompts, explanations and hints are not Markdown: **bold** shows its asterisks.
  for (const text of ["prompt" in q ? q.prompt ?? "" : "", q.explanation, ...hints])
    if (/\*\*[^*\s`][^*`]*\*\*/.test(text.replace(/```[\s\S]*?```|`[^`\n]*`/g, ""))) fail(where, `**bold** is shown literally in quiz text: ${text.slice(0, 60)}`);

  // SQL kinds run on PGlite, which is async: their keys are filled in and graded by runSqlJobs().
  if (isSqlQuestion(q)) return buildSqlQuestion(q, where, base);

  let row: QuestionRow;
  let right: unknown;
  let wrong: unknown;

  switch (q.kind) {
    case "output": {
      const real = outcome(q.code, where);
      const options = shuffle(q.options, q.code);
      const hits = options.map((o, i) => ({ o, i })).filter(({ o }) => norm(o) === real);
      if (hits.length !== 1) fail(where, `the options match the real outcome ${hits.length} times; it is ${JSON.stringify(real)}`);
      if (new Set(q.options.map(norm)).size !== q.options.length) fail(where, "options repeat");
      if (options.length < 2 || options.length > 4) fail(where, "an output question needs 2–4 options");
      const answer = hits[0]?.i ?? 0;
      row = { type: "MULTIPLE_CHOICE", prompt: withCode(q.prompt ?? "What does this program print?", q.code), points: q.points ?? 1, options: options.map(showOutput), correctAnswer: { letter: LETTERS[answer] }, ...base };
      right = { letter: LETTERS[answer] };
      wrong = { letter: LETTERS[(answer + 1) % options.length] };
      break;
    }

    case "error": {
      mustTypeCheck(q.code, where);
      const r = run(q.code, where);
      if (!r.error) fail(where, "the program doesn't throw");
      const real = r.errorName ?? "";
      const order = shuffle(q.options.map((_, i) => i), q.code);
      const hits = order.filter((i) => q.options[i] === real);
      if (hits.length !== 1) fail(where, `the options match the real error ${hits.length} times; it is ${real}`);
      const answer = order.indexOf(hits[0] ?? 0);
      row = {
        type: "MULTIPLE_CHOICE",
        prompt: withCode(q.prompt ?? "This program throws an error. Which one?", q.code),
        points: q.points ?? 1,
        options: order.map((i) => "`" + q.options[i] + "`"),
        correctAnswer: { letter: LETTERS[answer] },
        ...base,
      };
      right = { letter: LETTERS[answer] };
      wrong = { letter: LETTERS[(answer + 1) % order.length] };
      break;
    }

    case "typed": {
      mustTypeCheck(q.code, where);
      const r = run(q.code, where);
      if (r.error) fail(where, `the program threw ${r.error}`);
      const out = norm(r.stdout);
      if (out === "" || out.includes("\n")) fail(where, `a typed answer needs one line of output; got ${JSON.stringify(out)}`);
      row = {
        type: "FILL_BLANKS",
        prompt: withCode(q.prompt ?? "Type exactly what this program prints.", q.code),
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
      const bad = run(q.code, where);
      const good = run(fixedCode, where);
      if (good.error) fail(where, `the fixed program threw ${good.error}`);
      if (!bad.error && norm(bad.stdout) === norm(good.stdout)) fail(where, "the code is not wrong: it prints the same as the fixed one");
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

    case "typeMistake": {
      if (!isTs()) fail(where, "a typeMistake question needs a TypeScript chapter");
      const lines = q.code.split("\n");
      const i = q.wrongLine - 1;
      if (i < 0 || i >= lines.length) fail(where, "wrongLine is not a line of the code");
      const reported = [...new Set(typeErrors(q.code).map((e) => e.line))];
      if (reported.length !== 1 || reported[0] !== q.wrongLine) fail(where, `the type checker reports line(s) ${JSON.stringify(reported)}, not just line ${q.wrongLine}`);
      mustTypeCheck(lines.map((l, j) => (j === i ? q.fixed : l)).join("\n"), where, "the fixed code");
      row = {
        type: "FIND_MISTAKE",
        prompt: q.prompt ?? "TypeScript reports an error on one line of this program. Which line?",
        points: q.points ?? 1,
        options: [],
        correctAnswer: { lines, wrongIndex: Math.max(0, i), correction: "" },
        ...base,
      };
      right = { lineIndex: i, correction: "" };
      wrong = { lineIndex: (i + 1) % lines.length, correction: "" };
      break;
    }

    case "pageQuery":
    case "pageConsole": {
      const options = shuffle(q.options, q.prompt + JSON.stringify(q.files));
      if (new Set(q.options).size !== q.options.length) fail(where, "options repeat");
      if (options.length < 2 || options.length > 4) fail(where, "2–4 options");
      const prompt = q.kind === "pageQuery" ? q.prompt : q.prompt ?? "What does the console show once this page has loaded?";
      row = {
        type: "MULTIPLE_CHOICE",
        prompt: `${prompt}\n\n${showFiles(q.files)}${q.width && q.width < 500 ? `\n\n(The page is ${q.width}px wide, like a phone.)` : ""}`,
        points: q.points ?? 1,
        options: options.map((o) => (q.kind === "pageConsole" ? showOutput(o) : o.includes("\n") ? "```text\n" + o + "\n```" : "`" + o + "`")),
        correctAnswer: { letter: "A" },
        ...base,
      };
      const theRow = row;
      pageJobs.push(async () => {
        let real: string | null;
        if (q.kind === "pageQuery") {
          const r = await queryPage(q.files, q.expression, { tailwind: q.tailwind, width: q.width });
          pageErrors(where, q.expectError, r.errors);
          real = r.value;
        } else {
          const r = await checkPage(q.files, [], { tailwind: q.tailwind, width: q.width });
          pageErrors(where, q.expectError, r.errors);
          real = norm(r.logs.join("\n"));
        }
        const hits = options.map((o, i) => ({ o, i })).filter(({ o }) => (q.kind === "pageConsole" ? norm(o) : o) === real);
        if (hits.length !== 1) {
          fail(where, `the options match what Chrome shows ${hits.length} times; it is ${JSON.stringify(real)}`);
          return;
        }
        const letter = LETTERS[hits[0].i];
        theRow.correctAnswer = { letter };
        checkGrades(where, theRow, { letter }, { letter: LETTERS[(hits[0].i + 1) % options.length] });
      });
      return row;
    }

    case "pageMistake": {
      const source = q.files[q.file];
      if (source === undefined) {
        fail(where, `no file ${q.file}`);
        return null;
      }
      const lines = source.split("\n");
      const i = q.wrongLine - 1;
      if (i < 0 || i >= lines.length) fail(where, "wrongLine is not a line of the file");
      const fixedFiles = { ...q.files, [q.file]: lines.map((l, j) => (j === i ? q.fixed : l)).join("\n") };
      pageJobs.push(async () => {
        const bad = await checkPage(q.files, [q.check], { tailwind: q.tailwind, width: q.width });
        const good = await checkPage(fixedFiles, [q.check], { tailwind: q.tailwind, width: q.width });
        if (bad.results[0]?.ok) fail(where, "the check passes on the file as written: it isn't wrong");
        if (!good.results[0]?.ok) fail(where, `the check fails with the fix${good.results[0]?.detail ? `: ${good.results[0].detail}` : ""}`);
        if (good.errors.length) fail(where, `the fixed page has errors: ${good.errors.join(" | ")}`);
      });
      const others = Object.keys(q.files).filter((n) => n !== q.file);
      row = {
        type: "FIND_MISTAKE",
        prompt: `${q.prompt}${others.length ? `\n\n${showFiles(Object.fromEntries(others.map((n) => [n, q.files[n]])))}` : ""}\n\nThe lines below are \`${q.file}\`.`,
        points: q.points ?? 1,
        options: [],
        correctAnswer: { lines, wrongIndex: Math.max(0, i), correction: "" },
        ...base,
      };
      right = { lineIndex: i, correction: "" };
      wrong = { lineIndex: (i + 1) % lines.length, correction: "" };
      break;
    }

    case "pageBlanks": {
      const source = q.files[q.file] ?? "";
      const gaps = source.split(BLANK_MARK).length - 1;
      if (gaps !== q.answers.length) fail(where, `${gaps} gaps but ${q.answers.length} answer lists`);
      const fill = (choice: (i: number) => string) => source.split(BLANK_MARK).reduce((acc, piece, i) => acc + (i === 0 ? "" : choice(i - 1)) + piece, "");
      const filled = (choice: (i: number) => string) => ({ ...q.files, [q.file]: fill(choice) });
      pageJobs.push(async () => {
        const first = await checkPage(filled((i) => q.answers[i][0]), [q.check], { tailwind: q.tailwind, width: q.width });
        if (!first.results[0]?.ok) fail(where, `the first answers fail the check${first.results[0]?.detail ? `: ${first.results[0].detail}` : ""}`);
        for (const [gi, accepted] of q.answers.entries())
          for (const alt of accepted.slice(1)) {
            const r = await checkPage(filled((i) => (i === gi ? alt : q.answers[i][0])), [q.check], { tailwind: q.tailwind, width: q.width });
            if (!r.results[0]?.ok) fail(where, `gap ${gi + 1}: "${alt}" fails the check`);
          }
        const empty = await checkPage(filled(() => ""), [q.check], { tailwind: q.tailwind, width: q.width });
        if (empty.results[0]?.ok) fail(where, "the check passes with the gaps left empty");
      });
      const others = Object.keys(q.files).filter((n) => n !== q.file);
      row = {
        type: "FILL_BLANKS",
        prompt: `${q.prompt}${others.length ? `\n\n${showFiles(Object.fromEntries(others.map((n) => [n, q.files[n]])))}` : ""}\n\nFill in \`${q.file}\`:`,
        points: q.points ?? 2,
        options: [],
        correctAnswer: { code: source, blanks: q.answers.map((answers) => ({ answers })) },
        ...base,
      };
      right = { blanks: q.answers.map((a) => a[0]) };
      wrong = { blanks: q.answers.map(() => "") };
      break;
    }

    case "fix":
    case "write": {
      const tests = q.tests ?? [{ input: "" }];
      const testCases = tests.map((t, k) => {
        mustTypeCheck(withCall(q.solution, t), `${where} › test ${k + 1}`, "the solution with this test's call");
        const r = run(withCall(q.solution, t), `${where} › test ${k + 1}`);
        if (r.error) fail(`${where} › test ${k + 1}`, `the solution threw ${r.error}`);
        return { input: t.input ?? "", expectedOutput: norm(r.stdout), ...(t.call ? { call: t.call } : {}), ...(t.hidden ? { hidden: true } : {}) };
      });
      const starter = q.kind === "fix" ? q.starter : q.starter ?? "";
      const starterPasses = testCases.every((tc, k) => {
        const r = run(withCall(starter, tests[k]), `${where} › starter`);
        return !r.error && norm(r.stdout) === tc.expectedOutput;
      });
      if (starterPasses) fail(where, "the starter already passes every test");
      if (testCases.some((tc) => tc.expectedOutput === "")) fail(where, "a test expects no output, so empty code would pass it");
      row = {
        type: "CODE",
        prompt: q.prompt,
        points: q.points ?? 3,
        options: [],
        correctAnswer: { testCases, starterCode: starter, autoGrade: true, language: LANG },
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
      mustTypeCheck(fill((i) => q.answers[i][0]), where, "the code with the first answers");
      const target = run(fill((i) => q.answers[i][0]), where);
      if (target.error) fail(where, `the code with the first answers threw ${target.error}`);
      q.answers.forEach((accepted, gi) =>
        accepted.slice(1).forEach((alt) => {
          mustTypeCheck(fill((i) => (i === gi ? alt : q.answers[i][0])), where, `gap ${gi + 1} filled with "${alt}"`);
          const r = run(fill((i) => (i === gi ? alt : q.answers[i][0])), where);
          if (r.error || norm(r.stdout) !== norm(target.stdout)) fail(where, `gap ${gi + 1}: "${alt}" doesn't do the same as "${accepted[0]}"`);
        })
      );
      row = { type: "FILL_BLANKS", prompt: q.prompt, points: q.points ?? 2, options: [], correctAnswer: { code: q.code, blanks: q.answers.map((answers) => ({ answers })) }, ...base };
      right = { blanks: q.answers.map((a) => a[0]) };
      wrong = { blanks: q.answers.map(() => "") };
      break;
    }

    case "order": {
      mustTypeCheck(q.lines.join("\n"), where, "the right order");
      const real = run(q.lines.join("\n"), where);
      if (real.error) fail(where, `the right order threw ${real.error}`);
      if (q.lines.length > 8) fail(where, "more than 8 lines can't be checked for a unique order");
      else {
        const res = orderAlternatives(q.lines, q.distractors ?? [], LANG);
        if (res.real === null) fail(where, "the right order does not run in the order checker");
        if (res.alternatives.length) fail(where, `another order prints the same: ${JSON.stringify(res.alternatives[0])}`);
        if (res.distractorFits.length) fail(where, `a distractor fits in: ${JSON.stringify(res.distractorFits[0])}`);
      }
      row = { type: "ORDER_LINES", prompt: q.prompt, points: q.points ?? 2, options: [], correctAnswer: { lines: q.lines, distractors: q.distractors ?? [] }, ...base };
      right = { lines: q.lines };
      const rotations = q.lines.map((_, k) => [...q.lines.slice(k), ...q.lines.slice(0, k)]);
      wrong = { lines: rotations.find((r) => r.join("\n") !== q.lines.join("\n")) ?? [] };
      break;
    }

    case "vars": {
      mustTypeCheck(q.code, where);
      const probe = `${q.code}\n${q.vars.map((v) => `console.log(${v});`).join("\n")}\n`;
      const r = run(probe, where);
      if (r.error) fail(where, `the program threw ${r.error}`);
      const values = norm(r.stdout).split("\n").slice(-q.vars.length);
      if (values.some((v) => v.includes("{") || v.includes("["))) fail(where, "vars answers must be single values, not arrays or objects");
      const steps = q.vars.map((v, i) => ({ prompt: `The value of \`${v}\` at the end`, answer: values[i] ?? "" }));
      row = {
        type: "STEPS",
        prompt: withCode(q.prompt ?? "Run this program in your head. What do the variables hold at the end? (Write them the way console.log prints them.)", q.code),
        points: q.points ?? q.vars.length,
        options: [],
        correctAnswer: { steps },
        ...base,
      };
      right = { steps: steps.map((s) => s.answer) };
      wrong = { steps: steps.map(() => "wrong") };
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
