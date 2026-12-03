import { db } from "@/lib/db";
import { StudentTable, CreateStudentForm, type StudentRow } from "./students-ui";
import { isEmailConfigured } from "@/lib/email";
import { isPlaceholderEmail } from "@/lib/students/placeholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { SlideOverButton } from "@/components/ui/SlideOver";
import { formatSessionShort, nowMs } from "@/lib/sessions/format";
import { courseOptions } from "@/lib/courses/options";
import { getLanguage, getT } from "@/lib/i18n/server";
import { GRADED_STYLES } from "@/lib/quiz/styles";
import { outstanding } from "@/lib/billing/invoice";

/** The mean percentage over marked results, or null before there are any. */
function averagePct(subs: { status: string; autoScore: number | null; manualScore: number | null; quiz: { questions: { points: number }[] } }[]) {
  const pcts = subs.flatMap((s) => {
    const total = s.quiz.questions.reduce((n, q) => n + q.points, 0);
    if (total === 0) return [];
    const score = (s.autoScore ?? 0) + (s.status === "REVIEWED" ? (s.manualScore ?? 0) : 0);
    return [(score / total) * 100];
  });
  return pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null;
}

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const openNew = (await searchParams).new === "1";
  const t = await getT();
  const language = await getLanguage();
  const now = new Date(nowMs());
  const [students, courses] = await Promise.all([
    db.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        email: true,
        studentGroup: true,
        emailVerifiedAt: true,
        enrollments: { select: { course: { select: { id: true, title: true } } } },
        sessionsAsStudent: {
          where: { startTime: { gte: now }, status: { notIn: ["CANCELLED", "COMPLETED", "AWAITING_RESCHEDULE"] } },
          orderBy: { startTime: "asc" },
          take: 1,
          select: { startTime: true },
        },
        // Graded results only; practice never reaches a score.
        submissions: {
          where: { quiz: { style: { in: GRADED_STYLES } }, status: { not: "PENDING_REVIEW" } },
          select: { status: true, autoScore: true, manualScore: true, quiz: { select: { questions: { select: { points: true } } } } },
        },
        invoices: { where: { status: "SENT" }, select: { items: true, payments: { select: { amount: true } } } },
      },
    }),
    courseOptions(),
  ]);

  const rows: StudentRow[] = students.map((s) => ({
    id: s.id,
    name: s.name,
    email: s.email,
    studentGroup: s.studentGroup,
    emailVerifiedAt: s.emailVerifiedAt,
    invitePending: isPlaceholderEmail(s.email),
    courses: s.enrollments.map((e) => e.course),
    nextSessionLabel: s.sessionsAsStudent[0] ? formatSessionShort(s.sessionsAsStudent[0].startTime, language) : null,
    average: averagePct(s.submissions),
    owed: s.invoices.reduce((sum, i) => sum + Math.max(0, outstanding(i.items, i.payments)), 0),
  }));
  const unenrolled = rows.filter((r) => r.courses.length === 0).length;
  const invited = rows.filter((r) => r.invitePending).length;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <PageHeader
        crumbs={[{ label: t("nav.home"), href: "/tutor" }, { label: t("tutorStudents.title") }]}
        title={t("tutorStudents.title")}
        meta={
          <>
            {t("tutorStudents.meta", { n: rows.length })}
            {invited > 0 && <> · {t("tutorStudents.invitesMeta", { n: invited })}</>}
            {unenrolled > 0 && (
              <span className="text-warning-ink"> · {t("tutorStudents.notEnrolledMeta", { n: unenrolled })}</span>
            )}
          </>
        }
        actions={
          <SlideOverButton
            defaultOpen={openNew}
            label={t("tutorStudents.add")}
            title={t("tutorStudents.add")}
            description={t("createStudent.panelHint")}
          >
            <CreateStudentForm courses={courses} />
          </SlideOverButton>
        }
      />
      <StudentTable students={rows} courses={courses} mailEnabled={isEmailConfigured()} />
    </div>
  );
}
