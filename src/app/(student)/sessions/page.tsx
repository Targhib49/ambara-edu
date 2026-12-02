import { redirect } from "next/navigation";

/** Old sidebar shortcut; sessions now live on the profile. Kept so bookmarks still land. */
export default function StudentSessionsPage() {
  redirect("/profile?tab=sessions");
}
