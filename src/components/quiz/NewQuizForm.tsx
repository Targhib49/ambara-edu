"use client";

import { useActionState, useState } from "react";
import type { QuizStyle } from "@/generated/prisma/enums";
import { createQuiz, type CreateQuizState } from "@/lib/actions/quizzes";
import { QuizPlacementFields } from "@/components/quiz/QuizPlacementFields";
import { QuizStyleField } from "@/components/quiz/QuizStyleField";
import { useSlideOver } from "@/components/ui/SlideOver";
import { btnPrimary, btnSecondary, hintCls, inputCls, labelCls } from "@/components/ui/styles";
import { useT } from "@/lib/i18n/client";
import type { PlacementCourse } from "@/lib/courses/placement";

/**
 * Lives in the "New quiz" panel. Only what's needed to place the quiz — the
 * questions, time limit and attempts are set on the quiz's own page, which this
 * opens straight after.
 */
export function NewQuizForm({
  tree,
  defaultCourseId,
  defaultChapterId,
  defaultLessonId,
  defaultStyle = "CLASSIC",
}: {
  tree: PlacementCourse[];
  defaultCourseId?: string;
  defaultChapterId?: string;
  defaultLessonId?: string;
  /** Which style the picker starts on, e.g. the after-lesson slot being filled. */
  defaultStyle?: QuizStyle;
}) {
  const t = useT();
  const panel = useSlideOver();
  const [style, setStyle] = useState<QuizStyle>(defaultStyle);
  const [state, formAction, pending] = useActionState<CreateQuizState, FormData>(createQuiz, {});

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label className={labelCls} htmlFor="quiz-title">
          {t("courseEditor.title")}
        </label>
        <input id="quiz-title" name="title" required placeholder={t("newQuiz.titlePlaceholder")} className={inputCls} />
      </div>

      <QuizPlacementFields tree={tree} defaultCourseId={defaultCourseId} defaultChapterId={defaultChapterId} defaultLessonId={defaultLessonId} />

      <QuizStyleField value={style} onChange={setStyle} />

      <p className={hintCls}>{t("newQuiz.hint")}</p>
      {state.error && <p className="rounded-md bg-danger-wash px-3 py-2 text-sm text-danger-ink">{state.error}</p>}

      <div className="flex justify-end gap-2 border-t border-line-soft pt-4">
        {panel && (
          <button type="button" onClick={panel.close} className={btnSecondary}>
            {t("action.cancel")}
          </button>
        )}
        <button disabled={pending} className={btnPrimary}>
          {pending ? t("action.creating") : style === "DRILL" ? t("drill.createCta") : t("newQuiz.create")}
        </button>
      </div>
    </form>
  );
}
