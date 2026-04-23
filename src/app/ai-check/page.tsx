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

/* ──────────────────────────────────────────────────────────────
   SEO methodology content — editorial register.
   Server-rendered below the calculator for crawlers.
   ────────────────────────────────────────────────────────────── */

const RED_KICKER = "font-sans text-[11.5px] font-semibold uppercase tracking-[2px] text-[#d25845]";

function MethodologySection() {
  return (
    <section className="relative z-[60] bg-[var(--surface)] text-[var(--ink)]">
      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-4">
        <div className="border-t border-[var(--border)] pt-16">
          <p className={RED_KICKER}>Metode</p>
          <h2 className="mt-3 font-sans text-[clamp(28px,4vw,40px)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            Metoden bag analysen
          </h2>

          {/* What is AI exposure? */}
          <h3 className="mt-12 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Hvad er AI-transformation?
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            AI-transformation måler, i hvilken grad AI omformer et givet erhverv. Begrebet stammer fra
            et forskningsprojekt af Andrej Karpathy (marts 2026), som systematisk scorede 342 erhverv
            mod Bureau of Labor Statistics&apos; detaljerede jobbeskrivelser. Scoren viser ikke om jobbet
            forsvinder — men om måden arbejdet udføres på ændrer sig.
          </p>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Scoren er <em className="italic">ikke</em> en forudsigelse om jobtab, en andel af automatiserbare
            timer eller et mål for aktuel AI-adoption. Den er en retningsindikator for, <em className="italic">hvor</em>{" "}
            AI vil have størst indflydelse — ikke <em className="italic">hvor meget</em>. Sektorvalideringen er
            suppleret med data fra Anthropics rapport &ldquo;Labor market impacts of AI&rdquo; (marts 2026) og
            ILO&apos;s vurdering (marts 2026), der understreger at eksponeringsmål fanger &ldquo;teknologisk
            modtagelighed, ikke arbejdsmarkedsresultater.&rdquo;
          </p>

          {/* Danish context */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Danmark og AI — nøgletal
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Danmark er frontløber i Europa når det gælder AI-adoption:
          </p>
          <ul className="mt-5 space-y-3 border-t border-[var(--border)] pt-5">
            {[
              { bold: "42% af danske virksomheder bruger AI", rest: "— mere end det dobbelte af EU-gennemsnittet på 20%.", src: "Danmarks Statistik, 2025" },
              { bold: "37% af virksomheder med 10–49 ansatte", rest: "anvender nu AI — op fra 10% i 2023.", src: "Danmarks Statistik" },
              { bold: "70% af dansk AI-brug er begrænset til ChatGPT", rest: "til simpel tekstgenerering.", src: "Dansk Erhverv" },
              { bold: "74% af danske SMV-ledere nævner medarbejderes kompetencekløft", rest: "som den største barriere for AI-adoption.", src: "Dansk Erhverv" },
            ].map((item, i) => (
              <li key={i} className="font-serif text-[16.5px] leading-[1.6] text-[var(--ink-soft)]">
                <strong className="font-semibold text-[var(--ink)]">{item.bold}</strong> {item.rest}{" "}
                <span className="font-sans text-[12px] text-[var(--ink-muted)]">({item.src})</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-serif text-[19px] italic leading-[1.55] text-[var(--ink)]">
            Tallene tegner et klart billede — danske virksomheder er villige til at bruge AI, men de
            fleste er fastlåst i den mest basale anvendelse. Kløften mellem AI&apos;s kapacitet og den
            faktiske udnyttelse er enorm — og det er netop i den kløft værdien ligger.
          </p>

          {/* How the calculator works */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Sådan fungerer analysen
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Analysen følger en struktureret metode i fire trin:
          </p>
          <ol className="mt-6 border-t border-[var(--border)]">
            {[
              { title: "Branche → rolleskabelon", desc: "Din branche definerer en typisk rollefordeling, som skaleres til dit medarbejderantal." },
              { title: "Rollejustering", desc: "Du tilpasser fordelingen, så den matcher dit faktiske team." },
              { title: "AI-eksponeringsscore pr. rolle", desc: "Hver rolle matches mod Karpathys 342-erhvervs datasæt og klassificeres i fire overlap-niveauer (fra Gradvis forandring til Grundlæggende ændring)." },
              { title: "Branchebenchmark", desc: "Jeres teamsammensætning sammenlignes med den typiske rollefordeling for jeres branche for at vise, om I er mere eller mindre eksponeret end gennemsnittet." },
            ].map((step, i) => (
              <li
                key={i}
                className="grid grid-cols-[52px_1fr] gap-x-4 border-b border-[var(--border)] py-5 sm:grid-cols-[64px_1fr] sm:gap-x-6"
              >
                <span className="pt-[3px] font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-sans text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 font-serif text-[16px] leading-[1.55] text-[var(--ink-soft)]">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Vi viser bevidst <em className="italic">ikke</em> timer, kroner eller procenter. Karpathys score
            måler, i hvilken grad AI omformer et erhverv — ikke en lineær andel af automatiserbare timer.
            En 9/10 score betyder ikke at 90% af arbejdstiden kan automatiseres; det betyder at rollen står
            overfor grundlæggende forandring i hvordan arbejdet udføres.
          </p>

          {/* What this means */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Hvad betyder det for din virksomhed?
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Resultatet er en transformationskurve for jeres team. Roller med <em className="italic">Stor omstilling</em>{" "}
            eller <em className="italic">Grundlæggende ændring</em> er i samme zone som oversættere, bogholdere og
            softwareudviklere — erhverv hvor måden arbejdet udføres på allerede er fundamentalt anderledes
            end for to år siden. Ikke fordi jobbene forsvandt, men fordi de blev transformeret. De medarbejdere
            der tilpassede sig trives. Det handler om at hjælpe jeres team gøre det samme.
          </p>

          {/* About Qorpera */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Om Qorpera
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Qorpera er hvordan dit team bliver eksperter i at arbejde med AI — på deres faktiske job.
            Platformen forbinder jeres værktøjer, giver hver medarbejder en AI-companion der lærer deres
            arbejde, og bygger kompetence op gennem rigtige daglige beslutninger. Ingen tekniske
            forudsætninger. Ingen generiske kurser. AI der kender jeres virksomhed, der hjælper jeres team.
          </p>
          <p className="mt-6">
            <Link
              href="/"
              className="font-sans text-[14px] font-medium text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/30 transition hover:decoration-[var(--ink)]"
            >
              Læs mere om Qorpera →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
