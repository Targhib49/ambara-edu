"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireTutor } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";
import { ATTACHMENTS_BUCKET, createSupabaseAdminClient } from "@/lib/supabase/admin";
import { MAX_MATERIAL_BYTES } from "@/lib/sessions/materials";

export type MaterialResult = { error?: string; ok?: boolean };
export type UploadTicket = { error?: string; path?: string; token?: string };
export type FinishedUpload = { error?: string; material?: { id: string; fileName: string } };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function tutorsSession(sessionId: string) {
  const tutor = await requireTutor();
  if (!UUID.test(sessionId)) return null;
  return db.session.findFirst({ where: { id: sessionId, tutorId: tutor.id }, select: { id: true } });
}

function revalidateSession(sessionId: string) {
  revalidatePath(`/tutor/sessions/${sessionId}`);
  revalidatePath("/tutor/sessions");
}

/**
 * Step one of attaching a PDF: a one-time signed upload URL, so the browser
 * sends the file straight to storage. Server actions cap request bodies at a
 * few MB, which a slide deck easily passes.
 */
export async function startMaterialUpload(sessionId: string, fileName: string, sizeBytes: number): Promise<UploadTicket> {
  const t = await getT();
  const session = await tutorsSession(sessionId);
  if (!session) return { error: t("sessionMaterials.error.gone") };
  if (!/\.pdf$/i.test(fileName)) return { error: t("sessionMaterials.error.pdfOnly") };
  if (sizeBytes <= 0 || sizeBytes > MAX_MATERIAL_BYTES) return { error: t("sessionMaterials.error.tooBig", { mb: MAX_MATERIAL_BYTES / 1024 / 1024 }) };

  const path = `session-materials/${sessionId}/${randomUUID()}.pdf`;
  const { data, error } = await createSupabaseAdminClient().storage.from(ATTACHMENTS_BUCKET).createSignedUploadUrl(path);
  if (error || !data) return { error: t("sessionMaterials.error.upload") };
  return { path, token: data.token };
}

/** Step two: the file is in storage, so record it against the session. */
export async function finishMaterialUpload(sessionId: string, path: string, fileName: string): Promise<FinishedUpload> {
  const t = await getT();
  const session = await tutorsSession(sessionId);
  if (!session) return { error: t("sessionMaterials.error.gone") };
  if (!path.startsWith(`session-materials/${sessionId}/`) || path.includes("..")) return { error: t("sessionMaterials.error.upload") };

  // Trust the stored object, not the browser, for the size — and that it exists.
  const folder = `session-materials/${sessionId}`;
  const name = path.slice(folder.length + 1);
  const { data: listed } = await createSupabaseAdminClient().storage.from(ATTACHMENTS_BUCKET).list(folder, { search: name });
  const object = listed?.find((o) => o.name === name);
  if (!object) return { error: t("sessionMaterials.error.upload") };
  const sizeBytes = Number((object.metadata as { size?: number } | null)?.size ?? 0);

  const material = await db.sessionMaterial.create({
    data: { sessionId, fileName: fileName.slice(0, 200), storagePath: path, sizeBytes },
    select: { id: true, fileName: true },
  });
  revalidateSession(sessionId);
  return { material };
}

/**
 * Takes a file off the session's list. A page already put on the board keeps
 * pointing at it, so the stored file stays unless no board page uses it.
 */
export async function deleteMaterial(materialId: string): Promise<MaterialResult> {
  const t = await getT();
  const tutor = await requireTutor();
  if (!UUID.test(materialId)) return { error: t("sessionMaterials.error.gone") };
  const material = await db.sessionMaterial.findFirst({
    where: { id: materialId, session: { tutorId: tutor.id } },
    select: { id: true, sessionId: true, storagePath: true, session: { select: { board: { select: { doc: true } } } } },
  });
  if (!material) return { error: t("sessionMaterials.error.gone") };
  const onBoard = JSON.stringify(material.session.board?.doc ?? {}).includes(material.id);
  if (onBoard) return { error: t("sessionMaterials.error.onBoard") };
  await db.sessionMaterial.delete({ where: { id: material.id } });
  await createSupabaseAdminClient().storage.from(ATTACHMENTS_BUCKET).remove([material.storagePath]);
  revalidateSession(material.sessionId);
  return { ok: true };
}
