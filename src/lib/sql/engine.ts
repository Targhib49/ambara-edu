// The SQL runner's engine, shared by the browser worker (src/lib/sql/worker.ts,
// bundled to public/vendor/pglite/sql-worker.js) and the content builder in
// Node, so both print exactly the same thing. It takes any PGlite-like
// database: it splits a script into statements, runs them one by one the way
// psql does (an error is printed and the next statement still runs), and
// prints each result as psql's aligned table, command tag or ERROR.
//
// No imports: the worker bundle and the Node builder both load this file.

/** The part of PGlite this file uses. Values come back as Postgres's own text. */
export type SqlDb = {
  exec(query: string, options?: { rowMode?: "array"; parsers?: Record<number, (value: string) => unknown> }): Promise<
    { command?: string; rowCount?: number; fields: { name: string; dataTypeID: number }[]; rows: unknown[] }[]
  >;
};

export type SqlLine = { stream: "stdout" | "stderr"; text: string };
/** One statement's rows, as text (null for SQL NULL). */
export type SqlResult = { columns: string[]; rows: (string | null)[][] };
export type SqlRun = { lines: SqlLine[]; results: SqlResult[]; errors: number };

/** Every type comes back as the text Postgres sends, the way psql shows it. */
export const TEXT_PARSERS: Record<number, (value: string) => unknown> = new Proxy(
  {},
  { get: () => (value: string) => value, has: () => true }
) as Record<number, (value: string) => unknown>;

/** Numeric types are right-aligned in psql. */
const NUMERIC_TYPES = new Set([20, 21, 23, 26, 700, 701, 790, 1700]);

export type Statement = { text: string; offset: number };

/**
 * Splits a script at top-level semicolons, keeping quotes, quoted
 * identifiers, dollar quotes and comments intact. Empty statements (only
 * comments and spaces) are dropped.
 */
export function splitStatements(sql: string): Statement[] {
  const out: Statement[] = [];
  let start = 0;
  let i = 0;
  const push = (end: number) => {
    const raw = sql.slice(start, end);
    if (stripComments(raw).trim()) {
      const lead = raw.length - raw.trimStart().length;
      out.push({ text: raw.trim(), offset: start + lead });
    }
  };
  while (i < sql.length) {
    const c = sql[i];
    const next = sql[i + 1];
    if (c === "-" && next === "-") {
      while (i < sql.length && sql[i] !== "\n") i++;
    } else if (c === "/" && next === "*") {
      const end = sql.indexOf("*/", i + 2);
      i = end < 0 ? sql.length : end + 2;
    } else if (c === "'" || c === '"') {
      i++;
      while (i < sql.length) {
        if (sql[i] === c && sql[i + 1] === c) i += 2;
        else if (sql[i] === c) {
          i++;
          break;
        } else i++;
      }
    } else if (c === "$") {
      const m = /^\$([A-Za-z_][A-Za-z0-9_]*)?\$/.exec(sql.slice(i));
      if (m) {
        const end = sql.indexOf(m[0], i + m[0].length);
        i = end < 0 ? sql.length : end + m[0].length;
      } else i++;
    } else if (c === ";") {
      push(i);
      start = i + 1;
      i++;
    } else i++;
  }
  push(sql.length);
  return out;
}

