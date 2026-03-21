"use client";

import { Section } from "@/components/marketing-page-shell";
import { FadeIn } from "@/components/motion-primitives";

/* ── Video placeholder ────────────────────────────────────────── */

function VideoPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[#0a0a1a]">
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1 text-white/40">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </div>
        <p className="font-sans text-sm font-medium text-white/30">{label}</p>
        <p className="mt-1 font-mono text-[11px] text-white/15">Video kommer snart</p>
      </div>
    </div>
  );
}

/* ── Component ────────────────────────────────────────────────── */

export function PlatformClient() {
  return (
    <>
      {/* ── 1. Opsætning ──────────────────────────────────── */}
      <Section label="Kom i gang" title="Opsætning på under 10 minutter.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Opret jeres organisationskort: afdelinger, teammedlemmer,
                roller. Forbind jeres værktøjer via OAuth — Gmail, HubSpot,
                Stripe, Slack og flere. Ingen installation, ingen konfiguration.
              </p>
              <p>
                Data begynder at flyde ind med det samme. Inden for timer ser
                I de første situationer, som Qorpera opdager i jeres drift.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Opsætning og onboarding" />
          </FadeIn>
        </div>
      </Section>

      {/* ── 2. Organisationskortet ─────────────────────────── */}
      <Section label="Kortet" title="Jeres virksomhed, ét overblik.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                I bygger skelettet — afdelinger, medarbejdere, dokumenter.
                AI&apos;en fylder det med operationel data fra jeres
                værktøjer. Kontakter, deals og fakturaer forbindes automatisk
                til de rigtige afdelinger og personer.
              </p>
              <p>
                Upload playbooks og procesvejledninger. De bliver til søgbar
                viden, som AI&apos;en bruger når den vurderer situationer.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Organisationskortet" />
          </FadeIn>
        </div>
      </Section>

      {/* ── 3. Situationer ─────────────────────────────────── */}
      <Section label="Situationer" title="De ting I overser i dag.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                En situation er et mønster sammensat af signaler fra flere
                systemer. Forfalden faktura + ubesvarede mails + kommende
                fornyelse = frafaldrisiko. Dét er én situation.
              </p>
              <p>
                AI&apos;en finder dem proaktivt — løbende scanning af
                struktureret data og realtidsvurdering af indgående mails og
                beskeder. Hver situation viser det fulde bevisspor og en
                anbefalet handling.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Situationer og detektering" />
          </FadeIn>
        </div>
      </Section>

      {/* ── 4. Rådgiveren ──────────────────────────────────── */}
      <Section label="Rådgiver" title="Stil spørgsmål, få svar med kilde.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Rådgiveren er ikke en chatbot. Spørg &ldquo;hvordan går det
                med Q1-rapporten?&rdquo; og den henter dokumentstatus,
                teamaktivitet og udestående punkter — med kildehenvisning.
              </p>
              <p>
                Den gætter aldrig. Hvert svar er baseret på faktiske data fra
                jeres systemer. Den kan også handle: sende mails, opdatere CRM,
                oprette opgaver — alt via jeres egne logins.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Rådgiveren i brug" />
          </FadeIn>
        </div>
      </Section>

      {/* ── 5. Godkendelser ────────────────────────────────── */}
      <Section label="Godkendelser" title="Godkend, tilpas eller afvis.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Når AI&apos;en finder en situation og foreslår en handling,
                lægger den den i jeres godkendelseskø. I ser hvad den vil
                gøre, hvorfor, og evidensen bag.
              </p>
              <p>
                Godkend udfører handlingen. Tilpas lader jer justere.
                Afvis lærer AI&apos;en hvad I ikke ønsker. Hver beslutning
                gør den klogere — og bygger dens track record op.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Godkendelsesflowet" />
          </FadeIn>
        </div>
      </Section>

      {/* ── 6. Integrationer ───────────────────────────────── */}
      <Section label="Forbindelser" title="Jeres eksisterende værktøjer.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Gmail, Kalender, Drive — per medarbejder. HubSpot, Stripe,
                Slack, e-conomic — for hele organisationen. Data synkroniseres
                løbende, og poster matches automatisk på tværs af systemer.
              </p>
              <p>
                Skriveadgang er en separat tilladelse. AI&apos;en kan ikke
                røre jeres systemer, medmindre I eksplicit aktiverer det.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Tilslutning af værktøjer" />
          </FadeIn>
        </div>
      </Section>

      {/* ── 7. Tillid og politikker ────────────────────────── */}
      <Section label="Tillid" title="I bestemmer hvad Qorpera må.">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                AI&apos;en starter med nul ansvar. Efterhånden som den viser
                sig præcis på en opgavetype, kan I give den mere autonomi. I
                sætter grænsen — og kan trække den tilbage øjeblikkeligt.
              </p>
              <p>
                Politikker er hårde regler, der altid gælder. Siger en politik
                &ldquo;kræv godkendelse&rdquo; på e-mails, går hver eneste mail
                gennem jer — uanset AI&apos;ens autonominiveau.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label="Tillidsgradienten og politikker" />
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
