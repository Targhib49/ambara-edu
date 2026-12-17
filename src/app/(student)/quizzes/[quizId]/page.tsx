import Link from "next/link";
import { MathText } from "@/components/quiz/MathText";
import { DrillPlayer } from "./DrillPlayer";
import { DRILL_DEFAULTS, parseDrillSkill } from "@/lib/drills/registry";
import { isArenaStyle, isGradedStyle, isTimedQuiz, quizStyleKey } from "@/lib/quiz/styles";
import { toQuestionForForm } from "@/lib/quiz/forms";
import { ReviewPlayer } from "./ReviewPlayer";
import { ProjectView } from "./ProjectView";
import { REVIEW_COUNT_DEFAULT, drawReviewSet } from "@/lib/quiz/review";
import { nowMs } from "@/lib/sessions/format";
import { getT } from "@/lib/i18n/server";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { gradeForQuiz } from "@/lib/quiz/grading";
import { formatResponse } from "@/lib/quiz/format";
import { OptionScoresResult } from "@/components/quiz/OptionScoresResult";
import { SectionScoresCard } from "@/components/quiz/SectionScoresCard";
import { parseSectionRules, sectionScores } from "@/lib/quiz/sections";
import { seededPermutation } from "@/lib/quiz/shuffle";
import { submissionAnswersSchema } from "@/lib/quiz/schema";
import { CodeSubmissionView } from "@/components/quiz/CodeSubmissionView";
import { WorkedResult } from "@/components/quiz/WorkedResult";
import { CodeReadingResult } from "@/components/quiz/CodeReadingResult";
import { ScoreHistory } from "@/components/quiz/ScoreHistory";
import { ScoreRing } from "@/components/quiz/ScoreRing";
import { ExamForm } from "./ExamForm";
import { QuizStart } from "./QuizStart";
import { FocusShell } from "@/components/student/FocusShell";
import { getLanguage } from "@/lib/i18n/server";
import { MasteryPractice } from "./MasteryPractice";
import { liveSessionForStudent } from "@/lib/board/access";
import { isPracticable } from "@/lib/quiz/practice";
import { type Crumb } from "@/components/ui/Breadcrumbs";
import type { Question } from "@/generated/prisma/client";
import { requireUuids } from "@/lib/params";

