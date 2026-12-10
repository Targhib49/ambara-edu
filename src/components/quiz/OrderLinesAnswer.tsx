"use client";

import { useT } from "@/lib/i18n/client";

/**
 * Put the lines in order (a Parsons problem). Tap a line below to add it to
 * the program, then move it with ↑ ↓ or take it back out with ✕ — taps work
 * the same on a phone as with a mouse, where dragging would not.
 *
 * The answer is the program as text, line by line. Lines are matched by
 * text, so two identical lines (two `print(x)`) are interchangeable, which is
 * also how Python sees them.
 */
export function OrderLinesAnswer({
  pool,
  given,
  onChange,
}: {
  pool: string[];
  given: string[];
  onChange: (lines: string[]) => void;
}) {
  const t = useT();

  // Which pool lines are still free: each placed line uses up one pool entry with that text.
  const used = new Map<string, number>();
  for (const line of given) used.set(line, (used.get(line) ?? 0) + 1);
  const free: { line: string; key: number }[] = [];
  pool.forEach((line, key) => {
    const n = used.get(line) ?? 0;
    if (n > 0) used.set(line, n - 1);
    else free.push({ line, key });
  });

  const move = (i: number, by: -1 | 1) => {
    const j = i + by;
    if (j < 0 || j >= given.length) return;
    const next = [...given];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-ink-subtle">{t("answer.orderLines")}</p>

      <div>
        <p className="mb-1 text-xs font-semibold text-ink-muted">{t("answer.yourProgram")}</p>
        {given.length === 0 ? (
          <p className="rounded-lg border border-dashed border-line-strong px-3 py-4 text-center text-xs text-ink-faint">
            {t("answer.programEmpty")}
          </p>
        ) : (
          <ol className="space-y-1">
            {given.map((line, i) => (
              <li key={`${i}-${line}`} className="flex items-center gap-1 rounded-lg border border-focus bg-brand-soft/40 py-1 pl-2 pr-1">
                <span className="w-5 shrink-0 text-right font-mono text-xs text-ink-faint">{i + 1}</span>
                <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre font-mono text-sm text-ink">{line}</code>
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={t("answer.moveUp")} className={iconBtn}>
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === given.length - 1}
                  aria-label={t("answer.moveDown")}
                  className={iconBtn}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => onChange(given.filter((_, j) => j !== i))}
                  aria-label={t("answer.takeOut")}
                  className={iconBtn}
                >
                  ✕
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>

      {free.length > 0 && (
        <div>
          <p className="mb-1 text-xs font-semibold text-ink-muted">{t("answer.linesLeft")}</p>
          <ul className="space-y-1">
            {free.map(({ line, key }) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => onChange([...given, line])}
                  className="flex w-full items-center gap-2 rounded-lg border border-line px-2 py-1.5 text-left hover:border-line-strong hover:bg-surface-muted"
                >
                  <span className="w-5 shrink-0 text-center text-xs text-brand-ink">+</span>
                  <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre font-mono text-sm text-ink-soft">{line}</code>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const iconBtn =
  "grid h-8 w-8 shrink-0 place-items-center rounded-md text-sm text-ink-subtle hover:bg-surface hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";
