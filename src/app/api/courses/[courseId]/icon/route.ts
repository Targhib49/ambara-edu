import type { NextRequest } from "next/server";
import { serveCourseImage } from "@/lib/courseImageRoute";

/** A course's square icon; see serveCourseImage for who may see it. */
export async function GET(_request: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  return serveCourseImage(courseId, "iconImagePath");
}
