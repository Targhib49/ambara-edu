import { z } from "zod";
import { shuffle } from "@/lib/quiz/attempts";

/**
 * A test scored per subtest, each with its own pass line: the CPNS SKD is
 * TWK, TIU and TKP, and a candidate must reach all three. Stored on
 * Quiz.sectionRules; each question names its subtest in Question.section.
 * Sections are listed in exam order, which is also the order the test is
 * taken in.
 */
export const sectionRulesSchema = z.object({
  sections: z
    .array(
      z.object({
        key: z.string().min(1),
        label: z.string().min(1),
        /** The lowest passing score for this subtest, in points. None = no pass line. */
        passMin: z.number().min(0).optional(),
      })
    )
    .min(1)
    .refine((s) => new Set(s.map((x) => x.key)).size === s.length, { message: "section keys must be unique" }),
  /** Show scores as points (402 / 550), the way the SKD reports them, rather than a percentage. */
  showRaw: z.boolean().default(true),
});
export type SectionRules = z.infer<typeof sectionRulesSchema>;

/** The quiz's rules, or null when it has none (or they don't parse: then it's an ordinary test). */
export function parseSectionRules(raw: unknown): SectionRules | null {
  if (raw === null || raw === undefined) return null;
  const parsed = sectionRulesSchema.safeParse(raw);
  return parsed.success ? parsed.data : null;
}

export type SectionScore = {
  key: string;
  label: string;
  earned: number;
  max: number;
  passMin: number | null;
  passed: boolean | null;
};

/**
 * Totals per subtest from per-question grades. A question whose section isn't
 * in the rules is still counted in the total, just not in any subtest.
 */
export function sectionScores(
  rules: SectionRules,
  rows: { section: string | null; points: number; earned: number }[]
): { sections: SectionScore[]; earned: number; max: number; passedAll: boolean | null } {
  const sections = rules.sections.map((s) => {
    const mine = rows.filter((r) => r.section === s.key);
    const earned = round2(mine.reduce((n, r) => n + r.earned, 0));
    const max = round2(mine.reduce((n, r) => n + r.points, 0));
    const passMin = s.passMin ?? null;
    return { key: s.key, label: s.label, earned, max, passMin, passed: passMin === null ? null : earned >= passMin };
  });
  const lines = sections.filter((s) => s.passed !== null);
  return {
    sections,
    earned: round2(rows.reduce((n, r) => n + r.earned, 0)),
    max: round2(rows.reduce((n, r) => n + r.points, 0)),
    passedAll: lines.length === 0 ? null : lines.every((s) => s.passed),
  };
}

/**
 * The order a timed attempt is taken in. With sections the subtests stay in
 * exam order and only the questions inside each are shuffled, as on the CAT;
 * without, the whole test is shuffled (or kept) as before.
 */
export function attemptOrder(
  questions: { id: string; section: string | null }[],
  rules: SectionRules | null,
  randomize: boolean
): string[] {
  const ids = questions.map((q) => q.id);
  if (!rules) return randomize ? shuffle(ids) : ids;
  const keys = rules.sections.map((s) => s.key);
  const groups = [...keys.map((k) => questions.filter((q) => q.section === k)), questions.filter((q) => !q.section || !keys.includes(q.section))];
  return groups.flatMap((g) => (randomize ? shuffle(g.map((q) => q.id)) : g.map((q) => q.id)));
}

const round2 = (n: number) => Math.round(n * 100) / 100;
