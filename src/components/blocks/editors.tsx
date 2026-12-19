"use client";

import { useState, useTransition } from "react";
import type { AnyBlock, BlockDataMap } from "@/lib/blocks/schema";
import { effectiveFileDisplay, isPreviewableFile } from "@/lib/blocks/schema";
import { updateBlock } from "@/lib/actions/blocks";
import { parseVideoUrl } from "@/lib/blocks/video";
import {
  VIZ_LABELS,
  visualizationDataSchema,
  vizDefaultProps,
  type VizComponentName,
} from "@/lib/viz/schemas";
import { useT } from "@/lib/i18n/client";

const inputCls =
  "w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm focus:border-focus focus:outline-none";
const labelCls = "mb-1 block text-xs font-medium text-ink-subtle";

function SaveButton({ pending, saved }: { pending: boolean; saved: boolean }) {
  const t = useT();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50"
    >
      {pending ? t("action.saving") : saved ? t("qEditor.saved") : t("action.save")}
    </button>
  );
}

function useSave(blockId: string) {
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const save = (data: unknown) =>
    startTransition(async () => {
      await updateBlock(blockId, data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  return { pending, saved, save };
}

function MarkdownEditor({ block }: { block: { id: string; data: BlockDataMap["MARKDOWN"] } }) {
  const t = useT();
  const [markdown, setMarkdown] = useState(block.data.markdown);
  const { pending, saved, save } = useSave(block.id);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ markdown });
      }}
      className="space-y-2"
    >
      <label className={labelCls}>{t("blockEditor.markdown")}</label>
      <textarea
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        rows={8}
        className={`${inputCls} font-mono`}
      />
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function EquationEditor({ block }: { block: { id: string; data: BlockDataMap["EQUATION"] } }) {
  const t = useT();
  const [latex, setLatex] = useState(block.data.latex);
  const [display, setDisplay] = useState(block.data.display);
  const { pending, saved, save } = useSave(block.id);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ latex, display });
      }}
      className="space-y-2"
    >
      <label className={labelCls}>{t("blockEditor.latex")}</label>
      <textarea
        value={latex}
        onChange={(e) => setLatex(e.target.value)}
        rows={3}
        className={`${inputCls} font-mono`}
        placeholder={String.raw`\frac{d}{dt}x(t) = Ax(t) + Bu(t)`}
      />
      <label className="flex items-center gap-2 text-xs text-ink-muted">
        <input type="checkbox" checked={display} onChange={(e) => setDisplay(e.target.checked)} />
        Display mode (centered, own line)
      </label>
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function CodeSnippetEditor({ block }: { block: { id: string; data: BlockDataMap["CODE_SNIPPET"] } }) {
  const t = useT();
  const [language, setLanguage] = useState(block.data.language);
  const [code, setCode] = useState(block.data.code);
  const { pending, saved, save } = useSave(block.id);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ language, code });
      }}
      className="space-y-2"
    >
      <div>
        <label className={labelCls}>{t("blockEditor.language")}</label>
        <input
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={`${inputCls} max-w-40`}
          placeholder="python"
        />
      </div>
      <div>
        <label className={labelCls}>{t("blockEditor.code")}</label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={8}
          className={`${inputCls} font-mono`}
          spellCheck={false}
        />
      </div>
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

type ScratchLanguage = "python" | "cpp" | "javascript" | "typescript" | "sql";

function CodeEditorEditor({ block }: { block: { id: string; data: BlockDataMap["CODE_EDITOR"] } }) {
  const lang = block.data.language;
  // Web pages and React exercises hold several files and come from a script.
  if (lang === "web" || lang === "react") {
    return (
      <p className="text-sm text-ink-subtle">
        {lang === "web" ? "Web page" : "React"} editor with files {Object.keys(block.data.files ?? {}).join(", ") || "(none)"}. Written by a script
        (scripts/content/), so it can&apos;t be edited here.
      </p>
    );
  }
  return <ScratchpadEditor block={block} initialLanguage={lang ?? "python"} />;
}

