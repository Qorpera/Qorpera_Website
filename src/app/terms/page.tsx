import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: "Handelsbetingelser",
  description: "Qorpera ApS handelsbetingelser — vilkår for brug af vores platform og tjenester.",
};

export default function TermsPage() {
  return (
    <>
      <section className="mx-auto max-w-[720px] px-6 pb-20 pt-24">
        <h1 className="mb-8 font-sans text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.5px] text-[var(--ink)]">
          Handelsbetingelser
        </h1>

        <div className="space-y-6 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          <p>
            Disse betingelser (&ldquo;Betingelserne&rdquo;) regulerer din adgang til og brug af
            Qorpera-platformen og tilknyttede tjenester leveret af Qorpera ApS (&ldquo;vi&rdquo;,
            &ldquo;os&rdquo;, &ldquo;Qorpera&rdquo;). Ved at oprette en konto eller bruge
            platformen accepterer du Betingelserne.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">1. Definitioner</h2>
          <p>
            &ldquo;Platformen&rdquo; betegner Qorperas AI-drevne software, herunder alle
            webapplikationer, API&rsquo;er og integrationspunkter.
            &ldquo;Kunden&rdquo; er den juridiske enhed eller person, der opretter en konto hos
            Qorpera. &ldquo;Bruger&rdquo; er enhver person, der tilgår Platformen på vegne af
            Kunden.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">2. Adgang og konto</h2>
          <p>
            Du er ansvarlig for at holde dine loginoplysninger fortrolige og for al aktivitet, der
            finder sted under din konto. Du skal straks underrette os, hvis du mistænker uautoriseret
            adgang.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">3. Priser og betaling</h2>
          <p>
            Platformen afregnes efter forbrug. Prisen beregnes på baggrund af Kundens faktiske
            AI-API-tokenforbrug gennem Qorpera. Afhængigt af kontoopsætningen pålægges et
            tillæg, så den samlede pris typisk udgør 1,5&ndash;4× den underliggende
            API-omkostning. Alle beløb er eksklusive moms, medmindre andet er angivet.
            Detaljeret forbrugsoversigt er tilgængelig i Platformen.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">4. Kundens data</h2>
          <p>
            Kunden bevarer fuldt ejerskab over alle data, der uploades til eller genereres i
            Platformen (&ldquo;Kundedata&rdquo;). Vi behandler Kundedata udelukkende med henblik på
            at levere og forbedre tjenesten i overensstemmelse med vores{" "}
            <a href="/privacy" className="text-[var(--accent)] no-underline hover:underline">
              privatlivspolitik
            </a>
            .
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">5. AI-genereret indhold</h2>
          <p>
            Platformen anvender kunstig intelligens til at analysere data og foreslå handlinger.
            AI-genereret indhold er vejledende og udgør ikke juridisk, økonomisk eller faglig
            rådgivning. Kunden er ansvarlig for alle beslutninger truffet på baggrund af Platformens
            output.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">6. Tilgængelighed</h2>
          <p>
            Vi tilstræber en oppetid på 99,5 %, men garanterer ikke uafbrudt drift. Planlagt
            vedligeholdelse varsles mindst 48 timer i forvejen. Vi er ikke ansvarlige for nedetid
            forårsaget af tredjeparter eller force majeure.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">7. Ansvarsbegrænsning</h2>
          <p>
            Qorperas samlede erstatningsansvar er begrænset til det beløb, Kunden har betalt for
            brug af Platformen de seneste 12 måneder forud for kravet. Vi er ikke ansvarlige for
            indirekte tab, herunder driftstab, tabt fortjeneste eller tab af data.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">8. Saldo og udbetaling</h2>
          <p>
            Midler indsat på Kundens konto til AI-API-kald kan til enhver tid trækkes ud, så
            længe de ikke er forbrugt. Udbetaling sker til den betalingsmetode, der blev brugt
            ved indbetaling, medmindre andet aftales.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">9. Opsigelse</h2>
          <p>
            Kunden kan til enhver tid opsige sin konto. Ved opsigelse udbetales eventuel
            ubrugt saldo, og Kunden kan eksportere sine data i op til 30 dage. Derefter slettes
            Kundedata permanent.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">10. Ændringer af betingelserne</h2>
          <p>
            Vi kan opdatere disse Betingelser med 30 dages varsel. Fortsat brug af Platformen efter
            en ændring udgør accept af de opdaterede Betingelser.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">11. Lovvalg og værneting</h2>
          <p>
            Betingelserne er underlagt dansk ret. Eventuelle tvister afgøres ved Københavns Byret.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">Kontakt</h2>
          <p>
            Qorpera ApS<br />
            København, Danmark<br />
            <a href="mailto:jonas@qorpera.com" className="text-[var(--accent)] no-underline hover:underline">
              jonas@qorpera.com
            </a>
          </p>

          <p className="text-[13px] text-[var(--ink-muted)]">
            Senest opdateret: marts 2026
          </p>
        </div>
      </section>
      <MarketingFooter />
    </>
  );
}
