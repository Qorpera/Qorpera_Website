"use client";

import { useLang } from "@/lib/lang-context";
import { QorperaLogo } from "@/components/qorpera-logo";
import { P, H2, Note } from "./docs-primitives";

export function OverviewClient() {
  const { lang } = useLang();
  return lang === "da" ? <OverviewDA /> : <OverviewEN />;
}

/* ── Danish ────────────────────────────────────────────────────── */

function OverviewDA() {
  return (
    <>
      <div className="mb-10 flex items-start justify-between gap-8">
        <div className="min-w-0">
          <p className="mb-1 font-sans text-[12px] font-medium text-[var(--ink-muted)]">
            Qorpera Platformen &rsaquo; Overblik
          </p>
          <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.5px] text-[var(--ink)]">
            Platformoverblik
          </h1>
        </div>
        <div className="hidden shrink-0 sm:block">
          <QorperaLogo width={100} height={100} className="text-[var(--ink)]" />
        </div>
      </div>

      <P>
        Qorpera bygger en digital tvilling af din virksomhed ved at forbinde jeres eksisterende
        v&aelig;rkt&oslash;jer, forst&aring; jeres organisationsstruktur og overv&aring;ge driften p&aring;
        tv&aelig;rs af systemer.
      </P>

      <Note>
        Denne dokumentation er rettet mod danske SMB-ledere der vil forst&aring; hvordan platformen
        fungerer, inden de forbinder deres v&aelig;rkt&oslash;jer.
      </Note>

      <H2 id="hovedkomponenter">Hovedkomponenter</H2>
      <div className="mt-4 space-y-3">
        {[
          { title: "Organisationskortet", desc: "Jeres afdelinger, medarbejdere og dokumenter. I bygger skelettet, Qorpera fylder det med operationel data." },
          { title: "Integrationer", desc: "Forbindelser til jeres CRM, bogf\u00f8ring, e-mail, kalender og kommunikation. Data flyder l\u00f8bende ind." },
          { title: "Situationsdetektering", desc: "Qorpera overv\u00e5ger signaler p\u00e5 tv\u00e6rs af systemer og opdager m\u00f8nstre der kr\u00e6ver handling." },
          { title: "R\u00e5dgiveren", desc: "En samtaleflade til alt hvad Qorpera ved om jeres virksomhed. Stil sp\u00f8rgsm\u00e5l, f\u00e5 svar med kildeangivelse." },
          { title: "Tillidsgradienten", desc: "Qorpera starter med at observere. Efterh\u00e5nden som den beviser sin pr\u00e6cision, kan I gradvist give den mere ansvar." },
        ].map((c) => (
          <div key={c.title} className="rounded-lg border border-[var(--border)] bg-white px-4 py-3">
            <span className="font-sans text-sm font-semibold text-[var(--ink)]">{c.title}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; </span>
            <span className="text-sm text-[var(--ink-soft)]">{c.desc}</span>
          </div>
        ))}
      </div>

      <H2 id="dataflow">S&aring;dan flyder jeres data</H2>
      <div className="mt-4 space-y-6">
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Trin 1: Indsamling</h3>
          <P>N&aring;r I forbinder et v&aelig;rkt&oslash;j (f.eks. HubSpot), synkroniserer Qorpera data p&aring; en fast tidsplan. Kontakter, deals, fakturaer, e-mails og beskeder omdannes til entiteter i jeres vidensgraf. Synkronisering k&oslash;rer automatisk &mdash; nye data opdateres l&oslash;bende.</P>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Trin 2: Sammenfletning</h3>
          <P>Den samme kunde kan eksistere i HubSpot, Stripe og Gmail. Qorpera fletter automatisk records p&aring; tv&aelig;rs af systemer til &eacute;n samlet entitet med al information fra alle kilder. I ser det fulde billede &mdash; ikke fragmenter fra hvert enkelt system.</P>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Trin 3: Kontekstopbygning</h3>
          <P>Hver entitet beriges med relationer, historik og signaler. N&aring;r AI&apos;en skal vurdere en situation, samler den al relevant kontekst fra videngrafen &mdash; ikke bare data fra &eacute;t v&aelig;rkt&oslash;j, men det samlede billede.</P>
        </div>
      </div>
      <Note>Qorpera importerer kun metadata og n&oslash;dvendigt indhold (emnelinjer, statusser, bel&oslash;b, tidsstempler). R&aring;data forbliver i jeres eksisterende systemer.</Note>

      <H2 id="integrationer">Integrationer</H2>
      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Personlige integrationer (pr. medarbejder)</h3>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {[
          { name: "Gmail", desc: "e-mails, tr\u00e5de, kontakter" },
          { name: "Google Calendar", desc: "begivenheder, m\u00f8deinvitationer" },
          { name: "Google Drive", desc: "dokumenter, regneark" },
          { name: "Microsoft 365", desc: "Outlook, OneDrive, Teams, Excel" },
        ].map((i) => (
          <div key={i.name} className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm">
            <span className="font-semibold text-[var(--ink)]">{i.name}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; {i.desc}</span>
          </div>
        ))}
      </div>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Virksomhedsintegrationer (delt)</h3>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {[
          { name: "HubSpot", desc: "kontakter, virksomheder, deals, aktiviteter" },
          { name: "Pipedrive", desc: "kontakter, virksomheder, deals, noter" },
          { name: "Salesforce", desc: "kontakter, deals, sager, opgaver" },
          { name: "Stripe", desc: "kunder, betalinger, fakturaer, abonnementer" },
          { name: "e-conomic (Visma)", desc: "fakturaer, kunder, betalinger" },
          { name: "Slack", desc: "beskeder, kanaler, tr\u00e5de" },
          { name: "Intercom", desc: "samtaler, kontakter, virksomheder" },
          { name: "Zendesk", desc: "tickets, brugere, organisationer" },
          { name: "Google Ads", desc: "kampagner, annoncegrupper, metrics" },
          { name: "Meta Ads", desc: "kampagner, annonces\u00e6t, metrics" },
          { name: "LinkedIn", desc: "virksomhedsside, opslag, interaktioner" },
          { name: "Shopify", desc: "ordrer, kunder, produkter" },
          { name: "Google Sheets", desc: "regnearkdata" },
        ].map((i) => (
          <div key={i.name} className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm">
            <span className="font-semibold text-[var(--ink)]">{i.name}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; {i.desc}</span>
          </div>
        ))}
      </div>

      <P><strong>Skriveadgang:</strong> Nogle integrationer underst&oslash;tter handlinger &mdash; f.eks. at sende en e-mail, opdatere en deal-status eller oprette en opgave. Skriveadgang er en separat tilladelse I aktiverer pr. integration. AI&apos;en kan ikke skrive til jeres systemer medmindre I eksplicit aktiverer det.</P>
      <P><strong>Kommende:</strong> Asana, monday.com og yderligere regnskabssystemer er planlagt.</P>

      <H2 id="situationsdetektering">Situationsdetektering</H2>
      <P>En situation er ikke en enkelt notifikation. Det er et m&oslash;nster sammensat af signaler fra flere systemer.</P>
      <P><strong>Eksempel:</strong> En faktura der er 14 dage forfalden (Stripe) + to p&aring;mindelser uden svar (Gmail) + en fornyelse om 60 dage (HubSpot) = &eacute;n situation med tre signaler der tilsammen viser risikoen.</P>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">To detekteringsmetoder</h3>
      <P><strong>Regelbaseret overv&aring;gning:</strong> K&oslash;rer p&aring; en tidsplan. Scanner entitetsdata for foruddefinerede m&oslash;nstre &mdash; forfaldne fakturaer, stagnerende deals, manglende opf&oslash;lgninger. Systemet leverer standardregler; I kan tilpasse og tilf&oslash;je egne.</P>
      <P><strong>Indholdsbaseret detektering:</strong> Evaluerer indkommende e-mails, beskeder og dokumenter i realtid. AI&apos;en vurderer om indholdet kr&aelig;ver handling &mdash; en utilfreds kunde, en hasteanmodning, en glemt deadline.</P>
      <P>Hver situation tildeles automatisk den relevante afdeling og medarbejder baseret p&aring; organisationskortet. Medarbejdere ser kun situationer der vedr&oslash;rer dem.</P>

      <H2 id="ai-raesonnering">AI-r&aelig;sonnering og forslag</H2>
      <P>N&aring;r en situation detekteres, bygger AI&apos;en en handlingsplan.</P>
      <P><strong>Lukket r&aelig;sonnering:</strong> AI&apos;en arbejder udelukkende ud fra data den kan hente fra jeres vidensgraf. Den g&aelig;tter ikke. Hvis den ikke kan begrunde en handling med konkret evidens fra jeres systemer, markerer den det som manglende kontekst &mdash; i stedet for at improvisere.</P>
      <P><strong>Handlingsplaner:</strong> Hver handling beskrives som en plan med &eacute;t eller flere trin. Komplekse situationer kan have flere trin &mdash; f.eks.: (1) tjek betalingsstatus, (2) send personlig opf&oslash;lgning, (3) opdat&eacute;r CRM-status.</P>
      <P><strong>Hvad I ser:</strong> For hvert forslag viser Qorpera: hvilke signaler der udl&oslash;ste situationen, fra hvilke systemer, hvad AI&apos;en anbefaler og hvorfor. I kan godkende, redigere eller afvise. Hver beslutning tr&aelig;ner AI&apos;en.</P>
      <P><strong>Politikker (governance):</strong> I definerer regler der altid g&aelig;lder &mdash; uanset AI&apos;ens autonominiveau. Tre typer: TILLAD, AFVIS, KR&AElig;V GODKENDELSE. Regler scopet til afdelinger og handlingstyper. AI&apos;en evaluerer politikker <em>f&oslash;r</em> den foresl&aring;r &mdash; ikke efter.</P>

      <H2 id="tillidsgradienten">Tillidsgradienten</H2>
      <P>AI&apos;en starter med nul autonomi og optjener tillid over tid &mdash; &eacute;n opgavetype ad gangen.</P>
      <div className="mt-4 space-y-4">
        {[
          { level: "Observ\u00e9r (uge 1+)", desc: "Qorpera overv\u00e5ger og viser jer hvad der sker. Alle situationer kr\u00e6ver jeres handling. I ser pr\u00e6cis hvad Qorpera ville have gjort, men den g\u00f8r intet." },
          { level: "Foresl\u00e5 (uge 2\u20134+)", desc: "Qorpera anbefaler konkrete handlinger. I godkender, redigerer eller afviser. Hvert svar l\u00e6rer Qorpera hvad I vil have." },
          { level: "Handl (m\u00e5ned 2+)", desc: "N\u00e5r Qorperas forslags-accuracy n\u00e5r jeres t\u00e6rskelv\u00e6rdi for en given opgavetype, kan I give den lov til at handle autonomt. I s\u00e6tter t\u00e6rsklerne. I kan tilbagetr\u00e6kke autonomi \u00f8jeblikkeligt." },
        ].map((t) => (
          <div key={t.level} className="rounded-lg border border-[var(--border)] bg-white px-4 py-3">
            <div className="font-sans text-sm font-semibold text-[var(--accent)]">{t.level}</div>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">{t.desc}</p>
          </div>
        ))}
      </div>
      <Note>Autonomi tildeles pr. opgavetype, ikke globalt. Afvisninger nulstiller optjent tillid &oslash;jeblikkeligt. Forfremmelse sker aldrig automatisk &mdash; systemet foresl&aring;r, I bekr&aelig;fter.</Note>

      <H2 id="sikkerhed">Sikkerhed og databeskyttelse</H2>
      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Datah&aring;ndtering</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; Alle data lagres i EU (PostgreSQL via Neon, EU-region)</li>
        <li>&bull; OAuth-tokens krypteres med AES-256-GCM og dekrypteres kun i det &oslash;jeblik de bruges</li>
        <li>&bull; Ingen legitimationsoplysninger lagres i klartekst</li>
        <li>&bull; AI&apos;en bruger jeres personlige OAuth-tokens &mdash; den handler p&aring; jeres vegne, ikke via en delt konto</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">AI-behandling</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; AI-r&aelig;sonnering sker via OpenAI og Anthropics enterprise API&apos;er, som ikke tr&aelig;ner p&aring; kundedata</li>
        <li>&bull; Jeres virksomhedsdata bruges aldrig til at tr&aelig;ne AI-modeller</li>
        <li>&bull; Lukket r&aelig;sonnering betyder at AI&apos;en kun ser den kontekst den f&aring;r fra jeres vidensgraf</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Adgangskontrol</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; Medarbejdere ser kun situationer og data der er scopet til deres afdeling</li>
        <li>&bull; Admin-roller kontrollerer hvem der kan forbinde v&aelig;rkt&oslash;jer og &aelig;ndre politikker</li>
        <li>&bull; Alle AI-handlinger logges med fuld revisionsspor</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">GDPR</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; I ejer jeres data. Sletning af forbindelser fjerner den tilh&oslash;rende synkroniserede data.</li>
        <li>&bull; Dataminimering: vi synkroniserer kun operationelt relevante felter</li>
        <li>&bull; Ret til indsigt og sletning underst&oslash;ttes</li>
      </ul>

      <H2 id="vidensopbygning">Operationel vidensopbygning</H2>
      <P>Qorpera l&aelig;rer fra hver eneste beslutning i jeres organisation.</P>
      <P><strong>Personlig AI:</strong> Hver medarbejder f&aring;r en personlig AI-assistent der starter med at observere. Den l&aelig;rer medarbejderens m&oslash;nstre, pr&aelig;ferencer og beslutningshistorik. Ny medarbejder? Deres AI starter ikke fra nul &mdash; afdelingens videnbase bliver automatisk gjort tilg&aelig;ngelig.</P>
      <P><strong>Afdelings-AI:</strong> Hver afdeling har en AI der organiserer den samlede viden &mdash; fra individuelle indsigter til afdelingsd&aelig;kkende playbooks. Den foresl&aring;r opdateringer n&aring;r nye m&oslash;nstre opst&aring;r.</P>
      <P><strong>Det der g&oslash;r dette til en voksende fordel:</strong> Jo l&aelig;ngere I bruger Qorpera, jo bedre forst&aring;r AI&apos;en jeres virksomhed. Denne akkumulerede viden &mdash; beslutningshistorik, m&oslash;nstergenkendelse, kontekstforst&aring;else &mdash; er det der g&oslash;r AI&apos;en operationelt kompetent. Det er ikke noget der kan kopieres ved at skifte til et andet v&aelig;rkt&oslash;j.</P>

      <p className="mt-14 border-t border-[var(--border)] pt-6 text-[13px] leading-relaxed text-[var(--ink-muted)]">
        Qorpera er under aktiv udvikling. Tilg&aelig;ngelighed af funktioner kan &aelig;ndre sig
        efterh&aring;nden som platformen udvikler sig.
      </p>
    </>
  );
}