function stripComments(sql: string): string {
  return sql.replace(/--[^\n]*/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
}

/** psql's command tag for a statement that returns no rows: "INSERT 0 1", "UPDATE 3", "CREATE TABLE"… */
export function commandTag(statement: string, result: { command?: string; rowCount?: number }): string {
  const command = (result.command ?? "").toUpperCase();
  const words = stripComments(statement).trim().toUpperCase().split(/\s+/);
  if (command === "INSERT") return `INSERT 0 ${result.rowCount ?? 0}`;
  if (["UPDATE", "DELETE", "MERGE", "COPY", "MOVE", "FETCH"].includes(command)) return `${command} ${result.rowCount ?? 0}`;
  if (command === "SELECT") return `SELECT ${result.rowCount ?? 0}`; // SELECT INTO / CREATE TABLE AS
  if (["CREATE", "ALTER", "DROP", "COMMENT"].includes(command)) {
    // CREATE [OR REPLACE] [UNIQUE] [TEMP] TABLE / INDEX / VIEW / TYPE / FUNCTION …
    const skip = new Set(["OR", "REPLACE", "UNIQUE", "TEMP", "TEMPORARY", "UNLOGGED", "MATERIALIZED", "RECURSIVE", "GLOBAL", "LOCAL"]);
    const rest = words.slice(1).filter((w) => !skip.has(w));
    const materialized = words.includes("MATERIALIZED") ? "MATERIALIZED " : "";
    return rest[0] ? `${command} ${materialized}${rest[0]}` : command;
  }
  if (command === "BEGIN" && words[0] === "START") return "START TRANSACTION";
  if (command === "ROLLBACK" && words[0] === "ABORT") return "ROLLBACK";
  return command || words[0] || "";
}

function pad(text: string, width: number, align: "left" | "right" | "center"): string {
  const gap = Math.max(0, width - [...text].length);
  if (align === "right") return " ".repeat(gap) + text;
  if (align === "center") {
    const left = Math.floor(gap / 2);
    return " ".repeat(left) + text + " ".repeat(gap - left);
  }
  return text + " ".repeat(gap);
}

/** psql's aligned table: centred headers, numbers on the right, "(N rows)". Trailing spaces are trimmed. */
export function formatTable(fields: { name: string; dataTypeID: number }[], rows: (string | null)[][]): string[] {
  const cells = rows.map((r) => r.map((v) => (v === null ? "" : String(v))));
  const widths = fields.map((f, c) => Math.max([...f.name].length, ...cells.map((r) => Math.max(...r[c].split("\n").map((l) => [...l].length)))));
  const right = fields.map((f) => NUMERIC_TYPES.has(f.dataTypeID));
  const line = (parts: string[]) => (" " + parts.join(" | ")).replace(/\s+$/, "");
  const out = [line(fields.map((f, c) => pad(f.name, widths[c], "center")))];
  out.push(widths.map((w) => "-".repeat(w + 2)).join("+"));
  for (const r of cells) {
    // A value with line breaks takes several lines, as in psql.
    const height = Math.max(1, ...r.map((v) => v.split("\n").length));
    for (let k = 0; k < height; k++) out.push(line(r.map((v, c) => pad(v.split("\n")[k] ?? "", widths[c], right[c] ? "right" : "left"))));
  }
  out.push(`(${rows.length} ${rows.length === 1 ? "row" : "rows"})`);
  return out;
}

type PgError = { message?: string; severity?: string; position?: string | number; detail?: string; hint?: string };

/** psql's error report: "ERROR:  …", the line with a caret under the position, DETAIL and HINT. */
export function formatError(err: unknown, statement: string): string[] {
  const e = (err ?? {}) as PgError;
  const message = e.message ?? String(err);
  const out = [`${e.severity ?? "ERROR"}:  ${message}`];
  const pos = Number(e.position);
  if (Number.isFinite(pos) && pos > 0) {
    const before = statement.slice(0, pos - 1);
    const lineNo = before.split("\n").length;
    const lineText = statement.split("\n")[lineNo - 1] ?? "";
    const col = [...before.split("\n").pop()!].length;
    const label = `LINE ${lineNo}: `;
    out.push(label + lineText);
    out.push(" ".repeat(label.length + col) + "^");
  }
  if (e.detail) out.push(`DETAIL:  ${e.detail}`);
  if (e.hint) out.push(`HINT:  ${e.hint}`);
  return out;
}

/**
 * Runs a script statement by statement and prints what psql would. Results
 * of statements that return rows are kept for grading. With `quiet`, command
 * tags aren't printed (used for dataset and test setup).
 */
export async function runScript(db: SqlDb, sql: string, options: { quiet?: boolean } = {}): Promise<SqlRun> {
  const lines: SqlLine[] = [];
  const results: SqlResult[] = [];
  let errors = 0;
  const print = (text: string, stream: SqlLine["stream"] = "stdout") => {
    for (const t of text.split("\n")) lines.push({ stream, text: t });
  };
  for (const st of splitStatements(sql)) {
    try {
      const res = await db.exec(st.text, { rowMode: "array", parsers: TEXT_PARSERS });
      for (const r of res) {
        const rows = r.rows as (string | null)[][];
        if (r.fields.length > 0) {
          results.push({ columns: r.fields.map((f) => f.name), rows });
          if (!options.quiet) {
            if (lines.length) print("");
            print(formatTable(r.fields, rows).join("\n"));
          }
        } else if (!options.quiet) print(commandTag(st.text, r));
      }
    } catch (err) {
      errors++;
      print(formatError(err, st.text).join("\n"), "stderr");
    }
  }
  return { lines, results, errors };
}

/** What a run printed, as one string (stdout and errors in order, like a terminal). */
export function sqlOutput(run: { lines: SqlLine[] }): string {
  return run.lines.map((l) => l.text).join("\n");
}

/**
 * The last result's rows in a form graded answers compare: one line per row,
 * values joined by " | " (NULL shown as NULL), sorted unless the order matters,
 * plus the number of columns. Column names count only with `names`.
 */
export function canonicalResult(result: SqlResult | undefined, options: { ordered?: boolean; names?: boolean } = {}): string {
  if (!result) return "(no rows returned: the last statement must be a query)";
  const rows = result.rows.map((r) => r.map((v) => (v === null ? "NULL" : v)).join(" | "));
  if (!options.ordered) rows.sort();
  const n = result.columns.length;
  const head = options.names ? result.columns.join(" | ") : `(${n} ${n === 1 ? "column" : "columns"})`;
  return [head, ...rows].join("\n");
}
