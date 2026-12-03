import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { btnDanger, btnSecondary, btnSmall } from "@/components/ui/styles";
import { getLanguage, getT } from "@/lib/i18n/server";
import { formatIDR } from "@/lib/billing/money";
import { dateLabel } from "@/lib/billing/period";
import { deleteSyllabus, updateSyllabus } from "@/lib/actions/syllabi";
import { syllabusSteps } from "@/lib/syllabus/access";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { AddCourseForm, NewSyllabusForm, RequestRow, SyllabusCourseRow, SyllabusSettingsForm } from "./syllabi-ui";

const panel = "rounded-[20px] border border-line bg-surface";

/**
 * The syllabi screen: the list on the left, the selected one's chain of
 * courses in the middle, and who is on it and how they get in on the right.
 * Both /tutor/syllabi (first one selected) and /tutor/syllabi/[id] use it.
 */
export async function SyllabusWorkspace({ selectedId }: { selectedId?: string }) {
  const t = await getT();
  const language = await getLanguage();

  const [syllabi, requests] = await Promise.all([
    db.syllabus.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        courses: { orderBy: { order: "asc" }, include: { course: { select: { id: true, title: true } } } },
        enrollments: { select: { studentId: true } },
      },
    }),
    db.syllabusRequest.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "asc" },
      include: { student: { select: { name: true } }, syllabus: { select: { title: true, price: true } } },
    }),
  ]);
  const selected = selectedId ? syllabi.find((s) => s.id === selectedId) : syllabi[0];
  const studentsOf = (s: (typeof syllabi)[number]) => [...new Set(s.enrollments.map((e) => e.studentId))];
  const statusLabel = (status: string) =>
    t(status === "PUBLISHED" ? "status.published" : status === "DRAFT" ? "status.draft" : "courseStatus.ARCHIVED");

  // The builder's data: courses that could still be added, and each student's place on the path.
  let addable: { value: string; label: string; hint?: string }[] = [];
  let students: { id: string; name: string; at: string; behind: boolean }[] = [];
  if (selected) {
    const inIt = new Set(selected.courses.map((c) => c.courseId));
    addable = (
      await db.course.findMany({ where: { status: { not: "ARCHIVED" } }, orderBy: { title: "asc" }, select: { id: true, title: true, status: true } })
    )
      .filter((c) => !inIt.has(c.id))
      .map((c) => ({ value: c.id, label: c.title, hint: c.status === "DRAFT" ? t("status.draft") : undefined }));

    const ids = studentsOf(selected).slice(0, 10);
    const people = await db.user.findMany({ where: { id: { in: ids } }, select: { id: true, name: true }, orderBy: { name: "asc" } });
    students = await Promise.all(
      people.map(async (p) => {
        const steps = await syllabusSteps(p.id, selected.id);
        const current = steps.findIndex((s) => !s.passed);
        if (current === -1) return { id: p.id, name: p.name, at: t("syllabus.studentDone"), behind: false };
        const step = steps[current];
        return {
          id: p.id,
          name: p.name,
          at: t("syllabus.studentAt", { n: current + 1, pct: Math.round(step.score.pct) }),
          // Started on it, but below the mark it needs.
          behind: step.score.submitted > 0 && step.score.pct < step.passScore,
        };
      })
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader
        crumbs={[{ label: t("nav.home"), href: "/tutor" }, { label: t("syllabus.title") }]}
        title={t("syllabus.title")}
        meta={t("syllabus.subtitle")}
        actions={
          <SlideOverButton label={t("syllabus.new")} title={t("syllabus.new")}>
            <NewSyllabusForm />
          </SlideOverButton>
        }
      />

      {requests.length > 0 && (
        <section className={`${panel} overflow-hidden`}>
          <h2 className="border-b border-line-soft px-5 py-3 font-display text-base font-bold text-ink">
            {t("syllabus.requests")} · {requests.length}
          </h2>
          <ul className="divide-y divide-line-soft">
            {requests.map((r) => (
              <RequestRow
                key={r.id}
                requestId={r.id}
                studentName={r.student.name}
                syllabusTitle={r.syllabus.title}
                message={r.message}
                price={r.syllabus.price}
                createdLabel={dateLabel(r.createdAt, language)}
              />
            ))}
          </ul>
        </section>
      )}

      {syllabi.length === 0 || !selected ? (
        <p className={`${panel} p-8 text-center text-sm text-ink-subtle`}>{t("syllabus.noneYet")}</p>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_280px]">
          {/* The list */}
          <nav aria-label={t("syllabus.list")} className={`${panel} flex flex-col gap-1 p-2.5`}>
            {syllabi.map((s) => {
              const on = s.id === selected.id;
              const meta = [
                t("syllabus.courseCount", { n: s.courses.length }),
                s.status !== "PUBLISHED"
                  ? statusLabel(s.status).toLowerCase()
                  : s.access === "OPEN"
                    ? t("syllabus.access.OPEN").toLowerCase()
                    : s.price > 0
                      ? formatIDR(s.price, language)
                      : t("syllabus.access.REQUEST").toLowerCase(),
                t("syllabus.studentsIn", { n: studentsOf(s).length }),
              ].join(" · ");
              return (
                <Link
                  key={s.id}
                  href={`/tutor/syllabi/${s.id}`}
                  scroll={false}
                  aria-current={on ? "page" : undefined}
                  className={`flex flex-col gap-0.5 rounded-[12px] px-3 py-2.5 ${on ? "bg-brand-soft" : "hover:bg-surface-muted"}`}
                >
                  <span className={`truncate text-sm font-semibold ${on ? "text-brand-ink" : "text-ink"}`}>{s.title}</span>
                  <span className={`truncate text-xs ${on ? "text-brand-ink/80" : "text-ink-subtle"}`}>{meta}</span>
                </Link>
              );
            })}
          </nav>

          {/* The chain of courses */}
          <section className={`${panel} flex min-w-0 flex-col gap-4 p-5 sm:p-6`}>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="min-w-0 flex-1 font-display text-xl font-extrabold text-ink">{selected.title}</h2>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                  selected.status === "PUBLISHED" ? "bg-success-soft text-success-ink" : "bg-warning-soft text-warning-ink"
                }`}
              >
                {statusLabel(selected.status)}
              </span>
              <SlideOverButton key={selected.id} variant="small" icon="none" label={t("syllabus.edit")} title={t("syllabus.settings")} description={selected.title}>
                <SyllabusSettingsForm
                  id={selected.id}
                  title={selected.title}
                  description={selected.description}
                  access={selected.access}
                  status={selected.status}
                  price={selected.price}
                />
              </SlideOverButton>
            </div>
            {selected.description && <p className="-mt-2 text-sm text-ink-muted">{selected.description}</p>}

            {selected.courses.length === 0 ? (
              <p className="rounded-2xl bg-surface-muted p-6 text-center text-sm text-ink-subtle">{t("syllabus.noCourses")}</p>
            ) : (
              <ol className="flex flex-col">
                {selected.courses.map((row, i) => (
                  <SyllabusCourseRow
                    key={row.id}
                    id={row.id}
                    title={row.course.title}
                    previousTitle={i > 0 ? selected.courses[i - 1].course.title : null}
                    index={i}
                    count={selected.courses.length}
                    passScore={row.passScore}
                    requiresPrevious={row.requiresPrevious}
                  />
                ))}
              </ol>
            )}
            <SlideOverButton key={`add-${selected.id}`} variant="slot" label={t("syllabus.addCourseSearch")} title={t("syllabus.addCourse")} description={selected.title}>
              <AddCourseForm syllabusId={selected.id} courses={addable} />
            </SlideOverButton>
            <p className="text-xs text-ink-subtle">
              {t("syllabus.builderHint")} {t("syllabus.scoreNote")}
            </p>
          </section>

          {/* Who's on it, and how they get in */}
          <aside className="grid grid-cols-[minmax(0,1fr)] items-start gap-3 lg:col-span-2 lg:grid-cols-2 xl:col-span-1 xl:grid-cols-[minmax(0,1fr)]">
            <section className={`${panel} flex flex-col gap-1 p-[18px]`}>
              <h2 className="mb-1 font-display text-base font-bold text-ink">{t("syllabus.studentsTitle")}</h2>
              {students.length === 0 ? (
                <p className="text-sm text-ink-subtle">{t("syllabus.noStudents")}</p>
              ) : (
                students.map((s) => (
                  <Link key={s.id} href={`/tutor/students/${s.id}`} className="-mx-2 flex items-center gap-2.5 rounded-[10px] px-2 py-1.5 text-sm hover:bg-surface-muted">
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${badgeColorForKey(s.name)}`}>
                      {initialsFor(s.name)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-ink">{s.name}</span>
                    <span className={`shrink-0 tabular-nums ${s.behind ? "font-semibold text-warning-ink" : "text-ink-muted"}`}>{s.at}</span>
                  </Link>
                ))
              )}
            </section>
            <section className={`${panel} flex flex-col items-start gap-2 p-[18px] text-sm`}>
              <h2 className="font-display text-base font-bold text-ink">{t("syllabus.accessTitle")}</h2>
              <span className="text-ink">
                {t(selected.access === "OPEN" ? "syllabus.access.OPEN" : "syllabus.access.REQUEST")}
                {selected.access === "REQUEST" && ` · ${selected.price > 0 ? formatIDR(selected.price, language) : t("syllabus.free")}`}
              </span>
              <span className="text-xs text-ink-subtle">{t(selected.access === "OPEN" ? "syllabus.access.OPEN.hint" : "syllabus.access.REQUEST.hint")}</span>
              <form
                action={async (formData: FormData) => {
                  "use server";
                  await updateSyllabus({}, formData);
                }}
              >
                <input type="hidden" name="id" value={selected.id} />
                <input type="hidden" name="title" value={selected.title} />
                <input type="hidden" name="description" value={selected.description} />
                <input type="hidden" name="status" value={selected.status} />
                <input type="hidden" name="price" value={selected.price} />
                <input type="hidden" name="access" value={selected.access === "OPEN" ? "REQUEST" : "OPEN"} />
                <SubmitButton pendingLabel={t("lessonEditor.updating")} className={btnSmall}>
                  {t(selected.access === "OPEN" ? "syllabus.switchToRequest" : "syllabus.switchToOpen")}
                </SubmitButton>
              </form>
            </section>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/explore" className={btnSecondary}>
                {t("syllabus.previewStudent")} →
              </Link>
              {selected.enrollments.length === 0 && (
                <form
                  action={async () => {
                    "use server";
                    await deleteSyllabus(selected.id);
                    redirect("/tutor/syllabi");
                  }}
                >
                  <ConfirmButton message={t("quizDetail.deleteConfirm", { title: selected.title })} className={btnDanger}>
                    {t("action.delete")}
                  </ConfirmButton>
                </form>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
