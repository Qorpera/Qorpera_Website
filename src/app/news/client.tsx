"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";

const COPY = {
  en: {
    label: "News",
    title: "Company updates and product notes.",
    intro:
      "This is where we will publish launch notes, public product updates, and company announcements as Qorpera moves from private beta toward broader availability.",
    empty: "No public announcements yet.",
    research: "Read research",
    contact: "Contact us",
  },
  da: {
    label: "Nyheder",
    title: "Virksomhedsopdateringer og produktnoter.",
    intro:
      "Her publicerer vi lanceringer, offentlige produktopdateringer og virksomhedsnyheder, mens Qorpera bevæger sig fra privat beta mod bredere tilgængelighed.",
    empty: "Ingen offentlige meddelelser endnu.",
    research: "Læs research",
    contact: "Kontakt os",
  },
} as const;

export function NewsClient() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-24 pt-16 lg:px-10">
      <header className="border-b-[3px] border-[var(--ink)] pb-12 text-center">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {copy.label}
          </p>
          <h1 className="mt-4 font-sans text-[clamp(34px,5vw,64px)] font-black leading-[1] tracking-[-0.04em] text-[var(--ink)]">
            {copy.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-[21px] leading-[1.45] text-[var(--ink)]">
            {copy.intro}
          </p>
        </FadeIn>
      </header>

      <FadeIn delay={0.1}>
        <section className="py-16 text-center">
          <p className="font-serif text-[24px] italic leading-[1.35] text-[var(--ink)]">
            {copy.empty}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 font-sans text-[14px] font-medium sm:flex-row">
            <Link
              href="/research"
              className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
            >
              {copy.research} →
            </Link>
            <Link
              href="/contact"
              className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
            >
              {copy.contact} →
            </Link>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
