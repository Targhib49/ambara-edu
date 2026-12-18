"use client";

import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView, basicSetup } from "codemirror";
import { editorLanguage } from "@/lib/code/editorLanguage";
import { transpile } from "@/lib/js/runner";
import { buildSrcdoc, libGroups, reactEntry, reactTestFile, sortedFileNames, type PreviewMessage, type WebFiles, type WebMode } from "@/lib/web/files";
import { useT } from "@/lib/i18n/client";

export type ConsoleLine = { stream: "stdout" | "stderr"; text: string };
export type CheckResult = { ok: boolean; detail?: string };

export type WebWorkbenchHandle = {
  getFiles: () => WebFiles;
  setFiles: (files: WebFiles) => void;
  /** Reloads the page from the current files, then runs each test (a function body) inside it. */
  check: (tests: string[]) => Promise<CheckResult[]>;
};

const LIVE_DELAY_MS = 700;

// Scripts inlined into every preview page (the sandboxed page itself loads
// nothing): the console formatter, and for React mode the React build.
const inlined = new Map<string, Promise<string>>();
function loadInline(path: string): Promise<string> {
  let p = inlined.get(path);
  if (!p) {
    p = fetch(path)
      .then((r) => (r.ok ? r.text() : ""))
      .catch(() => "")
      .then((text) => {
        if (!text) inlined.delete(path); // try again on the next run
        return text;
      });
    inlined.set(path, p);
  }
  return p;
}
const LOAD_TIMEOUT_MS = 6_000;

/**
 * The web editor: file tabs and one CodeMirror view on the left, the page in a
 * sandboxed iframe and its console on the right. The preview reloads a moment
 * after typing stops, or on Run (Ctrl/⌘ + Enter). Used by the CODE_EDITOR
 * "web"/"react" block and by the guided web exercise.
 */
