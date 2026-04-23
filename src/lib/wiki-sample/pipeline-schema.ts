/* ──────────────────────────────────────────────────────────────
   Wiki sample pipeline — schemas.

   This file defines the data shapes that flow through the pipeline:

     extract  → SignalBundle[]  (per item)
     aggregate → EvidenceDatabase
     hypothesise → HypothesisStub[]
     investigate → Page (from a stub + evidence)
     rank → Page[] (the 3 delivered)

   Every interface here is the contract between phases. The pipeline
   code will live in sibling files; this one exists so the contracts
   can be reviewed and refined before any prompts are written.
   ────────────────────────────────────────────────────────────── */

/* ── Identity ─────────────────────────────────────────────── */

export interface Person {
  /** Local stable ID used for cross-reference within a run. */
  id: string;
  email: string;
  /** Best-effort display name — pulled from signature or header, or falls back to the email local-part. */
  displayName: string;
  /** Primary email domain (after @). */
  domain: string;
  /** True iff this is the OAuth-connected reader being analysed. */
  isReader: boolean;
  /** True iff this person's domain matches the reader's domain (i.e. colleague). */
  isInternal: boolean;
  /** Rough interaction weight across the sample — used for stakeholder-map pages. */
  interactionWeight: number;
}

/* ── Source items ─────────────────────────────────────────── */

export type SourceKind = "gmail" | "drive" | "calendar";

export type ItemType =
  | "email"
  | "email_thread"
  | "document"
  | "spreadsheet"
  | "slide"
  | "pdf"
  | "calendar_event";

export interface SourceItem {
  /** Stable ID for this item within the run — used as citation anchor. */
  itemId: string;
  source: SourceKind;
  itemType: ItemType;
  timestamp: string; // ISO
  /** Subject / title / summary. Always present, always safe to quote in citations. */
  title: string;
  /** Optional URL back to source (if the reader wants to verify — we don't expose it to third parties). */
  sourceUrl?: string;
  /** Raw text content (or extracted from file). Not exposed past extraction; held only in-memory during the run. */
  rawText: string;
  /** Participants on this item — resolved during ingestion to Person IDs. */
  participantIds: string[];
  /** Reader's role relative to this item. */
  readerRole: "sender" | "recipient" | "cc" | "attendee" | "author" | "mentioned" | "none";
}

/* ── Signals (extraction output) ──────────────────────────── */

export type SignalKind =
  | "entity_mention"     // person / company / project referenced
  | "topic_tag"          // topic cluster label
  | "amount"             // monetary amount
  | "date_mention"       // a date referenced in body (deadline, appointment)
  | "commitment"         // "I will…", "we'll deliver…"
  | "request"            // an unresolved ask on someone
  | "decision"           // a decision made, with participants
  | "sentiment"          // urgent | frustrated | enthusiastic | neutral
  | "cadence_hint"       // emitted only when the item is part of a recurring activity
  | "quoted_phrase";     // a salient short phrase worth potentially quoting later

export interface Signal {
  kind: SignalKind;
  /** Free-form payload — shape depends on `kind`. Extractor emits typed JSON per kind. */
  value: unknown;
  /** Short snippet of source text backing this signal (for citation rendering). Max ~200 chars. */
  snippet?: string;
  /** Confidence 0–1. Signals below a threshold are dropped in aggregation. */
  confidence: number;
}

/**
 * Per-item attributes the extractor surfaces for Drive items only.
 * The aggregator uses these to build the `highValueDocs` index.
 */
export interface DocumentAttributes {
  docTypeGuess:
    | "proposal"
    | "report"
    | "contract"
    | "plan"
    | "deck"
    | "analysis"
    | "note"
    | "other";
  isSubstantive: boolean;
  sectionCountEstimate: number;
  wordCountEstimate: number;
  primaryAuthorEmail?: string;
}

/** Per-item attribute the extractor surfaces for email items only. */
export type ThreadPosition = "first_contact" | "follow_up" | "escalation";

