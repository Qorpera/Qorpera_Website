/* ═══════════════════════════════════════════════════════════════════════
   Use-cases scenario data — bilingual (da/en), three kinds.

   Each department has exactly 3 scenarios:
     1. situation — Qorpera spots something and proposes a reactive action
     2. project   — Qorpera executes longer autonomous work with multiple
                    deliverables (often overnight)
     3. idea      — Qorpera notices a pattern and proposes an original idea
   ═══════════════════════════════════════════════════════════════════════ */

export type L = { da: string; en: string };

export type Priority = "high" | "critical";

export type ActionType =
  | "email"
  | "slack"
  | "document"
  | "calendar"
  | "jira"
  | "order";

export type DeliverableType =
  | "document"
  | "email"
  | "deck"
  | "sheet"
  | "code";

export interface ProposalAction {
  type: ActionType;
  label: L;
  content: L;
  via: L;
}

export interface SituationData {
  kind: "situation";
  signals: { sys: string; text: L }[];
  situation: { title: L; desc: L; priority?: Priority };
  proposal: { summary: L; actions: ProposalAction[] };
  result: { label: L; detail: L };
}

export interface ProjectData {
  kind: "project";
  brief: { title: L; desc: L; deadline: L };
  plan: { summary: L; steps: L[] };
  workLog: { time: string; system: string; action: L }[];
  deliverables: { type: DeliverableType; label: L; via: L }[];
  result: { label: L; detail: L };
}

export interface IdeaData {
  kind: "idea";
  observation: { summary: L; signals: { sys: string; text: L }[] };
  hypothesis: { title: L; body: L };
  concept: { title: L; body: L; examples?: L[] };
  proposal: { summary: L; actions: ProposalAction[] };
  result: { label: L; detail: L };
}

export type ScenarioData = SituationData | ProjectData | IdeaData;

export interface DeptScenario {
  id: string;
  heading: L;
  subtitle: L;
  data: ScenarioData;
}

/* ═══════════════════════════════════════════════════════════════════════
   SALG / SALES
   ═══════════════════════════════════════════════════════════════════════ */

