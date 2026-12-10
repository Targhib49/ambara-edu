"use client";

import Link from "next/link";

import { useState, useTransition } from "react";
import { DataTable, type Column, type Tab } from "@/components/ui/DataTable";
import { StatusBadge } from "./StatusBadge";
import { attendanceKey, sessionStatusKey } from "@/lib/sessions/format";
import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/translate";
import {
  cancelSessionWithReason,
  completeSession,
  requestStudentReschedule,
  tutorRespondToReschedule,
} from "@/lib/actions/sessions";
import { badgeColorForKey, initialsFor } from "@/lib/ui/palette";
import type { SessionStatus } from "@/generated/prisma/enums";

export type TutorSessionTableRow = {
  id: string;
  studentName: string;
  startTime: string;
  /** Server-formatted in WIB, so the browser never re-formats it differently. */
  whenLabel: string;
  /** YYYY-MM-DD in WIB, for the date window. */
  localDate: string;
  durationMinutes: number;
  status: SessionStatus;
  notes: string;
  statusReason: string | null;
  attendance: "ATTENDED" | "NO_SHOW" | null;
  proposedAltLabel: string | null;
  /** Worked out on the server, so the table doesn't read the clock during render. */
  hasStarted: boolean;
};

type Mode = "done" | "cancel" | "reschedule" | "counter";

const smallBtn =
  "whitespace-nowrap rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft hover:bg-surface-muted disabled:opacity-40";
const primaryBtn =
  "whitespace-nowrap rounded-md bg-brand px-2.5 py-1 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-40";
const dangerBtn =
  "whitespace-nowrap rounded-md border border-danger-line bg-surface px-2.5 py-1 text-xs font-medium text-danger hover:bg-danger-wash disabled:opacity-40";
const fieldCls =
  "w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/20";

const needsAction = (s: TutorSessionTableRow) =>
  s.status === "RESCHEDULE_REQUESTED_BY_STUDENT" || (s.status === "CONFIRMED" && s.hasStarted);

const makeTabs = (t: Translate): Tab<TutorSessionTableRow>[] => [
  { key: "needs", label: t("tutorSessions.tabNeeds"), match: needsAction },
  {
    key: "upcoming",
    label: t("tutorSessions.tabUpcoming"),
    match: (s) =>
      (s.status === "CONFIRMED" || s.status === "PROPOSED" || s.status === "RESCHEDULE_REQUESTED_BY_TUTOR") &&
      !s.hasStarted,
  },
  { key: "waiting", label: t("tutorSessions.tabWaiting"), match: (s) => s.status === "AWAITING_RESCHEDULE" },
  { key: "completed", label: t("tutorSessions.tabCompleted"), match: (s) => s.status === "COMPLETED" },
  { key: "cancelled", label: t("tutorSessions.tabCancelled"), match: (s) => s.status === "CANCELLED" },
  { key: "all", label: t("status.all"), match: () => true },
];

