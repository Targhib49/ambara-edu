import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { requireUuids } from "@/lib/params";
import { getLanguage, getT } from "@/lib/i18n/server";
import { formatSessionInstant, formatSessionShort, nowMs, attendanceKey } from "@/lib/sessions/format";
import { toLocalParts } from "@/lib/scheduling";
import { parseDoc } from "@/lib/board/doc";
import { BOARD_LIVE_MARGIN_MS } from "@/lib/board/access";
import { PageHeader } from "@/components/ui/PageHeader";
import { cardCls } from "@/components/ui/styles";
import { StatusBadge } from "@/components/sessions/StatusBadge";
import { SessionActions, type TutorSessionTableRow } from "@/components/sessions/TutorSessionsTable";
import { SessionMaterials } from "@/components/sessions/SessionMaterials";

function sizeLabel(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/**
 * One session, start to finish: who and when, the PDFs prepared for it, the
 * way into the board, and afterwards the board kept as its notes.
 */
export default async function TutorSessionPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params;
  requireUuids(sessionId);
  const tutor = await requireTutor();
  const t = await getT();
  const language = await getLanguage();

  const session = await db.session.findFirst({
    where: { id: sessionId, tutorId: tutor.id },
    include: {
      student: { select: { id: true, name: true } },
      course: { select: { title: true } },
      board: { select: { doc: true, updatedAt: true } },
      materials: { orderBy: { createdAt: "asc" }, select: { id: true, fileName: true, sizeBytes: true } },
    },
  });
  if (!session) notFound();

  const now = nowMs();
  const start = session.startTime.getTime();
  const end = start + session.durationMinutes * 60_000;
  const doc = session.board ? parseDoc(session.board.doc) : null;
  const boardText = doc ? JSON.stringify(doc.backgrounds) : "";
  const inkCount = doc ? Object.keys(doc.strokes).length : 0;
  const pageCount = doc ? doc.pages.length : 0;
  const completed = session.status === "COMPLETED";
  const cancelled = session.status === "CANCELLED";
  const live = !completed && !cancelled && now >= start - BOARD_LIVE_MARGIN_MS && now <= end + BOARD_LIVE_MARGIN_MS;
  const p = toLocalParts(session.startTime);

  const row: TutorSessionTableRow = {
    id: session.id,
    studentName: session.student.name,
    startTime: session.startTime.toISOString(),
    whenLabel: formatSessionShort(session.startTime, language),
    localDate: `${p.year}-${String(p.month + 1).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`,
    durationMinutes: session.durationMinutes,
    status: session.status,
    notes: session.notes,
    statusReason: session.statusReason,
    attendance: session.attendance,
    proposedAltLabel: session.proposedAltTime ? formatSessionShort(session.proposedAltTime, language) : null,
    hasStarted: start <= now,
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader
        crumbs={[
          { label: t("nav.home"), href: "/tutor" },
          { label: t("tutorSessions.title"), href: "/tutor/sessions" },
          { label: session.student.name },
        ]}
        title={
          <span className="flex flex-wrap items-center gap-3">
            <Link href={`/tutor/students/${session.student.id}`} className="hover:underline">
              {session.student.name}
            </Link>
            <StatusBadge status={session.status} />
          </span>
        }
        meta={
          <>
            {formatSessionInstant(session.startTime, language)} · {t("count.minutes", { n: session.durationMinutes })}
            {session.course && ` · ${session.course.title}`}
          </>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          {/* The board: the heart of the session. */}
          <section className={`${cardCls} space-y-3 p-5`}>
            <h2 className="font-display text-lg font-extrabold text-ink">{completed ? t("sessionPage.notesTitle") : t("sessionPage.boardTitle")}</h2>
            {cancelled ? (
              <p className="text-sm text-ink-subtle">{t("sessionPage.cancelled")}</p>
            ) : completed ? (
              doc && (inkCount > 0 || Object.keys(doc.backgrounds).length > 0) ? (
                <>
                  <p className="text-sm text-ink-muted">{t("sessionPage.notesHint", { pages: pageCount })}</p>
                  <Link href={`/board/${session.id}`} className="inline-block rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover">
                    {t("boardNotes.open")}
                  </Link>
                </>
              ) : (
                <p className="text-sm text-ink-subtle">{t("sessionPage.noBoard")}</p>
              )
            ) : (
              <>
                <p className="text-sm text-ink-muted">{live ? t("sessionPage.liveHint") : t("sessionPage.prepHint")}</p>
                <Link
                  href={`/board/${session.id}`}
                  className={`inline-block rounded-md px-4 py-2 text-sm font-medium ${
                    live ? "bg-brand text-white hover:bg-brand-hover" : "border border-line-strong bg-surface text-ink-soft hover:bg-surface-muted"
                  }`}
                >
                  {live ? t("sessionPage.start") : t("sessionPage.prepare")}
                </Link>
                {doc && pageCount > 0 && (
                  <p className="text-xs text-ink-subtle">{t("sessionPage.boardSoFar", { pages: pageCount })}</p>
                )}
              </>
            )}
          </section>

          <section className={`${cardCls} space-y-3 p-5`}>
            <h2 className="font-display text-lg font-extrabold text-ink">{t("sessionMaterials.title")}</h2>
            <SessionMaterials
              sessionId={session.id}
              locked={completed || cancelled}
              materials={session.materials.map((m) => ({
                id: m.id,
                fileName: m.fileName,
                sizeLabel: sizeLabel(m.sizeBytes),
                onBoard: boardText.includes(m.id),
              }))}
            />
          </section>
        </div>

        <aside className="space-y-6">
          <section className={`${cardCls} space-y-3 p-5`}>
            <h2 className="text-sm font-semibold text-ink">{t("sessionPage.actions")}</h2>
            <SessionActions row={row} />
          </section>
          {(session.notes || session.statusReason || session.attendance) && (
            <section className={`${cardCls} space-y-2 p-5 text-sm`}>
              <h2 className="text-sm font-semibold text-ink">{t("studentDetail.notes")}</h2>
              {session.attendance && <p className="text-ink-muted">{t(attendanceKey(session.attendance))}</p>}
              {session.statusReason && <p className="text-ink-muted">{t("tutorSessions.reasonPrefix", { reason: session.statusReason })}</p>}
              {session.notes && <p className="whitespace-pre-wrap text-ink-soft">{session.notes}</p>}
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
