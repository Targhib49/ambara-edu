"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { z } from "zod";
import type { cppTraceProps } from "@/lib/viz/schemas";
import { vizBtn, vizBtnPrimary } from "./controls";
import { useT } from "@/lib/i18n/client";

type Props = z.infer<typeof cppTraceProps>;
type Step = Props["steps"][number];
type MemState = Step["stack"][number]["state"];

const CARD: Record<MemState, string> = {
  plain: "border-line-strong bg-surface",
  new: "border-brand bg-brand-soft",
  changed: "border-brand bg-brand-soft",
  dangling: "border-danger bg-danger-wash",
  gone: "border-dashed border-line-strong bg-surface opacity-60",
  freed: "border-dashed border-danger bg-danger-wash",
};

const BADGE: Partial<Record<MemState, { key: "viz.cpp.new" | "viz.cpp.dangling" | "viz.cpp.destroyed" | "viz.cpp.freed"; cls: string }>> = {
  new: { key: "viz.cpp.new", cls: "bg-brand-soft text-brand" },
  dangling: { key: "viz.cpp.dangling", cls: "bg-danger-soft text-danger-ink" },
  gone: { key: "viz.cpp.destroyed", cls: "bg-surface-sunken text-ink-subtle" },
  freed: { key: "viz.cpp.freed", cls: "bg-danger-soft text-danger-ink" },
};

type Line = { x1: number; y1: number; x2: number; y2: number; dangling: boolean };

/**
 * Steps through a short C++ program and draws memory as it runs: the stack
 * (main's variables), the heap (what `new` made) and pointer arrows between
 * them. The current line is marked, and a second line can be marked for the
 * constructor or destructor it calls into.
 */
