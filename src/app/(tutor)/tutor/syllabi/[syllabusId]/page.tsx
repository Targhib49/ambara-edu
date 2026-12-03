import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { requireUuids } from "@/lib/params";
import { SyllabusWorkspace } from "../workspace";

/** One syllabus selected in the syllabi workspace: its courses, order and pass marks. */
export default async function SyllabusBuilderPage({ params }: { params: Promise<{ syllabusId: string }> }) {
  await requireTutor();
  const { syllabusId } = await params;
  requireUuids(syllabusId);
  if (!(await db.syllabus.findUnique({ where: { id: syllabusId }, select: { id: true } }))) notFound();
  return <SyllabusWorkspace selectedId={syllabusId} />;
}
