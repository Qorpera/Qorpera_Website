"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion-primitives";
import { useLang } from "@/lib/lang-context";

const COPY = {
  en: {
    eyebrow: "Tutorials",
    title: "Qorpera Work walkthroughs are almost ready.",
    body:
      "We are currently finalizing the demo video for Qorpera Work. Come back when it is ready, or read more about how Qorpera turns company context into supervised work.",
    links: [
      {
        href: "/work",
        title: "Qorpera Work",
        body: "See how reviewed drafts, briefs, follow-ups, and work packages move from company context to execution.",
      },
      {
        href: "/atlas",
        title: "Qorpera Atlas",
        body: "Read about the private company profile that gives Qorpera its operating context.",
      },
      {
        href: "/use-cases",
        title: "Use cases",
        body: "Explore the operational situations where Qorpera can support teams today.",
      },
      {
        href: "/documents",
        title: "Documentation",
        body: "Browse the practical guides behind setup, context, and supervised AI work.",
      },
    ],
  },
  da: {
    eyebrow: "Tutorials",
    title: "Qorpera Work-gennemgangen er næsten klar.",
    body:
      "Vi er ved at færdiggøre demovideoen for Qorpera Work. Kom tilbage, når den er klar, eller læs mere om hvordan Qorpera omsætter virksomhedscontext til superviseret arbejde.",
    links: [
      {
        href: "/work",
        title: "Qorpera Work",
        body: "Se hvordan gennemgåede udkast, briefs, opfølgninger og work packages bevæger sig fra virksomhedscontext til eksekvering.",
      },
      {
        href: "/atlas",
        title: "Qorpera Atlas",
        body: "Læs om den private virksomhedsprofil, der giver Qorpera sin operationelle context.",
      },
      {
        href: "/use-cases",
        title: "Use cases",
        body: "Se de operationelle situationer, hvor Qorpera kan støtte teams i dag.",
      },
      {
        href: "/documents",
        title: "Documentation",
        body: "Gå til de praktiske guides om setup, context og superviseret AI-arbejde.",
      },
    ],
  },
} as const;

export function TutorialsClient() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <div className="w-full pb-24 pt-24 sm:pt-40">
      <header className="mx-auto w-full max-w-[1290px] border-b-[3px] border-[var(--ink)] px-6 pb-12 lg:px-10">
        <FadeIn>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-5 max-w-[860px] font-sans text-[48px] font-black leading-[0.94] tracking-[-0.04em] text-[var(--ink)] sm:text-[68px] lg:text-[86px]">
            {copy.title}
          </h1>
          <p className="mt-7 max-w-[680px] font-sans text-[18px] leading-[1.6] text-[var(--ink-soft)] sm:text-[20px]">
            {copy.body}
          </p>
        </FadeIn>
      </header>

      <FadeIn delay={0.12}>
        <section className="mx-auto grid w-full max-w-[1290px] gap-4 px-6 pt-10 font-sans sm:grid-cols-2 lg:px-10">
          {copy.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group block rounded-[8px] border border-[var(--border)] bg-white p-5 text-[var(--ink)] no-underline transition hover:border-[var(--ink)] hover:-translate-y-0.5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                {link.href}
              </span>
              <h2 className="mt-3 font-serif text-[28px] leading-[1.05] text-[var(--ink)]">
                {link.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.55] text-[var(--ink-soft)]">
                {link.body}
              </p>
              <span className="mt-5 inline-flex text-[13px] font-semibold text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/25 transition group-hover:decoration-[var(--ink)]">
                {lang === "da" ? "Læs mere" : "Read more"}
              </span>
            </Link>
          ))}
        </section>
      </FadeIn>
    </div>
  );
}