export interface SignalBundle {
  /** The item the signals were extracted from. */
  item: SourceItem;
  signals: Signal[];
  /** 0–1; how central the reader is to this item. Boosts hypotheses downstream. */
  readerInvolvementScore: number;
  /** Populated for Drive items. Drives the highValueDocs ranking. */
  docAttributes?: DocumentAttributes;
  /** Populated for Gmail items. Informs cadence + escalation analyses. */
  threadPosition?: ThreadPosition;
}

/* ── Evidence database (aggregated) ───────────────────────── */

export interface EvidenceDatabase {
  /** All people resolved across the run. */
  people: Record<string, Person>;
  /** Reader's person ID for quick lookup. */
  readerId: string;
  /** All source items, keyed by itemId. */
  items: Record<string, SourceItem>;
  /** All signals, grouped by itemId. */
  signalsByItem: Record<string, Signal[]>;
  /** Derived indices for fast hypothesis generation. Populated by aggregator. */
  indices: {
    /** itemIds sorted by timestamp asc. */
    byTime: string[];
    /** itemIds grouped by topic tag. */
    byTopic: Record<string, string[]>;
    /** itemIds grouped by participant personId. */
    byParticipant: Record<string, string[]>;
    /** itemIds where reader is centrally involved (readerRole in {sender, author, attendee}). */
    readerCentralItemIds: string[];
    /** Commitment signals flattened with their item origin — for tracking follow-through. */
    commitmentsWithOrigin: { itemId: string; signal: Signal }[];
    /**
     * Ranked list of Drive items that look worth a `document_review` page.
     * Composite score across: authored by reader, substantive length, recency,
     * citation-in-follow-up, document-type guess (proposal/report/contract/
     * plan/deck over note/minute). Populated by the aggregator after extraction.
     */
    highValueDocs: {
      itemId: string;
      /** 0–1 composite score. Only itemIds above a threshold live here. */
      valueScore: number;
      /** Human-readable reasons the doc scored high — useful for debugging and
       *  available to the investigator as part of its context. */
      reasons: string[];
      /** Lightweight type guess for downstream prompt tuning. */
      docType: "proposal" | "report" | "contract" | "plan" | "deck" | "analysis" | "note" | "other";
    }[];
  };
}

/* ── Hypotheses (pre-investigation stubs) ─────────────────── */

export type PageType =
  | "hidden_process"
  | "people_pattern"
  | "temporal_rhythm"
  | "leak"
  | "strength"
  | "blind_spot"
  | "strategic_theme"
  | "stakeholder_map"
  /**
   * Co-pilot demo on a specific high-value document the subject authored.
   * Body has two passes: what Qorpera would have contributed during drafting,
   * and what Qorpera would improve on the finished artifact. This is the
   * sharpest demo-to-product move — the page reads like Qorpera already works.
   * Requires full document text during investigation (not just signals).
   */
  | "document_review";

export type Scope = "reader" | "teammate" | "team" | "company";

export type DocReviewBasis = "recurring_pattern" | "single_document";

export interface HypothesisStub {
  /** Local ID for downstream reference. */
  id: string;
  type: PageType;
  scope: Scope;
  /** One-sentence pattern claim that the investigation will stress-test. */
  claim: string;
  /** Draft title — Opus may rewrite during investigation. */
  workingTitle: string;
  /** The evidence backing this stub. Investigation pulls from these items. */
  supportingItemIds: string[];
  /** For reader/teammate scopes: who this is about. */
  subjectPersonId?: string;
  /**
   * For type="document_review": the specific document being reviewed. Investigator
   * will load the full document text (not just signals) and the surrounding
   * evidence (prior similar docs by the same author, related emails/meetings).
   */
  subjectItemId?: string;
  /**
   * For type="document_review": is this a recurring-pattern review (multiple
   * similar docs, full text of all available to the investigator) or a single-doc
   * review (only the one doc)? Pattern-based is preferred — it demonstrates
   * Qorpera understood the *work*, not just this one output.
   */
  basis?: DocReviewBasis;
  /**
   * For type="document_review" with basis="recurring_pattern": the other instances
   * in the pattern. Investigator receives full text of these as precedent context.
   */
  relatedItemIds?: string[];
  /** 1–10. Generator's self-assessment of how non-obvious this pattern is. */
  nonObviousness: number;
  /** 1–10. Presence of named entities, dates, amounts, phrases. Specific > generic. */
  specificity: number;
  /** Count of distinct items backing the hypothesis. Breadth counters the brittle-coincidence risk. */
  evidenceBreadth: number;
  /** What Opus should actively look for to falsify or sharpen this claim during investigation. */
  counterExamplesToProbe: string[];
}

