import "server-only";
import { loadArena } from "@/lib/student/arena";
import { courseVisualizations } from "@/lib/playground/courseVisualizations";

/**
 * Everything the arcade-style Playground hub shows for one student (Targhib's
 * game-site redesign, Dec 2026): the daily quest, the set to pick up again,
 * an "adventure map" with one island per chapter that has practice sets, and
 * the animations grouped by kind instead of one card per lesson.
 *
 * Stars are finished Latihan tuntas sets (PracticeProgress.completedAt) and
 * records are drills with a best round — nothing new is stored.
 */

/** A chapter's own Latihan Terpadu is shown as the island's final set. */
const BOSS = /^Latihan Terpadu\b/;
/** "Bab 5: Kombinatorika Dasar" → 5 and "Kombinatorika Dasar". */
const BAB = /^(?:Bab|Chapter|Modul|Module)\s+(\d+)\s*[:.—–-]\s*/i;

export type IslandSet = {
  id: string;
  title: string;
  kind: "MASTERY" | "REVIEW";
  done: boolean;
  mastered: number;
  total: number;
  reviewCount: number | null;
};
export type IslandDrill = { id: string; title: string; best: number | null };
export type Island = {
  chapterId: string;
  num: number;
  title: string;
  stars: number;
  starTotal: number;
  sets: IslandSet[];
  drills: IslandDrill[];
  boss: IslandSet | null;
};
export type MapCourse = { id: string; title: string; islands: Island[] };
export type LabGroup = {
  key: string;
  title: string;
  course: string;
  items: { blockId: string; lessonTitle: string; chapter: string }[];
};

export async function loadPlayground(studentId: string) {
  const [arena, viz] = await Promise.all([loadArena(studentId), courseVisualizations({ studentId })]);
  const items = [...arena.mastery, ...arena.reviews, ...arena.drills];

  const courses = new Map<string, MapCourse>();
  const islands = new Map<string, Island & { order: number }>();
  for (const q of items) {
    let course = courses.get(q.courseId);
    if (!course) courses.set(q.courseId, (course = { id: q.courseId, title: q.course, islands: [] }));
    let island = islands.get(q.chapterId);
    if (!island) {
      const m = q.chapter.match(BAB);
      island = {
        chapterId: q.chapterId,
        order: q.chapterOrder,
        num: m ? Number(m[1]) : 0,
        title: m ? q.chapter.slice(m[0].length) : q.chapter,
        stars: 0,
        starTotal: 0,
        sets: [],
        drills: [],
        boss: null,
      };
      islands.set(q.chapterId, island);
      course.islands.push(island);
    }
    if (q.style === "DRILL") {
      island.drills.push({ id: q.id, title: q.title.replace(/^Drill\s+/, ""), best: q.best });
      continue;
    }
    const set: IslandSet = {
      id: q.id,
      title: q.title,
      kind: q.style === "REVIEW" ? "REVIEW" : "MASTERY",
      done: q.done,
      mastered: q.mastered,
      total: q.total,
      reviewCount: q.reviewCount,
    };
    if (set.kind === "MASTERY") {
      island.starTotal++;
      if (set.done) island.stars++;
    }
    if (set.kind === "MASTERY" && BOSS.test(q.title) && !island.boss) island.boss = set;
    else island.sets.push(set);
  }
  const mapCourses = [...courses.values()]
    .map((c) => {
      const sorted = (c.islands as (Island & { order: number })[]).sort((a, b) => a.order - b.order);
      // Chapters without "Bab N" in their title are numbered by position.
      return {
        ...c,
        islands: sorted.map((isl, i): Island => {
          const { order, ...rest } = isl;
          void order;
          return { ...rest, num: rest.num || i + 1 };
        }),
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  // The set to pick up again: the Latihan tuntas played most recently and not finished.
  const resume =
    arena.mastery
      .filter((q) => !q.done && q.playedAt && q.mastered > 0)
      .sort((a, b) => b.playedAt!.getTime() - a.playedAt!.getTime())[0] ?? null;
  // "You are here": the resume set's chapter, else the first island with sets left to finish.
  const here =
    resume?.chapterId ??
    mapCourses.flatMap((c) => c.islands).find((i) => i.stars < i.starTotal)?.chapterId ??
    mapCourses[0]?.islands[0]?.chapterId ??
    null;
  const hereCourse = mapCourses.find((c) => c.islands.some((i) => i.chapterId === here))?.id ?? mapCourses[0]?.id ?? null;

  const lab = new Map<string, LabGroup>();
  for (const course of viz) {
    for (const chapter of course.chapters) {
      for (const item of chapter.items) {
        const key = `${course.id}:${item.component}`;
        let g = lab.get(key);
        if (!g) lab.set(key, (g = { key, title: item.title, course: course.title, items: [] }));
        g.items.push({ blockId: item.blockId, lessonTitle: item.lessonTitle, chapter: chapter.title });
      }
    }
  }

  const islandsAll = mapCourses.flatMap((c) => c.islands);
  return {
    streak: arena.streak,
    week: { days: arena.week.days, done: [...arena.week.done] },
    stars: islandsAll.reduce((n, i) => n + i.stars, 0),
    starTotal: islandsAll.reduce((n, i) => n + i.starTotal, 0),
    records: arena.drills.filter((d) => d.best !== null).length,
    resume: resume && {
      id: resume.id,
      title: resume.title,
      course: resume.course,
      chapter: resume.chapter,
      num: islandsAll.find((i) => i.chapterId === resume.chapterId)?.num ?? null,
      mastered: resume.mastered,
      total: resume.total,
    },
    map: { courses: mapCourses, here, hereCourse },
    lab: [...lab.values()],
  };
}

export type PlaygroundData = Awaited<ReturnType<typeof loadPlayground>>;
