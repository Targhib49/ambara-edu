"use client";

import { useEffect, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { cpp } from "@codemirror/lang-cpp";
import type { z } from "zod";
import type { mcuBoardProps } from "@/lib/viz/schemas";
import type { CppRunResult } from "@/app/api/run/cpp/route";
import { normalizeOutput } from "@/components/blocks/CppEditorBlock";
import { useT } from "@/lib/i18n/client";

type Props = z.infer<typeof mcuBoardProps>;
type Color = Props["leds"][number]["color"];

const LED: Record<Color, { on: string; off: string; glow: string }> = {
  red: { on: "#ef4444", off: "#4a1d1d", glow: "0 0 18px 5px rgba(239,68,68,.75)" },
  yellow: { on: "#facc15", off: "#4a3f12", glow: "0 0 18px 5px rgba(250,204,21,.7)" },
  green: { on: "#22c55e", off: "#153d24", glow: "0 0 18px 5px rgba(34,197,94,.75)" },
  blue: { on: "#60a5fa", off: "#1e2d4a", glow: "0 0 18px 5px rgba(96,165,250,.75)" },
  white: { on: "#f8fafc", off: "#3f3f46", glow: "0 0 18px 5px rgba(248,250,252,.7)" },
};

const STEP_MS = 550;

type Phase = { kind: "idle" } | { kind: "compiling" } | { kind: "replaying"; result: CppRunResult; lines: string[]; shown: number } | { kind: "failed"; reason: "cooldown" | "unavailable" };

/** What the first `shown` printed lines have done to the board. */
function boardState(lines: string[], shown: number) {
  const on = new Map<number, boolean>();
  let segment: string | null = null;
  for (const line of lines.slice(0, shown)) {
    const led = line.match(/^#LED\s+(\d+)\s+(ON|OFF)\s*$/i);
    if (led) on.set(Number(led[1]), led[2].toUpperCase() === "ON");
    const seg = line.match(/^#SEG\s+(\S)?\s*$/i);
    if (seg) segment = seg[1] ?? null;
  }
  return { on, segment };
}

/**
 * MCU Lab: a C++ editor whose program drives a picture of a microcontroller
 * board. The program really runs (compiled on the server, like the C++
 * editor); its printed lines are then replayed one by one. "#LED 13 ON" and
 * "#SEG 7" work the board; any other line appears in the serial monitor.
 */
export function McuBoard({ title, starterCode, expectedOutput, stdin, leds, segment }: Props) {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [raw, setRaw] = useState(false);

  useEffect(() => {
    if (!hostRef.current) return;
    const view = new EditorView({ doc: starterCode, extensions: [basicSetup, cpp()], parent: hostRef.current });
    viewRef.current = view;
    return () => view.destroy();
    // Mounts once: a re-render must not wipe what the student typed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const replaying = phase.kind === "replaying" && phase.shown < phase.lines.length;
  useEffect(() => {
    if (!replaying) return;
    const timer = setTimeout(() => setPhase((p) => (p.kind === "replaying" ? { ...p, shown: p.shown + 1 } : p)), STEP_MS);
    return () => clearTimeout(timer);
  }, [replaying, phase]);

  async function run() {
    const view = viewRef.current;
    if (!view || phase.kind === "compiling" || replaying) return;
    setPhase({ kind: "compiling" });
    try {
      const response = await fetch("/api/run/cpp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: view.state.doc.toString(), stdin }),
      });
      if (!response.ok) {
        setPhase({ kind: "failed", reason: response.status === 429 ? "cooldown" : "unavailable" });
        return;
      }
      const result = (await response.json()) as CppRunResult;
      const lines = result.compiled ? result.stdout.replace(/\n$/, "").split("\n").filter((l, i, all) => l !== "" || i < all.length - 1) : [];
      setPhase({ kind: "replaying", result, lines, shown: 0 });
    } catch {
      setPhase({ kind: "failed", reason: "unavailable" });
    }
  }

  function reset() {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: starterCode } });
    setPhase({ kind: "idle" });
  }

  const lines = phase.kind === "replaying" ? phase.lines : [];
  const shown = phase.kind === "replaying" ? phase.shown : 0;
  const { on, segment: seg } = boardState(lines, shown);
  const visible = lines.slice(0, shown).map((text, i) => ({ text, i, board: text.startsWith("#") }));
  const consoleLines = raw ? visible : visible.filter((l) => !l.board);
  const result = phase.kind === "replaying" ? phase.result : null;
  const done = phase.kind === "replaying" && !replaying;
  const hasTarget = !!expectedOutput;
  const matches = done && result?.compiled && hasTarget && normalizeOutput(result.stdout) === normalizeOutput(expectedOutput!);
  const onNames = leds.filter((l) => on.get(l.pin)).map((l) => `D${l.pin}`);

  return (
    <div className="@container rounded-lg border border-line bg-surface p-4">
      {title && <p className="mb-3 text-sm font-medium text-ink">{title}</p>}
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 overflow-hidden rounded-lg border border-line-strong">
          <div ref={hostRef} className="max-h-[26rem] overflow-auto text-sm [&_.cm-editor]:outline-none" />
          <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-muted px-3 py-2">
            <button
              onClick={run}
              disabled={phase.kind === "compiling" || replaying}
              className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50"
            >
              {phase.kind === "compiling" ? t("cpp.compiling") : replaying ? t("viz.mcu.running") : t("scratchpad.run")}
            </button>
            <button
              onClick={reset}
              disabled={phase.kind === "compiling" || replaying}
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-ink-muted hover:bg-surface-sunken disabled:opacity-50"
            >
              {t("scratchpad.reset")}
            </button>
            <button
              onClick={() => setRaw((r) => !r)}
              aria-pressed={raw}
              className={`rounded-md border border-line-strong px-3 py-1.5 text-xs text-ink-muted hover:bg-surface-sunken ${raw ? "bg-brand-soft" : "bg-surface"}`}
            >
              {t("viz.mcu.raw")}
            </button>
            <span className="ml-auto text-xs text-ink-faint">{t("cpp.runsOnServer")}</span>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          <div
            role="img"
            aria-label={t("viz.mcu.boardLabel", { leds: onNames.join(", ") || "–", display: seg ?? "–" })}
            className="rounded-2xl bg-[#14532d] p-4 shadow-[inset_0_0_0_5px_#166534]"
          >
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-md bg-[#111827] shadow-[0_0_0_3px_#0b2e19]">
                <span className="font-mono text-xs font-bold text-zinc-200">AMB-32</span>
                <span className="text-[10px] text-zinc-400">MCU</span>
              </div>
              <div className="flex flex-wrap gap-4">
                {leds.map((l) => {
                  const lit = on.get(l.pin) ?? false;
                  return (
                    <div key={l.pin} className="flex flex-col items-center gap-1.5">
                      <span
                        className="h-9 w-9 rounded-full border-[3px] border-[#0b2e19] transition-all duration-200"
                        style={{ background: lit ? LED[l.color].on : LED[l.color].off, boxShadow: lit ? LED[l.color].glow : "none" }}
                      />
                      <span className="font-mono text-[11px] text-green-100">D{l.pin}</span>
                    </div>
                  );
                })}
              </div>
              {segment && (
                <div className="flex items-center gap-2">
                  <div className="flex h-20 w-14 items-center justify-center rounded-md bg-[#0b0f0c] shadow-[0_0_0_3px_#0b2e19]">
                    <span className="font-mono text-5xl font-bold leading-none" style={{ color: seg ? "#ff4d4d" : "#2a1414" }}>
                      {seg ?? "8"}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] leading-tight text-green-100">{t("viz.mcu.display")}</span>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-md bg-zinc-900 px-3 py-2">
            <p className="mb-1 flex justify-between text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
              <span>{raw ? t("viz.mcu.rawTitle") : t("viz.mcu.serial")}</span>
            </p>
            <pre className="max-h-48 min-h-16 overflow-auto whitespace-pre-wrap break-all font-mono text-sm leading-6">
              {phase.kind === "idle" && <span className="italic text-zinc-400">{t("viz.mcu.pressRun")}</span>}
              {phase.kind === "compiling" && <span className="italic text-zinc-400">{t("cpp.compiling")}</span>}
              {result && !result.compiled && (
                <>
                  <span className="font-semibold text-red-300">{t("cpp.compileError")}{"\n"}</span>
                  <span className="text-red-400">{result.compileOutput}</span>
                </>
              )}
              {consoleLines.map((l) => (
                <span key={l.i} className={`block ${l.board ? "text-blue-300" : "text-zinc-100"} ${l.i === shown - 1 && replaying ? "bg-brand/50" : ""}`}>
                  {l.text || " "}
                  {raw && l.board && <span className="ml-2 font-sans text-[11px] text-zinc-400">→ {t("viz.mcu.toBoard")}</span>}
                </span>
              ))}
              {done && result?.signal && <span className="block text-red-400">{t("cpp.crashed", { signal: result.signal })}</span>}
              {done && result?.stderr && <span className="block text-red-400">{result.stderr}</span>}
            </pre>
          </div>

          {phase.kind === "failed" && (
            <p role="alert" className="rounded-md bg-warning-wash px-3 py-2 text-xs text-warning-ink">
              {t(phase.reason === "cooldown" ? "cpp.cooldown" : "cpp.unavailable")}
            </p>
          )}
          {done && result?.compiled && hasTarget && (
            <p role="status" className={`rounded-md px-3 py-2 text-xs font-medium ${matches ? "bg-emerald-50 text-emerald-800" : "bg-warning-wash text-warning-ink"}`}>
              {t(matches ? "cpp.match" : "cpp.noMatch")}
            </p>
          )}
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-subtle">{t("viz.mcu.howItWorks")}</p>
    </div>
  );
}
