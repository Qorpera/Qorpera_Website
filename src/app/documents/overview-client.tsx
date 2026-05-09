"use client";

import { useLang } from "@/lib/lang-context";
import { QorperaLogo } from "@/components/qorpera-logo";
import { FadeIn } from "@/components/motion-primitives";

/* ──────────────────────────────────────────────────────────────
   Platform overview — the flagship docs page.

   Describes what Qorpera actually is as of v0.3.76: a business
   harness around frontier LLMs. Wiki-first, closed-world reasoning,
   supervised-with-delegation trust model, EU-native.
   ────────────────────────────────────────────────────────────── */

const RED_KICKER =
  "font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]";

export function OverviewClient() {
  const { lang } = useLang();
  return lang === "da" ? <OverviewDA /> : <OverviewEN />;
}

/* ── Shared building blocks ────────────────────────────────────── */

function Hero({ group, title }: { group: string; title: string }) {
  return (
    <FadeIn>
      <header className="mb-12 border-b-[3px] border-[var(--ink)] pb-7">
        <p className={RED_KICKER}>{group}</p>
        <h1 className="mt-3 font-sans text-[clamp(34px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.025em] text-[var(--ink)]">
          {title}
        </h1>
      </header>
    </FadeIn>
  );
}

function Lead({ children }: { children: React.ReactNode }) {
  return (
    <FadeIn delay={0.05}>
      <p className="font-serif text-[22px] leading-[1.5] tracking-[-0.01em] text-[var(--ink)]">
        {children}
      </p>
    </FadeIn>
  );
}