function ScratchpadEditor({ block, initialLanguage }: { block: { id: string; data: BlockDataMap["CODE_EDITOR"] }; initialLanguage: ScratchLanguage }) {
  const [starterCode, setStarterCode] = useState(block.data.starterCode);
  const [language, setLanguage] = useState<ScratchLanguage>(initialLanguage);
  const [expectedOutput, setExpectedOutput] = useState(block.data.expectedOutput ?? "");
  const [dataset, setDataset] = useState(block.data.dataset ?? "tutorbook-v1");
  const { pending, saved, save } = useSave(block.id);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Python blocks keep their original shape; the extra fields only exist for the others.
        save(
          language === "cpp"
            ? { starterCode, language, ...(expectedOutput.trim() ? { expectedOutput } : {}) }
            : language === "sql"
              ? { starterCode, language, dataset: dataset.trim() || "blank", ...(block.data.setup ? { setup: block.data.setup } : {}) }
              : language === "python"
              ? { starterCode }
              : { starterCode, language }
        );
      }}
      className="space-y-2"
    >
      <label className={labelCls}>
        Language
        <select value={language} onChange={(e) => setLanguage(e.target.value as ScratchLanguage)} className={`${inputCls} mt-1`}>
          <option value="python">Python — runs in the student&apos;s browser</option>
          <option value="cpp">C++ — compiled on the server</option>
          <option value="javascript">JavaScript — runs in the student&apos;s browser</option>
          <option value="typescript">TypeScript — runs in the student&apos;s browser</option>
          <option value="sql">SQL — PostgreSQL in the student&apos;s browser</option>
        </select>
      </label>
      {language === "sql" && (
        <label className={labelCls}>
          Dataset — a file in public/sql-datasets/ without .sql (tutorbook-v1, or blank for an empty database)
          <input value={dataset} onChange={(e) => setDataset(e.target.value)} className={`${inputCls} mt-1 font-mono`} spellCheck={false} />
        </label>
      )}
      <label className={labelCls}>Starter code — students edit and run it</label>
      <textarea
        value={starterCode}
        onChange={(e) => setStarterCode(e.target.value)}
        rows={8}
        className={`${inputCls} font-mono`}
        spellCheck={false}
        placeholder={language === "sql" ? "SELECT name, rate FROM tutors;" : language === "cpp" ? "#include <iostream>" : language === "python" ? 'print("Hello from Python!")' : 'console.log("Hello!");'}
      />
      {language === "cpp" && (
        <label className={labelCls}>
          Expected output (optional) — with it, each run tells the student whether their output matches
          <textarea
            value={expectedOutput}
            onChange={(e) => setExpectedOutput(e.target.value)}
            rows={3}
            className={`${inputCls} mt-1 font-mono`}
            spellCheck={false}
          />
        </label>
      )}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function VisualizationEditor({ block }: { block: { id: string; data: BlockDataMap["VISUALIZATION"] } }) {
  const t = useT();
  const [component, setComponent] = useState<VizComponentName>(block.data.component);
  const [propsText, setPropsText] = useState(JSON.stringify(block.data.props, null, 2));
  const [error, setError] = useState<string | null>(null);
  const { pending, saved, save } = useSave(block.id);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        let props: unknown;
        try {
          props = JSON.parse(propsText);
        } catch {
          setError(t("blockEditor.invalidJson"));
          return;
        }
        const result = visualizationDataSchema.safeParse({ component, props });
        if (!result.success) {
          setError(result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
          return;
        }
        setError(null);
        save(result.data);
      }}
      className="space-y-2"
    >
      <div>
        <label className={labelCls}>{t("blockEditor.visualization")}</label>
        <select
          value={component}
          onChange={(e) => {
            const name = e.target.value as VizComponentName;
            setComponent(name);
            setPropsText(JSON.stringify(vizDefaultProps[name], null, 2));
            setError(null);
          }}
          className={`${inputCls} max-w-64`}
        >
          {(Object.keys(VIZ_LABELS) as VizComponentName[]).map((name) => (
            <option key={name} value={name}>
              {VIZ_LABELS[name]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelCls}>{t("blockEditor.props")}</label>
        <textarea
          value={propsText}
          onChange={(e) => setPropsText(e.target.value)}
          rows={8}
          className={`${inputCls} font-mono`}
          spellCheck={false}
        />
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function VideoEmbedEditor({ block }: { block: { id: string; data: BlockDataMap["VIDEO_EMBED"] } }) {
  const t = useT();
  const [url, setUrl] = useState(block.data.url);
  const [caption, setCaption] = useState(block.data.caption);
  const [error, setError] = useState<string | null>(null);
  const { pending, saved, save } = useSave(block.id);
  const parsed = url.trim() ? parseVideoUrl(url) : null;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = url.trim();
        if (trimmed && !parseVideoUrl(trimmed)) {
          setError(t("blockEditor.videoHint"));
          return;
        }
        setError(null);
        save({ url: trimmed, caption });
      }}
      className="space-y-2"
    >
      <div>
        <label className={labelCls}>{t("blockEditor.videoLink")}</label>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className={inputCls}
          placeholder="https://www.youtube.com/watch?v=..."
          spellCheck={false}
        />
        <p className="mt-1 text-xs text-ink-subtle">
          {parsed
            ? t("blockEditor.videoRecognised", { provider: parsed.provider === "youtube" ? "YouTube" : "Vimeo" })
            : t("blockEditor.videoHint")}
        </p>
      </div>
      <div>
        <label className={labelCls}>{t("blockEditor.caption")}</label>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className={inputCls}
          placeholder={t("blockEditor.captionPlaceholder")}
        />
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

function FileAttachmentEditor({
  block,
}: {
  block: { id: string; data: BlockDataMap["FILE_ATTACHMENT"] };
}) {
  const t = useT();
  const [display, setDisplay] = useState(effectiveFileDisplay(block.data));
  const { pending, saved, save } = useSave(block.id);
  const previewable = isPreviewableFile(block.data);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save({ ...block.data, display });
      }}
      className="space-y-2"
    >
      <p className="text-xs text-ink-subtle">
        {t("blockEditor.attached")} <span className="font-medium text-ink-soft">{block.data.fileName}</span>{" "}
        {t("blockEditor.attachedHint")}
      </p>
      <div>
        <label className={labelCls}>{t("blockEditor.howStudentsSee")}</label>
        <select
          value={display}
          onChange={(e) => setDisplay(e.target.value as "download" | "inline")}
          className={`${inputCls} max-w-64`}
        >
          <option value="download">{t("blockEditor.downloadOnly")}</option>
          <option value="inline" disabled={!previewable}>
            {t("blockEditor.showInPage")}
          </option>
        </select>
        {!previewable && (
          <p className="mt-1 text-xs text-ink-subtle">
            {t("blockEditor.notPreviewable")}
          </p>
        )}
      </div>
      <SaveButton pending={pending} saved={saved} />
    </form>
  );
}