/* ── Pages (investigation output, pre-ranking) ────────────── */

export interface Citation {
  /** itemId from SourceItem — lets UI render a footnote / tooltip. */
  itemId: string;
  timestamp: string;
  /** Type of source so the UI can render an icon (email, doc, event). */
  source: SourceKind;
  /** Short excerpt backing this citation. UI-safe to render. */
  snippet: string;
  /** Anchor text that appears inline in the body, e.g. "to Acme Corp on 14 Feb". */
  anchorText: string;
}

/**
 * A contradiction detected between this page's subject and other items.
 * Critical that `proposedUpdate` is concrete — it's the propagation move
 * that demonstrates the living-wiki moat, not just the detection.
 */
export interface Contradiction {
  /** Short description of the inconsistency ("May proposal: 30-day delivery; June kickoff: 45"). */
  claim: string;
  /** Items that would need updating if the contradiction is reconciled. */
  affectedItemIds: string[];
  /** Concrete propagation: what Qorpera would update, where, and how. Not "we'd flag it". */
  proposedUpdate: string;
}

/**
 * A downstream effect observed across the corpus — an item set something in
 * motion that's visible later in other items. Demonstrates Qorpera's ability
 * to trace influence, not just observe surface patterns.
 */
export interface DownstreamEffect {
  /** What the subject set in motion ("introduced 'Project Helios'"). */
  summary: string;
  /** Items that show the effect. Length alone conveys weight ("referenced in 17 docs, 43 emails"). */
  affectedItemIds: string[];
}

export interface Page {
  id: string;
  /** Which PageType the page is. Governs voice and UI treatment. */
  type: PageType;
  /** Scope governs voice (second-person vs named vs team/company). */
  scope: Scope;
  /** If reader/teammate scope, who the page is about. */
  subjectPersonId?: string;
  /** For type="document_review": the document this page is about. UI can link to it. */
  subjectItemId?: string;
  /** For type="document_review": is this a pattern-based review or a single-doc? */
  basis?: DocReviewBasis;
  /** For type="document_review" with basis="recurring_pattern": sibling instances quoted as precedent. */
  relatedItemIds?: string[];

  title: string;
  /** 2–3 sentence italic serif summary card on reveal. */
  summary: string;
  /** Full 300–500 word body. Contains inline [[cite:N]] markers where N indexes citations[]. */
  body: string;
  /** One paragraph — "why this matters" operationally. */
  whyItMatters: string;
  /** The living-wiki hook. 1–2 sentences on what signals Qorpera would track next to keep this page current. */
  whatQorperaWouldTrackNext: string;

  /** Proof layer. Each inline [[cite:N]] maps to citations[N]. */
  citations: Citation[];

  /**
   * Optional: contradictions the investigator surfaced. Populated primarily by
   * document_review and blind_spot pages. Each entry carries a concrete
   * propagation proposal — this is the structural moat demonstration.
   */
  contradictions?: Contradiction[];
  /**
   * Optional: downstream effects traced from the subject. Populated primarily
   * by document_review and temporal_rhythm pages. Demonstrates influence
   * tracing, not just pattern observation.
   */
  downstreamEffects?: DownstreamEffect[];

  /** 1–10 model's own assessment of reliability. Below 6 → page is demoted or rewritten. */
  confidence: number;
  /** Which delivery mode this page is tuned for — set during investigation. */
  modeSignal: "insight" | "accuracy";
  /** For the ranker: backward pointer to the stub. */
  fromHypothesisId: string;
}

/* ── Ranker policy (mode-aware) ───────────────────────────── */

export type CheckMode = "company" | "team" | "self";

export interface ScopeTarget {
  scope: Scope;
  /** Minimum count (inclusive). If the pool can't satisfy, graceful degradation kicks in. */
  min: number;
  /** Maximum count (inclusive). */
  max: number;
}

export interface RankerPolicy {
  mode: CheckMode;