function Aside({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 font-serif text-[15px] italic leading-[1.6] text-[var(--ink-muted)]">
      {children}
    </p>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 font-serif text-[18px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
      {children}
    </p>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id?: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="scroll-mt-24 pt-16 md:pt-20">
      <FadeIn>
        <p className={RED_KICKER}>{kicker}</p>
        <h2
          id={id}
          className="mt-3 font-sans text-[clamp(26px,3vw,34px)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]"
        >
          {title}
        </h2>
      </FadeIn>
      <FadeIn delay={0.05}>{children}</FadeIn>
    </section>
  );
}

function NumberedList({
  items,
}: {
  items: { title: string; desc: string }[];
}) {
  return (
    <ol className="mt-8 border-t border-[var(--border)]">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid grid-cols-[52px_1fr] gap-x-4 border-b border-[var(--border)] py-6 sm:grid-cols-[64px_1fr] sm:gap-x-6"
        >
          <span className="pt-[3px] font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-sans text-[18px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
              {item.title}
            </h3>
            <p className="mt-2 font-serif text-[17px] leading-[1.55] text-[var(--ink-soft)]">
              {item.desc}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function IntegrationRail({
  items,
}: {
  items: { name: string; desc: string }[];
}) {
  return (
    <dl className="mt-5 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
      {items.map((item) => (
        <div
          key={item.name}
          className="grid grid-cols-[120px_1fr] gap-x-5 py-3 sm:grid-cols-[180px_1fr] sm:gap-x-6"
        >
          <dt className="font-sans text-[14px] font-semibold text-[var(--ink)]">
            {item.name}
          </dt>
          <dd className="font-serif text-[16px] leading-[1.55] text-[var(--ink-soft)]">
            {item.desc}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Closing({ children }: { children: React.ReactNode }) {
  return (
    <FadeIn>
      <div className="mt-20 border-t border-[var(--ink)] pt-10 pb-6 text-center">
        <QorperaLogo width={56} height={56} className="mx-auto text-[var(--ink)]" />
        <p className="mt-6 font-serif text-[16px] italic leading-[1.55] text-[var(--ink-muted)]">
          {children}
        </p>
      </div>
    </FadeIn>
  );
}

/* ── Danish ────────────────────────────────────────────────────── */

function OverviewDA() {
  const phases = [
    { title: "Forbind", desc: "I forbinder jeres værktøjer gennem OAuth. Google Workspace, Microsoft 365, Slack, HubSpot og Stripe. Processen tager 3–5 minutter." },
    { title: "Undersøg", desc: "En forskningspipeline analyserer jeres data: personer findes, indhold læses, påstande udtrækkes, og en samlet virksomhedsmodel syntetiseres." },
    { title: "Bekræft", desc: "I gennemgår den AI-genererede organisationsmodel — afdelinger, roller, registrerede situationstyper — og besvarer eventuelle uløste spørgsmål." },
    { title: "Drift", desc: "Med modellen bekræftet begynder Qorpera kontinuerlig drift. Situationer detekteres, ræsonneres over, og handlingsforslag produceres til jeres godkendelse." },
  ];

  const modes = [
    { title: "Mit arbejde", desc: "Jeres personlige kø af detekterede situationer. Hver situation har en foreslået handlingsplan I kan godkende, redigere eller afvise." },
    { title: "Idéer", desc: "Proaktive forslag fra Qorpera. Når mønstre på tværs af situationer eller ny viden peger på en forbedring, foreslås initiativer her." },
    { title: "Projekter", desc: "Strukturerede arbejdsrum til komplekse engagementer — due diligence, audits, strategiske vurderinger. Med medlemmer, datarum, leverancer, chat og skabeloner." },
    { title: "Systemjobs", desc: "Autonom baggrundsdrift. Når I eksplicit har delegeret en situationstype, udfører et systemjob den uden menneskelig godkendelse pr. instans." },
    { title: "Copilot", desc: "Samtaleflade til alt hvad Qorpera ved. Afdelingsscope respekteres — medarbejdere ser kun data inden for deres rækkevidde." },
  ];

  const trust = [
    { title: "Observér", desc: "Qorpera overvåger og viser jer hvad der sker. Situationer detekteres, men ingen handlingsforslag skubbes ud. I ser systemets arbejde, men intet kræver jeres reaktion." },
    { title: "Foreslå", desc: "Qorpera foreslår konkrete handlinger for hver detekteret situation. I godkender, redigerer eller afviser. Hvert svar opdaterer sporet pr. situationstype." },
    { title: "Delegér", desc: "Når sporet viser konsistent godkendelse for en situationstype, kan I delegere den til et systemjob. Delegering er altid jeres beslutning — aldrig automatisk forfremmelse." },
  ];

  const connectors = [
    { name: "Google Workspace", desc: "Gmail, Drive, Calendar, Sheets — indhold + aktivitet, write-back for e-mail og dokumenter" },
    { name: "Microsoft 365", desc: "Outlook, OneDrive, Teams, Calendar — indhold + aktivitet, write-back for e-mail og dokumenter" },
    { name: "Slack", desc: "Kanaler og tråde — indhold + aktivitet, write-back for beskeder og reaktioner" },
    { name: "HubSpot", desc: "Kontakter, virksomheder, deals — events til entitetsgrafen" },
    { name: "Stripe", desc: "Kunder, fakturaer, betalinger — events til entitetsgrafen" },
  ];

  return (
    <>
      <Hero group="Platform › Overblik" title="Platformoverblik" />

      <Lead>
        Qorpera er en business harness — en varig ramme omkring frontline LLMs der omdanner digitalt
        vidensarbejde til menneske-i-loopet automation. Vi forbinder jeres værktøjer, opbygger en
        levende vidensbase om virksomheden, detekterer situationer der kræver beslutninger, og
        foreslår handlinger I godkender.
      </Lead>
      <Aside>
        Qorpera er under aktiv udvikling og kører i superviseret drift. Delegering til autonom
        udførelse sker eksplicit pr. situationstype — aldrig automatisk.
      </Aside>

      <Section id="fire-faser" kicker="01 — Onboarding" title="Fra forbindelse til drift">
        <Body>
          Onboarding følger fire sekventielle faser. Slutresultatet er en bekræftet
          organisationsmodel, en indekseret vidensbase og en driftsklar detekteringsmotor.
        </Body>
        <NumberedList items={phases} />
      </Section>

      <Section id="driftsmodes" kicker="02 — Drift" title="Hvor arbejdet dukker op">
        <Body>
          Når Qorpera er i drift, overvåges jeres organisation kontinuerligt. Arbejdet organiseres
          i fem overflader — fire operationelle modes plus samtaleflade:
        </Body>
        <NumberedList items={modes} />
      </Section>

      <Section id="vidensbasen" kicker="03 — Substrat" title="Vidensbasen som sandhedskilde">
        <Body>
          Qorperas kerneinnovation er wiki-first-arkitekturen. Hver operationel objekttype —
          situationer, handlingsplaner, personprofiler, afdelingshubbe, projekter, initiativer —
          lever som indhold på vidensbasesider. Når ræsonneringsmotoren undersøger en situation,
          læser den vidensbasesider. Når udførelsesmotoren færdiggør et trin, skrives resultatet
          til vidensbasesiden.
        </Body>
        <Body>
          Sider er sammenhængende artikler med strukturerede egenskaber, krydsreferencer og
          aktivitetsspor. Versionering med tillidsniveauer (foreløbig, etableret, autoritativ,
          udfordret, isoleret) forhindrer fejl i at sprede sig — hver side verificeres uafhængigt
          før den kan påvirke beslutninger.
        </Body>
      </Section>

      <Section id="tillidsgradient" kicker="04 — Autonomi" title="Tillidsgradienten">
        <Body>
          AI bør vise kompetence gennem sporbare resultater før den får autonom udførelse. Qorpera
          starter fuldt superviseret og leverer datagrundlaget for en informeret delegeringsbeslutning.
        </Body>
        <NumberedList items={trust} />
        <Aside>
          Nogle situationstyper bør aldrig være autonome — højrisiko-beslutninger,
          relations-sensitive interaktioner, regulatoriske handlinger. I træffer den vurdering,
          ikke systemet.
        </Aside>
      </Section>

      <Section id="konnektorer" kicker="05 — Forbindelser" title="Konnektorer">
        <Body>
          Qorpera forbinder fem produktionsklare konnektorfamilier via OAuth. Personlige
          konnektorer (Google, Microsoft) autoriseres pr. medarbejder; virksomhedskonnektorer
          (HubSpot, Stripe, Slack) installeres én gang af en admin.
        </Body>
        <IntegrationRail items={connectors} />
        <Body>
          Skriveadgang aktiveres eksplicit pr. konnektor. AI&apos;en kan ikke skrive til jeres systemer
          medmindre I giver tilladelse. Flere europæiske økosystem-konnektorer er planlagt.
        </Body>
      </Section>

      <Section id="sikkerhed" kicker="06 — Tillid" title="Sikkerhed og compliance">
        <Body>
          <strong className="font-semibold text-[var(--ink)]">EU-hosting.</strong> Al data lagres
          i EU (PostgreSQL via Neon, Frankfurt-region) med pgvector til embeddings.
        </Body>
        <Body>
          <strong className="font-semibold text-[var(--ink)]">Kryptering.</strong> OAuth-tokens
          krypteres med AES-256-GCM og dekrypteres kun i det øjeblik de bruges. Ingen
          legitimationsoplysninger i klartekst.
        </Body>
        <Body>
          <strong className="font-semibold text-[var(--ink)]">Operatør-isolation.</strong> Hver
          databaseforespørgsel filtreres pr. <code className="rounded bg-[var(--surface-warm)] px-1.5 py-0.5 font-mono text-[14px] text-[var(--ink)]">operatorId</code>.
          Ingen operatør kan se en anden operatørs data.
        </Body>
        <Body>
          <strong className="font-semibold text-[var(--ink)]">EU AI Act.</strong> Den
          wiki-first-arkitektur betyder at hvert beslutningsspor — undersøgelse, ræsonnering,
          handlingsplan, trinresultater, tidslinje — står samlet på én side. Det understøtter
          deployer-gennemsigtighedsforpligtelserne i Artikel 26 for augustens ikrafttrædelse.
        </Body>
      </Section>

      <Closing>
        Qorpera bygger et kontinuitetslag af organisatorisk intelligens — viden der overlever
        de individer der byggede den.
      </Closing>
    </>
  );
}

/* ── English ───────────────────────────────────────────────────── */

function OverviewEN() {
  const phases = [
    { title: "Connect", desc: "You connect your tools via OAuth. Google Workspace, Microsoft 365, Slack, HubSpot, and Stripe. The process takes 3–5 minutes." },
    { title: "Research", desc: "A research pipeline analyses your data: people discovered, content read, claims extracted, a comprehensive company model synthesised." },
    { title: "Confirm", desc: "You review the AI-generated organisational model — departments, roles, detected situation types — and answer any unresolved questions." },
    { title: "Operate", desc: "With the model confirmed, Qorpera begins continuous operation. Situations are detected, reasoned about, and action proposals are produced for your approval." },
  ];

  const modes = [
    { title: "My Work", desc: "Your personal queue of detected situations. Each situation has a proposed action plan you approve, edit, or reject." },
    { title: "Ideas", desc: "Proactive proposals from Qorpera. When patterns across situations or new knowledge point to an improvement, initiatives surface here." },
    { title: "Projects", desc: "Structured workspaces for complex engagements — due diligence, audits, strategic assessments. With members, data rooms, deliverables, chat, and templates." },
    { title: "System Jobs", desc: "Autonomous background operation. When you have explicitly delegated a situation type, a system job executes it without per-instance human approval." },
    { title: "Copilot", desc: "Conversational interface to everything Qorpera knows. Department scope is respected — employees only see data within their reach." },
  ];

  const trust = [
    { title: "Observe", desc: "Qorpera monitors and shows you what is happening. Situations are detected, but no action proposals are pushed. You see the system's work but nothing demands a reaction." },
    { title: "Propose", desc: "Qorpera proposes concrete actions for each detected situation. You approve, edit, or reject. Every response updates the track record per situation type." },
    { title: "Delegate", desc: "When the track record shows consistent approval for a situation type, you can delegate it to a system job. Delegation is always your decision — never automatic promotion." },
  ];

  const connectors = [
    { name: "Google Workspace", desc: "Gmail, Drive, Calendar, Sheets — content + activity, write-back for email and documents" },
    { name: "Microsoft 365", desc: "Outlook, OneDrive, Teams, Calendar — content + activity, write-back for email and documents" },
    { name: "Slack", desc: "Channels and threads — content + activity, write-back for messages and reactions" },
    { name: "HubSpot", desc: "Contacts, companies, deals — events to the entity graph" },
    { name: "Stripe", desc: "Customers, invoices, payments — events to the entity graph" },
  ];

  return (
    <>
      <Hero group="Platform › Overview" title="Platform overview" />

      <Lead>
        Qorpera is a business harness — a durable body around frontier LLMs that transforms digital
        knowledge work into human-in-the-loop automation. We connect your tools, synthesise a
        living wiki about the organisation, detect situations requiring decisions, and propose
        actions you approve.
      </Lead>
      <Aside>
        Qorpera is under active development and operates supervised. Delegation to autonomous
        execution happens explicitly per situation type — never automatically.
      </Aside>

      <Section id="fire-faser" kicker="01 — Onboarding" title="From connection to operation">
        <Body>
          Onboarding follows four sequential phases. The end result is a confirmed organisational
          model, an indexed wiki, and a detection engine ready for live operation.
        </Body>
        <NumberedList items={phases} />
      </Section>

      <Section id="driftsmodes" kicker="02 — Operation" title="Where the work surfaces">
        <Body>
          Once Qorpera is in operation, your organisation is monitored continuously. Work is
          organised across five surfaces — four operational modes plus a conversational interface:
        </Body>
        <NumberedList items={modes} />
      </Section>

      <Section id="vidensbasen" kicker="03 — Substrate" title="The wiki as source of truth">
        <Body>
          Qorpera&rsquo;s core innovation is its wiki-first architecture. Every operational object type —
          situations, action plans, person profiles, domain hubs, projects, initiatives — lives as
          wiki page content. When the reasoning engine investigates a situation, it reads wiki
          pages. When the execution engine completes a step, the result is written to the wiki
          page.
        </Body>
        <Body>
          Pages are coherent articles with structured properties, cross-references, and activity
          trails. Versioning with trust levels (provisional, established, authoritative,
          challenged, quarantined) prevents errors from compounding — every page is verified
          independently before it can influence decisions.
        </Body>
      </Section>

      <Section id="tillidsgradient" kicker="04 — Autonomy" title="Trust gradient">
        <Body>
          AI should demonstrate competence through tracked outcomes before being granted
          autonomous execution. Qorpera starts fully supervised and provides the data needed to
          make an informed delegation decision.
        </Body>
        <NumberedList items={trust} />
        <Aside>
          Some situation types should never be autonomous — high-stakes decisions,
          relationship-sensitive interactions, regulatory actions. You make that judgment, not
          the system.
        </Aside>
      </Section>

      <Section id="konnektorer" kicker="05 — Connections" title="Connectors">
        <Body>
          Qorpera ships five production-ready connector families via OAuth. Personal connectors
          (Google, Microsoft) are authorised per employee; company connectors (HubSpot, Stripe,
          Slack) are installed once by an admin.
        </Body>
        <IntegrationRail items={connectors} />
        <Body>
          Write access is enabled explicitly per connector. The AI cannot write to your systems
          unless you grant permission. Additional European-ecosystem connectors are planned.
        </Body>
      </Section>

      <Section id="sikkerhed" kicker="06 — Trust" title="Security and compliance">
        <Body>
          <strong className="font-semibold text-[var(--ink)]">EU hosting.</strong> All data is
          stored in the EU (PostgreSQL via Neon, Frankfurt region) with pgvector for embeddings.
        </Body>
        <Body>
          <strong className="font-semibold text-[var(--ink)]">Encryption.</strong> OAuth tokens
          are encrypted with AES-256-GCM and decrypted only at the moment of use. No credentials
          in plain text.
        </Body>
        <Body>
          <strong className="font-semibold text-[var(--ink)]">Operator isolation.</strong> Every
          database query is scoped by <code className="rounded bg-[var(--surface-warm)] px-1.5 py-0.5 font-mono text-[14px] text-[var(--ink)]">operatorId</code>.
          No operator can access another operator&rsquo;s data.
        </Body>
        <Body>
          <strong className="font-semibold text-[var(--ink)]">EU AI Act.</strong> The wiki-first
          architecture means every decision trail — investigation, reasoning, action plan, step
          results, timeline — is assembled on a single page. This supports the deployer
          transparency obligations under Article 26 for the August enforcement.
        </Body>
      </Section>

      <Closing>
        Qorpera builds an organisational continuity layer — knowledge that survives the
        individuals who built it.
      </Closing>
    </>
  );
}
