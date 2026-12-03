"use client";

import { useActionState, useState, useTransition } from "react";
import { createStudent, resendVerificationEmail, type CreateStudentState } from "@/lib/actions/students";
import { enrollStudents } from "@/lib/actions/courses";
import type { StudentGroup } from "@/generated/prisma/enums";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import { courseTone } from "@/lib/ui/courseTone";
import { formatIDR } from "@/lib/billing/money";
import { DataTable, type Column, type Tab } from "@/components/ui/DataTable";
import { Combobox, type ComboOption } from "@/components/ui/Combobox";
import { SlideOverButton, useSlideOver } from "@/components/ui/SlideOver";
import { InviteLinkCard, NewInviteLinkPanel } from "@/components/students/InviteLink";
import { btnPrimary, btnSecondary, hintCls, inputCls } from "@/components/ui/styles";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import type { Translate } from "@/lib/i18n/translate";
import { Alert } from "@/components/ui/Alert";

export const GROUP_LABEL_KEYS: Record<StudentGroup, MessageKey> = {
  JUNIOR_HIGH: "group.JUNIOR_HIGH",
  UNDERGRAD: "group.UNDERGRAD",
  GRAD: "group.GRAD",
};

export type StudentRow = {
  id: string;
  name: string;
  email: string;
  studentGroup: StudentGroup | null;
  emailVerifiedAt: Date | null;
  /** Added by name and hasn't used their join link yet; `email` is a placeholder. */
  invitePending: boolean;
  courses: { id: string; title: string }[];
  /** Server-formatted in WIB. */
  nextSessionLabel: string | null;
  /** Mean graded score in percent; null before anything is marked. */
  average: number | null;
  /** Sent invoices not yet settled, in rupiah. */
  owed: number;
};

const makeTabs = (t: Translate): Tab<StudentRow>[] => [
  { key: "all", label: t("status.all"), match: () => true },
  { key: "JUNIOR_HIGH", label: t("group.JUNIOR_HIGH"), match: (s) => s.studentGroup === "JUNIOR_HIGH" },
  { key: "UNDERGRAD", label: t("group.UNDERGRAD"), match: (s) => s.studentGroup === "UNDERGRAD" },
  { key: "GRAD", label: t("group.GRAD"), match: (s) => s.studentGroup === "GRAD" },
  { key: "owing", label: t("billing.outstanding"), match: (s) => s.owed > 0 },
  { key: "invited", label: t("students.invitePending"), match: (s) => s.invitePending },
  // An account that can sign in but sees nothing — worth finding quickly.
  { key: "unenrolled", label: t("students.notEnrolled"), match: (s) => s.courses.length === 0 },
];

