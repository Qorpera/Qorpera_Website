"use client";

import { FadeIn } from "@/components/motion-primitives";

/* ──────────────────────────────────────────────────────────────
   BlogPostShell — editorial blog post layout.

   Design system
     Display / UI    : Qorpera Sans (var(--font-sans))
     Titles / heads  : Qorpera Serif (var(--font-serif))
     Long-form body  : Qorpera Sans (var(--font-sans)) — honours
                       the site's stated body font choice and
                       pairs naturally with the papery hero
     Column          : 720px reading column inside a 1100px
                       article, so wide figures (hero, diagrams)
                       can sit in a slightly larger frame
     Type scale      : 1.2 modular — 17/20/22/30/48 …
     Vertical rhythm : ~8px baseline, generous gaps above H2
     Title block     : kicker, H1, deck, meta — then hero below
   ────────────────────────────────────────────────────────────── */

export function BlogPostShell({
  kicker,
  title,
  deck,
  publishedOn,
  hero,
  children,
}: {
  kicker: string;
  title: string;
  deck?: string;
  publishedOn: string;
  /** Optional hero figure rendered below the title block. */
  hero?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-[1100px] px-5 pb-28 pt-10 sm:px-6 sm:pt-16">
      <header className="mx-auto max-w-[920px] pb-8 text-center sm:pb-10">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--ink)]">
            {kicker}
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h1 className="mt-4 font-serif text-[clamp(36px,5vw,56px)] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ink)]">
            {title}
          </h1>
        </FadeIn>
        {deck ? (
          <FadeIn delay={0.14}>
            <p className="mx-auto mt-5 max-w-[640px] font-serif text-[18px] italic leading-[1.5] text-[var(--ink-soft)]">
              {deck}
            </p>
          </FadeIn>
        ) : null}
        <FadeIn delay={0.2}>
          <p className="mt-5 font-sans text-[13px] tracking-[0.02em] text-[var(--ink-muted)]">
            {publishedOn}
          </p>
        </FadeIn>
      </header>

      {hero ? (
        <FadeIn delay={0.26}>
          <div className="mb-14 sm:mb-16">{hero}</div>
        </FadeIn>
      ) : null}

      {children}
    </article>
  );
}

/* ──────────────────────────────────────────────────────────────
   Post content primitives

   Each text primitive centers itself at 720px inside the wider
   1100px article container — so figures can span wider than
   prose without breakouts. Body text sits in Qorpera Sans;
   headings use Qorpera Serif for an editorial display contrast.
   ────────────────────────────────────────────────────────────── */

const TEXT_COL = "mx-auto max-w-[720px]";

export function Lead({ children }: { children: React.ReactNode }) {
  return (
    <div className={TEXT_COL}>
      <p className="mb-8 font-sans text-[22px] leading-[1.45] tracking-[-0.01em] text-[var(--ink)]">
        {children}
      </p>
    </div>
  );
}

export function Para({ children }: { children: React.ReactNode }) {
  return (
    <div className={TEXT_COL}>
      <p className="mb-6 font-sans text-[19px] font-medium leading-[1.5] tracking-[-0.006em] text-[var(--ink-soft)]">
        {children}
      </p>
    </div>
  );
}

export function H2({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div className={TEXT_COL}>
      <h2
        id={id}
        className="mt-16 mb-5 scroll-mt-24 font-serif text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--ink)]"
      >
        {children}
      </h2>
    </div>
  );
}

export function H3({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div className={TEXT_COL}>
      <h3
        id={id}
        className="mt-10 mb-3 scroll-mt-24 font-serif text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--ink)]"
      >
        {children}
      </h3>
    </div>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return (
    <div className={TEXT_COL}>
      <ul className="mb-7 list-disc space-y-2.5 pl-5 font-sans text-[19px] font-medium leading-[1.5] tracking-[-0.006em] text-[var(--ink-soft)] marker:text-[var(--ink-muted)]">
        {children}
      </ul>
    </div>
  );
}

export function Quote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution?: string;
}) {
  return (
    <div className={TEXT_COL}>
      <blockquote className="my-9 border-l-2 border-[var(--border)] pl-5 font-serif text-[19px] italic leading-[1.6] text-[var(--ink)]">
        <span>{children}</span>
        {attribution ? (
          <footer className="mt-3 font-sans text-[13px] not-italic text-[var(--ink-muted)]">
            — {attribution}
          </footer>
        ) : null}
      </blockquote>
    </div>
  );
}

export function Figure({
  children,
  caption,
  wide = false,
}: {
  children: React.ReactNode;
  caption?: string;
  wide?: boolean;
}) {
  return (
    <figure className={`my-14 ${wide ? "" : "mx-auto max-w-[720px]"}`}>
      <div>{children}</div>
      {caption ? (
        <figcaption
          className={`mt-3 font-sans text-[13px] leading-[1.55] text-[var(--ink-muted)] ${wide ? "mx-auto max-w-[720px]" : ""}`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Divider() {
  return (
    <div className={TEXT_COL}>
      <hr className="my-12 border-0 border-t border-[var(--border)]" />
    </div>
  );
}

/* ── Inline emphasis (optional helpers) ─────────────────────── */

export function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-[var(--ink)]">{children}</strong>;
}

export function I({ children }: { children: React.ReactNode }) {
  return <em className="italic">{children}</em>;
}

export function Link({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-[3px] transition hover:decoration-[var(--accent)]"
    >
      {children}
    </a>
  );
}