/** The panel that opens in place of a row. Its own component so it can hold form state. */
function ActionPanel({ row, mode, onClose }: { row: TutorSessionTableRow; mode: Mode; onClose: () => void }) {
  const t = useT();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [attendance, setAttendance] = useState<"ATTENDED" | "NO_SHOW">(row.attendance ?? "ATTENDED");
  const [notes, setNotes] = useState(row.notes);
  const [reason, setReason] = useState("");
  const [offerReschedule, setOfferReschedule] = useState(true);
  const [note, setNote] = useState("");
  const [counterValue, setCounterValue] = useState("");

  const run = (action: () => Promise<{ error?: string } | void>) =>
    startTransition(async () => {
      setError(null);
      const result = await action();
      if (result && result.error) setError(result.error);
      else onClose();
    });

  const context = (
    <span className="font-normal text-ink-subtle">
      {" "}
      · {row.studentName}, {row.whenLabel}
    </span>
  );

  return (
    <div className="max-w-2xl space-y-3">
      {mode === "done" && (
        <>
          <p className="text-sm font-medium text-ink">
            {row.status === "COMPLETED" ? t("tutorSessions.editRecord") : t("tutorSessions.markAsDone")}
            {context}
          </p>
          <div role="radiogroup" aria-label={t("tutorSessions.attendanceAria")} className="flex flex-wrap gap-2">
            {(["ATTENDED", "NO_SHOW"] as const).map((value) => (
              <label
                key={value}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm ${
                  attendance === value ? "border-focus bg-brand-soft text-brand-ink" : "border-line-strong bg-surface text-ink-soft"
                }`}
              >
                <input
                  type="radio"
                  name={`attendance-${row.id}`}
                  value={value}
                  checked={attendance === value}
                  onChange={() => setAttendance(value)}
                  className="sr-only"
                />
                {t(attendanceKey(value))}
              </label>
            ))}
          </div>
          <div>
            <label htmlFor={`notes-${row.id}`} className="mb-1 block text-xs font-medium text-ink-subtle">
              {t("tutorSessions.notesFor", { name: row.studentName })}
            </label>
            <textarea
              id={`notes-${row.id}`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder={t("tutorSessions.notesPlaceholder")}
              className={fieldCls}
            />
            <p className="mt-1 text-xs text-ink-faint">{t("tutorSessions.notesHint")}</p>
          </div>
          <div className="flex gap-2">
            <button className={primaryBtn} disabled={pending} onClick={() => run(() => completeSession(row.id, { attendance, notes }))}>
              {pending ? t("action.saving") : t("action.save")}
            </button>
            <button className={smallBtn} onClick={onClose}>
              {t("tutorSessions.close")}
            </button>
          </div>
        </>
      )}

      {mode === "cancel" && (
        <>
          <p className="text-sm font-medium text-ink">
            {t("tutorSessions.cancelSession")}
            {context}
          </p>
          <div>
            <label htmlFor={`reason-${row.id}`} className="mb-1 block text-xs font-medium text-ink-subtle">
              {t("tutorSessions.reason")}
            </label>
            <textarea
              id={`reason-${row.id}`}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={2}
              placeholder={t("tutorSessions.reasonPlaceholder")}
              className={fieldCls}
            />
          </div>
          <label className="flex items-start gap-2 text-sm text-ink-soft">
            <input
              type="checkbox"
              checked={offerReschedule}
              onChange={(e) => setOfferReschedule(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              {t("tutorSessions.offerReschedule", { name: row.studentName })}
              <span className="block text-xs text-ink-faint">{t("tutorSessions.offerRescheduleHint")}</span>
            </span>
          </label>
          <div className="flex gap-2">
            <button
              className={offerReschedule ? primaryBtn : dangerBtn}
              disabled={pending || !reason.trim()}
              onClick={() => run(() => cancelSessionWithReason(row.id, { reason, offerReschedule }))}
            >
              {pending ? t("tutorSessions.sending") : offerReschedule ? t("tutorSessions.sendRescheduleRequest") : t("tutorSessions.cancelSession")}
            </button>
            <button className={smallBtn} onClick={onClose}>
              {t("tutorSessions.close")}
            </button>
          </div>
        </>
      )}

      {mode === "reschedule" && (
        <>
          <p className="text-sm font-medium text-ink">
            {t("tutorSessions.askReschedule")}
            {context}
          </p>
          <p className="text-sm text-ink-muted">{t("tutorSessions.rescheduleExplain", { name: row.studentName })}</p>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder={t("tutorSessions.notePlaceholder")}
            className={fieldCls}
            aria-label={t("tutorSessions.noteAria")}
          />
          <div className="flex gap-2">
            <button className={primaryBtn} disabled={pending} onClick={() => run(() => requestStudentReschedule(row.id, { note }))}>
              {pending ? t("tutorSessions.sending") : t("tutorSessions.sendRequest")}
            </button>
            <button className={smallBtn} onClick={onClose}>
              {t("tutorSessions.close")}
            </button>
          </div>
        </>
      )}

      {mode === "counter" && (
        <>
          <p className="text-sm font-medium text-ink">
            {t("tutorSessions.proposeTime")}
            {context}
          </p>
          {row.proposedAltLabel && <p className="text-sm text-ink-muted">{t("tutorSessions.theyAsked", { when: row.proposedAltLabel })}</p>}
          <input
            type="datetime-local"
            value={counterValue}
            onChange={(e) => setCounterValue(e.target.value)}
            className="rounded-md border border-line-strong px-2 py-1.5 text-sm"
            aria-label={t("tutorSessions.proposedTimeAria")}
          />
          <div className="flex gap-2">
            <button
              className={primaryBtn}
              disabled={pending || !counterValue}
              onClick={() =>
                run(() => tutorRespondToReschedule(row.id, "counter", new Date(counterValue).toISOString()))
              }
            >
              {pending ? t("tutorSessions.sending") : t("tutorSessions.send")}
            </button>
            <button className={smallBtn} onClick={onClose}>
              {t("tutorSessions.close")}
            </button>
          </div>
        </>
      )}

      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}

export function TutorSessionsTable({ sessions }: { sessions: TutorSessionTableRow[] }) {
  const t = useT();
  const [open, setOpen] = useState<{ id: string; mode: Mode } | null>(null);
  const initialTab = sessions.some(needsAction) ? "needs" : "upcoming";

  const columns: Column<TutorSessionTableRow>[] = [
    {
      key: "student",
      header: t("students.header.student"),
      sort: (s) => s.studentName.toLowerCase(),
      text: (s) => s.studentName,
      cell: (s) => (
        // The id lets a click on the calendar scroll to this row.
        <span id={`session-${s.id}`} className="flex items-center gap-3 scroll-mt-24">
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeColorForKey(s.studentName)}`}>
            {initialsFor(s.studentName)}
          </span>
          <Link href={`/tutor/sessions/${s.id}`} className="whitespace-nowrap font-medium text-ink hover:text-brand-ink hover:underline">
            {s.studentName}
          </Link>
        </span>
      ),
    },
    {
      key: "when",
      header: t("studentDetail.when"),
      sort: (s) => s.startTime,
      text: (s) => `${s.whenLabel} (${t("count.minutes", { n: s.durationMinutes })})`,
      className: "whitespace-nowrap",
      cell: (s) => (
        <span>
          <span className="block text-ink">{s.whenLabel}</span>
          <span className="block text-xs tabular-nums text-ink-subtle">{t("count.minutes", { n: s.durationMinutes })}</span>
          {s.status === "RESCHEDULE_REQUESTED_BY_STUDENT" && s.proposedAltLabel && (
            <span className="mt-0.5 block text-xs text-warning-ink">{t("tutorSessions.asksFor", { when: s.proposedAltLabel })}</span>
          )}
          {s.status === "RESCHEDULE_REQUESTED_BY_TUTOR" && s.proposedAltLabel && (
            <span className="mt-0.5 block text-xs text-ink-subtle">{t("tutorSessions.youProposed", { when: s.proposedAltLabel })}</span>
          )}
        </span>
      ),
    },
    {
      key: "status",
      header: t("studentDetail.status"),
      sort: (s) => t(sessionStatusKey(s.status)),
      text: (s) => `${t(sessionStatusKey(s.status))}${s.attendance ? ` (${t(attendanceKey(s.attendance))})` : ""}`,
      cell: (s) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={s.status} />
          {s.status === "COMPLETED" && s.attendance && (
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                s.attendance === "ATTENDED" ? "bg-success-soft text-success-ink" : "bg-danger-soft text-danger-ink"
              }`}
            >
              {t(attendanceKey(s.attendance))}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "notes",
      header: t("studentDetail.notes"),
      text: (s) => (s.statusReason ? t("tutorSessions.reasonPrefix", { reason: s.statusReason }) : s.notes),
      cell: (s) => {
        const showReason = (s.status === "CANCELLED" || s.status === "AWAITING_RESCHEDULE") && s.statusReason;
        const body = showReason ? t("tutorSessions.reasonPrefix", { reason: s.statusReason ?? "" }) : s.notes;
        return body ? (
          <span className="line-clamp-2 block max-w-[220px]" title={body}>
            {body}
          </span>
        ) : (
          <span className="text-ink-faint">—</span>
        );
      },
    },
    {
      key: "actions",
      header: "",
      align: "right",
      cell: (s) => <ActionButtons row={s} onOpen={(mode) => setOpen({ id: s.id, mode })} />,
    },
  ];

  return (
    <DataTable
      rows={sessions}
      columns={columns}
      rowKey={(s) => s.id}
      tabs={makeTabs(t)}
      initialTab={initialTab}
      search={{ placeholder: t("tutorSessions.search"), of: (s) => `${s.studentName} ${s.notes} ${s.statusReason ?? ""}` }}
      dateOf={(s) => s.localDate}
      initialSort={{ key: "when", dir: "asc" }}
      exportName="sessions"
      minWidth="720px"
      empty={{ title: t("studentDetail.noSessions"), hint: t("tutorSessions.emptyHint") }}
      expandedKey={open?.id ?? null}
      renderExpanded={(row) =>
        open ? <ActionPanel key={`${row.id}-${open.mode}`} row={row} mode={open.mode} onClose={() => setOpen(null)} /> : null
      }
    />
  );
}

/**
 * What the tutor can do with a session in its current state. Shared by the
 * sessions table and the session's own page; `board` hides the board button
 * where the page has its own.
 */
function ActionButtons({ row: s, onOpen, board = true }: { row: TutorSessionTableRow; onOpen: (mode: Mode) => void; board?: boolean }) {
  const t = useT();
  const [pending, startTransition] = useTransition();
  if (s.status === "CANCELLED") return <span className="text-xs text-ink-faint">—</span>;
  return (
    <div className="flex flex-wrap justify-end gap-1.5">
      {board && (
        <Link href={`/board/${s.id}`} className={smallBtn}>
          {s.status === "COMPLETED" ? t("boardNotes.open") : t("board.open")}
        </Link>
      )}
      {s.status === "RESCHEDULE_REQUESTED_BY_STUDENT" && (
        <>
          <button className={primaryBtn} disabled={pending} onClick={() => startTransition(() => tutorRespondToReschedule(s.id, "accept"))}>
            {pending ? t("tutorSessions.accepting") : t("tutorSessions.accept")}
          </button>
          <button className={smallBtn} onClick={() => onOpen("counter")}>
            {t("tutorSessions.counter")}
          </button>
        </>
      )}
      {s.status === "CONFIRMED" && s.hasStarted && (
        <button className={primaryBtn} onClick={() => onOpen("done")}>
          {t("tutorSessions.markDone")}
        </button>
      )}
      {s.status === "COMPLETED" && (
        <button className={smallBtn} onClick={() => onOpen("done")}>
          {t("tutorSessions.editNotes")}
        </button>
      )}
      {(s.status === "CONFIRMED" || s.status === "PROPOSED") && !s.hasStarted && (
        <button className={smallBtn} onClick={() => onOpen("reschedule")}>
          {t("tutorSessions.reschedule")}
        </button>
      )}
      {s.status !== "COMPLETED" && (
        <button className={dangerBtn} onClick={() => onOpen("cancel")}>
          {t("action.cancel")}
        </button>
      )}
    </div>
  );
}

/** The same actions on a session's own page, with their panel opening underneath. */
export function SessionActions({ row }: { row: TutorSessionTableRow }) {
  const [mode, setMode] = useState<Mode | null>(null);
  return (
    <div className="space-y-3">
      <ActionButtons row={row} onOpen={setMode} board={false} />
      {mode && <ActionPanel key={mode} row={row} mode={mode} onClose={() => setMode(null)} />}
    </div>
  );
}