const makeColumns = (t: Translate, mailEnabled: boolean): Column<StudentRow>[] => [
  {
    key: "name",
    header: t("students.header.student"),
    sort: (s) => s.name.toLowerCase(),
    text: (s) => s.name,
    className: "min-w-[220px]",
    cell: (s) => (
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(s.name)}`}>
          {initialsFor(s.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold text-ink">{s.name}</span>
          {s.invitePending ? (
            <span className="block truncate text-xs font-medium text-warning-ink">{t("students.invitePending")}</span>
          ) : (
            <span className="block truncate text-xs text-ink-subtle">{s.email}</span>
          )}
        </span>
      </div>
    ),
  },
  { key: "email", header: t("students.header.email"), text: (s) => (s.invitePending ? "" : s.email), csvOnly: true, cell: () => null },
  {
    key: "group",
    header: t("students.header.group"),
    sort: (s) => (s.studentGroup ? t(GROUP_LABEL_KEYS[s.studentGroup]) : ""),
    text: (s) => (s.studentGroup ? t(GROUP_LABEL_KEYS[s.studentGroup]) : ""),
    className: "whitespace-nowrap",
    cell: (s) => (s.studentGroup ? t(GROUP_LABEL_KEYS[s.studentGroup]) : <span className="text-ink-faint">—</span>),
  },
  {
    key: "courses",
    header: t("students.header.courses"),
    sort: (s) => s.courses.length,
    text: (s) => s.courses.map((c) => c.title).join("; "),
    cell: (s) =>
      s.courses.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1">
          {s.courses.slice(0, 2).map((c) => (
            <span key={c.id} className={`max-w-[160px] truncate rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${courseTone(c.title).soft} ${courseTone(c.title).ink}`}>
              {c.title}
            </span>
          ))}
          {s.courses.length > 2 && (
            <span className="text-[11px] text-ink-subtle">{t("students.moreCourses", { n: s.courses.length - 2 })}</span>
          )}
        </div>
      ) : (
        <span className="text-xs font-medium text-warning-ink">{t("students.notEnrolled")}</span>
      ),
  },
  {
    key: "next",
    header: t("students.header.nextSession"),
    text: (s) => s.nextSessionLabel ?? "",
    hideBelow: "xl",
    className: "whitespace-nowrap",
    cell: (s) => s.nextSessionLabel ?? <span className="text-ink-faint">—</span>,
  },
  {
    key: "average",
    header: t("students.header.average"),
    align: "right",
    sort: (s) => s.average ?? -1,
    text: (s) => (s.average === null ? "" : String(s.average)),
    className: "whitespace-nowrap tabular-nums",
    cell: (s) => (s.average === null ? <span className="text-ink-faint">—</span> : <span className="font-semibold text-ink">{s.average}</span>),
  },
  {
    key: "owed",
    header: t("billing.outstanding"),
    align: "right",
    sort: (s) => s.owed,
    text: (s) => (s.owed > 0 ? String(s.owed) : ""),
    className: "whitespace-nowrap tabular-nums",
    cell: (s) =>
      s.owed > 0 ? <span className="font-bold text-warning-ink">{formatIDR(s.owed)}</span> : <span className="text-ink-faint">—</span>,
  },
  {
    key: "emailStatus",
    header: t("students.header.email"),
    text: (s) => (s.invitePending ? t("students.invitePending") : s.emailVerifiedAt ? t("students.verified") : t("students.pending")),
    csvOnly: true,
    cell: () => null,
  },
  {
    key: "action",
    header: "",
    align: "right",
    cell: (s) =>
      s.invitePending ? (
        // The panel renders inside this row; keep its clicks from opening the student.
        <span onClick={(e) => e.stopPropagation()}>
          <SlideOverButton key="invite" label={t("invite.newLink")} title={t("invite.newLinkTitle", { name: s.name })} variant="small" icon="none">
            <NewInviteLinkPanel studentId={s.id} name={s.name} />
          </SlideOverButton>
        </span>
      ) : !s.emailVerifiedAt && mailEnabled ? (
        // Nothing to resend while mail is off.
        <button
          onClick={(e) => {
            e.stopPropagation();
            void resendVerificationEmail(s.id);
          }}
          className="text-xs font-semibold text-brand-ink hover:underline"
        >
          {t("students.resend")}
        </button>
      ) : null,
  },
];

/** Enroll every ticked student in one course. */
function BulkAssign({ courses, studentIds, onDone }: { courses: ComboOption[]; studentIds: string[]; onDone: () => void }) {
  const t = useT();
  const [courseId, setCourseId] = useState("");
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="w-64">
        <Combobox options={courses} value={courseId} onChange={setCourseId} placeholder={t("students.assignTo")} aria-label={t("students.assignAria")} />
      </div>
      <button
        disabled={!courseId || pending}
        onClick={() =>
          startTransition(async () => {
            const result = await enrollStudents(courseId, studentIds);
            if (result.error) {
              setMessage(result.error);
              return;
            }
            setCourseId("");
            setMessage(null);
            onDone();
          })
        }
        className={btnPrimary}
      >
        {pending ? t("students.assigning") : t("students.assign")}
      </button>
      {message && <span className="text-xs text-danger-ink">{message}</span>}
    </div>
  );
}

export function StudentTable({
  students,
  courses,
  mailEnabled,
}: {
  students: StudentRow[];
  courses: ComboOption[];
  mailEnabled: boolean;
}) {
  const t = useT();
  return (
    <DataTable
      rows={students}
      columns={makeColumns(t, mailEnabled)}
      rowKey={(s) => s.id}
      rowHref={(s) => `/tutor/students/${s.id}`}
      tabs={makeTabs(t)}
      search={{ placeholder: t("students.search"), of: (s) => `${s.name} ${s.invitePending ? "" : s.email} ${s.courses.map((c) => c.title).join(" ")}` }}
      initialSort={{ key: "name", dir: "asc" }}
      exportName="students"
      minWidth="700px"
      empty={{ title: t("students.empty"), hint: t("students.emptyHint") }}
      bulkActions={(selected, clear) => (
        <BulkAssign courses={courses} studentIds={selected.map((s) => s.id)} onDone={clear} />
      )}
    />
  );
}

/** Lives in the "Add student" panel. */
export function CreateStudentForm({ courses = [] }: { courses?: ComboOption[] }) {
  const t = useT();
  const [group, setGroup] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const panel = useSlideOver();
  const [state, formAction, pending] = useActionState<CreateStudentState, FormData>(createStudent, {});
  // Cleared by "Add another" so the next student starts from a blank form.
  const [dismissed, setDismissed] = useState<CreateStudentState | null>(null);
  const invite = state !== dismissed ? state.invite : undefined;

  if (invite) {
    // Stay open: the link has to be copied or shared before the panel goes.
    return (
      <div className="space-y-4">
        <p className="text-sm text-ink-muted">{t("createStudent.created", { name: invite.name })}</p>
        <InviteLinkCard invite={invite} />
        <div className="flex justify-end gap-2 border-t border-line-soft pt-4">
          <button type="button" onClick={() => {
            setDismissed(state);
            setGroup("");
            setChosen([]);
          }} className={btnSecondary}>
            {t("createStudent.addAnother")}
          </button>
          {panel && (
            <button type="button" onClick={panel.close} className={btnPrimary}>
              {t("action.done")}
            </button>
          )}
        </div>
      </div>
    );
  }

  const groups = [
    { value: "JUNIOR_HIGH", label: t("group.JUNIOR_HIGH") },
    { value: "UNDERGRAD", label: t("group.UNDERGRAD") },
    { value: "GRAD", label: t("group.GRAD") },
  ];
  const picked = courses.filter((c) => chosen.includes(c.value));
  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-ink" htmlFor="student-name">
          {t("createStudent.fullName")}
        </label>
        <input id="student-name" name="name" required autoFocus className={`${inputCls} h-12 text-base`} />
      </div>
      <div className="space-y-1.5">
        <span id="student-group-label" className="block text-sm font-semibold text-ink">
          {t("createStudent.group")}
        </span>
        <input type="hidden" name="studentGroup" value={group} />
        <div role="radiogroup" aria-labelledby="student-group-label" className="flex gap-2">
          {groups.map((g) => {
            const on = group === g.value;
            return (
              <button
                key={g.value}
                type="button"
                role="radio"
                aria-checked={on}
                // A second click clears it: the group can stay unset.
                onClick={() => setGroup(on ? "" : g.value)}
                className={`h-11 flex-1 rounded-control text-sm font-semibold ${
                  on ? "border-2 border-brand bg-brand-soft text-brand-ink" : "border border-line-strong bg-surface text-ink-soft hover:bg-surface-muted"
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </div>
      {courses.length > 0 && (
        <div className="space-y-1.5">
          <span className="block text-sm font-semibold text-ink">
            {t("createStudent.courses")} <span className="font-normal text-ink-subtle">{t("createStudent.coursesLater")}</span>
          </span>
          {picked.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {picked.map((c) => (
                <span key={c.value} className="inline-flex max-w-full items-center gap-1 rounded-full bg-brand-soft py-1 pl-3 pr-1 text-sm font-semibold text-brand-ink">
                  <input type="hidden" name="courseId" value={c.value} />
                  <span className="truncate">{c.label}</span>
                  <button
                    type="button"
                    onClick={() => setChosen((list) => list.filter((id) => id !== c.value))}
                    aria-label={t("createStudent.removeCourse", { title: c.label })}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full hover:bg-brand/15"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          <Combobox
            options={courses.filter((c) => !chosen.includes(c.value))}
            value=""
            onChange={(id) => id && setChosen((list) => [...list, id])}
            placeholder={t("createStudent.coursesSearch")}
            aria-label={t("createStudent.courses")}
          />
        </div>
      )}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-ink" htmlFor="student-email">
          {t("createStudent.email")} <span className="font-normal text-ink-subtle">{t("createStudent.emailWhy")}</span>
        </label>
        <input id="student-email" name="email" type="email" placeholder="nama@contoh.id" className={inputCls} />
        <p className={hintCls}>{t("createStudent.emailHint")}</p>
      </div>

      {state.error && state !== dismissed && (
        <Alert tone="danger">{state.error}</Alert>
      )}

      <div className="flex justify-end gap-2 border-t border-line-soft pt-4">
        {panel && (
          <button type="button" onClick={panel.close} className={btnSecondary}>
            {t("action.cancel")}
          </button>
        )}
        <button disabled={pending} className={btnPrimary}>
          {pending ? t("action.creating") : t("createStudent.submitLink")}
        </button>
      </div>
    </form>
  );
}