export default async function StudentQuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ quizId: string }>;
  searchParams: Promise<{ retake?: string; start?: string; intro?: string }>;
}) {
  const { quizId } = await params;
  requireUuids(quizId);
  const { retake, start, intro } = await searchParams;
  const started = start === "1" || retake === "1";
  const student = await requireStudent();

  const t = await getT();
  const quiz = await db.quiz.findFirst({
    where: {
      id: quizId,
      status: "PUBLISHED",
      // Every quiz belongs to a chapter; the student must be enrolled in that
      // chapter's (published) course, and a lesson quiz also needs its lesson live.
      chapter: { course: { status: "PUBLISHED", enrollments: { some: { studentId: student.id } } } },
      OR: [{ lessonId: null }, { lesson: { status: "PUBLISHED" } }],
    },
    include: {
      lesson: { select: { id: true, title: true } },
      chapter: { select: { courseId: true, title: true, course: { select: { title: true } } } },
      questions: { orderBy: { order: "asc" } },
    },
  });
  if (!quiz) notFound();

  const isPractice = !isGradedStyle(quiz.style);
  // "Ask tutor" puts a practice question on the live session's board. Graded
  // quizzes never get it: the tutor explaining one would be doing it for them.
  const boardSessionId = isPractice ? await liveSessionForStudent(student.id, nowMs()) : null;
  // A review draws a fresh set each visit, from chapters before this one.
  const reviewSet =
    quiz.style === "REVIEW"
      ? await drawReviewSet(quiz.id, quiz.reviewCount ?? REVIEW_COUNT_DEFAULT, `${student.id}:${quizId}:${nowMs()}`)
      : [];
  const [submission, attempts, timedSession, practice] = await Promise.all([
    db.submission.findUnique({
      where: { studentId_quizId: { studentId: student.id, quizId } },
    }),
    db.submissionAttempt.findMany({
      where: { studentId: student.id, quizId },
      orderBy: { attemptNumber: "desc" },
    }),
    isTimedQuiz(quiz)
      ? db.timedQuizSession.findUnique({ where: { studentId_quizId: { studentId: student.id, quizId } } })
      : null,
    isPractice
      ? db.practiceProgress.findUnique({ where: { studentId_quizId: { studentId: student.id, quizId } } })
      : null,
  ]);

  const totalPoints = quiz.questions.reduce((n, q) => n + q.points, 0);
  const isTimed = isTimedQuiz(quiz);
  // A try-out that shuffles also shuffles each question's options — which is
  // why its results can't show letters: the student saw different ones.
  const shuffleOptions = isTimed && quiz.randomizeQuestionOrder;
  const attemptsUsed = attempts.length + (submission ? 1 : 0);
  const attemptsRemaining = quiz.maxAttempts !== null ? quiz.maxAttempts - attemptsUsed : null;
  const outOfAttempts = attemptsRemaining !== null && attemptsRemaining <= 0 && !timedSession;

  // A timed quiz shows its questions in the order frozen at session start
  // (possibly shuffled); everything else uses authoring order.
  const orderedQuestions: Question[] =
    isTimed && timedSession
      ? (timedSession.questionOrder
          .map((id) => quiz.questions.find((q) => q.id === id))
          .filter((q): q is Question => !!q))
      : quiz.questions;

  // The access filter guarantees a chapter; the fallbacks only keep types honest.
  const courseHref = quiz.chapter ? `/courses/${quiz.chapter.courseId}` : "/courses";
  const arena = isArenaStyle(quiz.style);
  const crumbs: Crumb[] = arena
    ? [{ label: t("nav.playground"), href: "/playground" }, { label: t("playground.arena"), href: "/playground/arena" }, { label: quiz.title }]
    : [
        ...(quiz.chapter ? [{ label: quiz.chapter.course.title, href: courseHref }] : []),
        ...(quiz.lesson ? [{ label: quiz.lesson.title, href: `${courseHref}/lessons/${quiz.lesson.id}` }] : []),
        { label: quiz.title },
      ];

  const backHref = arena ? "/playground/arena" : quiz.lesson ? `${courseHref}/lessons/${quiz.lesson.id}` : courseHref;
  const backLabel = arena
    ? t("playground.arena")
    : quiz.lesson
      ? t("quizPage.backToLesson", { title: quiz.lesson.title })
      : t("quizPage.backToCourse", { title: quiz.chapter?.course.title ?? t("quizPage.courseFallback") });
  const focusSubtitle = [quiz.chapter?.course.title, quiz.lesson?.title ?? quiz.chapter?.title].filter(Boolean).join(" · ");
  const styleName = t(quizStyleKey(quiz.style));

  // A guided project has its own, wider page around the editor.
  if (quiz.style === "PROJECT") {
    return (
      <ProjectView
        studentId={student.id}
        courseId={quiz.chapter.courseId}
        quiz={quiz}
        submission={submission}
        crumbs={crumbs}
        backHref={backHref}
        backLabel={backLabel}
      />
    );
  }

  // 1. A timed attempt in progress: straight back into it, clock running.
  if (isTimed && timedSession) {
    return (
      <ExamForm
        quizId={quiz.id}
        title={quiz.title}
        subtitle={`${styleName} · ${focusSubtitle}`}
        exitHref={backHref}
        startedAt={timedSession.startedAt.toISOString()}
        timeLimitMinutes={quiz.timeLimitMinutes!}
        savedResponses={(timedSession.answers ?? {}) as Record<string, unknown>}
        questions={orderedQuestions.map((q) => ({
          ...toQuestionForForm(q),
          // Seeded by the attempt, so a reload keeps the order and a retake reshuffles.
          optionOrder:
            shuffleOptions && q.options.length > 1 ? seededPermutation(`${timedSession.id}:${q.id}`, q.options.length) : undefined,
        }))}
      />
    );
  }

  // 2. An untimed graded quiz the student chose to start.
  if (!isTimed && !isPractice && started) {
    return (
      <ExamForm
        quizId={quiz.id}
        title={quiz.title}
        subtitle={`${styleName} · ${focusSubtitle}`}
        exitHref={`/quizzes/${quiz.id}`}
        questions={quiz.questions.map(toQuestionForForm)}
      />
    );
  }

  // 3. Practice, once started: the matching player in focus mode.
  if (isPractice && started) {
    const practiceQuestions = quiz.questions.filter(isPracticable);
    return (
      <FocusShell title={quiz.title} subtitle={`${styleName} · ${focusSubtitle}`} exitHref={backHref}>
        <div className="w-full max-w-[720px] space-y-4">
          {quiz.style === "REVIEW" ? (
            <ReviewPlayer
              quizId={quiz.id}
              questions={reviewSet.map(toQuestionForForm)}
              sourceTitles={reviewSet.map((q) => q.quiz.title)}
              initialBest={practice?.bestScore ?? null}
              boardSessionId={boardSessionId}
            />
          ) : quiz.style === "DRILL" ? (
            <DrillPlayer
              quizId={quiz.id}
              skill={parseDrillSkill(quiz.drillSkill)}
              seconds={quiz.drillSeconds ?? DRILL_DEFAULTS.drillSeconds}
              target={quiz.drillTarget ?? DRILL_DEFAULTS.drillTarget}
              initialBest={practice?.bestScore ?? null}
            />
          ) : (
            <MasteryPractice
              quizId={quiz.id}
              // No correct answers leave the server: practice is checked there.
              questions={practiceQuestions.map(toQuestionForForm)}
              initialMasteredIds={practice?.masteredIds ?? []}
              runs={practice?.runs ?? 0}
              boardSessionId={boardSessionId}
              quizTitle={quiz.title}
              hints={quiz.style === "WARMUP" ? Object.fromEntries(practiceQuestions.map((q) => [q.id, q.hints])) : undefined}
            />
          )}
        </div>
      </FocusShell>
    );
  }

  const language = await getLanguage();
  const lastScore = submission && !isPractice
    ? {
        pct: totalPoints > 0 ? Math.round((((submission.autoScore ?? 0) + (submission.status === "REVIEWED" ? (submission.manualScore ?? 0) : 0)) / totalPoints) * 100) : 0,
        pending: submission.status === "PENDING_REVIEW",
        when: new Intl.DateTimeFormat(language === "EN" ? "en-GB" : "id-ID", { weekday: "long", day: "numeric", month: "short", timeZone: "Asia/Jakarta" }).format(submission.updatedAt),
      }
    : null;

  const startPage = (
    <QuizStart
      quizId={quiz.id}
      title={quiz.title}
      style={quiz.style}
      crumbs={crumbs}
      questionCount={quiz.style === "REVIEW" ? reviewSet.length : isPractice ? quiz.questions.filter(isPracticable).length : quiz.questions.length}
      timeLimitMinutes={quiz.timeLimitMinutes}
      timed={isTimed}
      attemptsRemaining={attemptsRemaining}
      outOfAttempts={outOfAttempts}
      isRetry={!!submission}
      hintCount={quiz.questions.filter((q) => q.hints.length > 0).length}
      drill={quiz.style === "DRILL" ? { seconds: quiz.drillSeconds ?? DRILL_DEFAULTS.drillSeconds, target: quiz.drillTarget ?? DRILL_DEFAULTS.drillTarget } : null}
      practiceDone={isPractice && practice?.completedAt != null}
      lastScore={lastScore}
      scoring={penaltyScoring(quiz)}
    />
  );

  // 4. Handed in: the result first, with the start card for another go below.
  if (!isPractice && submission && intro !== "1") {
    return (
      <div className="mx-auto w-full max-w-[760px] space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
        <QuizResults
          quiz={quiz}
          submission={submission}
          totalPoints={totalPoints}
          showOptionLetters={!shuffleOptions}
          backHref={backHref}
          backLabel={backLabel}
          canRetake={!outOfAttempts}
          retakeHref={`/quizzes/${quiz.id}?intro=1`}
        />
        <ScoreHistory
          totalPoints={totalPoints}
          attempts={attempts.map((a) => ({
            attemptNumber: a.attemptNumber,
            autoScore: a.autoScore,
            manualScore: a.manualScore,
            status: a.status,
            submittedAt: a.submittedAt.toISOString(),
          }))}
          current={{
            attemptNumber: attempts.length + 1,
            autoScore: submission.autoScore,
            manualScore: submission.manualScore,
            status: submission.status,
            submittedAt: submission.updatedAt.toISOString(),
          }}
        />
      </div>
    );
  }

  // 5. Not started yet: the start page.
  return startPage;
}

