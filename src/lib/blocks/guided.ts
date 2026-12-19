import { z } from "zod";
import { webFilesSchema } from "@/lib/web/files";

/**
 * GUIDED_CODE: a short, step-by-step coding exercise inside a lesson — the
 * light cousin of the guided projects (src/lib/projects). C++ (compiled on the
 * server), Python (run in the browser by Pyodide) or JavaScript (the browser's
 * JS worker). One file, one
 * editor, a guide above it; each step is checked by running the program and
 * comparing what it prints, plus optional "your code must contain…" checks so
 * a step can't be passed by printing the expected text directly.
 *
 * Practice only: nothing is scored. Written by a script (see
 * scripts/content/cpp-guided.ts, scripts/content/python-if.ts), never in the lesson editor, and the
 * reference solutions stay in that script — the block holds no answers.
 */

export const codeCheckSchema = z.object({
  /** A regular expression the code must match, comments removed. */
  pattern: z.string().min(1),
  /** Shown when it doesn't, e.g. "Declare the constructor inside the class". */
  message: z.string().min(1),
  /** Web exercises only: the file to look in (all files when absent). */
  file: z.string().optional(),
});

/**
 * Web exercises: a test run inside the student's page after it loads. `test`
 * is the body of an async function given document, $ (querySelector), $$
 * (querySelectorAll as an array), wait(ms) and logs (console lines so far). It
 * passes unless it returns false or throws; a thrown message is shown.
 */
export const domCheckSchema = z.object({
  test: z.string().min(1),
  message: z.string().min(1),
});

export const guidedStepSchema = z.object({
  title: z.string().min(1),
  /** Markdown: what to do in this step. */
  instructions: z.string().min(1),
  /** What the whole program prints once the step is done. Unused by web exercises. */
  expectedOutput: z.string().default(""),
  /** Fed to the program on the check (and pre-filled for Run). */
  stdin: z.string().default(""),
  /** Revealed one at a time. */
  hints: z.array(z.string().min(1)).default([]),
  codeChecks: z.array(codeCheckSchema).default([]),
  /** Web exercises: what the page must do once the step is done. */
  domChecks: z.array(domCheckSchema).default([]),
});

export const guidedCodeSchema = z
  .object({
    language: z.enum(["cpp", "python", "javascript", "typescript", "web", "sql"]),
    /** sql: the dataset every run starts from (public/sql-datasets/<name>.sql), plus extra setup SQL. */
    dataset: z.string().regex(/^[a-z0-9-]+$/).optional(),
    setup: z.string().optional(),
    title: z.string().min(1),
    /** Markdown shown above the steps. */
    intro: z.string().default(""),
    /** The one file's start. Web exercises use starterFiles instead and leave this "". */
    starterCode: z.string(),
    /** Web exercises: index.html, style.css, script.js… */
    starterFiles: webFilesSchema.optional(),
    /** web: load Tailwind into the preview. */
    tailwind: z.boolean().optional(),
    /** web: a React exercise (App.jsx + styles.css), run in the preview's React mode. */
    react: z.boolean().optional(),
    steps: z.array(guidedStepSchema).min(1),
  })
  .refine((g) => g.language !== "web" || g.starterFiles !== undefined, { message: "a web exercise needs starterFiles", path: ["starterFiles"] });

export type GuidedCode = z.infer<typeof guidedCodeSchema>;
export type GuidedStep = z.infer<typeof guidedStepSchema>;

/** C++ source with // and /* *\/ comments blanked out, so a TODO comment can't satisfy a code check. String literals are kept. */
export function stripCppComments(code: string): string {
  let out = "";
  let i = 0;
  while (i < code.length) {
    const c = code[i];
    const next = code[i + 1];
    if (c === '"' || c === "'") {
      const quote = c;
      out += c;
      i++;
      while (i < code.length && code[i] !== quote && code[i] !== "\n") {
        if (code[i] === "\\" && i + 1 < code.length) {
          out += code[i] + code[i + 1];
          i += 2;
        } else out += code[i++];
      }
      if (i < code.length) out += code[i++];
    } else if (c === "/" && next === "/") {
      while (i < code.length && code[i] !== "\n") i++;
    } else if (c === "/" && next === "*") {
      i += 2;
      while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) {
        if (code[i] === "\n") out += "\n";
        i++;
      }
      i += 2;
      out += " ";
    } else out += code[i++];
  }
  return out;
}

/**
 * Python source with # comments blanked out, for the same reason. String
 * literals (including triple-quoted ones) are kept, so a "#" inside a string
 * isn't mistaken for a comment.
 */
export function stripPythonComments(code: string): string {
  let out = "";
  let i = 0;
  while (i < code.length) {
    const c = code[i];
    if (c === '"' || c === "'") {
      const triple = code.startsWith(c.repeat(3), i);
      const close = triple ? c.repeat(3) : c;
      out += close;
      i += close.length;
      while (i < code.length && !code.startsWith(close, i) && (triple || code[i] !== "\n")) {
        if (code[i] === "\\" && i + 1 < code.length) {
          out += code[i] + code[i + 1];
          i += 2;
        } else out += code[i++];
      }
      if (code.startsWith(close, i)) {
        out += close;
        i += close.length;
      }
    } else if (c === "#") {
      while (i < code.length && code[i] !== "\n") i++;
    } else out += code[i++];
  }
  return out;
}

/** The messages of the code checks this code fails, in order. */
export function failedCodeChecks(code: string, checks: GuidedStep["codeChecks"], language: GuidedCode["language"] = "cpp"): string[] {
  const source = language === "python" ? stripPythonComments(code) : language === "sql" ? stripSqlComments(code) : stripCppComments(code);
  return checks.filter((check) => !new RegExp(check.pattern, "m").test(source)).map((check) => check.message);
}

/** SQL with -- and /* *\/ comments blanked out ('text' kept), so a comment can't satisfy a code check. */
export function stripSqlComments(code: string): string {
  let out = "";
  let i = 0;
  while (i < code.length) {
    if (code[i] === "'") {
      const end = code.indexOf("'", i + 1);
      const stop = end < 0 ? code.length : end + 1;
      out += code.slice(i, stop);
      i = stop;
    } else if (code.startsWith("--", i)) {
      while (i < code.length && code[i] !== "\n") i++;
    } else if (code.startsWith("/*", i)) {
      const end = code.indexOf("*/", i + 2);
      i = end < 0 ? code.length : end + 2;
    } else out += code[i++];
  }
  return out;
}

/** HTML comments blanked out; CSS and JS comments use the C-style stripper. */
function stripWebComments(name: string, code: string): string {
  if (name.endsWith(".html")) return code.replace(/<!--[\s\S]*?-->/g, " ");
  return stripCppComments(code);
}

/** Web exercises: code checks against one file, or all files when the check names none. */
export function failedWebCodeChecks(files: Record<string, string>, checks: GuidedStep["codeChecks"]): string[] {
  return checks
    .filter((check) => {
      const names = check.file ? [check.file] : Object.keys(files);
      return !names.some((n) => n in files && new RegExp(check.pattern, "m").test(stripWebComments(n, files[n])));
    })
    .map((check) => check.message);
}

/**
 * What the saved code is at the start: the one file, or for a web exercise
 * its files as JSON (GuidedCodeProgress.code holds the same shape).
 */
export function guidedStartCode(data: GuidedCode): string {
  return data.language === "web" ? JSON.stringify(data.starterFiles ?? {}) : data.starterCode;
}
