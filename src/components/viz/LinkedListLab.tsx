"use client";

import { useEffect, useMemo, useState } from "react";
import type { z } from "zod";
import type { linkedListLabProps } from "@/lib/viz/schemas";
import { LIST_CODE, MAX_NODES, addrOf, initialList, simulate, type LinkedListOp, type ListSnapshot, type ListState } from "@/lib/viz/linkedList";
import { vizBtn, vizBtnPrimary } from "./controls";
import { useT } from "@/lib/i18n/client";

type Props = z.infer<typeof linkedListLabProps>;

const TAG: Record<string, string> = {
  head: "bg-brand text-white",
  newNode: "bg-emerald-700 text-white",
  cur: "bg-amber-700 text-white",
  prev: "bg-violet-700 text-white",
  next: "bg-teal-700 text-white",
};

/**
 * Linked list lab: the singly linked list of the lecture slides. Pressing an
 * operation runs the List member function one line at a time; the nodes,
 * the arrows between them and the pointer variables change as the matching
 * line lights up.
 */
export function LinkedListLab({ initial, ops }: Props) {
  const t = useT();
  const start = useMemo(() => initialList(initial), [initial]);
  const [list, setList] = useState<ListState>(start);
  const [op, setOp] = useState<LinkedListOp>(ops[0]);
  const [run, setRun] = useState<{ steps: ListSnapshot[]; final: ListState } | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [val, setVal] = useState("42");

  const steps = run?.steps ?? null;
  const atEnd = !steps || idx >= steps.length - 1;
  const running = playing && !atEnd;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setIdx((i) => i + 1), 1300);
    return () => clearInterval(timer);
  }, [running]);

  const shown = run?.final ?? list;
  const full = shown.order.length >= MAX_NODES;

  function begin(next: LinkedListOp) {
    const base = run?.final ?? list;
    const n = parseInt(val, 10);
    const result = simulate(next, base, Number.isNaN(n) ? 0 : n);
    setList(base);
    setOp(next);
    setRun(result);
    setIdx(0);
    setPlaying(true);
  }

  function reset() {
    setList(start);
    setRun(null);
    setIdx(0);
    setPlaying(false);
  }

  const cur: ListSnapshot = steps ? steps[Math.min(idx, steps.length - 1)] : { ...list, line: 0, note: "", ptrs: {}, newId: null, goneId: null };
  const code = LIST_CODE[op];
  const busy = running;
  const disabledFor: Record<LinkedListOp, boolean> = {
    insertAtFirst: full,
    insertAtLast: full,
    deleteKey: shown.order.length === 0,
    reverse: shown.order.length < 2,
  };
  const label = (o: LinkedListOp) => (o === "reverse" ? "reverse()" : `${o}(${val || 0})`);

  return (
    <div className="@container rounded-lg border border-line bg-surface p-4">
      <div role="group" aria-label={t("viz.ll.operations")} className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-xs font-medium text-ink-muted">
          {t("viz.ll.value")}
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="w-20 rounded-md border border-line-strong bg-surface px-2 py-1.5 font-mono text-sm text-ink"
          />
        </label>
        {ops.map((o) => (
          <button
            key={o}
            onClick={() => begin(o)}
            disabled={busy || disabledFor[o]}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium disabled:opacity-40 ${
              steps && op === o ? "border-brand bg-brand text-white" : "border-line-strong bg-surface text-ink hover:bg-surface-sunken"
            }`}
          >
            {label(o)}
          </button>
        ))}
        <button onClick={reset} className="ml-auto rounded-md px-2 py-1.5 text-xs text-ink-subtle hover:bg-surface-sunken hover:text-ink">
          {t("viz.ll.reset")}
        </button>
      </div>

      <div className="mt-4 grid gap-4 @4xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="min-w-0 overflow-hidden rounded-md bg-zinc-900">
          <p className="border-b border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-300">List.cpp · {op}()</p>
          <pre className="overflow-x-auto py-2 text-xs leading-6" aria-label={t("viz.cpp.program")}>
            {code.lines.map((line, i) => {
              const now = !!steps && i + 1 === cur.line;
              return (
                <div key={i} className={`flex px-3 ${now ? "bg-brand/50 text-white shadow-[inset_3px_0_0_#60a5fa]" : "text-zinc-300"}`}>
                  <span className="mr-3 w-5 shrink-0 select-none text-right text-zinc-500">{i + 1}</span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </pre>
        </div>

        <div className="min-w-0 space-y-3">
          <p className="min-h-10 text-sm text-ink-soft" aria-live="polite">
            {steps && <span className="mr-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">{t("viz.cpp.line", { n: cur.line })}</span>}
            {steps ? cur.note : t("viz.ll.pick")}
          </p>

          <div
            role="img"
            aria-label={t("viz.ll.listLabel", { values: cur.order.map((id) => cur.nodes[id].data).join(", ") || "–" })}
            className="overflow-x-auto rounded-lg border border-line bg-surface-muted px-3 pb-6 pt-3"
          >
            {cur.order.length === 0 ? (
              <p className="py-10 text-sm text-ink-subtle">{t("viz.ll.empty")}</p>
            ) : (
              <div className="flex min-w-max items-start">
                {cur.order.map((id, k) => {
                  const node = cur.nodes[id];
                  const nx = cur.next[id];
                  const after = cur.order[k + 1];
                  const tags = [...(cur.head === id ? ["head"] : []), ...Object.keys(cur.ptrs).filter((p) => cur.ptrs[p] === id)];
                  const isNew = id === cur.newId;
                  const gone = id === cur.goneId;
                  const skip = !!cur.goneId && !gone && after === cur.goneId && nx === cur.next[cur.goneId];
                  const right = !!after && nx === after;
                  const left = !!after && cur.next[after] === id;
                  const nextText = nx === "?" ? "?" : nx === null ? "NULL" : addrOf(cur, nx);
                  const edge = gone ? "border-danger" : isNew ? "border-emerald-700" : "border-ink";
                  return (
                    <div key={id} className="flex items-start">
                      <div className={`flex w-[5.5rem] flex-col items-center gap-1 transition-transform duration-300 ${gone ? "translate-y-6" : ""}`}>
                        <div className="flex min-h-12 flex-col-reverse items-center gap-0.5">
                          {tags.map((tag) => (
                            <span key={tag} className={`rounded-full px-1.5 font-mono text-[10px] font-bold ${TAG[tag] ?? TAG.head}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono text-[10px] text-ink-subtle">{node.addr}</span>
                        <div
                          className={`flex overflow-hidden rounded-md border-2 ${edge} ${
                            gone ? "border-dashed bg-danger-wash" : isNew ? `${node.data === "?" ? "border-dashed" : ""} bg-emerald-50` : "bg-surface"
                          }`}
                        >
                          <span className="flex h-10 w-10 items-center justify-center font-mono text-sm font-bold text-ink">{node.data}</span>
                          <span
                            className={`flex h-10 w-11 items-center justify-center border-l-2 ${edge} font-mono text-[10px] ${
                              skip ? "bg-orange-100 text-orange-900" : nx === null ? "text-ink-subtle" : "text-ink"
                            }`}
                          >
                            {nextText}
                          </span>
                        </div>
                        {gone && <span className="text-[10px] font-semibold text-danger-ink">{t("viz.ll.unlinked")}</span>}
                      </div>
                      {after && (
                        <div aria-hidden="true" className="mt-[4.9rem] flex h-10 w-7 items-center justify-center">
                          {right && (
                            <svg width="26" height="14" viewBox="0 0 26 14">
                              <path d="M1 7 H21 M16 2 L22 7 L16 12" fill="none" stroke="#1d4fd8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                          {left && (
                            <svg width="26" height="14" viewBox="0 0 26 14">
                              <path d="M25 7 H5 M10 2 L4 7 L10 12" fill="none" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { name: "head", value: addrOf(cur, cur.head) },
              ...(steps
                ? code.vars.map((name) => {
                    const has = Object.prototype.hasOwnProperty.call(cur.ptrs, name);
                    const target = cur.ptrs[name];
                    return { name, value: !has ? t("viz.ll.notYet") : target === "freed" ? t("viz.ll.freed") : addrOf(cur, target) };
                  })
                : []),
            ].map((v) => (
              <span key={v.name} className="rounded-md bg-surface-sunken px-2.5 py-1.5 font-mono text-xs text-ink">
                <span className="text-ink-subtle">Node* </span>
                <span className="font-bold">{v.name}</span> = {v.value}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button className={vizBtn} disabled={!steps || idx === 0 || busy} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
          {t("viz.back")}
        </button>
        <button className={vizBtnPrimary} disabled={!steps} onClick={() => (running ? setPlaying(false) : atEnd ? (setIdx(0), setPlaying(true)) : setPlaying(true))}>
          {running ? t("viz.pause") : t("viz.play")}
        </button>
        <button className={vizBtn} disabled={atEnd || busy} onClick={() => setIdx((i) => i + 1)}>
          {t("viz.step")}
        </button>
        <span className="text-xs text-ink-faint">{steps ? `${idx + 1} / ${steps.length}` : full ? t("viz.ll.full", { n: MAX_NODES }) : ""}</span>
      </div>
    </div>
  );
}
