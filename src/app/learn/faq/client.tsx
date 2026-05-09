"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  FAQ_CATEGORIES,
  QORPERA_FAQ_INDEX,
  type FaqCategory,
  type QorperaFaqEntry,
} from "@/lib/qorpera-faq-index";

const ALL = "All";
type Filter = typeof ALL | FaqCategory;
const FILTER_OPTIONS: Filter[] = [ALL, ...FAQ_CATEGORIES];

function matches(entry: QorperaFaqEntry, query: string) {
  if (!query.trim()) return true;
  const haystack = [
    entry.question,
    entry.answer,
    entry.href,
    entry.linkLabel,
    entry.category,
    ...entry.keywords,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.trim().toLowerCase());
}

export function FaqSearchClient() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>(ALL);

  const results = useMemo(
    () =>
      QORPERA_FAQ_INDEX.filter((entry) => filter === ALL || entry.category === filter).filter(
        (entry) => matches(entry, query),
      ),
    [filter, query],
  );

  const groupedEntries = useMemo(
    () =>
      FAQ_CATEGORIES.map((category) => ({
        category,
        entries: QORPERA_FAQ_INDEX.filter((entry) => entry.category === category),
      })).filter((group) => group.entries.length > 0),
    [],
  );

  return (
    <main className="bg-[var(--surface)] text-[var(--ink)]">
      <section className="border-b border-[var(--border)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="mx-auto max-w-[900px] font-sans text-[clamp(42px,7vw,88px)] font-black leading-[0.95] tracking-[-0.03em]">
            Search Qorpera
          </h1>

          <div className="mx-auto mt-10 max-w-3xl text-left">
            <label
              htmlFor="qorpera-faq-search"
              className="font-sans text-[12px] font-semibold uppercase tracking-[1.7px] text-[var(--ink)]/55"
            >
              Search
            </label>
            <input
              id="qorpera-faq-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try: Atlas, supervised execution, data hosting, sales operations..."
              className="mt-2 w-full rounded-[8px] border border-[var(--border)] bg-white px-4 py-3 font-sans text-[16px] text-[var(--ink)] outline-none transition placeholder:text-[var(--ink-muted)] focus:border-[var(--ink)]"
            />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {FILTER_OPTIONS.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-[6px] border px-3 py-2 font-sans text-[13px] font-semibold transition ${
                  filter === category
                    ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                    : "border-[var(--border)] bg-white text-[var(--ink)] hover:border-[var(--ink)]/40"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-sans text-[28px] font-bold tracking-[-0.02em]">
              Results
            </h2>
            <p className="font-sans text-[13px] text-[var(--ink-muted)]">
              {results.length} {results.length === 1 ? "page" : "pages"}
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {results.map((entry) => (
              <article
                key={`${entry.href}-${entry.question}`}
                className="rounded-[8px] border border-[var(--border)] bg-white p-6"
              >
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[1.6px] text-[#d25845]">
                  {entry.category}
                </p>
                <h3 className="mt-3 font-sans text-[22px] font-bold leading-[1.15] tracking-[-0.01em]">
                  {entry.question}
                </h3>
                <p className="mt-3 font-serif text-[16px] leading-[1.6] text-[var(--ink-soft)]">
                  {entry.answer}
                </p>
                <Link
                  href={entry.href}
                  className="mt-5 inline-block font-sans text-[14px] font-semibold text-[var(--ink)] underline-offset-[4px] hover:underline"
                >
                  {entry.linkLabel} →
                </Link>
              </article>
            ))}
          </div>

          {results.length === 0 && (
            <div className="mt-6 rounded-[8px] border border-[var(--border)] bg-[var(--surface-warm)] p-8">
              <p className="font-serif text-[18px] italic text-[var(--ink)]">
                No exact match. Try a broader query like “AI adoption”, “Atlas”, “Work”, or
                “security”.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--surface-warm)] px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            Browse all
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            {groupedEntries.map((group) => (
              <section key={group.category}>
                <h2 className="font-sans text-[24px] font-bold tracking-[-0.01em]">
                  {group.category}
                </h2>
                <div className="mt-4 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                  {group.entries.map((entry) => (
                    <article key={`${group.category}-${entry.question}`} className="py-5">
                      <h3 className="font-sans text-[18px] font-bold leading-[1.25]">
                        {entry.question}
                      </h3>
                      <p className="mt-2 font-serif text-[15px] leading-[1.6] text-[var(--ink-soft)]">
                        {entry.answer}
                      </p>
                      <Link
                        href={entry.href}
                        className="mt-3 inline-block font-sans text-[13px] font-semibold text-[var(--ink)] underline-offset-[4px] hover:underline"
                      >
                        {entry.linkLabel} →
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
