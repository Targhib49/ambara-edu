import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export default async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    // Everything except static assets, the Pyodide and JavaScript worker
    // scripts, the React build the web editor's sandboxed preview loads (it
    // sends no cookies), and the
    // EM course widgets. The widgets are iframed inside lesson pages: gating
    // them would render the login page *inside the frame* the moment a session
    // expired, which reads as a broken widget rather than a broken session.
    // They are standalone vector-algebra visualisations — no student data.
    // sql-datasets/ holds the SQL course's practice data, fetched by the SQL
    // worker (vendor/pglite/), which sends no cookies either.
    "/((?!_next/static|_next/image|favicon.ico|pyodide-worker.js|js-worker.js|js-inspect.js|vendor/|sql-datasets/|em-widgets/|api/calendar/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
