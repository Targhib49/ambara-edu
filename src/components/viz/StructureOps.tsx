"use client";

import { useState } from "react";
import type { z } from "zod";
import type { structureOpsProps } from "@/lib/viz/schemas";
import { vizBtn, vizBtnPrimary } from "./controls";
import { useT } from "@/lib/i18n/client";

type Props = z.infer<typeof structureOpsProps>;

export function StructureOps({ structure, initial, capacity }: Props) {
  const t = useT();
  const [items, setItems] = useState(initial);
  const [value, setValue] = useState("");
  const [log, setLog] = useState<string[]>([]);

  const isStack = structure === "stack";
  const addLabel = isStack ? "Push" : "Enqueue";
  const removeLabel = isStack ? "Pop" : "Dequeue";

  function report(entry: string) {
    setLog((l) => [entry, ...l].slice(0, 6));
  }

  function add() {
    const v = value.trim().slice(0, 6);
    if (!v) return;
    if (items.length >= capacity) {
      report(`${addLabel.toLowerCase()}(${v}) ✗ — ${t("viz.struct.full", { n: capacity })}`);
      return;
    }
    setItems((arr) => [...arr, v]);
    setValue("");
    report(`${addLabel.toLowerCase()}(${v})`);
  }

  function remove() {
    if (items.length === 0) {
      report(`${removeLabel.toLowerCase()}() ✗ — ${t(isStack ? "viz.struct.stackEmpty" : "viz.struct.queueEmpty")}`);
      return;
    }
    // Stack removes from the top (end); queue removes from the front.
    const taken = isStack ? items[items.length - 1] : items[0];
    setItems((arr) => (isStack ? arr.slice(0, -1) : arr.slice(1)));
    report(`${removeLabel.toLowerCase()}() → ${taken}`);
  }

  const boxCls =
    "flex h-9 min-w-14 items-center justify-center rounded-md border-2 border-focus bg-brand-soft px-2 font-mono text-sm font-semibold text-blue-800";

  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-sm font-medium text-ink-soft">
          {t(isStack ? "viz.struct.stackTitle" : "viz.struct.queueTitle")}
        </span>
        <span className="text-xs text-ink-faint">
          {items.length} / {capacity}
        </span>
      </div>

      <div className="flex min-h-44 items-center justify-center rounded-md bg-surface-muted p-4">
        {items.length === 0 ? (
          <p className="text-xs italic text-ink-faint">{t("viz.struct.empty")}</p>
        ) : isStack ? (
          <div className="flex flex-col-reverse items-center gap-1.5">
            {items.map((item, i) => (
              <div key={`${i}-${item}`} className="flex items-center gap-2">
                <div className={boxCls}>{item}</div>
                <span className="w-12 text-xs text-ink-faint">
                  {i === items.length - 1 ? t("viz.struct.top") : ""}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5">
              {items.map((item, i) => (
                <div key={`${i}-${item}`} className={boxCls}>
                  {item}
                </div>
              ))}
            </div>
            <div className="flex w-full justify-between text-xs text-ink-faint">
              <span>{t("viz.struct.front")}</span>
              <span>{t("viz.struct.rear")}</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          maxLength={6}
          placeholder={t("viz.struct.value")}
          className="w-24 rounded-md border border-line-strong px-2 py-1.5 text-xs focus:border-focus focus:outline-none"
        />
        <button className={vizBtnPrimary} onClick={add}>
          {addLabel}
        </button>
        <button className={vizBtn} onClick={remove}>
          {removeLabel}
        </button>
        <button
          className={vizBtn}
          onClick={() => {
            setItems(initial);
            setLog([]);
            setValue("");
          }}
        >
          {t("viz.reset")}
        </button>
      </div>

      {log.length > 0 && (
        <div className="mt-3 rounded-md bg-surface-muted px-3 py-2">
          {log.map((entry, i) => (
            <p key={i} className={`font-mono text-xs ${i === 0 ? "text-ink" : "text-ink-faint"}`}>
              {entry}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
