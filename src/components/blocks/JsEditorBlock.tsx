"use client";

import { useEffect, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { editorLanguage } from "@/lib/code/editorLanguage";
import { runJs, type JsLanguage, type JsLine } from "@/lib/js/runner";
import { useT } from "@/lib/i18n/client";

/**
 * A JavaScript or TypeScript scratchpad: edit, Run, read the console. Runs in
 * a Web Worker in the student's browser and prints the way Node does. Nothing
 * is saved.
 */
export function JsEditorBlock({ starterCode, language }: { starterCode: string; language: JsLanguage }) {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<JsLine[] | null>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    const view = new EditorView({ doc: starterCode, extensions: [basicSetup, editorLanguage(language)], parent: hostRef.current });
    viewRef.current = view;
    return () => view.destroy();
    // Mounts once, like the Python scratchpad.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run() {
    const view = viewRef.current;
    if (!view || running) return;
    setRunning(true);
    const result = await runJs(view.state.doc.toString(), language);
    setOutput(result.error ? [...result.lines, { stream: "stderr", text: result.error }] : result.lines);
    setRunning(false);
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
      <div className="border-b border-line-soft bg-surface-muted px-3 py-1 font-mono text-xs text-ink-subtle">{language === "typescript" ? "main.ts" : "main.js"}</div>
      <div ref={hostRef} className="max-h-96 overflow-auto text-sm [&_.cm-editor]:outline-none" />
      <div className="flex items-center gap-2 border-t border-line bg-surface-muted px-3 py-2">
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
        <span className="ml-auto text-xs text-ink-faint">{t("js.runsInBrowser")}</span>
      </div>
      {output !== null && (
        <pre className="max-h-64 overflow-auto border-t border-line bg-zinc-900 px-4 py-3 text-xs leading-relaxed whitespace-pre-wrap">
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
