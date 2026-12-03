import { requireTutor } from "@/lib/auth";
import { SyllabusWorkspace } from "./workspace";

/**
 * The syllabi and the requests waiting on them. A syllabus is a course of
 * study — several courses in order, each opening when the one before it is
 * passed — so this screen is about shape and access, not content.
 */
export default async function TutorSyllabiPage() {
  await requireTutor();
  return <SyllabusWorkspace />;
}
