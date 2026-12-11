import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { CompilerUnavailableError, runCpp } from "@/lib/cpp/wandbox";

export type { CppRunResult } from "@/lib/cpp/wandbox";

/**
 * Compiles and runs a student's C++ program (see src/lib/cpp/wandbox.ts).
 *
 * Signed-in users only, with a size cap and a short per-user cooldown, so
 * this can't be used as an open relay to someone else's service.
 */
export const maxDuration = 40;

const COOLDOWN_MS = 2000;

const requestSchema = z.object({
  code: z.string().min(1).max(20_000),
  stdin: z.string().max(4_000).default(""),
});

// Best effort: per server instance, which is enough to stop a stuck Run button.
const lastRun = new Map<string, number>();

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const now = Date.now();
  if (now - (lastRun.get(user.id) ?? 0) < COOLDOWN_MS) return NextResponse.json({ error: "cooldown" }, { status: 429 });
  lastRun.set(user.id, now);

  try {
    return NextResponse.json(await runCpp(parsed.data.code, parsed.data.stdin));
  } catch (err) {
    if (err instanceof CompilerUnavailableError) return NextResponse.json({ error: "unavailable" }, { status: 502 });
    throw err;
  }
}
