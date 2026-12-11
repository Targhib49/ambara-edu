import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { CompilerUnavailableError, cppTestProgram, runCpp, type CppRunResult } from "@/lib/cpp/wandbox";

/**
 * Runs a C++ quiz answer against its test cases: one compile-and-run per
 * case, a few at a time, in one request (the single-program route's 2 s
 * cooldown would make a 10-case question take 20 s). The outputs go back to
 * the browser, which compares them with the expected output exactly as it
 * does for Python — the same trust model, with tutor review as the backstop.
 *
 * If the compiler service can't be reached the whole batch answers 502, and
 * the quiz hands the answer to the tutor instead of marking it wrong.
 */
export const maxDuration = 60;

// Kept low: Wandbox refuses to start more sandboxes when hit too hard at once.
const CONCURRENCY = 2;
const WINDOW_MS = 60_000;
const MAX_BATCHES_PER_WINDOW = 30;

const requestSchema = z.object({
  code: z.string().min(1).max(20_000),
  cases: z
    .array(z.object({ input: z.string().max(4_000).default(""), call: z.string().max(4_000).optional() }))
    .min(1)
    .max(20),
});

export type CppCaseOutcome = {
  /** What the program printed, followed by why it stopped if it failed. */
  output: string;
  /** False on a compile error, a crash, or a non-zero exit. */
  ok: boolean;
};

// Best effort, per server instance: enough to stop a loop hammering Wandbox.
const recent = new Map<string, number[]>();

function describe(run: CppRunResult): CppCaseOutcome {
  if (!run.compiled) return { output: `Compile error:\n${run.compileOutput.slice(0, 2_000)}`, ok: false };
  if (run.signal) return { output: `${run.stdout}\n[program crashed: ${run.signal}]`, ok: false };
  if (run.exitCode !== 0) return { output: `${run.stdout}\n[exit code ${run.exitCode}] ${run.stderr.slice(0, 500)}`.trimEnd(), ok: false };
  return { output: run.stdout, ok: true };
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const now = Date.now();
  const mine = (recent.get(user.id) ?? []).filter((t) => now - t < WINDOW_MS);
  if (mine.length >= MAX_BATCHES_PER_WINDOW) return NextResponse.json({ error: "cooldown" }, { status: 429 });
  recent.set(user.id, [...mine, now]);

  const { code, cases } = parsed.data;
  const outcomes: CppCaseOutcome[] = new Array(cases.length);
  let next = 0;
  try {
    await Promise.all(
      Array.from({ length: Math.min(CONCURRENCY, cases.length) }, async () => {
        while (next < cases.length) {
          const i = next++;
          outcomes[i] = describe(await runCpp(cppTestProgram(code, cases[i].call), cases[i].input, 20_000));
        }
      })
    );
  } catch (err) {
    if (err instanceof CompilerUnavailableError) return NextResponse.json({ error: "unavailable" }, { status: 502 });
    throw err;
  }
  return NextResponse.json({ outcomes });
}
