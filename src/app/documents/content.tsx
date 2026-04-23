import { PageHeader, P, H2, Callout, DocLink, UL, LI, Term } from "./docs-primitives";

export interface DocPageData {
  title: string;
  description: string;
  body: { da: React.ReactNode; en: React.ReactNode };
}

/* ──────────────────────────────────────────────────────────────
   Qorpera documentation content — v0.3.76 ground truth.

   Every page is authored in both Danish (default) and English.
   Content reflects what's actually shipped: wiki-first substrate,
   four-stage reasoning, five connector families, supervised
   operation with explicit delegation path.
   ────────────────────────────────────────────────────────────── */

export const DOC_PAGES: Record<string, DocPageData> = {

  /* ================================================================
     PLATFORM
     ================================================================ */

  "how-it-works": {
    title: "How it works",
    description: "The architectural mechanism behind Qorpera — from data ingestion to reasoned action proposals.",
    body: {
      en: (
        <>
          <PageHeader group="Platform" title="How it works" />
          <P>Qorpera is built on a single architectural bet: <strong>memory, not reasoning, is the moat</strong>. Every frontier LLM accesses the same models. What no one else has built is the structured, durable, self-updating organisational memory that makes those models operationally useful for a specific business.</P>
          <P>Four loosely-coupled layers compose the system.</P>
          <H2 id="ingestion">1. Ingestion</H2>
          <P>Connectors sync data from your business tools on configurable intervals. Each connector yields a discriminated union of <Term>event</Term>, <Term>content</Term>, and <Term>activity</Term>. Events (HubSpot, Stripe) become entities. Content (communications, documents) is chunked, embedded into pgvector, and indexed for retrieval. Activity signals (email threads, Slack messages, calendar events) feed timelines on person and department wiki pages.</P>
          <H2 id="wiki">2. The wiki</H2>
          <P>All operational state lives on wiki pages. A <DocLink href="/documents/the-wiki">KnowledgePage</DocLink> is a coherent article with structured properties (JSONB), full-text search (Postgres FTS with GIN index), and versioned trust levels. Person profiles, domain hubs, situation instances, project deliverables — every object that matters is a page. The reasoning engine reads pages; the execution engine writes results back to pages.</P>
          <H2 id="detection">3. Situation detection</H2>
          <P>Two detection paths run continuously. <strong>Property-based detection</strong> scans entity state on a cron (structured rules, natural language, or hybrid). <strong>Content-based detection</strong> evaluates incoming communications in batches — the system reads emails, Slack messages, and Teams threads, catching commitment language, escalation patterns, and action items no structured rule could catch.</P>
          <H2 id="reasoning">4. Reasoning and action</H2>
          <P>Every detected situation creates a situation wiki page and dispatches the <DocLink href="/documents/reasoning-engine">reasoning engine</DocLink>. Context is assembled from the wiki, activity timelines, communication excerpts (pgvector retrieval), and cross-department signals. Policy rules are evaluated before reasoning begins. The output is a structured action plan proposed for human approval.</P>
          <Callout>Closed-world reasoning is load-bearing. If the AI cannot justify an action with concrete evidence from your systems, it flags missing context — instead of improvising. Citations are mandatory.</Callout>
          <H2 id="learning">Self-improving loops</H2>
          <P>Every approval, edit, and rejection feeds back. Resolved situations distil raw learnings into heuristics on the situation-type playbook page. Approval rates per situation type surface in governance telemetry, making the <DocLink href="/documents/trust-gradient">delegation decision</DocLink> data-driven. Detection sensitivity adjusts over time; detection drift triggers audit.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Platform" title="Sådan virker det" />
          <P>Qorpera er bygget på én arkitektonisk antagelse: <strong>hukommelse, ikke ræsonnering, er moaten</strong>. Alle frontline LLMs tilgår de samme modeller. Det ingen andre har bygget, er den strukturerede, varige, selv-opdaterende organisatoriske hukommelse der gør disse modeller operationelt brugbare for en specifik virksomhed.</P>
          <P>Fire løst koblede lag udgør systemet.</P>
          <H2 id="ingestion">1. Indsamling</H2>
          <P>Konnektorer synkroniserer data fra jeres forretningsværktøjer på konfigurerbare intervaller. Hver konnektor udsender en diskrimineret union af <Term>event</Term>, <Term>content</Term> og <Term>activity</Term>. Events (HubSpot, Stripe) bliver til entiteter. Indhold (kommunikation, dokumenter) chunkes, embeddes i pgvector og indekseres til retrieval. Aktivitetssignaler (e-mailtråde, Slack-beskeder, kalenderbegivenheder) føder tidslinjer på person- og afdelingsvidenssider.</P>
          <H2 id="wiki">2. Vidensbasen</H2>
          <P>Al operationel tilstand lever på vidensbasesider. En <DocLink href="/documents/the-wiki">KnowledgePage</DocLink> er en sammenhængende artikel med strukturerede egenskaber (JSONB), fuldtekstsøgning (Postgres FTS med GIN-indeks) og versionerede tillidsniveauer. Personprofiler, afdelingshubbe, situationsinstanser, projektleverancer — hvert objekt der betyder noget, er en side. Ræsonneringsmotoren læser sider; udførelsesmotoren skriver resultater tilbage til sider.</P>
          <H2 id="detection">3. Situationsdetektering</H2>
          <P>To detekteringsspor kører kontinuerligt. <strong>Egenskabsbaseret detektering</strong> scanner entitetstilstand på en cron (strukturerede regler, naturligt sprog eller hybrid). <strong>Indholdsbaseret detektering</strong> evaluerer indkommende kommunikation i batches — systemet læser e-mails, Slack-beskeder og Teams-tråde og fanger forpligtelsessprog, eskaleringsmønstre og handlingspunkter som ingen struktureret regel kunne fange.</P>
          <H2 id="reasoning">4. Ræsonnering og handling</H2>
          <P>Hver detekteret situation opretter en situationsvidensside og aktiverer <DocLink href="/documents/reasoning-engine">ræsonneringsmotoren</DocLink>. Kontekst samles fra vidensbasen, aktivitetstidslinjer, kommunikationsuddrag (pgvector-retrieval) og tværs-afdelings-signaler. Politikregler evalueres før ræsonneringen begynder. Outputtet er en struktureret handlingsplan foreslået til menneskelig godkendelse.</P>
          <Callout>Lukket-verden-ræsonnering er bærende. Hvis AI&apos;en ikke kan begrunde en handling med konkret evidens fra jeres systemer, flagger den manglende kontekst — i stedet for at improvisere. Citeringer er obligatoriske.</Callout>
          <H2 id="learning">Selv-forbedrende sløjfer</H2>
          <P>Hver godkendelse, redigering og afvisning feeds tilbage. Løste situationer destillerer rå læringer til heuristikker på situationstypens playbook-side. Godkendelsesrater pr. situationstype fremgår i governance-telemetri og gør <DocLink href="/documents/trust-gradient">delegeringsbeslutningen</DocLink> databaseret. Detekteringssensitivitet justeres over tid; detekteringsdrift udløser revision.</P>
        </>
      ),
    },
  },

  "getting-started": {
    title: "Getting started",
    description: "The four-phase onboarding: Connect, Research, Confirm, Operate.",
    body: {
      en: (
        <>
          <PageHeader group="Platform" title="Getting started" />
          <P>Qorpera onboarding is a deliberate four-phase sequence. The goal is not to connect tools and start firing — it is to arrive at a <em>confirmed</em> organisational model that the reasoning engine can trust as its baseline.</P>
          <H2 id="connect">1. Connect</H2>
          <P>An admin accepts the invitation, signs in, and authorises the company connectors. Google Workspace and Microsoft 365 each carry their sub-tools (Gmail/Drive/Calendar/Sheets, Outlook/OneDrive/Teams/Calendar) under a single OAuth consent. HubSpot, Slack, and Stripe are authorised individually.</P>
          <P>Employees then authorise their own personal connectors (Gmail, Outlook, Teams) — the AI uses each person&rsquo;s tokens to act on their behalf rather than via a shared service account. Total admin time: 3–5 minutes. Employee time: under a minute per person.</P>
          <H2 id="research">2. Research</H2>
          <P>The discovery pipeline analyses your connected data in parallel:</P>
          <UL>
            <LI><strong>People discovery.</strong> Every person the company interacts with is catalogued — employees, clients, partners — with email deduplication and internal/external classification.</LI>
            <LI><strong>Evidence extraction.</strong> Content is read and structured claims are extracted using per-source-type prompts.</LI>
            <LI><strong>Synthesis.</strong> An Opus 4.7 pass produces the organisational model — departments, roles, situation type recommendations, and an uncertainty log.</LI>
            <LI><strong>Frame-driven page synthesis.</strong> Person profiles, external contacts, domain hubs, processes, and relationships are drafted using tuned synthesis frames.</LI>
          </UL>
          <H2 id="confirm">3. Confirm</H2>
          <P>The admin reviews the AI-generated model. Departments, team assignments, detected situation types, and unresolved questions are presented for human verification. You correct errors, answer questions the AI couldn&rsquo;t resolve from data alone, and confirm the model. This is where your human judgment enters the loop structurally — not as a one-off correction but as the signal the reasoning engine will trust going forward.</P>
          <H2 id="operate">4. Operate</H2>
          <P>With the model confirmed, continuous operation begins. Connectors sync on scheduled intervals. The <DocLink href="/documents/situations">situation detection engine</DocLink> evaluates new content and entity state. Detected situations flow through the <DocLink href="/documents/reasoning-engine">reasoning engine</DocLink> and surface in <strong>My Work</strong> for approval.</P>
          <Callout>Most teams see their first detected situations within a few hours of confirming the model. The reasoning engine gets meaningfully better within the first two weeks of active use, as approval patterns inform per-type heuristics.</Callout>
        </>
      ),
      da: (
        <>
          <PageHeader group="Platform" title="Kom i gang" />
          <P>Qorperas onboarding er en bevidst fire-faset sekvens. Målet er ikke at forbinde værktøjer og begynde at fyre af — det er at nå frem til en <em>bekræftet</em> organisationsmodel som ræsonneringsmotoren kan stole på som sit grundlag.</P>
          <H2 id="connect">1. Forbind</H2>
          <P>En admin accepterer invitationen, logger ind og autoriserer virksomhedskonnektorerne. Google Workspace og Microsoft 365 medbringer hver deres underværktøjer (Gmail/Drive/Calendar/Sheets, Outlook/OneDrive/Teams/Calendar) under ét OAuth-samtykke. HubSpot, Slack og Stripe autoriseres individuelt.</P>
          <P>Medarbejdere autoriserer derefter deres egne personlige konnektorer (Gmail, Outlook, Teams) — AI&apos;en bruger hver persons tokens til at handle på deres vegne, ikke via en delt servicekonto. Admin-tid i alt: 3–5 minutter. Medarbejdertid: under et minut pr. person.</P>
          <H2 id="research">2. Undersøg</H2>
          <P>Discovery-pipelinen analyserer jeres forbundne data parallelt:</P>
          <UL>
            <LI><strong>Personopdagelse.</strong> Hver person virksomheden interagerer med katalogiseres — medarbejdere, klienter, partnere — med e-mail-deduplikering og intern/ekstern-klassifikation.</LI>
            <LI><strong>Evidensudtræk.</strong> Indhold læses og strukturerede påstande udtrækkes via kilde-type-specifikke prompts.</LI>
            <LI><strong>Syntese.</strong> En Opus 4.7-gennemkørsel producerer organisationsmodellen — afdelinger, roller, anbefalinger af situationstyper og en usikkerhedslog.</LI>
            <LI><strong>Frame-drevet sidesyntese.</strong> Personprofiler, eksterne kontakter, afdelingshubbe, processer og relationer udkastes via tunede syntese-frames.</LI>
          </UL>
          <H2 id="confirm">3. Bekræft</H2>
          <P>Admin gennemgår den AI-genererede model. Afdelinger, teamtildelinger, detekterede situationstyper og uløste spørgsmål præsenteres til menneskelig verifikation. I retter fejl, besvarer spørgsmål AI&apos;en ikke kunne afgøre fra data alene, og bekræfter modellen. Det er her jeres menneskelige vurdering træder strukturelt ind — ikke som en engangsrettelse men som det signal ræsonneringsmotoren stoler på fremover.</P>
          <H2 id="operate">4. Drift</H2>
          <P>Med modellen bekræftet begynder kontinuerlig drift. Konnektorer synkroniserer på planlagte intervaller. <DocLink href="/documents/situations">Situationsdetekteringsmotoren</DocLink> evaluerer nyt indhold og entitetstilstand. Detekterede situationer flyder gennem <DocLink href="/documents/reasoning-engine">ræsonneringsmotoren</DocLink> og dukker op i <strong>Mit arbejde</strong> til godkendelse.</P>
          <Callout>De fleste teams ser deres første detekterede situationer inden for få timer efter modelbekræftelse. Ræsonneringsmotoren bliver markant bedre inden for de første to ugers aktive brug, efterhånden som godkendelsesmønstre føder pr.-type-heuristikker.</Callout>
        </>
      ),
    },
  },

  "the-wiki": {
    title: "The wiki",
    description: "Wiki-first architecture: page types, trust levels, cross-references, and activity streams.",
    body: {
      en: (
        <>
          <PageHeader group="Platform" title="The wiki" />
          <P>The wiki is Qorpera&rsquo;s single source of truth. Unlike retrieval systems that re-derive understanding from raw data on every query, or traditional databases that store flat records, the wiki is a persistent, LLM-maintained synthesis of organisational intelligence.</P>
          <Callout>The wiki IS the system. A detected situation is a page. Its investigation, action plan, step results, and timeline are sections on that page. The execution engine reads and writes steps directly. The frontend renders directly from page content.</Callout>
          <H2 id="page-types">Page types</H2>
          <P>Operator-scoped pages (your company&rsquo;s knowledge):</P>
          <UL>
            <LI><Term>situation_instance</Term> — a detected situation&rsquo;s lifecycle: trigger, investigation, action plan, timeline, deliverables, learnings</LI>
            <LI><Term>situation_type</Term> — detection criteria, playbook, learned patterns</LI>
            <LI><Term>person_profile</Term> — team member with activity stream</LI>
            <LI><Term>domain_hub</Term> — department or division with activity stream</LI>
            <LI><Term>company_overview</Term> — top-level organisational page</LI>
            <LI><Term>external_contact</Term> — person outside the organisation</LI>
            <LI><Term>external_relationship</Term> — company, vendor, or client relationship</LI>
            <LI><Term>process</Term> — business process documentation</LI>
            <LI><Term>project</Term> — active project with deliverables</LI>
            <LI><Term>initiative</Term> — proposed improvement or strategic idea</LI>
            <LI><Term>tool_system</Term> — internal tool or system documentation</LI>
            <LI><Term>system_job</Term> — autonomous background work agent</LI>
          </UL>
          <P>Plus system-scoped pages for the practitioner-reference layer: <Term>tacit_knowledge</Term>, <Term>benchmarks</Term>, <Term>red_flags</Term>, <Term>decision_heuristics</Term>, <Term>regional_practice</Term>, and <Term>pattern_recognition</Term>.</P>
          <H2 id="trust-levels">Trust levels</H2>
          <P>Every page is versioned with a trust level that gates how heavily it influences reasoning:</P>
          <UL>
            <LI><strong>Provisional</strong> — newly created, unverified</LI>
            <LI><strong>Established</strong> — verified by independent model</LI>
            <LI><strong>Authoritative</strong> — consistently cited in approved reasoning</LI>
            <LI><strong>Challenged</strong> — contradicted by newer evidence</LI>
            <LI><strong>Quarantined</strong> — failed verification, excluded from reasoning until re-synthesised</LI>
          </UL>
          <P>This biological defence architecture prevents errors from compounding — every page is independently verified before it can influence decisions.</P>
          <H2 id="cross-refs">Cross-references</H2>
          <P>Pages link to each other through <Term>[[wiki-slug]]</Term> syntax. The reasoning engine follows these links during investigation, navigating from overview pages to specific expertise as needed. Hub pages serve as domain entry points; leaf pages contain deep expertise and cross-reference freely across domains.</P>
          <H2 id="activity">Activity streams</H2>
          <P>Person and domain pages carry activity streams — temporal records of connector-sourced signals (emails sent, meetings held, Slack threads participated in). Streams are the raw material for behavioural pattern analysis, and they compose with wiki context during situation reasoning.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Platform" title="Vidensbasen" />
          <P>Vidensbasen er Qorperas enkelte sandhedskilde. Til forskel fra retrieval-systemer der genudleder forståelse fra rådata ved hver forespørgsel, eller traditionelle databaser der lagrer flade poster, er vidensbasen en vedvarende, LLM-vedligeholdt syntese af organisatorisk intelligens.</P>
          <Callout>Vidensbasen ER systemet. En detekteret situation er en side. Dens undersøgelse, handlingsplan, trinresultater og tidslinje er afsnit på den side. Udførelsesmotoren læser og skriver trin direkte. Frontenden renderer direkte fra sideindhold.</Callout>
          <H2 id="page-types">Sidetyper</H2>
          <P>Operatør-scopede sider (jeres virksomheds viden):</P>
          <UL>
            <LI><Term>situation_instance</Term> — en detekteret situations livscyklus: udløser, undersøgelse, handlingsplan, tidslinje, leverancer, læringer</LI>
            <LI><Term>situation_type</Term> — detekteringskriterier, playbook, lærte mønstre</LI>
            <LI><Term>person_profile</Term> — teammedlem med aktivitetsspor</LI>
            <LI><Term>domain_hub</Term> — afdeling eller division med aktivitetsspor</LI>
            <LI><Term>company_overview</Term> — øverste organisatoriske side</LI>
            <LI><Term>external_contact</Term> — person uden for organisationen</LI>
            <LI><Term>external_relationship</Term> — virksomhed, leverandør eller kunderelation</LI>
            <LI><Term>process</Term> — dokumentation af forretningsproces</LI>
            <LI><Term>project</Term> — aktivt projekt med leverancer</LI>
            <LI><Term>initiative</Term> — foreslået forbedring eller strategisk idé</LI>
            <LI><Term>tool_system</Term> — intern værktøjs- eller systemdokumentation</LI>
            <LI><Term>system_job</Term> — autonom baggrundsarbejdende agent</LI>
          </UL>
          <P>Derudover system-scopede sider til praktiker-referencelaget: <Term>tacit_knowledge</Term>, <Term>benchmarks</Term>, <Term>red_flags</Term>, <Term>decision_heuristics</Term>, <Term>regional_practice</Term> og <Term>pattern_recognition</Term>.</P>
          <H2 id="trust-levels">Tillidsniveauer</H2>
          <P>Hver side versioneres med et tillidsniveau der regulerer hvor tungt den påvirker ræsonneringen:</P>
          <UL>
            <LI><strong>Foreløbig</strong> — nyoprettet, uverificeret</LI>
            <LI><strong>Etableret</strong> — verificeret af uafhængig model</LI>
            <LI><strong>Autoritativ</strong> — konsistent citeret i godkendt ræsonnering</LI>
            <LI><strong>Udfordret</strong> — modsagt af nyere evidens</LI>
            <LI><strong>Isoleret</strong> — fejlet verifikation, udelukket fra ræsonnering indtil genresyntetiseret</LI>
          </UL>
          <P>Denne biologiske forsvarsarkitektur forhindrer fejl i at sprede sig — hver side verificeres uafhængigt før den kan påvirke beslutninger.</P>
          <H2 id="cross-refs">Krydsreferencer</H2>
          <P>Sider linker til hinanden via <Term>[[wiki-slug]]</Term>-syntaksen. Ræsonneringsmotoren følger disse links under undersøgelsen og navigerer fra oversigtssider til specifik ekspertise efter behov. Hub-sider fungerer som domæneindgange; bladsider indeholder dyb ekspertise og krydsrefererer frit på tværs af domæner.</P>
          <H2 id="activity">Aktivitetsspor</H2>
          <P>Person- og afdelingssider bærer aktivitetsspor — tidsmæssige optegnelser over konnektor-hentede signaler (sendte e-mails, afholdte møder, deltagne Slack-tråde). Sporene er råmaterialet til adfærdsmønster-analyse og sammensættes med vidensbase-kontekst under situationsræsonnering.</P>
        </>
      ),
    },
  },

  /* ================================================================
     OPERATIONS
     ================================================================ */

  "situations": {
    title: "Situations",
    description: "What a situation is, how it's detected, and how situation types are configured.",
    body: {
      en: (
        <>
          <PageHeader group="Operations" title="Situations" />
          <P>The fundamental unit of operational work in Qorpera is a <strong>situation requiring a decision</strong>. This distinction is load-bearing. Workflow automation executes predefined sequences (&ldquo;when X happens, do Y&rdquo;). Decision intelligence operates at a higher level: detect that a situation exists, assemble relevant context from across all connected tools, reason about what action is appropriate, and propose.</P>
          <Callout>A situation is not a single notification. It is a pattern composed of signals from multiple systems — an overdue invoice, two unanswered reminders, a renewal in 60 days — that together justify a concrete action.</Callout>
          <H2 id="detection-methods">Two detection methods</H2>
          <P><strong>Property-based detection</strong> runs on a 5-minute cron. Situation types with <Term>mode: structured</Term>, <Term>mode: natural</Term>, or <Term>mode: hybrid</Term> scan entity properties for predefined patterns — overdue invoices, stalling deals, missing follow-ups. Natural-language modes use an LLM-generated structured pre-filter that the audit loop compares against full LLM detection and regenerates when drift is detected.</P>
          <P><strong>Content-based detection</strong> evaluates communications in real time. The wiki activity pipeline writes activity summaries to person and domain pages; when new activity is assessed as potentially triggering a situation, it routes through the content-detection pipeline with full page context. This catches commitment language, escalation patterns, and action items that no structured rule could catch.</P>
          <H2 id="situation-types">Situation types</H2>
          <P>Each situation type has configurable detection logic, department scoping, priority weighting, and an archetype classification — a canonical taxonomy of recurring business situation categories that enables cross-operator intelligence transfer.</P>
          <P>Admins define situation types per department during onboarding and can refine them at any time. Members only see situations scoped to their departments.</P>
          <H2 id="lifecycle">Situation lifecycle</H2>
          <P>A detected situation creates a <Term>situation_instance</Term> wiki page, dispatches the reasoning engine, and surfaces in <strong>My Work</strong> once the action plan is drafted. From there:</P>
          <UL>
            <LI>You review the situation, supporting signals, and proposed action plan.</LI>
            <LI>You approve, edit, or reject.</LI>
            <LI>Approved actions execute via connector write-back; results write back to the wiki page.</LI>
            <LI>The full lifecycle — evidence, reasoning, plan, execution, outcome — lives on one page, auditable in full.</LI>
          </UL>
          <H2 id="auto-resolve">Auto-resolution</H2>
          <P>Open situations auto-resolve when contradicting events arrive — e.g. an overdue-invoice situation closes the moment Stripe reports payment. You don&rsquo;t have to close what reality already closed.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Drift" title="Situationer" />
          <P>Den fundamentale enhed af operationelt arbejde i Qorpera er en <strong>situation der kræver en beslutning</strong>. Denne skelnen er bærende. Workflow-automation udfører foruddefinerede sekvenser (&rdquo;når X sker, gør Y&rdquo;). Beslutningsintelligens opererer på et højere niveau: detektér at en situation eksisterer, saml relevant kontekst på tværs af alle forbundne værktøjer, ræsonnér om hvad der er passende, og foreslå.</P>
          <Callout>En situation er ikke en enkelt notifikation. Det er et mønster sammensat af signaler fra flere systemer — en forfalden faktura, to ubesvarede påmindelser, en fornyelse om 60 dage — der tilsammen berettiger en konkret handling.</Callout>
          <H2 id="detection-methods">To detekteringsmetoder</H2>
          <P><strong>Egenskabsbaseret detektering</strong> kører på en 5-minutters cron. Situationstyper med <Term>mode: structured</Term>, <Term>mode: natural</Term> eller <Term>mode: hybrid</Term> scanner entitetsegenskaber for foruddefinerede mønstre — forfaldne fakturaer, stagnerende deals, manglende opfølgninger. Natursprogstilstande bruger et LLM-genereret struktureret pre-filter som audit-sløjfen sammenligner mod fuld LLM-detektering og regenererer ved drift.</P>
          <P><strong>Indholdsbaseret detektering</strong> evaluerer kommunikation i realtid. Aktivitetspipelinen skriver aktivitetsopsummeringer til person- og afdelingssider; når ny aktivitet vurderes potentielt at udløse en situation, routes den gennem indholds-detekteringspipelinen med fuld sidekontekst. Dette fanger forpligtelsessprog, eskaleringsmønstre og handlingspunkter som ingen struktureret regel kunne fange.</P>
          <H2 id="situation-types">Situationstyper</H2>
          <P>Hver situationstype har konfigurerbar detekteringslogik, afdelings-scoping, prioritetsvægtning og en arketype-klassifikation — en kanonisk taksonomi af tilbagevendende forretningssituationskategorier der muliggør intelligensoverførsel på tværs af operatører.</P>
          <P>Admins definerer situationstyper pr. afdeling under onboarding og kan justere dem til enhver tid. Medlemmer ser kun situationer scopet til deres afdelinger.</P>
          <H2 id="lifecycle">Situationens livscyklus</H2>
          <P>En detekteret situation opretter en <Term>situation_instance</Term>-vidensside, aktiverer ræsonneringsmotoren og dukker op i <strong>Mit arbejde</strong> når handlingsplanen er udkastet. Derfra:</P>
          <UL>
            <LI>I gennemgår situationen, de understøttende signaler og den foreslåede handlingsplan.</LI>
            <LI>I godkender, redigerer eller afviser.</LI>
            <LI>Godkendte handlinger udføres via konnektor-write-back; resultater skrives tilbage til videnssiden.</LI>
            <LI>Hele livscyklussen — evidens, ræsonnering, plan, udførelse, resultat — lever på én side, fuldt reviderbar.</LI>
          </UL>
          <H2 id="auto-resolve">Auto-opløsning</H2>
          <P>Åbne situationer auto-opløses når modsigende events ankommer — f.eks. lukker en forfalden-faktura-situation i samme øjeblik Stripe rapporterer betaling. I skal ikke lukke det virkeligheden allerede har lukket.</P>
        </>
      ),
    },
  },

  "reasoning-engine": {
    title: "Reasoning engine",
    description: "Four-stage decomposition, context assembly, reflection tools, and model routing.",
    body: {
      en: (
        <>
          <PageHeader group="Operations" title="Reasoning engine" />
          <P>When a situation is detected, the reasoning engine builds an action plan. It does so by reading the wiki — not by improvising from pretrained weights, and not by querying a vector store in isolation.</P>
          <H2 id="context-assembly">Context assembly</H2>
          <P>Before reasoning begins, context is assembled from multiple sources:</P>
          <UL>
            <LI><strong>Entity properties and related entities</strong> — the situation&rsquo;s anchoring entities plus graph-adjacent data.</LI>
            <LI><strong>Activity timeline</strong> — 30 days of behavioural patterns from person and department pages.</LI>
            <LI><strong>Communication context</strong> — pgvector retrieval of relevant email threads, Slack messages, and document excerpts.</LI>
            <LI><strong>Cross-department signals</strong> — for external entities, signals from adjacent departments.</LI>
            <LI><strong>Playbook and heuristics</strong> — situation-type page content including canonical sources and learned patterns.</LI>
          </UL>
          <H2 id="four-stages">Four-stage decomposition</H2>
          <P>A reasoning cycle decomposes into four stages with distinct cognitive shapes:</P>
          <UL>
            <LI><strong>Understand.</strong> Classify the task. Load the playbook. Assemble seed context. Lightweight.</LI>
            <LI><strong>Investigate.</strong> Read evidence. Build hypothesis. Reduce uncertainty. Tool-heavy, retrieval-driven.</LI>
            <LI><strong>Decide.</strong> Commit to a position. Generate a decision manifest — what claims will be made, what actions proposed. Few tool calls, high reasoning density.</LI>
            <LI><strong>Produce.</strong> Write deliverables with manifest-driven retrieval. Each committed claim triggers a re-fetch of ground-truth context for citation fidelity. Verification before commit.</LI>
          </UL>
          <P>Between stages, a narrowing operation compresses prior-stage noise while preserving distilled understanding. When playbook confidence is high and complexity is low, the four stages merge into a single pass.</P>
          <H2 id="single-vs-multi">Single-pass vs. multi-agent</H2>
          <P>Small situations (under ~12K context tokens) run single-pass. Large situations activate the multi-agent path: three specialists — Financial, Communication, Process/Compliance — plus a coordinator that synthesises. This keeps per-call context bounded without losing the combined signal.</P>
          <H2 id="reflection">Reflection tools</H2>
          <P>The reasoner&rsquo;s arsenal includes three classes of self-facing reflection tools:</P>
          <UL>
            <LI><strong>Curiosity tools</strong> widen consideration space (<Term>probe_adjacent</Term>, <Term>explore_implications</Term>). Active during Investigate.</LI>
            <LI><strong>Skepticism tools</strong> challenge committed positions (<Term>steelman_opposite</Term>, <Term>find_disconfirming</Term>). Active during Decide.</LI>
            <LI><strong>Verification tools</strong> check committed claims against ground truth (<Term>verify_citations</Term>, <Term>check_consistency</Term>). Active during Produce.</LI>
          </UL>
          <P>Each reflection invocation spawns a scoped sub-invocation with compressed context. The main reasoner evaluates the output and decides how to integrate. Reflection is required at the end of each project-deliverable Produce stage; elsewhere it is activation-gated but elective.</P>
          <H2 id="model-routing">Model routing</H2>
          <P>Anthropic Opus 4.7 handles strategic reasoning — onboarding synthesis, deep investigations, situation reasoning, reflection tools for high-stakes tasks. Sonnet handles iterative investigation loops and standard reflection invocations. Haiku handles classification, extraction, activity detection, and post-resolution consolidation. Per-capability routing is a config change — model progress is free uplift.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Drift" title="Ræsonneringsmotor" />
          <P>Når en situation detekteres, bygger ræsonneringsmotoren en handlingsplan. Den gør det ved at læse vidensbasen — ikke ved at improvisere fra fortrænede vægte og ikke ved at forespørge et vektorlager isoleret.</P>
          <H2 id="context-assembly">Kontekstsamling</H2>
          <P>Før ræsonneringen begynder, samles kontekst fra flere kilder:</P>
          <UL>
            <LI><strong>Entitetsegenskaber og relaterede entiteter</strong> — situationens forankrende entiteter plus graf-tilstødende data.</LI>
            <LI><strong>Aktivitetstidslinje</strong> — 30 dages adfærdsmønstre fra person- og afdelingssider.</LI>
            <LI><strong>Kommunikationskontekst</strong> — pgvector-retrieval af relevante e-mailtråde, Slack-beskeder og dokumentuddrag.</LI>
            <LI><strong>Tværs-afdelings-signaler</strong> — for eksterne entiteter, signaler fra tilstødende afdelinger.</LI>
            <LI><strong>Playbook og heuristikker</strong> — situationstype-sideindhold inklusive kanoniske kilder og lærte mønstre.</LI>
          </UL>
          <H2 id="four-stages">Fire-stadie-dekomposition</H2>
          <P>En ræsonneringscyklus dekomponeres i fire stadier med forskellige kognitive former:</P>
          <UL>
            <LI><strong>Forstå.</strong> Klassificér opgaven. Indlæs playbook. Saml frø-kontekst. Let.</LI>
            <LI><strong>Undersøg.</strong> Læs evidens. Byg hypotese. Reducér usikkerhed. Værktøjstung, retrieval-drevet.</LI>
            <LI><strong>Beslut.</strong> Forpligt til en position. Generér et beslutningsmanifest — hvilke påstande der vil blive gjort, hvilke handlinger foreslået. Få værktøjskald, høj ræsonneringsdensitet.</LI>
            <LI><strong>Producér.</strong> Skriv leverancer med manifest-drevet retrieval. Hver forpligtet påstand udløser et gen-hent af grundsandheds-kontekst til citeringsfidelitet. Verifikation før commit.</LI>
          </UL>
          <P>Mellem stadier komprimerer en indsnævringsoperation forrige stadies støj samtidig med at destilleret forståelse bevares. Når playbook-konfidens er høj og kompleksitet lav, smelter de fire stadier sammen til én gennemkørsel.</P>
          <H2 id="single-vs-multi">Enkelt-pass vs. multi-agent</H2>
          <P>Små situationer (under ~12K kontekst-tokens) kører enkelt-pass. Store situationer aktiverer multi-agent-sporet: tre specialister — Finans, Kommunikation, Proces/Compliance — plus en koordinator der syntetiserer. Dette holder pr.-kald-kontekst bundet uden at miste det samlede signal.</P>
          <H2 id="reflection">Refleksionsværktøjer</H2>
          <P>Ræsonnørens arsenal inkluderer tre klasser af selv-rettede refleksionsværktøjer:</P>
          <UL>
            <LI><strong>Nysgerrighedsværktøjer</strong> udvider overvejelsesrummet (<Term>probe_adjacent</Term>, <Term>explore_implications</Term>). Aktive under Undersøg.</LI>
            <LI><strong>Skepsisværktøjer</strong> udfordrer forpligtede positioner (<Term>steelman_opposite</Term>, <Term>find_disconfirming</Term>). Aktive under Beslut.</LI>
            <LI><strong>Verifikationsværktøjer</strong> tjekker forpligtede påstande mod grundsandhed (<Term>verify_citations</Term>, <Term>check_consistency</Term>). Aktive under Producér.</LI>
          </UL>
          <P>Hver refleksions-invocation spawner en scoped under-invocation med komprimeret kontekst. Hovedræsonnøren evaluerer outputtet og beslutter hvordan det integreres. Refleksion er påkrævet ved slutningen af hver projekt-leverance-Producér-stadie; andetsteds er den aktiveringsgated men valgfri.</P>
          <H2 id="model-routing">Modelrouting</H2>
          <P>Anthropic Opus 4.7 håndterer strategisk ræsonnering — onboarding-syntese, dybe undersøgelser, situationsræsonnering, refleksionsværktøjer til højrisiko-opgaver. Sonnet håndterer iterative undersøgelsessløjfer og standard refleksions-invocations. Haiku håndterer klassifikation, udtræk, aktivitetsdetektion og efter-opløsning-konsolidering. Pr.-kapacitet-routing er en config-ændring — modelfremskridt er gratis løft.</P>
        </>
      ),
    },
  },

  "trust-gradient": {
    title: "Trust gradient",
    description: "Observe → Propose → Delegate. Why Qorpera never auto-promotes to autonomy.",
    body: {
      en: (
        <>
          <PageHeader group="Operations" title="Trust gradient" />
          <P>AI should demonstrate competence through tracked outcomes before being granted autonomous execution. Qorpera starts fully supervised and provides the telemetry needed to make an informed delegation decision. There is no automatic promotion — the operator always chooses.</P>
          <H2 id="observe">1. Observe</H2>
          <P>Qorpera monitors and shows you what is happening. Situations are detected and written to the wiki, but no action proposals are surfaced for review. You see exactly what the system sees — a diagnostic baseline.</P>
          <H2 id="propose">2. Propose</H2>
          <P>The default operational posture. Qorpera proposes concrete actions for every detected situation. You approve, edit, or reject. Every response updates the per-situation-type track record — total proposed, total approved, consecutive approvals, approval rate, rejection patterns, correction history.</P>
          <H2 id="delegate">3. Delegate</H2>
          <P>When the track record shows a situation type is consistently handled the same way, you can choose to delegate it to a <DocLink href="/documents/system-jobs">system job</DocLink>. System jobs execute autonomously — detect, reason, act — without per-instance human approval.</P>
          <Callout>The delegation decision is always yours. There is no threshold that automatically promotes a situation type to autonomy. You read your own approval history and make a deliberate call.</Callout>
          <H2 id="why">Why supervised-with-delegation over automatic graduation</H2>
          <P>Three reasons:</P>
          <UL>
            <LI><strong>Operator confidence.</strong> You see exactly which situation types are delegation candidates and why — you&rsquo;re reading your own history, not trusting a threshold algorithm.</LI>
            <LI><strong>Appropriate granularity.</strong> Some situation types should never be autonomous regardless of approval rates (high-stakes decisions, relationship-sensitive interactions, regulatory actions). The operator makes this judgment, not the system.</LI>
            <LI><strong>Clean accountability.</strong> When a system job runs autonomously, the operator explicitly chose that. No ambiguity about who authorised the AI to act.</LI>
          </UL>
          <H2 id="revoke">Revocation</H2>
          <P>Autonomy is revocable at any time. A delegated situation type can be pulled back to propose-mode immediately; the system job halts and future instances surface for approval again.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Drift" title="Tillidsgradienten" />
          <P>AI bør vise kompetence gennem sporbare resultater før den får autonom udførelse. Qorpera starter fuldt superviseret og leverer telemetrien til en informeret delegeringsbeslutning. Der er ingen automatisk forfremmelse — operatøren vælger altid.</P>
          <H2 id="observe">1. Observér</H2>
          <P>Qorpera overvåger og viser jer hvad der sker. Situationer detekteres og skrives til vidensbasen, men ingen handlingsforslag dukker op til gennemgang. I ser præcis hvad systemet ser — et diagnostisk grundlag.</P>
          <H2 id="propose">2. Foreslå</H2>
          <P>Den standard operationelle tilstand. Qorpera foreslår konkrete handlinger for hver detekteret situation. I godkender, redigerer eller afviser. Hvert svar opdaterer pr.-situationstype-sporet — total foreslåede, total godkendte, konsekutive godkendelser, godkendelsesrate, afvisningsmønstre, rettelseshistorik.</P>
          <H2 id="delegate">3. Delegér</H2>
          <P>Når sporet viser at en situationstype konsekvent håndteres på samme måde, kan I vælge at delegere den til et <DocLink href="/documents/system-jobs">systemjob</DocLink>. Systemjobs udfører autonomt — detektér, ræsonnér, handl — uden pr.-instans-menneskelig godkendelse.</P>
          <Callout>Delegeringsbeslutningen er altid jeres. Der findes ingen tærskel der automatisk forfremmer en situationstype til autonomi. I læser jeres egen godkendelseshistorik og træffer en bevidst beslutning.</Callout>
          <H2 id="why">Hvorfor superviseret-med-delegering frem for automatisk forfremmelse</H2>
          <P>Tre grunde:</P>
          <UL>
            <LI><strong>Operatørkonfidens.</strong> I ser præcis hvilke situationstyper der er delegerings-kandidater og hvorfor — I læser jeres egen historik, ikke en tærskelalgoritme.</LI>
            <LI><strong>Passende granularitet.</strong> Nogle situationstyper bør aldrig være autonome uanset godkendelsesrater (højrisiko-beslutninger, relations-sensitive interaktioner, regulatoriske handlinger). Operatøren træffer den afgørelse, ikke systemet.</LI>
            <LI><strong>Ren ansvarlighed.</strong> Når et systemjob kører autonomt, valgte operatøren det eksplicit. Ingen uklarhed om hvem der autoriserede AI&apos;en til at handle.</LI>
          </UL>
          <H2 id="revoke">Tilbagetrækning</H2>
          <P>Autonomi kan tilbagetrækkes når som helst. En delegeret situationstype kan trækkes tilbage til foreslå-tilstand med det samme; systemjobbet stopper og fremtidige instanser dukker op til godkendelse igen.</P>
        </>
      ),
    },
  },

  "projects": {
    title: "Projects",
    description: "Structured workspaces for due diligence, audits, strategic assessments.",
    body: {
      en: (
        <>
          <PageHeader group="Operations" title="Projects" />
          <P>Projects are structured workspaces for complex multi-step engagements — due diligence, audits, strategic assessments, cross-department initiatives. Where situations are reactive and ideas are proactive, projects are <em>deliberate</em>: a bounded engagement with members, deliverables, and a defined scope.</P>
          <H2 id="anatomy">Anatomy of a project</H2>
          <UL>
            <LI><strong>Members.</strong> Who has access. Members can be internal, or you can grant external collaborators scoped access.</LI>
            <LI><strong>Data room.</strong> File uploads that scope the project&rsquo;s reasoning context — financial statements, contracts, org charts, due-diligence exhibits. Processed by the document intelligence pipeline.</LI>
            <LI><strong>Deliverables.</strong> The output artefacts the project produces. Each deliverable is a wiki page with a committed manifest, produced by the reasoning engine with required reflection.</LI>
            <LI><strong>Chat.</strong> A conversational interface scoped to the project. The AI has access to the data room, deliverables, and project wiki context.</LI>
            <LI><strong>Connectors.</strong> Project-scoped connectors can be added — e.g. a client&rsquo;s data-room SFTP or a target company&rsquo;s Google Drive — without polluting the operator-wide wiki.</LI>
            <LI><strong>Notifications.</strong> Activity on project events is broadcast to members.</LI>
          </UL>
          <H2 id="templates">Project templates</H2>
          <P>Project templates encode domain expertise for specific engagement types. A PE due-diligence template ships with a predefined deliverable tree (commercial DD, financial DD, operational DD), default investigation hypotheses, and canonical source expectations. A compliance-audit template ships with a different structure.</P>
          <P>Templates are a concrete form of the practitioner-reference layer — captured expertise from how these engagements actually run, usable as the scaffolding for each new project of that type.</P>
          <H2 id="reflection">Required reflection for deliverables</H2>
          <P>Project deliverables are the high-stakes output where <DocLink href="/documents/reasoning-engine">reflection tools</DocLink> earn their keep. At the end of each deliverable&rsquo;s Produce stage, at least one verification-class call (citation check) and one skepticism-class call (strongest case against the committed deliverable) are required before commit. This is where projects differ from routine situations — the quality bar justifies the compute.</P>
          <H2 id="nesting">Nested projects</H2>
          <P>Projects can nest for multi-workstream engagements. A &ldquo;Acme Acquisition&rdquo; parent project might contain separate &ldquo;Commercial DD,&rdquo; &ldquo;Financial DD,&rdquo; and &ldquo;Integration Planning&rdquo; children, each with their own members, data room, and deliverables, inheriting from the parent&rsquo;s context where appropriate.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Drift" title="Projekter" />
          <P>Projekter er strukturerede arbejdsrum til komplekse fler-trins engagementer — due diligence, audits, strategiske vurderinger, tvær-afdelings-initiativer. Hvor situationer er reaktive og idéer er proaktive, er projekter <em>bevidste</em>: et afgrænset engagement med medlemmer, leverancer og et defineret scope.</P>
          <H2 id="anatomy">Et projekts anatomi</H2>
          <UL>
            <LI><strong>Medlemmer.</strong> Hvem har adgang. Medlemmer kan være interne, eller I kan give eksterne samarbejdspartnere scopet adgang.</LI>
            <LI><strong>Datarum.</strong> Filuploads der scoper projektets ræsonneringskontekst — regnskaber, kontrakter, organisationsdiagrammer, due-diligence-bilag. Behandles af document intelligence-pipelinen.</LI>
            <LI><strong>Leverancer.</strong> De output-artefakter projektet producerer. Hver leverance er en vidensside med et forpligtet manifest, produceret af ræsonneringsmotoren med påkrævet refleksion.</LI>
            <LI><strong>Chat.</strong> En samtaleflade scopet til projektet. AI&apos;en har adgang til datarummet, leverancer og projekt-vidensbase-kontekst.</LI>
            <LI><strong>Konnektorer.</strong> Projekt-scopede konnektorer kan tilføjes — f.eks. en klients datarum-SFTP eller en target-virksomheds Google Drive — uden at forurene den operatør-dækkende vidensbase.</LI>
            <LI><strong>Notifikationer.</strong> Aktivitet på projekt-events udsendes til medlemmer.</LI>
          </UL>
          <H2 id="templates">Projekt-skabeloner</H2>
          <P>Projekt-skabeloner koder domæneekspertise for specifikke engagement-typer. En PE due-diligence-skabelon leveres med et foruddefineret leverancetræ (kommerciel DD, finansiel DD, operationel DD), standard undersøgelseshypoteser og kanoniske kildeforventninger. En compliance-audit-skabelon leveres med en anden struktur.</P>
          <P>Skabeloner er en konkret form af praktiker-referencelaget — indfanget ekspertise fra hvordan disse engagementer faktisk kører, brugbar som stillads for hvert nyt projekt af den type.</P>
          <H2 id="reflection">Påkrævet refleksion for leverancer</H2>
          <P>Projekt-leverancer er højrisiko-outputtet hvor <DocLink href="/documents/reasoning-engine">refleksionsværktøjer</DocLink> tjener deres plads. Ved slutningen af hver leverances Producér-stadie kræves mindst ét verifikations-klasse-kald (citeringstjek) og ét skepsis-klasse-kald (stærkeste sag mod den forpligtede leverance) før commit. Det er her projekter adskiller sig fra rutine-situationer — kvalitetsbarren berettiger computeprisen.</P>
          <H2 id="nesting">Indlejrede projekter</H2>
          <P>Projekter kan indlejres til fler-workstream-engagementer. Et &rdquo;Acme-opkøb&rdquo;-forældreprojekt kan indeholde separate &rdquo;Kommerciel DD&rdquo;, &rdquo;Finansiel DD&rdquo; og &rdquo;Integrationsplanlægning&rdquo; børn, hver med deres egne medlemmer, datarum og leverancer, arvende fra forældrekonteksten hvor passende.</P>
        </>
      ),
    },
  },

  "system-jobs": {
    title: "System jobs",
    description: "Autonomous background intelligence and delegated operational jobs.",
    body: {
      en: (
        <>
          <PageHeader group="Operations" title="System jobs" />
          <P>System jobs are Qorpera&rsquo;s autonomous background work. They come in two categories — infrastructure jobs that keep the platform&rsquo;s understanding current, and delegated operational jobs the operator has explicitly chosen to run without per-instance approval.</P>
          <H2 id="infrastructure">Infrastructure jobs</H2>
          <P>These run regardless of operator action. They are the &ldquo;background intelligence&rdquo; that keeps the wiki accurate and the reasoning engine calibrated:</P>
          <UL>
            <LI><strong>Onboarding analysis.</strong> The multi-phase discovery pipeline that runs during Research.</LI>
            <LI><strong>Document intelligence.</strong> Deep analysis of uploaded documents — classification, expertise assembly, full-document comprehension, cross-document correlation, analytical wiki synthesis.</LI>
            <LI><strong>Research synthesis.</strong> The corpus pipeline that builds system intelligence from professional literature.</LI>
            <LI><strong>Wiki quality monitoring.</strong> Independent verification of page claims, trust-level adjustment, quarantine enforcement.</LI>
            <LI><strong>Heuristic consolidation.</strong> Raw learnings on resolved situations distilled into playbook heuristics; weekly Opus meta-reasoning proposes new heuristics and flags contradictions.</LI>
            <LI><strong>Detection audit.</strong> Pre-filter accuracy compared against full LLM detection; regeneration when drift is detected.</LI>
          </UL>
          <H2 id="delegated">Delegated operational jobs</H2>
          <P>Each situation type you delegate becomes a system job. The job detects instances of that type, runs the full reasoning cycle, and executes the action plan — without surfacing for human approval.</P>
          <Callout>System jobs respect the same governance as supervised reasoning. <DocLink href="/documents/policy-engine">Policy rules</DocLink> are evaluated before every action; high-stakes actions can still be configured to require approval even within a delegated type.</Callout>
          <H2 id="telemetry">Telemetry and revocation</H2>
          <P>System jobs log every decision to the situation wiki page — same trail as supervised situations. You can audit any executed action, compare to what the supervised version would have done, and revoke autonomy for that situation type at any time. A revoked type reverts to propose-mode immediately; in-flight instances complete under the original disposition.</P>
          <H2 id="visibility">Admin visibility</H2>
          <P>System jobs are visible to admins under <Term>/system-jobs</Term>. Members don&rsquo;t see the system-jobs surface — the delegation decision is an operator-level one.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Drift" title="Systemjobs" />
          <P>Systemjobs er Qorperas autonome baggrundsarbejde. De kommer i to kategorier — infrastrukturjobs der holder platformens forståelse aktuel, og delegerede operationelle jobs operatøren eksplicit har valgt at køre uden pr.-instans-godkendelse.</P>
          <H2 id="infrastructure">Infrastrukturjobs</H2>
          <P>Disse kører uanset operatørhandling. De er &rdquo;baggrundsintelligensen&rdquo; der holder vidensbasen præcis og ræsonneringsmotoren kalibreret:</P>
          <UL>
            <LI><strong>Onboarding-analyse.</strong> Den fler-fasede discovery-pipeline der kører under Undersøg.</LI>
            <LI><strong>Document intelligence.</strong> Dyb analyse af uploadede dokumenter — klassifikation, ekspertisesamling, fuldt-dokument-forståelse, tvær-dokument-korrelation, analytisk vidensbase-syntese.</LI>
            <LI><strong>Forskningssyntese.</strong> Korpus-pipelinen der bygger systemintelligens fra faglitteratur.</LI>
            <LI><strong>Vidensbase-kvalitetsovervågning.</strong> Uafhængig verifikation af sidepåstande, tillidsniveau-justering, karantænehåndhævelse.</LI>
            <LI><strong>Heuristik-konsolidering.</strong> Rå læringer på løste situationer destilleret til playbook-heuristikker; ugentlig Opus-metaræsonnering foreslår nye heuristikker og flagger modsigelser.</LI>
            <LI><strong>Detekterings-audit.</strong> Pre-filter-præcision sammenlignet mod fuld LLM-detektering; regenerering når drift detekteres.</LI>
          </UL>
          <H2 id="delegated">Delegerede operationelle jobs</H2>
          <P>Hver situationstype I delegerer bliver et systemjob. Jobbet detekterer instanser af den type, kører fuld ræsonneringscyklus og udfører handlingsplanen — uden at dukke op til menneskelig godkendelse.</P>
          <Callout>Systemjobs respekterer samme governance som superviseret ræsonnering. <DocLink href="/documents/policy-engine">Politikregler</DocLink> evalueres før hver handling; højrisiko-handlinger kan stadig konfigureres til at kræve godkendelse selv inden for en delegeret type.</Callout>
          <H2 id="telemetry">Telemetri og tilbagetrækning</H2>
          <P>Systemjobs logger hver beslutning til situationsvidenssiden — samme spor som superviserede situationer. I kan revidere enhver udført handling, sammenligne med hvad den superviserede version ville have gjort, og tilbagetrække autonomi for den situationstype når som helst. En tilbagetrukket type går tilbage til foreslå-tilstand med det samme; igangværende instanser færdiggør under den oprindelige disposition.</P>
          <H2 id="visibility">Admin-synlighed</H2>
          <P>Systemjobs er synlige for admins under <Term>/system-jobs</Term>. Medlemmer ser ikke systemjob-overfladen — delegeringsbeslutningen er en beslutning på operatørniveau.</P>
        </>
      ),
    },
  },

  /* ================================================================
     INTEGRATIONS
     ================================================================ */

  "connecting-tools": {
    title: "Connecting tools",
    description: "How OAuth connections work, personal vs company connectors, sync intervals, and write-back.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Connecting tools" />
          <P>Connectors bring your operational data into Qorpera. They are the ingestion layer on which everything else depends.</P>
          <H2 id="taxonomy">Personal vs company connectors</H2>
          <P><strong>Personal connectors</strong> are authorised per employee using that person&rsquo;s OAuth consent. Gmail, Outlook, personal Drive/OneDrive, Teams, personal Calendar. The AI acts on the person&rsquo;s behalf using their tokens — not via a shared service account. This matters for audit, for access scoping, and for compliance.</P>
          <P><strong>Company connectors</strong> are installed once by an admin and provide shared data. HubSpot, Stripe, Slack. Company connectors yield events (HubSpot, Stripe) or content + activity (Slack).</P>
          <H2 id="sync">How sync works</H2>
          <P>Each connector runs on a configurable interval (default per provider). The 1-minute sync scheduler ticks through due connectors, respecting concurrency limits and a 3-failure error threshold. Connector output flows into the sync orchestrator, which dispatches a discriminated union:</P>
          <UL>
            <LI><Term>event</Term> — becomes an entity via the event materializer (HubSpot contacts, Stripe invoices).</LI>
            <LI><Term>content</Term> — chunked, embedded into pgvector, indexed for retrieval; communication content is evaluated for situation detection.</LI>
            <LI><Term>activity</Term> — resolved to person/department entities and written as activity signals for timeline assembly.</LI>
          </UL>
          <H2 id="writeback">Write-back</H2>
          <P>Some connectors support write-back — the AI can send an email, post a Slack message, create a document. Write-back is a separate capability registered per connector:</P>
          <UL>
            <LI><DocLink href="/documents/google-workspace">Gmail</DocLink> — <Term>send_email</Term>, <Term>reply_to_thread</Term></LI>
            <LI>Google Drive — create/append documents, create/update spreadsheets</LI>
            <LI><DocLink href="/documents/microsoft-365">Outlook</DocLink> — <Term>send_email</Term>, <Term>reply_to_thread</Term></LI>
            <LI>OneDrive — create/append documents, create/update spreadsheets</LI>
            <LI><DocLink href="/documents/slack">Slack</DocLink> — <Term>send_slack_message</Term>, <Term>react_to_message</Term></LI>
          </UL>
          <P>HubSpot and Stripe do not currently support write-back; they are read-only event streams.</P>
          <Callout>The AI cannot write to your systems unless you explicitly enable write-back per connector. Even with write-back enabled, <DocLink href="/documents/policy-engine">policy rules</DocLink> can require human approval on specific action types.</Callout>
          <H2 id="encryption">Security</H2>
          <P>OAuth tokens are encrypted at rest with AES-256-GCM and decrypted only at the moment of use. Tokens refresh automatically before expiry (Google, Microsoft, HubSpot, Stripe, Slack). Revoking an OAuth consent in the source system halts sync immediately.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Forbind værktøjer" />
          <P>Konnektorer bringer jeres operationelle data ind i Qorpera. De er indsamlingslaget som alt andet afhænger af.</P>
          <H2 id="taxonomy">Personlige vs virksomhedskonnektorer</H2>
          <P><strong>Personlige konnektorer</strong> autoriseres pr. medarbejder med personens egen OAuth-samtykke. Gmail, Outlook, personlige Drive/OneDrive, Teams, personlige Calendar. AI&apos;en handler på personens vegne via deres tokens — ikke via en delt servicekonto. Det betyder noget for revision, for adgangs-scoping og for compliance.</P>
          <P><strong>Virksomhedskonnektorer</strong> installeres én gang af en admin og leverer delt data. HubSpot, Stripe, Slack. Virksomhedskonnektorer leverer events (HubSpot, Stripe) eller content + activity (Slack).</P>
          <H2 id="sync">Sådan virker sync</H2>
          <P>Hver konnektor kører på et konfigurerbart interval (standard pr. udbyder). 1-minut-sync-scheduleren ticker gennem forfaldne konnektorer, respekterer konkurrencegrænser og en 3-fejls-tærskel. Konnektor-output flyder ind i sync-orchestratoren, som dispatcher en diskrimineret union:</P>
          <UL>
            <LI><Term>event</Term> — bliver til en entitet via event-materialisatoren (HubSpot-kontakter, Stripe-fakturaer).</LI>
            <LI><Term>content</Term> — chunket, embedded i pgvector, indekseret til retrieval; kommunikationsindhold evalueres til situationsdetektering.</LI>
            <LI><Term>activity</Term> — opløst til person/afdelings-entiteter og skrevet som aktivitetssignaler til tidslinje-samling.</LI>
          </UL>
          <H2 id="writeback">Write-back</H2>
          <P>Nogle konnektorer understøtter write-back — AI&apos;en kan sende en e-mail, poste en Slack-besked, oprette et dokument. Write-back er en separat kapacitet registreret pr. konnektor:</P>
          <UL>
            <LI><DocLink href="/documents/google-workspace">Gmail</DocLink> — <Term>send_email</Term>, <Term>reply_to_thread</Term></LI>
            <LI>Google Drive — opret/tilføj dokumenter, opret/opdatér regneark</LI>
            <LI><DocLink href="/documents/microsoft-365">Outlook</DocLink> — <Term>send_email</Term>, <Term>reply_to_thread</Term></LI>
            <LI>OneDrive — opret/tilføj dokumenter, opret/opdatér regneark</LI>
            <LI><DocLink href="/documents/slack">Slack</DocLink> — <Term>send_slack_message</Term>, <Term>react_to_message</Term></LI>
          </UL>
          <P>HubSpot og Stripe understøtter ikke write-back på nuværende tidspunkt; de er read-only event-strømme.</P>
          <Callout>AI&apos;en kan ikke skrive til jeres systemer medmindre I eksplicit aktiverer write-back pr. konnektor. Selv med write-back aktiveret kan <DocLink href="/documents/policy-engine">politikregler</DocLink> kræve menneskelig godkendelse på specifikke handlingstyper.</Callout>
          <H2 id="encryption">Sikkerhed</H2>
          <P>OAuth-tokens krypteres i hvile med AES-256-GCM og dekrypteres kun i det øjeblik de bruges. Tokens opdateres automatisk før udløb (Google, Microsoft, HubSpot, Stripe, Slack). Tilbagekaldelse af et OAuth-samtykke i kildesystemet standser sync med det samme.</P>
        </>
      ),
    },
  },

  "google-workspace": {
    title: "Google Workspace",
    description: "Gmail, Drive, Calendar, and Sheets — one connector, one OAuth consent.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Google Workspace" />
          <P>Google Workspace connects Gmail, Drive, Calendar, and Sheets under a single OAuth consent. The unified Google provider handles all four services; each employee authorises their own workspace, and the AI uses their tokens to act on their behalf.</P>
          <H2 id="gmail">Gmail</H2>
          <P>Threads, messages, and contacts sync as <Term>content</Term> and <Term>activity</Term>. Automated emails are pre-filtered using List-Unsubscribe headers and body-pattern analysis; newsletters and transactional receipts don&rsquo;t pollute activity timelines. Content triggers <DocLink href="/documents/situations">content-based situation detection</DocLink> in real time.</P>
          <P><strong>Write-back:</strong> <Term>send_email</Term> and <Term>reply_to_thread</Term> — the AI can draft and send emails on the employee&rsquo;s behalf once policy permits.</P>
          <H2 id="drive">Drive</H2>
          <P>Documents and spreadsheets sync as <Term>content</Term>. Each file is passed through the document intelligence pipeline — classification, full-document comprehension, section-aware extraction — and becomes a first-class wiki source. File-access events feed activity timelines.</P>
          <P><strong>Write-back:</strong> create/append documents, create/update spreadsheets.</P>
          <H2 id="calendar">Calendar</H2>
          <P>Events and meeting invitations sync as <Term>activity</Term>. Attendee patterns feed person-profile behavioural analysis. Calendar content is currently read-only — write-back is planned but not yet shipped.</P>
          <H2 id="sheets">Sheets</H2>
          <P>Spreadsheet data syncs as <Term>content</Term>. Structured sheets (a CRM export, a cash-flow projection) can anchor situation reasoning; the sheet becomes a citable source in action plans.</P>
          <H2 id="scopes">OAuth scopes</H2>
          <P>Qorpera requests read scopes across all four services plus optional write scopes for email and document write-back. Scopes are transparent on the consent screen; revoking a scope halts the corresponding capability immediately.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Google Workspace" />
          <P>Google Workspace forbinder Gmail, Drive, Calendar og Sheets under ét OAuth-samtykke. Den unified Google-provider håndterer alle fire tjenester; hver medarbejder autoriserer sit eget workspace, og AI&apos;en bruger deres tokens til at handle på deres vegne.</P>
          <H2 id="gmail">Gmail</H2>
          <P>Tråde, beskeder og kontakter synkroniserer som <Term>content</Term> og <Term>activity</Term>. Automatiserede e-mails forfiltreres via List-Unsubscribe-headers og body-mønsteranalyse; nyhedsbreve og transaktionelle kvitteringer forurener ikke aktivitetstidslinjer. Indhold udløser <DocLink href="/documents/situations">indholdsbaseret situationsdetektering</DocLink> i realtid.</P>
          <P><strong>Write-back:</strong> <Term>send_email</Term> og <Term>reply_to_thread</Term> — AI&apos;en kan udkaste og sende e-mails på medarbejderens vegne når politik tillader det.</P>
          <H2 id="drive">Drive</H2>
          <P>Dokumenter og regneark synkroniserer som <Term>content</Term>. Hver fil passerer gennem document intelligence-pipelinen — klassifikation, fuldt-dokument-forståelse, sektions-bevidst udtræk — og bliver en første-klasses vidensbasekilde. Filadgangs-events føder aktivitetstidslinjer.</P>
          <P><strong>Write-back:</strong> opret/tilføj dokumenter, opret/opdatér regneark.</P>
          <H2 id="calendar">Calendar</H2>
          <P>Begivenheder og mødeinvitationer synkroniserer som <Term>activity</Term>. Deltagermønstre føder personprofil-adfærdsanalyse. Kalenderindhold er i øjeblikket read-only — write-back er planlagt men endnu ikke leveret.</P>
          <H2 id="sheets">Sheets</H2>
          <P>Regnearkdata synkroniserer som <Term>content</Term>. Strukturerede ark (en CRM-eksport, en cash-flow-fremskrivning) kan forankre situationsræsonnering; arket bliver en citerbar kilde i handlingsplaner.</P>
          <H2 id="scopes">OAuth-scopes</H2>
          <P>Qorpera anmoder om læse-scopes på tværs af alle fire tjenester plus valgfri skrive-scopes til e-mail og dokument-write-back. Scopes er transparente på samtykkeskærmen; tilbagekaldelse af et scope standser den tilsvarende kapacitet med det samme.</P>
        </>
      ),
    },
  },

  "microsoft-365": {
    title: "Microsoft 365",
    description: "Outlook, OneDrive, Teams, and Calendar — one connector, one Azure AD consent.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Microsoft 365" />
          <P>Microsoft 365 connects Outlook, OneDrive, Teams, and Microsoft Calendar under a single Azure AD OAuth consent. The unified Microsoft provider handles all four services; each employee authorises their own tenant.</P>
          <H2 id="outlook">Outlook</H2>
          <P>Messages and threads sync as <Term>content</Term> and <Term>activity</Term>. Pre-filtering is consistent with Gmail — automated messages are excluded from activity timelines. Incoming messages trigger real-time content-based situation detection.</P>
          <P><strong>Write-back:</strong> <Term>send_email</Term> and <Term>reply_to_thread</Term>.</P>
          <H2 id="onedrive">OneDrive</H2>
          <P>Documents and spreadsheets sync as <Term>content</Term>. OneDrive files flow through the same document intelligence pipeline as Google Drive — classification, comprehension, extraction, wiki synthesis.</P>
          <P><strong>Write-back:</strong> create/append documents, create/update spreadsheets.</P>
          <H2 id="teams">Teams</H2>
          <P>Teams messages and channel activity sync as <Term>content</Term> and <Term>activity</Term>. Channel context is preserved so the AI can follow a conversation across multiple authors and timestamps. Teams currently does not support write-back.</P>
          <H2 id="calendar">Microsoft Calendar</H2>
          <P>Events and meeting invitations sync as <Term>activity</Term>. Attendee patterns and meeting cadence inform person-profile behavioural analysis. Read-only.</P>
          <H2 id="scopes">Scopes and governance</H2>
          <P>Azure AD consent is tenant-scoped. An admin can pre-approve Qorpera for all employees via admin consent, or allow user-scoped consent where each employee accepts individually. Tokens refresh automatically; scope revocation in Azure AD halts capabilities immediately.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Microsoft 365" />
          <P>Microsoft 365 forbinder Outlook, OneDrive, Teams og Microsoft Calendar under ét Azure AD OAuth-samtykke. Den unified Microsoft-provider håndterer alle fire tjenester; hver medarbejder autoriserer sin egen tenant.</P>
          <H2 id="outlook">Outlook</H2>
          <P>Beskeder og tråde synkroniserer som <Term>content</Term> og <Term>activity</Term>. Forfiltrering er konsistent med Gmail — automatiserede beskeder udelukkes fra aktivitetstidslinjer. Indkommende beskeder udløser realtids-indholdsbaseret situationsdetektering.</P>
          <P><strong>Write-back:</strong> <Term>send_email</Term> og <Term>reply_to_thread</Term>.</P>
          <H2 id="onedrive">OneDrive</H2>
          <P>Dokumenter og regneark synkroniserer som <Term>content</Term>. OneDrive-filer flyder gennem samme document intelligence-pipeline som Google Drive — klassifikation, forståelse, udtræk, vidensbase-syntese.</P>
          <P><strong>Write-back:</strong> opret/tilføj dokumenter, opret/opdatér regneark.</P>
          <H2 id="teams">Teams</H2>
          <P>Teams-beskeder og kanalaktivitet synkroniserer som <Term>content</Term> og <Term>activity</Term>. Kanalkontekst bevares så AI&apos;en kan følge en samtale på tværs af flere forfattere og tidsstempler. Teams understøtter i øjeblikket ikke write-back.</P>
          <H2 id="calendar">Microsoft Calendar</H2>
          <P>Begivenheder og mødeinvitationer synkroniserer som <Term>activity</Term>. Deltagermønstre og mødekadence informerer personprofil-adfærdsanalyse. Read-only.</P>
          <H2 id="scopes">Scopes og governance</H2>
          <P>Azure AD-samtykke er tenant-scopet. En admin kan forhåndsgodkende Qorpera for alle medarbejdere via admin-samtykke, eller tillade bruger-scopet samtykke hvor hver medarbejder accepterer individuelt. Tokens opdateres automatisk; scope-tilbagekaldelse i Azure AD standser kapaciteter med det samme.</P>
        </>
      ),
    },
  },

  "slack": {
    title: "Slack",
    description: "Channel sync, thread grouping, and message write-back.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Slack" />
          <P>Slack connects as a company-scoped connector. One admin install authorises the Qorpera bot across the workspace; channel-level mapping determines which channels feed into which departments in the wiki.</P>
          <H2 id="sync">What syncs</H2>
          <P>Channel messages and threads sync as <Term>content</Term> and <Term>activity</Term>. Messages are grouped into threads so a multi-turn conversation becomes a single reasoning context rather than a sequence of fragments. Thread participants resolve to person entities; the conversation feeds the entities&rsquo; activity streams.</P>
          <P>Direct messages do not sync by default — Qorpera only sees what the admin explicitly maps to departments.</P>
          <H2 id="channel-mapping">Channel mapping</H2>
          <P>The <Term>SlackChannelMapping</Term> table links each synced channel to a department. This matters for:</P>
          <UL>
            <LI><strong>Scope.</strong> Members see only the channels mapped to their departments.</LI>
            <LI><strong>Routing.</strong> Situations detected from a channel route to that channel&rsquo;s department by default.</LI>
            <LI><strong>Privacy.</strong> Unmapped channels are excluded from sync entirely — you don&rsquo;t have to trust the AI with channels you never wanted it in.</LI>
          </UL>
          <H2 id="detection">Situation detection</H2>
          <P>Incoming Slack messages trigger real-time content-based situation detection. Commitment language, escalation patterns, and action items in Slack threads surface as situations in the affected department&rsquo;s <strong>My Work</strong>.</P>
          <H2 id="writeback">Write-back</H2>
          <P>Two actions are available when write-back is enabled:</P>
          <UL>
            <LI><Term>send_slack_message</Term> — post a new message to a mapped channel.</LI>
            <LI><Term>react_to_message</Term> — add a reaction to an existing message.</LI>
          </UL>
          <P>All write-back goes through the Qorpera bot account, clearly attributable as AI-generated.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Slack" />
          <P>Slack forbinder som en virksomheds-scopet konnektor. Én admin-installation autoriserer Qorpera-botten på tværs af workspacet; kanal-niveau-mapping bestemmer hvilke kanaler der føder ind i hvilke afdelinger i vidensbasen.</P>
          <H2 id="sync">Hvad synkroniserer</H2>
          <P>Kanalbeskeder og tråde synkroniserer som <Term>content</Term> og <Term>activity</Term>. Beskeder grupperes i tråde så en fler-trins-samtale bliver én ræsonneringskontekst frem for en sekvens af fragmenter. Tråd-deltagere opløses til person-entiteter; samtalen føder entiteternes aktivitetsspor.</P>
          <P>Direkte beskeder synkroniserer ikke som standard — Qorpera ser kun det admin eksplicit mapper til afdelinger.</P>
          <H2 id="channel-mapping">Kanal-mapping</H2>
          <P><Term>SlackChannelMapping</Term>-tabellen linker hver synkroniseret kanal til en afdeling. Det betyder noget for:</P>
          <UL>
            <LI><strong>Scope.</strong> Medlemmer ser kun kanalerne mappet til deres afdelinger.</LI>
            <LI><strong>Routing.</strong> Situationer detekteret fra en kanal routes til den kanals afdeling som standard.</LI>
            <LI><strong>Privatliv.</strong> Umappede kanaler udelukkes helt fra sync — I skal ikke stole på AI&apos;en med kanaler I aldrig ville have den i.</LI>
          </UL>
          <H2 id="detection">Situationsdetektering</H2>
          <P>Indkommende Slack-beskeder udløser realtids-indholdsbaseret situationsdetektering. Forpligtelsessprog, eskaleringsmønstre og handlingspunkter i Slack-tråde dukker op som situationer i den pågældende afdelings <strong>Mit arbejde</strong>.</P>
          <H2 id="writeback">Write-back</H2>
          <P>To handlinger er tilgængelige når write-back er aktiveret:</P>
          <UL>
            <LI><Term>send_slack_message</Term> — post en ny besked til en mappet kanal.</LI>
            <LI><Term>react_to_message</Term> — tilføj en reaktion til en eksisterende besked.</LI>
          </UL>
          <P>Al write-back går gennem Qorpera-bot-kontoen, tydeligt attribuerbar som AI-genereret.</P>
        </>
      ),
    },
  },

  "hubspot": {
    title: "HubSpot",
    description: "Contacts, companies, and deals as events to the entity graph.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="HubSpot" />
          <P>HubSpot connects as a company-scoped connector via OAuth. The admin authorises once; the HubSpot connector syncs structured CRM data into the entity graph on a configurable interval.</P>
          <H2 id="sync">What syncs</H2>
          <P>HubSpot yields <Term>event</Term> data only — the event materializer translates each CRM object change into an entity update:</P>
          <UL>
            <LI><strong>Contacts</strong> — become <Term>external_contact</Term> entities. Properties (email, phone, company, lifecycle stage) flow into entity properties.</LI>
            <LI><strong>Companies</strong> — become <Term>external_relationship</Term> entities. Properties (domain, industry, revenue) flow into entity properties.</LI>
            <LI><strong>Deals</strong> — become <Term>deal</Term> entities linked to the contact and company. Stage changes, close dates, and amounts flow through.</LI>
            <LI><strong>Activities</strong> — notes, calls, and meetings logged in HubSpot become activity signals on the contact&rsquo;s profile page.</LI>
          </UL>
          <H2 id="detection">Situation detection</H2>
          <P>HubSpot is a particularly rich source for property-based situation detection. Examples you might configure:</P>
          <UL>
            <LI>Deal stage hasn&rsquo;t changed in 21 days and expected close is within 30.</LI>
            <LI>Contact&rsquo;s last activity was over 45 days ago and lifecycle stage is &ldquo;customer.&rdquo;</LI>
            <LI>New company created with industry matching an active outreach campaign.</LI>
          </UL>
          <H2 id="writeback">Write-back</H2>
          <P>HubSpot write-back is not currently supported. The connector is read-only — updates to deals, contacts, or activities happen in HubSpot&rsquo;s UI. Write-back for deal-stage updates and activity logging is planned.</P>
          <H2 id="identity">Identity resolution</H2>
          <P>Contacts synced from HubSpot are matched against existing person entities using weighted identity resolution (email, phone, domain, embedding similarity). The same customer present in HubSpot, Gmail, and Stripe resolves to a single entity with all signals combined.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="HubSpot" />
          <P>HubSpot forbinder som en virksomheds-scopet konnektor via OAuth. Admin autoriserer én gang; HubSpot-konnektoren synkroniserer struktureret CRM-data ind i entitetsgrafen på et konfigurerbart interval.</P>
          <H2 id="sync">Hvad synkroniserer</H2>
          <P>HubSpot leverer kun <Term>event</Term>-data — event-materialisatoren oversætter hver CRM-objekt-ændring til en entitetsopdatering:</P>
          <UL>
            <LI><strong>Kontakter</strong> — bliver til <Term>external_contact</Term>-entiteter. Egenskaber (e-mail, telefon, virksomhed, lifecycle-fase) flyder ind i entitetsegenskaber.</LI>
            <LI><strong>Virksomheder</strong> — bliver til <Term>external_relationship</Term>-entiteter. Egenskaber (domæne, branche, omsætning) flyder ind i entitetsegenskaber.</LI>
            <LI><strong>Deals</strong> — bliver til <Term>deal</Term>-entiteter linket til kontakt og virksomhed. Faseændringer, lukkedatoer og beløb flyder igennem.</LI>
            <LI><strong>Aktiviteter</strong> — noter, opkald og møder logget i HubSpot bliver til aktivitetssignaler på kontaktens profilside.</LI>
          </UL>
          <H2 id="detection">Situationsdetektering</H2>
          <P>HubSpot er en særligt rig kilde til egenskabsbaseret situationsdetektering. Eksempler I måske vil konfigurere:</P>
          <UL>
            <LI>Deal-fase har ikke ændret sig i 21 dage og forventet lukning er inden for 30.</LI>
            <LI>Kontaktens seneste aktivitet var for over 45 dage siden og lifecycle-fase er &rdquo;kunde&rdquo;.</LI>
            <LI>Ny virksomhed oprettet med branche der matcher en aktiv outreach-kampagne.</LI>
          </UL>
          <H2 id="writeback">Write-back</H2>
          <P>HubSpot write-back understøttes ikke på nuværende tidspunkt. Konnektoren er read-only — opdateringer til deals, kontakter eller aktiviteter sker i HubSpots UI. Write-back for deal-fase-opdateringer og aktivitetslogning er planlagt.</P>
          <H2 id="identity">Identitetsopløsning</H2>
          <P>Kontakter synkroniseret fra HubSpot matches mod eksisterende person-entiteter via vægtet identitetsopløsning (e-mail, telefon, domæne, embedding-lighed). Den samme kunde til stede i HubSpot, Gmail og Stripe opløses til én entitet med alle signaler kombineret.</P>
        </>
      ),
    },
  },

  "stripe": {
    title: "Stripe",
    description: "Customers, invoices, payments, and subscriptions as events.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Stripe" />
          <P>Stripe connects as a company-scoped connector via OAuth. The admin authorises once; Stripe syncs financial event data into the entity graph.</P>
          <H2 id="sync">What syncs</H2>
          <P>Stripe yields <Term>event</Term> data only:</P>
          <UL>
            <LI><strong>Customers</strong> — become external-contact entities or link to existing ones via email-based identity resolution.</LI>
            <LI><strong>Invoices</strong> — become <Term>invoice</Term> entities with amount, due date, status (paid, open, overdue), and linked customer.</LI>
            <LI><strong>Payments</strong> — update invoice status when received. A payment event against an open invoice auto-resolves any overdue-invoice situation linked to it.</LI>
            <LI><strong>Subscriptions</strong> — become subscription entities with current status, renewal date, and linked customer.</LI>
          </UL>
          <H2 id="detection">Situation detection</H2>
          <P>Finance-critical situation types typically configured against Stripe data:</P>
          <UL>
            <LI>Invoice 14 days overdue with no payment event.</LI>
            <LI>Subscription renewal within 30 days for a customer with declining activity.</LI>
            <LI>Failed payment on an active subscription.</LI>
            <LI>Customer lifetime value crossed a threshold — trigger a relationship-hub update.</LI>
          </UL>
          <H2 id="auto-resolve">Auto-resolution example</H2>
          <Callout>An overdue-invoice situation is created at day 14. Stripe reports payment at day 17. The situation auto-resolves — you don&rsquo;t have to close what the event stream closed.</Callout>
          <H2 id="writeback">Write-back</H2>
          <P>Stripe write-back is not currently supported. The connector is read-only — invoice sends, refunds, and subscription changes happen in Stripe&rsquo;s UI or via Stripe&rsquo;s own automation. The AI can surface the situation and draft a follow-up email (via Gmail or Outlook), but cannot mutate Stripe state.</P>
          <H2 id="cross-system">Cross-system context</H2>
          <P>Stripe&rsquo;s real value in Qorpera is cross-system correlation. An overdue invoice (Stripe) + two unanswered follow-ups (Gmail) + a renewal in 60 days (HubSpot) compose into a single situation the reasoning engine treats as one decision — not three independent notifications.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Stripe" />
          <P>Stripe forbinder som en virksomheds-scopet konnektor via OAuth. Admin autoriserer én gang; Stripe synkroniserer finansielle event-data ind i entitetsgrafen.</P>
          <H2 id="sync">Hvad synkroniserer</H2>
          <P>Stripe leverer kun <Term>event</Term>-data:</P>
          <UL>
            <LI><strong>Kunder</strong> — bliver til external-contact-entiteter eller linker til eksisterende via e-mail-baseret identitetsopløsning.</LI>
            <LI><strong>Fakturaer</strong> — bliver til <Term>invoice</Term>-entiteter med beløb, forfaldsdato, status (betalt, åben, forfalden) og linket kunde.</LI>
            <LI><strong>Betalinger</strong> — opdaterer fakturastatus ved modtagelse. En betalingsevent mod en åben faktura auto-opløser enhver forfalden-faktura-situation linket til den.</LI>
            <LI><strong>Abonnementer</strong> — bliver til abonnementsentiteter med aktuel status, fornyelsesdato og linket kunde.</LI>
          </UL>
          <H2 id="detection">Situationsdetektering</H2>
          <P>Finansk-kritiske situationstyper typisk konfigureret mod Stripe-data:</P>
          <UL>
            <LI>Faktura 14 dage forfalden uden betalingsevent.</LI>
            <LI>Abonnementsfornyelse inden for 30 dage for en kunde med faldende aktivitet.</LI>
            <LI>Fejlet betaling på et aktivt abonnement.</LI>
            <LI>Kundens lifetime value krydsede en tærskel — udløs en relations-hub-opdatering.</LI>
          </UL>
          <H2 id="auto-resolve">Auto-opløsnings-eksempel</H2>
          <Callout>En forfalden-faktura-situation oprettes på dag 14. Stripe rapporterer betaling på dag 17. Situationen auto-opløses — I skal ikke lukke det eventstrømmen lukkede.</Callout>
          <H2 id="writeback">Write-back</H2>
          <P>Stripe write-back understøttes ikke på nuværende tidspunkt. Konnektoren er read-only — fakturasendinger, refunderinger og abonnementsændringer sker i Stripes UI eller via Stripes egen automation. AI&apos;en kan overflade situationen og udkaste en opfølgnings-e-mail (via Gmail eller Outlook), men kan ikke mutere Stripe-tilstand.</P>
          <H2 id="cross-system">Tværs-system-kontekst</H2>
          <P>Stripes reelle værdi i Qorpera er tværs-system-korrelation. En forfalden faktura (Stripe) + to ubesvarede opfølgninger (Gmail) + en fornyelse om 60 dage (HubSpot) sammensættes til én situation ræsonneringsmotoren behandler som én beslutning — ikke tre uafhængige notifikationer.</P>
        </>
      ),
    },
  },

  /* ================================================================
     GOVERNANCE
     ================================================================ */

  "policy-engine": {
    title: "Policy engine",
    description: "Rules that define what the AI can and cannot do — regardless of its current autonomy level.",
    body: {
      en: (
        <>
          <PageHeader group="Governance" title="Policy engine" />
          <P>Policies are rules the AI must honour regardless of its autonomy level. They are evaluated <em>before</em> reasoning begins and verified <em>after</em> reasoning produces a plan. The policy engine is not an add-on — it is load-bearing for how every situation gets handled.</P>
          <H2 id="rule-types">Three rule types</H2>
          <UL>
            <LI><strong>ALLOW</strong> — the AI may take the specified action without human approval.</LI>
            <LI><strong>DENY</strong> — the AI must not take the specified action under any circumstances.</LI>
            <LI><strong>REQUIRE_APPROVAL</strong> — the action is permitted but requires human approval before execution, regardless of delegation status.</LI>
          </UL>
          <H2 id="scope">Rule scope</H2>
          <P>Each rule is scoped along three axes:</P>
          <UL>
            <LI><strong>Department</strong> — which department the rule applies to (or all departments).</LI>
            <LI><strong>Action type</strong> — which action the rule governs (e.g. <Term>send_email</Term>, <Term>send_slack_message</Term>, <Term>create_document</Term>).</LI>
            <LI><strong>Conditions</strong> — optional predicates on the situation or entities involved (e.g. entity value over X, entity in priority-override list).</LI>
          </UL>
          <H2 id="eval-order">Evaluation order</H2>
          <P>Rules evaluate most-specific-wins. A DENY rule at department scope overrides an ALLOW at operator scope. A REQUIRE_APPROVAL on a specific action type overrides a broader ALLOW for that department. This lets you paint in broad strokes and sharpen with exceptions.</P>
          <Callout>Policy evaluation runs twice. Pre-reasoning — to filter the action space the reasoner considers. Post-reasoning — to verify the produced plan complies. A plan that slips past pre-reasoning evaluation (e.g. reasoner proposes an unanticipated action type) still gets blocked post-reasoning.</Callout>
          <H2 id="effective-autonomy">Effective autonomy</H2>
          <P>For each situation, the policy engine computes the effective autonomy — the set of actions the AI is permitted to take without approval, given all applicable rules. If effective autonomy is empty for a proposed action, the situation surfaces for approval even under a delegated type.</P>
          <H2 id="examples">Common policy patterns</H2>
          <UL>
            <LI>DENY all external-email write-back from the finance department.</LI>
            <LI>REQUIRE_APPROVAL for any action involving entities with value over €10,000.</LI>
            <LI>ALLOW internal Slack messages on the ops department, ALLOW external email write-back only for customer-success.</LI>
          </UL>
        </>
      ),
      da: (
        <>
          <PageHeader group="Governance" title="Politikmotor" />
          <P>Politikker er regler AI&apos;en skal overholde uanset dens autonominiveau. De evalueres <em>før</em> ræsonneringen begynder og verificeres <em>efter</em> ræsonneringen producerer en plan. Politikmotoren er ikke en tilføjelse — den er bærende for hvordan hver situation håndteres.</P>
          <H2 id="rule-types">Tre regeltyper</H2>
          <UL>
            <LI><strong>ALLOW</strong> — AI&apos;en må tage den specificerede handling uden menneskelig godkendelse.</LI>
            <LI><strong>DENY</strong> — AI&apos;en må ikke tage den specificerede handling under nogen omstændigheder.</LI>
            <LI><strong>REQUIRE_APPROVAL</strong> — handlingen er tilladt men kræver menneskelig godkendelse før udførelse, uanset delegeringsstatus.</LI>
          </UL>
          <H2 id="scope">Regel-scope</H2>
          <P>Hver regel scopes langs tre akser:</P>
          <UL>
            <LI><strong>Afdeling</strong> — hvilken afdeling reglen gælder for (eller alle afdelinger).</LI>
            <LI><strong>Handlingstype</strong> — hvilken handling reglen styrer (f.eks. <Term>send_email</Term>, <Term>send_slack_message</Term>, <Term>create_document</Term>).</LI>
            <LI><strong>Betingelser</strong> — valgfrie prædikater på situationen eller involverede entiteter (f.eks. entitetsværdi over X, entitet i prioritets-override-liste).</LI>
          </UL>
          <H2 id="eval-order">Evalueringsrækkefølge</H2>
          <P>Regler evalueres mest-specifik-vinder. En DENY-regel på afdelings-scope tilsidesætter en ALLOW på operatør-scope. En REQUIRE_APPROVAL på en specifik handlingstype tilsidesætter en bredere ALLOW for den afdeling. Det lader jer male i brede strøg og skærpe med undtagelser.</P>
          <Callout>Politik-evaluering kører to gange. Før-ræsonnering — for at filtrere det handlingsrum ræsonnøren overvejer. Efter-ræsonnering — for at verificere at den producerede plan overholder reglerne. En plan der slipper forbi før-ræsonnerings-evaluering (f.eks. ræsonnør foreslår en uventet handlingstype) blokeres stadig efter-ræsonnering.</Callout>
          <H2 id="effective-autonomy">Effektiv autonomi</H2>
          <P>For hver situation beregner politikmotoren den effektive autonomi — sættet af handlinger AI&apos;en har lov at tage uden godkendelse, givet alle gældende regler. Hvis effektiv autonomi er tom for en foreslået handling, dukker situationen op til godkendelse selv under en delegeret type.</P>
          <H2 id="examples">Almindelige politik-mønstre</H2>
          <UL>
            <LI>DENY al eksterne-e-mail-write-back fra finansafdelingen.</LI>
            <LI>REQUIRE_APPROVAL for enhver handling der involverer entiteter med værdi over €10.000.</LI>
            <LI>ALLOW interne Slack-beskeder på drifts-afdelingen, ALLOW ekstern e-mail-write-back kun for customer-success.</LI>
          </UL>
        </>
      ),
    },
  },

  "audit-trail": {
    title: "Audit trail",
    description: "Wiki-first audit — every decision trail lives on a single page.",
    body: {
      en: (
        <>
          <PageHeader group="Governance" title="Audit trail" />
          <P>Auditability is not a separate system in Qorpera. Because the wiki is the source of truth, every decision trail — detection, investigation, reasoning, action plan, step results, outcomes — lives on a single page. This makes audit straightforward and makes EU AI Act compliance a structural consequence of the architecture rather than a bolted-on feature.</P>
          <H2 id="whats-captured">What&rsquo;s captured</H2>
          <P>For every situation:</P>
          <UL>
            <LI><strong>Trigger.</strong> Which signal, from which source, at what timestamp.</LI>
            <LI><strong>Context assembly.</strong> Which wiki pages were loaded into the reasoning context, with citations.</LI>
            <LI><strong>Policy evaluation.</strong> Which rules applied, pre-reasoning and post-reasoning.</LI>
            <LI><strong>Reasoning.</strong> The four-stage trace — Understand, Investigate, Decide, Produce. Which tools were called. Which reflection invocations fired.</LI>
            <LI><strong>Action plan.</strong> The proposed steps with citations to supporting evidence.</LI>
            <LI><strong>Human disposition.</strong> Approved, edited, or rejected — with the operator&rsquo;s identity and timestamp.</LI>
            <LI><strong>Execution results.</strong> For each step, the connector response, the outcome, and any errors.</LI>
            <LI><strong>Resolution.</strong> Final status, lessons extracted.</LI>
          </UL>
          <Callout>The full lifecycle is readable on one page. No stitching together log aggregators, database records, and stream archives — the situation page <em>is</em> the audit record.</Callout>
          <H2 id="ai-act">EU AI Act Article 26</H2>
          <P>Deployer transparency obligations under Article 26 require keeping logs of each high-risk AI system&rsquo;s operation for a minimum period. Qorpera&rsquo;s wiki-first architecture means compliance documentation and operational state are the same thing — the situation page is already the log. Admin-tier operators with regulatory requirements can opt into full trace viewing.</P>
          <H2 id="gdpr">GDPR</H2>
          <P>The audit trail respects data subject rights. Right-to-erasure requests cascade across wiki pages and activity streams; data export produces the full operator-scoped wiki. Audit trails for terminated subjects are retained only as required for legal and regulatory defence.</P>
          <H2 id="telemetry">Governance telemetry</H2>
          <P>Separate from the per-situation audit trail, aggregate telemetry powers the delegation dashboard: approval rate, consecutive approvals, rejection patterns, correction history per situation type. This is the data operators use to make delegation decisions — data about their own operation, not opinions about what Qorpera thinks they should do.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Governance" title="Revisionsspor" />
          <P>Revision er ikke et separat system i Qorpera. Fordi vidensbasen er sandhedskilden, lever hvert beslutningsspor — detektion, undersøgelse, ræsonnering, handlingsplan, trinresultater, udfald — på én side. Det gør revision ligetil og gør EU AI Act-compliance til en strukturel konsekvens af arkitekturen frem for en påmonteret funktion.</P>
          <H2 id="whats-captured">Hvad indfanges</H2>
          <P>For hver situation:</P>
          <UL>
            <LI><strong>Udløser.</strong> Hvilket signal, fra hvilken kilde, på hvilket tidsstempel.</LI>
            <LI><strong>Kontekstsamling.</strong> Hvilke vidensbasesider blev indlæst i ræsonneringskonteksten, med citeringer.</LI>
            <LI><strong>Politik-evaluering.</strong> Hvilke regler gjaldt, før-ræsonnering og efter-ræsonnering.</LI>
            <LI><strong>Ræsonnering.</strong> Fire-stadie-sporet — Forstå, Undersøg, Beslut, Producér. Hvilke værktøjer blev kaldt. Hvilke refleksions-invocations fyrede.</LI>
            <LI><strong>Handlingsplan.</strong> De foreslåede trin med citeringer til understøttende evidens.</LI>
            <LI><strong>Menneskelig disposition.</strong> Godkendt, redigeret eller afvist — med operatørens identitet og tidsstempel.</LI>
            <LI><strong>Udførelsesresultater.</strong> For hvert trin, konnektor-svar, udfald og eventuelle fejl.</LI>
            <LI><strong>Opløsning.</strong> Endelig status, udtrukne læringer.</LI>
          </UL>
          <Callout>Hele livscyklussen kan læses på én side. Ingen sammensyning af log-aggregatorer, databaseposter og stream-arkiver — situationssiden <em>er</em> revisionsposten.</Callout>
          <H2 id="ai-act">EU AI Act Artikel 26</H2>
          <P>Deployer-gennemsigtighedsforpligtelserne under Artikel 26 kræver logning af hvert højrisiko-AI-systems drift i en minimumsperiode. Qorperas wiki-first-arkitektur betyder at compliance-dokumentation og operationel tilstand er det samme — situationssiden er allerede loggen. Admin-niveau-operatører med regulatoriske krav kan opt-in til fuld spor-visning.</P>
          <H2 id="gdpr">GDPR</H2>
          <P>Revisionsporet respekterer registreredes rettigheder. Ret-til-sletning-anmodninger kaskader på tværs af vidensbasesider og aktivitetsspor; dataeksport producerer den fulde operatør-scopede vidensbase. Revisionsspor for slettede subjekter bevares kun som påkrævet til juridisk og regulatorisk forsvar.</P>
          <H2 id="telemetry">Governance-telemetri</H2>
          <P>Adskilt fra pr.-situation-revisionsporet driver aggregeret telemetri delegeringsdashboardet: godkendelsesrate, konsekutive godkendelser, afvisningsmønstre, rettelseshistorik pr. situationstype. Det er dataene operatører bruger til at træffe delegeringsbeslutninger — data om deres egen drift, ikke meninger om hvad Qorpera mener de bør gøre.</P>
        </>
      ),
    },
  },

  "security-compliance": {
    title: "Security & compliance",
    description: "Encryption, operator isolation, GDPR, EU AI Act — the full security picture.",
    body: {
      en: (
        <>
          <PageHeader group="Governance" title="Security & compliance" />
          <P>Qorpera is built for European SMBs operating under GDPR and the upcoming EU AI Act. Security and compliance are foundational, not bolted on.</P>
          <H2 id="data-sovereignty">Data sovereignty</H2>
          <UL>
            <LI>All operational data stored in the EU (PostgreSQL via Neon, Frankfurt region).</LI>
            <LI>pgvector embeddings stored alongside application data, inside the same European perimeter.</LI>
            <LI>No data transit to non-European jurisdictions for storage.</LI>
            <LI>Document uploads stored per-operator with disk-level isolation.</LI>
          </UL>
          <H2 id="encryption">Encryption</H2>
          <UL>
            <LI>OAuth tokens encrypted with AES-256-GCM and decrypted only at the moment of use.</LI>
            <LI>No credentials stored in plain text.</LI>
            <LI>Session cookies: <Term>httpOnly</Term>, <Term>secure</Term> (production), <Term>sameSite: lax</Term>, 30-day expiry.</LI>
            <LI>TLS on all transport.</LI>
          </UL>
          <H2 id="isolation">Operator isolation</H2>
          <P>Every database query includes <Term>operatorId</Term>. No operator can access another operator&rsquo;s data. This is enforced at the query layer, not via application-level checks — the moat around your data is structural.</P>
          <H2 id="access-control">Access control</H2>
          <UL>
            <LI><strong>Superadmin.</strong> Qorpera support. Can enter any operator for debugging; invisible to regular users.</LI>
            <LI><strong>Admin.</strong> Company leadership. Sees everything in their operator. Full CRUD.</LI>
            <LI><strong>Member.</strong> Employees. Scoped to departments via the UserScope table. Scoped data on every GET route; role check on every mutation.</LI>
          </UL>
          <H2 id="ai-privacy">AI processing</H2>
          <UL>
            <LI>AI reasoning runs via Anthropic and OpenAI enterprise APIs. These APIs contractually do not train on customer data.</LI>
            <LI>Closed-world reasoning means the AI only sees the context assembled from your wiki — not pretrained assumptions about your organisation.</LI>
            <LI>Your business data is never used to train AI models.</LI>
            <LI>When you opt in, anonymised outcome data flows to cross-operator system intelligence. Individual data is never exposed to other operators.</LI>
          </UL>
          <H2 id="gdpr">GDPR</H2>
          <UL>
            <LI><strong>Right to access.</strong> Full operator-scoped wiki export on request.</LI>
            <LI><strong>Right to erasure.</strong> Cascading deletion across wiki pages, activity streams, and embeddings.</LI>
            <LI><strong>Consent management.</strong> OAuth consent is the primary control; revoking in-source halts data flow immediately.</LI>
            <LI><strong>AI disclosure.</strong> AI-generated communications carry disclosure footers as required by GDPR and EU AI Act.</LI>
            <LI><strong>Data minimisation.</strong> Connectors sync only operationally relevant fields.</LI>
          </UL>
          <H2 id="ai-act">EU AI Act</H2>
          <P>The August 2026 enforcement of the EU AI Act places deployer transparency obligations on organisations operating high-risk AI systems. Qorpera&rsquo;s wiki-first architecture means full situation <DocLink href="/documents/audit-trail">audit trails</DocLink> — trigger, investigation, reasoning, action plan, outcomes — are readable on a single page. Admin-tier operators with regulatory requirements can opt into full trace viewing. Full compliance documentation ships ahead of the enforcement date.</P>
          <H2 id="infra">Infrastructure security</H2>
          <UL>
            <LI>CSRF: Origin header validation on all state-changing requests.</LI>
            <LI>CSP, <Term>X-Frame-Options</Term>, <Term>X-Content-Type-Options</Term> headers.</LI>
            <LI>Rate limiting on document upload and reprocess endpoints.</LI>
            <LI>Environment validation on startup — the service refuses to boot with incomplete secrets.</LI>
            <LI>Sentry for error observability; no customer data in error reports.</LI>
          </UL>
        </>
      ),
      da: (
        <>
          <PageHeader group="Governance" title="Sikkerhed & compliance" />
          <P>Qorpera er bygget til europæiske SMB&apos;er der opererer under GDPR og den kommende EU AI Act. Sikkerhed og compliance er fundamentalt, ikke påmonteret.</P>
          <H2 id="data-sovereignty">Datasuverænitet</H2>
          <UL>
            <LI>Alle operationelle data lagres i EU (PostgreSQL via Neon, Frankfurt-region).</LI>
            <LI>pgvector-embeddings lagres sammen med applikationsdata, inden for samme europæiske perimeter.</LI>
            <LI>Ingen datatransit til ikke-europæiske jurisdiktioner til lagring.</LI>
            <LI>Dokumentuploads lagres pr.-operatør med disk-niveau-isolation.</LI>
          </UL>
          <H2 id="encryption">Kryptering</H2>
          <UL>
            <LI>OAuth-tokens krypteres med AES-256-GCM og dekrypteres kun i det øjeblik de bruges.</LI>
            <LI>Ingen legitimationsoplysninger lagres i klartekst.</LI>
            <LI>Session-cookies: <Term>httpOnly</Term>, <Term>secure</Term> (produktion), <Term>sameSite: lax</Term>, 30-dages udløb.</LI>
            <LI>TLS på al transport.</LI>
          </UL>
          <H2 id="isolation">Operatør-isolation</H2>
          <P>Hver databaseforespørgsel inkluderer <Term>operatorId</Term>. Ingen operatør kan tilgå en anden operatørs data. Dette håndhæves på forespørgselslaget, ikke via applikations-niveau-tjek — moaten omkring jeres data er strukturel.</P>
          <H2 id="access-control">Adgangskontrol</H2>
          <UL>
            <LI><strong>Superadmin.</strong> Qorpera-support. Kan gå ind i enhver operatør til debugging; usynlig for regulære brugere.</LI>
            <LI><strong>Admin.</strong> Virksomhedsledelse. Ser alt i deres operatør. Fuld CRUD.</LI>
            <LI><strong>Medlem.</strong> Medarbejdere. Scopet til afdelinger via UserScope-tabellen. Scopet data på hver GET-rute; rolle-tjek på hver mutation.</LI>
          </UL>
          <H2 id="ai-privacy">AI-behandling</H2>
          <UL>
            <LI>AI-ræsonnering kører via Anthropic og OpenAI enterprise-API&apos;er. Disse API&apos;er træner kontraktligt ikke på kundedata.</LI>
            <LI>Lukket-verden-ræsonnering betyder at AI&apos;en kun ser den kontekst der samles fra jeres vidensbase — ikke fortrænede antagelser om jeres organisation.</LI>
            <LI>Jeres forretningsdata bruges aldrig til at træne AI-modeller.</LI>
            <LI>Når I opt&apos;er ind, flyder anonymiserede udfalds-data til tværs-operatør-systemintelligens. Individuelle data eksponeres aldrig for andre operatører.</LI>
          </UL>
          <H2 id="gdpr">GDPR</H2>
          <UL>
            <LI><strong>Ret til indsigt.</strong> Fuld operatør-scopet vidensbase-eksport ved anmodning.</LI>
            <LI><strong>Ret til sletning.</strong> Kaskaderende sletning på tværs af vidensbasesider, aktivitetsspor og embeddings.</LI>
            <LI><strong>Samtykkestyring.</strong> OAuth-samtykke er den primære kontrol; tilbagekaldelse i kilden standser datastrøm med det samme.</LI>
            <LI><strong>AI-oplysning.</strong> AI-genereret kommunikation bærer oplysningsfødder som påkrævet af GDPR og EU AI Act.</LI>
            <LI><strong>Dataminimering.</strong> Konnektorer synkroniserer kun operationelt relevante felter.</LI>
          </UL>
          <H2 id="ai-act">EU AI Act</H2>
          <P>Augustens 2026-ikrafttrædelse af EU AI Act pålægger deployer-gennemsigtighedsforpligtelser på organisationer der driver højrisiko-AI-systemer. Qorperas wiki-first-arkitektur betyder at fulde situations-<DocLink href="/documents/audit-trail">revisionsspor</DocLink> — udløser, undersøgelse, ræsonnering, handlingsplan, udfald — kan læses på én side. Admin-niveau-operatører med regulatoriske krav kan opt-in til fuld spor-visning. Fuld compliance-dokumentation leveres før ikrafttrædelsesdatoen.</P>
          <H2 id="infra">Infrastruktursikkerhed</H2>
          <UL>
            <LI>CSRF: Origin-header-validering på alle tilstands-ændrende anmodninger.</LI>
            <LI>CSP, <Term>X-Frame-Options</Term>, <Term>X-Content-Type-Options</Term>-headers.</LI>
            <LI>Rate limiting på dokumentupload- og reprocess-endpoints.</LI>
            <LI>Environment-validering ved opstart — tjenesten nægter at starte med ufuldstændige secrets.</LI>
            <LI>Sentry til fejlobservabilitet; ingen kundedata i fejlrapporter.</LI>
          </UL>
        </>
      ),
    },
  },
};
