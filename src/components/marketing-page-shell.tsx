"use client";

import { FadeIn, AnimatedLine } from "@/components/motion-primitives";

export function MarketingPageShell({
  label,
  title,
  subtitle,
  children,
}: {
  label: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <header className="pb-16 pt-12 sm:pt-20">
        <FadeIn>
          <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--accent)]">
            {label}
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="mt-3 font-sans text-3xl font-bold tracking-[-0.5px] text-[var(--ink)] sm:text-4xl lg:text-5xl">
            {title}
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">{subtitle}</p>
        </FadeIn>
      </header>
      {children}
    </div>
  );
}

export function Section({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-20">
      <AnimatedLine />
      <div className="pt-12">
        <FadeIn>
          <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--accent)]">
            {label}
          </p>
          <h2 className="mt-3 font-sans text-2xl font-bold tracking-[-0.5px] text-[var(--ink)] sm:text-3xl">
            {title}
          </h2>
        </FadeIn>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