export function CppTrace({ title, code, steps }: Props) {
  const t = useT();
  const lines = code.split("\n");
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = steps[Math.min(idx, steps.length - 1)];
  const prevOutput = idx > 0 ? steps[idx - 1].output : "";
  const atEnd = idx >= steps.length - 1;
  const running = playing && !atEnd;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setIdx((i) => Math.min(i + 1, steps.length - 1)), 1600);
    return () => clearInterval(timer);
  }, [running, steps.length]);

  // Arrows are measured from the cards as laid out, so they follow any width.
  const memRef = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<Line[]>([]);
  useLayoutEffect(() => {
    function measure() {
      const box = memRef.current;
      if (!box) return;
      const origin = box.getBoundingClientRect();
      const find = (key: string) => box.querySelector<HTMLElement>(`[data-mem="${CSS.escape(key)}"]`);
      const out: Line[] = [];
      for (const a of step.arrows) {
        const from = find(a.from);
        const to = find(a.to);
        if (!from || !to) continue;
        const f = from.getBoundingClientRect();
        const g = to.getBoundingClientRect();
        // Stack sits left of the heap. A heap-to-heap pointer (a node's next) loops
        // round the heap column's right side, clear of the arrows coming from the stack.
        const sameColumn = Math.abs(f.left - g.left) < 4;
        out.push(
          sameColumn
            ? { x1: f.right - origin.left, y1: f.top + f.height / 2 - origin.top, x2: g.right - origin.left, y2: g.top + g.height / 2 - origin.top, dangling: a.dangling }
            : { x1: f.right - origin.left, y1: f.top + f.height / 2 - origin.top, x2: g.left - origin.left, y2: g.top + g.height / 2 - origin.top, dangling: a.dangling }
        );
      }
      setArrows(out);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [step]);

  const newOutput = step.output.startsWith(prevOutput) ? step.output.slice(prevOutput.length) : "";
  const oldOutput = step.output.slice(0, step.output.length - newOutput.length);

  function card(key: string, type: string, name: string, value: string, state: MemState) {
    const badge = BADGE[state];
    return (
      <div key={key} data-mem={key} className={`rounded-lg border-2 px-3 py-2 transition-colors ${CARD[state]}`}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs">
          {type && <span className="text-ink-subtle">{type}</span>}
          <span className="font-semibold text-ink">{name}</span>
          {badge && <span className={`ml-auto rounded-full px-2 py-0.5 font-sans text-[10px] font-semibold ${badge.cls}`}>{t(badge.key)}</span>}
        </div>
        <p className={`mt-1 font-mono text-sm ${state === "dangling" || state === "freed" ? "text-danger-ink" : "text-ink"}`}>{value}</p>
      </div>
    );
  }

  return (
    <div className="@container rounded-lg border border-line bg-surface p-4">
      {title && <p className="mb-3 text-sm font-medium text-ink">{title}</p>}
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <pre className="max-h-[28rem] overflow-auto rounded-md bg-zinc-900 py-3 text-xs leading-6" aria-label={t("viz.cpp.program")}>
          {lines.map((line, i) => {
            const n = i + 1;
            const now = n === step.line;
            const also = n === step.also;
            return (
              <div
                key={i}
                className={`flex px-3 ${now ? "bg-brand/50 text-white shadow-[inset_3px_0_0_#60a5fa]" : also ? "bg-amber-900/50 text-white shadow-[inset_3px_0_0_#f59e0b]" : "text-zinc-300"}`}
              >
                <span className="mr-3 w-5 shrink-0 select-none text-right text-zinc-500">{n}</span>
                <span className="whitespace-pre">{line || " "}</span>
              </div>
            );
          })}
        </pre>

        <div className="min-w-0 space-y-3">
          <div ref={memRef} className="relative grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] pr-6">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">{t("viz.cpp.stack")}</p>
              {step.stack.length === 0 ? <p className="text-xs italic text-ink-faint">{t("viz.cpp.empty")}</p> : step.stack.map((v) => card(v.name, v.type, v.name, v.value, v.state))}
            </div>
            <div />
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">{t("viz.cpp.heap")}</p>
              {step.heap.length === 0 ? <p className="text-xs italic text-ink-faint">{t("viz.cpp.empty")}</p> : step.heap.map((h) => card(h.addr, h.type, `@ ${h.addr}`, h.value, h.state))}
            </div>
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <defs>
                <marker id="cpp-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0 0 L10 5 L0 10 z" fill="#1d4fd8" />
                </marker>
                <marker id="cpp-tip-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0 0 L10 5 L0 10 z" fill="#dc2626" />
                </marker>
              </defs>
              {arrows.map((a, i) => {
                const bend = a.x1 === a.x2 ? `M ${a.x1} ${a.y1} C ${a.x1 + 30} ${a.y1}, ${a.x2 + 30} ${a.y2}, ${a.x2} ${a.y2}` : `M ${a.x1} ${a.y1} C ${(a.x1 + a.x2) / 2} ${a.y1}, ${(a.x1 + a.x2) / 2} ${a.y2}, ${a.x2} ${a.y2}`;
                return (
                  <path
                    key={i}
                    d={bend}
                    fill="none"
                    stroke={a.dangling ? "#dc2626" : "#1d4fd8"}
                    strokeWidth={2.2}
                    strokeDasharray={a.dangling ? "6 5" : undefined}
                    markerEnd={a.dangling ? "url(#cpp-tip-bad)" : "url(#cpp-tip)"}
                  />
                );
              })}
            </svg>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">{t("viz.cpp.output")}</p>
            <pre className="mt-1.5 min-h-9 whitespace-pre-wrap break-all rounded-md bg-zinc-900 px-3 py-2 font-mono text-sm text-zinc-100">
              {oldOutput}
              <span className="text-amber-200">{newOutput}</span>
              {!step.output && " "}
            </pre>
          </div>
        </div>
      </div>

      <p className="mt-3 min-h-10 text-center text-sm text-ink-soft" aria-live="polite">
        {step.line > 0 && <span className="mr-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">{t("viz.cpp.line", { n: step.line })}</span>}
        {step.note}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <button className={vizBtn} onClick={() => { setPlaying(false); setIdx(0); }}>
          {t("viz.reset")}
        </button>
        <button className={vizBtn} disabled={idx === 0} onClick={() => { setPlaying(false); setIdx((i) => Math.max(0, i - 1)); }}>
          {t("viz.back")}
        </button>
        <button className={vizBtnPrimary} disabled={atEnd} onClick={() => setPlaying((p) => !p)}>
          {running ? t("viz.pause") : t("viz.play")}
        </button>
        <button className={vizBtn} disabled={atEnd} onClick={() => { setPlaying(false); setIdx((i) => Math.min(steps.length - 1, i + 1)); }}>
          {t("viz.step")}
        </button>
        <span className="text-xs text-ink-faint">
          {idx + 1} / {steps.length}
        </span>
      </div>
    </div>
  );
}
