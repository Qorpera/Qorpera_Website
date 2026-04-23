import Link from "next/link";

/* ──────────────────────────────────────────────────────────────
   Doc page primitives — editorial register.

   Display / UI  : DM Sans (var(--font-sans))
   Body          : Newsreader serif (var(--font-serif)), 18/1.7
   Kickers       : uppercase, tracking-[2px], red #d25845
   Rules         : 3px ink border for page title, hairlines between
                   chapters, left-border pulled quote for callouts
   ────────────────────────────────────────────────────────────── */

export function PageHeader({
  group,
  title,
}: {
  group: string;
  title: string;
}) {
  return (
    <header className="mb-14 border-b-[3px] border-[var(--ink)] pb-6">
      <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
        {group}
      </p>
      <h1 className="mt-3 font-sans text-[clamp(32px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
        {title}
      </h1>
    </header>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 font-serif text-[18px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
      {children}
    </p>
  );
}

export function H2({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="mt-16 scroll-mt-24 font-sans text-[clamp(24px,2.6vw,30px)] font-bold leading-[1.15] tracking-[-0.015em] text-[var(--ink)]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-10 font-sans text-[19px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
      {children}
    </h3>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 font-serif text-[15px] italic leading-[1.6] text-[var(--ink-muted)]">
      {children}
    </p>
  );
}

export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-10 border-l-2 border-[var(--ink)] pl-5">
      <p className="font-serif text-[19px] italic leading-[1.55] text-[var(--ink)]">
        {children}
      </p>
    </blockquote>
  );
}

export function DocLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-[var(--ink)] underline decoration-[var(--ink)]/30 underline-offset-[4px] transition hover:decoration-[var(--ink)]"
    >
      {children}
    </Link>
  );
}

export function UL({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-5 list-disc space-y-2 pl-5 font-serif text-[18px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)] marker:text-[var(--ink-muted)]">
      {children}
    </ul>
  );
}

export function LI({ children }: { children: React.ReactNode }) {
  return <li className="pl-1">{children}</li>;
}

export function Term({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-[var(--surface-warm)] px-1.5 py-0.5 font-mono text-[14px] text-[var(--ink)]">
      {children}
    </code>
  );
}
