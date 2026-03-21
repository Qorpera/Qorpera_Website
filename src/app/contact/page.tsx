import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: "Kontakt — Qorpera",
  description: "Se hvad I overser i jeres egen drift. Vi forbinder jeres værktøjer og viser jer situationerne — live, på jeres data.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-20">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          {/* Left — Info */}
          <div className="pt-4">
            <h1 className="font-sans text-4xl font-bold tracking-[-0.5px] text-[var(--ink)]">
              Find det I overser
              <br />
              <span className="text-[var(--accent)]">— i jeres egne data.</span>
            </h1>

            <p className="mt-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
              Vi forbinder jeres værktøjer og viser jer de situationer,
              I ikke fanger i dag. Ingen slides — vi kører det live
              på jeres virksomhed.
            </p>

            <div className="mt-10 space-y-6">
              <InfoRow
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                }
                title="Jeres data, ikke et demomiljø"
                description="Vi kobler op til jeres faktiske systemer og viser de situationer, Qorpera finder — direkte i jeres drift, fra dag ét."
              />
              <InfoRow
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                }
                title="AI&apos;en observerer — I beslutter"
                description="Qorpera handler aldrig uden jeres godkendelse. Den overvåger, opdager mønstre og anbefaler — men I har altid det sidste ord."
              />
              <InfoRow
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                }
                title="Hvert forslag har dokumentation"
                description="Ingen sort boks. Hver anbefaling refererer til konkrete datapunkter i jeres systemer, så I kan vurdere grundlaget selv."
              />
            </div>
          </div>

          {/* Right — Form */}
          <div className="rounded-2xl border border-[var(--border)] bg-white p-8">
            <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">Se det på jeres data</h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              Udfyld formularen, så vender vi tilbage inden for én hverdag med næste skridt.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>

      <MarketingFooter />
    </div>
  );
}

function InfoRow({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-glow)] text-[var(--accent)]">
        {icon}
      </div>
      <div>
        <h3 className="font-sans text-sm font-medium text-[var(--ink)]">{title}</h3>
        <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{description}</p>
      </div>
    </div>
  );
}