/** Client component: type-specific edit form for a block. */
/** Guided exercises are written by a script, so the editor only lists the steps. */
function GuidedCodeSummary({ data }: { data: BlockDataMap["GUIDED_CODE"] }) {
  const t = useT();
  return (
    <div className="space-y-2 text-sm">
      <p className="text-xs text-ink-subtle">{t("guided.scriptOnly")}</p>
      <ol className="list-decimal space-y-0.5 pl-5 text-ink-soft">
        {data.steps.map((step, i) => (
          <li key={i}>{step.title}</li>
        ))}
      </ol>
    </div>
  );
}

export function BlockEditor({ block }: { block: AnyBlock }) {
  switch (block.type) {
    case "MARKDOWN":
      return <MarkdownEditor block={block} />;
    case "EQUATION":
      return <EquationEditor block={block} />;
    case "CODE_SNIPPET":
      return <CodeSnippetEditor block={block} />;
    case "FILE_ATTACHMENT":
      return <FileAttachmentEditor block={block} />;
    case "CODE_EDITOR":
      return <CodeEditorEditor block={block} />;
    case "VISUALIZATION":
      return <VisualizationEditor block={block} />;
    case "VIDEO_EMBED":
      return <VideoEmbedEditor block={block} />;
    case "GUIDED_CODE":
      return <GuidedCodeSummary data={block.data} />;
    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}
