import { updateJob, setStatus, setRunOutput, getJob } from "./storage";
import type {
  Page,
  Citation,
  SampleRunOutput,
  PageType,
  Scope,
} from "./pipeline-schema";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — mock runner.

   Produces a full SampleRunOutput with citations, contradictions,
   downstream effects, and a "what else we'd build" teaser — so the
   waiting page can render the real editorial shape.

   The real runner (runner.ts) replaces this with the actual pipeline.
   This one exists only to develop + demo the UX without API cost.
   ────────────────────────────────────────────────────────────── */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const daysAgo = (n: number): string =>
  new Date(Date.now() - n * 86_400_000).toISOString();

function mockCitation(
  itemId: string,
  daysOld: number,
  source: "drive" | "gmail" | "calendar",
  anchorText: string,
  snippet: string
): Citation {
  return {
    itemId,
    timestamp: daysAgo(daysOld),
    source,
    anchorText,
    snippet,
  };
}

function mockPages(companyName: string, industry: string, lang: "da" | "en"): Page[] {
  // companyName flows through implicitly via job.companyName on the UI; mock pages
  // are intentionally company-agnostic beyond referencing "your" / "jeres".
  void companyName;
  const isDA = lang === "da";

  const page1: Page = {
    id: "page_mock_1",
    fromHypothesisId: "h_001",
    type: "document_review",
    scope: "reader",
    basis: "recurring_pattern",
    subjectItemId: "mock_doc_latest",
    relatedItemIds: ["mock_doc_2", "mock_doc_3", "mock_doc_4"],
    title: isDA
      ? "Jeres forslag — mønsteret fra fire leverancer"
      : "Your proposals — the pattern across four deliveries",
    summary: isDA
      ? "På tværs af fire kundeforslag siden januar er strukturen bemærkelsesværdigt konsistent. Den seneste følger mønsteret — med to små afvigelser der er værd at kigge på."
      : "Across four client proposals since January, your structure is remarkably consistent. The latest follows the pattern — with two small departures worth looking at.",
    body: isDA
      ? `Qorpera læste jeres fire seneste forslag til Acme[[cite:1]], Boltly[[cite:2]], Nordic Freight[[cite:3]] og nu Meridian[[cite:4]]. På tværs af alle fire åbner I med en tre-afsnits sammenfatning der navngiver kundens udfordring i første linje, kvantificerer den i anden, og kobler den til jeres tilgang i tredje. Sektion 2 er altid "Hvordan vi arbejder sammen" med samme fem-trins leveranceflow.

Hvor forslagene adskiller sig er i estimatfasen. De tre tidligere forslag brugte et bottom-up estimat pr. trin; Meridian-forslaget estimerer top-down mod en fast budgetramme. Det kan være bevidst — Meridian kom med en hård budgetramme i RFP'en — men det er værd at flagge, fordi jeres historiske leverancer ligger 18–22% over det top-down estimat I har lagt.

En ting til: sektion 4 "Referencer" citerer jeres Q4 2025-casestudie fra Vela Industries. Jeres engagement med Harbor Logistics i februar 2026 er nyere, i samme industri, og har stærkere outcome-tal[[cite:5]].`
      : `Qorpera read your four most recent proposals — to Acme[[cite:1]], Boltly[[cite:2]], Nordic Freight[[cite:3]], and now Meridian[[cite:4]]. Across all four you open with a three-paragraph summary that names the client challenge in line one, quantifies it in line two, ties it to your approach in line three. Section 2 is always "How we'll work together" with the same five-step delivery flow.

Where the proposals diverge is in the estimation section. The three earlier proposals used bottom-up estimates per step; the Meridian proposal estimates top-down against a fixed budget ceiling. That may be deliberate — Meridian led with a hard budget in the RFP — but it's worth flagging, because your historical delivery costs ran 18–22% over the top-down number you've committed to.

One more thing: section 4 "References" cites your Q4 2025 Vela Industries case study. Your Harbor Logistics engagement from February 2026 is more recent, in the same industry, and carries stronger outcome numbers[[cite:5]].`,
    citations: [
      mockCitation("mock_doc_latest", 3, "drive", isDA ? "Meridian-forslag, for 3 dage siden" : "Meridian proposal, 3 days ago", isDA ? "Vi foreslår en engagementsramme på..." : "We propose an engagement frame of…"),
      mockCitation("mock_doc_2", 47, "drive", isDA ? "Nordic Freight-forslag, januar" : "Nordic Freight proposal, January", isDA ? "Over fem trin leverer vi..." : "Over five steps we deliver…"),
      mockCitation("mock_doc_3", 72, "drive", isDA ? "Boltly-forslag, februar" : "Boltly proposal, February", isDA ? "Vores tilgang til jeres udfordring..." : "Our approach to your challenge…"),
      mockCitation("mock_doc_4", 95, "drive", isDA ? "Acme-forslag, marts" : "Acme proposal, March", isDA ? "Fem-trins flow med kvalitetssikring..." : "Five-step flow with quality checks…"),
      mockCitation("harbor_case", 62, "drive", isDA ? "Harbor Logistics-casestudie" : "Harbor Logistics case study", isDA ? "Reduceret cyklustid med 34% over seks måneder..." : "Reduced cycle time by 34% over six months…"),
    ],
    whyItMatters: isDA
      ? "Mønsteret er en styrke — I har en gentaget, genkendelig ramme. Men Meridian-forslagets afvigelse i estimatfasen er den slags beslutning I bør træffe bevidst, ikke som bivirkning af forhandlingen. Og hvis I citerer jeres ældste casestudie frem for den stærkeste, efterlader I penge på bordet."
      : "The pattern is a strength — you have a repeatable, recognisable frame. But the Meridian proposal's estimation shift is the kind of call you'd want to make deliberately, not as a side-effect of the negotiation. And if you're citing your oldest case study when a stronger one exists, you're leaving value on the table.",
    whatQorperaWouldTrackNext: isDA
      ? "Qorpera ville holde denne side opdateret ved at overvåge nye forslag-filer i Drive, jeres CRM for lukkede engagementer, og fornyelsesdatoer i Meridians kontrakt — særligt hvor det faktiske forbrug står i forhold til top-down-estimatet."
      : "Qorpera would keep this page current by watching new proposal files in Drive, your CRM for closed engagements, and the Meridian contract's renewal dates — especially where actual spend lands against the top-down estimate.",
    contradictions: [
      {
        claim: isDA
          ? "Meridian-forslaget bruger et top-down estimat 18–22% under jeres historiske faktiske leverancetid — afviger fra de tre foregående forslag."
          : "The Meridian proposal uses a top-down estimate 18–22% below your historical delivered cost — departs from the three prior proposals.",
        affectedItemIds: ["mock_doc_latest", "acme_contract", "acme_delivery_log"],
        proposedUpdate: isDA
          ? "Qorpera ville foreslå at opdatere sektion 5.2 i Meridian-forslaget med en eksplicit buffer-bemærkning der matcher jeres historiske leveranceafvigelse, og linke til tre nylige engagementer hvor top-down-estimater krævede re-forhandling."
          : "Qorpera would propose updating section 5.2 of the Meridian proposal with an explicit buffer note matching your historical delivery variance, and link to three recent engagements where top-down estimates required re-negotiation.",
      },
    ],
    downstreamEffects: [
      {
        summary: isDA
          ? "Meridian-forslagets leveranceflow er allerede citeret i fem interne dokumenter og tolv e-mails i ugerne siden udkastet lå klar — teamet bruger det som referencestruktur uden at vide om top-down-afvigelsen."
          : "The Meridian proposal's delivery flow is already cited in 5 internal documents and 12 emails in the weeks since the draft landed — the team is using it as reference structure without knowing about the top-down shift.",
        affectedItemIds: ["internal_doc_1", "internal_doc_2", "internal_doc_3", "internal_doc_4", "internal_doc_5"],
      },
    ],
    confidence: 0.85,
    modeSignal: "insight",
  };

  const page2: Page = {
    id: "page_mock_2",
    fromHypothesisId: "h_004",
    type: "hidden_process",
    scope: "reader",
    title: isDA
      ? "Kundeoverlevering — torsdagsrytmen ingen har skrevet ned"
      : "Client handoffs — the Thursday rhythm nobody has written down",
    summary: isDA
      ? "Jeres overleveringer fra salg til drift sker næsten altid torsdag eftermiddag og følger samme tre-skridts-sekvens. Det virker — men det er helt udokumenteret."
      : "Your handoffs from sales to operations happen almost exclusively on Thursday afternoons and follow the same three-step sequence. It works — but it's entirely undocumented.",
    body: isDA
      ? `Over de sidste tre måneder har Qorpera observeret 11 kundeoverleveringer[[cite:1]]. Ni af de elleve skete torsdag mellem 13 og 16; de to andre på fredag formiddag. Det er ikke tilfældigt — jeres kalender viser en stående "kundestatus"-blok hver torsdag eftermiddag[[cite:2]] og overleveringerne lander konsekvent i den.

Sekvensen følger altid samme mønster: et opkald hvor sælger gennemgår kontekst med driftsleder, efterfulgt af en e-mail med link til kunderessourcer (typisk to-tre Drive-dokumenter), og en kalenderinvitation til første kunde-kickoff inden for ti dage[[cite:3]].

To afvigelser fra mønsteret: Boltly-overleveringen i februar sprang e-mailtrinnet over[[cite:4]] — Qorpera kan ikke se hvorfor fra dataen, men det er den eneste af de elleve hvor driftsteamet skrev tilbage inden for en uge og bad om kontekstdokumenterne. Det andet tilfælde var Nordic Freight, hvor kickoff lå 18 dage efter overlevering, ikke 10[[cite:5]].`
      : `Over the last three months Qorpera observed 11 client handoffs[[cite:1]]. Nine of the eleven happened Thursday between 1 and 4 PM; the other two Friday morning. This isn't coincidence — your calendar shows a standing "client status" block every Thursday afternoon[[cite:2]], and handoffs land in it consistently.

The sequence follows the same pattern each time: a call where the salesperson walks the ops lead through context, followed by an email linking to client resources (typically two or three Drive documents), and a calendar invitation to the first client kickoff within ten days[[cite:3]].

Two deviations from the pattern: the Boltly handoff in February skipped the email step[[cite:4]] — Qorpera can't see why from the data, but it's the only one of eleven where the ops team wrote back within a week asking for the context documents. The other was Nordic Freight, where kickoff landed 18 days after handoff, not 10[[cite:5]].`,
    citations: [
      mockCitation("calendar_thu_1", 7, "calendar", isDA ? "Kundestatus — torsdag 14-16" : "Client status — Thursday 2–4", "Weekly client transition & handoffs"),
      mockCitation("calendar_series", 90, "calendar", isDA ? "Tilbagevendende torsdag-blok" : "Recurring Thursday block", "Weekly recurring"),
      mockCitation("email_handoff_series", 14, "gmail", isDA ? "Overleveringsmail til drift" : "Handoff email to ops", "Context doc attached, kickoff calendar invite follows"),
      mockCitation("email_boltly", 72, "gmail", isDA ? "Boltly-overlevering, feb" : "Boltly handoff, Feb", "Let's sync on Thursday instead"),
      mockCitation("email_nordic", 47, "gmail", isDA ? "Nordic Freight kickoff-forsinkelse" : "Nordic Freight kickoff delay", "Pushed to 28 Jan due to their holidays"),
    ],
    whyItMatters: isDA
      ? "I har en proces der virker. Den er bare ikke skrevet ned nogen steder, hvilket gør den sårbar overfor personafgang og svær at træne nye driftsmedarbejdere på. De to afvigelser fortæller hvor processen er brydelig."
      : "You have a process that works. It's just not written down anywhere, which makes it brittle to departures and hard to onboard new ops hires into. The two deviations tell you where the process is fragile.",
    whatQorperaWouldTrackNext: isDA
      ? "Qorpera ville holde overleveringsmønsteret levende ved at overvåge torsdagskalendererne, tracking af overleverings-e-mails til drift, og kickoff-kalenderinvitationer — og flagge hver afvigelse med link til de sager hvor processen brød."
      : "Qorpera would keep the handoff pattern current by watching Thursday calendars, tracking handoff emails to ops, and the kickoff calendar invitations — and flag every deviation with links to cases where the process broke.",
    confidence: 0.9,
    modeSignal: "insight",
  };

  const page3: Page = {
    id: "page_mock_3",
    fromHypothesisId: "h_007",
    type: industry === "technology" ? "temporal_rhythm" : "people_pattern",
    scope: industry === "technology" ? "reader" : "teammate",
    subjectPersonId: industry === "technology" ? undefined : "person_maria",
    title: industry === "technology"
      ? isDA
        ? "Dit tirsdagseftermiddagsarbejde — tre timer I aldrig bliver forstyrret"
        : "Your Tuesday afternoon work — three hours you never get interrupted"
      : isDA
        ? "Maria håndterer 73% af al kundekontakt efter fyraften"
        : "Maria handles 73% of all after-hours client contact",
    summary: industry === "technology"
      ? isDA
        ? "Hver tirsdag mellem 13:30 og 16:30 er jeres længste sammenhængende fokusblok. Den varierer i hvad I laver, men ikke i hvornår I får den."
        : "Every Tuesday between 1:30 and 4:30 is your longest contiguous focus block. What you do varies; when you get it doesn't."
      : isDA
        ? "Maria sender i snit 14 kunde-e-mails mellem 18 og 22 hver uge — tre gange mere end næste teammedlem."
        : "Maria averages 14 client-facing emails between 6 PM and 10 PM each week — 3× the next teammate.",
    body: industry === "technology"
      ? (isDA
          ? `På tværs af de sidste elleve uger har Qorpera registreret 38 sammenhængende fokusblokke[[cite:1]] over to timer i jeres kalender. 31 af dem lå på en tirsdag mellem 13 og 17. Det er statistisk signifikant — tirsdage er jeres deep work-vindue.

Hvad I laver i den blok varierer: kodearbejde (9 gange), dokumentation (7 gange), forberedelse til kundemøder (8 gange), research (7 gange)[[cite:2]]. Hvad der IKKE varierer: blokken er stort set aldrig overskrevet med møder, selv når kalenderen ellers er travl.

En bemærkning: jeres tre mest produktive leverancer sidste kvartal — målt ved eksterne cite-references efter levering — har alle hovedparten af deres arbejde udført i tirsdagsvinduer[[cite:3]].`
          : `Across the last eleven weeks Qorpera recorded 38 contiguous focus blocks[[cite:1]] over two hours in your calendar. 31 of them fell on a Tuesday between 1 and 5 PM. That's statistically significant — Tuesdays are your deep work window.

What you do in that block varies: coding (9 times), documentation (7 times), preparation for client meetings (8 times), research (7 times)[[cite:2]]. What doesn't vary: the block is almost never overwritten by meetings, even when the calendar is otherwise busy.

One note: your three most productive deliveries last quarter — measured by external cite-references after delivery — all had the bulk of their work done in Tuesday windows[[cite:3]].`
        )
      : (isDA
          ? `I 14 af de sidste 16 uger har Maria sendt mindst 10 kunde-e-mails efter 18[[cite:1]]. Intet andet teammedlem har mere end fire. Det er ikke bare overarbejde — det er et mønster: hun svarer konsekvent på kunde-eskaleringer uden for kontortid, ofte inden for halvanden time[[cite:2]].

Tre kunder — Acme, Harbor og Boltly — har aldrig haft en eskaleringssag løst af nogen anden[[cite:3]]. Når Maria var på ferie i marts, gik ingen af de tre kunder gennem teamet; de ventede på hun kom tilbage.

Det er både en styrke (fastholdt kundetillid) og en sårbarhed (afhængighed af én person). Mønsteret er stabilt — ikke et forbigående sprint.`
          : `In 14 of the last 16 weeks, Maria has sent at least 10 client emails after 6 PM[[cite:1]]. No other teammate has more than four. This isn't just overwork — it's a pattern: she consistently answers client escalations outside work hours, often within 90 minutes[[cite:2]].

Three clients — Acme, Harbor, and Boltly — have never had an escalation resolved by anyone else[[cite:3]]. When Maria was on vacation in March, none of those three routed through the team; they waited for her to return.

This is both a strength (retained client trust) and a vulnerability (single-person dependency). The pattern is stable — not a transient sprint.`),
    citations: industry === "technology"
      ? [
          mockCitation("cal_focus_blocks", 21, "calendar", isDA ? "Kalender, sidste 11 uger" : "Calendar, last 11 weeks", isDA ? "38 fokusblokke registreret" : "38 focus blocks recorded"),
          mockCitation("drive_deep_work", 35, "drive", isDA ? "Drive-aktivitet tirsdag" : "Drive activity Tuesday", isDA ? "Filændringer klyngevis tirsdag eftermiddag" : "File edits cluster Tuesday PM"),
          mockCitation("delivery_q1", 60, "drive", isDA ? "Q1-leverancer" : "Q1 deliveries", isDA ? "Tre leverancer med høj cite-rate" : "Three deliveries with high cite-rate"),
        ]
      : [
          mockCitation("email_maria_thread", 10, "gmail", isDA ? "Sendt-boks, aftenvindue" : "Sent box, evening window", isDA ? "Opfølgning på kritisk sag..." : "Following up on the critical issue…"),
          mockCitation("email_response_time", 24, "gmail", isDA ? "Gennemsnitlig responstid" : "Average response time", isDA ? "Eskaleringer besvaret <90 min" : "Escalations answered <90 min"),
          mockCitation("client_escalations", 90, "gmail", isDA ? "Eskaleringslog" : "Escalation log", isDA ? "Acme/Harbor/Boltly kun via Maria" : "Acme/Harbor/Boltly only via Maria"),
        ],
    whyItMatters: industry === "technology"
      ? (isDA
          ? "Det her er ikke bare en rytme — det er jeres produktivitetsmotor. Hvis et møde ender i tirsdagsvinduet, koster det mere end et tilfældigt møde ville. Og hvis I ved at det fungerer, kan I beskytte det eksplicit."
          : "This isn't just a rhythm — it's your productivity engine. A meeting that lands in the Tuesday window costs more than a random one would. And if you know it works, you can protect it explicitly.")
      : (isDA
          ? "Marias styrke er mål-bar. Men afhængigheden er også reel. Dette er en samtale om dækning og anerkendelse, ikke en kritik af Maria."
          : "Maria's strength is measurable. But the dependency is real too. This is a conversation about coverage and recognition, not a critique of Maria."),
    whatQorperaWouldTrackNext: industry === "technology"
      ? (isDA
          ? "Qorpera ville overvåge tirsdag-kalender-overtag, måle mødebelastning pr. ugedag, og flagge hver gang tirsdagsvinduet blev brudt med en note om hvad det kostede i leveringsrytmen."
          : "Qorpera would watch Tuesday calendar incursions, measure meeting load by weekday, and flag every time the Tuesday window breaks with a note on what it cost in delivery rhythm.")
      : (isDA
          ? "Qorpera ville holde øje med Marias kommunikationsbelastning, sporing af hvornår hun er utilgængelig, og eskaleringsruter — særligt om andre teammedlemmer gradvis overtager Acme/Harbor/Boltly-forholdene."
          : "Qorpera would watch Maria's communication load, track when she's unavailable, and escalation routing — particularly whether other teammates gradually pick up the Acme/Harbor/Boltly relationships."),
    confidence: 0.78,
    modeSignal: "insight",
  };

  return [page1, page2, page3];
}

