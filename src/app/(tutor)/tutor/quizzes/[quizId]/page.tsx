import Link from "next/link";
import { REVIEW_COUNT_DEFAULT, REVIEW_COUNT_MAX, reviewPool } from "@/lib/quiz/review";
import { DRILL_DEFAULTS, DRILL_SECONDS_MAX, DRILL_SECONDS_MIN, DRILL_SKILLS, DRILL_SKILL_KEYS } from "@/lib/drills/registry";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { DuplicateQuizForm } from "@/components/quiz/DuplicateQuizForm";
import { QUIZ_STYLES, isGradedStyle, isTimedStyle, quizStyleKey } from "@/lib/quiz/styles";
import { isPracticable } from "@/lib/quiz/practice";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { deleteQuiz, updateQuizMeta, setQuizStatus, addQuestion } from "@/lib/actions/quizzes";
import { submissionStatusKey, SUBMISSION_STATUS_BADGE_CLASS } from "@/lib/quiz/format";
import { getT } from "@/lib/i18n/server";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { QuestionsSection } from "@/components/quiz/QuestionsSection";
import { ProjectAnswerKey, type AnswerKeyStep } from "@/components/projects/ProjectAnswerKey";
import { answerKey, loadSteps } from "@/lib/projects/progress";
import { stepHints } from "@/lib/projects/schema";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { PageHeader } from "@/components/ui/PageHeader";
import { PillTabs } from "@/components/ui/PillTabs";
import { gradeQuestion } from "@/lib/quiz/grading";
import { btnPrimary, btnSecondary } from "@/components/ui/styles";
import { QuizPlacementFields } from "@/components/quiz/QuizPlacementFields";
import { QuizStyleField } from "@/components/quiz/QuizStyleField";
import { TRYOUT_DEFAULTS } from "@/lib/quiz/styles";
import { placementTree } from "@/lib/courses/placement";
import type { MessageKey } from "@/lib/i18n/messages";
import type { QuestionType } from "@/generated/prisma/enums";
import { requireUuids } from "@/lib/params";

const inputCls =
  "w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm focus:border-focus focus:outline-none";
const labelCls = "mb-1 block text-xs font-medium text-ink-subtle";

const QUESTION_TYPE_BUTTONS: { type: QuestionType; labelKey: MessageKey }[] = [
  { type: "MULTIPLE_CHOICE", labelKey: "questionType.MULTIPLE_CHOICE" },
  { type: "MULTI_SELECT", labelKey: "questionType.MULTI_SELECT" },
  { type: "NUMERIC", labelKey: "questionType.NUMERIC" },
  { type: "SHORT_TEXT", labelKey: "questionType.SHORT_TEXT" },
  { type: "CODE", labelKey: "questionType.CODE" },
  { type: "STEPS", labelKey: "questionType.STEPS" },
  { type: "MULTI_PART", labelKey: "questionType.MULTI_PART" },
  { type: "FIND_MISTAKE", labelKey: "questionType.FIND_MISTAKE" },
  { type: "WORKED", labelKey: "questionType.WORKED" },
  { type: "FILL_BLANKS", labelKey: "questionType.FILL_BLANKS" },
  { type: "ORDER_LINES", labelKey: "questionType.ORDER_LINES" },
];

type Tab = "questions" | "settings" | "results";

