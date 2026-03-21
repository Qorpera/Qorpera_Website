import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: "Privatlivspolitik",
  description: "Qorpera ApS privatlivspolitik — hvordan vi behandler dine data.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="mx-auto max-w-[720px] px-6 pb-20 pt-24">
        <h1 className="mb-8 font-sans text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.5px] text-[var(--ink)]">
          Privatlivspolitik
        </h1>

        <div className="space-y-6 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          <p>
            Qorpera ApS (&ldquo;vi&rdquo;, &ldquo;os&rdquo;) behandler persondata ansvarligt og i
            overensstemmelse med GDPR og dansk databeskyttelseslovgivning.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">Dataindsamling</h2>
          <p>
            Når du bruger vores AI-eksponeringsanalyse, indsamler vi kun de oplysninger, du selv
            angiver: virksomhedsnavn, branche, medarbejderantal, land og eventuelt e-mailadresse.
            Vi bruger ikke cookies til sporing.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">Dataopbevaring</h2>
          <p>
            Alle data opbevares i EU (Frankfurt, Tyskland) og krypteres med AES-256-GCM. Vi deler
            ikke dine data med tredjeparter uden dit samtykke.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">Dine rettigheder</h2>
          <p>
            Du har ret til indsigt, berigtigelse og sletning af dine persondata. Kontakt os
            p&aring;{" "}
            <a href="mailto:jonas@qorpera.com" className="text-[var(--accent)] no-underline hover:underline">
              jonas@qorpera.com
            </a>{" "}
            for at udnytte dine rettigheder.
          </p>

          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">Kontakt</h2>
          <p>
            Qorpera ApS<br />
            K&oslash;benhavn, Danmark<br />
            <a href="mailto:jonas@qorpera.com" className="text-[var(--accent)] no-underline hover:underline">
              jonas@qorpera.com
            </a>
          </p>
        </div>
      </section>
      <MarketingFooter />
    </>
  );
}
