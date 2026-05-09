"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";

const COPY = {
  en: {
    eyebrow: "Trust",
    title: "Data & hosting",
    intro:
      "Qorpera is built for companies that want AI inside real work without losing control of data, access, or supervision.",
    lead:
      "This page explains the practical hosting posture behind Qorpera. The binding commitments still live in the privacy policy and terms, but the operating principle is simple: keep company context private, keep app surfaces out of search, and keep people in control of AI actions.",
    facts: [
      ["EU storage", "Structured application data is stored in Neon Postgres in Frankfurt, Germany."],
      ["Encrypted traffic", "Network traffic uses TLS. Stored data is encrypted at rest by the underlying managed infrastructure."],
      ["Search boundaries", "Work and Atlas app surfaces are deliberately kept out of public search results."],
      ["Human control", "Operational AI work is designed around evidence, review, and approval before action."],
    ],
    sections: [
      {
        number: "01",
        kicker: "Location",
        title: "Where data lives",
        body:
          "Qorpera uses managed infrastructure with clear production boundaries. Structured product data is stored in Neon Postgres in Frankfurt, Germany, and the public website and application surfaces are deployed on Vercel.",
        points: [
          "Production application data is separated from public marketing surfaces.",
          "The public website is indexable; app and login surfaces are not.",
          "Operational records are handled inside product workspaces, not public pages.",
        ],
      },
      {
        number: "02",
        kicker: "Scope",
        title: "What Qorpera stores",
        body:
          "Qorpera stores the data needed to run the product experience: account and workspace records, structured operational data, generated outputs, and company context that customers choose to provide or connect.",
        points: [
          "Atlas centers on company context: documents, customers, people, and operating knowledge.",
          "Work centers on proposed actions, drafts, approvals, and operational records.",
          "AI Check reports are retained for a limited period so users can revisit results.",
        ],
      },
      {
        number: "03",
        kicker: "Limits",
        title: "What is not kept by default",
        body:
          "Qorpera avoids retaining unnecessary raw inputs where the product does not need them. For AI Check, raw Google content is not retained; generated reports are retained for 90 days.",
        points: [
          "Public search indexing is limited to marketing and learning pages.",
          "App subdomains send noindex controls and block crawler access through robots.txt.",
          "Retention should be treated as a product control, not a vague promise.",
        ],
      },
      {
        number: "04",
        kicker: "Access",
        title: "How access is controlled",
        body:
          "Qorpera separates public information from authenticated work. Product access, session boundaries, connector authorization, and revocation are treated as operational controls rather than marketing features.",
        points: [
          "Users reach Work and Atlas through authenticated app surfaces.",
          "Connector access should be granted deliberately and revocable by administrators.",
          "AI actions should carry enough context for a person to review before approval.",
        ],
      },
      {
        number: "05",
        kicker: "Processing",
        title: "AI processing and subprocessors",
        body:
          "Qorpera uses managed infrastructure and AI providers to deliver the product. The exact binding processor and subprocessor commitments are documented in the legal pages, which should be treated as the source of truth.",
        points: [
          "Core infrastructure includes managed hosting, database, email, and security services.",
          "AI processing is used to generate analysis, drafts, summaries, and operational proposals.",
          "Subprocessor details should stay visible and updateable as the product evolves.",
        ],
      },
      {
        number: "06",
        kicker: "Supervision",
        title: "Control matters more than autonomy",
        body:
          "The security posture is not only about where data is stored. It is also about how AI work reaches the business: with evidence, uncertainty, and approval paths instead of silent autonomous action.",
        points: [
          "Atlas gives AI context before it answers.",
          "Work routes proposed actions through human review.",
          "The goal is useful AI adoption without giving up operational control.",
        ],
      },
    ],
    relatedTitle: "Legal and product context",
    related: [
      ["Privacy policy", "/privacy"],
      ["Terms of service", "/terms"],
      ["Company context for AI", "/company-context-for-ai"],
      ["Supervised AI execution", "/supervised-ai-execution"],
    ],
  },
  da: {
    eyebrow: "Tillid",
    title: "Data & hosting",
    intro:
      "Qorpera er bygget til virksomheder, der vil have AI ind i rigtigt arbejde uden at miste kontrol over data, adgang eller supervision.",
    lead:
      "Denne side forklarer den praktiske hosting-position bag Qorpera. De bindende forpligtelser står fortsat i privatlivspolitikken og betingelserne, men driftsprincippet er enkelt: hold virksomhedskontekst privat, hold appflader ude af søgning, og hold mennesker i kontrol med AI-handlinger.",
    facts: [
      ["EU-opbevaring", "Strukturerede applikationsdata opbevares i Neon Postgres i Frankfurt, Tyskland."],
      ["Krypteret trafik", "Netværkstrafik bruger TLS. Lagrede data krypteres i hvile af den underliggende managed infrastructure."],
      ["Søgegrænser", "Work- og Atlas-appflader holdes bevidst ude af offentlige søgeresultater."],
      ["Menneskelig kontrol", "Operationelt AI-arbejde er designet omkring evidens, review og godkendelse før handling."],
    ],
    sections: [
      {
        number: "01",
        kicker: "Placering",
        title: "Hvor data bor",
        body:
          "Qorpera bruger managed infrastructure med klare produktionsgrænser. Strukturerede produktdata opbevares i Neon Postgres i Frankfurt, Tyskland, og den offentlige hjemmeside og applikationsflader er deployet på Vercel.",
        points: [
          "Produktionsdata i applikationen er adskilt fra offentlige marketingflader.",
          "Den offentlige hjemmeside kan indekseres; app- og loginflader kan ikke.",
          "Operationelle optegnelser håndteres inde i produktworkspaces, ikke på offentlige sider.",
        ],
      },
      {
        number: "02",
        kicker: "Omfang",
        title: "Hvad Qorpera gemmer",
        body:
          "Qorpera gemmer de data, der kræves for at drive produktoplevelsen: konto- og workspacerecords, strukturerede driftsdata, genererede outputs og virksomhedskontekst, som kunder vælger at give eller forbinde.",
        points: [
          "Atlas handler om virksomhedskontekst: dokumenter, kunder, mennesker og driftsviden.",
          "Work handler om foreslåede handlinger, udkast, godkendelser og operationelle records.",
          "AI Check-rapporter gemmes i en begrænset periode, så brugere kan vende tilbage til resultater.",
        ],
      },
      {
        number: "03",
        kicker: "Grænser",
        title: "Hvad der ikke gemmes som standard",
        body:
          "Qorpera undgår at gemme unødvendige rå inputs, hvor produktet ikke har brug for dem. For AI Check gemmes råt Google-indhold ikke; genererede rapporter gemmes i 90 dage.",
        points: [
          "Offentlig søgeindeksering er begrænset til marketing- og videnssider.",
          "Appsubdomæner sender noindex-kontroller og blokerer crawleradgang via robots.txt.",
          "Opbevaring bør behandles som en produktkontrol, ikke som et uklart løfte.",
        ],
      },
      {
        number: "04",
        kicker: "Adgang",
        title: "Hvordan adgang styres",
        body:
          "Qorpera adskiller offentlig information fra autentificeret arbejde. Produktadgang, sessiongrænser, connector-godkendelse og tilbagekaldelse behandles som driftskontroller frem for marketingfeatures.",
        points: [
          "Brugere når Work og Atlas gennem autentificerede appflader.",
          "Connectoradgang bør gives bevidst og kunne tilbagekaldes af administratorer.",
          "AI-handlinger bør bære nok kontekst til, at et menneske kan reviewe før godkendelse.",
        ],
      },
      {
        number: "05",
        kicker: "Behandling",
        title: "AI-behandling og underdatabehandlere",
        body:
          "Qorpera bruger managed infrastructure og AI-udbydere til at levere produktet. De præcise bindende processor- og underdatabehandlerforpligtelser er dokumenteret på de juridiske sider, som bør behandles som kilden til sandhed.",
        points: [
          "Kerneinfrastruktur omfatter managed hosting, database, e-mail og sikkerhedstjenester.",
          "AI-behandling bruges til at generere analyser, udkast, opsummeringer og operationelle forslag.",
          "Underdatabehandlerdetaljer bør være synlige og kunne opdateres, efterhånden som produktet udvikler sig.",
        ],
      },
      {
        number: "06",
        kicker: "Supervision",
        title: "Kontrol betyder mere end autonomi",
        body:
          "Sikkerhedspositionen handler ikke kun om, hvor data opbevares. Den handler også om, hvordan AI-arbejde når virksomheden: med evidens, usikkerhed og godkendelsesveje i stedet for stille autonom handling.",
        points: [
          "Atlas giver AI kontekst, før den svarer.",
          "Work sender foreslåede handlinger gennem menneskelig review.",
          "Målet er brugbar AI-adoption uden at opgive operationel kontrol.",
        ],
      },
    ],
    relatedTitle: "Juridisk og produktkontekst",
    related: [
      ["Privatlivspolitik", "/privacy"],
      ["Handelsbetingelser", "/terms"],
      ["Company context for AI", "/company-context-for-ai"],
      ["Supervised AI execution", "/supervised-ai-execution"],
    ],
  },
} as const;

