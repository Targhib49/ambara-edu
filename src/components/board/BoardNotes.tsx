"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PAGE_H, PAGE_W, type BoardDoc } from "@/lib/board/doc";
import { useT } from "@/lib/i18n/client";
import { PdfPages } from "./pdfPages";
import { StrokeCache, drawBackground, drawPdfBackground, drawStroke } from "./strokes";
import { drawQuestionFallback } from "./QuestionCard";
import { imagesToPdf } from "./boardPdf";

type Labels = { loading: string; failed: string };

/** One board page onto a canvas context already scaled to page units. Returns false while a PDF page is still loading. */
function renderPage(ctx: CanvasRenderingContext2D, doc: BoardDoc, pageId: string, pdfs: PdfPages, cache: StrokeCache, devicePx: number, labels: Labels) {
  drawBackground(ctx);
  const bg = doc.backgrounds[pageId];
  let ready = true;
  if (bg?.kind === "pdf") ready = drawPdfBackground(ctx, bg, pdfs, devicePx, labels) || pdfs.isFailed(bg);
  else if (bg?.kind === "question") drawQuestionFallback(ctx, bg);
  for (const s of Object.values(doc.strokes)) if (s.page === pageId) drawStroke(ctx, cache, s);
  return ready;
}

/** Waits for the next PDF bitmap to land, or a second, whichever is first. */
function nextBitmap(pdfs: PdfPages) {
  return new Promise<void>((resolve) => {
    const stop = pdfs.subscribe(() => {
      stop();
      resolve();
    });
    setTimeout(() => {
      stop();
      resolve();
    }, 1000);
  });
}

/**
 * A finished session's board, read-only: the notes both sides keep. Page
 * through it, or download every page as one PDF.
 */
export function BoardNotes({
  sessionId,
  doc,
  title,
  subtitle,
  backHref,
  fileName,
}: {
  sessionId: string;
  doc: BoardDoc;
  title: string;
  subtitle: string;
  backHref: string;
  fileName: string;
}) {
  const t = useT();
  const labels = useMemo(() => ({ loading: t("board.pdfLoading"), failed: t("board.pdfFailed") }), [t]);
  const [pdfs] = useState(() => new PdfPages((blockId) => `/api/board/${sessionId}/file/${blockId}`));
  const cache = useRef(new StrokeCache());
  const pages = doc.pages;
  const [index, setIndex] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);
  const [exporting, setExporting] = useState<string | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const fit = () => setWidth(Math.min(box.clientWidth, ((window.innerHeight - 160) * PAGE_W) / PAGE_H));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !width) return;
    const dpr = window.devicePixelRatio || 1;
    const scale = width / PAGE_W;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(((width * PAGE_H) / PAGE_W) * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
    renderPage(ctx, doc, pages[index], pdfs, cache.current, scale * dpr, labels);
  }, [doc, pages, index, pdfs, labels, width]);

  useEffect(() => {
    draw();
    return pdfs.subscribe(draw);
  }, [draw, pdfs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => Math.min(pages.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pages.length]);

  const downloadPdf = async () => {
    const out: { jpeg: Uint8Array; width: number; height: number }[] = [];
    const canvas = document.createElement("canvas");
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    const ctx = canvas.getContext("2d")!;
    for (let i = 0; i < pages.length; i++) {
      setExporting(t("boardNotes.exporting", { n: i + 1, total: pages.length }));
      // A PDF page may still be on its way: wait for it, a few seconds at most.
      for (let tries = 0; tries < 15; tries++) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        if (renderPage(ctx, doc, pages[i], pdfs, cache.current, 1.5, labels)) break;
        await nextBitmap(pdfs);
      }
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
      if (blob) out.push({ jpeg: new Uint8Array(await blob.arrayBuffer()), width: PAGE_W, height: PAGE_H });
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(imagesToPdf(out));
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setExporting(null);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-surface-sunken">
      <header className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-4 py-2.5">
        <Link href={backHref} className="text-sm font-medium text-ink-subtle hover:text-ink">
          ← {t("boardNotes.back")}
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">{title}</p>
          <p className="truncate text-xs text-ink-subtle">
            {subtitle} · {t("boardNotes.locked")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void downloadPdf()}
          disabled={exporting !== null}
          className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-60"
        >
          {exporting ?? t("boardNotes.download")}
        </button>
      </header>
      <main ref={boxRef} className="flex flex-1 flex-col items-center gap-3 p-3 sm:p-5">
        <canvas
          ref={canvasRef}
          style={{ width, height: (width * PAGE_H) / PAGE_W }}
          className="rounded-lg bg-white shadow-sm ring-1 ring-line"
          aria-label={t("boardNotes.pageOf", { n: index + 1, total: pages.length })}
        />
        <div className="flex items-center gap-3 text-sm text-ink-soft">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
            className="rounded-md border border-line-strong bg-surface px-3 py-1 disabled:opacity-40"
          >
            ←
          </button>
          <span className="tabular-nums">{t("boardNotes.pageOf", { n: index + 1, total: pages.length })}</span>
          <button
            type="button"
            disabled={index >= pages.length - 1}
            onClick={() => setIndex((i) => i + 1)}
            className="rounded-md border border-line-strong bg-surface px-3 py-1 disabled:opacity-40"
          >
            →
          </button>
        </div>
      </main>
    </div>
  );
}
