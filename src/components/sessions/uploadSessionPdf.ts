"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { finishMaterialUpload, startMaterialUpload } from "@/lib/actions/sessionMaterials";

/** Same bucket as every other private file (see ATTACHMENTS_BUCKET, server-only). */
const BUCKET = "attachments";

/**
 * Attaches a PDF to a session: asks the server for a one-time upload URL,
 * sends the file straight to storage, then records it. Returns the new
 * material, or an error message to show.
 */
export async function uploadSessionPdf(
  sessionId: string,
  file: File
): Promise<{ material?: { id: string; fileName: string }; error?: string }> {
  // The server checks the size and type too; this is the size check it does,
  // made before anything is sent.
  const ticket = await startMaterialUpload(sessionId, file.name, file.size);
  if (ticket.error || !ticket.path || !ticket.token) return { error: ticket.error ?? "upload failed" };
  const { error } = await createSupabaseBrowserClient()
    .storage.from(BUCKET)
    .uploadToSignedUrl(ticket.path, ticket.token, file, { contentType: "application/pdf" });
  if (error) return { error: error.message };
  return finishMaterialUpload(sessionId, ticket.path, file.name);
}
