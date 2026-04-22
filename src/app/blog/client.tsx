"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion-primitives";
import { POSTS } from "@/lib/blog-posts";

export function BlogIndexClient() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-5 pb-28 pt-10 sm:px-6 sm:pt-16">
      <header className="pb-14">
        <FadeIn>
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[2.2px] text-[var(--ink-muted)]">
            Blog
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h1 className="mt-5 font-sans text-[clamp(32px,4vw,44px)] font-semibold leading-[1.15] tracking-[-0.6px] text-[var(--ink)]">
            Engineering notes on business AI.
          </h1>
        </FadeIn>
        <FadeIn delay={0.14}>
          <p className="mt-5 font-sans text-[19px] leading-[1.55] text-[var(--ink-soft)]">
            How we think about building AI agents that are reliable enough to trust with real business decisions. Architecture, memory, context engineering, and the body around frontier models.
          </p>
        </FadeIn>
      </header>

      <ul className="space-y-12">
        {POSTS.map((post, i) => (
          <FadeIn key={post.slug} delay={0.2 + i * 0.06}>
            <li>
              <article>
                <p className="font-sans text-[13px] text-[var(--ink-muted)]">
                  <span className="uppercase tracking-[1.5px] text-[var(--ink-muted)]">
                    {post.kicker}
                  </span>
                  {"  ·  "}
                  <time dateTime={post.publishedIso}>{post.publishedOn}</time>
                  {"  ·  "}
                  {post.readingTime}
                </p>
                <h2 className="mt-3 font-sans text-[26px] font-semibold leading-[1.22] tracking-[-0.3px] text-[var(--ink)]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="no-underline text-inherit transition hover:text-[var(--accent)]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 font-sans text-[17px] leading-[1.65] text-[var(--ink-soft)]">
                  {post.deck}
                </p>
                <p className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-sans text-[14px] font-medium text-[var(--accent)] no-underline underline-offset-[3px] hover:underline"
                  >
                    Read post →
                  </Link>
                </p>
              </article>
            </li>
          </FadeIn>
        ))}
      </ul>
    </div>
  );
}
