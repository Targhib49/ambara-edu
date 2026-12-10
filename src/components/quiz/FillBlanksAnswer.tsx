"use client";

import { useT } from "@/lib/i18n/client";

/**
 * Code with gaps: the code is shown as written, with a small box in each gap.
 * `pieces` is the code around the gaps (one more piece than gaps), so the
 * accepted answers never reach the page.
 */
export function FillBlanksAnswer({
  pieces,
  given,
  onChange,
}: {
  pieces: string[];
  given: string[];
  onChange: (blanks: string[]) => void;
}) {
  const t = useT();
  const gaps = pieces.length - 1;
  const set = (i: number, value: string) => onChange(Array.from({ length: gaps }, (_, j) => (j === i ? value : given[j] ?? "")));

  return (
    <div className="space-y-2">
      <p className="text-xs text-ink-subtle">{t("answer.fillBlanks")}</p>
      <pre className="overflow-x-auto rounded-lg border border-line-strong bg-surface-muted p-3 font-mono text-sm leading-8 text-ink">
        {pieces.map((piece, i) => (
          <span key={i}>
            {piece}
            {i < gaps && (
              <input
                value={given[i] ?? ""}
                onChange={(e) => set(i, e.target.value)}
                aria-label={t("answer.blankN", { n: i + 1 })}
                placeholder={String(i + 1)}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                // Grows with what's typed, so a long answer stays readable.
                size={Math.max(4, (given[i] ?? "").length + 1)}
                className="mx-0.5 rounded border border-focus bg-surface px-1.5 py-0.5 font-mono text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-focus/30"
              />
            )}
          </span>
        ))}
      </pre>
    </div>
  );
}
