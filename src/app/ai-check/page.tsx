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
          AI-eksponering m&aring;ler, i hvilken grad AI omformer et givet erhverv. Begrebet stammer
          fra et forskningsprojekt af Andrej Karpathy (marts 2026), som systematisk scorede 342 erhverv
          mod Bureau of Labor Statistics&apos; detaljerede jobbeskrivelser. Den prim&aelig;re heuristik er,
          om arbejdsproduktet er fundamentalt digitalt &mdash; hvis jobbet kan udf&oslash;res helt fra en
          hjemmekontor p&aring; en computer, er eksponeringen iboende h&oslash;j.
        </p>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Scoren er <em>ikke</em> en forudsigelse om jobtab, en andel af automatiserbare timer eller et
          m&aring;l for aktuel AI-adoption. Den er en retningsindikator for, <em>hvor</em> AI vil have
          st&oslash;rst indflydelse &mdash; ikke <em>hvor meget</em>. Sektorvalideringen er suppleret med
          data fra Anthropics rapport &ldquo;Labor market impacts of AI&rdquo; (marts 2026) og ILO&apos;s
          vurdering (marts 2026), der understreger at eksponeringsm&aring;l fanger &ldquo;teknologisk
          modtagelighed, ikke arbejdsmarkedsresultater.&rdquo;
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
          S&aring;dan fungerer analysen
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Analysen f&oslash;lger en struktureret metode i fire trin:
        </p>
        <ol className="mb-6 list-inside list-decimal space-y-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          <li>
            <strong>Branche &rarr; rolleskabelon:</strong> Din branche definerer en typisk rollefordeling,
            som skaleres til dit medarbejderantal.
          </li>
          <li>
            <strong>Rollejustering:</strong> Du tilpasser fordelingen, s&aring; den matcher dit faktiske team.
          </li>
          <li>
            <strong>AI-eksponeringsscore per rolle:</strong> Hver rolle matches mod Karpathys 342-erhvervs
            datas&aelig;t og klassificeres i fire overlap-niveauer:
            <span className="mt-2 block">
              <strong style={{ color: "#22c55e" }}>Begr&aelig;nset</strong> (0&ndash;3) &mdash; AI ber&oslash;rer kun perifere opgaver.{" "}
              <strong style={{ color: "#eab308" }}>Betydeligt</strong> (4&ndash;5) &mdash; Centrale dele transformeres allerede.{" "}
              <strong style={{ color: "#f97316" }}>H&oslash;jt</strong> (6&ndash;7) &mdash; St&oslash;rstedelen af output er i AI&apos;s kernezone.{" "}
              <strong style={{ color: "#ef4444" }}>Kritisk</strong> (8&ndash;10) &mdash; Hele arbejdsgangen st&aring;r overfor omstrukturering.
            </span>
          </li>
          <li>
            <strong>Branchebenchmark:</strong> Jeres teamsammens&aelig;tning sammenlignes med den typiske
            rollefordeling for jeres branche for at vise, om I er mere eller mindre eksponeret end gennemsnittet.
          </li>
        </ol>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Vi viser bevidst <em>ikke</em> timer, kroner eller procenter. Karpathys score m&aring;ler, i hvilken
          grad AI omformer et erhverv &mdash; ikke en lineær andel af automatiserbare timer. En 9/10 score
          betyder ikke, at 90% af arbejdstiden kan automatiseres; det betyder, at rollen st&aring;r overfor
          grundl&aelig;ggende forandring i, hvordan arbejdet udf&oslash;res.
        </p>

        {/* What this means */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Hvad betyder det for din virksomhed?
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Resultatet er ikke en trussel &mdash; det er en retningsindikator. Roller med H&oslash;jt eller
          Kritisk AI-overlap er i de samme zoner som oversættere, bogholdere og softwareudviklere &mdash;
          erhverv, der allerede oplever markant AI-drevet omstrukturering. Det betyder ikke, at jobbene
          forsvinder, men at <em>m&aring;den</em> arbejdet udf&oslash;res p&aring; &aelig;ndrer sig fundamentalt.
        </p>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          37% af danske virksomheder med 10&ndash;49 ansatte bruger allerede AI, men 70% sidder fast ved
          ChatGPT til simpel tekstgenerering. Virksomheder der kommer videre end basale AI-v&aelig;rkt&oslash;jer
          ser 2&ndash;3&times; produktivitetseffekten. Vinduet for konkurrencefordel er &aring;bent nu.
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
