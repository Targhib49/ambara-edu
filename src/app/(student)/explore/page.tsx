import Link from "next/link";
import { db } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { courseTone } from "@/lib/ui/courseTone";
import { cardCls } from "@/components/ui/styles";
import { getLanguage, getT } from "@/lib/i18n/server";
import { formatIDR } from "@/lib/billing/money";
import { courseCoverSrc, courseIconSrc } from "@/lib/courseImageRoute";
import { StartOpenCourseButton } from "./explore-ui";
import { SyllabusAccess, type OpenRequest } from "./SyllabusAccess";

/**
 * What a student can take up on their own: the courses open to everyone, the
 * syllabi they can start, and the ones they have to ask for. Signed-in only —
 * there's no public catalogue yet.
 */
export default async function ExplorePage() {
  const student = await requireStudent();
  const t = await getT();
  const language = await getLanguage();

  const [openCourses, syllabi, enrollments, requests] = await Promise.all([
    db.course.findMany({
      where: { status: "PUBLISHED", access: "OPEN" },
      orderBy: { title: "asc" },
      select: { id: true, title: true, description: true, subject: true, coverImagePath: true, _count: { select: { chapters: true } } },
    }),
    db.syllabus.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { createdAt: "asc" },
      include: {
        courses: {
          orderBy: { order: "asc" },
          include: { course: { select: { id: true, title: true, coverImagePath: true, iconImagePath: true } } },
        },
      },
    }),
    db.enrollment.findMany({ where: { studentId: student.id }, select: { courseId: true, syllabusId: true } }),
    db.syllabusRequest.findMany({
      where: { studentId: student.id, status: { in: ["PENDING", "AWAITING_PAYMENT", "DECLINED"] } },
      select: { id: true, syllabusId: true, status: true, reply: true, invoiceId: true },
    }),
  ]);

  const enrolledCourses = new Set(enrollments.map((e) => e.courseId));
  const joinedSyllabi = new Set(enrollments.map((e) => e.syllabusId).filter(Boolean) as string[]);
  const requestFor = new Map(requests.map((r) => [r.syllabusId, r]));

  const mine = syllabi.filter((s) => joinedSyllabi.has(s.id));
  // A syllabus whose every course the student already has (their tutor
  // enrolled them) has nothing left to offer them.
  const offered = syllabi.filter((s) => !joinedSyllabi.has(s.id) && !s.courses.every((c) => enrolledCourses.has(c.courseId)));
  const toJoin = offered.filter((s) => s.access === "OPEN");
  const toRequest = offered.filter((s) => s.access === "REQUEST");
  const freeToStart = openCourses.filter((c) => !enrolledCourses.has(c.id));

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 pb-10 pt-2 sm:px-6 lg:pt-0">
      <header className="space-y-1.5">
        <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-3xl">{t("nav.explore")}</h1>
        <p className="text-[15px] text-ink-muted">{t("explore.subtitle")}</p>
      </header>

      {mine.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="font-display text-xl font-extrabold text-ink">{t("syllabus.yourSyllabi")}</h2>
          <ul className="space-y-3">
            {mine.map((s) => (
              <li key={s.id}>
                <Link href={`/syllabus/${s.id}`} className={`${cardCls} block p-4 hover:border-line-strong`}>
                  <span className="block text-xs font-semibold text-[#8f4206]">{t("syllabus.courseCount", { n: s.courses.length })}</span>
                  <span className="block font-display text-lg font-extrabold text-ink">{s.title}</span>
                  <span className="mt-1 block truncate text-xs text-ink-faint">{s.courses.map((c) => c.course.title).join(" → ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {freeToStart.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="font-display text-xl font-extrabold text-ink">{t("syllabus.freeCourses")}</h2>
          <p className="text-sm text-ink-subtle">{t("syllabus.freeCoursesHint")}</p>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {freeToStart.map((c) => (
              <li key={c.id} className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-[18px]">
                {courseCoverSrc(c) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={courseCoverSrc(c)!} alt="" className="h-20 w-full rounded-2xl object-cover" />
                ) : (
                  <span className={`block h-20 rounded-2xl ${courseTone(c.title).soft}`} aria-hidden />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{c.title}</span>
                  {c.description && <span className="block text-sm text-ink-subtle">{c.description}</span>}
                  <span className="block text-xs text-ink-faint">{t("count.chapters", { n: c._count.chapters })}</span>
                </span>
                <StartOpenCourseButton courseId={c.id} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {toJoin.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="font-display text-xl font-extrabold text-ink">{t("syllabus.available")}</h2>
          <ul className="space-y-3">
            {toJoin.map((s) => (
              <SyllabusCard key={s.id} syllabus={s} t={t}>
                <SyllabusAccess syllabus={s} request={undefined} price={null} />
              </SyllabusCard>
            ))}
          </ul>
        </section>
      )}

      {toRequest.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="font-display text-xl font-extrabold text-ink">{t("syllabus.onRequest")}</h2>
          <p className="text-sm text-ink-subtle">{t("syllabus.onRequestHint")}</p>
          <ul className="space-y-3">
            {toRequest.map((s) => (
              <SyllabusCard key={s.id} syllabus={s} t={t}>
                <SyllabusAccess
                  syllabus={s}
                  request={requestFor.get(s.id) as OpenRequest | undefined}
                  price={s.price > 0 ? formatIDR(s.price, language) : null}
                />
              </SyllabusCard>
            ))}
          </ul>
        </section>
      )}

      {mine.length === 0 && freeToStart.length === 0 && toJoin.length === 0 && toRequest.length === 0 && (
        <p className={`${cardCls} p-6 text-center text-sm text-ink-subtle`}>{t("explore.empty")}</p>
      )}
    </div>
  );
}

type CardSyllabus = {
  id: string;
  title: string;
  description: string;
  access: "OPEN" | "REQUEST";
  price: number;
  courses: { course: { id: string; title: string; coverImagePath: string | null; iconImagePath: string | null } }[];
};

/** A syllabus on offer: its first course's art, what's in it, and a way in. */
function SyllabusCard({
  syllabus: s,
  t,
  children,
}: {
  syllabus: CardSyllabus;
  t: Awaited<ReturnType<typeof getT>>;
  children: React.ReactNode;
}) {
  const art = s.courses.find((c) => c.course.coverImagePath || c.course.iconImagePath)?.course;
  const cover = art ? courseCoverSrc(art) : null;
  const icon = art ? courseIconSrc(art) : null;
  const single = s.courses.length === 1 ? s.courses[0].course : null;
  return (
    <li className={`${cardCls} flex flex-wrap items-center gap-4 p-4`}>
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} alt="" className="h-20 w-36 shrink-0 rounded-2xl object-cover" />
      ) : icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon} alt="" className="size-16 shrink-0 rounded-2xl" />
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-ink">{s.title}</span>
        {s.description && <span className="block text-sm text-ink-subtle">{s.description}</span>}
        <span className="mt-1 block truncate text-xs text-ink-faint">
          {s.courses.length > 1 ? s.courses.map((c) => c.course.title).join(" → ") : t("syllabus.courseCount", { n: s.courses.length })}
          {s.access === "REQUEST" && s.price === 0 && ` · ${t("syllabus.free")}`}
        </span>
        {single && (
          <Link href={`/courses/${single.id}`} className="mt-1 inline-block text-xs font-semibold text-brand-ink hover:underline">
            {t("syllabus.seeInside")} →
          </Link>
        )}
      </span>
      <span className="shrink-0">{children}</span>
    </li>
  );
}
