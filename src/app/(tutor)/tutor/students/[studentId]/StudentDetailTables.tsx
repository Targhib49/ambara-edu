"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DataTable, type Column, type Tab } from "@/components/ui/DataTable";
import { Combobox, type ComboOption } from "@/components/ui/Combobox";
import { useSlideOver } from "@/components/ui/SlideOver";
import { StatusBadge } from "@/components/sessions/StatusBadge";
import { enrollStudents, setEnrollment } from "@/lib/actions/courses";
import { deleteStudent } from "@/lib/actions/students";
import { attendanceKey } from "@/lib/sessions/format";
import { SUBMISSION_STATUS_BADGE_CLASS, submissionStatusKey } from "@/lib/quiz/format";
import { btnDanger, btnPrimary, btnSecondary, btnSmall, labelCls } from "@/components/ui/styles";
import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/translate";
import type { SessionStatus, SubmissionStatus } from "@/generated/prisma/enums";

export type StudentCourseRow = {
  id: string;
  title: string;
  completed: number;
  total: number;
  pct: number;
  enrolledLabel: string;
};

export type StudentQuizResultRow = {
  id: string;
  quizId: string;
  title: string;
  /** Course › Chapter › Lesson. */
  where: string;
  status: SubmissionStatus;
  pct: number | null;
  scoreLabel: string;
  submittedLabel: string;
  submittedAt: string;
};

export type StudentSessionHistoryRow = {
  id: string;
  startTime: string;
  whenLabel: string;
  durationMinutes: number;
  status: SessionStatus;
  attendance: "ATTENDED" | "NO_SHOW" | null;
  notes: string;
};

export function StudentCoursesTable({ studentId, courses }: { studentId: string; courses: StudentCourseRow[] }) {
  const t = useT();
  const [pending, startTransition] = useTransition();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const columns: Column<StudentCourseRow>[] = [
    {
      key: "title",
      header: t("studentDetail.course"),
      sort: (c) => c.title.toLowerCase(),
      text: (c) => c.title,
      cell: (c) => (
        <Link href={`/tutor/courses/${c.id}`} className="font-medium text-ink hover:text-brand-ink">
          {c.title}
        </Link>
      ),
    },
    {
      key: "progress",
      header: t("studentDetail.progress"),
      sort: (c) => c.pct,
      text: (c) => `${c.pct}%`,
      className: "min-w-[200px]",
      cell: (c) => (
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-sunken">
            <div className="h-full rounded-full bg-brand" style={{ width: `${c.pct}%` }} />
          </div>
          <span className="w-24 shrink-0 text-right text-xs tabular-nums text-ink-subtle">
            {c.completed}/{c.total} · {c.pct}%
          </span>
        </div>
      ),
    },
    { key: "enrolled", header: t("studentDetail.enrolled"), text: (c) => c.enrolledLabel, className: "whitespace-nowrap", cell: (c) => c.enrolledLabel },
    {
      key: "actions",
      header: "",
      align: "right",
      cell: (c) => (
        <button
          disabled={pending}
          onClick={() => {
            if (confirm(t("studentDetail.removeConfirm", { title: c.title }))) {
              setRemovingId(c.id);
              startTransition(() => setEnrollment(c.id, studentId, false));
            }
          }}
          className={`${btnSmall} text-danger`}
        >
          {pending && removingId === c.id ? t("studentDetail.removing") : t("studentDetail.remove")}
        </button>
      ),
    },
  ];

  return (
    <DataTable
      rows={courses}
      columns={columns}
      rowKey={(c) => c.id}
      search={{ placeholder: t("studentDetail.searchCourses"), of: (c) => c.title }}
      initialSort={{ key: "title", dir: "asc" }}
      minWidth="640px"
      empty={{ title: t("studentDetail.noCourses"), hint: t("studentDetail.noCoursesHint") }}
    />
  );
}

const makeQuizTabs = (t: Translate): Tab<StudentQuizResultRow>[] => [
  { key: "all", label: t("status.all"), match: () => true },
  { key: "review", label: t("studentDetail.needsReview"), match: (q) => q.status === "PENDING_REVIEW" },
  { key: "graded", label: t("studentDetail.graded"), match: (q) => q.status !== "PENDING_REVIEW" },
];

