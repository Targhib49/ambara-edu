"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Wordmark } from "@/components/ui/StudentSidebar";
import { RatioArt } from "@/components/student/art";
import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/translate";

const features = (t: Translate) => [t("login.feature1"), t("login.feature2"), t("login.feature3")];

/** Supabase's wording is accurate but reads like a system log. */
function friendlyError(t: Translate, message: string) {
  if (/invalid login credentials/i.test(message)) {
    return t("login.invalidCredentials");
  }
  return message;
}

export function LoginScreen() {
  const t = useT();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(friendlyError(t, error.message));
      setPending(false);
      return;
    }
    router.push("/");
    router.refresh();
  }

  const featureTones = ["bg-[#e3ecff] text-[#1d4fd8]", "bg-[#e2f5e9] text-[#157a3c]", "bg-[#fff1e0] text-[#a24a07]"];
  const featureIcons = [
    "M2 5h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z",
    "M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
    "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9",
  ];

  return (
    <main className="student-theme flex min-h-screen flex-1 flex-col bg-canvas text-ink lg:flex-row">
      {/* Brand panel: the same soft blue as the student home's Continue card. */}
      <section className="flex flex-col gap-6 bg-brand-soft px-6 py-7 sm:px-10 lg:w-[46%] lg:justify-between lg:px-14 lg:py-12">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19 12 5l8 14" />
                <path d="M7.5 13.5h9" />
              </svg>
            </span>
            <Wordmark />
          </span>
          <span className="lg:hidden">
            <LanguageToggle />
          </span>
        </div>

        <div className="max-w-md space-y-7">
          <h2 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-ink [text-wrap:balance] sm:text-3xl lg:text-[40px]">
            {t("login.tagline")}
          </h2>
          <div className="hidden lg:block">
            <RatioArt />
          </div>
          <ul className="hidden space-y-3 lg:block">
            {features(t).map((feature, i) => (
              <li key={feature} className="flex items-center gap-3 text-[15px] text-ink-soft">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${featureTones[i]}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={featureIcons[i]} />
                  </svg>
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden text-sm text-ink-muted lg:block">{t("login.footer")}</p>
      </section>

      {/* Form */}
      <section className="flex flex-1 items-start justify-center px-5 pb-12 pt-8 sm:px-10 sm:pt-14 lg:items-center lg:px-16 lg:py-10">
        <div className="w-full max-w-[400px]">
          {/* The switch is here too: the cookie it writes is what the signed-out pages read. */}
          <div className="mb-8 hidden justify-end lg:flex">
            <LanguageToggle />
          </div>
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink">{t("login.welcome")}</h1>
          <p className="mt-1.5 text-[15px] text-ink-muted">{t("login.subtitle")}</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-semibold text-ink">
                {t("createStudent.email")}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 w-full rounded-xl border border-line-strong bg-surface px-4 text-[15px] text-ink placeholder:text-ink-faint focus:border-focus focus:outline-none focus:ring-4 focus:ring-focus/15"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="password" className="block text-sm font-semibold text-ink">
                  {t("login.password")}
                </label>
                <Link href="/forgot" className="text-[13px] font-semibold text-brand-ink hover:underline">
                  {t("login.forgot")}
                </Link>
              </div>
              <div className="flex h-12 items-stretch overflow-hidden rounded-xl border border-line-strong bg-surface focus-within:border-focus focus-within:ring-4 focus-within:ring-focus/15">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-w-0 flex-1 bg-surface px-4 text-[15px] text-ink focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                  className="w-12 text-ink-subtle hover:text-ink focus-visible:text-ink focus-visible:outline-none"
                >
                  {showPassword ? (
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
                      <path d="M3 3l14 14M8.3 8.4a2.5 2.5 0 003.4 3.4M6.1 6.2C4.2 7.3 2.9 9 2.5 10c.9 2.3 3.8 5.5 7.5 5.5 1.4 0 2.7-.4 3.8-1.1M9 4.6c.3 0 .7-.1 1-.1 3.7 0 6.6 3.2 7.5 5.5-.3.8-.9 1.8-1.7 2.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
                      <path d="M2.5 10c.9-2.3 3.8-5.5 7.5-5.5s6.6 3.2 7.5 5.5c-.9 2.3-3.8 5.5-7.5 5.5S3.4 12.3 2.5 10z" strokeLinejoin="round" />
                      <circle cx="10" cy="10" r="2.5" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-danger-line bg-danger-wash px-4 py-3 text-sm text-danger-ink">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-4 text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(42,92,240,0.6)] hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus/30 disabled:opacity-60"
            >
              {pending && (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 animate-spin" aria-hidden>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                  <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
              {pending ? t("login.signingIn") : t("login.signIn")}
            </button>
          </form>

          <p className="mt-8 rounded-2xl bg-surface px-4 py-3.5 text-center text-sm text-ink-muted ring-1 ring-line">{t("login.noAccount")}</p>
        </div>
      </section>
    </main>
  );
}
