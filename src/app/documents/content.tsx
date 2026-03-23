import { PageHeader, P, H2, Note, Callout, DocLink, UL, LI, Term } from "./docs-primitives";

export interface DocPageData {
  title: string;
  description: string;
  body: { da: React.ReactNode; en: React.ReactNode };
}

export const DOC_PAGES: Record<string, DocPageData> = {
  /* ================================================================
     QORPERA PLATFORM
     ================================================================ */

  "platform-architecture": {
    title: "Platform architecture",
    description: "The five layers of the Qorpera platform — from event ingestion to the learning loop.",
    body: {
      en: (
        <>
          <PageHeader group="Qorpera Platform" title="Platform architecture" />
          <P>Qorpera is built as a five-layer stack. Each layer feeds into the next, creating a continuous loop from raw data ingestion through to autonomous action and learning.</P>
          <H2 id="event-stream">Event stream</H2>
          <P>The ingestion layer. Connectors sync data from your business tools and normalise output into a <Term>SyncYield</Term> union type — events, content, and activity signals. Each connector runs on a scheduled interval with 3-strike failure handling. Automated emails are pre-filtered using List-Unsubscribe header and body pattern analysis.</P>
          <H2 id="business-graph-layer">Business graph</H2>
          <P>The <DocLink href="/documents/business-graph">business graph</DocLink> resolves entities across five categories — foundational, base, internal, digital, and external — using weighted identity resolution (email, phone, domain, embedding similarity). Auto-merge at a score of 0.8 or above, with snapshot-based reversibility.</P>
          <H2 id="situation-engine">Situation engine</H2>
          <P>Two detection paths run continuously. <DocLink href="/documents/situation-detection">Property-based detection</DocLink> evaluates entity properties via cron using structured, natural language, or hybrid modes. Content-based detection evaluates communication content (emails, Slack messages, Teams messages) for action items using LLM analysis. Situations are scored for urgency and routed to departments.</P>
          <H2 id="reasoning-layer">Reasoning layer</H2>
          <P>Context assembly v3 loads activity timelines, communication context (two-pass retrieval), and cross-department signals for external entities. Policy rules are checked before reasoning begins. Below 12,000 estimated context tokens, a single-pass analysis runs. Above that threshold, multi-agent reasoning activates — three specialists (financial, communication, process/compliance) plus a coordinator synthesizer.</P>
          <H2 id="learning-loop">Learning loop</H2>
          <P>Every approval, edit, or rejection feeds back into the system. <DocLink href="/documents/trust-gradient">PersonalAutonomy</DocLink> records track consecutive approvals, total proposed and approved counts, and approval rate per AI entity per situation type. Graduation triggers a notification; an admin must manually promote. Detection sensitivity adjusts over time based on feedback patterns.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Qorpera Platformen" title="Platformarkitektur" />
          <P>Qorpera er bygget som en fem-lags stak. Hvert lag f&oslash;der ind i det n&aelig;ste og skaber et kontinuerligt loop fra r&aring;dataindsamling til autonom handling og l&aelig;ring.</P>
          <H2 id="event-stream">Eventstr&oslash;m</H2>
          <P>Indsamlingslaget. Konnektorer synkroniserer data fra jeres forretningsv&aelig;rkt&oslash;jer og normaliserer output til en <Term>SyncYield</Term>-unionstype &mdash; events, indhold og aktivitetssignaler. Hver konnektor k&oslash;rer p&aring; et fast interval med 3-strike fejlh&aring;ndtering. Automatiserede e-mails forfiltreres via List-Unsubscribe-headers og body-m&oslash;nsteranalyse.</P>
          <H2 id="business-graph-layer">Vidensgraf</H2>
          <P><DocLink href="/documents/business-graph">Vidensgrafen</DocLink> opl&oslash;ser entiteter p&aring; tv&aelig;rs af fem kategorier &mdash; grundl&aelig;ggende, base, interne, digitale og eksterne &mdash; ved hj&aelig;lp af v&aelig;gtet identitetsopl&oslash;sning (e-mail, telefon, dom&aelig;ne, embedding-lighed). Auto-sammenfletning ved en score p&aring; 0,8 eller derover, med snapshot-baseret reversibilitet.</P>
          <H2 id="situation-engine">Situationsmotor</H2>
          <P>To detekteringsspor k&oslash;rer kontinuerligt. <DocLink href="/documents/situation-detection">Egenskabsbaseret detektering</DocLink> evaluerer entitetsegenskaber via cron i struktureret, naturligt sprog eller hybrid-tilstand. Indholdsbaseret detektering evaluerer kommunikationsindhold (e-mails, Slack-beskeder, Teams-beskeder) for handlingspunkter via LLM-analyse. Situationer scores efter urgency og routes til afdelinger.</P>
          <H2 id="reasoning-layer">R&aelig;sonneringslag</H2>
          <P>Kontekstsamling v3 indl&aelig;ser aktivitetstidslinjer, kommunikationskontekst (to-pass retrieval) og tv&aelig;rafdelingsignaler for eksterne entiteter. Politikregler tjekkes f&oslash;r r&aelig;sonnering begynder. Under 12.000 estimerede konteksttokens k&oslash;rer en enkelt-pass-analyse. Over den t&aelig;rskel aktiveres multi-agent-r&aelig;sonnering &mdash; tre specialister (finans, kommunikation, proces/compliance) plus en koordinerende syntesizer.</P>
          <H2 id="learning-loop">L&aelig;ringsloop</H2>
          <P>Hver godkendelse, redigering eller afvisning feeds tilbage i systemet. <DocLink href="/documents/trust-gradient">PersonalAutonomy</DocLink>-poster sporer konsekutive godkendelser, total foresl&aring;ede og godkendte, samt godkendelsesrate pr. AI-entitet pr. situationstype. Graduering udl&oslash;ser en notifikation; en admin skal manuelt forfremme. Detekteringssensitivitet justeres over tid baseret p&aring; feedbackm&oslash;nstre.</P>
        </>
      ),
    },
  },

  "getting-started": {
    title: "Getting started",
    description: "Connect your first tools and see your first situation detected.",
    body: {
      en: (
        <>
          <PageHeader group="Qorpera Platform" title="Getting started" />
          <P>Getting started with Qorpera takes seven steps — from account creation to your first AI-detected situation.</P>
          <H2 id="create-account">1. Create your account</H2>
          <P>Accept your invite and sign in. A personal AI assistant entity is automatically created for you and inherits your department memberships.</P>
          <H2 id="build-org-map">2. Build your org map</H2>
          <P>Add departments, define entity types with custom properties, and add team members. This human-built structure seeds the <DocLink href="/documents/business-graph">business graph</DocLink>.</P>
          <H2 id="connect-tools">3. Connect your tools</H2>
          <P>Authorise personal connectors (Gmail, Calendar, Drive, Sheets) with your own OAuth. Company connectors (HubSpot, Slack, Stripe) are set up once at the operator level. See <DocLink href="/documents/connecting-tools">Connecting tools</DocLink> for details.</P>
          <H2 id="initial-sync">4. Initial sync</H2>
          <P>Connectors run their first sync. Entities are resolved using weighted identity scoring, and the business graph populates automatically.</P>
          <H2 id="configure-situations">5. Configure situation types</H2>
          <P>Admins define situation types per department — the patterns the AI should watch for. Detection logic can be structured signals, natural language rules, or a hybrid of both.</P>
          <H2 id="first-situations">6. First situations surface</H2>
          <P>Within hours of sync completing, the situation engine begins detecting patterns across your connected data. Property-based and content-based detection run continuously.</P>
          <H2 id="review-proposals">7. Review and teach</H2>
          <P>Review AI proposals — approve, edit, or reject. Every decision teaches your personal AI and builds toward earned autonomy through the <DocLink href="/documents/trust-gradient">trust gradient</DocLink>.</P>
          <Callout>Most teams see their first detected situations within a few hours of connecting their tools. The AI gets meaningfully better within the first two weeks of active use.</Callout>
        </>
      ),
      da: (
        <>
          <PageHeader group="Qorpera Platformen" title="Kom i gang" />
          <P>Det tager syv trin at komme i gang med Qorpera &mdash; fra oprettelse af konto til jeres f&oslash;rste AI-detekterede situation.</P>
          <H2 id="create-account">1. Opret jeres konto</H2>
          <P>Accepter jeres invitation og log ind. En personlig AI-assistent oprettes automatisk til jer og arver jeres afdelingsmedlemskaber.</P>
          <H2 id="build-org-map">2. Byg jeres organisationskort</H2>
          <P>Tilf&oslash;j afdelinger, defin&eacute;r entitetstyper med brugerdefinerede egenskaber, og tilf&oslash;j teammedlemmer. Denne menneskeskabte struktur danner grundlaget for <DocLink href="/documents/business-graph">vidensgrafen</DocLink>.</P>
          <H2 id="connect-tools">3. Forbind jeres v&aelig;rkt&oslash;jer</H2>
          <P>Autoris&eacute;r personlige konnektorer (Gmail, Calendar, Drive, Sheets) med jeres egen OAuth. Virksomhedskonnektorer (HubSpot, Slack, Stripe) ops&aelig;ttes &eacute;n gang p&aring; operat&oslash;rniveau. Se <DocLink href="/documents/connecting-tools">Forbind v&aelig;rkt&oslash;jer</DocLink> for detaljer.</P>
          <H2 id="initial-sync">4. F&oslash;rste synkronisering</H2>
          <P>Konnektorerne k&oslash;rer deres f&oslash;rste sync. Entiteter opl&oslash;ses via v&aelig;gtet identitetsscoring, og vidensgrafen udfyldes automatisk.</P>
          <H2 id="configure-situations">5. Konfigur&eacute;r situationstyper</H2>
          <P>Admins definerer situationstyper pr. afdeling &mdash; de m&oslash;nstre AI&apos;en skal holde &oslash;je med. Detekteringslogik kan v&aelig;re strukturerede signaler, regler i naturligt sprog eller en hybrid af begge.</P>
          <H2 id="first-situations">6. F&oslash;rste situationer dukker op</H2>
          <P>Inden for timer efter sync er f&aelig;rdig, begynder situationsmotoren at detektere m&oslash;nstre p&aring; tv&aelig;rs af jeres forbundne data. Egenskabsbaseret og indholdsbaseret detektering k&oslash;rer kontinuerligt.</P>
          <H2 id="review-proposals">7. Gennemg&aring; og l&aelig;r</H2>
          <P>Gennemg&aring; AI-forslag &mdash; godkend, redig&eacute;r eller afvis. Hver beslutning l&aelig;rer jeres personlige AI og bygger mod optjent autonomi gennem <DocLink href="/documents/trust-gradient">tillidsgradienten</DocLink>.</P>
          <Callout>De fleste teams ser deres f&oslash;rste detekterede situationer inden for f&aring; timer efter at have forbundet deres v&aelig;rkt&oslash;jer. AI&apos;en bliver markant bedre inden for de f&oslash;rste to ugers aktiv brug.</Callout>
        </>
      ),
    },
  },

  "business-graph": {
    title: "Business graph",
    description: "How Qorpera resolves entities across tools into a unified business graph.",
    body: {
      en: (
        <>
          <PageHeader group="Qorpera Platform" title="Business graph" />
          <P>The business graph is Qorpera&apos;s unified data model — a connected representation of every person, company, asset, and record across your organisation.</P>
          <H2 id="entity-categories">Entity categories</H2>
          <P>Entities are organised into five categories:</P>
          <UL>
            <LI><Term>Foundational</Term> — departments, the structural backbone of your organisation.</LI>
            <LI><Term>Base</Term> — people, assets, and AI agents. Created during org map setup.</LI>
            <LI><Term>Internal</Term> — documents uploaded to provide RAG context for AI reasoning.</LI>
            <LI><Term>Digital</Term> — records sourced from connectors (CRM contacts, invoices, tickets).</LI>
            <LI><Term>External</Term> — customers, partners, and competitors. These float outside the department hierarchy and connect via relationship chains.</LI>
          </UL>
          <H2 id="entity-types">Entity types and properties</H2>
          <P>Entity types are defined per operator with custom properties. Each property can carry an identity role (email, domain, phone) used during resolution. The graph is seeded by the human-built org map and continuously enriched by connector data.</P>
          <H2 id="identity-resolution">Identity resolution</H2>
          <P>When new records arrive from connectors, Qorpera resolves them against existing entities using ML-based weighted scoring: email exact match (+0.5), phone (+0.2), domain (+0.15), and embedding similarity (+0.15). A same-source hard block (-1.0) prevents false merges within a single system. Records scoring 0.8 or above are auto-merged.</P>
          <P>Every merge creates a snapshot, so merges can be reversed if the resolution was incorrect.</P>
          <H2 id="relationships">Relationships</H2>
          <P>Relationships connect entities across categories — a person belongs to a department, a customer has open invoices, a project is linked to a partner. These connections give the situation engine the cross-system context it needs to detect meaningful patterns.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Qorpera Platformen" title="Vidensgraf" />
          <P>Vidensgrafen er Qorperas samlede datamodel &mdash; en forbundet repr&aelig;sentation af hver person, virksomhed, aktiv og post p&aring; tv&aelig;rs af jeres organisation.</P>
          <H2 id="entity-categories">Entitetskategorier</H2>
          <P>Entiteter er organiseret i fem kategorier:</P>
          <UL>
            <LI><Term>Foundational</Term> &mdash; afdelinger, den strukturelle rygrad i jeres organisation.</LI>
            <LI><Term>Base</Term> &mdash; personer, aktiver og AI-agenter. Oprettes under ops&aelig;tning af organisationskortet.</LI>
            <LI><Term>Internal</Term> &mdash; dokumenter uploadet for at give RAG-kontekst til AI-r&aelig;sonnering.</LI>
            <LI><Term>Digital</Term> &mdash; poster hentet fra konnektorer (CRM-kontakter, fakturaer, tickets).</LI>
            <LI><Term>External</Term> &mdash; kunder, partnere og konkurrenter. Disse befinder sig uden for afdelingshierarkiet og forbindes via relationsk&aelig;der.</LI>
          </UL>
          <H2 id="entity-types">Entitetstyper og egenskaber</H2>
          <P>Entitetstyper defineres pr. operat&oslash;r med brugerdefinerede egenskaber. Hver egenskab kan have en identitetsrolle (e-mail, dom&aelig;ne, telefon) der bruges under opl&oslash;sning. Grafen udfyldes fra det menneskeskabte organisationskort og beriges l&oslash;bende med konnektordata.</P>
          <H2 id="identity-resolution">Identitetsopl&oslash;sning</H2>
          <P>N&aring;r nye poster ankommer fra konnektorer, opl&oslash;ser Qorpera dem mod eksisterende entiteter via ML-baseret v&aelig;gtet scoring: e-mail-eksakt match (+0,5), telefon (+0,2), dom&aelig;ne (+0,15) og embedding-lighed (+0,15). En same-source hard block (-1,0) forhindrer falske sammenfletninger inden for &eacute;t system. Poster med score p&aring; 0,8 eller derover sammenflettes automatisk.</P>
          <P>Hver sammenfletning opretter et snapshot, s&aring; sammenfletninger kan fortrydes hvis opl&oslash;sningen var forkert.</P>
          <H2 id="relationships">Relationer</H2>
          <P>Relationer forbinder entiteter p&aring; tv&aelig;rs af kategorier &mdash; en person tilh&oslash;rer en afdeling, en kunde har &aring;bne fakturaer, et projekt er forbundet til en partner. Disse forbindelser giver situationsmotoren den tv&aelig;rg&aring;ende kontekst den beh&oslash;ver for at detektere meningsfulde m&oslash;nstre.</P>
        </>
      ),
    },
  },

  "situation-detection": {
    title: "Situation detection",
    description: "How Qorpera detects operational situations through property-based and content-based analysis.",
    body: {
      en: (
        <>
          <PageHeader group="Qorpera Platform" title="Situation detection" />
          <P>Qorpera detects situations through two complementary paths — one watching structured data, the other analysing communication content.</P>
          <H2 id="property-based">Property-based detection</H2>
          <P>A cron job evaluates entity properties against each <Term>SituationType</Term>&apos;s detection logic. Three modes are supported: structured (direct property comparisons), natural language (LLM-evaluated rules), and hybrid (structured pre-filter with natural language refinement). Matching entities generate situations with urgency scoring, linked to the trigger entities and routed to departments.</P>
          <H2 id="content-based">Content-based detection</H2>
          <P>After each connector sync, communication content — emails, Slack messages, Teams messages — is evaluated by LLM for action items and operational signals. Automated emails (newsletters, marketing) are pre-filtered using List-Unsubscribe headers and body pattern analysis. The actor is determined by context: the recipient for inbound emails, the non-author for Slack and Teams messages.</P>
          <H2 id="deduplication">Deduplication</H2>
          <P>New situations are checked against existing open situations using LLM semantic matching. If a new detection matches an already-open situation, it is merged rather than creating a duplicate.</P>
          <H2 id="routing">Routing and urgency</H2>
          <P>Situations are created with an urgency score, linked to the entities that triggered them, and routed to the appropriate department. The <DocLink href="/documents/trust-gradient">trust gradient</DocLink> determines whether the AI observes, proposes an action, or acts autonomously.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Qorpera Platformen" title="Situationsdetektering" />
          <P>Qorpera detekterer situationer gennem to komplement&aelig;re spor &mdash; &eacute;t der overv&aring;ger struktureret data, et andet der analyserer kommunikationsindhold.</P>
          <H2 id="property-based">Egenskabsbaseret detektering</H2>
          <P>Et cron-job evaluerer entitetsegenskaber mod hver <Term>SituationType</Term>&apos;s detekteringslogik. Tre tilstande underst&oslash;ttes: struktureret (direkte egenskabssammenligninger), naturligt sprog (LLM-evaluerede regler) og hybrid (struktureret forfiltrering med naturligt sprog-forfinelse). Matchende entiteter genererer situationer med urgency-scoring, forbundet til trigger-entiteterne og routet til afdelinger.</P>
          <H2 id="content-based">Indholdsbaseret detektering</H2>
          <P>Efter hver konnektorsync evalueres kommunikationsindhold &mdash; e-mails, Slack-beskeder, Teams-beskeder &mdash; af LLM for handlingspunkter og operationelle signaler. Automatiserede e-mails (nyhedsbreve, marketing) forfiltreres via List-Unsubscribe-headers og body-m&oslash;nsteranalyse. Akt&oslash;ren bestemmes ud fra kontekst: modtageren for indg&aring;ende e-mails, ikke-forfatteren for Slack- og Teams-beskeder.</P>
          <H2 id="deduplication">Deduplikering</H2>
          <P>Nye situationer tjekkes mod eksisterende &aring;bne situationer via LLM-semantisk matching. Hvis en ny detektion matcher en allerede &aring;ben situation, sammenflettes den i stedet for at oprette en dublet.</P>
          <H2 id="routing">Routing og urgency</H2>
          <P>Situationer oprettes med en urgency-score, forbindes til de entiteter der udl&oslash;ste dem, og routes til den relevante afdeling. <DocLink href="/documents/trust-gradient">Tillidsgradienten</DocLink> bestemmer om AI&apos;en observerer, foresl&aring;r en handling eller handler autonomt.</P>
        </>
      ),
    },
  },

  "trust-gradient": {
    title: "Trust gradient",
    description: "How AI autonomy is earned through the Observe → Propose → Act progression.",
    body: {
      en: (
        <>
          <PageHeader group="Qorpera Platform" title="Trust gradient" />
          <P>Autonomy in Qorpera is earned, not assumed. The trust gradient governs how much independence the AI has — progressing through three phases as it demonstrates competence.</P>
          <H2 id="three-phases">Three phases</H2>
          <UL>
            <LI><Term>Observe</Term> — the AI monitors and surfaces situations with context, but takes no action.</LI>
            <LI><Term>Propose</Term> — the AI recommends specific actions. Humans approve, edit, or reject each proposal.</LI>
            <LI><Term>Act</Term> — the AI handles routine tasks autonomously, with full visibility and instant revoke.</LI>
          </UL>
          <H2 id="two-levels">Two levels of autonomy</H2>
          <P>Autonomy operates at two levels. Department-level autonomy is set on each <Term>SituationType</Term> and serves as the default for all new personal autonomy rows. Personal-level autonomy is tracked per employee&apos;s AI entity per situation type via <Term>PersonalAutonomy</Term> records.</P>
          <H2 id="graduation">Graduation</H2>
          <P><Term>PersonalAutonomy</Term> tracks consecutive approvals, total proposed, total approved, and approval rate. When the graduation threshold is reached, a notification is created — an admin must manually promote the AI to the next autonomy level. Rejection resets the consecutive approval count.</P>
          <P>The highest personal autonomy among scoped users determines the effective autonomy for a given situation.</P>
          <Note>Policy rules can force <Term>REQUIRE_APPROVAL</Term> regardless of autonomy level. See <DocLink href="/documents/policy-engine">Policy engine</DocLink>.</Note>
        </>
      ),
      da: (
        <>
          <PageHeader group="Qorpera Platformen" title="Tillidsgradienten" />
          <P>Autonomi i Qorpera er optjent, ikke antaget. Tillidsgradienten styrer hvor meget uafh&aelig;ngighed AI&apos;en har &mdash; og progredierer gennem tre faser efterh&aring;nden som den demonstrerer kompetence.</P>
          <H2 id="three-phases">Tre faser</H2>
          <UL>
            <LI><Term>Observe</Term> &mdash; AI&apos;en overv&aring;ger og fremviser situationer med kontekst, men foretager ingen handling.</LI>
            <LI><Term>Propose</Term> &mdash; AI&apos;en anbefaler specifikke handlinger. Mennesker godkender, redigerer eller afviser hvert forslag.</LI>
            <LI><Term>Act</Term> &mdash; AI&apos;en h&aring;ndterer rutineopgaver autonomt, med fuld synlighed og &oslash;jeblikkelig tilbagetrækning.</LI>
          </UL>
          <H2 id="two-levels">To niveauer af autonomi</H2>
          <P>Autonomi opererer p&aring; to niveauer. Afdelingsniveau-autonomi s&aelig;ttes p&aring; hver <Term>SituationType</Term> og fungerer som standard for alle nye personlige autonomi-r&aelig;kker. Personligt niveau-autonomi spores pr. medarbejders AI-entitet pr. situationstype via <Term>PersonalAutonomy</Term>-poster.</P>
          <H2 id="graduation">Graduering</H2>
          <P><Term>PersonalAutonomy</Term> sporer konsekutive godkendelser, totalt foresl&aring;ede, totalt godkendte og godkendelsesrate. N&aring;r gradueringst&aelig;rsklen n&aring;s, oprettes en notifikation &mdash; en admin skal manuelt forfremme AI&apos;en til n&aelig;ste autonominiveau. Afvisning nulstiller den konsekutive godkendelsesr&aelig;kke.</P>
          <P>Den h&oslash;jeste personlige autonomi blandt scopede brugere bestemmer den effektive autonomi for en given situation.</P>
          <Note>Politikregler kan gennemtvinge <Term>REQUIRE_APPROVAL</Term> uanset autonominiveau. Se <DocLink href="/documents/policy-engine">Politikmotor</DocLink>.</Note>
        </>
      ),
    },
  },

  /* ================================================================
     YOUR AI
     ================================================================ */

  "how-ai-learns": {
    title: "How the AI learns",
    description: "Every employee gets a personal AI entity that learns from their decisions.",
    body: {
      en: (
        <>
          <PageHeader group="Your AI" title="How the AI learns" />
          <P>Every employee gets a personal AI entity, automatically created when they accept their invite. The AI inherits department memberships from its owner — when the owner gains a cross-department membership, the AI mirrors it.</P>
          <H2 id="personal-autonomy">Personal autonomy records</H2>
          <P><Term>PersonalAutonomy</Term> records are created per (situation type, AI entity) pair on first approval. Each subsequent approval increments the counters; rejection resets <Term>consecutiveApprovals</Term>. Learning is cumulative — the AI builds a track record across every situation type it encounters.</P>
          <H2 id="portable-learning">Portable learning</H2>
          <P>Learning is portable across departments. If Maria teaches her AI about invoice reminders in Finance, that learning applies wherever she operates. The AI&apos;s competence follows the person, not the department.</P>
          <H2 id="visibility">Visibility</H2>
          <P>Individual users can see their AI&apos;s progress on their Account page — approval rates, consecutive streaks, and autonomy levels per situation type. Admins have a Learning page showing all AI entities across the organisation with their current competence levels.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Din AI" title="S&aring;dan l&aelig;rer AI&apos;en" />
          <P>Hver medarbejder f&aring;r en personlig AI-entitet, der automatisk oprettes n&aring;r de accepterer deres invitation. AI&apos;en arver afdelingsmedlemskaber fra sin ejer &mdash; n&aring;r ejeren f&aring;r et tv&aelig;rafdelingsmedlemskab, spejler AI&apos;en det.</P>
          <H2 id="personal-autonomy">Personlige autonomiposter</H2>
          <P><Term>PersonalAutonomy</Term>-poster oprettes pr. (situationstype, AI-entitet)-par ved f&oslash;rste godkendelse. Hver efterf&oslash;lgende godkendelse inkrementerer t&aelig;llerne; afvisning nulstiller <Term>consecutiveApprovals</Term>. L&aelig;ring er kumulativ &mdash; AI&apos;en bygger en track record p&aring; tv&aelig;rs af alle situationstyper den m&oslash;der.</P>
          <H2 id="portable-learning">Portabel l&aelig;ring</H2>
          <P>L&aelig;ring er portabel p&aring; tv&aelig;rs af afdelinger. Hvis Maria l&aelig;rer sin AI om fakturap&aring;mindelser i &Oslash;konomi, g&aelig;lder den l&aelig;ring overalt hvor hun opererer. AI&apos;ens kompetence f&oslash;lger personen, ikke afdelingen.</P>
          <H2 id="visibility">Synlighed</H2>
          <P>Individuelle brugere kan se deres AI&apos;s fremskridt p&aring; deres kontoside &mdash; godkendelsesrater, konsekutive r&aelig;kker og autonominiveauer pr. situationstype. Admins har en L&aelig;ringsside der viser alle AI-entiteter p&aring; tv&aelig;rs af organisationen med deres aktuelle kompetenceniveauer.</P>
        </>
      ),
    },
  },

  advisor: {
    title: "Advisor",
    description: "The conversational interface to the business graph and situation engine.",
    body: {
      en: (
        <>
          <PageHeader group="Your AI" title="Advisor" />
          <P>The advisor is Qorpera&apos;s conversational interface — a chat-based tool for querying the business graph, reviewing situations, and triggering actions.</P>
          <H2 id="available-tools">Available tools</H2>
          <UL>
            <LI><Term>get_situations</Term> — retrieve current situations for your departments.</LI>
            <LI><Term>get_entity_details</Term> — pull full entity context including properties and relationships.</LI>
            <LI><Term>search_entities</Term> — search across the business graph.</LI>
            <LI><Term>get_department_overview</Term> — summary of department health and activity.</LI>
            <LI><Term>get_message_thread</Term> — retrieve communication threads, scoped to the requesting user&apos;s synced data only.</LI>
            <LI><Term>send_email</Term> / <Term>reply_to_thread</Term> — write-back actions using the approving user&apos;s personal OAuth token.</LI>
          </UL>
          <H2 id="closed-world">Closed-world reasoning</H2>
          <P>The advisor uses closed-world reasoning: it only acts on retrieved evidence, never guesses. Context assembly pulls entity properties, relationships, activity timelines, communication excerpts, and cross-department signals (for external entities).</P>
          <H2 id="privacy-model">Privacy model</H2>
          <P>Aggregated activity patterns are visible to all scoped users, but email and message content is only shown from the requesting user&apos;s own synced data. Write-back actions (sending emails, replying to threads) execute using the approving user&apos;s personal credentials.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Din AI" title="R&aring;dgiveren" />
          <P>R&aring;dgiveren er Qorperas samtalegr&aelig;nseflade &mdash; et chatbaseret v&aelig;rkt&oslash;j til at foresp&oslash;rge vidensgrafen, gennemg&aring; situationer og udl&oslash;se handlinger.</P>
          <H2 id="available-tools">Tilg&aelig;ngelige v&aelig;rkt&oslash;jer</H2>
          <UL>
            <LI><Term>get_situations</Term> &mdash; hent aktuelle situationer for jeres afdelinger.</LI>
            <LI><Term>get_entity_details</Term> &mdash; hent fuld entitetskontekst inkl. egenskaber og relationer.</LI>
            <LI><Term>search_entities</Term> &mdash; s&oslash;g p&aring; tv&aelig;rs af vidensgrafen.</LI>
            <LI><Term>get_department_overview</Term> &mdash; opsummering af afdelingens sundhed og aktivitet.</LI>
            <LI><Term>get_message_thread</Term> &mdash; hent kommunikationstr&aring;de, scopet til den foresp&oslash;rgende brugers egne synkede data.</LI>
            <LI><Term>send_email</Term> / <Term>reply_to_thread</Term> &mdash; skrive-handlinger der bruger den godkendende brugers personlige OAuth-token.</LI>
          </UL>
          <H2 id="closed-world">Lukket-verden r&aelig;sonnering</H2>
          <P>R&aring;dgiveren bruger lukket-verden r&aelig;sonnering: den handler kun p&aring; hentet evidens, aldrig g&aelig;tteri. Kontekstsamling henter entitetsegenskaber, relationer, aktivitetstidslinjer, kommunikationsudsnit og tv&aelig;rafdelingsignaler (for eksterne entiteter).</P>
          <H2 id="privacy-model">Privatlivsmodel</H2>
          <P>Aggregerede aktivitetsm&oslash;nstre er synlige for alle scopede brugere, men e-mail- og beskedindhold vises kun fra den foresp&oslash;rgende brugers egne synkede data. Skrive-handlinger (afsendelse af e-mails, svar p&aring; tr&aring;de) udf&oslash;res med den godkendende brugers personlige legitimationsoplysninger.</P>
        </>
      ),
    },
  },

  "approval-workflow": {
    title: "Approval workflow",
    description: "How proposals are reviewed, approved, edited, or rejected.",
    body: {
      en: (
        <>
          <PageHeader group="Your AI" title="Approval workflow" />
          <P>When a situation&apos;s autonomy level is supervised (Propose phase), the AI generates a recommended action and queues it for human review.</P>
          <H2 id="review-interface">Review interface</H2>
          <P>The reviewer sees the full situation context, the proposed action, and the evidence that led to the recommendation. Three options are available:</P>
          <UL>
            <LI><Term>Approve</Term> — executes the action and increments approval counters in the AI&apos;s <DocLink href="/documents/how-ai-learns">PersonalAutonomy</DocLink> record.</LI>
            <LI><Term>Edit</Term> — modifies the action before execution. Still counts as guidance for the learning system.</LI>
            <LI><Term>Reject</Term> — blocks the action, resets consecutive approvals, and provides a negative learning signal.</LI>
          </UL>
          <H2 id="policy-override">Policy override</H2>
          <P><DocLink href="/documents/policy-engine">Policy rules</DocLink> can force <Term>REQUIRE_APPROVAL</Term> regardless of the situation type&apos;s autonomy level or the AI&apos;s personal autonomy. This ensures sensitive actions always require human sign-off.</P>
          <H2 id="write-back">Write-back execution</H2>
          <P>Approved actions that involve write-back — sending an email, updating a CRM record — execute using the approving user&apos;s credentials. The action is logged in the <DocLink href="/documents/audit-trail">audit trail</DocLink> with full attribution.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Din AI" title="Godkendelsesflow" />
          <P>N&aring;r en situations autonominiveau er superviseret (Foresl&aring;-fasen), genererer AI&apos;en en anbefalet handling og s&aelig;tter den i k&oslash; til menneskelig gennemgang.</P>
          <H2 id="review-interface">Gennemgangsgr&aelig;nseflade</H2>
          <P>Gennemg&aring;eren ser den fulde situationskontekst, den foresl&aring;ede handling og evidensen bag anbefalingen. Tre muligheder er tilg&aelig;ngelige:</P>
          <UL>
            <LI><Term>Approve</Term> &mdash; udf&oslash;rer handlingen og inkrementerer godkendelsesr&aelig;llere i AI&apos;ens <DocLink href="/documents/how-ai-learns">PersonalAutonomy</DocLink>-post.</LI>
            <LI><Term>Edit</Term> &mdash; &aelig;ndrer handlingen f&oslash;r udf&oslash;relse. T&aelig;ller stadig som vejledning for l&aelig;ringssystemet.</LI>
            <LI><Term>Reject</Term> &mdash; blokerer handlingen, nulstiller konsekutive godkendelser og giver et negativt l&aelig;ringssignal.</LI>
          </UL>
          <H2 id="policy-override">Politik-override</H2>
          <P><DocLink href="/documents/policy-engine">Politikregler</DocLink> kan gennemtvinge <Term>REQUIRE_APPROVAL</Term> uanset situationstypens autonominiveau eller AI&apos;ens personlige autonomi. Dette sikrer at f&oslash;lsomme handlinger altid kr&aelig;ver menneskelig godkendelse.</P>
          <H2 id="write-back">Skrive-udf&oslash;relse</H2>
          <P>Godkendte handlinger der involverer skrive-adgang &mdash; afsendelse af e-mail, opdatering af CRM-post &mdash; udf&oslash;res med den godkendende brugers legitimationsoplysninger. Handlingen logges i <DocLink href="/documents/audit-trail">revisionssporet</DocLink> med fuld attribution.</P>
        </>
      ),
    },
  },

  /* ================================================================
     INTEGRATIONS
     ================================================================ */

  "connecting-tools": {
    title: "Connecting tools",
    description: "How Qorpera connects to your business tools via OAuth.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Connecting tools" />
          <P>Qorpera connects to your tools via OAuth. Two connector types serve different scoping needs.</P>
          <H2 id="personal-connectors">Personal connectors</H2>
          <P>Personal connectors require per-user OAuth — each team member authorises their own account. The <Term>userId</Term> is stored on the <Term>SourceConnector</Term> record. Personal connectors include Gmail, Google Drive, Google Calendar, Google Sheets, Outlook, OneDrive, Teams, and Excel.</P>
          <H2 id="company-connectors">Company connectors</H2>
          <P>Company connectors are operator-level — one authorisation covers the whole organisation. These include HubSpot, Stripe, and Slack.</P>
          <H2 id="oauth-flow">OAuth flow</H2>
          <P>The auth-url endpoint generates a CSRF state cookie. The user is redirected to the provider for authorisation, then back to the callback endpoint where the token exchange occurs. Tokens are encrypted with AES-256-GCM and stored in the database.</P>
          <H2 id="sync-mechanics">Sync mechanics</H2>
          <P>Each connector runs on a scheduled interval. Output is normalised into the <Term>SyncYield</Term> union type — events, content, and activity signals. A 3-strike failure handling mechanism disables connectors after repeated failures.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Forbind v&aelig;rkt&oslash;jer" />
          <P>Qorpera forbinder til jeres v&aelig;rkt&oslash;jer via OAuth. To konnektortyper d&aelig;kker forskellige scoping-behov.</P>
          <H2 id="personal-connectors">Personlige konnektorer</H2>
          <P>Personlige konnektorer kr&aelig;ver OAuth pr. bruger &mdash; hvert teammedlem autoriserer sin egen konto. <Term>userId</Term> gemmes p&aring; <Term>SourceConnector</Term>-posten. Personlige konnektorer inkluderer Gmail, Google Drive, Google Calendar, Google Sheets, Outlook, OneDrive, Teams og Excel.</P>
          <H2 id="company-connectors">Virksomhedskonnektorer</H2>
          <P>Virksomhedskonnektorer er p&aring; operat&oslash;rniveau &mdash; &eacute;n autorisation d&aelig;kker hele organisationen. Disse inkluderer HubSpot, Stripe og Slack.</P>
          <H2 id="oauth-flow">OAuth-flow</H2>
          <P>Auth-url-endpointet genererer en CSRF-state-cookie. Brugeren sendes videre til udbyderen for autorisation og derefter tilbage til callback-endpointet hvor tokenudvekslingen sker. Tokens krypteres med AES-256-GCM og gemmes i databasen.</P>
          <H2 id="sync-mechanics">Synkroniseringsmekanik</H2>
          <P>Hver konnektor k&oslash;rer p&aring; et fast interval. Output normaliseres til <Term>SyncYield</Term>-unionstypen &mdash; events, indhold og aktivitetssignaler. En 3-strike fejlh&aring;ndteringsmekanisme deaktiverer konnektorer efter gentagne fejl.</P>
        </>
      ),
    },
  },

  "google-workspace": {
    title: "Gmail & Google Workspace",
    description: "Gmail, Drive, Calendar, and Sheets integration — personal OAuth per user.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Gmail & Google Workspace" />
          <P>Four personal connectors, each authorised per user via Google OAuth.</P>
          <H2 id="gmail">Gmail</H2>
          <P>Email sync with thread grouping and direction detection (sent/received). Automated emails are filtered using List-Unsubscribe header and body pattern analysis — not address blocklisting. Operationally critical emails from noreply addresses (e.g. payment failure notices) pass through. Write-back: <Term>send_email</Term> and <Term>reply_to_thread</Term> using the user&apos;s personal token.</P>
          <H2 id="google-drive">Google Drive</H2>
          <P>Document sync with local file parsing — docx via mammoth, xlsx via SheetJS. Document write-back is supported (scope upgrade included in the OAuth flow).</P>
          <H2 id="google-calendar">Google Calendar</H2>
          <P>Event sync with attendee resolution against the business graph. Calendar events provide scheduling context for situation detection.</P>
          <H2 id="google-sheets">Google Sheets</H2>
          <P>Spreadsheet rows are indexed as a single <Term>ContentChunk</Term> — treated as a document, not as individual events. This provides RAG context for AI reasoning over structured data.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Gmail & Google Workspace" />
          <P>Fire personlige konnektorer, hver autoriseret pr. bruger via Google OAuth.</P>
          <H2 id="gmail">Gmail</H2>
          <P>E-mailsynkronisering med tr&aring;dgruppering og retningsdetektion (sendt/modtaget). Automatiserede e-mails filtreres via List-Unsubscribe-header og body-m&oslash;nsteranalyse &mdash; ikke adressebloklisting. Operationelt kritiske e-mails fra noreply-adresser (f.eks. betalingsfejlmeddelelser) slipper igennem. Skrive-adgang: <Term>send_email</Term> og <Term>reply_to_thread</Term> via brugerens personlige token.</P>
          <H2 id="google-drive">Google Drive</H2>
          <P>Dokumentsynkronisering med lokal filparsing &mdash; docx via mammoth, xlsx via SheetJS. Dokument-skrive-adgang underst&oslash;ttes (scope-opgradering inkluderet i OAuth-flowet).</P>
          <H2 id="google-calendar">Google Calendar</H2>
          <P>Begivenhedssynkronisering med deltageropl&oslash;sning mod vidensgrafen. Kalenderbegivenheder giver planl&aelig;gningskontekst til situationsdetektering.</P>
          <H2 id="google-sheets">Google Sheets</H2>
          <P>Regnearksrader indekseres som en enkelt <Term>ContentChunk</Term> &mdash; behandles som et dokument, ikke som individuelle events. Dette giver RAG-kontekst til AI-r&aelig;sonnering over strukturerede data.</P>
        </>
      ),
    },
  },

  slack: {
    title: "Slack",
    description: "Company-level Slack integration with channel sync and content detection.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Slack" />
          <P>Slack is a company-level connector — one operator OAuth authorisation covers the whole organisation.</P>
          <H2 id="channel-sync">Channel sync</H2>
          <P>Qorpera discovers and syncs channels, grouping messages into threads. Thread grouping preserves conversation context for accurate situation detection.</P>
          <H2 id="content-detection">Content detection</H2>
          <P>Message content is ingested as <Term>ContentChunks</Term> and evaluated by content-based situation detection. The AI identifies action items, escalations, and operational signals within conversations.</P>
          <H2 id="activity-signals">Activity signals</H2>
          <P>Activity signals track message volume, response patterns, and engagement per entity — providing the situation engine with communication health indicators.</P>
          <H2 id="write-back">Write-back</H2>
          <P>AI agents can post messages to channels as part of approved actions.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Slack" />
          <P>Slack er en virksomhedskonnektor &mdash; &eacute;n operat&oslash;r-OAuth-autorisation d&aelig;kker hele organisationen.</P>
          <H2 id="channel-sync">Kanalsynkronisering</H2>
          <P>Qorpera opdager og synkroniserer kanaler og grupperer beskeder i tr&aring;de. Tr&aring;dgruppering bevarer samtalekontekst for pr&aelig;cis situationsdetektering.</P>
          <H2 id="content-detection">Indholdsdetektering</H2>
          <P>Beskedindhold indl&aelig;ses som <Term>ContentChunks</Term> og evalueres af indholdsbaseret situationsdetektering. AI&apos;en identificerer handlingspunkter, eskaleringer og operationelle signaler i samtaler.</P>
          <H2 id="activity-signals">Aktivitetssignaler</H2>
          <P>Aktivitetssignaler sporer beskedvolumen, svarm&oslash;nstre og engagement pr. entitet &mdash; og giver situationsmotoren kommunikationssundheds-indikatorer.</P>
          <H2 id="write-back">Skrive-adgang</H2>
          <P>AI-agenter kan poste beskeder i kanaler som del af godkendte handlinger.</P>
        </>
      ),
    },
  },

  "microsoft-365": {
    title: "Microsoft 365",
    description: "Outlook, OneDrive, Teams, and Excel integration under a single personal OAuth.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Microsoft 365" />
          <P>Microsoft 365 is a personal connector — each user authorises via Microsoft OAuth. All four sub-syncs run under a single authorisation.</P>
          <H2 id="outlook">Outlook</H2>
          <P>Email sync with thread grouping and direction detection, matching Gmail&apos;s functionality. Content-based situation detection evaluates email content for action items.</P>
          <H2 id="onedrive">OneDrive</H2>
          <P>Document sync with local file parsing — mammoth for .docx, SheetJS for .xlsx. Write-back is supported for documents.</P>
          <H2 id="teams">Teams</H2>
          <P>Message sync with thread grouping. Messages include <Term>messageId</Term> in metadata for precise threading. Content-based detection identifies action items in team conversations.</P>
          <H2 id="excel">Excel</H2>
          <P>Spreadsheet parsing via SheetJS, indexed as content chunks for RAG context.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Microsoft 365" />
          <P>Microsoft 365 er en personlig konnektor &mdash; hver bruger autoriserer via Microsoft OAuth. Alle fire under-synkroniseringer k&oslash;rer under &eacute;n autorisation.</P>
          <H2 id="outlook">Outlook</H2>
          <P>E-mailsynkronisering med tr&aring;dgruppering og retningsdetektion, svarende til Gmails funktionalitet. Indholdsbaseret situationsdetektering evaluerer e-mailindhold for handlingspunkter.</P>
          <H2 id="onedrive">OneDrive</H2>
          <P>Dokumentsynkronisering med lokal filparsing &mdash; mammoth til .docx, SheetJS til .xlsx. Skrive-adgang underst&oslash;ttes for dokumenter.</P>
          <H2 id="teams">Teams</H2>
          <P>Beskedsynkronisering med tr&aring;dgruppering. Beskeder inkluderer <Term>messageId</Term> i metadata for pr&aelig;cis threading. Indholdsbaseret detektering identificerer handlingspunkter i teamsamtaler.</P>
          <H2 id="excel">Excel</H2>
          <P>Regnearksparsing via SheetJS, indekseret som indholdschunks til RAG-kontekst.</P>
        </>
      ),
    },
  },

  hubspot: {
    title: "HubSpot",
    description: "Company-level HubSpot CRM integration with entity resolution.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="HubSpot" />
          <P>HubSpot is a company-level connector — one authorisation covers the whole organisation.</P>
          <H2 id="synced-data">Synced data</H2>
          <P>Qorpera syncs contacts, companies, and deals from HubSpot. Records are resolved into the <DocLink href="/documents/business-graph">business graph</DocLink> using email and domain identity resolution.</P>
          <H2 id="event-tracking">Event tracking</H2>
          <P>Deal stage changes, contact updates, and company associations are tracked as events in the event stream. Properties from HubSpot records are mapped to entity properties in the business graph.</P>
          <H2 id="situation-triggers">Situation triggers</H2>
          <P>CRM data feeds directly into property-based situation detection — stalling deals, contact churn signals, and pipeline anomalies surface automatically.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="HubSpot" />
          <P>HubSpot er en virksomhedskonnektor &mdash; &eacute;n autorisation d&aelig;kker hele organisationen.</P>
          <H2 id="synced-data">Synkroniserede data</H2>
          <P>Qorpera synkroniserer kontakter, virksomheder og deals fra HubSpot. Poster opl&oslash;ses i <DocLink href="/documents/business-graph">vidensgrafen</DocLink> via e-mail- og dom&aelig;ne-identitetsopl&oslash;sning.</P>
          <H2 id="event-tracking">Event-sporing</H2>
          <P>Deal-stadie&aelig;ndringer, kontaktopdateringer og virksomhedsassociationer spores som events i eventstr&oslash;mmen. Egenskaber fra HubSpot-poster mappes til entitetsegenskaber i vidensgrafen.</P>
          <H2 id="situation-triggers">Situationstriggers</H2>
          <P>CRM-data f&oslash;der direkte ind i egenskabsbaseret situationsdetektering &mdash; stagnerende deals, kontakt-frafaldssignaler og pipeline-anomalier dukker automatisk op.</P>
        </>
      ),
    },
  },

  stripe: {
    title: "Stripe",
    description: "Company-level Stripe integration for payment and invoice tracking.",
    body: {
      en: (
        <>
          <PageHeader group="Integrations" title="Stripe" />
          <P>Stripe is a company-level connector — one authorisation covers the whole organisation.</P>
          <H2 id="synced-data">Synced data</H2>
          <P>Qorpera syncs customers, invoices, payments, and subscriptions from Stripe. Payment events and invoice status changes flow into the event stream.</P>
          <H2 id="entity-resolution">Entity resolution</H2>
          <P>Customer records are resolved against the <DocLink href="/documents/business-graph">business graph</DocLink> via email matching, linking payment data to the broader customer context.</P>
          <H2 id="situation-detection">Situation detection</H2>
          <P>Overdue invoices and failed payments surface as situations through property-based detection. Combined with CRM and communication data, the AI can distinguish between negligence and genuine account issues.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Integrationer" title="Stripe" />
          <P>Stripe er en virksomhedskonnektor &mdash; &eacute;n autorisation d&aelig;kker hele organisationen.</P>
          <H2 id="synced-data">Synkroniserede data</H2>
          <P>Qorpera synkroniserer kunder, fakturaer, betalinger og abonnementer fra Stripe. Betalingsevents og fakturastatus&aelig;ndringer flyder ind i eventstr&oslash;mmen.</P>
          <H2 id="entity-resolution">Entitetsopl&oslash;sning</H2>
          <P>Kundeposter opl&oslash;ses mod <DocLink href="/documents/business-graph">vidensgrafen</DocLink> via e-mail-matching, der forbinder betalingsdata til den bredere kundekontekst.</P>
          <H2 id="situation-detection">Situationsdetektering</H2>
          <P>Forfaldne fakturaer og fejlede betalinger dukker op som situationer via egenskabsbaseret detektering. Kombineret med CRM- og kommunikationsdata kan AI&apos;en skelne mellem fors&oslash;mmelse og reelle kontoproblemer.</P>
        </>
      ),
    },
  },

  /* ================================================================
     GOVERNANCE
     ================================================================ */

  "policy-engine": {
    title: "Policy engine",
    description: "ALLOW, DENY, and REQUIRE_APPROVAL rules that govern AI actions.",
    body: {
      en: (
        <>
          <PageHeader group="Governance" title="Policy engine" />
          <P>Policies define the boundaries of AI behaviour — what it can do, what it cannot, and what requires human approval.</P>
          <H2 id="rule-types">Rule types</H2>
          <P>Three rule types are supported:</P>
          <UL>
            <LI><Term>ALLOW</Term> — the action may proceed without additional checks.</LI>
            <LI><Term>DENY</Term> — the action is blocked entirely.</LI>
            <LI><Term>REQUIRE_APPROVAL</Term> — the action is queued for human review, regardless of the AI&apos;s autonomy level.</LI>
          </UL>
          <H2 id="scope">Scope</H2>
          <P>Policies are scoped per action type and per department. They are evaluated before any AI action executes — governance before reasoning. Admins create and manage policies.</P>
          <H2 id="precedence">Precedence</H2>
          <P>Policy rules always take precedence over the situation type&apos;s default autonomy level and over the AI&apos;s personal autonomy. A <Term>REQUIRE_APPROVAL</Term> policy forces supervised mode even if the AI has earned Act-level autonomy. The policy evaluator accepts an optional <Term>personalAutonomyLevel</Term> parameter that can override the situation type&apos;s default, but policy rules always win.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Governance" title="Politikmotor" />
          <P>Politikker definerer gr&aelig;nserne for AI-adf&aelig;rd &mdash; hvad den m&aring;, hvad den ikke m&aring;, og hvad der kr&aelig;ver menneskelig godkendelse.</P>
          <H2 id="rule-types">Regeltyper</H2>
          <P>Tre regeltyper underst&oslash;ttes:</P>
          <UL>
            <LI><Term>ALLOW</Term> &mdash; handlingen m&aring; forts&aelig;tte uden yderligere tjek.</LI>
            <LI><Term>DENY</Term> &mdash; handlingen blokeres fuldst&aelig;ndigt.</LI>
            <LI><Term>REQUIRE_APPROVAL</Term> &mdash; handlingen s&aelig;ttes i k&oslash; til menneskelig gennemgang, uanset AI&apos;ens autonominiveau.</LI>
          </UL>
          <H2 id="scope">Scope</H2>
          <P>Politikker er scopet pr. handlingstype og pr. afdeling. De evalueres f&oslash;r enhver AI-handling udf&oslash;res &mdash; governance f&oslash;r r&aelig;sonnering. Admins opretter og administrerer politikker.</P>
          <H2 id="precedence">Prioritet</H2>
          <P>Politikregler har altid prioritet over situationstypens standard-autonominiveau og over AI&apos;ens personlige autonomi. En <Term>REQUIRE_APPROVAL</Term>-politik gennemtvinger superviseret tilstand selv hvis AI&apos;en har optjent Act-niveau autonomi. Politik-evaluatoren accepterer en valgfri <Term>personalAutonomyLevel</Term>-parameter der kan overstyre situationstypens standard, men politikregler vinder altid.</P>
        </>
      ),
    },
  },

  "audit-trail": {
    title: "Audit trail",
    description: "Every AI decision is logged with full reasoning traces and evidence.",
    body: {
      en: (
        <>
          <PageHeader group="Governance" title="Audit trail" />
          <P>Every AI decision in Qorpera is logged — providing complete transparency into what the AI did, why, and what the outcome was.</P>
          <H2 id="what-is-logged">What is logged</H2>
          <P>Each audit entry records: which situation triggered the action, what context was assembled, what action was proposed, whether it was approved, edited, or rejected, and what the outcome was. Entries include the full reasoning trace with evidence citations.</P>
          <H2 id="filtering">Filtering</H2>
          <P>Admins can review the audit trail filtered by department, by entity, or by situation type. This makes it easy to investigate specific decisions or review AI behaviour patterns across a domain.</P>
          <H2 id="accountability">Accountability</H2>
          <P>The audit trail is the accountability layer. When an AI action produces an unexpected result, the trail shows exactly what evidence was considered, what reasoning was applied, and who approved the action. Full transparency, full traceability.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Governance" title="Revisionsspor" />
          <P>Hver AI-beslutning i Qorpera logges &mdash; og giver fuld gennemsigtighed i hvad AI&apos;en gjorde, hvorfor, og hvad resultatet var.</P>
          <H2 id="what-is-logged">Hvad logges</H2>
          <P>Hver revisionspost registrerer: hvilken situation der udl&oslash;ste handlingen, hvilken kontekst der blev samlet, hvilken handling der blev foresl&aring;et, om den blev godkendt, redigeret eller afvist, og hvad resultatet var. Poster inkluderer det fulde r&aelig;sonneringsspor med evidenscitationer.</P>
          <H2 id="filtering">Filtrering</H2>
          <P>Admins kan gennemg&aring; revisionssporet filtreret efter afdeling, entitet eller situationstype. Det g&oslash;r det nemt at unders&oslash;ge specifikke beslutninger eller gennemg&aring; AI-adf&aelig;rdsm&oslash;nstre p&aring; tv&aelig;rs af et domæne.</P>
          <H2 id="accountability">Ansvarlighed</H2>
          <P>Revisionssporet er ansvarlighedslaget. N&aring;r en AI-handling producerer et uventet resultat, viser sporet pr&aelig;cis hvilken evidens der blev overvejet, hvilken r&aelig;sonnering der blev anvendt, og hvem der godkendte handlingen. Fuld gennemsigtighed, fuld sporbarhed.</P>
        </>
      ),
    },
  },

  "security-privacy": {
    title: "Security & privacy",
    description: "Encryption, access control, and data residency.",
    body: {
      en: (
        <>
          <PageHeader group="Governance" title="Security & privacy" />
          <P>Qorpera is built with security and privacy as foundational concerns, not afterthoughts.</P>
          <H2 id="infrastructure">Infrastructure</H2>
          <P>The platform runs on Neon PostgreSQL in Frankfurt (aws-eu-central-1), providing EU data residency. Vector search uses pgvector with <Term>vector(1536)</Term> columns and HNSW indexes.</P>
          <H2 id="encryption">Encryption</H2>
          <P>All OAuth tokens and sensitive credentials are encrypted with AES-256-GCM, encrypted at rest and decrypted only at execution time. CSRF protection is enforced on all state-changing endpoints. Content Security Policy headers are set on all responses.</P>
          <H2 id="access-control">Access control</H2>
          <P>Three roles govern access:</P>
          <UL>
            <LI><Term>Superadmin</Term> — Qorpera support. Can enter any operator. Invisible to regular users.</LI>
            <LI><Term>Admin</Term> — company leadership. Full CRUD within their operator.</LI>
            <LI><Term>Member</Term> — employees. Scoped to specific departments via the UserScope table.</LI>
          </UL>
          <P>Multi-tenant isolation ensures operators cannot see each other&apos;s data. The advisor privacy model ensures email and message content is only shown from the requesting user&apos;s own synced data.</P>
        </>
      ),
      da: (
        <>
          <PageHeader group="Governance" title="Sikkerhed & databeskyttelse" />
          <P>Qorpera er bygget med sikkerhed og privatliv som grundl&aelig;ggende bekymringer, ikke eftertanker.</P>
          <H2 id="infrastructure">Infrastruktur</H2>
          <P>Platformen k&oslash;rer p&aring; Neon PostgreSQL i Frankfurt (aws-eu-central-1), hvilket sikrer EU-dataresidency. Vektors&oslash;gning bruger pgvector med <Term>vector(1536)</Term>-kolonner og HNSW-indekser.</P>
          <H2 id="encryption">Kryptering</H2>
          <P>Alle OAuth-tokens og f&oslash;lsomme legitimationsoplysninger krypteres med AES-256-GCM, krypteret at rest og dekrypteres kun p&aring; udf&oslash;relsestidspunktet. CSRF-beskyttelse h&aring;ndh&aelig;ves p&aring; alle tilstands&aelig;ndrende endpoints. Content Security Policy-headers s&aelig;ttes p&aring; alle svar.</P>
          <H2 id="access-control">Adgangskontrol</H2>
          <P>Tre roller styrer adgang:</P>
          <UL>
            <LI><Term>Superadmin</Term> &mdash; Qorpera-support. Kan tilg&aring; enhver operat&oslash;r. Usynlig for ordin&aelig;re brugere.</LI>
            <LI><Term>Admin</Term> &mdash; virksomhedsledelse. Fuld CRUD inden for deres operat&oslash;r.</LI>
            <LI><Term>Member</Term> &mdash; medarbejdere. Scopet til specifikke afdelinger via UserScope-tabellen.</LI>
          </UL>
          <P>Multi-tenant isolation sikrer at operat&oslash;rer ikke kan se hinandens data. R&aring;dgiverens privatlivsmodel sikrer at e-mail- og beskedindhold kun vises fra den foresp&oslash;rgende brugers egne synkede data.</P>
        </>
      ),
    },
  },
};
