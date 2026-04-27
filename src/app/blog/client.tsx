"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FadeIn } from "@/components/motion-primitives";
import { HarnessHero } from "@/components/harness-hero";
import { POSTS } from "@/lib/blog-posts";

/* ──────────────────────────────────────────────────────────────
   Research index — editorial layout.

     • Header: Anthropic-style two-column — kicker + title left,
       description right. Sets the newsroom register.
     • Featured: the latest post gets hero treatment — category,
       date, big title, deck, neutral "Read post →".
     • Archive: a DATE · CATEGORY · TITLE table that scales to
       many posts. Hidden when there's only one post.
   ────────────────────────────────────────────────────────────── */

export function BlogIndexClient() {
  const visiblePosts = useMemo(() => POSTS.filter((p) => !p.draft), []);
  const featured = visiblePosts.find((p) => !p.comingSoon);
  const [query, setQuery] = useState("");

  // Published posts first (in their declared order), then coming-soon
  // placeholders — regardless of dates.
  const ordered = useMemo(() => {
    const published = visiblePosts.filter((p) => !p.comingSoon);
    const upcoming = visiblePosts.filter((p) => p.comingSoon);
    return [...published, ...upcoming];
  }, [visiblePosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ordered;
    return ordered.filter((p) =>
      [p.title, p.kicker, p.deck].some((field) =>
        field.toLowerCase().includes(q),
      ),
    );
  }, [query, ordered]);

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-28 pt-10 sm:pt-16 lg:px-10">
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="border-b-[3px] border-[var(--ink)] pb-5 text-center md:pb-6">
        <FadeIn>
          <h1
            className="font-sans text-[clamp(32px,4.5vw,56px)] font-black leading-[1] tracking-[-0.04em] text-[var(--ink)]"
            style={{ WebkitTextStroke: "1.5px currentColor" }}
          >
            RESEARCH
          </h1>
        </FadeIn>
        <FadeIn delay={0.08}>
          <p className="mt-4 font-serif text-[15px] italic leading-[1.5] text-[var(--ink-soft)]">
            Notes on architecture, memory, and supervised AI execution.
          </p>
        </FadeIn>
      </header>

      {/* ── Featured: latest post ──────────────────────────── */}
      {featured ? (
        <FadeIn delay={0.14}>
          <section className="border-b border-[var(--border)] py-14 md:py-20">
            <Link
              href={`/blog/${featured.slug}`}
              className="group block no-underline text-inherit"
            >
              <div className="relative min-h-[480px] overflow-hidden rounded-[24px] md:min-h-[600px]">
                {/* Background: harness SVG covers the card */}
                <div className="pointer-events-none absolute inset-0">
                  <HarnessHero asBackground />
                </div>
                {/* Localized readability haze — behind the text only, fades out toward the rest of the card */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 65% at 22% 32%, rgba(236,232,222,0.88) 0%, rgba(236,232,222,0.6) 32%, rgba(236,232,222,0) 62%)",
                  }}
                />
                {/* Content */}
                <div className="relative p-8 md:p-14">
                  <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
                    Latest
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(30px,3.8vw,44px)] font-normal italic leading-[1.05] tracking-[-0.035em] text-[var(--ink)] decoration-[var(--ink)]/40 underline-offset-[6px] group-hover:underline">
                    {featured.title}
                  </h2>
                  <p className="mt-5 max-w-[620px] font-serif text-[19px] leading-[1.5] text-[var(--ink-soft)]">
                    {featured.deck}
                  </p>
                  <p className="mt-6 font-sans text-[14px] font-medium text-[var(--ink-soft)]">
                    Read post →
                  </p>
                </div>
              </div>
            </Link>
          </section>
        </FadeIn>
      ) : null}

      {/* ── Archive table ──────────────────────────────────── */}
      {visiblePosts.length > 0 ? (
        <FadeIn delay={0.2}>
          <section className="pt-14 md:pt-20">
            <div className="mb-8 flex items-center gap-6">
              <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[2.2px] text-[var(--ink-muted)]">
                All research
              </p>
              <label className="relative flex w-full max-w-[260px] items-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute left-3 h-[15px] w-[15px] text-[var(--ink-muted)]"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full rounded-full border border-[var(--border)] bg-transparent py-2 pl-9 pr-4 font-sans text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-soft)] focus:outline-none"
                />
              </label>
            </div>
            <div className="grid grid-cols-[110px_140px_1fr] gap-x-6 border-t border-[var(--border)] font-sans text-[12px] font-semibold uppercase tracking-[1.5px] text-[var(--ink-muted)] sm:grid-cols-[140px_180px_1fr] sm:gap-x-10">
              <div className="py-4">Date</div>
              <div className="py-4">Category</div>
              <div className="py-4">Title</div>
            </div>
            <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {filtered.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid grid-cols-[110px_140px_1fr] items-baseline gap-x-6 py-5 no-underline sm:grid-cols-[140px_180px_1fr] sm:gap-x-10"
                  >
                    {post.comingSoon ? (
                      <span className="font-sans text-[14px] italic text-[var(--ink-muted)]">
                        Coming soon
                      </span>
                    ) : (
                      <time
                        dateTime={post.publishedIso}
                        className="font-sans text-[14px] text-[var(--ink-muted)]"
                      >
                        {post.publishedOn}
                      </time>
                    )}
                    <span className="font-sans text-[14px] text-[var(--ink-muted)]">
                      {post.kicker}
                    </span>
                    <span className="font-sans text-[17px] font-medium leading-[1.35] text-[var(--ink)] decoration-[var(--ink)]/40 underline-offset-[4px] transition group-hover:underline">
                      {post.title}
                    </span>
                  </Link>
                </li>
              ))}
              {filtered.length === 0 ? (
                <li className="py-8 text-center font-sans text-[14px] text-[var(--ink-muted)]">
                  No posts match &ldquo;{query}&rdquo;.
                </li>
              ) : null}
            </ul>
          </section>
        </FadeIn>
      ) : null}
    </div>
  );
}
