"use client";

import { useActionState, useState } from "react";
import { removeCourseCover, removeCourseIcon, setCourseCover, setCourseIcon, type CoverState } from "@/lib/actions/courses";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { useT } from "@/lib/i18n/client";

const MAX_BYTES = 3 * 1024 * 1024;

export function coverSrc(courseId: string, coverImagePath: string) {
  return `/api/courses/${courseId}/cover?v=${encodeURIComponent(coverImagePath)}`;
}

/**
 * Upload or remove one course image: the landscape cover (default) or, with
 * kind="icon", the square icon. Both post the file as "cover".
 */
export function CourseCoverForm({
  courseId,
  coverImagePath,
  kind = "cover",
}: {
  courseId: string;
  coverImagePath: string | null;
  kind?: "cover" | "icon";
}) {
  const t = useT();
  const icon = kind === "icon";
  const [state, formAction] = useActionState<CoverState, FormData>((icon ? setCourseIcon : setCourseCover).bind(null, courseId), {});
  const [preview, setPreview] = useState<string | null>(null);
  const [clientError, setClientError] = useState<string | null>(null);

  const current =
    preview ?? (coverImagePath ? (icon ? `/api/courses/${courseId}/icon?v=${encodeURIComponent(coverImagePath)}` : coverSrc(courseId, coverImagePath)) : null);

  return (
    <section className="max-w-xl rounded-xl border border-line bg-surface p-4">
      <h2 className="text-sm font-medium text-ink">{t(icon ? "courseEditor.iconImage" : "courseEditor.coverImage")}</h2>
      <p className="mt-0.5 text-xs text-ink-subtle">{t(icon ? "icon.hint" : "cover.hint")}</p>

      <div
        className={`mt-3 overflow-hidden rounded-lg border border-dashed border-line-strong bg-surface-muted ${icon ? "aspect-square w-28" : "aspect-[16/9] w-full"}`}
      >
        {current ? (
          // A signed, short-lived storage URL behind a redirect (or a local blob
          // preview) — not a static asset next/image can optimise.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current} alt={t(icon ? "icon.alt" : "cover.alt")} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-center text-xs text-ink-faint">{t(icon ? "icon.none" : "cover.none")}</div>
        )}
      </div>

      <form
        action={formAction}
        onSubmit={(e) => {
          const file = (e.currentTarget.elements.namedItem("cover") as HTMLInputElement | null)?.files?.[0];
          if (file && file.size > MAX_BYTES) {
            e.preventDefault();
            setClientError(t("cover.tooBig"));
          }
        }}
        className="mt-3 flex flex-wrap items-center gap-2"
      >
        <input
          type="file"
          name="cover"
          accept="image/jpeg,image/png,image/webp"
          required
          onChange={(e) => {
            const file = e.target.files?.[0];
            setClientError(null);
            if (preview) URL.revokeObjectURL(preview);
            setPreview(file ? URL.createObjectURL(file) : null);
          }}
          className="min-w-0 flex-1 text-sm text-ink-muted file:mr-3 file:rounded-md file:border-0 file:bg-surface-sunken file:px-3 file:py-1.5 file:text-sm file:text-ink-soft hover:file:bg-zinc-200"
        />
        <SubmitButton
          pendingLabel={t("action.uploading")}
          className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-50"
        >
          {t("cover.upload")}
        </SubmitButton>
      </form>

      {coverImagePath && !preview && (
        <form action={(icon ? removeCourseIcon : removeCourseCover).bind(null, courseId)} className="mt-2">
          <SubmitButton pendingLabel={t("cover.removing")} className="text-xs text-danger hover:underline disabled:opacity-50">
            {t(icon ? "icon.remove" : "cover.remove")}
          </SubmitButton>
        </form>
      )}

      {(clientError || state.error) && <p className="mt-2 text-sm text-danger">{clientError ?? state.error}</p>}
      {!clientError && state.success && <p className="mt-2 text-sm text-success-ink">{state.success}</p>}
    </section>
  );
}
