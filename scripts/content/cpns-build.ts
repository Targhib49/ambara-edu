/**
 * Turns CPNS content (cpns-types.ts) into Question rows and checks them:
 * five distinct options, TKP scores 1–5 all different, a hint or two on every
 * Pemanasan question, no option named by letter in an explanation, and every
 * key run through the app's real grader (the right option earns full marks,
 * a wrong one 0, or its own score for TKP).
 */
import { parseCorrectAnswer } from "../../src/lib/quiz/schema";
import { gradeQuestion } from "../../src/lib/quiz/grading";
import { seededPermutation } from "../../src/lib/quiz/shuffle";
import { OPTION_LETTERS } from "../../src/lib/quiz/letters";
import { id, type CpnsQ, type Subtest } from "./cpns-types";

export type QuestionRow = {
  type: "MULTIPLE_CHOICE";
  prompt: string;
  points: number;
  explanation: string;
  options: string[];
  correctAnswer: { letter: string; scores?: Record<string, number> };
  hints: string[];
  section: Subtest | null;
};

export const problems: string[] = [];
export const fail = (where: string, msg: string) => problems.push(`${where}: ${msg}`);

/** Every SKD question is worth 5, as on the CAT (a TKP option earns 1–5 of it). */
const POINTS = 5;

export function buildQuestion(q: CpnsQ, where: string, { warmup, section }: { warmup: boolean; section: Subtest | null }): QuestionRow {
  // The right option (or, for TKP, all five in authored order), before shuffling.
  let authored: { text: string; score: number }[];
  let prompt = q.prompt.trim();
  switch (q.kind) {
    case "mc":
      authored = [q.right, ...q.wrong].map((text, i) => ({ text: text.trim(), score: i === 0 ? 5 : 0 }));
      break;
    case "num": {
      const show = q.format ?? id;
      if (!Number.isFinite(q.value)) fail(where, "the value isn't a number");
      authored = [q.value, ...q.wrong].map((v, i) => ({ text: show(v), score: i === 0 ? 5 : 0 }));
      break;
    }
    case "tkp":
      authored = q.options.map(([text, score]) => ({ text: text.trim(), score }));
      if (new Set(q.options.map((o) => o[1])).size !== 5) fail(where, "TKP scores must be 1–5, each used once");
      break;
    case "fig":
      authored = [q.right, ...q.wrong].map((p, i) => ({ text: `figure:${p}`, score: i === 0 ? 5 : 0 }));
      if (q.figure) prompt = `${prompt}\n\`\`\`figure\n${q.figure}\n\`\`\``;
      break;
  }

  if (new Set(authored.map((o) => o.text)).size !== 5) fail(where, `the five options aren't all different: ${authored.map((o) => o.text).join(" | ")}`);
  if (authored.some((o) => !o.text)) fail(where, "an empty option");
  if (!q.explanation.trim()) fail(where, "no explanation");
  if (/\b(pilihan|opsi|jawaban)\s+[A-E]\b/i.test(q.explanation)) fail(where, "the explanation names an option by letter");
  if (/\*\*/.test(prompt + q.explanation + authored.map((o) => o.text).join(""))) fail(where, "Markdown bold in a quiz (rendered as plain text)");
  if (/(^|[^\\])\$/.test(prompt + authored.map((o) => o.text).join(""))) fail(where, "a $ sign in a prompt or option starts maths; write Rp or escape it");
  const hints = q.hints ?? [];
  if (warmup && (hints.length < 2 || hints.length > 4)) fail(where, `a Pemanasan question needs 2–4 hints, has ${hints.length}`);

  // Shuffle by the prompt, so the answer letter spreads evenly and a rebuild is stable.
  // An odd-one-out prompt has no figure and the same words every time, so its
  // seed also takes the key: otherwise every such item would share one letter.
  const order = seededPermutation(`cpns:${prompt}${q.kind === "fig" && !q.figure ? `|${q.right}` : ""}`, 5);
  const options = order.map((i) => authored[i].text);
  const scores = Object.fromEntries(order.map((i, pos) => [OPTION_LETTERS[pos], authored[i].score]));
  const best = order.findIndex((i) => authored[i].score === 5);
  const correctAnswer =
    q.kind === "tkp" ? { letter: OPTION_LETTERS[best], scores } : { letter: OPTION_LETTERS[best] };

  const row: QuestionRow = {
    type: "MULTIPLE_CHOICE",
    prompt,
    points: POINTS,
    explanation: q.explanation.trim(),
    options,
    correctAnswer,
    hints,
    section,
  };
  checkWithGrader(row, where);
  return row;
}

function checkWithGrader(row: QuestionRow, where: string) {
  try {
    parseCorrectAnswer("MULTIPLE_CHOICE", row.correctAnswer);
  } catch (e) {
    fail(where, `the answer doesn't parse: ${(e as Error).message}`);
    return;
  }
  OPTION_LETTERS.forEach((letter, i) => {
    const grade = gradeQuestion(row, { letter });
    const expected = row.correctAnswer.scores ? row.correctAnswer.scores[letter] : letter === row.correctAnswer.letter ? 5 : 0;
    if (grade.earnedPoints !== expected) fail(where, `option ${letter} ("${row.options[i].slice(0, 30)}") earns ${grade.earnedPoints}, expected ${expected}`);
  });
  if (gradeQuestion(row, null).earnedPoints !== 0) fail(where, "a blank answer earns points");
}

/** A signature for the duplicate check across the whole course. */
export const signature = (row: QuestionRow) =>
  `${row.prompt.replace(/\s+/g, " ").trim().toLowerCase()} | ${[...row.options].sort().join(" | ")}`;
