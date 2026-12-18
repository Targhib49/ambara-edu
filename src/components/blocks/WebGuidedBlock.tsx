"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useT } from "@/lib/i18n/client";
import { failedWebCodeChecks, type GuidedCode } from "@/lib/blocks/guided";
import { saveGuidedCode } from "@/lib/actions/guided";
import { webFilesSchema, type WebFiles } from "@/lib/web/files";
import { WebWorkbench, type WebWorkbenchHandle } from "@/components/web/WebWorkbench";
import type { GuidedProgress } from "./GuidedCodeBlock";

type Problem = { message: string; detail?: string };
type Panel = { kind: "passed" } | { kind: "failed"; problems: Problem[] };
type SaveState = "saved" | "dirty" | "saving" | "error";

const proseCls =
  "prose prose-sm prose-zinc max-w-none text-ink-soft prose-code:rounded prose-code:bg-surface-sunken prose-code:px-1 prose-code:py-0.5 prose-code:font-normal prose-code:text-[0.8em] prose-code:before:content-none prose-code:after:content-none prose-pre:bg-zinc-900 prose-pre:text-xs [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-zinc-100";
const btn = "rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-ink-muted hover:bg-surface-sunken disabled:opacity-50";
const AUTOSAVE_MS = 2500;

function parseFiles(json: string | undefined, fallback: WebFiles): WebFiles {
  if (!json) return fallback;
  try {
    const parsed = webFilesSchema.safeParse(JSON.parse(json));
    return parsed.success ? parsed.data : fallback;
  } catch {
    return fallback;
  }
}

/**
 * A guided web exercise: the steps above, the web workbench below. "Check
 * step" reloads the page and runs the step's checks inside it (does the form
 * have an email field? does clicking Add add an item?), plus any "the code
 * must contain…" checks. Passing opens the next step with the files as they
 * are. Progress is saved like the other guided blocks; the files are stored as
 * JSON in GuidedCodeProgress.code.
 */