export default async function TutorQuizDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ quizId: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { quizId } = await params;
  const { tab: requestedTab } = await searchParams;
  requireUuids(quizId);
  const t = await getT();
  const tab: Tab = requestedTab === "settings" || requestedTab === "results" ? requestedTab : "questions";
  const [quiz, tree] = await Promise.all([
    db.quiz.findUnique({
      where: { id: quizId },
      include: {
        lesson: { select: { title: true } },
        chapter: { select: { title: true, course: { select: { id: true, title: true } } } },
        questions: { orderBy: { order: "asc" } },
        submissions: { include: { student: { select: { name: true } } }, orderBy: { createdAt: "desc" } },
        practiceProgress: { include: { student: { select: { name: true } } }, orderBy: { updatedAt: "desc" } },
        projectProgress: { include: { student: { select: { name: true } } }, orderBy: { updatedAt: "desc" } },
      },
    }),
    placementTree(),
  ]);
  if (!quiz) notFound();

  const totalPoints = quiz.questions.reduce((n, q) => n + q.points, 0);
  // Practice can only use questions it can check instantly.
  const practicableIds = new Set(quiz.questions.filter(isPracticable).map((q) => q.id));
  // How much earlier material a review here could draw on. Counted whatever the
  // style is: the settings panel is revealed in CSS, so the number has to be on
  // the page already when the tutor picks Mixed review.
  const reviewPoolSize = (await reviewPool(quiz.id)).length;
  const unpracticable = quiz.questions.length - practicableIds.size;
  const graded = isGradedStyle(quiz.style);
  const hintless = quiz.questions.filter((q) => (Array.isArray(q.hints) ? q.hints.length : 0) === 0).length;

  // The other half of a lesson's pair, and how many students the course has.
  const partnerStyle = quiz.style === "WARMUP" ? "CHECK" : quiz.style === "CHECK" ? "WARMUP" : null;
  const [partner, enrolled] = await Promise.all([
    partnerStyle && quiz.lessonId
      ? db.quiz.findFirst({ where: { lessonId: quiz.lessonId, style: partnerStyle }, select: { id: true } })
      : null,
    quiz.chapter ? db.enrollment.count({ where: { courseId: quiz.chapter.course.id } }) : 0,
  ]);

  // Students who have tried it, the average, and the question missed most.
  const done = quiz.submissions.filter((s) => s.status !== "PENDING_REVIEW");
  const tried = graded
    ? new Set(quiz.submissions.map((s) => s.studentId)).size
    : quiz.practiceProgress.length;
  const average =
    graded && done.length > 0 && totalPoints > 0
      ? Math.round(
          (done.reduce((n, s) => n + ((s.autoScore ?? 0) + (s.manualScore ?? 0)) / totalPoints, 0) / done.length) * 100
        )
      : null;
  let mostMissed: { n: number; wrong: number; of: number } | null = null;
  if (graded && quiz.style !== "PROJECT" && done.length > 0) {
    const misses = new Map<string, number>();
    for (const s of done) {
      const answers = Array.isArray(s.answers) ? (s.answers as { questionId?: string; response?: unknown }[]) : [];
      for (const q of quiz.questions) {
        const a = answers.find((x) => x?.questionId === q.id);
        if (gradeQuestion(q, a?.response).correct === false) misses.set(q.id, (misses.get(q.id) ?? 0) + 1);
      }
    }
    let best: [string, number] | null = null;
    for (const entry of misses) if (!best || entry[1] > best[1]) best = entry;
    if (best) mostMissed = { n: quiz.questions.findIndex((q) => q.id === best[0]) + 1, wrong: best[1], of: done.length };
  }

  // A project's steps with the answer key, in place of the question list.
  let keySteps: AnswerKeyStep[] = [];
  if (quiz.style === "PROJECT") {
    const steps = loadSteps(quiz.questions);
    const key = answerKey(quiz.projectFiles, steps);
    keySteps = steps.map((s, i) => ({
      id: s.id,
      stage: s.step.stage,
      title: s.step.title,
      points: s.points,
      instruction: s.instruction,
      example: s.step.example,
      inputTests: s.step.tests.filter((c) => !c.script).length,
      functionChecks: s.step.tests.filter((c) => c.script).length,
      hints: stepHints(s.step),
      key: key[i],
    }));
  }

  // The "ready to publish?" list: ok items, and the ones still to fix.
  const checks: { ok: boolean; text: string }[] = [];
  if (quiz.style !== "DRILL" && quiz.style !== "REVIEW") {
    checks.push(
      quiz.questions.length > 0
        ? { ok: true, text: t("quizDetail.readyQuestions", { n: quiz.questions.length }) }
        : { ok: false, text: t("quizDetail.readyNoQuestions") }
    );
  }
  if (!graded && quiz.style !== "DRILL" && quiz.style !== "REVIEW" && quiz.questions.length > 0) {
    checks.push(
      unpracticable === 0
        ? { ok: true, text: t("quizDetail.readyAllInstant") }
        : { ok: false, text: t("quizDetail.readyNotInstant", { n: unpracticable }) }
    );
  }
  if (quiz.style === "WARMUP" && quiz.questions.length > 0) {
    checks.push(
      hintless === 0
        ? { ok: true, text: t("quizDetail.readyAllHints") }
        : { ok: false, text: t("quizDetail.readyHints", { n: hintless }) }
    );
  }
  if (partnerStyle && quiz.lessonId) {
    checks.push(
      quiz.style === "WARMUP"
        ? { ok: !!partner, text: t(partner ? "quizDetail.readyHasCheck" : "quizDetail.readyNoCheck") }
        : { ok: !!partner, text: t(partner ? "quizDetail.readyHasWarmup" : "quizDetail.readyNoWarmup") }
    );
  }
  if (quiz.style === "CHECK") {
    checks.push(
      quiz.timeLimitMinutes
        ? { ok: true, text: t("quizDetail.readyTimed", { n: quiz.timeLimitMinutes }) }
        : { ok: false, text: t("quizDetail.readyUntimed") }
    );
  }
  checks.push({ ok: quiz.status === "PUBLISHED", text: t(quiz.status === "PUBLISHED" ? "quizDetail.readyLive" : "quizDetail.readyDraft") });

  const base = `/tutor/quizzes/${quiz.id}`;
  const slotNumber = quiz.style === "WARMUP" ? "1 · " : quiz.style === "CHECK" ? "2 · " : "";
  const resultsCount = graded ? quiz.submissions.length : quiz.practiceProgress.length;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader
        crumbs={[
          { label: t("nav.quizzes"), href: "/tutor/quizzes" },
          ...(quiz.chapter ? [{ label: quiz.chapter.course.title, href: `/tutor/courses/${quiz.chapter.course.id}` }] : []),
          ...(quiz.chapter ? [{ label: quiz.lesson ? `${quiz.chapter.title} · ${quiz.lesson.title}` : quiz.chapter.title }] : []),
          { label: quiz.title },
        ]}
        title={
          <span className="flex flex-col gap-2">
            <span className="flex flex-wrap items-center gap-2 font-sans text-xs font-bold tracking-normal">
              <span className={`rounded-full px-2.5 py-1 ${graded ? "bg-surface-sunken text-ink" : "bg-brand-soft text-brand-ink"}`}>
                {slotNumber}
                {t(quizStyleKey(quiz.style))} · {t(graded ? "quizDetail.graded" : "quizDetail.ungraded")}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 ${
                  quiz.status === "PUBLISHED" ? "bg-success-soft text-success-ink" : "bg-warning-soft text-warning-ink"
                }`}
              >
                {quiz.status === "PUBLISHED" ? t("courseStatus.PUBLISHED") : t("status.draft")}
              </span>
            </span>
            <span>{quiz.title}</span>
          </span>
        }
        meta={
          <>
            {quiz.style === "DRILL"
              ? t("drill.meta", {
                  seconds: quiz.drillSeconds ?? DRILL_DEFAULTS.drillSeconds,
                  target: quiz.drillTarget ?? DRILL_DEFAULTS.drillTarget,
                })
              : quiz.style === "PROJECT"
                ? t("project.meta", { n: quiz.questions.length, p: totalPoints })
                : graded
                ? t("quizDetail.metaCounts", { q: quiz.questions.length, p: totalPoints })
                : t(quiz.questions.length === 1 ? "practice.metaOne" : "practice.meta", { n: quiz.questions.length })}
            {quiz.style === "WARMUP" && ` · ${t("quizDetail.hinted", { n: quiz.questions.length - hintless })}`}
            {` · ${t("quizDetail.tried", { n: tried })}`}
            {!quiz.chapter && ` · ${t("quizDetail.notPlaced")}`}
          </>
        }
        actions={
          <>
            {quiz.style === "PROJECT" && (
              <Link href={`/tutor/quizzes/${quiz.id}/preview`} className={btnSecondary}>
                {t("quizDetail.previewProject")}
              </Link>
            )}
            {quiz.style !== "PROJECT" && (
              <SlideOverButton
                label={t("quizDetail.copy")}
                title={t("quizDuplicate.title")}
                description={
                  quiz.questions.length === 1
                    ? t("quizDuplicate.descriptionOne")
                    : t("quizDuplicate.description", { n: quiz.questions.length })
                }
                variant="secondary"
                icon="none"
              >
                <DuplicateQuizForm
                  sourceQuizId={quiz.id}
                  defaultTitle={t("quizDuplicate.titleDefault", { title: quiz.title })}
                  // Suggest another style — reuse in a different style is the point.
                  defaultStyle={QUIZ_STYLES.find((s) => s !== quiz.style) ?? quiz.style}
                  tree={tree}
                  chapterId={quiz.chapterId}
                  lessonId={quiz.lessonId}
                />
              </SlideOverButton>
            )}
            <form action={setQuizStatus.bind(null, quiz.id, quiz.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED")}>
              <SubmitButton pendingLabel={t("lessonEditor.updating")} className={quiz.status === "PUBLISHED" ? btnSecondary : btnPrimary}>
                {quiz.status === "PUBLISHED" ? t("lessonEditor.unpublish") : t("lessonEditor.publish")}
              </SubmitButton>
            </form>
          </>
        }
      />

      <PillTabs
        label={t("pageTabs.sections")}
        active={tab}
        tabs={[
          { key: "questions", label: t("quizDetail.tab.questions"), href: base, count: quiz.questions.length },
          { key: "settings", label: t("quizDetail.tab.settings"), href: `${base}?tab=settings` },
          { key: "results", label: t("quizDetail.tab.results"), href: `${base}?tab=results`, count: resultsCount },
        ]}
      />

      {tab === "questions" && (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-3">
      {quiz.style === "REVIEW" ? (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">{t("quizDetail.questions")}</h2>
          <p className="rounded-md bg-teal-50 px-3 py-2 text-sm text-teal-900">
            {t("review.poolNote")} {t("review.poolSize", { n: reviewPoolSize })}
          </p>
        </section>
      ) : quiz.style === "DRILL" ? (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">{t("quizDetail.questions")}</h2>
          <p className="rounded-md bg-warning-wash px-3 py-2 text-sm text-warning-ink">{t("drill.questionsUnused")}</p>
        </section>
      ) : (
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{quiz.style === "PROJECT" ? t("projectKey.heading") : t("quizDetail.questions")}</h2>
        {quiz.style === "PROJECT" ? (
          <ProjectAnswerKey steps={keySteps} />
        ) : (
          <QuestionsSection questions={quiz.questions} practice={!isGradedStyle(quiz.style)} withHints={quiz.style === "WARMUP"} />
        )}

        {/* A project's steps are written with the project, not added one type at a time. */}
        {quiz.style === "PROJECT" ? (
          <p className="rounded-md bg-indigo-50 px-3 py-2 text-sm text-indigo-800">{t("quizDetail.projectStepsByFile")}</p>
        ) : (
        <div className="rounded-xl border border-dashed border-line-strong p-4">
          <p className="mb-3 text-sm font-medium text-ink-muted">{t("quizDetail.addQuestion")}</p>
          <div className="flex flex-wrap gap-2">
            {QUESTION_TYPE_BUTTONS.map(({ type, labelKey }) => (
              <form key={type} action={addQuestion.bind(null, quiz.id, type)}>
                <SubmitButton
                  pendingLabel={t("action.adding")}
                  className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-sm hover:bg-surface-sunken disabled:opacity-50"
                >
                  + {t(labelKey)}
                </SubmitButton>
              </form>
            ))}
          </div>
        </div>
        )}
      </section>
      )}
          </div>
          <aside className="flex flex-col gap-3 lg:sticky lg:top-4">
            <section className="flex flex-col gap-2 rounded-[20px] border border-line bg-surface p-[18px]">
              <h2 className="font-display text-base font-bold text-ink">{t("quizDetail.ready")}</h2>
              <ul className="flex flex-col gap-1.5 text-sm">
                {checks.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span aria-hidden className={`mt-0.5 shrink-0 font-bold ${c.ok ? "text-success" : "text-warning-ink"}`}>
                      {c.ok ? "✓" : "!"}
                    </span>
                    <span className={c.ok ? "text-ink-soft" : "text-warning-ink"}>{c.text}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="flex flex-col gap-1.5 rounded-[20px] bg-surface-sunken p-[18px] text-sm">
              <h2 className="font-display text-base font-bold text-ink">{t("quizDetail.fromStudents")}</h2>
              {graded ? (
                done.length === 0 ? (
                  <p className="text-ink-muted">{t("quizDetail.noAttemptsYet")}</p>
                ) : (
                  <>
                    {average !== null && <p className="text-ink">{t("quizDetail.average", { n: average })}</p>}
                    {mostMissed && <p className="text-ink-soft">{t("quizDetail.mostMissed", mostMissed)}</p>}
                  </>
                )
              ) : (
                <p className="text-ink">
                  {t("quizDetail.practiceDone", { done: quiz.practiceProgress.filter((p) => p.completedAt).length, n: enrolled })}
                </p>
              )}
              <Link href={`${base}?tab=results`} scroll={false} className="mt-1 text-sm font-semibold text-brand-ink hover:underline">
                {t("quizDetail.tab.results")} →
              </Link>
            </section>
          </aside>
        </div>
      )}

      {tab === "settings" && (
      <section className="max-w-3xl space-y-4 rounded-[20px] border border-line bg-surface p-5 sm:p-6">
        <h2 className="font-display text-base font-bold text-ink">{t("quizDetail.settings")}</h2>
        <form action={updateQuizMeta.bind(null, quiz.id)} className="space-y-3">
          <div>
            <label className={labelCls}>{t("courseEditor.title")}</label>
            <input name="title" defaultValue={quiz.title} required className={inputCls} />
          </div>
          <QuizPlacementFields tree={tree} defaultChapterId={quiz.chapterId} defaultLessonId={quiz.lessonId} />
          <div className="group space-y-3">
            {quiz.style === "PROJECT" ? (
              // A project's style is fixed: its steps only work in the project player.
              <div>
                <p className="mb-1 block text-xs font-medium text-ink-subtle">{t("quizStyle.label")}</p>
                <p className="rounded-md bg-indigo-50 px-3 py-2 text-sm text-indigo-800">{t("quizDetail.projectStyleFixed")}</p>
              </div>
            ) : (
              <QuizStyleField defaultStyle={quiz.style} />
            )}
            {/* Review settings, revealed while Mixed review is picked. */}
            <div className="hidden space-y-3 rounded-lg border border-teal-200 bg-teal-50/40 p-3 group-has-[input[value=REVIEW]:checked]:block">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-800">{t("review.settings")}</p>
              <p className="text-xs text-teal-900">{t("review.poolNote")}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t("review.countLabel")}</label>
                  <input
                    name="reviewCount"
                    type="number"
                    min={1}
                    max={REVIEW_COUNT_MAX}
                    defaultValue={quiz.reviewCount ?? REVIEW_COUNT_DEFAULT}
                    className={inputCls}
                  />
                </div>
                <p className="self-end pb-2 text-xs text-ink-subtle">{t("review.poolSize", { n: reviewPoolSize })}</p>
              </div>
            </div>
            {/* Drill settings, revealed the same way while Drill is picked. */}
            <div className="hidden space-y-3 rounded-lg border border-warning-line bg-warning-wash/40 p-3 group-has-[input[value=DRILL]:checked]:block">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-warning-ink">{t("drill.settings")}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[2fr_1fr_1fr]">
                <div>
                  <label className={labelCls}>{t("drill.skillLabel")}</label>
                  <select name="drillSkill" defaultValue={quiz.drillSkill ?? DRILL_DEFAULTS.drillSkill} className={inputCls}>
                    {DRILL_SKILL_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {t(DRILL_SKILLS[key].labelKey)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>{t("drill.secondsLabel")}</label>
                  <input
                    name="drillSeconds"
                    type="number"
                    min={DRILL_SECONDS_MIN}
                    max={DRILL_SECONDS_MAX}
                    defaultValue={quiz.drillSeconds ?? DRILL_DEFAULTS.drillSeconds}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>{t("drill.targetLabel")}</label>
                  <input
                    name="drillTarget"
                    type="number"
                    min={1}
                    defaultValue={quiz.drillTarget ?? DRILL_DEFAULTS.drillTarget}
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
            {/* Only while a timed style is picked. Done in CSS so the page stays a
                server component; switching a classic quiz over shows the house defaults. */}
            <div className="hidden space-y-3 rounded-lg border border-violet-200 bg-violet-50/40 p-3 group-has-[input[value=TRYOUT]:checked]:block group-has-[input[value=EXAM]:checked]:block group-has-[input[value=CHECK]:checked]:block">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-violet-700">{t("quizStyle.timedSettings")}</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div>
                  <label className={labelCls}>{t("quizDetail.timeLimit")}</label>
                  <input
                    name="timeLimitMinutes"
                    type="number"
                    min={1}
                    defaultValue={quiz.style === "CHECK" ? (quiz.timeLimitMinutes ?? "") : (quiz.timeLimitMinutes ?? TRYOUT_DEFAULTS.timeLimitMinutes)}
                    className={inputCls}
                  />
                </div>
                {/* An exam is always one attempt, so it doesn't offer the choice. */}
                <div className="group-has-[input[value=EXAM]:checked]:hidden">
                  <label className={labelCls}>{t("quizDetail.maxAttempts")}</label>
                  <input
                    name="maxAttempts"
                    type="number"
                    min={1}
                    defaultValue={quiz.style === "TRYOUT" || quiz.style === "CHECK" ? (quiz.maxAttempts ?? "") : TRYOUT_DEFAULTS.maxAttempts}
                    // Exams keep one attempt whatever this says; see updateQuizMeta.
                    placeholder={t("quizDetail.unlimitedPlaceholder")}
                    className={inputCls}
                  />
                </div>
                <label className="col-span-2 flex items-center gap-2 self-end pb-2 text-sm text-ink-muted sm:col-span-1">
                  <input
                    type="checkbox"
                    name="randomizeQuestionOrder"
                    defaultChecked={isTimedStyle(quiz.style) ? quiz.randomizeQuestionOrder : TRYOUT_DEFAULTS.randomizeQuestionOrder}
                  />
                  {t("quizDetail.randomizeTryout")}
                </label>
              </div>
              <p className="hidden text-xs text-violet-700 group-has-[input[value=CHECK]:checked]:block">
                {t("quizStyle.checkClockHint")}
              </p>
              <p className="hidden text-xs text-violet-700 group-has-[input[value=EXAM]:checked]:block">
                {t("quizDetail.examOneAttempt")}
              </p>
            </div>
          </div>
          <SubmitButton
            pendingLabel={t("action.saving")}
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-50"
          >
            {t("quizDetail.saveSettings")}
          </SubmitButton>
        </form>
        <div className="flex flex-wrap gap-2 border-t border-line-soft pt-4">
          <form action={deleteQuiz.bind(null, quiz.id)}>
            <ConfirmButton
              message={t("quizDetail.deleteConfirm", { title: quiz.title })}
              className="rounded-md border border-red-300 px-4 py-2 text-sm text-danger hover:bg-danger-wash"
            >
              {t("quizDetail.deleteQuiz")}
            </ConfirmButton>
          </form>
        </div>
      </section>
      )}

      {tab === "results" && (
      <div className="max-w-4xl space-y-8">
      {!isGradedStyle(quiz.style) ? (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t("quizDetail.practiceProgress")}</h2>
          <p className="text-xs text-ink-subtle">{t("quizDetail.practiceNotGraded")}</p>
          {quiz.style === "MASTERY" && unpracticable > 0 && (
            <p className="rounded-md bg-warning-wash px-3 py-2 text-sm text-warning-ink">
              {t("quizDetail.unpracticable", { n: unpracticable })}
            </p>
          )}
          {quiz.practiceProgress.length === 0 ? (
            <p className="text-sm text-ink-subtle">{t("quizDetail.noPractice")}</p>
          ) : (
            <div className="divide-y divide-line-soft rounded-xl border border-line bg-surface">
              {quiz.practiceProgress.map((p) => {
                const mastered = p.masteredIds.filter((id) => practicableIds.has(id)).length;
                return (
                  <div key={p.studentId} className="flex items-center gap-3 px-5 py-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(p.student.name)}`}
                    >
                      {initialsFor(p.student.name)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{p.student.name}</span>
                    {quiz.style === "DRILL" || quiz.style === "REVIEW" ? (
                      <>
                        <span className="shrink-0 text-sm tabular-nums text-ink-subtle">
                          {quiz.style === "REVIEW"
                            ? t("review.bestScore", {
                                n: p.bestScore ?? 0,
                                // A thin pool means a shorter set than the setting asks for.
                                total: Math.min(quiz.reviewCount ?? REVIEW_COUNT_DEFAULT, reviewPoolSize),
                              })
                            : t("drill.progress", {
                                best: p.bestScore ?? 0,
                                target: quiz.drillTarget ?? DRILL_DEFAULTS.drillTarget,
                              })}{" "}
                          · {t(p.runs === 1 ? "drill.roundsOne" : "drill.rounds", { n: p.runs })}
                        </span>
                        {p.completedAt && (
                          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                            ✓ {t("outline.practiceDone")}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="shrink-0 text-sm tabular-nums text-ink-subtle">
                          {t("quizDetail.practiceMastered", { n: mastered, total: practicableIds.size })}
                        </span>
                        {p.runs > 0 && (
                          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                            ✓ {p.runs === 1 ? t("quizDetail.practiceRunsOne") : t("quizDetail.practiceRuns", { n: p.runs })}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
      <>
      {quiz.style === "PROJECT" && (
        // Where each student is, before they finish. A finished project also
        // turns up under the results below, for review.
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t("projectProgress.title")}</h2>
          {quiz.projectProgress.length === 0 ? (
            <p className="text-sm text-ink-subtle">{t("projectProgress.none")}</p>
          ) : (
            <div className="divide-y divide-line-soft rounded-xl border border-line bg-surface">
              {quiz.projectProgress.map((p) => {
                const stepIds = new Set(quiz.questions.filter((q) => q.type === "PROJECT_STEP").map((q) => q.id));
                const passed = p.passedIds.filter((id) => stepIds.has(id)).length;
                const failed = Object.values((p.failedChecks ?? {}) as Record<string, number>).reduce(
                  (n, v) => n + (typeof v === "number" ? v : 0),
                  0
                );
                return (
                  <div key={p.studentId} className="flex flex-wrap items-center gap-3 px-5 py-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(p.student.name)}`}
                    >
                      {initialsFor(p.student.name)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{p.student.name}</span>
                    <span className="shrink-0 text-sm tabular-nums text-ink-subtle">
                      {t("projectProgress.steps", { n: passed, total: stepIds.size })} ·{" "}
                      {t("projectProgress.failed", { n: failed })}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                        p.completedAt ? "bg-emerald-100 text-emerald-700" : "bg-brand-soft text-brand-ink"
                      }`}
                    >
                      {p.completedAt ? t("projectProgress.finished") : t("projectProgress.inProgress")}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{t("quizDetail.submissions")}</h2>
        {quiz.submissions.length === 0 ? (
          <p className="text-sm text-ink-subtle">{t("quizDetail.noSubmissions")}</p>
        ) : (
          <div className="divide-y divide-line-soft rounded-xl border border-line bg-surface">
            {quiz.submissions.map((s) => (
              <Link
                key={s.id}
                href={`/tutor/quizzes/${quiz.id}/submissions/${s.id}`}
                className="flex items-center gap-3 px-5 py-3 hover:bg-surface-muted"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(s.student.name)}`}
                >
                  {initialsFor(s.student.name)}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
                  {s.student.name}
                </span>
                <span className="shrink-0 text-sm text-ink-subtle">
                  {s.status === "PENDING_REVIEW"
                    ? "—"
                    : `${(s.autoScore ?? 0) + (s.manualScore ?? 0)}/${totalPoints}`}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${SUBMISSION_STATUS_BADGE_CLASS[s.status]}`}
                >
                  {t(submissionStatusKey(s.status))}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
      </>
      )}
      </div>
      )}
    </div>
  );
}
