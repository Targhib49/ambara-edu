"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/lib/i18n/client";
import { deleteMaterial } from "@/lib/actions/sessionMaterials";
import { uploadSessionPdf } from "./uploadSessionPdf";

export type MaterialRow = { id: string; fileName: string; sizeLabel: string; onBoard: boolean };

/**
 * The PDFs attached to a session (exported slides, worksheets), ready to put
 * on the board with Insert PDF. Upload as many as needed before the session.
 */
export function SessionMaterials({ sessionId, materials, locked }: { sessionId: string; materials: MaterialRow[]; locked: boolean }) {
  const t = useT();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const upload = async (files: File[]) => {
    setError(null);
    for (const [i, file] of files.entries()) {
      setBusy(t("sessionMaterials.uploading", { name: file.name, n: i + 1, total: files.length }));
      const result = await uploadSessionPdf(sessionId, file);
      if (result.error) {
        setError(`${file.name}: ${result.error}`);
        break;
      }
    }
    setBusy(null);
    router.refresh();
  };

  return (
    <div className="space-y-3">
      {materials.length === 0 ? (
        <p className="text-sm text-ink-subtle">{t("sessionMaterials.empty")}</p>
      ) : (
        <ul className="divide-y divide-line-soft rounded-xl border border-line">
          {materials.map((m) => (
            <li key={m.id} className="flex items-center gap-3 px-3 py-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-danger-soft text-[10px] font-bold text-danger-ink">PDF</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink">{m.fileName}</span>
                <span className="block text-xs text-ink-subtle">
                  {m.sizeLabel}
                  {m.onBoard && ` · ${t("sessionMaterials.onBoard")}`}
                </span>
              </span>
              {!locked && !m.onBoard && (
                <button
                  type="button"
                  disabled={pending}
                  onClick={() =>
                    start(async () => {
                      const result = await deleteMaterial(m.id);
                      if (result.error) setError(result.error);
                      router.refresh();
                    })
                  }
                  className="text-xs font-medium text-ink-subtle hover:text-danger disabled:opacity-50"
                >
                  {t("action.remove")}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {!locked && (
        <>
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = "";
              if (files.length) void upload(files);
            }}
          />
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => fileRef.current?.click()}
            className="w-full rounded-xl border border-dashed border-line-strong px-3 py-3 text-sm font-medium text-ink-soft hover:border-brand hover:text-brand-ink disabled:opacity-60"
          >
            {busy ?? t("sessionMaterials.add")}
          </button>
          <p className="text-xs text-ink-subtle">{t("sessionMaterials.hint")}</p>
        </>
      )}
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}