export function DataHostingClient() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <main className="bg-[var(--surface)] text-[var(--ink)]">
      <section className="border-b border-[var(--border)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.55fr)] lg:items-end">
          <FadeIn>
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-5 max-w-[880px] font-sans text-[clamp(42px,7vw,92px)] font-black leading-[0.95] tracking-[-0.035em]">
              {copy.title}
            </h1>
            <p className="mt-8 max-w-[740px] font-serif text-[clamp(22px,2.6vw,34px)] italic leading-[1.28]">
              {copy.intro}
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="max-w-[500px] font-serif text-[18px] leading-[1.7] text-[var(--ink-soft)]">
              {copy.lead}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-[var(--border)] px-6 py-10 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {copy.facts.map(([title, body]) => (
            <FadeIn key={title}>
              <article className="border-t border-[var(--border)] pt-5">
                <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[1.7px] text-[#d25845]">
                  {title}
                </h2>
                <p className="mt-3 font-serif text-[16px] leading-[1.6] text-[var(--ink)]">
                  {body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">
          {copy.sections.map((section) => (
            <FadeIn key={section.number}>
              <article className="grid gap-8 border-t border-[var(--border)] py-14 lg:grid-cols-[180px_minmax(0,1fr)]">
                <div>
                  <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                    {section.number}
                  </p>
                  <p className="mt-2 font-sans text-[12px] font-semibold uppercase tracking-[1.7px] text-[var(--ink)]/45">
                    {section.kicker}
                  </p>
                </div>
                <div>
                  <h2 className="font-sans text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.02em]">
                    {section.title}
                  </h2>
                  <p className="mt-6 max-w-[820px] font-serif text-[18px] leading-[1.7] text-[var(--ink-soft)]">
                    {section.body}
                  </p>
                  <ul className="mt-8 grid gap-4 md:grid-cols-3">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="border-t border-[var(--border)] pt-4 font-serif text-[16px] leading-[1.55]"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--surface-warm)] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {copy.relatedTitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {copy.related.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="font-sans text-[15px] font-semibold text-[var(--ink)] underline-offset-[4px] hover:underline"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
