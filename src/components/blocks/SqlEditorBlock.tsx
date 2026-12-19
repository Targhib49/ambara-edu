"use client";

import { useEffect, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { editorLanguage } from "@/lib/code/editorLanguage";
import { runSql } from "@/lib/sql/runner";
import type { SqlLine } from "@/lib/sql/engine";
import { useT } from "@/lib/i18n/client";

/**
 * A SQL scratchpad: edit, Run, read what psql would print. Runs on real
 * Postgres (PGlite) in a Web Worker in the student's browser, on a fresh copy
 * of the block's dataset every time, so nothing a student does carries over.
 */
export function SqlEditorBlock({ starterCode, dataset, setup }: { starterCode: string; dataset?: string; setup?: string }) {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [running, setRunning] = useState(false);
  const [ranOnce, setRanOnce] = useState(false);
  const [output, setOutput] = useState<SqlLine[] | null>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    const view = new EditorView({ doc: starterCode, extensions: [basicSetup, editorLanguage("sql")], parent: hostRef.current });
    viewRef.current = view;
    return () => view.destroy();
    // Mounts once, like the other scratchpads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run() {
    const view = viewRef.current;
    if (!view || running) return;
    setRunning(true);
    const result = await runSql(view.state.doc.toString(), { dataset, setup });
    setOutput(result.error ? [...result.lines, { stream: "stderr", text: result.error }] : result.lines);
    setRunning(false);
    setRanOnce(true);
  }

  function reset() {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: starterCode } });
    setOutput(null);
  }

  return (
    <div
      className="overflow-hidden rounded-lg border border-line-strong bg-surface"
      onKeyDown={(e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
          e.preventDefault();
          void run();
        }
      }}
    >
      <div className="border-b border-line-soft bg-surface-muted px-3 py-1 font-mono text-xs text-ink-subtle">query.sql</div>
      <div ref={hostRef} className="max-h-96 overflow-auto text-sm [&_.cm-editor]:outline-none" />
      <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-muted px-3 py-2">
        <button
          onClick={run}
          disabled={running}
          className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50"
        >
          {running ? t("code.running") : t("scratchpad.run")}
        </button>
        <button
          onClick={reset}
          disabled={running}
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-ink-muted hover:bg-surface-sunken disabled:opacity-50"
        >
          {t("scratchpad.reset")}
        </button>
        <span className="ml-auto text-xs text-ink-faint">{running && !ranOnce ? t("sql.firstRun") : t("sql.runsInBrowser")}</span>
      </div>
      {output !== null && (
        <pre className="max-h-80 overflow-auto border-t border-line bg-zinc-900 px-4 py-3 text-xs leading-relaxed whitespace-pre">
          {output.length === 0 ? (
            <span className="italic text-zinc-400">{t("code.noOutput")}</span>
          ) : (
            output.map((line, i) => (
              <span key={i} className={line.stream === "stderr" ? "text-red-400" : "text-zinc-100"}>
                {line.text}
                {"\n"}
              </span>
            ))
          )}
        </pre>
      )}
    </div>
  );
}