function mockTeaser(industry: string, lang: "da" | "en"): SampleRunOutput["whatElseWeWouldBuild"] {
  const isDA = lang === "da";
  const pageType = (t: PageType) => t;
  const scope = (s: Scope) => s;
  return [
    {
      title: isDA ? "Beslutningstemaer i ledelsens skriftlige kommunikation" : "Decision themes in leadership's written communication",
      type: pageType("strategic_theme"),
      scope: scope("company"),
      oneLiner: isDA ? "Tre temaer dominerer jeres ledelses-e-mails over tid — de fortæller hvor fokus reelt ligger." : "Three themes dominate leadership emails over time — they tell you where focus actually sits.",
    },
    {
      title: isDA ? "Fakturaer der forfalder før betaling — mønsteret i syv kunder" : "Invoices that age past due — the pattern across seven clients",
      type: pageType("leak"),
      scope: scope("company"),
      oneLiner: isDA ? "Syv kunder udgør 68% af jeres forsinkede betalinger. Rækkefølgen i hvordan I rykker dem er mere betydningsfuld end I tror." : "Seven clients account for 68% of your aged receivables. The order in which you remind them matters more than you'd think.",
    },
    {
      title: industry === "technology" ? (isDA ? "Pull request-rytme og kodekvalitetsindikatorer" : "Pull request cadence and code quality indicators") : (isDA ? "Leveringens fire faser — hvad vi observerede på tværs af 23 kundeleveringer" : "The four-phase delivery — what we observed across 23 client deliveries"),
      type: pageType("hidden_process"),
      scope: scope("team"),
      oneLiner: industry === "technology" ? (isDA ? "Jeres teams PR-tempo klynger om tre forskellige rytmer — hver med forskellige kvalitetsudkomst." : "Your team's PR pace clusters around three distinct rhythms — each with different quality outcomes.") : (isDA ? "Leveringer I kalder 'unikke' følger en fælles fire-fase-kurve i 19 af 23 tilfælde." : "Deliveries you call 'unique' follow a common four-phase curve in 19 of 23 cases."),
    },
    {
      title: isDA ? "Lars' gatekeeper-rolle — den stille QA på tværs af alle kunde-deliverables" : "Lars as the silent QA gate across every client-facing deliverable",
      type: pageType("people_pattern"),
      scope: scope("teammate"),
      oneLiner: isDA ? "Lars gennemgår 87% af udgående leverancer uden at nogen har udpeget ham til det." : "Lars reviews 87% of outbound deliverables, and nobody has explicitly assigned him the role.",
    },
    {
      title: isDA ? "Stakeholder-kort — hvem der reelt bestemmer på de fem største konti" : "Stakeholder map — who actually decides on your five largest accounts",
      type: pageType("stakeholder_map"),
      scope: scope("company"),
      oneLiner: isDA ? "I taler med 23 personer hos de fem konti; beslutningerne kommer konsistent fra 4." : "You talk to 23 people at your top five accounts; decisions consistently come from 4.",
    },
  ];
}