const makeQuizColumns = (t: Translate): Column<StudentQuizResultRow>[] => [
  {
    key: "title",
    header: t("studentDetail.quiz"),
    sort: (q) => q.title.toLowerCase(),
    text: (q) => q.title,
    className: "min-w-[240px]",
    cell: (q) => (
      <span className="block">
        <span className="block font-medium text-ink">{q.title}</span>
        <span className="block text-xs text-ink-subtle">{q.where || "—"}</span>
      </span>
    ),
  },
  { key: "where", header: t("studentDetail.placement"), text: (q) => q.where, csvOnly: true, cell: () => null },
  {
    key: "score",
    header: t("studentDetail.score"),
    sort: (q) => q.pct ?? -1,
    text: (q) => q.scoreLabel,
    className: "whitespace-nowrap tabular-nums",
    cell: (q) => (
      <span>
        <span className="font-medium text-ink">{q.pct === null ? "—" : `${q.pct}%`}</span>
        <span className="ml-1.5 text-xs text-ink-subtle">{q.scoreLabel}</span>
      </span>
    ),
  },
  {
    key: "status",
    header: t("studentDetail.status"),
    sort: (q) => t(submissionStatusKey(q.status)),
    text: (q) => t(submissionStatusKey(q.status)),
    cell: (q) => (
      <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${SUBMISSION_STATUS_BADGE_CLASS[q.status]}`}>
        {t(submissionStatusKey(q.status))}
      </span>
    ),
  },
  { key: "submitted", header: t("studentDetail.submitted"), sort: (q) => q.submittedAt, text: (q) => q.submittedLabel, className: "whitespace-nowrap", cell: (q) => q.submittedLabel },
];

export function StudentQuizTable({ results }: { results: StudentQuizResultRow[] }) {
  const t = useT();
  return (
    <DataTable
      rows={results}
      columns={makeQuizColumns(t)}
      rowKey={(q) => q.id}
      rowHref={(q) => `/tutor/quizzes/${q.quizId}/submissions/${q.id}`}
      tabs={makeQuizTabs(t)}
      search={{ placeholder: t("studentDetail.searchQuizzes"), of: (q) => `${q.title} ${q.where}` }}
      initialSort={{ key: "submitted", dir: "desc" }}
      exportName="quiz-results"
      minWidth="680px"
      empty={{ title: t("studentDetail.noQuizzes") }}
    />
  );
}

const makeSessionColumns = (t: Translate): Column<StudentSessionHistoryRow>[] => [
  { key: "when", header: t("studentDetail.when"), sort: (s) => s.startTime, text: (s) => s.whenLabel, className: "whitespace-nowrap", cell: (s) => s.whenLabel },
  {
    key: "length",
    header: t("studentDetail.length"),
    sort: (s) => s.durationMinutes,
    text: (s) => s.durationMinutes,
    className: "whitespace-nowrap tabular-nums",
    cell: (s) => t("studentDetail.minutes", { n: s.durationMinutes }),
  },
  {
    key: "status",
    header: t("studentDetail.status"),
    text: (s) => (s.attendance ? `${s.status} (${t(attendanceKey(s.attendance))})` : s.status),
    cell: (s) => (
      <span className="flex flex-wrap items-center gap-1.5">
        <StatusBadge status={s.status} />
        {s.attendance && (
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${s.attendance === "ATTENDED" ? "bg-success-soft text-success-ink" : "bg-danger-soft text-danger-ink"}`}>
            {t(attendanceKey(s.attendance))}
          </span>
        )}
      </span>
    ),
  },
  {
    key: "notes",
    header: t("studentDetail.notes"),
    text: (s) => s.notes,
    cell: (s) =>
      s.notes ? (
        <span className="line-clamp-2 block max-w-[320px]" title={s.notes}>
          {s.notes}
        </span>
      ) : (
        <span className="text-ink-faint">—</span>
      ),
  },
];

export function StudentSessionHistoryTable({ sessions }: { sessions: StudentSessionHistoryRow[] }) {
  const t = useT();
  return (
    <DataTable
      rows={sessions}
      columns={makeSessionColumns(t)}
      rowKey={(s) => s.id}
      search={{ placeholder: t("studentDetail.searchNotes"), of: (s) => s.notes }}
      initialSort={{ key: "when", dir: "desc" }}
      exportName="sessions"
      minWidth="640px"
      empty={{ title: t("studentDetail.noSessions"), hint: t("studentDetail.noSessionsHint") }}
    />
  );
}

/** Lives in the "Assign course" panel on a student's page. */
export function AssignCourseForm({ studentId, courses }: { studentId: string; courses: ComboOption[] }) {
  const t = useT();
  const panel = useSlideOver();
  const [courseId, setCourseId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (courses.length === 0) {
    return <p className="text-sm text-ink-subtle">{t("studentDetail.allAssigned")}</p>;
  }

  return (
    <div className="space-y-5">
      <div>
        <label className={labelCls}>{t("studentDetail.course")}</label>
        <Combobox options={courses} value={courseId} onChange={setCourseId} placeholder={t("studentDetail.coursePlaceholder")} aria-label={t("studentDetail.course")} />
      </div>
      {error && <p className="rounded-md bg-danger-wash px-3 py-2 text-sm text-danger-ink">{error}</p>}
      <div className="flex justify-end gap-2 border-t border-line-soft pt-4">
        {panel && (
          <button type="button" onClick={panel.close} className={btnSecondary}>
            {t("action.cancel")}
          </button>
        )}
        <button
          disabled={!courseId || pending}
          onClick={() =>
            startTransition(async () => {
              const result = await enrollStudents(courseId, [studentId]);
              if (result.error) setError(result.error);
              else panel?.close();
            })
          }
          className={btnPrimary}
        >
          {pending ? t("students.assigning") : t("studentDetail.assignCourse")}
        </button>
      </div>
    </div>
  );
}

export function DeleteStudentButton({ studentId, name, disabled }: { studentId: string; name: string; disabled?: boolean }) {
  const t = useT();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <div className="space-y-2">
      <button
        disabled={pending || disabled}
        onClick={() => {
          if (!confirm(t("studentDetail.deleteConfirm", { name }))) return;
          startTransition(async () => {
            const result = await deleteStudent(studentId);
            if (result.error) setError(result.error);
            else router.push("/tutor/students");
          });
        }}
        className={btnDanger}
      >
        {pending ? t("action.deleting") : t("studentDetail.deleteStudent")}
      </button>
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}
