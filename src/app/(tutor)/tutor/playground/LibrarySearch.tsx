"use client";

import Link from "next/link";
import { useState } from "react";
import { useT } from "@/lib/i18n/client";

export type LibraryCard = { slug: string; title: string; blurb: string | null; used: number };

// A soft tint per card, so the grid reads as a set of different things.
const TINTS = ["bg-[#e2f5e9]", "bg-[#17203a]", "bg-[#efe8ff]", "bg-[#e3f3f8]", "bg-[#fff4e3]", "bg-brand-soft"];

/** The animation library, filtered as you type. */
export function LibrarySearch({ items, basePath }: { items: LibraryCard[]; basePath: string }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = q ? items.filter((i) => `${i.title} ${i.blurb ?? ""}`.toLowerCase().includes(q)) : items;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[19px] font-bold text-ink">{t("tutorPlayground.library")}</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`${basePath}?tab=courses`} className="text-sm font-semibold text-brand-ink hover:underline">
            {t("tutorPlayground.byCourse")} →
          </Link>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t("tutorPlayground.searchLibrary")}
            placeholder={t("tutorPlayground.searchLibrary")}
            className="h-10 w-full rounded-[11px] border border-line-strong bg-surface px-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-brand sm:w-56"
          />
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-6 text-center text-sm text-ink-subtle">{t("tutorPlayground.noMatch")}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {shown.map((item) => (
            <li key={item.slug}>
              <Link
                href={`${basePath}/${item.slug}`}
                title={item.blurb ?? undefined}
                className="flex h-full flex-col gap-1.5 rounded-2xl border border-line bg-surface p-3.5 hover:border-brand-line"
              >
                <span aria-hidden className={`h-[60px] rounded-[10px] ${TINTS[items.indexOf(item) % TINTS.length]}`} />
                <span className="text-sm font-semibold text-ink">{item.title}</span>
                <span className={`text-xs ${item.used ? "text-success-ink" : "text-ink-subtle"}`}>
                  {item.used ? t("tutorPlayground.usedIn", { n: item.used }) : t("playgroundCards.notInLesson")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