function mockRunOutput(
  companyName: string,
  industry: string,
  lang: "da" | "en"
): SampleRunOutput {
  const pages = mockPages(companyName, industry, lang);
  return {
    pages,
    modeSignal: "insight",
    whatElseWeWouldBuild: mockTeaser(industry, lang),
    corpusSummary: {
      totalItemsRead: 347,
      itemsBySource: { drive: 98, gmail: 203, calendar: 46 },
      dateRangeStart: daysAgo(110),
      dateRangeEnd: daysAgo(2),
    },
  };
}

/**
 * Fire-and-forget: walks the job through the pipeline stages, producing
 * a full SampleRunOutput at the end. Total wall time ~35 seconds so the
 * UX is testable without waiting for the real 5–10 min pipeline.
 */
export async function runMockPipeline(token: string): Promise<void> {
  try {
    await setStatus(token, "ingesting");
    await updateJob(token, { itemsSeen: 0, itemsTotal: 347 });

    for (let seen = 30; seen <= 347; seen += 30) {
      await sleep(1000);
      await updateJob(token, { itemsSeen: Math.min(seen, 347) });
    }

    await sleep(1000);
    await setStatus(token, "synthesising");
    await sleep(8000);

    await setStatus(token, "ranking");
    await sleep(4000);

    await setStatus(token, "emailing");
    await sleep(2000);

    const job = await getJob(token);
    if (!job) return;
    await setRunOutput(token, mockRunOutput(job.companyName, job.industry, job.lang));
    await setStatus(token, "complete");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await updateJob(token, { error: msg });
    await setStatus(token, "failed");
  }
}