/* ── English ───────────────────────────────────────────────────── */

function OverviewEN() {
  return (
    <>
      <div className="mb-10 flex items-start justify-between gap-8">
        <div className="min-w-0">
          <p className="mb-1 font-sans text-[12px] font-medium text-[var(--ink-muted)]">
            Qorpera Platform &rsaquo; Overview
          </p>
          <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.5px] text-[var(--ink)]">
            Platform Overview
          </h1>
        </div>
        <div className="hidden shrink-0 sm:block">
          <QorperaLogo width={100} height={100} className="text-[var(--ink)]" />
        </div>
      </div>

      <P>
        Qorpera builds a digital twin of your business by connecting your existing tools, understanding your organisational structure, and monitoring operations across systems.
      </P>

      <Note>
        This documentation is aimed at Danish SMB leaders who want to understand how the platform works before connecting their tools.
      </Note>

      <H2 id="hovedkomponenter">Core components</H2>
      <div className="mt-4 space-y-3">
        {[
          { title: "Org chart", desc: "Your departments, employees, and documents. You build the skeleton, Qorpera fills it with operational data." },
          { title: "Integrations", desc: "Connections to your CRM, accounting, email, calendar, and communication tools. Data flows in continuously." },
          { title: "Situation detection", desc: "Qorpera monitors signals across systems and detects patterns that require action." },
          { title: "The Advisor", desc: "A conversational interface to everything Qorpera knows about your business. Ask questions, get answers with sources." },
          { title: "Trust gradient", desc: "Qorpera starts by observing. As it proves its accuracy, you can gradually give it more responsibility." },
        ].map((c) => (
          <div key={c.title} className="rounded-lg border border-[var(--border)] bg-white px-4 py-3">
            <span className="font-sans text-sm font-semibold text-[var(--ink)]">{c.title}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; </span>
            <span className="text-sm text-[var(--ink-soft)]">{c.desc}</span>
          </div>
        ))}
      </div>

      <H2 id="dataflow">How your data flows</H2>
      <div className="mt-4 space-y-6">
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Step 1: Collection</h3>
          <P>When you connect a tool (e.g. HubSpot), Qorpera syncs data on a scheduled interval. Contacts, deals, invoices, emails, and messages are transformed into entities in your knowledge graph. Sync runs automatically &mdash; new data is updated continuously.</P>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Step 2: Merging</h3>
          <P>The same customer can exist in HubSpot, Stripe, and Gmail. Qorpera automatically merges records across systems into one unified entity with all information from all sources. You see the full picture &mdash; not fragments from each system.</P>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Step 3: Context building</h3>
          <P>Each entity is enriched with relationships, history, and signals. When the AI needs to evaluate a situation, it assembles all relevant context from the knowledge graph &mdash; not just data from one tool, but the complete picture.</P>
        </div>
      </div>
      <Note>Qorpera only imports metadata and necessary content (subject lines, statuses, amounts, timestamps). Raw data remains in your existing systems.</Note>

      <H2 id="integrationer">Integrations</H2>
      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Personal integrations (per employee)</h3>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {[
          { name: "Gmail", desc: "emails, threads, contacts" },
          { name: "Google Calendar", desc: "events, meeting invitations" },
          { name: "Google Drive", desc: "documents, spreadsheets" },
          { name: "Microsoft 365", desc: "Outlook, OneDrive, Teams, Excel" },
        ].map((i) => (
          <div key={i.name} className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm">
            <span className="font-semibold text-[var(--ink)]">{i.name}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; {i.desc}</span>
          </div>
        ))}
      </div>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Company integrations (shared)</h3>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {[
          { name: "HubSpot", desc: "contacts, companies, deals, activities" },
          { name: "Pipedrive", desc: "contacts, companies, deals, notes" },
          { name: "Salesforce", desc: "contacts, deals, cases, tasks" },
          { name: "Stripe", desc: "customers, payments, invoices, subscriptions" },
          { name: "e-conomic (Visma)", desc: "invoices, customers, payments" },
          { name: "Slack", desc: "messages, channels, threads" },
          { name: "Intercom", desc: "conversations, contacts, companies" },
          { name: "Zendesk", desc: "tickets, users, organisations" },
          { name: "Google Ads", desc: "campaigns, ad groups, metrics" },
          { name: "Meta Ads", desc: "campaigns, ad sets, metrics" },
          { name: "LinkedIn", desc: "company page, posts, interactions" },
          { name: "Shopify", desc: "orders, customers, products" },
          { name: "Google Sheets", desc: "spreadsheet data" },
        ].map((i) => (
          <div key={i.name} className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm">
            <span className="font-semibold text-[var(--ink)]">{i.name}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; {i.desc}</span>
          </div>
        ))}
      </div>

      <P><strong>Write access:</strong> Some integrations support actions &mdash; e.g. sending an email, updating a deal status, or creating a task. Write access is a separate permission you enable per integration. The AI cannot write to your systems unless you explicitly enable it.</P>
      <P><strong>Coming soon:</strong> Asana, monday.com, and additional accounting systems are planned.</P>

      <H2 id="situationsdetektering">Situation detection</H2>
      <P>A situation is not a single notification. It is a pattern composed of signals from multiple systems.</P>
      <P><strong>Example:</strong> An invoice 14 days overdue (Stripe) + two reminders without reply (Gmail) + a renewal in 60 days (HubSpot) = one situation with three signals that together reveal the risk.</P>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Two detection methods</h3>
      <P><strong>Rule-based monitoring:</strong> Runs on a schedule. Scans entity data for predefined patterns &mdash; overdue invoices, stalling deals, missing follow-ups. The system provides default rules; you can customise and add your own.</P>
      <P><strong>Content-based detection:</strong> Evaluates incoming emails, messages, and documents in real time. The AI assesses whether the content requires action &mdash; an unhappy customer, an urgent request, a missed deadline.</P>
      <P>Each situation is automatically assigned to the relevant department and employee based on the org chart. Employees only see situations that concern them.</P>

      <H2 id="ai-raesonnering">AI reasoning and proposals</H2>
      <P>When a situation is detected, the AI builds an action plan.</P>
      <P><strong>Closed-world reasoning:</strong> The AI works exclusively from data it can retrieve from your knowledge graph. It does not guess. If it cannot justify an action with concrete evidence from your systems, it flags it as missing context &mdash; instead of improvising.</P>
      <P><strong>Action plans:</strong> Each action is described as a plan with one or more steps. Complex situations may have multiple steps &mdash; e.g.: (1) check payment status, (2) send personalised follow-up, (3) update CRM status.</P>
      <P><strong>What you see:</strong> For each proposal, Qorpera shows: which signals triggered the situation, from which systems, what the AI recommends and why. You can approve, edit, or reject. Every decision trains the AI.</P>
      <P><strong>Policies (governance):</strong> You define rules that always apply &mdash; regardless of the AI&apos;s autonomy level. Three types: ALLOW, DENY, REQUIRE APPROVAL. Rules scoped to departments and action types. The AI evaluates policies <em>before</em> it proposes &mdash; not after.</P>

      <H2 id="tillidsgradienten">Trust gradient</H2>
      <P>The AI starts with zero autonomy and earns trust over time &mdash; one task type at a time.</P>
      <div className="mt-4 space-y-4">
        {[
          { level: "Observe (week 1+)", desc: "Qorpera monitors and shows you what is happening. All situations require your action. You see exactly what Qorpera would have done, but it does nothing." },
          { level: "Propose (week 2\u20134+)", desc: "Qorpera recommends specific actions. You approve, edit, or reject. Every response teaches Qorpera what you want." },
          { level: "Act (month 2+)", desc: "When Qorpera\u2019s proposal accuracy reaches your threshold for a given task type, you can let it act autonomously. You set the thresholds. You can revoke autonomy instantly." },
        ].map((t) => (
          <div key={t.level} className="rounded-lg border border-[var(--border)] bg-white px-4 py-3">
            <div className="font-sans text-sm font-semibold text-[var(--accent)]">{t.level}</div>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">{t.desc}</p>
          </div>
        ))}
      </div>
      <Note>Autonomy is granted per task type, not globally. Rejections reset earned trust instantly. Promotion never happens automatically &mdash; the system proposes, you confirm.</Note>

      <H2 id="sikkerhed">Security and data protection</H2>
      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Data handling</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; All data stored in EU (PostgreSQL via Neon, EU region)</li>
        <li>&bull; OAuth tokens encrypted with AES-256-GCM and decrypted only at the moment of use</li>
        <li>&bull; No credentials stored in plain text</li>
        <li>&bull; The AI uses your personal OAuth tokens &mdash; it acts on your behalf, not via a shared account</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">AI processing</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; AI reasoning runs via OpenAI and Anthropic&apos;s enterprise APIs, which do not train on customer data</li>
        <li>&bull; Your business data is never used to train AI models</li>
        <li>&bull; Closed-world reasoning means the AI only sees the context it gets from your knowledge graph</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Access control</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; Employees only see situations and data scoped to their department</li>
        <li>&bull; Admin roles control who can connect tools and change policies</li>
        <li>&bull; All AI actions are logged with full audit trail</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">GDPR</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; You own your data. Deleting connections removes the associated synced data.</li>
        <li>&bull; Data minimisation: we only sync operationally relevant fields</li>
        <li>&bull; Right to access and deletion is supported</li>
      </ul>

      <H2 id="vidensopbygning">Operational knowledge building</H2>
      <P>Qorpera learns from every single decision in your organisation.</P>
      <P><strong>Personal AI:</strong> Every employee gets a personal AI assistant that starts by observing. It learns the employee&apos;s patterns, preferences, and decision history. New employee? Their AI doesn&apos;t start from zero &mdash; the department&apos;s knowledge base is automatically made available.</P>
      <P><strong>Department AI:</strong> Each department has an AI that organises the collective knowledge &mdash; from individual insights to department-wide playbooks. It suggests updates when new patterns emerge.</P>
      <P><strong>What makes this a growing advantage:</strong> The longer you use Qorpera, the better the AI understands your business. This accumulated knowledge &mdash; decision history, pattern recognition, context understanding &mdash; is what makes the AI operationally competent. It cannot be copied by switching to another tool.</P>

      <p className="mt-14 border-t border-[var(--border)] pt-6 text-[13px] leading-relaxed text-[var(--ink-muted)]">
        Qorpera is under active development. Feature availability may change as the platform evolves.
      </p>
    </>
  );
}