  /**
   * Flexible ship count. The ranker aims for `preferred` pages when quality
   * permits, but will ship as few as `min` rather than lower the bar. A 4th
   * page is included only if it adds something the first 3 don't (different
   * scope, different type, or notably higher non-obviousness).
   */
  targetCount: { min: 3; preferred: 4 };

  /**
   * Quality floor. Pages below this confidence are dropped even if they'd
   * satisfy the scope target. Aggressive on purpose — we'd rather ship 3
   * sharp pages than 4 that include filler.
   */
  confidenceFloor: number;

  /**
   * If fewer than `targetCount.min` pages clear the floor, the ranker is
   * allowed to relax down to this floor to round out the set. Prevents
   * the "we only have 2 pages to show you" failure state while still
   * keeping weak pages out by default.
   */
  confidenceFloorRelaxed: number;

  /** Preferred scope distribution, in priority order. Ranker tries to satisfy top entries first. */
  scopeTargets: ScopeTarget[];

  /** Graceful degradation when preferred scopes can't be hit. Tried in order. */
  fallbackScopeTargets: ScopeTarget[][];

  /**
   * Soft preference for page-type diversity. When true (default), the ranker
   * tries to avoid selecting two pages of the same PageType — but will allow
   * a repeat if the duplicate-type candidate is meaningfully stronger than any
   * different-type alternative above the floor. This is what gives the
   * analysis room to produce coherent, interesting sets rather than rigidly
   * filling slots.
   */
  preferTypeDiversity: boolean;

  /**
   * When the candidate pool's average nonObviousness falls below this,
   * switch the whole report to accuracy mode — affects modeSignal on each
   * page and the surrounding copy ("four patterns we found" → "four things
   * we mapped with precision").
   */
  accuracyModeThreshold: number;
}

/** Mode-specific defaults. These are what the ranker ships with out of the box. */
export const RANKER_POLICIES: Record<CheckMode, RankerPolicy> = {
  self: {
    mode: "self",
    targetCount: { min: 3, preferred: 4 },
    confidenceFloor: 0.7,
    confidenceFloorRelaxed: 0.6,
    scopeTargets: [{ scope: "reader", min: 3, max: 4 }],
    fallbackScopeTargets: [
      // 1st fallback: 2–3 reader + 1 adjacent teammate (when reader's own data has gaps)
      [
        { scope: "reader", min: 2, max: 3 },
        { scope: "teammate", min: 1, max: 1 },
      ],
      // 2nd fallback: reader is situated inside team patterns
      [
        { scope: "reader", min: 1, max: 2 },
        { scope: "team", min: 1, max: 2 },
      ],
    ],
    preferTypeDiversity: true,
    accuracyModeThreshold: 4,
  },

  team: {
    mode: "team",
    targetCount: { min: 3, preferred: 4 },
    confidenceFloor: 0.7,
    confidenceFloorRelaxed: 0.6,
    scopeTargets: [
      { scope: "team", min: 2, max: 4 },
      { scope: "reader", min: 0, max: 1 },
      { scope: "teammate", min: 0, max: 2 },
    ],
    fallbackScopeTargets: [
      // 1st fallback: individuals' patterns when team-level patterns are thin
      [
        { scope: "team", min: 1, max: 2 },
        { scope: "teammate", min: 1, max: 2 },
        { scope: "reader", min: 0, max: 1 },
      ],
    ],
    preferTypeDiversity: true,
    accuracyModeThreshold: 4,
  },

  company: {
    mode: "company",
    targetCount: { min: 3, preferred: 4 },
    confidenceFloor: 0.7,
    confidenceFloorRelaxed: 0.6,
    scopeTargets: [
      { scope: "company", min: 2, max: 4 },
      { scope: "teammate", min: 0, max: 2 },
      { scope: "reader", min: 0, max: 1 },
    ],
    fallbackScopeTargets: [
      [
        { scope: "company", min: 1, max: 2 },
        { scope: "team", min: 1, max: 2 },
        { scope: "teammate", min: 0, max: 2 },
      ],
    ],
    preferTypeDiversity: true,
    accuracyModeThreshold: 4,
  },
};

/* ── Final delivered artifact ─────────────────────────────── */

