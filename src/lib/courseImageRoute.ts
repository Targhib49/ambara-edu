import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ATTACHMENTS_BUCKET, createSupabaseAdminClient } from "@/lib/supabase/admin";
import { requireUuids } from "@/lib/params";

/**
 * One of a course's images (cover or icon), for tutors, students enrolled on
 * it, and any student when the course is listed on Explore (published and open
 * to all, or in a published syllabus). Redirects to a short-lived signed URL, like lesson attachments. Callers
 * put the storage path in the query string as a version, so a replaced image
 * gets a new URL and the browser can cache each one without ever showing a
 * stale image.
 */
export async function serveCourseImage(courseId: string, field: "coverImagePath" | "iconImagePath") {
  const user = await getCurrentUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });

  requireUuids(courseId);
  const course = await db.course.findUnique({
    where: { id: courseId },
    select: { coverImagePath: true, iconImagePath: true, status: true, access: true },
  });
  const storagePath = course?.[field];
  if (!storagePath) return new NextResponse("Not found", { status: 404 });

  if (user.role !== "TUTOR") {
    const enrolled = await db.enrollment.findUnique({
      where: { studentId_courseId: { studentId: user.id, courseId } },
    });
    const listed =
      course!.status === "PUBLISHED" &&
      (course!.access === "OPEN" ||
        (await db.syllabusCourse.count({ where: { courseId, syllabus: { status: "PUBLISHED" } } })) > 0);
    if (!enrolled && !listed) return new NextResponse("Not found", { status: 404 });
  }

  const { data, error } = await createSupabaseAdminClient().storage.from(ATTACHMENTS_BUCKET).createSignedUrl(storagePath, 60 * 60);
  if (error || !data) return new NextResponse("Could not load image", { status: 500 });

  const res = NextResponse.redirect(data.signedUrl);
  // Just under the signed URL's lifetime, so a cached redirect never points at
  // an expired link.
  res.headers.set("Cache-Control", "private, max-age=3000");
  return res;
}

/** Versioned URLs for a course's images, or null when it has none. */
export const courseCoverSrc = (c: { id: string; coverImagePath: string | null }) =>
  c.coverImagePath ? `/api/courses/${c.id}/cover?v=${encodeURIComponent(c.coverImagePath)}` : null;
export const courseIconSrc = (c: { id: string; iconImagePath: string | null }) =>
  c.iconImagePath ? `/api/courses/${c.id}/icon?v=${encodeURIComponent(c.iconImagePath)}` : null;
