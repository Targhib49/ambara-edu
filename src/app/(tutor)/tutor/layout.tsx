import { requireTutor } from "@/lib/auth";
import { TutorSidebar } from "@/components/ui/TutorSidebar";
import { TutorTopBar } from "@/components/ui/TutorTopBar";
import { getLanguage } from "@/lib/i18n/server";
import { LanguageProvider } from "@/lib/i18n/client";
import { tutorNavBadges } from "@/lib/tutor/navBadges";

export default async function TutorLayout({ children }: { children: React.ReactNode }) {
  const tutor = await requireTutor();
  // Resolved once here so every client component in the shell reads the same one.
  const language = await getLanguage();
  const badges = await tutorNavBadges(tutor.id);
  return (
    <LanguageProvider language={language}>
      <div className="tutor-theme flex min-h-screen w-full flex-1 bg-canvas text-ink">
        <TutorSidebar name={tutor.name} badges={badges} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TutorTopBar userName={tutor.name} email={tutor.email} />
          <main className="flex-1 bg-canvas">{children}</main>
        </div>
      </div>
    </LanguageProvider>
  );
}