export function WebWorkbench({
  initialFiles,
  mode,
  tailwind = false,
  onChange,
  actions,
  ref,
}: {
  initialFiles: WebFiles;
  mode: WebMode;
  /** Load Tailwind into the page, so class names like "p-4 bg-blue-500" work. */
  tailwind?: boolean;
  onChange?: (files: WebFiles) => void;
  /** Extra buttons for the toolbar (Check step, Reset…). */
  actions?: ReactNode;
  ref?: Ref<WebWorkbenchHandle>;
}) {
  const t = useT();
  const names = sortedFileNames(initialFiles);
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const states = useRef(new Map<string, EditorState>());
  const filesRef = useRef<WebFiles>({ ...initialFiles });
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [tab, setTab] = useState(names[0]);
  const tabRef = useRef(tab);
  const [srcdoc, setSrcdoc] = useState<string | null>(null);
  const [logs, setLogs] = useState<ConsoleLine[]>([]);
  const [phone, setPhone] = useState(false);
  const [token] = useState(() => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random())));
  const runCount = useRef(0);
  const loadWaiters = useRef<(() => void)[]>([]);
  const checkWaiters = useRef(new Map<number, (r: CheckResult[]) => void>());
  const liveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  function makeState(name: string, doc: string) {
    return EditorState.create({
      doc,
      extensions: [
        basicSetup,
        editorLanguage(name),
        EditorView.updateListener.of((u) => {
          if (!u.docChanged) return;
          filesRef.current = { ...filesRef.current, [tabRef.current]: u.state.doc.toString() };
          onChangeRef.current?.(filesRef.current);
          if (liveTimer.current) clearTimeout(liveTimer.current);
          liveTimer.current = setTimeout(() => void run(), LIVE_DELAY_MS);
        }),
      ],
    });
  }

  useEffect(() => {
    if (!hostRef.current) return;
    for (const name of names) states.current.set(name, makeState(name, filesRef.current[name] ?? ""));
    const view = new EditorView({ state: states.current.get(tabRef.current)!, parent: hostRef.current });
    viewRef.current = view;
    void run();
    return () => {
      if (liveTimer.current) clearTimeout(liveTimer.current);
      view.destroy();
    };
    // Mounts once: a re-render must not wipe what the student typed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (!frameRef.current || event.source !== frameRef.current.contentWindow) return;
      const msg = event.data as PreviewMessage & { __ambara?: string };
      if (!msg || msg.__ambara !== token) return;
      if (msg.type === "console") setLogs((l) => [...l.slice(-199), { stream: msg.stream, text: msg.text }]);
      else if (msg.type === "error") setLogs((l) => [...l.slice(-199), { stream: "stderr", text: msg.text }]);
      else if (msg.type === "loaded") {
        const waiters = loadWaiters.current;
        loadWaiters.current = [];
        waiters.forEach((w) => w());
      } else if (msg.type === "checkResult") {
        checkWaiters.current.get(msg.id)?.(msg.results);
        checkWaiters.current.delete(msg.id);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [token]);

  function switchTab(name: string) {
    const view = viewRef.current;
    if (!view || name === tabRef.current) return;
    states.current.set(tabRef.current, view.state);
    tabRef.current = name;
    setTab(name);
    view.setState(states.current.get(name)!);
  }

  /** Rebuilds the page from the files; resolves once it has loaded (or after a timeout). */
  async function run(): Promise<void> {
    if (liveTimer.current) clearTimeout(liveTimer.current);
    const files = filesRef.current;
    let compiledApp: string | undefined;
    let compiledTest: string | undefined;
    const startLogs: ConsoleLine[] = [];
    const compile = async (name: string): Promise<string> => {
      try {
        return await transpile(files[name], name.endsWith(".tsx") ? ["typescript", "jsx", "imports"] : ["jsx", "imports"]);
      } catch (err) {
        const text = err instanceof Error ? err.message.replace(/^Error transforming[^:]*:\s*/, "") : String(err);
        startLogs.push({ stream: "stderr", text: `SyntaxError in ${name}: ${text}` });
        return "";
      }
    };
    const testFile = mode === "react" ? reactTestFile(files) : null;
    if (mode === "react") {
      const entry = reactEntry(files);
      compiledApp = entry ? await compile(entry) : "";
      if (testFile) compiledTest = await compile(testFile);
    }
    // React Testing Library needs act(), which only React's development build has.
    const reactRuntime = mode === "react" ? await loadInline(testFile ? "/vendor/react-runtime-dev.js" : "/vendor/react-runtime.js") : undefined;
    const libRuntimes = await Promise.all(libGroups(compiledApp, compiledTest).map((g) => loadInline(`/vendor/lib-${g}.js`)));
    runCount.current += 1;
    const doc = buildSrcdoc(files, mode, {
        token,
        inspectSource: await loadInline("/js-inspect.js"),
        reactRuntime,
        libRuntimes,
        compiledApp,
        compiledTest,
        tailwindRuntime: tailwind ? await loadInline("/vendor/tailwind-browser.js") : undefined,
      }) + `<!-- run ${runCount.current} -->`;
    const loaded = new Promise<void>((resolve) => {
      loadWaiters.current.push(resolve);
      setTimeout(resolve, LOAD_TIMEOUT_MS);
    });
    setLogs(startLogs);
    setSrcdoc(doc);
    await loaded;
    // Give React a moment to commit its first render, and Tailwind to add its CSS.
    if (mode === "react" || tailwind) await new Promise((r) => setTimeout(r, tailwind ? 200 : 100));
  }

  useImperativeHandle(ref, () => ({
    getFiles: () => ({ ...filesRef.current }),
    setFiles: (files) => {
      filesRef.current = { ...files };
      for (const name of names) states.current.set(name, makeState(name, files[name] ?? ""));
      viewRef.current?.setState(states.current.get(tabRef.current)!);
      onChangeRef.current?.(filesRef.current);
      void run();
    },
    check: async (tests) => {
      await run();
      await new Promise((r) => setTimeout(r, 150));
      const win = frameRef.current?.contentWindow;
      if (!win) return tests.map(() => ({ ok: false, detail: "The preview didn't load." }));
      const id = Date.now() + Math.random();
      return await new Promise<CheckResult[]>((resolve) => {
        const timer = setTimeout(() => {
          checkWaiters.current.delete(id);
          resolve(tests.map(() => ({ ok: false, detail: "The page didn't answer in time. Is something running forever?" })));
        }, 8_000);
        checkWaiters.current.set(id, (r) => {
          clearTimeout(timer);
          resolve(r);
        });
        win.postMessage({ __ambara: token, type: "check", id, tests }, "*");
      });
    },
  }));

  return (
    <div
      className="grid min-w-0 gap-3 lg:grid-cols-2"
      onKeyDown={(e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
          e.preventDefault();
          void run();
        }
      }}
    >
      {/* Code */}
      <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line-strong bg-surface">
        <div role="tablist" aria-label={t("web.files")} className="flex flex-wrap items-end gap-1 border-b border-line bg-surface-muted px-2 pt-1.5">
          {names.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              onClick={() => switchTab(name)}
              className={`rounded-t-md px-3 py-1.5 font-mono text-xs ${
                tab === name ? "border-x border-t border-line bg-surface font-semibold text-ink" : "text-ink-subtle hover:text-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <div ref={hostRef} className="max-h-[28rem] min-h-64 flex-1 overflow-auto text-sm [&_.cm-editor]:outline-none" />
        <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-muted px-3 py-2">
          <button
            type="button"
            onClick={() => void run()}
            title={t("web.runTitle")}
            className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover"
          >
            {t("scratchpad.run")}
          </button>
          {actions}
          <span className="ml-auto text-xs text-ink-faint">{t("web.liveNote")}</span>
        </div>
      </div>

      {/* Preview + console */}
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex min-h-72 flex-1 flex-col overflow-hidden rounded-lg border border-line-strong bg-surface">
          <div className="flex items-center gap-2 border-b border-line bg-surface-muted px-3 py-1.5">
            <span className="min-w-0 flex-1 truncate text-xs text-ink-subtle">{t("web.previewLabel")}</span>
            <div role="group" aria-label={t("web.previewWidth")} className="flex gap-1">
              <button
                type="button"
                aria-pressed={!phone}
                onClick={() => setPhone(false)}
                className={`rounded px-2 py-0.5 text-xs ${!phone ? "bg-brand-soft font-semibold text-brand-ink" : "text-ink-subtle hover:text-ink"}`}
              >
                {t("web.desktop")}
              </button>
              <button
                type="button"
                aria-pressed={phone}
                onClick={() => setPhone(true)}
                className={`rounded px-2 py-0.5 text-xs ${phone ? "bg-brand-soft font-semibold text-brand-ink" : "text-ink-subtle hover:text-ink"}`}
              >
                {t("web.phone")}
              </button>
            </div>
          </div>
          <div className="flex flex-1 justify-center bg-surface-sunken p-2">
            {srcdoc !== null && (
              <iframe
                ref={frameRef}
                title={t("web.previewLabel")}
                srcDoc={srcdoc}
                sandbox="allow-scripts allow-forms allow-modals"
                className={`h-full min-h-64 rounded bg-white shadow-sm ${phone ? "w-[375px] max-w-full" : "w-full"}`}
              />
            )}
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-line-strong bg-surface">
          <div className="flex items-center justify-between border-b border-line bg-surface-muted px-3 py-1.5">
            <span className="text-xs font-semibold text-ink-soft">{t("web.console")}</span>
            <button type="button" onClick={() => setLogs([])} className="text-xs text-ink-subtle hover:text-ink">
              {t("web.clear")}
            </button>
          </div>
          <pre className="max-h-40 min-h-16 overflow-auto bg-zinc-900 px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap">
            {logs.length === 0 ? (
              <span className="italic text-zinc-400">{t("web.consoleEmpty")}</span>
            ) : (
              logs.map((l, i) => (
                <span key={i} className={l.stream === "stderr" ? "text-red-400" : "text-zinc-100"}>
                  {l.text}
                  {"\n"}
                </span>
              ))
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