const SALG: DeptScenario[] = [
  {
    id: "salg-overdue-invoice",
    heading: { da: "Forfalden faktura", en: "Overdue invoice" },
    subtitle: {
      da: "Top-kunde er stille — fornyelse om 60 dage",
      en: "Top customer is silent — renewal in 60 days",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "Stripe",
          text: {
            da: "Faktura #4071 — 14 dage forfalden. Beløb: 28.500 DKK.",
            en: "Invoice #4071 — 14 days overdue. Amount: 28,500 DKK.",
          },
        },
        {
          sys: "Gmail",
          text: {
            da: "2 automatiske påmindelser sendt (dag 3 og dag 10). Intet svar.",
            en: "2 automated reminders sent (day 3 and day 10). No reply.",
          },
        },
        {
          sys: "HubSpot",
          text: {
            da: "Acme ApS · Fornyelse om 60 dage · 342.000 DKK/år.",
            en: "Acme ApS · Renewal in 60 days · 342,000 DKK/year.",
          },
        },
      ],
      situation: {
        title: {
          da: "Faktura #4071 — forfalden, churn-risiko",
          en: "Invoice #4071 — overdue, churn risk",
        },
        desc: {
          da: "Top-15% kunde. Betalingshistorik: 11 af 12 til tiden. Playbook: personlig opfølgning før inddrivelse på kunder over 200k.",
          en: "Top-15% customer. Payment history: on time 11 of 12 times. Playbook: personal follow-up before collections for customers over 200k.",
        },
        priority: "high",
      },
      proposal: {
        summary: {
          da: "Personlig mail fra account manager",
          en: "Personal email from the account manager",
        },
        actions: [
          {
            type: "email",
            label: {
              da: "Re: Faktura #4071 — personlig opfølgning",
              en: "Re: Invoice #4071 — personal follow-up",
            },
            content: {
              da: "Hej Martin — jeg kan se, faktura #4071 stadig er åben. Ville lige høre, om der er noget, vi kan hjælpe med fra vores side?",
              en: "Hi Martin — I can see invoice #4071 is still open. Wanted to check whether there's anything we can help with from our side?",
            },
            via: {
              da: "Sofies Gmail → martin@acme.dk",
              en: "Sofie's Gmail → martin@acme.dk",
            },
          },
          {
            type: "calendar",
            label: {
              da: "Påmindelse til Sofie hvis intet svar på 3 dage",
              en: "Reminder for Sofie if no reply in 3 days",
            },
            content: {
              da: "Tjek svar og ring direkte hvis stadig stille.",
              en: "Check for reply and call directly if still silent.",
            },
            via: { da: "Google Calendar", en: "Google Calendar" },
          },
        ],
      },
      result: {
        label: {
          da: "Svar samme dag, møde booket",
          en: "Reply same day, meeting booked",
        },
        detail: {
          da: "Martin undskyldte — fakturaen var overset i en ferieperiode. Betalt dagen efter. Fornyelsen trygt i hus.",
          en: "Martin apologised — the invoice was missed during a holiday. Paid the next day. Renewal safely closed.",
        },
      },
    },
  },
  {
    id: "salg-competitor-intel",
    heading: {
      da: "Konkurrentanalyse på en weekend",
      en: "Competitor intel over a weekend",
    },
    subtitle: {
      da: "Salg — pris, positionering og pitch-materiale klar mandag",
      en: "Sales — pricing, positioning and pitch collateral ready Monday",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Kvartalsvis konkurrentopdatering",
          en: "Quarterly competitor update",
        },
        desc: {
          da: "Tre hovedkonkurrenter har opdateret hjemmeside og prisside siden januar. Salgsteamet skal vide, hvad der er nyt, og have opdateret pitch-deck og battlecards til mandagens kickoff.",
          en: "Three main competitors updated their websites and pricing pages since January. Sales needs to know what's new, with refreshed pitch deck and battlecards ready for Monday's kickoff.",
        },
        deadline: { da: "Mandag kl. 09:00", en: "Monday 09:00" },
      },
      plan: {
        summary: {
          da: "Saml, sammenlign, opsummér — pak i brugbart materiale",
          en: "Collect, compare, summarise — package into usable collateral",
        },
        steps: [
          {
            da: "Scrape konkurrenternes pris- og feature-sider og arkivér snapshots",
            en: "Scrape competitor pricing and feature pages, archive snapshots",
          },
          {
            da: "Diff mod forrige snapshot og flag ændringer",
            en: "Diff against the previous snapshot and flag changes",
          },
          {
            da: "Krydstjek med deres LinkedIn og presseudgivelser",
            en: "Cross-check with their LinkedIn and press releases",
          },
          {
            da: "Opdatér battlecards og pitch-deck med nye pointer",
            en: "Update battlecards and pitch deck with new talking points",
          },
          {
            da: "Læg alt i shared drive, DM salgschef",
            en: "Drop everything in shared drive, DM the sales lead",
          },
        ],
      },
      workLog: [
        {
          time: "22:14",
          system: "Web",
          action: {
            da: "Snapshots af 14 prissider og 22 feature-sider",
            en: "Snapshots of 14 pricing pages and 22 feature pages",
          },
        },
        {
          time: "23:41",
          system: "Diff",
          action: {
            da: "9 prisændringer og 4 nye features identificeret",
            en: "9 pricing changes and 4 new features identified",
          },
        },
        {
          time: "01:08",
          system: "LinkedIn",
          action: {
            da: "Krydstjek: 2 af 9 prisændringer bekræftet af pressemeddelelser",
            en: "Cross-check: 2 of 9 pricing changes confirmed by press releases",
          },
        },
        {
          time: "03:22",
          system: "Slides",
          action: {
            da: "Pitch-deck opdateret — 6 slides ændret, 2 nye",
            en: "Pitch deck updated — 6 slides revised, 2 new",
          },
        },
        {
          time: "05:47",
          system: "Drive",
          action: {
            da: "Battlecards v12 publiceret. DM sendt til Mads",
            en: "Battlecards v12 published. DM sent to Mads",
          },
        },
      ],
      deliverables: [
        {
          type: "deck",
          label: {
            da: "Pitch-deck Q2 — opdateret med konkurrent-deltaer",
            en: "Pitch deck Q2 — refreshed with competitor deltas",
          },
          via: { da: "Google Slides", en: "Google Slides" },
        },
        {
          type: "document",
          label: {
            da: "Battlecards v12 (3 konkurrenter)",
            en: "Battlecards v12 (3 competitors)",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
        {
          type: "sheet",
          label: {
            da: "Prisdelta-tracker — 9 ændringer over 90 dage",
            en: "Pricing delta tracker — 9 changes over 90 days",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "document",
          label: {
            da: "Executive summary — de 5 ting, salg skal kende",
            en: "Executive summary — the 5 things sales needs to know",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
      ],
      result: {
        label: {
          da: "Mandag kl. 09:00 — alt klart",
          en: "Monday 09:00 — all ready",
        },
        detail: {
          da: "Mads åbnede summary kl. 08:45. Kickoff kørte med nye battlecards. Første deal lukket onsdag refererede direkte til en af de nye pointer.",
          en: "Mads opened the summary at 08:45. Kickoff ran with fresh battlecards. First deal closed Wednesday cited one of the new talking points directly.",
        },
      },
    },
  },
  {
    id: "salg-crosssell-pattern",
    heading: {
      da: "Skjult krydssalgs-mønster",
      en: "Hidden cross-sell pattern",
    },
    subtitle: {
      da: "Salg — kunder, der køber modul B inden 90 dage, churner 60% mindre",
      en: "Sales — customers who buy module B within 90 days churn 60% less",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har kigget på 18 måneders kundedata på tværs af produkt og CRM — et mønster skiller sig ud.",
          en: "I've been looking at 18 months of customer data across product and CRM — one pattern stands out.",
        },
        signals: [
          {
            sys: "HubSpot",
            text: {
              da: "247 kunder købte kun modul A. Churn efter 12 måneder: 28%.",
              en: "247 customers bought module A only. 12-month churn: 28%.",
            },
          },
          {
            sys: "Produkt",
            text: {
              da: "91 kunder tilføjede modul B inden for 90 dage. Churn: 11%.",
              en: "91 customers added module B within 90 days. Churn: 11%.",
            },
          },
          {
            sys: "HubSpot",
            text: {
              da: "Ingen sælgere tilbyder modul B proaktivt — kun på forespørgsel.",
              en: "No reps offer module B proactively — only on request.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "Aktiv pitch af modul B i uge 2-8 kunne halvere churn",
          en: "Actively pitching module B in weeks 2-8 could halve churn",
        },
        body: {
          da: "Kunder, der adopterer modul B tidligt, får hurtigere tid-til-værdi. Vinduet er smalt (90 dage) — derefter matcher churn den lavere gruppe. Effekten ses på tværs af branche og størrelse.",
          en: "Customers who adopt module B early get faster time-to-value. The window is narrow (90 days) — after that, churn matches the lower group. Effect holds across industry and size.",
        },
      },
      concept: {
        title: {
          da: "Tidlig modul B-pitch som standard i onboarding",
          en: "Early module B pitch as onboarding default",
        },
        body: {
          da: "Tilføj en 20-minutters modul B-demo til standardonboardingen i uge 3. Account manager har scriptet pitch og 3 mini-cases pr. branche. Giv sælgeren 5% bonus på modul B-add-on i de første 90 dage.",
          en: "Add a 20-minute module B demo to standard onboarding in week 3. Account manager gets a scripted pitch and 3 mini-cases per industry. Pay the rep a 5% bonus on module B add-ons in the first 90 days.",
        },
        examples: [
          {
            da: "Pilot på 30 nye kunder i Q2 — sammenlignet med kontrolgruppe",
            en: "Pilot with 30 new customers in Q2 — compared against control group",
          },
          {
            da: "Estimeret gevinst: 8-12 færre churn/år ≈ 1,8 mio. DKK i ARR",
            en: "Estimated gain: 8-12 fewer churns/year ≈ 1.8M DKK in ARR",
          },
        ],
      },
      proposal: {
        summary: {
          da: "Kør pilot i Q2 med måling",
          en: "Run Q2 pilot with measurement",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "One-pager: Krydssalgs-pilot Q2",
              en: "One-pager: Cross-sell pilot Q2",
            },
            content: {
              da: "Hypotese, design, succeskriterier og estimeret ROI — klar til review hos salgschef og CFO.",
              en: "Hypothesis, design, success criteria and estimated ROI — ready for review with sales lead and CFO.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "slack",
            label: {
              da: "DM til salgschef med foreslået pilot",
              en: "DM to sales lead with proposed pilot",
            },
            content: {
              da: "Har fundet et mønster — tror jeg kan spare os ~1,8M i churn. One-pager i Docs. 15 min før fredag?",
              en: "Found a pattern — think we can save ~1.8M in churn. One-pager in Docs. 15 min before Friday?",
            },
            via: { da: "Slack DM", en: "Slack DM" },
          },
        ],
      },
      result: {
        label: {
          da: "Pilot godkendt, kører i Q2",
          en: "Pilot approved, running in Q2",
        },
        detail: {
          da: "Efter 6 uger: 21 af 28 pilotkunder har demo'et modul B. 9 har købt. Churn-signaler på pilotgruppen 40% lavere end kontrol.",
          en: "After 6 weeks: 21 of 28 pilot customers have seen the demo. 9 have purchased. Churn signals in the pilot group 40% lower than control.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   MARKETING
   ═══════════════════════════════════════════════════════════════════════ */

const MARKETING: DeptScenario[] = [
  {
    id: "marketing-underperforming-campaign",
    heading: {
      da: "Kampagne uden effekt",
      en: "Campaign without traction",
    },
    subtitle: {
      da: "Marketing — budget brænder, pipeline flytter sig ikke",
      en: "Marketing — budget burns, pipeline doesn't move",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "Google Ads",
          text: {
            da: "Kampagne \"Q2 Lead Gen\": 45.000 DKK spend, CTR 0,3%, 2 leads (mål: 25).",
            en: "Campaign \"Q2 Lead Gen\": 45,000 DKK spend, CTR 0.3%, 2 leads (target: 25).",
          },
        },
        {
          sys: "HubSpot",
          text: {
            da: "Ingen af de 2 leads er konverteret. Begge bouncede efter first touch.",
            en: "Neither of the 2 leads converted. Both bounced after first touch.",
          },
        },
        {
          sys: "LinkedIn Ads",
          text: {
            da: "Parallel LinkedIn-kampagne: 18 leads, CPL 3x bedre.",
            en: "Parallel LinkedIn campaign: 18 leads, CPL 3x better.",
          },
        },
      ],
      situation: {
        title: {
          da: "Q2 Lead Gen — spend-til-lead ratio 15x over benchmark",
          en: "Q2 Lead Gen — spend-to-lead ratio 15x over benchmark",
        },
        desc: {
          da: "Ingen pipeline-bevægelse efter 3 uger. LinkedIn-kampagnen leverer 3x bedre på samme ICP.",
          en: "No pipeline movement after 3 weeks. The LinkedIn campaign delivers 3x better on the same ICP.",
        },
        priority: "high",
      },
      proposal: {
        summary: {
          da: "Pausér Google Ads, flyt 27k til LinkedIn",
          en: "Pause Google Ads, move 27k to LinkedIn",
        },
        actions: [
          {
            type: "slack",
            label: {
              da: "#marketing — Pausering og realokering",
              en: "#marketing — Pause and reallocation",
            },
            content: {
              da: "Q2 Lead Gen har leveret 2 leads af 25 på 45k DKK. LinkedIn kører 3x bedre. Forslag: pausér og flyt 27k.",
              en: "Q2 Lead Gen delivered 2 leads of 25 on 45k DKK. LinkedIn running 3x better. Proposal: pause and move 27k.",
            },
            via: { da: "Slack #marketing", en: "Slack #marketing" },
          },
          {
            type: "document",
            label: {
              da: "Søgeords-diagnose — 3 termer med 0 leads",
              en: "Keyword diagnosis — 3 terms with 0 leads",
            },
            content: {
              da: "[term A] 89 kr/klik, 0 leads. [term B] 67 kr/klik, 0 leads. [term C] 54 kr/klik, 1 lead. Anbefaling: udeluk alle tre.",
              en: "[term A] 89/click, 0 leads. [term B] 67/click, 0 leads. [term C] 54/click, 1 lead. Recommendation: exclude all three.",
            },
            via: { da: "Google Sheets", en: "Google Sheets" },
          },
        ],
      },
      result: {
        label: {
          da: "Budget flyttet, CPL halveret",
          en: "Budget moved, CPL halved",
        },
        detail: {
          da: "Google Ads pauseret. LinkedIn fik 40% mere budget og genererede 18 nye leads på 2 uger.",
          en: "Google Ads paused. LinkedIn got 40% more budget and generated 18 new leads in 2 weeks.",
        },
      },
    },
  },
  {
    id: "marketing-localized-landing-pages",
    heading: {
      da: "12 byspecifikke landingssider på én nat",
      en: "12 city-specific landing pages in one night",
    },
    subtitle: {
      da: "Marketing — lokal SEO, oversættelse og A/B-opsætning",
      en: "Marketing — local SEO, translation, A/B setup",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Lokal kampagnelancering på 12 markeder",
          en: "Local campaign launch in 12 markets",
        },
        desc: {
          da: "Kampagne lanceres fredag kl. 12. Vi skal have 12 landingssider (DA/EN) med lokal case, byspecifikke søgeord og A/B-varianter. Indhold findes allerede, men ikke samlet per by.",
          en: "Campaign launches Friday at noon. We need 12 landing pages (DA/EN) with local case study, city-specific keywords, and A/B variants. Content exists but isn't assembled per city.",
        },
        deadline: { da: "Fredag kl. 08:00", en: "Friday 08:00" },
      },
      plan: {
        summary: {
          da: "Saml shell, tilføj lokal case, oversæt, A/B-varianter, QA",
          en: "Assemble shell, inject local case, translate, A/B variants, QA",
        },
        steps: [
          {
            da: "Generér by-shell fra eksisterende master-template",
            en: "Generate city shell from the existing master template",
          },
          {
            da: "Vælg lokal case fra CMS (én per by, matchet på branche)",
            en: "Pick a local case study from CMS (one per city, matched on industry)",
          },
          {
            da: "Byspecifikke meta-tags, H1 og breadcrumbs",
            en: "City-specific meta tags, H1, and breadcrumbs",
          },
          {
            da: "Oversæt DA→EN med brandterminologi",
            en: "Translate DA→EN with brand terminology",
          },
          {
            da: "Opsæt A/B-varianter (hero-claim A vs. B)",
            en: "Set up A/B variants (hero claim A vs. B)",
          },
          {
            da: "Kør visuel QA og Lighthouse — flag alt under 90",
            en: "Run visual QA and Lighthouse — flag anything below 90",
          },
        ],
      },
      workLog: [
        {
          time: "20:02",
          system: "CMS",
          action: {
            da: "12 by-shells genereret fra master-template",
            en: "12 city shells generated from master template",
          },
        },
        {
          time: "21:17",
          system: "CMS",
          action: {
            da: "Lokale cases matchet og indsat (1 per by)",
            en: "Local cases matched and inserted (1 per city)",
          },
        },
        {
          time: "23:41",
          system: "SEO",
          action: {
            da: "Byspecifikke meta, H1 og breadcrumbs sat",
            en: "City-specific meta, H1, and breadcrumbs set",
          },
        },
        {
          time: "02:14",
          system: "Translation",
          action: {
            da: "DA↔EN oversættelse færdig med brandtermer kontrolleret",
            en: "DA↔EN translation done with brand terms checked",
          },
        },
        {
          time: "04:33",
          system: "Optimizely",
          action: {
            da: "24 A/B-varianter opsat og verificeret",
            en: "24 A/B variants set up and verified",
          },
        },
        {
          time: "06:12",
          system: "Lighthouse",
          action: {
            da: "QA færdig — 11 sider ≥ 92, 1 side flaget (København, 87)",
            en: "QA complete — 11 pages ≥ 92, 1 page flagged (Copenhagen, 87)",
          },
        },
      ],
      deliverables: [
        {
          type: "code",
          label: {
            da: "12 landingssider, DA + EN, publiceret som draft",
            en: "12 landing pages, DA + EN, published as draft",
          },
          via: { da: "CMS", en: "CMS" },
        },
        {
          type: "document",
          label: {
            da: "QA-rapport + 1 side til manuel review",
            en: "QA report + 1 page for human review",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
        {
          type: "sheet",
          label: {
            da: "A/B-matrix og sporings-events",
            en: "A/B matrix and tracking events",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "email",
          label: {
            da: "Sammendrag og go-live-checkliste til marketingchef",
            en: "Summary and go-live checklist for marketing lead",
          },
          via: { da: "Gmail", en: "Gmail" },
        },
      ],
      result: {
        label: {
          da: "Lanceret fredag kl. 12 — alle 12 byer",
          en: "Launched Friday at noon — all 12 cities",
        },
        detail: {
          da: "Marketingchef læste rapport kl. 08:10, godkendte 11 af 12 sider, rettede hero på København selv. Første uges konvertering 38% over forrige lokale kampagne.",
          en: "Marketing lead read the report at 08:10, approved 11 of 12 pages, fixed the Copenhagen hero herself. First-week conversion 38% above the previous local campaign.",
        },
      },
    },
  },
  {
    id: "marketing-content-from-support",
    heading: {
      da: "Supporttranskripter afslører content-hul",
      en: "Support transcripts reveal content gap",
    },
    subtitle: {
      da: "Marketing — spørgsmålet kunderne googler, men vi ikke svarer på",
      en: "Marketing — the question customers Google but we don't answer",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har læst 6 måneders support-samtaler og sammenholdt med søgedata. Én tema kommer igen — og vi har ingen artikel, der svarer.",
          en: "I've read 6 months of support conversations and cross-referenced with search data. One theme comes up repeatedly — and we have no article that answers it.",
        },
        signals: [
          {
            sys: "Zendesk",
            text: {
              da: "142 tickets har varianter af \"hvordan integreres X med Y\" — 8% af alle tickets.",
              en: "142 tickets contain variants of \"how to integrate X with Y\" — 8% of all tickets.",
            },
          },
          {
            sys: "Search Console",
            text: {
              da: "\"X Y integration\" har 2.400 søgninger/mdr. Vi rangerer ikke på side 1.",
              en: "\"X Y integration\" has 2,400 searches/month. We don't rank on page 1.",
            },
          },
          {
            sys: "Konkurrent",
            text: {
              da: "Konkurrenten har en tynd artikel på pos. 3. Ingen kodeeksempler.",
              en: "A competitor has a thin article at position 3. No code examples.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "En grundig integrationsguide kan aflaste support og fange kvalificeret trafik",
          en: "A thorough integration guide could offload support and capture qualified traffic",
        },
        body: {
          da: "Hvis guiden løser problemet for halvdelen af søgerne, sparer vi ~6 support-timer/uge og får ~80 nye kvalificerede besøg/mdr. Konverteringsraten på integrationstrafik er historisk 2,4x.",
          en: "If the guide solves the problem for half the searchers, we save ~6 support hours/week and gain ~80 new qualified visits/month. Integration traffic has historically converted at 2.4x.",
        },
      },
      concept: {
        title: {
          da: "\"X-med-Y på 20 minutter\" — step-by-step med ægte kode",
          en: "\"X-with-Y in 20 minutes\" — step-by-step with real code",
        },
        body: {
          da: "Færdig guide med kodeeksempler til begge populære stacks, screenshots og en fejlsøgnings-sektion baseret direkte på de 142 support-sager. Support linker til den automatisk, næste gang nogen spørger.",
          en: "Complete guide with code samples for both popular stacks, screenshots, and a troubleshooting section drawn directly from those 142 support tickets. Support auto-links to it next time someone asks.",
        },
      },
      proposal: {
        summary: {
          da: "Skriv guide, mål effekt over 90 dage",
          en: "Write the guide, measure over 90 days",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "Outline — integrationsguide X med Y",
              en: "Outline — X with Y integration guide",
            },
            content: {
              da: "Sektioner, kodeeksempler, 8 typiske fejl (fra tickets), intern linkstruktur. Klar til content-teamet.",
              en: "Sections, code examples, 8 common errors (from tickets), internal link structure. Ready for the content team.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "slack",
            label: {
              da: "#marketing — Forslag: integrationsguide",
              en: "#marketing — Proposal: integration guide",
            },
            content: {
              da: "Fandt et hul med ~2.400 søgninger/mdr og 142 tickets. Outline i Docs. Næste content-sprint?",
              en: "Found a gap with ~2,400 searches/month and 142 tickets. Outline in Docs. Next content sprint?",
            },
            via: { da: "Slack #marketing", en: "Slack #marketing" },
          },
        ],
      },
      result: {
        label: {
          da: "Guide publiceret, rangerer pos. 2 efter 8 uger",
          en: "Guide published, ranking position 2 after 8 weeks",
        },
        detail: {
          da: "Support-volumen på emnet faldet 62%. Organisk trafik fra guiden: 1.900 besøg/mdr. 14 kvalificerede trials sporet tilbage til den.",
          en: "Support volume on the topic dropped 62%. Organic traffic from the guide: 1,900 visits/month. 14 qualified trials traced back to it.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   ØKONOMI / FINANCE
   ═══════════════════════════════════════════════════════════════════════ */

const ØKONOMI: DeptScenario[] = [
  {
    id: "okonomi-duplicate-payment",
    heading: { da: "Duplikatbetaling", en: "Duplicate payment" },
    subtitle: {
      da: "Økonomi — samme faktura betalt to gange",
      en: "Finance — same invoice paid twice",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "e-conomic",
          text: {
            da: "Faktura #8892 fra Vendor Nordic — betalt 14/2 og 21/2. Beløb: 47.500 DKK begge gange.",
            en: "Invoice #8892 from Vendor Nordic — paid 14/2 and 21/2. Amount: 47,500 DKK each time.",
          },
        },
        {
          sys: "Bank",
          text: {
            da: "To transaktioner matcher samme referencenummer. Ingen kreditnota modtaget.",
            en: "Two transactions match the same reference number. No credit note received.",
          },
        },
      ],
      situation: {
        title: {
          da: "Duplikatbetaling — #8892 betalt to gange",
          en: "Duplicate payment — #8892 paid twice",
        },
        desc: {
          da: "Samme faktura betalt med 7 dages mellemrum. Leverandøren har ikke kontaktet jer. 47.500 DKK bundet uden grund.",
          en: "Same invoice paid 7 days apart. Vendor has not reached out. 47,500 DKK tied up for no reason.",
        },
        priority: "high",
      },
      proposal: {
        summary: {
          da: "Kræv kreditnota og luk hullet i flowet",
          en: "Request credit note and close the flow gap",
        },
        actions: [
          {
            type: "email",
            label: {
              da: "Tilbagebetalingsanmodning — #8892",
              en: "Refund request — #8892",
            },
            content: {
              da: "Kære Vendor Nordic — faktura #8892 er betalt dobbelt. Vedlagt dokumentation. Venligst kreditnota eller tilbagebetaling inden 10 hverdage.",
              en: "Dear Vendor Nordic — invoice #8892 was paid twice. Documentation attached. Please issue a credit note or refund within 10 business days.",
            },
            via: { da: "Gmail til Vendor Nordic", en: "Gmail to Vendor Nordic" },
          },
          {
            type: "jira",
            label: {
              da: "FIN-312 — Duplikat-tjek i betalingsflow",
              en: "FIN-312 — Duplicate check in payment flow",
            },
            content: {
              da: "Ny regel: flag hvis samme fakturanummer, beløb og leverandør betales inden for 30 dage.",
              en: "New rule: flag if same invoice number, amount, and vendor paid within 30 days.",
            },
            via: { da: "Jira · Finans-backlog", en: "Jira · Finance backlog" },
          },
        ],
      },
      result: {
        label: {
          da: "Kreditnota modtaget, kontrol indført",
          en: "Credit note received, control in place",
        },
        detail: {
          da: "Vendor Nordic krediterede 47.500 DKK inden for 5 dage. Duplikat-tjek deployet samme uge.",
          en: "Vendor Nordic credited 47,500 DKK within 5 days. Duplicate check deployed the same week.",
        },
      },
    },
  },
  {
    id: "okonomi-month-end-close",
    heading: {
      da: "Månedsafslutning natten over",
      en: "Month-end close overnight",
    },
    subtitle: {
      da: "Økonomi — afstemninger, variance-analyse og kommentarer klar kl. 8",
      en: "Finance — reconciliations, variance analysis, and commentary ready by 8am",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Forberedelse til månedsafslutning",
          en: "Month-end close preparation",
        },
        desc: {
          da: "CFO præsenterer for bestyrelsen fredag kl. 10. Hun skal have afstemte tal, variance-analyse mod budget og et første udkast til ledelsesrapport med kommentarer. Historisk tager det en fuld dag for to personer.",
          en: "CFO presents to the board Friday at 10am. She needs reconciled numbers, variance analysis against budget, and a first draft of the management report with commentary. Historically a full day's work for two people.",
        },
        deadline: { da: "Torsdag kl. 08:00", en: "Thursday 08:00" },
      },
      plan: {
        summary: {
          da: "Afstem, analysér, skriv kommentarer, saml i rapportskabelon",
          en: "Reconcile, analyse, draft commentary, assemble in report template",
        },
        steps: [
          {
            da: "Afstem bank, debitor og kreditor mod e-conomic",
            en: "Reconcile bank, AR, and AP against e-conomic",
          },
          {
            da: "Generér variance-analyse per afdeling vs. budget og forrige måned",
            en: "Generate variance analysis per department vs. budget and prior month",
          },
          {
            da: "Flag alle afvigelser > 10% eller > 50k DKK",
            en: "Flag all variances > 10% or > 50k DKK",
          },
          {
            da: "Skriv første udkast til kommentarer per KPI",
            en: "Draft first-pass commentary per KPI",
          },
          {
            da: "Saml i bestyrelsesskabelon og lav checkliste til CFO",
            en: "Assemble in the board template and build a CFO review checklist",
          },
        ],
      },
      workLog: [
        {
          time: "21:48",
          system: "Bank",
          action: {
            da: "Bank afstemt — 0 afvigelser over 500 DKK",
            en: "Bank reconciled — 0 variances over 500 DKK",
          },
        },
        {
          time: "23:02",
          system: "e-conomic",
          action: {
            da: "Debitor og kreditor afstemt, 3 uklare poster flaget",
            en: "AR and AP reconciled, 3 unclear items flagged",
          },
        },
        {
          time: "00:55",
          system: "Variance",
          action: {
            da: "Variance kørt — 11 afdelinger, 4 med afvigelse > 10%",
            en: "Variance run — 11 departments, 4 with variance > 10%",
          },
        },
        {
          time: "02:37",
          system: "Wiki",
          action: {
            da: "Kommentarer udkastet — hentet historiske årsager fra tidligere rapporter",
            en: "Commentary drafted — pulled historic reasons from prior reports",
          },
        },
        {
          time: "05:12",
          system: "Slides",
          action: {
            da: "Bestyrelsesrapport v1 færdig — 14 slides + bilag",
            en: "Board report v1 done — 14 slides + appendix",
          },
        },
      ],
      deliverables: [
        {
          type: "sheet",
          label: {
            da: "Afstemningspakke (bank, AR, AP)",
            en: "Reconciliation pack (bank, AR, AP)",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "sheet",
          label: {
            da: "Variance-analyse per afdeling",
            en: "Variance analysis per department",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "deck",
          label: {
            da: "Bestyrelsesrapport — udkast v1",
            en: "Board report — draft v1",
          },
          via: { da: "Google Slides", en: "Google Slides" },
        },
        {
          type: "document",
          label: {
            da: "CFO review-checkliste (3 flaggede poster)",
            en: "CFO review checklist (3 flagged items)",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
      ],
      result: {
        label: {
          da: "CFO review-tid reduceret fra 8 til 2 timer",
          en: "CFO review time cut from 8 hours to 2",
        },
        detail: {
          da: "CFO åbnede pakken kl. 08:15, kørte gennem checklisten inden frokost, rettede kommentarer og godkendte. Bestyrelsen fik rapport fredag kl. 09:30.",
          en: "CFO opened the pack at 08:15, worked through the checklist before lunch, edited commentary, and approved. Board received the report Friday at 09:30.",
        },
      },
    },
  },
  {
    id: "okonomi-approval-delegation",
    heading: {
      da: "Godkendelsesflaskehals hos CFO",
      en: "Approval bottleneck at the CFO",
    },
    subtitle: {
      da: "Økonomi — mønsteret, ingen så: 73% af forsinkelserne er småbeløb",
      en: "Finance — the unseen pattern: 73% of delays are small amounts",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har analyseret 6 måneders godkendelseskø. CFO bruger lige meget tid på 5k og 500k DKK — og småbeløbene står for størstedelen af ventetiden.",
          en: "I analysed 6 months of the approval queue. The CFO spends equal time on 5k and 500k DKK — and the small amounts account for most of the waiting.",
        },
        signals: [
          {
            sys: "Jira",
            text: {
              da: "421 godkendelser på 6 måneder. 310 var under 25k DKK. Ingen blev afvist.",
              en: "421 approvals in 6 months. 310 were under 25k DKK. None were rejected.",
            },
          },
          {
            sys: "Jira",
            text: {
              da: "Gennemsnitlig ventetid: 4,2 dage. 73% af total ventetid lå på småbeløb.",
              en: "Average wait: 4.2 days. 73% of total wait time was on small amounts.",
            },
          },
          {
            sys: "Kalender",
            text: {
              da: "CFO har ~7 timer/uge i administrativ godkendelse — ofte uden for arbejdstid.",
              en: "CFO spends ~7 hours/week on admin approvals — often outside working hours.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "Delegationstærskel på 25k DKK kunne frigøre en arbejdsdag om ugen",
          en: "A 25k DKK delegation threshold could free up a workday per week",
        },
        body: {
          da: "Ingen af de 310 småbeløb blev afvist de seneste 6 måneder. Hvis afdelingsledere kunne godkende op til 25k med efterrevision, forsvinder 73% af ventetiden — og CFO får tid til rigtige beslutninger.",
          en: "None of the 310 small amounts were rejected over the past 6 months. If department leads could approve up to 25k with post-hoc review, 73% of wait time vanishes — and the CFO gets time for real decisions.",
        },
      },
      concept: {
        title: {
          da: "Delegation med månedligt stikprøverevision",
          en: "Delegation with monthly sampling review",
        },
        body: {
          da: "Afdelingsledere godkender under 25k. Jeg vælger 20 tilfældige hver måned, bygger overblik og flagger mønstre til CFO. Policy-ændring tager 1 dag; opsætning tager 2 timer.",
          en: "Department leads approve under 25k. I pick 20 random each month, build an overview, and flag patterns to the CFO. Policy change takes 1 day; setup takes 2 hours.",
        },
      },
      proposal: {
        summary: {
          da: "Forslag og pilot på 1 kvartal",
          en: "Proposal and 1-quarter pilot",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "Memo til CFO: Delegationstærskel 25k",
              en: "Memo to CFO: 25k delegation threshold",
            },
            content: {
              da: "Analyse, foreslået policy, kontrolmekanisme og forventet frigjort tid. Klar til 1:1.",
              en: "Analysis, proposed policy, control mechanism, and expected time saved. Ready for 1:1.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "calendar",
            label: {
              da: "1:1 med CFO — 30 min",
              en: "1:1 with CFO — 30 min",
            },
            content: {
              da: "Gennemgang af data og beslutning om pilot.",
              en: "Walk through the data and decide on the pilot.",
            },
            via: { da: "Google Calendar", en: "Google Calendar" },
          },
        ],
      },
      result: {
        label: {
          da: "Pilot godkendt og rullet ud",
          en: "Pilot approved and rolled out",
        },
        detail: {
          da: "Efter 90 dage: ventetid på alle godkendelser faldt 68%. CFO fik 5 timer/uge tilbage. Én af stikprøverne afslørede dubletkøb — rettet samme uge.",
          en: "After 90 days: wait time across all approvals dropped 68%. CFO got 5 hours/week back. One sample spot caught a duplicate purchase — fixed the same week.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   DRIFT / OPERATIONS
   ═══════════════════════════════════════════════════════════════════════ */

const DRIFT: DeptScenario[] = [
  {
    id: "drift-approval-backlog",
    heading: { da: "Godkendelseskø vokser", en: "Approval queue growing" },
    subtitle: {
      da: "Drift — CFO rejser, 23 tickets venter, 8 tidskritiske",
      en: "Ops — CFO travelling, 23 tickets waiting, 8 time-critical",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "Jira",
          text: {
            da: "Godkendelseskø: 23 tickets i \"Awaiting Approval\". Gennemsnitlig ventetid: 4,2 dage.",
            en: "Approval queue: 23 tickets in \"Awaiting Approval\". Average wait: 4.2 days.",
          },
        },
        {
          sys: "Kalender",
          text: {
            da: "Godkender (CFO) har ingen ledige slots denne uge. Rejse næste uge.",
            en: "Approver (CFO) has no open slots this week. Travelling next week.",
          },
        },
      ],
      situation: {
        title: {
          da: "Flaskehals — CFO utilgængelig i 10 dage",
          en: "Bottleneck — CFO unavailable for 10 days",
        },
        desc: {
          da: "23 ventende godkendelser. 8 er tidskritiske (deadline inden fredag). Samlet værdi: 890k DKK.",
          en: "23 pending approvals. 8 are time-critical (deadline by Friday). Total value: 890k DKK.",
        },
        priority: "critical",
      },
      proposal: {
        summary: {
          da: "Midlertidig delegation til COO under 50k",
          en: "Temporary delegation to COO under 50k",
        },
        actions: [
          {
            type: "email",
            label: {
              da: "Godkendelseskø — 23 ventende, 8 tidskritiske",
              en: "Approval queue — 23 pending, 8 time-critical",
            },
            content: {
              da: "Hej Thomas — 23 tickets venter. Foreslår COO godkender alt under 50k mens du er væk. De resterende kan du godkende via mobil — overblik vedhæftet.",
              en: "Hi Thomas — 23 tickets waiting. Suggest COO approves anything under 50k while you're away. You can approve the rest via mobile — overview attached.",
            },
            via: { da: "Gmail til CFO", en: "Gmail to CFO" },
          },
          {
            type: "slack",
            label: {
              da: "DM til COO — midlertidig godkender",
              en: "DM to COO — temporary approver",
            },
            content: {
              da: "Hej Louise — Thomas er væk i 10 dage. Du er foreslået som midlertidig godkender under 50k. 8 kritiske tickets venter — link i tråden.",
              en: "Hi Louise — Thomas is away for 10 days. You're proposed as temporary approver under 50k. 8 critical tickets waiting — link in thread.",
            },
            via: { da: "Slack DM", en: "Slack DM" },
          },
        ],
      },
      result: {
        label: {
          da: "Kø fra 23 til 5 på 2 dage",
          en: "Queue from 23 to 5 in 2 days",
        },
        detail: {
          da: "8 kritiske godkendt af COO. 10 af CFO via mobil. Gennemsnitlig ventetid faldt til 1 dag.",
          en: "8 critical approved by COO. 10 by CFO via mobile. Average wait fell to 1 day.",
        },
      },
    },
  },
  {
    id: "drift-sop-refresh",
    heading: { da: "SOP-opdatering efter ERP-skift", en: "SOP refresh after ERP migration" },
    subtitle: {
      da: "Drift — 34 procedurer opdateret natten over",
      en: "Ops — 34 procedures updated overnight",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Alle SOPs skal matche ny ERP",
          en: "All SOPs need to match the new ERP",
        },
        desc: {
          da: "ERP-migrationen gik live kl. 18 fredag. 34 standard-procedurer refererer til den gamle grænseflade, menuer og feltnavne. Teamet møder ind mandag kl. 08 og skal have opdaterede dokumenter.",
          en: "ERP migration went live Friday 18:00. 34 standard procedures reference the old interface, menus, and field names. Team comes in Monday 08:00 and needs updated docs.",
        },
        deadline: { da: "Mandag kl. 08:00", en: "Monday 08:00" },
      },
      plan: {
        summary: {
          da: "Map, opdatér, verificér — flag det, et menneske skal se",
          en: "Map, update, verify — flag what a human needs to see",
        },
        steps: [
          {
            da: "Map alle referencer til gamle ERP-skærme og felter",
            en: "Map all references to old ERP screens and fields",
          },
          {
            da: "Find tilsvarende i ny ERP (screenshot + feltsti)",
            en: "Find the equivalent in the new ERP (screenshot + field path)",
          },
          {
            da: "Opdatér tekst og screenshots i hver SOP",
            en: "Update prose and screenshots in each SOP",
          },
          {
            da: "Flag SOPs hvor selve processen ændres (ikke kun UI)",
            en: "Flag SOPs where the process itself changes (not just UI)",
          },
          {
            da: "Publish som markdown-drafts, link i wiki, DM driftschef",
            en: "Publish as markdown drafts, link in wiki, DM ops lead",
          },
        ],
      },
      workLog: [
        {
          time: "19:34",
          system: "ERP",
          action: {
            da: "Scrapet 34 SOPs og udtrukket 218 skærm-/felt-referencer",
            en: "Scraped 34 SOPs and extracted 218 screen/field references",
          },
        },
        {
          time: "21:52",
          system: "ERP",
          action: {
            da: "Mappet 214 af 218 automatisk. 4 krævede manuel inspektion",
            en: "Mapped 214 of 218 automatically. 4 needed manual inspection",
          },
        },
        {
          time: "00:11",
          system: "Wiki",
          action: {
            da: "28 SOPs opdateret med nye screenshots og feltstier",
            en: "28 SOPs updated with new screenshots and field paths",
          },
        },
        {
          time: "02:40",
          system: "Wiki",
          action: {
            da: "Alle 34 SOPs færdige. 4 flaget: proces ændret, ikke kun UI",
            en: "All 34 SOPs done. 4 flagged: process changed, not just UI",
          },
        },
        {
          time: "05:02",
          system: "Slack",
          action: {
            da: "DM til driftschef med link og de 4 flaggede",
            en: "DM to ops lead with link and the 4 flagged",
          },
        },
      ],
      deliverables: [
        {
          type: "document",
          label: {
            da: "34 opdaterede SOPs i wikien",
            en: "34 updated SOPs in the wiki",
          },
          via: { da: "Notion", en: "Notion" },
        },
        {
          type: "document",
          label: {
            da: "Ændringslog — hvad blev rettet og hvorfor",
            en: "Change log — what was changed and why",
          },
          via: { da: "Notion", en: "Notion" },
        },
        {
          type: "document",
          label: {
            da: "Review-kø — 4 SOPs til driftschef",
            en: "Review queue — 4 SOPs for ops lead",
          },
          via: { da: "Notion", en: "Notion" },
        },
      ],
      result: {
        label: {
          da: "Teamet startede mandag uden blokker",
          en: "Team started Monday without blockers",
        },
        detail: {
          da: "Driftschefen gennemgik de 4 flaggede SOPs inden kl. 10 og rettede to selv. Support-tickets om ERP-ændringer var den første uge 20% under normal volumen.",
          en: "Ops lead reviewed the 4 flagged SOPs by 10:00 and fixed two herself. Support tickets about the ERP change ran 20% below normal volume the first week.",
        },
      },
    },
  },
  {
    id: "drift-supplier-consolidation",
    heading: {
      da: "Samlede forsendelser reducerer fragt",
      en: "Consolidated shipments cut freight",
    },
    subtitle: {
      da: "Drift — 3 små leverandører, samme postnummer, samme uge",
      en: "Ops — 3 small suppliers, same zip code, same week",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har lagt forsendelsesdata ned på postnummer-niveau. Vi bestiller ofte fra naboleverandører i samme uge — og betaler fragt per leverandør.",
          en: "I've broken shipping data down by zip code. We often order from neighbouring suppliers in the same week — and pay freight per supplier.",
        },
        signals: [
          {
            sys: "ERP",
            text: {
              da: "3 leverandører i 7470-området leverer hver fredag. Samlet fragt: 142k/år.",
              en: "3 suppliers in the 7470 area deliver every Friday. Combined freight: 142k/year.",
            },
          },
          {
            sys: "ERP",
            text: {
              da: "Gennemsnitlig ordreværdi < 3.000 DKK — under fribeløbsgrænserne.",
              en: "Average order value < 3,000 DKK — below free-shipping thresholds.",
            },
          },
          {
            sys: "Dokumenter",
            text: {
              da: "To af de tre har partnerskab med samme fragtmand.",
              en: "Two of the three share a freight partner.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "Konsolideret ugentlig henting kunne spare ~90k/år",
          en: "Consolidated weekly pickup could save ~90k/year",
        },
        body: {
          da: "Hvis vi konsoliderer til én ugentlig henting på tværs af de 3 leverandører, spares ~62% af fragtomkostningerne. Rammer ikke leveringstid — alle leverer stadig fredag.",
          en: "Consolidating to a single weekly pickup across the 3 suppliers saves ~62% of freight cost. Doesn't hit lead time — all still deliver Friday.",
        },
      },
      concept: {
        title: {
          da: "\"Fællesrute fredag\" — én fragtmand samler fra 3 leverandører",
          en: "\"Friday shared route\" — one carrier collects from 3 suppliers",
        },
        body: {
          da: "Indkøbsansvarlig koordinerer ugentlig bookning. Leverandørerne kender allerede vognmanden. Estimeret besparelse: 88k-94k DKK/år. Setup: 2 uger.",
          en: "Procurement coordinates a weekly booking. Suppliers already know the carrier. Estimated saving: 88-94k DKK/year. Setup: 2 weeks.",
        },
      },
      proposal: {
        summary: {
          da: "Pilot i 6 uger, målt på fragt og forsinkelser",
          en: "6-week pilot, measured on freight and delays",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "Forslag: Fællesrute fredag",
              en: "Proposal: Friday shared route",
            },
            content: {
              da: "Ruteplan, kontaktpersoner, forventet besparelse og pilot-mål.",
              en: "Route plan, contacts, expected saving, and pilot metrics.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "email",
            label: {
              da: "Forespørgsel til 3 leverandører",
              en: "Request to 3 suppliers",
            },
            content: {
              da: "Vi overvejer at konsolidere ugentlig henting. Kan I rumme det?",
              en: "We're considering consolidating weekly pickup. Can you accommodate?",
            },
            via: { da: "Gmail", en: "Gmail" },
          },
        ],
      },
      result: {
        label: {
          da: "Pilot kørte 6 uger — 89k/år bekræftet",
          en: "Pilot ran 6 weeks — 89k/year confirmed",
        },
        detail: {
          da: "Alle 3 leverandører accepterede. Leveringstid uændret. Rulles nu ud til 4 andre klynger.",
          en: "All 3 suppliers agreed. Lead time unchanged. Rolling out to 4 other clusters.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   HR
   ═══════════════════════════════════════════════════════════════════════ */

const HR: DeptScenario[] = [
  {
    id: "hr-quiet-quitting",
    heading: { da: "Stille opsigelse-signal", en: "Quiet quitting signal" },
    subtitle: {
      da: "HR — senior udvikler er på vej ud",
      en: "HR — senior developer heading for the door",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "BambooHR",
          text: {
            da: "3 sygedage de seneste 4 uger (normalt: 0-1). Ingen planlagt ferie.",
            en: "3 sick days in the past 4 weeks (normally 0-1). No holiday planned.",
          },
        },
        {
          sys: "Slack",
          text: {
            da: "Aktivitet faldet 50%. Ingen beskeder i teamkanaler i 2 uger.",
            en: "Activity down 50%. No messages in team channels for 2 weeks.",
          },
        },
        {
          sys: "Kalender",
          text: {
            da: "Aflyste 3 team-møder i træk. LinkedIn-profil opdateret i går.",
            en: "Cancelled 3 team meetings in a row. LinkedIn profile updated yesterday.",
          },
        },
      ],
      situation: {
        title: {
          da: "Stille opsigelse — Sarah M., Senior Developer",
          en: "Quiet quitting — Sarah M., Senior Developer",
        },
        desc: {
          da: "Markant engagement-fald over 4 uger. LinkedIn-opdatering tyder på jobsøgning.",
          en: "Marked drop in engagement over 4 weeks. LinkedIn update suggests job search.",
        },
        priority: "high",
      },
      proposal: {
        summary: {
          da: "Uformel 1:1 fra nærmeste leder",
          en: "Informal 1:1 from the line manager",
        },
        actions: [
          {
            type: "slack",
            label: {
              da: "DM til Henrik (teamleder)",
              en: "DM to Henrik (team lead)",
            },
            content: {
              da: "Har registreret engagement-fald hos Sarah M. En uformel 1:1 snart ville være godt. Talking points ligger i din kalender.",
              en: "Noticed a drop in engagement from Sarah M. An informal 1:1 soon would be good. Talking points are in your calendar.",
            },
            via: { da: "Slack DM", en: "Slack DM" },
          },
          {
            type: "calendar",
            label: {
              da: "1:1 Henrik ↔ Sarah — uformel check-in",
              en: "1:1 Henrik ↔ Sarah — informal check-in",
            },
            content: {
              da: "Torsdag kl. 15. Emner: udvikling, trivsel, karrierevej.",
              en: "Thursday 15:00. Topics: growth, wellbeing, career path.",
            },
            via: { da: "Google Calendar", en: "Google Calendar" },
          },
        ],
      },
      result: {
        label: {
          da: "Samtale afholdt, medarbejder fastholdt",
          en: "Conversation held, employee retained",
        },
        detail: {
          da: "Sarah var frustreret over manglende udviklingsmuligheder. Ny rolle-plan aftalt. LinkedIn-opdateringen var til netværksformål.",
          en: "Sarah was frustrated by lack of growth. A new role plan was agreed. The LinkedIn update was for networking.",
        },
      },
    },
  },
  {
    id: "hr-onboarding-plan",
    heading: { da: "3 nye starter mandag", en: "3 new hires start Monday" },
    subtitle: {
      da: "HR — første-uge plan på tværs af 6 stakeholders",
      en: "HR — first-week plan across 6 stakeholders",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Onboarding for 3 roller på tværs af funktioner",
          en: "Onboarding for 3 roles across functions",
        },
        desc: {
          da: "En designer, en revenue ops og en kundesupport starter mandag. Hver har sin leder, sin buddy og forskellige systemer, adgange og træning. Alt skal være klart fredag aften.",
          en: "A designer, a revenue ops, and a customer support rep start Monday. Each has a different manager, buddy, and set of systems, access, and training. Everything must be ready by Friday evening.",
        },
        deadline: { da: "Fredag kl. 18", en: "Friday 18:00" },
      },
      plan: {
        summary: {
          da: "Udstyr, adgang, planlægning og læsemateriale — per rolle",
          en: "Equipment, access, scheduling, and reading — per role",
        },
        steps: [
          {
            da: "Bestil hardware og velkomstpakke",
            en: "Order hardware and welcome kit",
          },
          {
            da: "Opret konti og tildel adgange per rolle",
            en: "Create accounts and assign access per role",
          },
          {
            da: "Book introduktionsmøder (leder, buddy, HR, IT, compliance, CEO lunch)",
            en: "Book intro meetings (manager, buddy, HR, IT, compliance, CEO lunch)",
          },
          {
            da: "Saml rolle-specifik læsepakke fra wikien",
            en: "Assemble a role-specific reading pack from the wiki",
          },
          {
            da: "Skriv personlig velkomstmail fra CEO til hver ny",
            en: "Draft a personal welcome email from the CEO to each new hire",
          },
        ],
      },
      workLog: [
        {
          time: "18:24",
          system: "Shop",
          action: {
            da: "MacBook + perifært udstyr bestilt til alle 3 — levering tirsdag",
            en: "MacBook + peripherals ordered for all 3 — delivery Tuesday",
          },
        },
        {
          time: "20:15",
          system: "Google Workspace",
          action: {
            da: "Konti og adgange klar — rolle-specifikke tilladelser sat",
            en: "Accounts and access ready — role-specific permissions set",
          },
        },
        {
          time: "22:01",
          system: "Kalender",
          action: {
            da: "17 introduktionsmøder booket på tværs af 6 stakeholders",
            en: "17 intro meetings booked across 6 stakeholders",
          },
        },
        {
          time: "00:42",
          system: "Wiki",
          action: {
            da: "Læsepakker samlet — 12 dokumenter pr. rolle, kategoriseret",
            en: "Reading packs assembled — 12 docs per role, categorised",
          },
        },
        {
          time: "02:18",
          system: "Docs",
          action: {
            da: "3 CEO-velkomstmails udkastet i hans stil",
            en: "3 CEO welcome emails drafted in his voice",
          },
        },
      ],
      deliverables: [
        {
          type: "document",
          label: {
            da: "Onboarding-plan pr. person (3 PDF'er)",
            en: "Onboarding plan per person (3 PDFs)",
          },
          via: { da: "Notion", en: "Notion" },
        },
        {
          type: "email",
          label: {
            da: "Velkomstmails til CEO-godkendelse",
            en: "Welcome emails for CEO approval",
          },
          via: { da: "Gmail drafts", en: "Gmail drafts" },
        },
        {
          type: "sheet",
          label: {
            da: "Checkliste — IT, adgang, udstyr, møder",
            en: "Checklist — IT, access, equipment, meetings",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "document",
          label: {
            da: "Rolle-specifikke læsepakker",
            en: "Role-specific reading packs",
          },
          via: { da: "Notion", en: "Notion" },
        },
      ],
      result: {
        label: {
          da: "Alle 3 mødte ind mandag med fuld adgang",
          en: "All 3 arrived Monday with full access",
        },
        detail: {
          da: "Laptops på skrivebordet, konti virkede, kalender fyldt. CEO sendte personlige mails uden redigering. Alle 3 afleverede en positiv uge-1-note.",
          en: "Laptops on the desk, accounts worked, calendars full. CEO sent the personal emails without edits. All 3 filed a positive week-1 note.",
        },
      },
    },
  },
  {
    id: "hr-skills-mobility",
    heading: {
      da: "Skjult intern talentbank",
      en: "Hidden internal talent pool",
    },
    subtitle: {
      da: "HR — 14 medarbejdere har færdigheder, deres job ikke bruger",
      en: "HR — 14 employees have skills their roles don't use",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har krydset CVs, Slack-bios, interne projektbidrag og træningshistorik. 14 medarbejdere har dokumenterede færdigheder, som deres nuværende rolle ikke udnytter.",
          en: "I cross-referenced CVs, Slack bios, internal project contributions, and training history. 14 employees have documented skills their current role doesn't use.",
        },
        signals: [
          {
            sys: "HRIS",
            text: {
              da: "4 har databaggrund men sidder i ikke-tekniske roller.",
              en: "4 have data backgrounds but sit in non-technical roles.",
            },
          },
          {
            sys: "Slack",
            text: {
              da: "3 har offentliggjort AI-projekter i personlige kanaler.",
              en: "3 have published AI projects in personal channels.",
            },
          },
          {
            sys: "Jobopslag",
            text: {
              da: "Vi søger eksternt efter 2 roller, hvor interne har match.",
              en: "We're hiring externally for 2 roles where internal matches exist.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "Intern mobilitet kan dække 30-40% af nye roller",
          en: "Internal mobility could fill 30-40% of new roles",
        },
        body: {
          da: "Hvis vi systematisk matcher interne færdigheder mod åbne roller, undgår vi 4-6 eksterne ansættelser/år. Rekrutteringsomkostning per rolle: ~180k DKK.",
          en: "Matching internal skills against open roles systematically avoids 4-6 external hires/year. Recruiting cost per role: ~180k DKK.",
        },
      },
      concept: {
        title: {
          da: "Interne mobilitetsforslag hver kvartal",
          en: "Internal mobility proposals each quarter",
        },
        body: {
          da: "Genereret fra eksisterende data. Hver medarbejder får en anonym mulighed for at svare \"ja, fortæl mig mere\" før navnet deles. Lederen får indsigt først når medarbejderen selv åbner samtalen.",
          en: "Generated from existing data. Each employee gets an anonymous option to respond \"yes, tell me more\" before their name is shared. Manager gets context only after the employee opens the conversation.",
        },
      },
      proposal: {
        summary: {
          da: "Pilot i ét kvartal, 14 matches",
          en: "Pilot for one quarter, 14 matches",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "Framework: Skills-based mobility",
              en: "Framework: Skills-based mobility",
            },
            content: {
              da: "Design, privacy-kontroller, pilot-skope og målepunkter.",
              en: "Design, privacy controls, pilot scope, and metrics.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "calendar",
            label: {
              da: "HR-leder review — 45 min",
              en: "HR lead review — 45 min",
            },
            content: {
              da: "Gennemgang af 14 matches og beslutning om pilot.",
              en: "Walk through the 14 matches and decide on the pilot.",
            },
            via: { da: "Google Calendar", en: "Google Calendar" },
          },
        ],
      },
      result: {
        label: {
          da: "Pilot: 5 interne skift, 2 afviste eksterne processer",
          en: "Pilot: 5 internal moves, 2 external searches cancelled",
        },
        detail: {
          da: "5 af 14 tog imod tilbud om videre samtale. 3 skiftede rolle. 2 eksterne stillingsopslag blev overflødige.",
          en: "5 of 14 accepted further conversation. 3 moved roles. 2 external job postings became redundant.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   IT
   ═══════════════════════════════════════════════════════════════════════ */

const IT: DeptScenario[] = [
  {
    id: "it-brute-force",
    heading: { da: "Brute force mod admin", en: "Brute force on admin" },
    subtitle: {
      da: "IT — 47 fejlslagne forsøg i nat fra flaget IP",
      en: "IT — 47 failed attempts overnight from flagged IP",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "Auth-log",
          text: {
            da: "47 fejlslagne login-forsøg mod admin-panelet fra ukendt IP. Tidsrum: 02:00-04:30.",
            en: "47 failed login attempts against the admin panel from an unknown IP. Window: 02:00-04:30.",
          },
        },
        {
          sys: "Cloudflare",
          text: {
            da: "IP-adressen er flagget i 3 abuse-databaser. Geo: Rumænien.",
            en: "IP is flagged in 3 abuse databases. Geo: Romania.",
          },
        },
      ],
      situation: {
        title: {
          da: "Systematisk brute force mod admin-panel",
          en: "Systematic brute force against admin panel",
        },
        desc: {
          da: "Ingen adgang opnået, men forsøgene er vedvarende. MFA-status på alle admin-konti skal verificeres.",
          en: "No access gained, but attempts are persistent. MFA status across all admin accounts must be verified.",
        },
        priority: "critical",
      },
      proposal: {
        summary: {
          da: "Blokér IP-range, stram rate-limit, verificér MFA",
          en: "Block IP range, tighten rate limit, verify MFA",
        },
        actions: [
          {
            type: "jira",
            label: {
              da: "SEC-089 — Firewall-regel + rate limiting",
              en: "SEC-089 — Firewall rule + rate limiting",
            },
            content: {
              da: "IP-range 185.xx.0.0/16 blokeret. Rate limit: max 5 fejl/min pr. IP. Verificér MFA for alle 12 admin-konti.",
              en: "IP range 185.xx.0.0/16 blocked. Rate limit: max 5 failures/min per IP. Verify MFA for all 12 admin accounts.",
            },
            via: { da: "Jira · Sikkerhed", en: "Jira · Security" },
          },
          {
            type: "slack",
            label: {
              da: "#it-sikkerhed — Brute force-advarsel",
              en: "#it-security — Brute force alert",
            },
            content: {
              da: "47 forsøg mod admin i nat. IP blokeret, rate limit aktiveret. Bekræft MFA på alle admin-konti.",
              en: "47 attempts against admin overnight. IP blocked, rate limit active. Confirm MFA on all admin accounts.",
            },
            via: { da: "Slack #it-sikkerhed", en: "Slack #it-security" },
          },
        ],
      },
      result: {
        label: {
          da: "IP blokeret, ingen yderligere forsøg",
          en: "IP blocked, no further attempts",
        },
        detail: {
          da: "Alle admin-konti bekræftet med MFA. Ingen data kompromitteret. Incident lukket samme dag.",
          en: "All admin accounts confirmed with MFA. No data compromised. Incident closed the same day.",
        },
      },
    },
  },
  {
    id: "it-key-rotation",
    heading: {
      da: "Rotation af alle API-nøgler",
      en: "Rotation of all API keys",
    },
    subtitle: {
      da: "IT — 142 nøgler på tværs af 17 tjenester, natten over",
      en: "IT — 142 keys across 17 services, overnight",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Årsrotation af nøgler og service-konti",
          en: "Annual rotation of keys and service accounts",
        },
        desc: {
          da: "Compliance kræver rotation mindst én gang om året. Vi har 142 nøgler fordelt på 17 tjenester, 8 repos og 3 cloud-miljøer. Rotationen skal ske uden nedetid.",
          en: "Compliance requires rotation at least once per year. We have 142 keys across 17 services, 8 repos, and 3 cloud environments. Rotation must happen without downtime.",
        },
        deadline: { da: "Søndag kl. 06 (før mandag-trafik)", en: "Sunday 06:00 (before Monday traffic)" },
      },
      plan: {
        summary: {
          da: "Opdag, rotér parvis, verificér, gem, revider",
          en: "Discover, rotate in pairs, verify, store, audit",
        },
        steps: [
          {
            da: "Scan repos og secret-managere for alle aktive nøgler",
            en: "Scan repos and secret managers for all active keys",
          },
          {
            da: "Generér nye nøgler per tjeneste",
            en: "Generate new keys per service",
          },
          {
            da: "Deploy nøgler parvis — ny aktiv før gammel deaktiveres",
            en: "Deploy keys in pairs — new active before old deactivated",
          },
          {
            da: "Verificér health-check per tjeneste efter hvert skift",
            en: "Verify health check per service after each swap",
          },
          {
            da: "Arkivér auditspor og notificér sikkerhed",
            en: "Archive audit trail and notify security",
          },
        ],
      },
      workLog: [
        {
          time: "22:04",
          system: "GitHub",
          action: {
            da: "142 aktive nøgler identificeret. 3 fundet i kode (flaget)",
            en: "142 active keys identified. 3 found hard-coded (flagged)",
          },
        },
        {
          time: "23:31",
          system: "Vault",
          action: {
            da: "142 nye nøgler genereret og lagt i secret manager",
            en: "142 new keys generated and stored in the secret manager",
          },
        },
        {
          time: "01:47",
          system: "Deploy",
          action: {
            da: "134 tjenester skiftet uden nedetid. 8 krævede rolling deploy",
            en: "134 services swapped without downtime. 8 required rolling deploy",
          },
        },
        {
          time: "04:12",
          system: "Healthchecks",
          action: {
            da: "Alle 17 tjenester grønne efter rotation",
            en: "All 17 services green after rotation",
          },
        },
        {
          time: "05:22",
          system: "Slack",
          action: {
            da: "Rapport sendt til sikkerhed + CTO. 3 hard-coded nøgler som review",
            en: "Report sent to security + CTO. 3 hard-coded keys for review",
          },
        },
      ],
      deliverables: [
        {
          type: "sheet",
          label: {
            da: "Rotationsrapport — 142 nøgler, før/efter",
            en: "Rotation report — 142 keys, before/after",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "document",
          label: {
            da: "Auditspor og health-check-log",
            en: "Audit trail and health-check log",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
        {
          type: "document",
          label: {
            da: "3 hard-coded nøgler — review og oprydningsplan",
            en: "3 hard-coded keys — review and cleanup plan",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
      ],
      result: {
        label: {
          da: "Ingen nedetid, compliance genoprettet",
          en: "Zero downtime, compliance restored",
        },
        detail: {
          da: "Mandag morgen: alle tjenester kører på nye nøgler. De 3 hard-coded retttet i løbet af uge. Revisor bekræftede compliance.",
          en: "Monday morning: all services running on new keys. The 3 hard-coded ones fixed within the week. Auditor confirmed compliance.",
        },
      },
    },
  },
  {
    id: "it-observability-merge",
    heading: {
      da: "3 observability-værktøjer → 1",
      en: "3 observability tools → 1",
    },
    subtitle: {
      da: "IT — overlap, dobbelt-alarmer og 312k DKK/år",
      en: "IT — overlap, duplicate alerts, and 312k DKK/year",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har sporet, hvor teams faktisk løser incidents — ikke hvor dashboards ligger. 72% af alle incidents løses med data, der findes i alle 3 værktøjer.",
          en: "I tracked where teams actually resolve incidents — not where dashboards live. 72% of incidents are resolved with data available in all 3 tools.",
        },
        signals: [
          {
            sys: "Datadog",
            text: {
              da: "312k DKK/år. Primært brugt til metrics og APM.",
              en: "312k DKK/year. Primarily used for metrics and APM.",
            },
          },
          {
            sys: "New Relic",
            text: {
              da: "197k DKK/år. Overlap med Datadog på 84% af dashboards.",
              en: "197k DKK/year. Overlaps with Datadog on 84% of dashboards.",
            },
          },
          {
            sys: "Grafana Cloud",
            text: {
              da: "68k DKK/år. Ingen dedikeret ejer. Sidste login 11 dage siden.",
              en: "68k DKK/year. No dedicated owner. Last login 11 days ago.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "Konsolidering kunne spare 265k DKK/år og reducere alarm-støj",
          en: "Consolidation could save 265k DKK/year and reduce alert noise",
        },
        body: {
          da: "Alle tre værktøjer alarmerer om samme problemer. Teamet slukker for de fleste alarmer. Konsolidering giver færre værktøjer at lære, færre kontrakter og en klar alarm-vej.",
          en: "All three alert on the same problems. The team mutes most of them. Consolidation means fewer tools to learn, fewer contracts, and a single clear alert path.",
        },
      },
      concept: {
        title: {
          da: "Migration til Datadog som primær platform",
          en: "Migration to Datadog as primary platform",
        },
        body: {
          da: "Datadog er den mest brugte. Migrér resterende dashboards og alarmer. Opsig de to andre over 90 dage. Migrationen tager estimeret 3 uger for en engineer.",
          en: "Datadog is the most used. Migrate remaining dashboards and alerts. Cancel the other two over 90 days. Migration estimated at 3 weeks for one engineer.",
        },
      },
      proposal: {
        summary: {
          da: "Analyse + migreringsplan til CTO",
          en: "Analysis + migration plan to CTO",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "Konsolideringsforslag — observability",
              en: "Consolidation proposal — observability",
            },
            content: {
              da: "Nutidig brug, overlap, migrationsplan, risici, forventet besparelse.",
              en: "Current usage, overlap, migration plan, risks, expected saving.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "slack",
            label: {
              da: "DM til CTO — forslag",
              en: "DM to CTO — proposal",
            },
            content: {
              da: "Tror vi kan spare 265k/år og få renere alarmer. Forslag i Docs. 15 min denne uge?",
              en: "Think we can save 265k/year and get cleaner alerts. Proposal in Docs. 15 min this week?",
            },
            via: { da: "Slack DM", en: "Slack DM" },
          },
        ],
      },
      result: {
        label: {
          da: "Godkendt — migration kører",
          en: "Approved — migration under way",
        },
        detail: {
          da: "CTO godkendte efter 1 uge. Migration færdig på 18 dage. Alarm-volumen faldet 41%.",
          en: "CTO approved after 1 week. Migration completed in 18 days. Alert volume down 41%.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   SUPPORT
   ═══════════════════════════════════════════════════════════════════════ */

const SUPPORT: DeptScenario[] = [
  {
    id: "support-sla-breach",
    heading: { da: "SLA-overskridelse", en: "SLA breach" },
    subtitle: {
      da: "Support — kritisk ticket ubesvaret i 26 timer",
      en: "Support — critical ticket unanswered for 26 hours",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "Zendesk",
          text: {
            da: "Ticket #4521 (Urgent) — ubesvaret i 26 timer. SLA: 4 timer.",
            en: "Ticket #4521 (Urgent) — unanswered for 26 hours. SLA: 4 hours.",
          },
        },
        {
          sys: "Gmail",
          text: {
            da: "Kunden har sendt 3 opfølgningsmails. Seneste: \"Vi overvejer at skifte leverandør.\"",
            en: "Customer sent 3 follow-ups. Latest: \"We're considering switching vendor.\"",
          },
        },
        {
          sys: "HubSpot",
          text: {
            da: "DataFlow Solutions. Kontoværdi: 240k DKK/år. Fornyelse om 120 dage.",
            en: "DataFlow Solutions. Account value: 240k DKK/year. Renewal in 120 days.",
          },
        },
      ],
      situation: {
        title: {
          da: "Ticket #4521 — DataFlow Solutions, churn-risiko",
          en: "Ticket #4521 — DataFlow Solutions, churn risk",
        },
        desc: {
          da: "Urgent ticket ubesvaret i 26 timer (SLA: 4). Kunden truer med at skifte.",
          en: "Urgent ticket unanswered for 26 hours (SLA: 4). Customer threatening to switch.",
        },
        priority: "critical",
      },
      proposal: {
        summary: {
          da: "Eskaler til senior, informér account manager",
          en: "Escalate to senior, inform account manager",
        },
        actions: [
          {
            type: "email",
            label: {
              da: "Re: Ticket #4521 — personligt svar",
              en: "Re: Ticket #4521 — personal reply",
            },
            content: {
              da: "Beklager forsinkelsen. Senior support har overtaget. Opdatering inden 2 timer. Direkte kontakt: lena@firma.dk.",
              en: "Apologies for the delay. Senior support has taken over. Update within 2 hours. Direct contact: lena@firma.dk.",
            },
            via: { da: "Gmail til kunden", en: "Gmail to customer" },
          },
          {
            type: "slack",
            label: {
              da: "DM @Lena — eskaleret ticket",
              en: "DM @Lena — escalated ticket",
            },
            content: {
              da: "#4521 er 22 timer over SLA. Overtag med højeste prioritet. Kontekst i Zendesk.",
              en: "#4521 is 22 hours past SLA. Take over with highest priority. Context in Zendesk.",
            },
            via: { da: "Slack DM", en: "Slack DM" },
          },
          {
            type: "slack",
            label: {
              da: "DM account manager — churn-risiko",
              en: "DM account manager — churn risk",
            },
            content: {
              da: "DataFlow nævnte leverandørskifte. Senior support arbejder. Overvej proaktiv outreach efter løsning.",
              en: "DataFlow mentioned switching vendor. Senior support working. Consider proactive outreach after resolution.",
            },
            via: { da: "Slack DM", en: "Slack DM" },
          },
        ],
      },
      result: {
        label: {
          da: "Løst, kunde fastholdt",
          en: "Resolved, customer retained",
        },
        detail: {
          da: "Senior svarede inden for 30 min. Problem løst samme dag. Account manager fulgte op. Kunden fornyede.",
          en: "Senior replied within 30 min. Issue resolved the same day. Account manager followed up. Customer renewed.",
        },
      },
    },
  },
  {
    id: "support-help-center-overhaul",
    heading: {
      da: "Hjælpecenter bygget af tickets",
      en: "Help center built from tickets",
    },
    subtitle: {
      da: "Support — 180 løste tickets til 42 artikler på én nat",
      en: "Support — 180 resolved tickets into 42 articles in one night",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Forvandl 6 måneders tickets til et selvbetjeningscenter",
          en: "Turn 6 months of tickets into a self-service center",
        },
        desc: {
          da: "Support-lederen vil reducere gentagne spørgsmål. Vi har 180 \"løste\" tickets i høj kvalitet, men ingen samlet artikelsamling. Hun vil have første version klar til teamets mandagsmøde.",
          en: "The support lead wants to reduce repeat questions. We have 180 high-quality \"resolved\" tickets but no consolidated article set. She wants a first version ready for Monday's team meeting.",
        },
        deadline: { da: "Mandag kl. 09", en: "Monday 09:00" },
      },
      plan: {
        summary: {
          da: "Klynge, redigér, strukturér, publicér som draft",
          en: "Cluster, edit, structure, publish as draft",
        },
        steps: [
          {
            da: "Klynge 180 tickets i emne-grupper",
            en: "Cluster 180 tickets into topic groups",
          },
          {
            da: "Skriv én artikel per klynge (spørgsmål, svar, trin, links)",
            en: "Write one article per cluster (question, answer, steps, links)",
          },
          {
            da: "Strukturér kategorier og søgetermer",
            en: "Structure categories and search terms",
          },
          {
            da: "Tilknyt skærmbilleder fra eksisterende wiki",
            en: "Attach screenshots from the existing wiki",
          },
          {
            da: "Publicér som drafts til support-review",
            en: "Publish as drafts for support review",
          },
        ],
      },
      workLog: [
        {
          time: "21:00",
          system: "Zendesk",
          action: {
            da: "180 tickets klynget i 42 emner med embeddings",
            en: "180 tickets clustered into 42 topics with embeddings",
          },
        },
        {
          time: "23:18",
          system: "Writing",
          action: {
            da: "42 artikler udkastet. Længde 200-500 ord",
            en: "42 articles drafted. Length 200-500 words",
          },
        },
        {
          time: "01:44",
          system: "Help center",
          action: {
            da: "Kategorier sat op: 6 top-niveau, 18 under-kategorier",
            en: "Categories set up: 6 top-level, 18 sub-categories",
          },
        },
        {
          time: "03:28",
          system: "Wiki",
          action: {
            da: "124 skærmbilleder tilknyttet og komprimeret",
            en: "124 screenshots attached and compressed",
          },
        },
        {
          time: "04:52",
          system: "Zendesk",
          action: {
            da: "42 drafts publiceret. Review-linker samlet i ét dokument",
            en: "42 drafts published. Review links gathered in one document",
          },
        },
      ],
      deliverables: [
        {
          type: "document",
          label: {
            da: "42 artikler som drafts i Zendesk Guide",
            en: "42 draft articles in Zendesk Guide",
          },
          via: { da: "Zendesk Guide", en: "Zendesk Guide" },
        },
        {
          type: "sheet",
          label: {
            da: "Klynge-oversigt — hvilke tickets blev hvilken artikel",
            en: "Cluster map — which tickets became which article",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "document",
          label: {
            da: "Review-pakke til support-leder",
            en: "Review pack for support lead",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
      ],
      result: {
        label: {
          da: "Version 1 live samme uge",
          en: "Version 1 live the same week",
        },
        detail: {
          da: "Support-lederen godkendte 38 af 42 uden ændringer. Ticket-volumen på de dækkede emner faldt 34% inden for 30 dage.",
          en: "Support lead approved 38 of 42 with no changes. Ticket volume on covered topics dropped 34% within 30 days.",
        },
      },
    },
  },
  {
    id: "support-hidden-failure",
    heading: {
      da: "Skjult fejlmønster",
      en: "Hidden failure mode",
    },
    subtitle: {
      da: "Support — 17 små klager, én rod, ingen så det",
      en: "Support — 17 small complaints, one root cause, no one saw it",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Hver enkelt klage var for lille til at eskalere. Samlet på tidspunkt og browser afslører data et system-mønster.",
          en: "Each complaint was too small to escalate on its own. Clustered by time and browser, the data shows a system pattern.",
        },
        signals: [
          {
            sys: "Zendesk",
            text: {
              da: "17 tickets i Q1 om CSV-eksport der \"hænger\". Alle lukket med \"prøv igen\".",
              en: "17 tickets in Q1 about CSV export \"hanging\". All closed with \"try again\".",
            },
          },
          {
            sys: "Telemetri",
            text: {
              da: "13 af 17 ramte fejlen mellem 02:15 og 02:45 (dansk tid).",
              en: "13 of 17 hit the issue between 02:15 and 02:45 (local time).",
            },
          },
          {
            sys: "Infra",
            text: {
              da: "Daglig reindex-job kører 02:15-02:45. Deler request-pool.",
              en: "Daily reindex job runs 02:15-02:45. Shares the request pool.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "Reindex-jobbet udsulter CSV-eksport for APAC-brugere",
          en: "The reindex job starves CSV export for APAC users",
        },
        body: {
          da: "Job og CSV deler request-pool. APAC-brugere eksporterer kl. 10-11 lokal tid — samme vindue som reindex. Enkeltsagerne fik aldrig nok vægt til at blive forbundet.",
          en: "Job and CSV share the request pool. APAC users export at 10-11 local time — same window as reindex. Individual cases never got enough weight to be connected.",
        },
      },
      concept: {
        title: {
          da: "Flyt reindex-job til egen worker",
          en: "Move reindex to its own worker",
        },
        body: {
          da: "2 engineer-timer. Estimeret effekt: ~40 færre tickets/år og en slags bruger-frustration, der ikke tælles i NPS.",
          en: "2 engineer-hours. Estimated effect: ~40 fewer tickets/year and a kind of user frustration NPS doesn't capture.",
        },
      },
      proposal: {
        summary: {
          da: "Lille ticket til backend + notits til support",
          en: "Small ticket to backend + note to support",
        },
        actions: [
          {
            type: "jira",
            label: {
              da: "INFRA-412 — Separér reindex-worker",
              en: "INFRA-412 — Separate reindex worker",
            },
            content: {
              da: "Flyt reindex til dedikeret worker. Testcase: CSV-eksport under reindex-vindue.",
              en: "Move reindex to dedicated worker. Test case: CSV export during reindex window.",
            },
            via: { da: "Jira · Backend", en: "Jira · Backend" },
          },
          {
            type: "slack",
            label: {
              da: "#support — Kendt årsag identificeret",
              en: "#support — Known cause identified",
            },
            content: {
              da: "De 17 CSV-hænge-tickets har fælles rod. Fix på vej. Ingen grund til at lukke med \"prøv igen\" fremover.",
              en: "The 17 CSV hang tickets have a shared root cause. Fix on the way. No reason to close with \"try again\" going forward.",
            },
            via: { da: "Slack #support", en: "Slack #support" },
          },
        ],
      },
      result: {
        label: {
          da: "Fix deployet, klager forsvundet",
          en: "Fix deployed, complaints gone",
        },
        detail: {
          da: "2 uger efter deploy: 0 nye CSV-hænge-tickets. Support-lederen tilføjede mønstret til træningsmateriale.",
          en: "2 weeks post-deploy: 0 new CSV hang tickets. Support lead added the pattern to training material.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   JURA / LEGAL
   ═══════════════════════════════════════════════════════════════════════ */

const JURA: DeptScenario[] = [
  {
    id: "jura-auto-renewal",
    heading: { da: "Automatisk fornyelse med 15%", en: "Auto-renewal with 15% hike" },
    subtitle: {
      da: "Jura — opsigelsesvindue lukker om 21 dage",
      en: "Legal — cancellation window closes in 21 days",
    },
    data: {
      kind: "situation",
      signals: [
        {
          sys: "Kontrakt-system",
          text: {
            da: "CloudServe-aftale udløber om 21 dage. Automatisk fornyelse med 15% stigning.",
            en: "CloudServe contract expires in 21 days. Auto-renewal with 15% increase.",
          },
        },
        {
          sys: "e-conomic",
          text: {
            da: "Nuværende: 23k/mdr. Efter fornyelse: 26,45k/mdr.",
            en: "Current: 23k/month. Post-renewal: 26.45k/month.",
          },
        },
      ],
      situation: {
        title: {
          da: "CloudServe — automatisk 15% stigning nærmer sig",
          en: "CloudServe — automatic 15% hike approaching",
        },
        desc: {
          da: "Opsigelsesvarsel 30 dage — frist overskredet. Genforhandling stadig mulig.",
          en: "Cancellation notice 30 days — window missed. Renegotiation still possible.",
        },
        priority: "high",
      },
      proposal: {
        summary: {
          da: "Kontakt leverandør om genforhandling",
          en: "Contact vendor to renegotiate",
        },
        actions: [
          {
            type: "email",
            label: {
              da: "Genforhandling af aftale — CloudServe",
              en: "Renegotiate contract — CloudServe",
            },
            content: {
              da: "Vores forbrug har været stabilt i 12 mdr. Vi ønsker forlængelse på nuværende niveau mod længere binding. Kan vi mødes denne uge?",
              en: "Our usage has been stable for 12 months. We'd like to renew at current pricing against a longer commitment. Can we meet this week?",
            },
            via: { da: "Gmail", en: "Gmail" },
          },
          {
            type: "document",
            label: {
              da: "Forhandlingsgrundlag — forbrug og alternativer",
              en: "Negotiation pack — usage and alternatives",
            },
            content: {
              da: "12 mdr. forbrugsdata, 2 alternative leverandører med sammenlignelige priser.",
              en: "12 months of usage data, 2 alternative vendors at comparable prices.",
            },
            via: { da: "Google Sheets", en: "Google Sheets" },
          },
        ],
      },
      result: {
        label: {
          da: "Stigning reduceret fra 15% til 5%",
          en: "Hike cut from 15% to 5%",
        },
        detail: {
          da: "CloudServe accepterede mod 24 måneders binding. Årlig besparelse: 29,7k DKK.",
          en: "CloudServe accepted against a 24-month commitment. Annual saving: 29.7k DKK.",
        },
      },
    },
  },
  {
    id: "jura-contract-review",
    heading: {
      da: "40 leverandørkontrakter på én nat",
      en: "40 vendor contracts in one night",
    },
    subtitle: {
      da: "Jura — ny EU-dataklausul, alle kontrakter skal tjekkes",
      en: "Legal — new EU data clause, every contract to be checked",
    },
    data: {
      kind: "project",
      brief: {
        title: {
          da: "Compliance-review efter forordnings-opdatering",
          en: "Compliance review after regulation update",
        },
        desc: {
          da: "Ny EU-dataforordning trådte i kraft i går. 40 aktive leverandørkontrakter skal tjekkes for samtykke-klausuler. Jurachefen vil have et overblik til torsdagens ledermøde.",
          en: "New EU data regulation went live yesterday. 40 active vendor contracts must be checked for consent clauses. Legal lead wants an overview for Thursday's leadership meeting.",
        },
        deadline: { da: "Torsdag kl. 08", en: "Thursday 08:00" },
      },
      plan: {
        summary: {
          da: "Parse, sammenlign, klassificér, udkast breve",
          en: "Parse, compare, classify, draft letters",
        },
        steps: [
          {
            da: "Parse alle 40 kontrakter og udtrekke data-relevante sektioner",
            en: "Parse all 40 contracts and extract data-relevant sections",
          },
          {
            da: "Klassificér: Compliant / Partial / Non-compliant mod ny klausul",
            en: "Classify: Compliant / Partial / Non-compliant against the new clause",
          },
          {
            da: "Generér risiko-matrix: leverandør × data-type × eksponering",
            en: "Generate a risk matrix: vendor × data type × exposure",
          },
          {
            da: "Udkast addendum-breve til ikke-compliante leverandører",
            en: "Draft addendum letters to non-compliant vendors",
          },
          {
            da: "Saml i et ledelses-overblik til jurachef",
            en: "Assemble a leadership overview for legal lead",
          },
        ],
      },
      workLog: [
        {
          time: "22:08",
          system: "Docs",
          action: {
            da: "40 kontrakter parset. 1.124 sektioner identificeret og klassificeret",
            en: "40 contracts parsed. 1,124 sections identified and classified",
          },
        },
        {
          time: "00:31",
          system: "Matching",
          action: {
            da: "Klassificering: 22 compliant, 11 partial, 7 non-compliant",
            en: "Classification: 22 compliant, 11 partial, 7 non-compliant",
          },
        },
        {
          time: "02:12",
          system: "Risk",
          action: {
            da: "Risiko-matrix bygget med eksponering pr. data-type",
            en: "Risk matrix built with exposure per data type",
          },
        },
        {
          time: "04:03",
          system: "Drafting",
          action: {
            da: "18 addendum-breve udkastet (for 11 partial + 7 non-compliant)",
            en: "18 addendum letters drafted (for 11 partial + 7 non-compliant)",
          },
        },
        {
          time: "05:49",
          system: "Slides",
          action: {
            da: "Ledelses-oversigt færdig — 12 slides, 3 bilag",
            en: "Leadership overview done — 12 slides, 3 appendices",
          },
        },
      ],
      deliverables: [
        {
          type: "sheet",
          label: {
            da: "Compliance-matrix — 40 kontrakter, klassificeret",
            en: "Compliance matrix — 40 contracts, classified",
          },
          via: { da: "Google Sheets", en: "Google Sheets" },
        },
        {
          type: "document",
          label: {
            da: "18 addendum-breve som drafts",
            en: "18 addendum letters as drafts",
          },
          via: { da: "Google Docs", en: "Google Docs" },
        },
        {
          type: "deck",
          label: {
            da: "Ledelses-oversigt — risiko og plan",
            en: "Leadership overview — risk and plan",
          },
          via: { da: "Google Slides", en: "Google Slides" },
        },
      ],
      result: {
        label: {
          da: "Torsdag kl. 08 — jurachef havde alt",
          en: "Thursday 08:00 — legal lead had everything",
        },
        detail: {
          da: "Jurachefen rettede 3 breve, godkendte resten. 18 sendt torsdag eftermiddag. 14 leverandører underskrev addendum inden for 30 dage.",
          en: "Legal lead edited 3 letters, approved the rest. 18 sent Thursday afternoon. 14 vendors signed the addendum within 30 days.",
        },
      },
    },
  },
  {
    id: "jura-custom-clauses",
    heading: {
      da: "Specialklausuler udvander standardvilkår",
      en: "Custom clauses erode standard terms",
    },
    subtitle: {
      da: "Jura — 4 sælgere bruger samme \"hemmelige\" klausul, uden review",
      en: "Legal — 4 reps use the same \"secret\" clause with no review",
    },
    data: {
      kind: "idea",
      observation: {
        summary: {
          da: "Jeg har sammenlignet de seneste 180 underskrevne kundeaftaler med standardkontrakten. Et mønster i afvigelser dukker op.",
          en: "I compared the last 180 signed customer contracts against the standard template. A pattern of deviations stands out.",
        },
        signals: [
          {
            sys: "Kontrakt-system",
            text: {
              da: "14 kontrakter indeholder en udvidet ansvars-cap (beløb × 2) — ikke godkendt af jura.",
              en: "14 contracts include an extended liability cap (amount × 2) — not approved by legal.",
            },
          },
          {
            sys: "Kontrakt-system",
            text: {
              da: "Alle 14 er underskrevet af én af 4 sælgere og en af 3 kunder i samme branche.",
              en: "All 14 were signed by one of 4 reps with one of 3 customers in the same industry.",
            },
          },
          {
            sys: "HubSpot",
            text: {
              da: "Samme sælgere har 2-3x højere win-rate end resten af teamet.",
              en: "Those reps have 2-3x higher win rates than the rest of the team.",
            },
          },
        ],
      },
      hypothesis: {
        title: {
          da: "En specifik klausul lukker deals — men flytter risiko til os",
          en: "A specific clause is closing deals — but pushing risk to us",
        },
        body: {
          da: "Sælgerne har fundet en vinkel, jura ikke kender. Den virker, men den udvider vores ansvar i tilfælde, vi ikke har vurderet. Enten skal klausulen godkendes formelt eller begrænses.",
          en: "The reps found an angle legal doesn't know about. It works, but it extends our liability in scenarios we haven't assessed. Either approve the clause formally or contain it.",
        },
      },
      concept: {
        title: {
          da: "Formel review + ny standardklausul",
          en: "Formal review + a new standard clause",
        },
        body: {
          da: "Jura vurderer den udvidede cap i den specifikke branche og branchebegrænsning. Hvis acceptabel: indbyg som godkendt option i template. Hvis ikke: træningssession med sælgerne og hård CRM-blok.",
          en: "Legal assesses the extended cap within that specific industry and carve-out. If acceptable: embed as an approved option in the template. If not: training with the reps and a hard CRM block.",
        },
      },
      proposal: {
        summary: {
          da: "Memo til jurachef + opfølgning",
          en: "Memo to legal lead + follow-up",
        },
        actions: [
          {
            type: "document",
            label: {
              da: "Memo: Specialklausul-mønster — 14 kontrakter",
              en: "Memo: Custom clause pattern — 14 contracts",
            },
            content: {
              da: "Fund, forretnings-kontekst, risikovurdering og 2 mulige svar. Klar til review.",
              en: "Findings, business context, risk assessment, and 2 possible responses. Ready for review.",
            },
            via: { da: "Google Docs", en: "Google Docs" },
          },
          {
            type: "calendar",
            label: {
              da: "1:1 jurachef — 30 min",
              en: "1:1 legal lead — 30 min",
            },
            content: {
              da: "Gennemgang og beslutning.",
              en: "Walkthrough and decision.",
            },
            via: { da: "Google Calendar", en: "Google Calendar" },
          },
        ],
      },
      result: {
        label: {
          da: "Klausul godkendt — med klart scope",
          en: "Clause approved — with a clear scope",
        },
        detail: {
          da: "Jura godkendte klausulen for specifik branche med tydelig afgrænsning. Indbygget som template-option. 4 sælgere holdt kort session. 2 utilsigtede brug uden for scope fanget de næste 3 måneder.",
          en: "Legal approved the clause for the specific industry with a clear carve-out. Built into the template as an option. 4 reps did a short session. 2 unintended uses outside scope were caught over the next 3 months.",
        },
      },
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   Export map
   ═══════════════════════════════════════════════════════════════════════ */

export const DEPT_SCENARIOS: Record<string, DeptScenario[]> = {
  salg: SALG,
  marketing: MARKETING,
  økonomi: ØKONOMI,
  drift: DRIFT,
  hr: HR,
  it: IT,
  support: SUPPORT,
  jura: JURA,
};

