import "server-only";

/**
 * Compiles and runs one C++ program on Wandbox, a public compile-and-run
 * service. There is no C++ compiler that runs sensibly in a browser (a full
 * clang in WebAssembly is a ~60 MB download), so the server relays to it.
 * Only the code and the typed input leave the server — no name, email or any
 * identifier. Callers must check the user is signed in first.
 */

const WANDBOX_URL = "https://wandbox.org/api/compile.json";
const COMPILER = "gcc-13.2.0";
const MAX_OUTPUT = 20_000;

export type CppRunResult = {
  /** False when the program did not compile; `compileOutput` then says why. */
  compiled: boolean;
  compileOutput: string;
  stdout: string;
  stderr: string;
  /** Null when the program was killed by a signal (a crash or the time limit). */
  exitCode: number | null;
  signal: string;
};

/** Thrown when Wandbox can't be reached or answers with nonsense. */
export class CompilerUnavailableError extends Error {
  constructor() {
    super("compiler unavailable");
  }
}

const clip = (text: unknown) => (typeof text === "string" ? text.slice(0, MAX_OUTPUT) : "");

/**
 * Wandbox's own failures (its sandbox couldn't start the program) come back as
 * text in `compiler_error`, which would otherwise read as a compile error and
 * fail a correct answer. They name no source line, unlike a real GCC error.
 */
const INFRA_ERROR = /OCI runtime error|Resource temporarily unavailable|cannot allocate memory/i;
const RETRIES = 2;

export async function runCpp(code: string, stdin: string, timeoutMs = 30_000): Promise<CppRunResult> {
  for (let attempt = 0; ; attempt++) {
    const result = await runOnce(code, stdin, timeoutMs);
    if (result) return result;
    if (attempt >= RETRIES) throw new CompilerUnavailableError();
    await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
  }
}

/** One try; null when Wandbox itself failed and the run is worth repeating. */
async function runOnce(code: string, stdin: string, timeoutMs: number): Promise<CppRunResult | null> {
  let upstream: Response;
  try {
    upstream = await fetch(WANDBOX_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compiler: COMPILER, code, stdin, options: "warning,c++17" }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    throw new CompilerUnavailableError();
  }
  if (upstream.status === 429 || upstream.status >= 500) return null;
  if (!upstream.ok) throw new CompilerUnavailableError();

  const body = (await upstream.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) throw new CompilerUnavailableError();

  const stdout = clip(body.program_output);
  const stderr = clip(body.program_error);
  const compileOutput = clip(body.compiler_error) || clip(body.compiler_output);
  const signal = clip(body.signal);
  const status = typeof body.status === "string" && body.status !== "" ? Number(body.status) : null;
  if (INFRA_ERROR.test(compileOutput) && !/prog\.cc:\d+/.test(compileOutput)) return null;
  // A program that never started has no output of its own and a compiler complaint.
  const compiled = !(status !== 0 && !signal && stdout === "" && stderr === "" && /error/i.test(compileOutput));

  return { compiled, compileOutput, stdout, stderr, exitCode: signal ? null : status, signal };
}

/**
 * The program a quiz test case runs. A case with a `call` is a function or
 * class problem: the student writes everything but `main`, and the call is
 * the body of the `main` the test appends.
 */
export function cppTestProgram(code: string, call?: string): string {
  return call ? `${code}\n\nint main() {\n${call}\n    return 0;\n}\n` : code;
}
