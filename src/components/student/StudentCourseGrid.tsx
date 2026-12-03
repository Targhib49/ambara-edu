"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SearchIcon } from "@/components/ui/icons";
import { badgeColorForKey } from "@/lib/ui/palette";
import { cardCls, inputCls } from "@/components/ui/styles";
import { useT } from "@/lib/i18n/client";
import { MaintenanceChip } from "@/components/student/MaintenanceChip";

export type StudentCourseCard = {
  id: string;
  title: string;
  description: string;
  /** Subject · level, when the tutor has set them. */
  subject: string;
  coverSrc: string | null;
  maintenance: boolean;
  lessonCount: number;
  /** Null when lesson progress isn't switched on. */
  completed: number | null;
  pct: number | null;
};

// Searching only earns its space once the list is long enough to need it.
const SEARCH_FROM = 6;

export function StudentCourseGrid({ courses }: { courses: StudentCourseCard[] }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return courses;
    return courses.filter((c) => `${c.title} ${c.description} ${c.subject}`.toLowerCase().includes(needle));
  }, [courses, query]);

  if (courses.length === 0) {
    return (
      <div className={`${cardCls} px-5 py-12 text-center`}>
        <p className="text-sm font-medium text-ink-soft">{t("courses.empty")}</p>
        <p className="mt-1 text-sm text-ink-subtle">{t("courses.emptyHint")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {courses.length >= SEARCH_FROM && (
        <div className="relative max-w-sm">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("courses.searchPlaceholder")}
            className={`${inputCls} pl-9`}
          />
        </div>
      )}

      {shown.length === 0 ? (
        <p className={`${cardCls} px-5 py-10 text-center text-sm text-ink-subtle`}>{t("courses.noMatch")}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((course) => (
            <li key={course.id}>
              <Link
                href={`/courses/${course.id}`}
                className={`${cardCls} group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md`}
              >
                <div className="relative">
                {course.maintenance && <MaintenanceChip label={t("course.maintenance")} className="absolute left-2 top-2 shadow-sm" />}
                {course.coverSrc ? (
                  // Signed URL behind a redirect — not something next/image can optimise.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={course.coverSrc} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <div className={`flex aspect-[4/3] items-center justify-center ${badgeColorForKey(course.subject || course.title)}`}>
                    <span className="text-4xl font-semibold opacity-70">{course.title.charAt(0).toUpperCase()}</span>
                  </div>
                )}
                </div>
                <div className="flex flex-1 flex-col p-3">
                  {course.subject && (
                    <p className="truncate text-[11px] font-medium uppercase tracking-wide text-ink-subtle">{course.subject}</p>
                  )}
                  <h2 className="mt-0.5 line-clamp-2 text-sm font-semibold text-ink group-hover:text-brand-ink">{course.title}</h2>
                  {course.description && <p className="mt-1 line-clamp-2 text-xs text-ink-subtle">{course.description}</p>}
                  <div className="mt-auto pt-3">
                    {course.pct === null ? (
                      <p className="text-xs text-ink-faint">{t("courses.lessonsCount", { n: course.lessonCount })}</p>
                    ) : (
                      <>
                        <div className="flex items-baseline justify-between gap-2 text-[11px] text-ink-subtle">
                          <span>{t("courses.lessonsProgress", { done: course.completed ?? 0, total: course.lessonCount })}</span>
                          <span className="font-medium text-ink-soft">{course.pct}%</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
                          <div className="h-full rounded-full bg-brand" style={{ width: `${course.pct}%` }} />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
