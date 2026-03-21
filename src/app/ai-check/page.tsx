import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "./calculator";

export const metadata: Metadata = {
  title: { absolute: "AI-eksponeringsanalyse for din virksomhed — Qorpera" },
  description:
    "Gratis AI-analyse baseret på 342 erhvervs eksponeringsdata. Se hvor mange timer om ugen AI allerede kan assistere dit team. 2 minutter, ingen login.",
  openGraph: {
    title: "Hvor meget af din virksomhed kan AI allerede klare?",
    description:
      "Gratis AI-eksponeringsanalyse. Få din personlige rapport på 2 minutter.",
    siteName: "Qorpera",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Qorpera AI Exposure Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hvor meget af din virksomhed kan AI allerede klare?",
    description:
      "Gratis AI-eksponeringsanalyse. Få din personlige rapport på 2 minutter.",
    images: ["/og-image.png"],
  },
};

export default function AiCheckPage() {
  return (
    <>
      <Calculator />
      <MethodologySection />
    </>
  );
}

/* ── SEO methodology content (server-rendered) ── */

function MethodologySection() {
  return (
    <section className="mx-auto max-w-[720px] px-6 pb-20">
      <div className="border-t border-[var(--border)] pt-16">

        <h2 className="mb-8 font-sans text-[clamp(24px,4vw,36px)] font-bold tracking-[-0.02em] text-[var(--ink)]">
          Metoden bag analysen
        </h2>

        {/* What is AI exposure? */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Hvad er AI-eksponering?
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          AI-eksponering er et mål for, hvor stor en andel af opgaverne i en given stilling der allerede kan
          håndteres &mdash; eller væsentligt assisteres &mdash; af nuværende AI-teknologi. Begrebet stammer
          fra et forskningsprojekt af Andrej Karpathy (marts 2026), som systematisk scorede 342 erhverv
          på en skala fra 0 til 10 mod Bureau of Labor Statistics&apos; detaljerede jobbeskrivelser.
        </p>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Scoren afspejler <em>ikke</em> en forudsigelse om jobtab. Den viser, hvor stor en del af
          arbejdstiden der potentielt kan omdirigeres fra manuelle, repetitive eller videnintensive opgaver
          til mere strategisk arbejde &mdash; forudsat at virksomheden implementerer de rette AI-værktøjer.
          Sektorvalideringen er suppleret med data fra Anthropics rapport &ldquo;Labor market impacts of AI&rdquo;
          (marts 2026).
        </p>

        {/* Danish context */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Danmark og AI: Nøgletal
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Danmark er frontløber i Europa, når det gælder AI-adoption:
        </p>
        <ul className="mb-6 list-inside list-disc space-y-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          <li>
            <strong>42% af danske virksomheder bruger AI</strong> &mdash; mere end det dobbelte af EU-gennemsnittet
            på 20% (Danmarks Statistik, 2025).
          </li>
          <li>
            <strong>37% af virksomheder med 10&ndash;49 ansatte</strong> anvender nu AI &mdash; op fra 10% i 2023
            (Danmarks Statistik).
          </li>
          <li>
            <strong>70% af dansk AI-brug er begrænset til ChatGPT</strong> til simpel tekstgenerering
            (Dansk Erhverv).
          </li>
          <li>
            <strong>74% af danske SMV-ledere nævner medarbejderes kompetencekløft</strong> som den
            største barriere for AI-adoption (Dansk Erhverv).
          </li>
        </ul>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Tallene tegner et klart billede: danske virksomheder er villige til at bruge AI, men de fleste
          er fastlåst i den mest basale anvendelse. Kløften mellem AI&apos;s kapacitet og den faktiske
          udnyttelse er enorm &mdash; og det er netop i den kløft, værdien ligger.
        </p>

        {/* How the calculator works */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Sådan fungerer beregningen
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Analysen følger en struktureret metode i fem trin:
        </p>
        <ol className="mb-6 list-inside list-decimal space-y-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          <li>
            <strong>Branche &rarr; rolleskabelon:</strong> Din branche definerer en typisk rollefordeling,
            som skaleres til dit medarbejderantal.
          </li>
          <li>
            <strong>Rollejustering:</strong> Du tilpasser fordelingen, så den matcher dit faktiske team.
          </li>
          <li>
            <strong>AI-eksponeringsscore per rolle:</strong> Hver rolle matches mod Karpathys 342-erhvervs
            datasæt og tildeles en score fra 0&ndash;10.
          </li>
          <li>
            <strong>Timer/uge-beregning:</strong> Score &times; 37,5 timers arbejdsuge &divide; 10 giver
            AI-adresserbare timer per person per uge.
          </li>
          <li>
            <strong>Besparelsesestimat:</strong> EU-medianløn per rolle (Eurostat Structure of Earnings
            Survey 2024) &times; eksponeringsscore giver den potentielle økonomiske værdi i lokal valuta.
          </li>
        </ol>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Beregningen antager en standard dansk arbejdsuge på 37,5 timer. Løndata er justeret til
          EU-medianniveau via Eurostat og konverteret til den valuta, der passer til dit valgte land.
        </p>

        {/* What this means */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Hvad betyder det for din virksomhed?
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Resultatet er ikke en trussel &mdash; det er en mulighed. De timer, AI kan assistere med, er
          timer, dine medarbejdere i dag bruger på opgaver, der ikke kræver menneskelig dømmekraft:
          dataindtastning, rapportgenerering, mødeplanlægning, statusopdateringer, første-linje
          kundesvar og lignende.
        </p>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Virksomheder, der handler på denne indsigt nu, opbygger en operationel fordel, som sene
          adoptører ikke kan kopiere. Det handler ikke om at erstatte mennesker, men om at lade dem
          fokusere på det arbejde, der faktisk skaber værdi.
        </p>

        {/* About Qorpera */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Om Qorpera
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Qorpera bygger bro mellem AI&apos;s kapacitet og din virksomheds virkelighed. Platformen
          opbygger en organisatorisk videngraf &mdash; en struktureret model af, hvordan din virksomhed
          faktisk fungerer &mdash; og bruger den til at lade AI-agenter håndtere operationelle opgaver
          med fuld kontrol og gennemsigtighed. Ingen disruption, intet nyt system at lære. Du bestemmer,
          hvad AI må og ikke må.
        </p>
        <p className="text-[15px] leading-relaxed text-[var(--ink-soft)]">
          <Link href="/" className="font-medium text-[var(--accent)] no-underline hover:underline">
            Læs mere om Qorpera &rarr;
          </Link>
        </p>
      </div>
    </section>
  );
}
