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
    title: "Kontekst frem for kapacitet",
    text: "AI-modellerne er allerede smarte nok. Det, de mangler, er viden om netop din virksomhed — dine kunder, dit team, dine processer, dine politikker. Vi bygger det lag, der leverer den kontekst.",
  },
  {
    title: "Mennesker bygger skelettet, AI fylder det ud",
    text: "AI kan ikke pålideligt kortlægge en virksomhed ud fra ustruktureret tekst. Det lærte vi på den hårde måde. Det rigtige design er enkelt: du skitserer strukturen, AI udfylder den med driftsdata fra dine værktøjer.",
  },
  {
    title: "Tillid optjenes, den konfigureres ikke",
    text: "Autonomi er ikke en kontakt, man tænder. Det er noget, systemet optjener én opgavetype ad gangen — gennem demonstreret kompetence, gennemsigtig ræsonnering og øjeblikkelig tilbagekaldelse, hvis det begår en fejl.",
  },
  {
    title: "Evidens, ikke intuition",
    text: "Hver anbefaling AI giver, refererer til specifikke datapunkter fra din virksomhed. Hvis den ikke kan begrunde en handling med konkret evidens, markerer den det frem for at improvisere. Det er dét, der gør systemet troværdigt.",
  },
  {
    title: "Viden, der akkumuleres",
    text: "Når en erfaren medarbejder forlader virksomheden, forsvinder deres institutionelle viden ud ad døren. AI'ens forståelse af din virksomhed akkumuleres, overføres og skalerer på måder, individuel ekspertise aldrig kan.",
  },
];

/* ── Component ─────────────────────────────────────────────────── */

export function AboutClient() {
  return (
    <>
      {/* ── Why we started ───────────────────────────────────── */}
      <Section label="Vores mission" title="Luk hullet mellem hvad AI kan, og hvad den faktisk gør.">
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              AI kan allerede udføre 85 % af opgaverne inden for forretning og
              økonomi. Den bruges til 20 %. I kontor- og administrationsroller
              er 90 % af opgaverne mulige — 25 % bliver faktisk udført.
            </p>
            <p>
              Og selv de 20 % overvurderer virkeligheden. Det meste af det,
              virksomheder kalder &ldquo;AI-adoption&rdquo;, er assistentarbejde
              — at udkaste e-mails, opsummere dokumenter, besvare enkeltstående
              spørgsmål. Nyttigt, men langt fra operationelt. AI&apos;en er ikke
              integreret i, hvordan virksomheden faktisk kører. Mange
              virksomheder overdriver deres brug af AI fuldstændigt, hvilket gør
              det reelle integrationsniveau endnu lavere end tallene antyder.
            </p>
            <p>
              Vi blev ved med at spørge hvorfor. Modellerne er smarte nok.
              Forskningen bekræfter det. Hullet er enormt — og koncentreret i
              præcis de roller, der driver en virksomhed: drift, økonomi,
              kundestyring, administration.
            </p>
            <p>
              Svaret viste sig at være bedragerisk enkelt. AI kender ikke din
              virksomhed. Den ved ikke, hvem dine kunder er, hvordan dit team er
              struktureret, hvad dine politikker kræver, eller hvad der virkede
              sidst. Uden den kontekst kan den ikke udføre rigtigt arbejde.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── The insight ──────────────────────────────────────── */}
      <Section
        label="Indsigten"
        title="Løsningen er en digital tvilling af din virksomhed."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              Enhver virksomhed kører på snesevis af værktøjer. CRM-systemer,
              faktureringssystemer, supportdesks, e-mail, Slack, regneark. Hvert
              værktøj ser én skive af virksomheden. Intet værktøj ser det
              samlede billede.
            </p>
            <p>
              De mennesker, der træffer de største beslutninger — dem, der styrer
              virksomheden — har det mest filtrerede billede af, hvad der
              faktisk sker. Deres forståelse er sammensat af rapporter, møder,
              hurtige blikke på dashboards og det, deres team tilfældigvis
              bringer op.
            </p>
            <p>
              Vi indså, at svaret ikke var endnu et dashboard eller endnu en
              integration. Det var en levende model af selve virksomheden — en
              digital tvilling, der forbinder hvert værktøj, forstår enhver
              relation og giver AI den organisatoriske kontekst til at ræsonnere
              om, hvad der faktisk foregår.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── AI as a hire ────────────────────────────────────── */}
      <Section
        label="Vores tilgang"
        title="Lær AI en rolle på samme måde, som du ville onboarde en person."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              De fleste AI-værktøjer behandler integration som et teknisk
              problem — tilslut en API, send noget data, skriv en prompt. Vi
              mener, at det fundamentalt misforstår, hvad der skal til, for at
              AI kan udføre rigtigt arbejde i en virksomhed.
            </p>
            <p>
              Når du ansætter nogen, giver du dem ikke bare en database og
              forventer resultater. Du introducerer dem. Du forklarer, hvordan
              virksomheden fungerer, hvem kunderne er, hvad prioriteterne er,
              hvad der gik galt sidst. Du giver dem kontekst, lader dem
              observere teamet og overdrager gradvist ansvar, efterhånden som de
              beviser, at de forstår rollen.
            </p>
            <p>
              AI bør fungere på samme måde. Den skal lære din virksomhed at
              kende, som en nyansat ville — ved at blive vist strukturen, få
              adgang til historikken, blive undervist i politikkerne og få lov
              til at opbygge kompetence gennem superviseret praksis, før den
              optjener autonomi.
            </p>
            <p>
              Det er det, Qorpera gør. Du introducerer AI&apos;en til din
              virksomhed. Den observerer, lærer dine mønstre og begynder at
              komme med anbefalinger. Du retter den, når den tager fejl. Over
              tid forstår den rollen — ikke fordi nogen skrev bedre prompts, men
              fordi den blev oplært på samme måde, som enhver god nyansat bliver
              oplært.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ── What we believe ──────────────────────────────────── */}
      <Section label="Vores filosofi" title="Principperne bag hvordan vi bygger.">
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
        label="Hvor vi er på vej hen"
        title="Fra operationel bevidsthed til operationel intelligens."
      >
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>
              I dag giver Qorpera dig ufiltreret indsigt i din virksomhed. Den
              forbinder dine værktøjer, bygger den digitale tvilling og bringer
              de situationer frem, der betyder noget — med fuld kontekst på
              tværs af systemer.
            </p>
            <p>
              Over tid optjener AI&apos;en retten til at handle. Den starter med
              at observere og anbefale. Når den demonstrerer konsekvent
              dømmekraft på en opgavetype, kan du lade den håndtere det arbejde
              selvstændigt. Rutinen bliver klaret. Dit team fokuserer på det
              arbejde, der virkelig kræver menneskelig vurdering.
            </p>
            <p>
              Men den større vision er, hvad der sker på tværs af kunder. Enhver
              situation Qorpera håndterer — hvad der blev opdaget, hvad der blev
              forsøgt, hvad der virkede — bliver en del af et delt
              intelligensnetværk. En ny kundes AI starter ikke fra nul. Den
              ankommer med den operationelle erfaring fra enhver virksomhed på
              platformen.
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
