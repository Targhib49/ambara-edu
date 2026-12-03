import Link from "next/link";
import { DRILL_SKILLS, parseDrillSkill } from "@/lib/drills/registry";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { renameLesson, setLessonStatus } from "@/lib/actions/lessons";
import { addBlock, addFileBlock, deleteBlock, moveBlock } from "@/lib/actions/blocks";
import { BlockRenderer } from "@/components/blocks/renderers";
import { BlockEditor } from "@/components/blocks/editors";
import { toAnyBlock } from "@/lib/blocks/schema";
import { guidedCodeSchema } from "@/lib/blocks/guided";
import type { BlockType } from "@/generated/prisma/enums";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { NewQuizForm } from "@/components/quiz/NewQuizForm";
import { btnPrimary, btnSecondary, btnSmall } from "@/components/ui/styles";
import { QuizStyleChip } from "@/components/quiz/QuizStyleField";
import { getT } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import { requireUuids } from "@/lib/params";


const BLOCK_LABEL_KEYS = {
  MARKDOWN: "blockType.MARKDOWN",
  EQUATION: "blockType.EQUATION",
  CODE_SNIPPET: "blockType.CODE_SNIPPET",
  FILE_ATTACHMENT: "blockType.FILE_ATTACHMENT",
  CODE_EDITOR: "blockType.CODE_EDITOR",
  VISUALIZATION: "blockType.VISUALIZATION",
  VIDEO_EMBED: "blockType.VIDEO_EMBED",
  GUIDED_CODE: "blockType.GUIDED_CODE",
} as const satisfies Record<string, MessageKey>;

