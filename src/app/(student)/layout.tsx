import { requireStudent } from "@/lib/auth";
import { StudentSidebar } from "@/components/ui/StudentSidebar";
import { StudentTopBar } from "@/components/ui/StudentTopBar";
import { getLanguage } from "@/lib/i18n/server";
import { LanguageProvider } from "@/lib/i18n/client";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const student = await requireStudent();
  // Resolved once here so every client component in the shell reads the same one.
  const language = await getLanguage();
  return (
    <LanguageProvider language={language}>
      <div className="student-theme flex min-h-screen w-full flex-1 bg-canvas text-ink">
        <StudentSidebar name={student.name} />
        <div className="flex min-w-0 flex-1 flex-col">
          <StudentTopBar userName={student.name} email={student.email} studentGroup={student.studentGroup} />
          <main className="flex-1 bg-canvas">{children}</main>
        </div>
      </div>
    </LanguageProvider>
  );
}