export function WebGuidedBlock({
  blockId,
  data,
  initial,
  preview,
}: {
  blockId: string;
  data: GuidedCode;
  initial: GuidedProgress | null;
  preview: boolean;
}) {
  const t = useT();
  const total = data.steps.length;
  const starter = data.starterFiles ?? { "index.html": "" };
  const bench = useRef<WebWorkbenchHandle>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const [passed, setPassed] = useState(Math.min(initial?.passedSteps ?? 0, total));
  const [stepStart, setStepStart] = useState<WebFiles>(parseFiles(initial?.stepStartCode, starter));
  const [openDone, setOpenDone] = useState<number | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [busy, setBusy] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("saved");
  const finished = passed >= total;
  const current = finished ? null : data.steps[passed];

  const saveChain = useRef<Promise<void>>(Promise.resolve());
  const passedRef = useRef(passed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function save(passedSteps: number) {
    if (preview) return Promise.resolve();
    if (timer.current) clearTimeout(timer.current);
    const code = JSON.stringify(bench.current?.getFiles() ?? {});
    setSaveState("saving");
    saveChain.current = saveChain.current.then(() =>
      saveGuidedCode(blockId, { code, passedSteps }).then(
        () => setSaveState("saved"),
        () => setSaveState("error")
      )
    );
    return saveChain.current;
  }
  const saveRef = useRef(save);
  useEffect(() => {
    passedRef.current = passed;
    saveRef.current = save;
  });
  useEffect(() => {
    const flush = () => {
      if (timer.current) saveRef.current(passedRef.current);
    };
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function onChange() {
    if (preview) return;
    setSaveState("dirty");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => saveRef.current(passedRef.current), AUTOSAVE_MS);
  }

  async function check() {
    if (busy || !current || !bench.current) return;
    setBusy(true);
    const files = bench.current.getFiles();
    const problems: Problem[] = failedWebCodeChecks(files, current.codeChecks).map((message) => ({ message }));
    if (current.domChecks.length) {
      const results = await bench.current.check(current.domChecks.map((c) => c.test));
      results.forEach((r, i) => {
        if (!r.ok) problems.push({ message: current.domChecks[i].message, detail: r.detail });
      });
    }
    setBusy(false);
    if (problems.length) return setPanel({ kind: "failed", problems });

    const next = passed + 1;
    setPassed(next);
    setStepStart(files);
    setHintsShown(0);
    setOpenDone(null);
    setPanel(next < total ? { kind: "passed" } : null);
    save(next);
    requestAnimationFrame(() => stepsRef.current?.querySelector("[data-current]")?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }

  function restore() {
    if (!window.confirm(t("guided.restoreConfirm"))) return;
    bench.current?.setFiles(stepStart);
    setPanel(null);
  }

  return (
    <div className="overflow-hidden rounded-xl border border-brand-line bg-surface shadow-sm">
      <div className="space-y-2 border-b border-blue-100 bg-brand-soft/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">{t("guided.badge")}</span>
          <span className="ml-auto text-xs tabular-nums text-ink-subtle">{t("guided.progress", { n: passed, total })}</span>
        </div>
        <h3 className="text-base font-semibold text-ink">{data.title}</h3>
        <div className="flex gap-1" aria-hidden>
          {data.steps.map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${i < passed ? "bg-emerald-500" : i === passed ? "bg-brand-hover" : "bg-zinc-200"}`} />
          ))}
        </div>
      </div>

      {data.intro && (
        <div className={`border-b border-line-soft px-4 py-3 ${proseCls}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.intro}</ReactMarkdown>
        </div>
      )}

      <ol ref={stepsRef} className="max-h-[28rem] divide-y divide-line-soft overflow-y-auto">
        {data.steps.map((step, i) => {
          const done = i < passed;
          const isCurrent = i === passed;
          const open = isCurrent || openDone === i;
          return (
            <li key={i} data-current={isCurrent || undefined} className={isCurrent ? "bg-surface" : "bg-surface-muted/50"}>
              <button
                type="button"
                disabled={!done}
                onClick={() => setOpenDone(openDone === i ? null : i)}
                aria-expanded={done ? open : undefined}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left disabled:cursor-default"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                    done ? "bg-emerald-500 text-white" : isCurrent ? "bg-brand text-white" : "bg-zinc-200 text-ink-subtle"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className={`min-w-0 flex-1 text-sm ${isCurrent ? "font-semibold text-ink" : done ? "text-ink-soft" : "text-ink-faint"}`}>{step.title}</span>
                {done && <span className="text-xs text-ink-faint">{open ? "▴" : "▾"}</span>}
              </button>
              {open && (
                <div className="space-y-3 px-4 pb-4 pl-11">
                  <div className={proseCls}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{step.instructions}</ReactMarkdown>
                  </div>
                  {isCurrent && step.hints.length > 0 && (
                    <div className="space-y-1.5">
                      {step.hints.slice(0, hintsShown).map((hint, h) => (
                        <div key={h} className={`rounded-md bg-warning-wash px-3 py-2 text-xs text-warning-ink ${proseCls} prose-p:my-0`}>
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{`**${t("project.hintN", { n: h + 1 })}** ${hint}`}</ReactMarkdown>
                        </div>
                      ))}
                      {hintsShown < step.hints.length && (
                        <button type="button" onClick={() => setHintsShown(hintsShown + 1)} className="text-xs font-medium text-warning-ink hover:underline">
                          💡 {hintsShown === 0 ? t("guided.showHint") : t("project.nextHint")}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {finished && (
        <p role="status" className="border-t border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {t("guided.finished", { total })}
        </p>
      )}

      {panel?.kind === "passed" && (
        <p role="status" className="border-t border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          {t("project.passed")}
        </p>
      )}
      {panel?.kind === "failed" && (
        <div role="alert" className="border-t border-danger-line bg-danger-wash px-4 py-3 text-xs text-red-800">
          <p className="font-semibold">{t("web.checksFailed", { n: panel.problems.length })}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {panel.problems.map((p, i) => (
              <li key={i}>
                {p.message}
                {p.detail && <span className="block text-red-700/80">{p.detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="border-t border-line p-3">
        <div className="mb-2 flex items-center justify-end text-xs text-ink-subtle">
          {preview ? t("guided.previewNote") : t(`project.save.${saveState}`)}
        </div>
        <WebWorkbench
          ref={bench}
          initialFiles={parseFiles(initial?.code, starter)}
          mode={data.react ? "react" : "web"}
          tailwind={data.tailwind ?? false}
          onChange={onChange}
          actions={
            <>
              {!finished && (
                <button
                  type="button"
                  onClick={check}
                  disabled={busy}
                  title={t("web.checkTitle")}
                  className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  {busy ? t("project.checking") : t("guided.check")}
                </button>
              )}
              <button type="button" onClick={restore} disabled={busy} title={t("guided.restoreTitle")} className={btn}>
                {t("project.restore")}
              </button>
            </>
          }
        />
      </div>
    </div>
  );
}