/** A short name for a block in the outline: its first line, file or caption. */
function blockSummary(type: BlockType, data: unknown): string {
  const d = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const firstLine = (v: string) => v.split("\n").map((l) => l.replace(/^[#>*\-\s]+/, "").trim()).find(Boolean) ?? "";
  const pick =
    type === "MARKDOWN"
      ? firstLine(str(d.markdown))
      : type === "EQUATION"
        ? str(d.latex)
        : type === "CODE_SNIPPET" || type === "CODE_EDITOR"
          ? str(d.language) || (type === "CODE_EDITOR" ? "python" : "")
          : type === "FILE_ATTACHMENT"
            ? str(d.fileName)
            : type === "VIDEO_EMBED"
              ? str(d.caption) || str(d.url)
              : type === "VISUALIZATION"
                ? str(d.component).replaceAll("_", " ")
                : type === "GUIDED_CODE"
                  ? str(d.title)
                  : "";
  return pick.length > 42 ? `${pick.slice(0, 40)}…` : pick;
}

export default async function LessonEditorPage({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
  searchParams: Promise<{ block?: string }>;
}) {
  const { courseId, lessonId } = await params;
  const { block: requestedBlock } = await searchParams;
  requireUuids(courseId, lessonId);
  const t = await getT();
  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    include: {
      chapter: { select: { title: true, courseId: true, course: { select: { title: true } } } },
      blocks: { orderBy: { order: "asc" } },
      quizzes: {
        select: {
          id: true,
          title: true,
          status: true,
          style: true,
          drillSkill: true,
          timeLimitMinutes: true,
          maxAttempts: true,
          _count: { select: { questions: true } },
          questions: { select: { hints: true, points: true } },
          submissions: { where: { status: { not: "PENDING_REVIEW" } }, select: { status: true, autoScore: true, manualScore: true } },
          practiceProgress: { where: { completedAt: { not: null } }, select: { studentId: true } },
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });
  if (!lesson || lesson.chapter.courseId !== courseId) notFound();

  // This course's outline, so "Add quiz" starts on this lesson.
  const [outline, enrolled, opened, finished] = await Promise.all([
    db.chapter.findMany({
      where: { courseId },
      orderBy: { order: "asc" },
      select: { id: true, title: true, lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } } },
    }),
    db.enrollment.count({ where: { courseId } }),
    db.lessonProgress.count({ where: { lessonId } }),
    db.lessonProgress.count({ where: { lessonId, completedAt: { not: null } } }),
  ]);
  const tree = [{ id: courseId, title: lesson.chapter.course.title, archived: false, chapters: outline }];
  const base = `/tutor/courses/${courseId}/lessons/${lesson.id}`;
  const selected = lesson.blocks.find((b) => b.id === requestedBlock) ?? lesson.blocks[0];
  const selectedIndex = selected ? lesson.blocks.indexOf(selected) : -1;
  const panel = "rounded-[20px] border border-line bg-surface";

  const avgOf = (subs: { status: string; autoScore: number | null; manualScore: number | null }[], possible: number) => {
    if (!subs.length || possible === 0) return null;
    const pcts = subs.map((x) => (((x.autoScore ?? 0) + (x.status === "REVIEWED" ? (x.manualScore ?? 0) : 0)) / possible) * 100);
    return Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <Breadcrumbs
        items={[
          { label: t("nav.courses"), href: "/tutor/courses" },
          { label: lesson.chapter.course.title, href: `/tutor/courses/${courseId}` },
          { label: lesson.chapter.title },
          { label: lesson.title },
        ]}
      />
      <header className="flex flex-wrap items-center gap-3">
        <form action={renameLesson.bind(null, lesson.id)} className="flex min-w-0 flex-[1_1_360px] items-center gap-2">
          <label htmlFor="lesson-title" className="sr-only">
            {t("lessonEditor.rename")}
          </label>
          <input
            id="lesson-title"
            name="title"
            defaultValue={lesson.title}
            required
            className="h-12 min-w-0 flex-1 rounded-control border border-transparent bg-transparent px-3 font-display text-xl font-extrabold text-ink hover:border-line sm:text-2xl focus:border-focus focus:bg-surface focus:outline-none"
          />
          <SubmitButton pendingLabel={t("lessonEditor.renaming")} className={btnSmall}>
            {t("lessonEditor.rename")}
          </SubmitButton>
        </form>
        <span
          className={`inline-flex h-[26px] items-center rounded-full px-2.5 text-xs font-bold ${
            lesson.status === "PUBLISHED" ? "bg-success-soft text-success-ink" : "bg-warning-soft text-warning-ink"
          }`}
        >
          {lesson.status === "PUBLISHED" ? t("courseStatus.PUBLISHED") : t("status.draft")}
        </span>
        <form action={setLessonStatus.bind(null, lesson.id, lesson.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED")}>
          <SubmitButton pendingLabel={t("lessonEditor.updating")} className={lesson.status === "PUBLISHED" ? btnSecondary : btnPrimary}>
            {lesson.status === "PUBLISHED" ? t("lessonEditor.unpublish") : t("lessonEditor.publish")}
          </SubmitButton>
        </form>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[240px_minmax(0,1fr)] 2xl:grid-cols-[240px_minmax(0,1fr)_300px]">
        {/* Block outline */}
        <aside className={`${panel} flex flex-col gap-1.5 p-3.5 lg:sticky lg:top-4`}>
          <span className="px-1.5 py-1 text-xs font-bold uppercase tracking-[0.06em] text-ink-subtle">{t("lessonEditor.contents")}</span>
          {lesson.blocks.length === 0 && <p className="px-1.5 text-sm text-ink-subtle">{t("lessonEditor.noContent")}</p>}
          {lesson.blocks.map((block) => {
            const on = block.id === selected?.id;
            const summary = blockSummary(block.type, block.data);
            return (
              <Link
                key={block.id}
                href={`${base}?block=${block.id}`}
                scroll={false}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-11 items-center gap-2.5 rounded-[11px] px-2.5 py-1.5 text-sm ${on ? "bg-brand-soft font-semibold text-brand-ink" : "text-ink hover:bg-surface-muted"}`}
              >
                <span aria-hidden className={on ? "text-brand-ink" : "text-ink-faint"}>
                  ⋮⋮
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{t(BLOCK_LABEL_KEYS[block.type])}</span>
                  {summary && <span className={`block truncate text-xs font-normal ${on ? "text-brand-ink/80" : "text-ink-subtle"}`}>{summary}</span>}
                </span>
              </Link>
            );
          })}
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 border-t border-line-soft pt-2.5">
            <span className="col-span-2 text-xs text-ink-subtle">{t("lessonEditor.addBlockShort")}</span>
            {(["MARKDOWN", "EQUATION", "CODE_SNIPPET", "VIDEO_EMBED", "CODE_EDITOR", "VISUALIZATION"] as const).map((type) => (
              <form key={type} action={addBlock.bind(null, lesson.id, type)}>
                <SubmitButton
                  pendingLabel="…"
                  className="h-9 w-full truncate rounded-[9px] border border-dashed border-line-strong bg-surface px-2 text-[13px] text-ink-soft hover:border-brand-line hover:text-brand-ink disabled:opacity-50"
                >
                  {t(BLOCK_LABEL_KEYS[type])}
                </SubmitButton>
              </form>
            ))}
            <form action={addFileBlock.bind(null, lesson.id)} className="col-span-2 flex flex-col gap-1.5 rounded-[9px] border border-dashed border-line-strong p-2">
              <input type="file" name="file" required multiple aria-label={t("lessonEditor.uploadFile")} className="w-full text-xs" />
              <SubmitButton pendingLabel={t("action.uploading")} className={`${btnSmall} justify-center`}>
                + {t("blockType.FILE_ATTACHMENT")}
              </SubmitButton>
            </form>
          </div>
        </aside>

        {/* Selected block */}
        <section className={`${panel} flex min-w-0 flex-col gap-4 p-5 sm:p-6`}>
          {selected ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="min-w-0 flex-1 truncate font-display text-[17px] font-bold text-ink">
                  {t(BLOCK_LABEL_KEYS[selected.type])}
                  {blockSummary(selected.type, selected.data) && (
                    <span className="font-normal text-ink-muted"> · {blockSummary(selected.type, selected.data)}</span>
                  )}
                </h2>
                <form action={moveBlock.bind(null, selected.id, "up")}>
                  <SubmitButton pendingLabel="" className={btnSmall} disabled={selectedIndex === 0} title={t("lessonEditor.moveUp")}>
                    ↑
                  </SubmitButton>
                </form>
                <form action={moveBlock.bind(null, selected.id, "down")}>
                  <SubmitButton pendingLabel="" className={btnSmall} disabled={selectedIndex === lesson.blocks.length - 1} title={t("lessonEditor.moveDown")}>
                    ↓
                  </SubmitButton>
                </form>
                <form action={deleteBlock.bind(null, selected.id)}>
                  <ConfirmButton message={t("lessonEditor.deleteBlockConfirm")} className={`${btnSmall} border-danger-line text-danger hover:bg-danger-wash`}>
                    {t("lessonEditor.deleteBlock")}
                  </ConfirmButton>
                </form>
              </div>
              {/* Keyed so switching blocks starts the editor fresh. */}
              <div key={selected.id} className="space-y-4">
                <SafeBlockEditor block={selected} />
                {selected.type === "GUIDED_CODE" && <GuidedProgressList blockId={selected.id} data={selected.data} />}
              </div>
              <div className="rounded-2xl bg-surface-muted p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-faint">{t("lessonEditor.previewSaved")}</p>
                <BlockRenderer block={selected} />
              </div>
            </>
          ) : (
            <p className="text-sm text-ink-subtle">{t("lessonEditor.pickBlock")}</p>
          )}
        </section>

        {/* After the lesson */}
        <aside className="grid grid-cols-[minmax(0,1fr)] items-start gap-3 lg:col-span-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] 2xl:col-span-1 2xl:grid-cols-[minmax(0,1fr)]">
          <section className={`${panel} flex flex-col gap-2.5 p-[18px]`}>
            <h2 className="font-display text-base font-bold text-ink">{t("lessonEditor.afterLesson")}</h2>
            {(["WARMUP", "CHECK"] as const).map((slot, si) => {
              const q = lesson.quizzes.find((x) => x.style === slot);
              if (!q) {
                return (
                  <SlideOverButton
                    key={slot}
                    variant="slot"
                    label={`+ ${t(slot === "WARMUP" ? "quizStyle.WARMUP" : "quizStyle.CHECK")}`}
                    title={t(slot === "WARMUP" ? "courseEditor.addWarmup" : "courseEditor.addCheck")}
                    description={lesson.title}
                  >
                    <NewQuizForm tree={tree} defaultCourseId={courseId} defaultChapterId={lesson.chapterId} defaultLessonId={lesson.id} defaultStyle={slot} />
                  </SlideOverButton>
                );
              }
              const hintless = q.questions.filter((x) => x.hints.length === 0).length;
              const possible = q.questions.reduce((n, x) => n + x.points, 0);
              const avg = avgOf(q.submissions, possible);
              return (
                <Link
                  key={slot}
                  href={`/tutor/quizzes/${q.id}`}
                  className={`flex flex-col gap-0.5 rounded-[14px] p-3 text-sm hover:brightness-[0.97] ${slot === "WARMUP" ? "bg-brand-soft" : "bg-surface-sunken"}`}
                >
                  <span className={`text-xs font-bold ${slot === "WARMUP" ? "text-brand-ink" : "text-ink"}`}>
                    {si + 1} · {t(slot === "WARMUP" ? "quizStyle.WARMUP" : "quizStyle.CHECK")}
                    {q.status === "DRAFT" && <span className="ml-1.5 text-warning-ink">· {t("status.draft")}</span>}
                  </span>
                  <span className="text-ink">
                    {t(q._count.questions === 1 ? "count.question" : "count.questions", { n: q._count.questions })}
                    {slot === "WARMUP"
                      ? ` · ${t("quizDetail.hinted", { n: q._count.questions - hintless })}`
                      : [
                          q.timeLimitMinutes ? t("count.minutes", { n: q.timeLimitMinutes }) : null,
                          q.maxAttempts ? t("lessonEditor.attempts", { n: q.maxAttempts }) : null,
                        ]
                          .filter(Boolean)
                          .map((x) => ` · ${x}`)
                          .join("")}
                  </span>
                  {slot === "WARMUP" ? (
                    hintless > 0 ? (
                      <span className="text-xs text-warning-ink">{t("quizDetail.readyHints", { n: hintless })}</span>
                    ) : (
                      <span className="text-xs text-ink-muted">{t("lessonEditor.warmupDone", { n: q.practiceProgress.length })}</span>
                    )
                  ) : (
                    <span className="text-xs text-ink-muted">
                      {avg === null
                        ? t("lessonEditor.checkTaken", { n: q.submissions.length })
                        : t("lessonEditor.checkStats", { n: q.submissions.length, avg })}
                    </span>
                  )}
                </Link>
              );
            })}
            {lesson.quizzes
              .filter((q) => q.style !== "WARMUP" && q.style !== "CHECK")
              .map((quiz) => (
                <Link key={quiz.id} href={`/tutor/quizzes/${quiz.id}`} className="flex items-center gap-2 rounded-[12px] px-2 py-2 text-sm hover:bg-surface-muted">
                  <span className="min-w-0 flex-1 truncate text-ink">{quiz.title}</span>
                  <QuizStyleChip style={quiz.style} />
                  {quiz.style === "DRILL" ? (
                    <span className="text-xs text-ink-subtle">{t(DRILL_SKILLS[parseDrillSkill(quiz.drillSkill)].labelKey)}</span>
                  ) : null}
                </Link>
              ))}
            <SlideOverButton variant="small" icon="none" label={t("lessonEditor.otherQuiz")} title={t("lessonEditor.addQuizTitle")} description={lesson.title}>
              <NewQuizForm tree={tree} defaultCourseId={courseId} defaultChapterId={lesson.chapterId} defaultLessonId={lesson.id} />
            </SlideOverButton>
          </section>
          <section className={`${panel} flex flex-col gap-1.5 p-[18px]`}>
            <h2 className="font-display text-base font-bold text-ink">{t("lessonEditor.studentsTitle")}</h2>
            <span className="text-sm text-ink-soft">{t("lessonEditor.studentsMeta", { n: enrolled, o: opened, c: finished })}</span>
          </section>
        </aside>
      </div>
    </div>
  );
}

/**
 * `toAnyBlock` throws on a payload this build's Zod schemas don't recognise —
 * which happens whenever the DB holds a block type or visualization component
 * newer than the running code (a not-yet-deployed feature, or a rollback).
 * Unguarded, that throw takes down the whole editor page rather than the one
 * block, so the tutor can't even reach the Delete button to fix it.
 */
async function SafeBlockEditor({ block }: { block: { id: string; type: BlockType; data: unknown } }) {
  const t = await getT();
  let parsed;
  try {
    parsed = toAnyBlock(block);
  } catch {
    return (
      <div className="rounded-lg border border-warning-line bg-warning-wash p-4 text-sm text-warning-ink">
        <p className="font-medium">{t("lessonEditor.blockUneditable")}</p>
        <p className="mt-1 text-xs">
          {t("lessonEditor.blockUneditableHint1")} <code>{block.type}</code>{" "}
          {t("lessonEditor.blockUneditableHint2")}
        </p>
      </div>
    );
  }
  return <BlockEditor block={parsed} />;
}

/** How far each student has got through a guided exercise, furthest first. */
async function GuidedProgressList({ blockId, data }: { blockId: string; data: unknown }) {
  const t = await getT();
  const parsed = guidedCodeSchema.safeParse(data);
  if (!parsed.success) return null;
  const total = parsed.data.steps.length;
  const rows = await db.guidedCodeProgress.findMany({
    where: { blockId },
    orderBy: [{ passedSteps: "desc" }, { updatedAt: "desc" }],
    select: { passedSteps: true, completedAt: true, updatedAt: true, student: { select: { id: true, name: true } } },
  });
  return (
    <div className="rounded-lg border border-line">
      <p className="border-b border-line-soft px-3 py-2 text-xs font-medium uppercase tracking-wide text-ink-faint">{t("guided.studentsTitle")}</p>
      {rows.length === 0 ? (
        <p className="px-3 py-2 text-xs text-ink-subtle">{t("guided.noStudents")}</p>
      ) : (
        <ul className="divide-y divide-line-soft">
          {rows.map((row) => (
            <li key={row.student.id} className="flex items-center gap-2 px-3 py-2 text-sm">
              <Link href={`/tutor/students/${row.student.id}`} className="min-w-0 flex-1 truncate text-ink hover:text-brand-ink">
                {row.student.name}
              </Link>
              <span className="text-xs tabular-nums text-ink-subtle">{t("guided.progress", { n: Math.min(row.passedSteps, total), total })}</span>
              {row.completedAt && (
                <span className="rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-medium text-success-ink">{t("guided.studentDone")}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
