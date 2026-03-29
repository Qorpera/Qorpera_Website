import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "./calculator";

export const metadata: Metadata = {
  title: { absolute: "Hvordan transformerer AI rollerne i din virksomhed? — Qorpera" },
  description:
    "Gratis AI-transformationsanalyse baseret på 342 erhvervs data. Se hvilke roller der ændrer sig mest og hvordan dit team tilpasser sig. 2 minutter, ingen login.",
  openGraph: {
    title: "Hvordan transformerer AI rollerne i din virksomhed?",
    description:
      "Gratis AI-transformationsanalyse baseret på 342 erhvervs data. Se hvilke roller der ændrer sig mest og hvordan dit team tilpasser sig. 2 minutter, ingen login.",
    siteName: "Qorpera",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Qorpera AI Exposure Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hvordan transformerer AI rollerne i din virksomhed?",
    description:
      "Gratis AI-transformationsanalyse baseret på 342 erhvervs data. Se hvilke roller der ændrer sig mest og hvordan dit team tilpasser sig. 2 minutter, ingen login.",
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
          Hvad er AI-transformation?
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          AI-transformation m&aring;ler, i hvilken grad AI omformer et givet erhverv. Begrebet stammer
          fra et forskningsprojekt af Andrej Karpathy (marts 2026), som systematisk scorede 342 erhverv
          mod Bureau of Labor Statistics&apos; detaljerede jobbeskrivelser. Scoren viser ikke om jobbet
          forsvinder &mdash; men om m&aring;den arbejdet udf&oslash;res p&aring; &aelig;ndrer sig.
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
              <strong style={{ color: "#22c55e" }}>Gradvis forandring</strong> (0&ndash;3) &mdash; AI ber&oslash;rer kun perifere opgaver. Rollen &aelig;ndrer sig langsomt.{" "}
              <strong style={{ color: "#eab308" }}>M&aelig;rkbar transformation</strong> (4&ndash;5) &mdash; Centrale dele af arbejdet forandres. Nye kompetencer med AI bliver vigtige.{" "}
              <strong style={{ color: "#f97316" }}>Stor omstilling</strong> (6&ndash;7) &mdash; St&oslash;rstedelen af det daglige arbejde er i AI&apos;s kernezone. Medarbejdere der tilpasser sig trives.{" "}
              <strong style={{ color: "#ef4444" }}>Grundl&aelig;ggende &aelig;ndring</strong> (8&ndash;10) &mdash; Hele arbejdsformen er under forandring. Tidlig tilpasning er afg&oslash;rende.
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
          Resultatet er en transformationskurve for jeres team. Roller med Stor omstilling eller
          Grundl&aelig;ggende &aelig;ndring er i samme zone som overs&aelig;ttere, bogholdere og softwareudviklere &mdash;
          erhverv, hvor m&aring;den arbejdet udf&oslash;res p&aring; allerede er fundamentalt anderledes end for to &aring;r
          siden. Ikke fordi jobbene forsvandt, men fordi de blev transformeret. De medarbejdere der tilpassede
          sig trives. Det handler om at hj&aelig;lpe jeres team g&oslash;re det samme.
        </p>

        {/* About Qorpera */}
        <h3 className="mb-3 mt-10 font-sans text-xl font-semibold text-[var(--ink)]">
          Om Qorpera
        </h3>
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          Qorpera er hvordan dit team bliver eksperter i at arbejde med AI &mdash; p&aring; deres faktiske
          job. Platformen forbinder jeres v&aelig;rkt&oslash;jer, giver hver medarbejder en AI-companion der
          l&aelig;rer deres arbejde, og bygger kompetence op gennem rigtige daglige beslutninger. Ingen
          tekniske foruds&aelig;tninger. Ingen generiske kurser. AI der kender jeres virksomhed, der
          hj&aelig;lper jeres team.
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
