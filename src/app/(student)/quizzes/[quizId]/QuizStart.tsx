import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import { isGradedStyle, quizStyleKey } from "@/lib/quiz/styles";
import { startTimedAttempt } from "@/lib/actions/quizzes";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { ArrowRightIcon } from "@/components/student/art";
import type { MessageKey } from "@/lib/i18n/messages";
import type { QuizStyle } from "@/generated/prisma/enums";

type Fact = { label: string; value: string };

/**
 * What every quiz opens on: what it is, how long, how many tries, whether it
 * counts, the rules, and the last result — nothing starts until the student
 * presses Mulai.
 */
export async function QuizStart({
  quizId,
  title,
  style,
  crumbs,
  questionCount,
  timeLimitMinutes,
  timed,
  attemptsRemaining,
  outOfAttempts,
  isRetry,
  hintCount,
  drill,
  practiceDone,
  lastScore,
  scoring = null,
}: {
  quizId: string;
  title: string;
  style: QuizStyle;
  crumbs: { label: string; href?: string }[];
  questionCount: number;
  timeLimitMinutes: number | null;
  timed: boolean;
  attemptsRemaining: number | null;
  outOfAttempts: boolean;
  isRetry: boolean;
  hintCount: number;
  drill: { seconds: number; target: number } | null;
  practiceDone: boolean;
  lastScore: { pct: number; pending: boolean; when: string } | null;
  /** Minus scoring: points for a right answer and what a wrong one costs; mcOnly when only the multiple-choice part is minus-scored. */
  scoring?: { right: number; wrong: number; mcOnly: boolean } | null;
}) {
  const t = await getT();
  const graded = isGradedStyle(style);
  const name = t(quizStyleKey(style));

  const facts: Fact[] = drill
    ? [
        { label: t("start.round"), value: t("start.seconds", { n: drill.seconds }) },
        { label: t("start.target"), value: String(drill.target) },
        { label: t("start.graded"), value: t("start.no") },
      ]
    : [
        { label: t("start.questions"), value: String(questionCount) },
        { label: t("start.time"), value: timed && timeLimitMinutes ? t("start.minutes", { n: timeLimitMinutes }) : t("start.untimed") },
        ...(graded
          ? [{ label: t("start.attempts"), value: attemptsRemaining === null ? t("start.unlimited") : t("start.attemptsLeft", { n: attemptsRemaining }) }]
          : style === "WARMUP"
            ? [{ label: t("start.hints"), value: hintCount > 0 ? t("start.yes") : t("start.no") }]
            : []),
        ...(scoring ? [{ label: t("start.scoring"), value: t(scoring.mcOnly ? "start.scoringValueMc" : "start.scoringValue", { right: scoring.right, wrong: scoring.wrong }) }] : []),
        { label: t("start.graded"), value: graded ? t("start.yes") : t("start.no") },
      ];

  const rules: MessageKey[] = timed
    ? ["start.rule.clock", "start.rule.jump", "start.rule.autoSubmit"]
    : graded
      ? ["start.rule.jump", "start.rule.reviewFirst", "start.rule.latest"]
      : style === "WARMUP"
        ? ["start.rule.hints", "start.rule.instant", "start.rule.again"]
        : style === "DRILL"
          ? ["start.rule.drillRound", "start.rule.drillFresh"]
          : ["start.rule.instant", "start.rule.again"];

  const stepLabel =
    style === "WARMUP" ? t("start.stepOf", { n: 1 }) : style === "CHECK" ? t("start.stepOf", { n: 2 }) : null;

  const cta =
    style === "WARMUP"
      ? t("start.ctaNamed", { name })
      : style === "CHECK"
        ? t("start.ctaNamed", { name })
        : isRetry
          ? t("start.ctaAgain")
          : t("start.cta");

  return (
    <div className="mx-auto w-full max-w-[760px] space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <nav aria-label={t("nav.breadcrumb")} className="flex flex-wrap gap-2 text-[13px] text-ink-subtle">
        {crumbs.map((c, i) => (
          <span key={i} className="flex gap-2">
            {i > 0 && <span aria-hidden>›</span>}
            {c.href ? (
              <Link href={c.href} className="font-medium text-brand-ink hover:underline">
                {c.label}
              </Link>
            ) : (
              <span>{c.label}</span>
            )}
          </span>
        ))}
      </nav>

      <section className="space-y-6 rounded-[28px] border border-line bg-surface p-6 sm:p-9">
        <div className="flex items-center gap-4">
          <span className={`flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[18px] text-white ${graded ? "bg-ink" : "bg-brand"}`} aria-hidden>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 4h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
              <path d="m9 13 2 2 4-4" />
            </svg>
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-ink">{stepLabel ?? name}</p>
            <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">{title}</h1>
            {stepLabel && <p className="text-ink-muted">{name}</p>}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
          {facts.map((f) => (
            <div key={f.label} className="space-y-1 rounded-2xl bg-[#f5f8ff] px-4 py-3.5">
              <dt className="text-xs text-ink-muted">{f.label}</dt>
              <dd className="font-display text-lg font-extrabold text-ink sm:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-2.5">
          <h2 className="text-[15px] font-semibold text-ink">{t("start.before")}</h2>
          <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-ink-soft">
            {scoring && <li className="font-semibold text-ink">{t(scoring.mcOnly ? "start.rule.penaltyMc" : "start.rule.penalty", { right: scoring.right, wrong: scoring.wrong })}</li>}
            {rules.map((r) => (
              <li key={r}>{t(r)}</li>
            ))}
          </ul>
        </div>

        {lastScore && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3.5 text-ink-soft">
            <span>{t("start.lastAttempt", { when: lastScore.when })}</span>
            <strong className="font-display text-lg text-ink">{lastScore.pending ? t("outline.waitingMark") : lastScore.pct}</strong>
          </div>
        )}
        {practiceDone && (
          <p className="rounded-2xl bg-[#e2f5e9] px-4 py-3 text-sm font-semibold text-[#157a3c]">✓ {t("start.practiceDone")}</p>
        )}

        {outOfAttempts ? (
          <p className="rounded-2xl bg-surface-sunken px-4 py-3.5 text-ink-soft">{t("start.noAttempts")}</p>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {timed ? (
              <form action={startTimedAttempt.bind(null, quizId)}>
                <SubmitButton
                  pendingLabel={t("quizPage.starting")}
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-brand px-7 text-base font-semibold text-white hover:bg-brand-hover disabled:opacity-60"
                >
                  {cta}
                </SubmitButton>
              </form>
            ) : (
              <Link
                href={`/quizzes/${quizId}?start=1`}
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-brand px-7 text-base font-semibold text-white hover:bg-brand-hover"
              >
                {cta}
                <ArrowRightIcon className="h-[18px] w-[18px]" />
              </Link>
            )}
            {graded && <span className="text-[13px] text-ink-subtle">{t("start.latestCounts")}</span>}
          </div>
        )}
      </section>
    </div>
  );
}
