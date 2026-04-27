"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";

type ProductKey = "atlas" | "work";

const PRODUCTS = {
  atlas: {
    en: {
      eyebrow: "Offering",
      name: "Atlas",
      title: "Map the business before the AI starts working.",
      intro:
        "Atlas is the Qorpera surface for understanding an organisation: people, customers, documents, roles, recurring situations, and the context that normally lives between tools.",
      sections: [
        {
          label: "What it is",
          title: "A living operational map.",
          body:
            "Atlas connects to the systems your team already uses and turns scattered activity into structured business context. It is where Qorpera learns what exists, how work moves, and which signals matter.",
        },
        {
          label: "What it enables",
          title: "Better judgment from the rest of the platform.",
          body:
            "Work depends on Atlas for context. When Qorpera drafts, follows up, or proposes action, Atlas supplies the evidence, relationships, precedents, and business memory behind the recommendation.",
        },
      ],
      points: [
        "Organisation, customer, document, and situation maps.",
        "Evidence-backed pages that stay tied to source systems.",
        "Context for supervised AI execution across the company.",
      ],
      cta: "Try Atlas",
    },
    da: {
      eyebrow: "Tilbud",
      name: "Atlas",
      title: "Kortlæg virksomheden før AI'en begynder at arbejde.",
      intro:
        "Atlas er Qorperas flade til at forstå en organisation: mennesker, kunder, dokumenter, roller, tilbagevendende situationer og den kontekst, der normalt ligger mellem værktøjerne.",
      sections: [
        {
          label: "Hvad det er",
          title: "Et levende operationelt kort.",
          body:
            "Atlas forbinder til de systemer teamet allerede bruger og omsætter spredt aktivitet til struktureret virksomhedskontekst. Det er her Qorpera lærer hvad der findes, hvordan arbejdet flytter sig, og hvilke signaler der betyder noget.",
        },
        {
          label: "Hvad det muliggør",
          title: "Bedre dømmekraft i resten af platformen.",
          body:
            "Work afhænger af Atlas for kontekst. Når Qorpera skriver udkast, følger op eller foreslår handling, leverer Atlas evidensen, relationerne, fortilfældene og virksomhedshukommelsen bag anbefalingen.",
        },
      ],
      points: [
        "Kort over organisation, kunder, dokumenter og situationer.",
        "Evidensbaserede sider bundet til kildesystemer.",
        "Kontekst til superviseret AI-eksekvering på tværs af virksomheden.",
      ],
      cta: "Prøv Atlas",
    },
  },
  work: {
    en: {
      eyebrow: "Offering",
      name: "Work",
      title: "Turn business context into supervised execution.",
      intro:
        "Work is the Qorpera surface where AI proposes, drafts, follows up, and completes operational work under human supervision.",
      sections: [
        {
          label: "What it is",
          title: "The action layer for daily operations.",
          body:
            "Work turns detected situations into proposals: what happened, why it matters, what Qorpera thinks should happen next, and the draft or workflow needed to act on it.",
        },
        {
          label: "How it stays controlled",
          title: "Human approval stays in the loop.",
          body:
            "Qorpera can prepare the work, but it carries evidence and uncertainty forward so a human supervisor can approve, edit, or reject the action before it reaches the outside world.",
        },
      ],
      points: [
        "Drafts, follow-ups, operational workflows, and longer work packages.",
        "Evidence and uncertainty attached to each proposed action.",
        "Approval surfaces designed for repeated daily supervision.",
      ],
      cta: "Try Work",
    },
    da: {
      eyebrow: "Tilbud",
      name: "Work",
      title: "Omsæt virksomhedskontekst til superviseret eksekvering.",
      intro:
        "Work er Qorperas flade hvor AI foreslår, skriver udkast, følger op og udfører operationelt arbejde under menneskelig supervision.",
      sections: [
        {
          label: "Hvad det er",
          title: "Handlingslaget til daglig drift.",
          body:
            "Work omsætter opdagede situationer til forslag: hvad der skete, hvorfor det betyder noget, hvad Qorpera mener bør ske nu, og det udkast eller workflow der skal til for at handle.",
        },
        {
          label: "Hvordan det holdes kontrolleret",
          title: "Menneskelig godkendelse bliver i loopet.",
          body:
            "Qorpera kan forberede arbejdet, men tager evidens og usikkerhed med frem, så en menneskelig supervisor kan godkende, rette eller afvise handlingen, før den når omverdenen.",
        },
      ],
      points: [
        "Udkast, opfølgninger, operationelle workflows og længere arbejdspakker.",
        "Evidens og usikkerhed knyttet til hver foreslået handling.",
        "Godkendelsesflader designet til daglig supervision.",
      ],
      cta: "Prøv Work",
    },
  },
} as const;

export function ProductDetailPage({ product }: { product: ProductKey }) {
  const { lang } = useLang();
  const copy = PRODUCTS[product][lang];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 lg:px-10">
      <header className="grid gap-10 border-b-[3px] border-[var(--ink)] pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-4 font-sans text-[clamp(44px,7vw,92px)] font-black leading-[0.9] tracking-[-0.06em] text-[var(--ink)]">
            {copy.name}
          </h1>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="font-sans text-[clamp(28px,4vw,46px)] font-bold leading-[1.05] tracking-[-0.04em] text-[var(--ink)]">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-2xl font-serif text-[22px] leading-[1.45] text-[var(--ink)]">
            {copy.intro}
          </p>
        </FadeIn>
      </header>

      <section className="grid gap-10 border-b border-[var(--border)] py-16 lg:grid-cols-2">
        {copy.sections.map((section, index) => (
          <FadeIn key={section.label} delay={index * 0.06}>
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              {section.label}
            </p>
            <h3 className="mt-3 font-sans text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              {section.title}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
              {section.body}
            </p>
          </FadeIn>
        ))}
      </section>

      <section className="grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn>
          <div className="rounded-2xl bg-[var(--ink)] p-6 text-white">
            <ul className="space-y-4">
              {copy.points.map((point) => (
                <li key={point} className="grid grid-cols-[1rem_1fr] gap-3 text-[15px] leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d25845]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-6">
            <h3 className="font-sans text-lg font-semibold text-[var(--ink)]">
              {lang === "da" ? "Næste skridt" : "Next step"}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
              {lang === "da"
                ? "Qorpera er stadig i privat beta. Start med en kort introduktion, så finder vi ud af hvilken flade der passer bedst."
                : "Qorpera is still in private beta. Start with a short introduction, and we will work out which surface fits best."}
            </p>
            <Link
              href={`/signup?product=qorpera-${product}`}
              className="mt-5 inline-block rounded-lg bg-[var(--ink)] px-5 py-2.5 font-sans text-sm font-semibold text-white no-underline transition hover:bg-[var(--ink-soft)]"
            >
              {copy.cta}
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
