"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { updateProfile, changePassword, type ProfileState } from "@/lib/actions/profile";
import { setLanguage } from "@/lib/actions/language";
import { LANGUAGES, type Language } from "@/lib/i18n/messages";
import { useLanguage, useT } from "@/lib/i18n/client";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { Card } from "./Card";
import { Field, Input, Select } from "./Field";

// Shared by the tutor and student profile pages — both roles edit the same
// three things (name, email, password), so unlike the top bars there's real
// logic worth sharing here.
export function ProfileForms({ name, email }: { name: string; email: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-2">
      <AccountDetailsForm name={name} email={email} />
      <ChangePasswordForm />
    </div>
  );
}

// Each language in its own name, so it reads right whichever one is on.
const LANGUAGE_NAME: Record<Language, string> = { ID: "Bahasa Indonesia", EN: "English" };

function Result({ state }: { state: ProfileState }) {
  if (state.error) return <Alert tone="danger">{state.error}</Alert>;
  if (state.success) return <Alert tone="success">{state.success}</Alert>;
  return null;
}

/**
 * Name and email. With `withLanguage` it also picks the interface language,
 * saved on the account like the top bar's ID/EN switch.
 */
export function AccountDetailsForm({
  name,
  email,
  withLanguage = false,
  nameLabel,
  emailLabel,
  title,
}: {
  name: string;
  email: string;
  withLanguage?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  title?: string;
}) {
  const t = useT();
  const current = useLanguage();
  const router = useRouter();
  const [state, formAction, pending] = useActionState<ProfileState, FormData>(async (prev, formData) => {
    // Language first, so the confirmation below comes back in the new one.
    const language = String(formData.get("language") ?? "") as Language;
    const switching = withLanguage && LANGUAGES.includes(language) && language !== current;
    if (switching) await setLanguage(language);
    const result = await updateProfile(prev, formData);
    if (switching) router.refresh();
    return result;
  }, {});

  return (
    <Card>
      <form action={formAction} className="space-y-4">
        <h2 className="font-display text-[17px] font-bold text-ink">{title ?? t("profile.accountDetails")}</h2>
        <Field label={nameLabel ?? t("createStudent.fullName")} htmlFor="profile-name">
          <Input id="profile-name" name="name" required defaultValue={name} autoComplete="name" />
        </Field>
        <Field label={emailLabel ?? t("createStudent.email")} htmlFor="profile-email" hint={t("profile.emailHint")}>
          <Input id="profile-email" name="email" type="email" required defaultValue={email} autoComplete="email" />
        </Field>
        {withLanguage && (
          <Field label={t("profile.language")} htmlFor="profile-language">
            <Select id="profile-language" name="language" defaultValue={current}>
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {LANGUAGE_NAME[l]}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Result state={state} />
        <Button type="submit" disabled={pending}>
          {pending ? t("action.saving") : t("courseEditor.saveChanges")}
        </Button>
      </form>
    </Card>
  );
}

/** `bare` drops the card and heading, for use inside a slide-over that has its own. */
export function ChangePasswordForm({ bare = false }: { bare?: boolean }) {
  const t = useT();
  const [state, formAction, pending] = useActionState<ProfileState, FormData>(changePassword, {});

  const form = (
      <form action={formAction} className="space-y-4">
        {!bare && <h2 className="font-display text-[17px] font-bold text-ink">{t("profile.changePassword")}</h2>}
        <Field label={t("profile.currentPassword")} htmlFor="profile-current-password">
          <Input id="profile-current-password" name="currentPassword" type="password" required autoComplete="current-password" />
        </Field>
        <Field label={t("profile.newPassword")} htmlFor="profile-new-password">
          <Input
            id="profile-new-password"
            name="newPassword"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder={t("profile.min8")}
          />
        </Field>
        <Field label={t("profile.confirmPassword")} htmlFor="profile-confirm-password">
          <Input id="profile-confirm-password" name="confirmPassword" type="password" required minLength={8} autoComplete="new-password" />
        </Field>
        <Result state={state} />
        <Button type="submit" disabled={pending}>
          {pending ? t("profile.changing") : t("profile.changePassword")}
        </Button>
      </form>
  );
  return bare ? form : <Card>{form}</Card>;
}