/**
 * What a minus-scored test's start page says: a right multiple-choice answer's
 * points and what a wrong one costs, and whether other kinds of question are
 * in the test (they are never minus-scored).
 */
function penaltyScoring(quiz: { wrongPenalty: number | null; questions: { type: string; points: number }[] }) {
  const mc = quiz.questions.filter((q) => q.type === "MULTIPLE_CHOICE");
  if (!quiz.wrongPenalty || mc.length === 0) return null;
  return { right: Math.max(...mc.map((q) => q.points)), wrong: quiz.wrongPenalty, mcOnly: mc.length < quiz.questions.length };
}

async function QuizResults({
  quiz,
  submission,
  totalPoints,
  showOptionLetters,
  backHref,
  backLabel,
  canRetake,
  retakeHref,
}: {
  quiz: {
    id: string;
    title: string;
    wrongPenalty: number | null;
    sectionRules: unknown;
    questions: {
      id: string;
      type: import("@/generated/prisma/enums").QuestionType;
      prompt: string;
      points: number;
      explanation: string;
      options: string[];
      correctAnswer: unknown;
      section: string | null;
    }[];
  };
  submission: NonNullable<Awaited<ReturnType<typeof db.submission.findUnique>>>;
  totalPoints: number;
  /** False when the student answered with shuffled options. */
  showOptionLetters: boolean;
  backHref: string;
  backLabel: string;
  canRetake: boolean;
  retakeHref: string;
}) {
  const t = await getT();
  // A submission whose stored answers don't parse shouldn't take the whole page
  // down — show the questions with nothing filled in rather than an error.
  const parsedAnswers = submissionAnswersSchema.safeParse(submission.answers);
  const answers = parsedAnswers.success ? parsedAnswers.data : [];
  const rows = quiz.questions.map((q, i) => {
    const answer = answers.find((a) => a.questionId === q.id);
    return { q, i, answer, grade: gradeForQuiz(quiz, q, answer?.response ?? null) };
  });
  const pendingCount = rows.filter((r) => r.grade.status === "PENDING_REVIEW").length;
  const correctCount = rows.filter((r) => r.grade.status === "AUTO_GRADED" && r.grade.correct).length;
  const displayScore =
    submission.status === "REVIEWED"
      ? (submission.autoScore ?? 0) + (submission.manualScore ?? 0)
      : (submission.autoScore ?? 0);
  const scorePct = totalPoints > 0 ? Math.round((displayScore / totalPoints) * 100) : 0;
  const rules = parseSectionRules(quiz.sectionRules);
  const bySection = rules
    ? sectionScores(
        rules,
        rows.map((r) => ({ section: r.q.section, points: r.q.points, earned: r.grade.earnedPoints }))
      )
    : null;
  const toReview = rows.filter((r) => !(r.grade.status === "AUTO_GRADED" && r.grade.correct));
  const correct = rows.filter((r) => r.grade.status === "AUTO_GRADED" && r.grade.correct);

  // In a minus-scored test a wrong answer costs points, so a blank one (0) is told apart from it.
  const isBlank = (q: { type: string }, grade: (typeof rows)[number]["grade"]) =>
    !!quiz.wrongPenalty && q.type === "MULTIPLE_CHOICE" && grade.status === "AUTO_GRADED" && !grade.correct && grade.earnedPoints === 0;
  const signed = (n: number) => String(n).replace("-", "−");

  const renderRow = ({ q, i, answer, grade }: (typeof rows)[number]) => (
    <div key={q.id} className="space-y-3 border-b border-line-soft px-5 py-4 last:border-b-0">
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            grade.status !== "AUTO_GRADED"
              ? submission.status === "REVIEWED"
                ? "bg-brand-soft text-brand-ink"
                : "bg-warning-soft text-warning-ink"
              : grade.correct
                ? "bg-[#e2f5e9] text-[#157a3c]"
                : isBlank(q, grade)
                  ? "bg-surface-sunken text-ink-subtle"
                  : grade.earnedPoints > 0
                  ? "bg-warning-soft text-warning-ink"
                  : "bg-danger-soft text-danger-ink"
          }`}
          aria-hidden
        >
          {grade.status === "AUTO_GRADED" ? (grade.correct ? "✓" : isBlank(q, grade) ? "–" : grade.earnedPoints > 0 ? "½" : "✕") : "…"}
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs font-semibold text-ink-subtle">{t("exam.question", { n: i + 1 })}</p>
          <div className="font-medium text-ink">
            <MathText text={q.prompt} />
          </div>
        </div>
      </div>
      <div className="space-y-2 pl-10">
        {q.type === "WORKED" ? (
          <WorkedResult correctAnswer={q.correctAnswer} response={answer?.response} reviewed={submission.status === "REVIEWED"} />
        ) : q.type === "CODE" ? (
          <CodeSubmissionView correctAnswer={q.correctAnswer} response={answer?.response} />
        ) : q.type === "FILL_BLANKS" || q.type === "ORDER_LINES" ? (
          <CodeReadingResult type={q.type} correctAnswer={q.correctAnswer} response={answer?.response} />
        ) : (
          <YourAnswer
            label={t("quizPage.yourAnswer", {
              answer: formatResponse(q.type, answer?.response, q.options, { letters: showOptionLetters, noAnswer: t("quiz.noAnswer") }),
            })}
          />
        )}
        {q.type === "MULTIPLE_CHOICE" && (
          <OptionScoresResult options={q.options} correctAnswer={q.correctAnswer} response={answer?.response} />
        )}
        <span className="inline-block text-xs font-semibold text-ink-subtle">
          {grade.status === "AUTO_GRADED"
            ? grade.correct
              ? t("quiz.correct")
              : grade.earnedPoints > 0
                ? t("quiz.partial", { earned: grade.earnedPoints, total: q.points })
                : grade.earnedPoints < 0
                  ? t("quiz.incorrectPenalty", { points: signed(grade.earnedPoints) })
                  : isBlank(q, grade)
                    ? t("quiz.blankNoPenalty")
                    : t("quiz.incorrect")
            : submission.status === "REVIEWED"
              ? t("quizPage.reviewedByTutor")
              : t("quizPage.awaitingReview")}
        </span>
        {(grade.status === "AUTO_GRADED" || submission.status === "REVIEWED") && q.explanation && (
          <p className="text-sm leading-relaxed text-ink-soft">
            <MathText text={q.explanation} />
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center gap-6 rounded-[28px] bg-brand-soft p-6 sm:p-8">
        <ScoreRing pct={scorePct} size={120} />
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-ink">{quiz.title}</p>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-ink">
            {rules?.showRaw
              ? t("results.pointsOf", { earned: displayScore, total: totalPoints })
              : t("results.correctOf", { n: correctCount, total: quiz.questions.length })}
          </h1>
          <p className="text-ink-soft">
            {submission.status === "PENDING_REVIEW"
              ? t(pendingCount > 1 ? "quizPage.provisionalPlural" : "quizPage.provisional", { n: pendingCount })
              : submission.status === "REVIEWED"
                ? `${t("quizPage.finalScore")} · ${displayScore} / ${totalPoints}`
                : `${t("quizPage.autoGraded")} · ${displayScore} / ${totalPoints}`}
          </p>
          {submission.feedback && <p className="rounded-xl bg-surface px-3 py-2 text-sm text-ink-soft">{submission.feedback}</p>}
          <div className="mt-1 flex flex-wrap gap-2.5">
            <Link href={backHref} className="inline-flex h-12 max-w-full items-center rounded-full bg-brand px-6 font-semibold text-white hover:bg-brand-hover">
              <span className="truncate">{backLabel}</span>
            </Link>
            {canRetake && (
              <Link href={retakeHref} className="inline-flex h-12 items-center rounded-full bg-surface px-6 font-semibold text-ink hover:bg-surface-muted">
                {t("quizPage.retakeQuiz")}
              </Link>
            )}
          </div>
        </div>
      </section>

      {bySection && <SectionScoresCard result={bySection} />}

      {toReview.length > 0 && (
        <section aria-labelledby="review-title" className="space-y-3">
          <h2 id="review-title" className="font-display text-lg font-bold text-ink">
            {t("results.toReview")}
          </h2>
          <div className="overflow-hidden rounded-[22px] border border-line bg-surface">{toReview.map(renderRow)}</div>
        </section>
      )}
      {correct.length > 0 && (
        <details className="group overflow-hidden rounded-[22px] border border-line bg-surface">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 font-semibold text-[#157a3c] [&::-webkit-details-marker]:hidden">
            <span className="flex-1">{t("results.correctCount", { n: correct.length })}</span>
            <span className="text-sm text-ink-subtle group-open:hidden">{t("results.show")}</span>
          </summary>
          <div className="border-t border-line-soft">{correct.map(renderRow)}</div>
        </details>
      )}
    </div>
  );
}

/**
 * "Your answer: …". A picked option that is a picture (a TIU figural item)
 * is shown as the picture, not as its `figure:` path.
 */
function YourAnswer({ label }: { label: string }) {
  const figure = /figure:\S+/.exec(label);
  if (!figure) return <p className="text-sm text-ink-soft">{label}</p>;
  return (
    <div className="flex items-center gap-2 text-sm text-ink-soft">
      <span>{label.slice(0, figure.index).replace(/[A-E]\.\s*$/, "").trim()}</span>
      <MathText text={figure[0]} />
    </div>
  );
}
