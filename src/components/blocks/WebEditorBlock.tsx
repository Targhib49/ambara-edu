"use client";

import { useRef } from "react";
import { WebWorkbench, type WebWorkbenchHandle } from "@/components/web/WebWorkbench";
import type { WebFiles, WebMode } from "@/lib/web/files";
import { useT } from "@/lib/i18n/client";

/** A web page (HTML/CSS/JS) or a React component to edit with a live preview. Practice only: nothing is saved. */
export function WebEditorBlock({ files, mode }: { files: WebFiles; mode: WebMode }) {
  const t = useT();
  const bench = useRef<WebWorkbenchHandle>(null);
  return (
    <WebWorkbench
      ref={bench}
      initialFiles={files}
      mode={mode}
      actions={
        <button
          type="button"
          onClick={() => window.confirm(t("web.resetConfirm")) && bench.current?.setFiles(files)}
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-ink-muted hover:bg-surface-sunken"
        >
          {t("scratchpad.reset")}
        </button>
      }
    />
  );
}
