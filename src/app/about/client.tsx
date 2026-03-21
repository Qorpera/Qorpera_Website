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
    title: "Du tegner kortet, AI udfylder det",
    text: "AI kan ikke selv kortlægge en virksomhed ud fra rodede data. Det har vi prøvet. Løsningen er enkel: du skitserer strukturen, AI fylder den med levende data fra de værktøjer, I allerede bruger.",
  },
  {
    title: "Tillid optjenes — ikke tildeles",
    text: "Autonomi er ikke en kontakt. Systemet starter med nul ansvar og optjener det én opgavetype ad gangen. Viser det dårlig dømmekraft, trækker du det tilbage med det samme. Ingen anden platform fungerer sådan.",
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
              85 % af opgaverne i drift og økonomi kan AI allerede klare. I
              praksis bruges den til 20 %. I administration er tallet endnu
              værre: 90 % er muligt, 25 % sker.
            </p>
            <p>
              Og de 20 % er overvurderet. Det meste er assistentarbejde — udkast
              til mails, opsummeringer, svar på enkeltspørgsmål. Nyttigt, men
              ikke operationelt. AI&apos;en sidder ikke i maskinrummet. Den er
              ikke forbundet til den måde, virksomheden faktisk kører på.
            </p>
            <p>
              Vi spurgte os selv igen og igen: hvorfor? Modellerne er dygtige
              nok. Forskningen viser det. Hullet er enormt — og det sidder
              præcis der, hvor virksomheder drives: drift, økonomi,
              kundeforhold, administration.
            </p>
            <p>
              Svaret er banalt. AI kender ikke din virksomhed. Den ved ikke,
              hvem dine kunder er, hvordan teamet hænger sammen, hvad jeres
              politikker siger, eller hvad der virkede sidst. Uden den viden kan
              den ikke løse rigtige opgaver.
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
              Paradokset er, at jo højere op i virksomheden du sidder, jo mere
              filtreret er dit billede. Din forståelse er sammensat af rapporter,
              møder, hurtige blikke på dashboards og det, nogen tilfældigvis
              nævner. En forfalden faktura og to ubesvarede mails kan tilsammen
              betyde en kunde på vej ud — men du ser det ikke, fordi signalerne
              bor i tre forskellige systemer.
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

      {/* ── AI as a hire ────────────────────────────────────── */}
      <Section
        label="Vores tilgang"
        title="Observér. Foreslå. Handl. I den rækkefølge."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              De fleste AI-værktøjer starter med at spørge, hvad du vil have.
              Det er den forkerte rækkefølge. Først skal systemet kende din
              virksomhed. Så kan det handle.
            </p>
            <p>
              Tænk på, hvordan du onboarder en ny medarbejder. Du giver dem ikke
              en database og forventer resultater. Du viser dem rundt. Du
              forklarer, hvem kunderne er, hvad prioriteterne er, hvad der gik
              galt sidst. Du lader dem observere, før du giver dem ansvar.
            </p>
            <p>
              Qorpera fungerer på samme måde. AI&apos;en starter med at
              observere — den forbinder jeres værktøjer og lærer mønstrene. Så
              begynder den at foreslå: &ldquo;Den her kunde har ikke svaret i 14
              dage, og deres faktura er forfalden. Vil du, jeg følger
              op?&rdquo; Du godkender, afviser eller retter. Over tid optjener
              den retten til at handle selv — én opgavetype ad gangen.
            </p>
            <p>
              Det er tillidsgradienten. Ikke en konfiguration. Ikke en kontakt.
              En gradvis overgang fra observation til selvstændig handling,
              baseret på demonstreret kompetence. Du bestemmer tempoet.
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
        label="Retningen"
        title="Fra at opdage problemer til at løse dem — automatisk."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              I dag forbinder Qorpera dine værktøjer, opbygger en levende model
              af din virksomhed og fanger proaktivt de situationer, der kræver
              din opmærksomhed. Du slipper for at grave i data. Systemet kommer
              til dig.
            </p>
            <p>
              Efterhånden som AI&apos;en optjener tillid, overtager den
              rutineopgaver selvstændigt. Rykkere, der sendes til tiden.
              Afvigelser, der fanges, før de bliver til problemer. Dit team
              fokuserer på det arbejde, der faktisk skaber værdi — i stedet for
              at holde styr på det hele manuelt.
            </p>
            <p>
              Den større vision: alt, Qorpera lærer hos én virksomhed — hvilke
              signaler der betyder noget, hvad der virker, hvad der ikke gør —
              gør platformen klogere for alle. Nye kunder starter ikke fra nul.
              De starter med den samlede driftserfaring fra hele netværket.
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
