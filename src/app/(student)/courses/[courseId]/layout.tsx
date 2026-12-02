/**
 * Course pages draw their own outline now (the course page lists chapters, a
 * lesson shows its chapter on the side), so the layout only passes through.
 */
export default function StudentCourseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
