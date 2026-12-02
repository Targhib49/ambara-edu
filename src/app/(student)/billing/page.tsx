import { redirect } from "next/navigation";

/** Old sidebar shortcut; billing now lives on the profile. Invoice pages stay at /billing/[id]. */
export default function StudentBillingPage() {
  redirect("/profile?tab=billing");
}