export interface SampleRunOutput {
  /** The 3 pages in presentation order (most compelling first). */
  pages: Page[];
  /** Report-level mode — if set to "accuracy", the copy wrapping the pages reframes. */
  modeSignal: "insight" | "accuracy";
  /** Titles of the next 4–5 pages Qorpera would build with full access. Teaser section below the 3. */
  whatElseWeWouldBuild: { title: string; type: PageType; scope: Scope; oneLiner: string }[];
  /** Evidence summary for the email / UI footer — total items read, date range covered. */
  corpusSummary: {
    totalItemsRead: number;
    itemsBySource: Record<SourceKind, number>;
    dateRangeStart: string;
    dateRangeEnd: string;
  };
}

/* ── Style constraints ────────────────────────────────────── */

/**
 * Appended verbatim to every page-writing prompt during investigation.
 * These are the rules that make pages feel sharp and personal rather than
 * like a consultant template.
 */
export const STYLE_CONSTRAINTS = `STYLE CONSTRAINTS — apply without exception:

- Use specific names from the data. Never write "a client", "a colleague", or "the team member" — use the actual name (or "you" for reader-scoped pages).
- Quote at least two actual phrases from the data per page, in quotation marks.
- Cite dates or tight time windows ("over the last six weeks", "between 3 Feb and 28 Mar"). Never "recently", "often", "a while ago".
- Prefer concrete over general. "the Thursday standup" beats "weekly meetings". "three outbound proposals" beats "some proposals".
- Count things. Never "some", "many", "often" — always a number, ratio, or tight range ("3 of 5", "roughly 40%").
- Every substantive claim must carry an inline [[cite:N]] marker tying it to specific evidence in the page's citations array.
- Voice:
    • scope="reader" → second person ("you send", "your Tuesdays are")
    • scope="teammate" → the person's first name ("Maria sends", "Lars reviews")
    • scope="team" → "your team" / "the team"
    • scope="company" → the company name / "the company"
- Never negatively characterise teammates. Describe behavioural patterns neutrally; avoid judgement words ("slow", "inefficient", "drops the ball", "bottleneck" in a critical sense). Patterns, not criticisms.
- "What Qorpera would track next" is forward-looking, naming concrete signals (sources, cadences, entities) — not generic claims like "we'd monitor trends".`;

/**
 * Extra rules layered on top of STYLE_CONSTRAINTS when writing a
 * document_review page. The three-beat body discipline plus propagation
 * requirements are what distinguish a co-pilot demo from a generic "here's
 * what we'd suggest" page.
 */
export const DOC_REVIEW_CONSTRAINTS = `DOCUMENT REVIEW — additional constraints:

- Body has three explicit beats, in order:
    1. Could have helped during drafting — precedent language Qorpera would have pulled from prior similar docs (quote actual phrases from those precedents), template sections it would have suggested, obvious boilerplate it would have produced. Name the precedent documents by their titles/dates and [[cite:N]] them.
    2. Downstream effects observed — what this document set in motion. Must be concretely quantified: "referenced in X docs and Y emails over Z weeks", tying to specific affected items. Populate the page's downstreamEffects[] field with at least one entry if any such effect exists. If no downstream effects are observable, say so explicitly rather than fabricate one.
    3. Contradictions and propagation — any inconsistency between this document and other items in the corpus. For each contradiction, the page must name the affected items AND state a concrete propagation proposal: what Qorpera would update, in which sections of which items, to reconcile. Populate contradictions[] with these. Vague framings like "Qorpera would flag this" are forbidden — be specific about what and where.

- Do not write a fourth "what you did well" beat. Positive characterisation requires deep role context we don't have yet. Stick to the three concrete beats.

- Precedents MAY be quoted verbatim when full text is available to you. Downstream and contradiction items MUST be cited by itemId/title, not quoted beyond a short excerpt — we don't want to regurgitate other documents at length.

- If basis="recurring_pattern": frame the subject as "the latest in a sequence" from the start. Reference the pattern explicitly ("across the last four of these…"). A pattern-based review is qualitatively different from a single-doc review — lean into that.

- If basis="single_document": acknowledge the one-off nature briefly. Single-doc reviews are weaker than pattern reviews; do not overclaim.`;
