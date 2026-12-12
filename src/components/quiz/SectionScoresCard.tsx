import { getT } from "@/lib/i18n/server";
import type { SectionScore } from "@/lib/quiz/sections";

/**
 * A sectioned test's result (CPNS SKD): each subtest's score against its pass
 * line, the total, and whether every line was reached, which is what decides
 * the real exam.
 */
export async function SectionScoresCard({
  result,
}: {
  result: { sections: SectionScore[]; earned: number; max: number; passedAll: boolean | null };
}) {
  const t = await getT();
  const failed = result.sections.filter((s) => s.passed === false).map((s) => s.label);
  return (
    <section aria-labelledby="sections-title" className="overflow-hidden rounded-[22px] border border-line bg-surface">
      <h2 id="sections-title" className="px-5 pt-4 font-display text-lg font-bold text-ink">
        {t("sections.title")}
      </h2>
      <table className="mt-2 w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-semibold text-ink-subtle">
            <th className="px-5 py-2">{t("sections.subtest")}</th>
            <th className="px-3 py-2 text-right">{t("sections.score")}</th>
            <th className="px-5 py-2 text-right">{t("sections.passMin")}</th>
          </tr>
        </thead>
        <tbody>
          {result.sections.map((s) => (
            <tr key={s.key} className="border-t border-line-soft">
              <td className="px-5 py-2.5 font-semibold text-ink">{s.label}</td>
              <td className="px-3 py-2.5 text-right tabular-nums text-ink">
                {s.earned} <span className="text-ink-subtle">/ {s.max}</span>
              </td>
              <td className="px-5 py-2.5 text-right tabular-nums">
                {s.passMin === null ? (
                  <span className="text-ink-subtle">–</span>
                ) : (
                  <span className={s.passed ? "font-semibold text-success-ink" : "font-semibold text-danger-ink"}>
                    {s.passed ? "✓" : "✕"} {s.passMin}
                  </span>
                )}
              </td>
            </tr>
          ))}
          <tr className="border-t border-line bg-surface-muted font-semibold">
            <td className="px-5 py-2.5 text-ink">{t("sections.total")}</td>
            <td className="px-3 py-2.5 text-right tabular-nums text-ink">
              {result.earned} <span className="text-ink-subtle">/ {result.max}</span>
            </td>
            <td />
          </tr>
        </tbody>
      </table>
      {result.passedAll !== null && (
        <p
          className={`border-t border-line-soft px-5 py-3 text-sm font-semibold ${
            result.passedAll ? "bg-success-soft text-success-ink" : "bg-danger-soft text-danger-ink"
          }`}
        >
          {result.passedAll ? t("sections.passedAll") : t("sections.failed", { list: failed.join(", ") })}
        </p>
      )}
    </section>
  );
}
