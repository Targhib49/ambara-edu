import { notFound } from "next/navigation";
import { MathText } from "@/components/quiz/MathText";
import { getT } from "@/lib/i18n/server";
import { db } from "@/lib/db";
import { gradeForQuiz, gradeQuestion } from "@/lib/quiz/grading";
import { formatCorrectAnswer, formatResponse } from "@/lib/quiz/format";
import { CodeReadingResult } from "@/components/quiz/CodeReadingResult";
import { submissionAnswersSchema } from "@/lib/quiz/schema";
import { CodeSubmissionView } from "@/components/quiz/CodeSubmissionView";
import { WorkedReview } from "@/components/quiz/WorkedReview";
import { ReviewForm } from "./ReviewForm";
import { ReopenForm } from "./ReopenForm";
import { nowMs } from "@/lib/sessions/format";
import { isTimedQuiz } from "@/lib/quiz/styles";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectFilesViewer } from "@/components/projects/ProjectFilesViewer";
import { ProjectReviewForm } from "./ProjectReviewForm";
import { answerKey, loadSteps } from "@/lib/projects/progress";
import { projectStepResponseSchema } from "@/lib/projects/schema";
import { requireUuids } from "@/lib/params";

export default async function SubmissionReviewPage({
  params,
}: {
  params: Promise<{ quizId: string; submissionId: string }>;
}) {
  const t = await getT();
  const { quizId, submissionId } = await params;
  requireUuids(quizId, submissionId);
  const submission = await db.submission.findUnique({
    where: { id: submissionId },
    include: {
      student: { select: { name: true } },
      quiz: { include: { questions: { orderBy: { order: "asc" } } } },
    },
  });
  if (!submission || submission.quizId !== quizId) notFound();

  // Same tolerance as the student's results view: a submission whose stored
  // answers don't parse shows as unanswered rather than failing the page.
  const parsedAnswers = submissionAnswersSchema.safeParse(submission.answers);
  const answers = parsedAnswers.success ? parsedAnswers.data : [];
  const totalPoints = submission.quiz.questions.reduce((n, q) => n + q.points, 0);

  const crumbs = [
    { label: t("nav.home"), href: "/tutor" },
    { label: t("nav.quizzes"), href: "/tutor/quizzes" },
    { label: submission.quiz.title, href: `/tutor/quizzes/${quizId}` },
    { label: t("submissionPage.title", { name: submission.student.name }) },
  ];

  if (submission.quiz.style === "PROJECT") {
    // A project is reviewed by its code and by how each step went, not by
    // question answers; its files live on the student's progress.
    const progress = await db.projectProgress.findUnique({
      where: { studentId_quizId: { studentId: submission.studentId, quizId } },
    });
    const files = (progress?.files ?? {}) as Record<string, string>;
    const steps = loadSteps(submission.quiz.questions).map((s) => {
      const answer = answers.find((a) => a.questionId === s.id);
      const response = projectStepResponseSchema.safeParse(answer?.response);
      const grade = gradeQuestion({ type: "PROJECT_STEP", points: s.points, correctAnswer: s.step }, answer?.response ?? null);
      return { ...s, failedChecks: response.success ? response.data.failedChecks : 0, earned: grade.earnedPoints };
    });
    // The finished program from the answer key, to read the student's against.
    const finalKey = answerKey(submission.quiz.projectFiles, loadSteps(submission.quiz.questions)).at(-1) ?? null;
    const autoScore = submission.autoScore ?? 0;
    const currentScore =
      submission.status === "REVIEWED" ? Math.round((autoScore + (submission.manualScore ?? 0)) * 100) / 100 : autoScore;

    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-2 text-2xl font-semibold">{t("submissionPage.title", { name: submission.student.name })}</h1>
          <p className="mt-1 text-sm text-ink-subtle">
            {t("projectReview.meta", { steps: steps.length, total: totalPoints })}
          </p>
        </div>

        <section className="overflow-hidden rounded-xl border border-line bg-surface">
          <table className="w-full text-sm">
            <thead className="bg-surface-muted text-left text-xs text-ink-subtle">
              <tr>
                <th className="px-4 py-2 font-medium">{t("projectReview.step")}</th>
                <th className="px-4 py-2 text-right font-medium">{t("projectReview.failedChecks")}</th>
                <th className="px-4 py-2 text-right font-medium">{t("projectReview.earned")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              {steps.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2.5">
                    <span className="block text-xs text-ink-faint">{s.step.stage}</span>
                    <span className="text-ink">{s.step.title}</span>
                  </td>
                  <td className={`px-4 py-2.5 text-right tabular-nums ${s.failedChecks > 0 ? "text-warning-ink" : "text-ink-subtle"}`}>
                    {s.failedChecks}
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-ink">
                    {s.earned} / {s.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="space-y-2">
          <h2 className="font-medium">{t("projectReview.files")}</h2>
          {Object.keys(files).length > 0 ? (
            <ProjectFilesViewer files={files} />
          ) : (
            <p className="text-sm text-ink-subtle">{t("projectReview.noFiles")}</p>
          )}
        </section>

        {finalKey && (
          <details className="group space-y-2">
            <summary className="cursor-pointer font-medium text-brand-ink hover:underline">{t("projectKey.final")}</summary>
            <div className="pt-2">
              <ProjectFilesViewer files={finalKey.files} />
            </div>
          </details>
        )}

        <ProjectReviewForm
          submissionId={submission.id}
          autoScore={autoScore}
          currentScore={currentScore}
          totalPoints={totalPoints}
          feedback={submission.feedback}
          reviewed={submission.status === "REVIEWED"}
        />
      </div>
    );
  }

  // A timed test can be reopened for the student with the time that was left.
  const timed = isTimedQuiz(submission.quiz) && submission.quiz.timeLimitMinutes ? submission.quiz.timeLimitMinutes : null;
  const openSession = timed
    ? await db.timedQuizSession.findUnique({
        where: { studentId_quizId: { studentId: submission.studentId, quizId } },
      })
    : null;
  const reopenedMinutesLeft =
    timed && openSession?.resumesSubmission
      ? Math.max(0, Math.ceil((openSession.startedAt.getTime() + timed * 60_000 - nowMs()) / 60_000))
      : null;

  const rows = submission.quiz.questions.map((q) => {
    const answer = answers.find((a) => a.questionId === q.id);
    const grade = gradeForQuiz(submission.quiz, q, answer?.response ?? null);
    return {
      question: q,
      response: answer?.response,
      grade,
    };
  });

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <div>
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-2 text-2xl font-semibold">{t("submissionPage.title", { name: submission.student.name })}</h1>
      </div>

      <div className="space-y-4">
        {rows.map(({ question, response, grade }, i) => (
          <div key={question.id} className="rounded-xl border border-line bg-surface p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">
              {t(question.points === 1 ? "quizPage.questionLabel" : "quizPage.questionLabelPlural", { i: i + 1, p: question.points })}
            </p>
            <p className="mt-1 text-sm text-ink"><MathText text={question.prompt} /></p>

            {question.type === "WORKED" ? (
              <WorkedReview
                correctAnswer={question.correctAnswer}
                response={response}
                points={question.points}
                autoAwarded={grade.earnedPoints}
              />
            ) : question.type === "CODE" ? (
              <div className="mt-3">
                <CodeSubmissionView correctAnswer={question.correctAnswer} response={response} />
                {grade.earnedPoints > 0 && (
                  <p className="mt-1.5 text-xs text-ink-subtle">
                    {t("submissionPage.codeAutoScore", { earned: grade.earnedPoints, points: question.points })}
                  </p>
                )}
              </div>
            ) : question.type === "FILL_BLANKS" || question.type === "ORDER_LINES" ? (
              <div className="mt-3">
                <CodeReadingResult type={question.type} correctAnswer={question.correctAnswer} response={response} withKey />
              </div>
            ) : (
              <div className="mt-3 space-y-1 text-sm">
                <p>
                  <span className="text-ink-subtle">{t("review.answer")}</span>
                  {formatResponse(question.type, response, question.options, { noAnswer: t("quiz.noAnswer") })}
                </p>
                <p>
                  <span className="text-ink-subtle">{t("review.correctAnswer")}</span>
                  {formatCorrectAnswer(question.type, question.correctAnswer, question.options)}
                </p>
              </div>
            )}

            <div className="mt-3">
              {grade.status === "AUTO_GRADED" ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    grade.correct
                      ? "bg-success-soft text-success-ink"
                      : grade.earnedPoints > 0
                        ? "bg-warning-soft text-warning-ink"
                        : "bg-danger-soft text-danger-ink"
                  }`}
                >
                  {t("review.autoGradedVerdict", {
                    verdict: grade.correct
                      ? t("quiz.correct")
                      : grade.earnedPoints > 0
                        ? t("quiz.partial", { earned: grade.earnedPoints, total: question.points })
                        : grade.earnedPoints < 0
                          ? t("quiz.incorrectPenalty", { points: String(grade.earnedPoints).replace("-", "−") })
                          : t("quiz.incorrect"),
                  })}
                </span>
              ) : submission.status === "REVIEWED" ? (
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-brand-ink">
                  {t("submission.REVIEWED")}
                </span>
              ) : (
                <span className="rounded-full bg-warning-soft px-2 py-0.5 text-xs font-medium text-warning-ink">
                  {t("reviewForm.needsReview")}
                </span>
              )}
            </div>

            {question.explanation && (
              <p className="mt-2 text-xs text-ink-subtle">{t("submissionPage.explanation", { text: question.explanation })}</p>
            )}
          </div>
        ))}
      </div>

      {timed && (
        <ReopenForm
          submissionId={submission.id}
          timeLimitMinutes={timed}
          timeUsedSeconds={submission.timeUsedSeconds}
          reopenedMinutesLeft={reopenedMinutesLeft}
          otherAttemptInProgress={!!openSession && !openSession.resumesSubmission}
        />
      )}

      <ReviewForm
        submissionId={submission.id}
        autoScore={submission.autoScore ?? 0}
        totalPoints={totalPoints}
        manualScore={submission.manualScore}
        feedback={submission.feedback}
        status={submission.status}
      />
    </div>
  );
}
