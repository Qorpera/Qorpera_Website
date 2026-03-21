"use client";

import { Section } from "@/components/marketing-page-shell";
import {
  FadeIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion-primitives";
import { QorperaLogo } from "@/components/qorpera-logo";

/* ── Data ──────────────────────────────────────────────────────── */

const PRINCIPLES = [
  {
    title: "Kontekst slår kapacitet",
    text: "AI-modellerne er skarpe nok. De mangler bare at kende din virksomhed — hvem dine kunder er, hvordan dit team arbejder, hvad jeres politikker siger. Vi bygger det lag, der giver dem den viden.",
  },
  {
    title: "AI kortlægger din virksomhed — du godkender",
    text: "Når du forbinder dine værktøjer, går Qorpera i dybden: den undersøger jeres struktur, roller, kunder og arbejdsgange — og bygger et levende kort over forretningen. Du skal ikke tegne noget. Du skal bare se det igennem og sige ja.",
  },
  {
    title: "Tillid optjenes",
    text: "Systemet starter med nul ansvar og optjener det én opgavetype ad gangen. Viser det dårlig dømmekraft, trækker du det tilbage med det samme. Ingen anden platform fungerer sådan.",
  },
  {
    title: "Alt kan begrundes",
    text: "Hver anbefaling peger tilbage på konkrete datapunkter fra din virksomhed. Kan systemet ikke dokumentere hvorfor, siger det det — frem for at gætte. Det er forskellen på et værktøj, du stoler på, og ét du tjekker bagefter.",
  },
  {
    title: "Viden, der bliver i huset",
    text: "Når en erfaren medarbejder stopper, tager de deres viden med. Qorpera beholder den. Jo længere I bruger det, jo mere ved systemet om jeres virksomhed. Den viden kan ikke kopieres af en konkurrent.",
  },
];

/* ── Component ─────────────────────────────────────────────────── */

export function AboutClient() {
  return (
    <>
      {/* ── Why we started ───────────────────────────────────── */}
      <Section label="Problemet" title="AI kan det meste. Den bliver brugt til næsten ingenting.">
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              Nyeste data fra 2026 fortæller os, at 85 % af opgaverne i drift
              og økonomi kan AI allerede klare. I praksis bruges den til
              omkring 20 %. I administration er tallet endnu værre: 90 % er
              muligt, 25 % sker.
            </p>
            <p>
              De ~20 % er ikke bare en afvigelse fra potentialet — det er et loft. Uanset hvor
              klogt systemet bliver, kan det ikke bryde igennem uden en ny
              måde at integrere sig på. For det mangler værktøjet til selv at
              opdage situationer og handle på dem, når de opstår.
            </p>
            <p>
              Det meste AI-brug i dag er assistentarbejde — udkast til mails,
              opsummeringer, svar på enkeltspørgsmål. Nyttigt, men ikke
              operationelt. AI sidder ikke i maskinrummet. Den er ikke
              forbundet til den måde, virksomheden faktisk kører på.
            </p>
            <p>
              Svaret er banalt. AI kender ikke din virksomhed. Den ved ikke,
              hvem dine kunder er, hvordan teamet hænger sammen, hvad jeres
              politikker siger, eller hvad der virkede sidst. Uden den viden
              — og uden evnen til selv at reagere — kan den ikke løse rigtige
              opgaver.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── The insight ──────────────────────────────────────── */}
      <Section
        label="Indsigten"
        title="Dine værktøjer ser hver sin del. Ingen ser helheden."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              CRM, fakturering, support, e-mail, Slack, regneark. Hvert system
              kender sit eget hjørne. Intet system ser det samlede billede.
            </p>
            <p>
              I takt med at virksomheden vokser, bliver det sværere at holde
              overblikket. Små beslutninger her og der afviger fra det større
              mål. Indsigten i operationer og projekter mistes gradvist. En
              større del af din vidensbasis bliver baseret på adskillige
              informationskilder, som ikke selv er bekendte med hinanden — og
              det bliver op til dig at finde sammenhængen i en voksende
              informationsstrøm. Resultatet er at gode beslutninger bliver sværre at finde.
            </p>
            <p>
              Løsningen er ikke endnu et dashboard. Det er en levende model af
              din virksomhed — en model, der forbinder alle værktøjer, forstår
              sammenhængene og giver AI den kontekst, der skal til for proaktivt
              at fange de situationer, der kræver din opmærksomhed.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── Philosophy ────────────────────────────────────────── */}
      <Section
        label="Filosofisk tilgang"
        title="Biologisk intelligens som pejlemærke."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              Forestil dig verdens skarpeste person. Giv dem en kort
              opgavebeskrivelse til en vigtig opgave — i en virksomhed de aldrig
              har set. Ingen kontekst. Ingen kendskab til kunderne, teamet eller
              historikken. Resultatet ville være fyldt med gætværk, fejl og
              manglende detaljer. Præcis det samme sker, når du sætter AI til at
              arbejde uden kontekst om din forretning.
            </p>
            <p>
              Vi har tænkt længe over, hvordan biologisk intelligens bliver sat
              ind i en virksomhed. En ny medarbejder får ikke bare en
              jobbeskrivelse — de får kontekst, relationer, observationstid og
              gradvist ansvar. Det er ikke tilfældigt. Det er den eneste måde,
              intelligens kan fungere i en kompleks organisation.
            </p>
            <p>
              Det er vores pejlemærke. Ikke kun for kunstig intelligens, men for
              intelligens i det hele taget. Hvis processen ikke ville fungere for
              et menneske, fungerer den heller ikke for en maskine.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── What we believe ──────────────────────────────────── */}
      <Section label="Principper" title="Det vi bygger efter.">
        <StaggerGroup className="space-y-4" stagger={0.08}>
          {PRINCIPLES.map((p) => (
            <StaggerItem key={p.title}>
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6">
                <h3 className="font-sans text-[15px] font-semibold text-[var(--ink)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-soft)]">
                  {p.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* ── Where we're going ────────────────────────────────── */}
      <Section
        label="Målet"
        title="En revolution i hvordan digitalt arbejde udføres."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              Det ultimative mål er at bygge systemet, der sikkert kan drive en
              grundlæggende forandring i den måde, digitalt arbejde udføres på.
              Ikke ved at erstatte mennesker — men ved at give dem et system,
              der selv opdager, foreslår og handler på det, der ellers falder
              mellem stolene.
            </p>
            <p>
              I dag forbinder Qorpera dine værktøjer, opbygger en levende model
              af din virksomhed og fanger proaktivt de situationer, der kræver
              din opmærksomhed. Efterhånden som Qorpera optjener tillid,
              overtager den rutineopgaver selvstændigt. Dit team fokuserer på
              det arbejde, der faktisk skaber værdi.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── Logo mark ────────────────────────────────────────── */}
      <FadeIn>
        <div className="flex justify-center py-20">
          <QorperaLogo width={120} height={120} className="text-[var(--ink)]" />
        </div>
      </FadeIn>

    </>
  );
}
