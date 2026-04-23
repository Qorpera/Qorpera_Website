import type {
  EvidenceDatabase,
  HypothesisStub,
  Page,
  Citation,
  Contradiction,
  DownstreamEffect,
  SourceItem,
  Signal,
} from "./pipeline-schema";
import { STYLE_CONSTRAINTS, DOC_REVIEW_CONSTRAINTS } from "./pipeline-schema";
import type { ReaderContext } from "./types";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — hypothesis investigation.

   One Opus call per hypothesis stub, turning the stub into a full
   Page with inline citations, contradictions + propagation, and
   downstream effects where observable. Runs 3 in parallel (Opus
   rate limits are tighter than Haiku's).

   Two context shapes:
     • Standard (8 types): signals from supporting items + excerpts
     • document_review: full text of subject doc + full text of
       precedent docs (pattern basis) + downstream items

   Cost: ~15K in + 1.2K out Opus per call ≈ $0.31.
   4–6 investigations × ~$0.31 = $1.20–1.80 per run.
   ────────────────────────────────────────────────────────────── */

const OPUS_MODEL = "claude-opus-4-7";
const OPUS_ENDPOINT = "https://api.anthropic.com/v1/messages";
const MAX_ATTEMPTS = 3;
const DEFAULT_CONCURRENCY = 3;

const DOC_EXCERPT_CAP = 6000; // characters of subject/precedent doc text preserved
const ITEM_EXCERPT_CAP = 400;

/* ── Context shape per investigation ──────────────────────── */

interface ItemSummary {
  itemId: string;
  source: string;
  timestamp: string;
  title: string;
  readerRole: string;
  participants: string[]; // display names
  excerpt: string;
  signals: SignalSummary;
}

interface SignalSummary {
  topics: string[];
  entities: Array<{ name: string; kind: string }>;
  amounts: Array<{ value: number; currency: string; context: string }>;
  dates: Array<{ iso: string; context: string }>;
  commitments: Array<{ speaker: string; commitment: string }>;
  requests: Array<{ asker: string; request: string; resolved: boolean }>;
  decisions: Array<{ decision: string; participants: string[] }>;
  quotedPhrases: string[];
  sentiment?: string;
  isRecurring?: boolean;
}

interface DocumentInvestigationContext {
  subjectDoc: {
    itemId: string;
    title: string;
    timestamp: string;
    readerRole: string;
    participants: string[];
    fullText: string;
    signals: SignalSummary;
  };
  precedentDocs?: Array<{
    itemId: string;
    title: string;
    timestamp: string;
    fullText: string;
  }>;
  downstreamItems: Array<{
    itemId: string;
    source: string;
    timestamp: string;
    title: string;
    excerpt: string;
  }>;
  supportingItems: ItemSummary[];
}

interface StandardInvestigationContext {
  supportingItems: ItemSummary[];
  /** Counter-search pool — items adjacent in topic/participants that could falsify. */
  counterExampleItems: ItemSummary[];
}

type InvestigationContext =
  | { kind: "standard"; data: StandardInvestigationContext }
  | { kind: "document_review"; data: DocumentInvestigationContext };

/* ── Helpers: build signal summaries from a signal list ───── */

function summariseSignals(signals: Signal[]): SignalSummary {
  const s: SignalSummary = {
    topics: [],
    entities: [],
    amounts: [],
    dates: [],
    commitments: [],
    requests: [],
    decisions: [],
    quotedPhrases: [],
  };
  for (const sig of signals) {
    switch (sig.kind) {
      case "topic_tag": {
        const v = sig.value as { tag?: string } | null;
        if (v?.tag && !s.topics.includes(v.tag)) s.topics.push(v.tag);
        break;
      }
      case "entity_mention": {
        const v = sig.value as { kind?: string; name?: string } | null;
        if (v?.name) s.entities.push({ name: v.name, kind: v.kind ?? "other" });
        break;
      }
      case "amount": {
        const v = sig.value as { value?: number; currency?: string; context?: string } | null;
        if (v && typeof v.value === "number") {
          s.amounts.push({
            value: v.value,
            currency: v.currency ?? "",
            context: v.context ?? "",
          });
        }
        break;
      }
      case "date_mention": {
        const v = sig.value as { iso?: string; context?: string } | null;
        if (v?.iso) s.dates.push({ iso: v.iso, context: v.context ?? "" });
        break;
      }
      case "commitment": {
        const v = sig.value as { speaker?: string; commitment?: string } | null;
        if (v?.speaker && v?.commitment) {
          s.commitments.push({ speaker: v.speaker, commitment: v.commitment });
        }
        break;
      }
      case "request": {
        const v = sig.value as {
          asker?: string;
          request?: string;
          resolved?: boolean;
        } | null;
        if (v?.asker && v?.request) {
          s.requests.push({
            asker: v.asker,
            request: v.request,
            resolved: !!v.resolved,
          });
        }
        break;
      }
      case "decision": {
        const v = sig.value as { decision?: string; participants?: string[] } | null;
        if (v?.decision) {
          s.decisions.push({
            decision: v.decision,
            participants: v.participants ?? [],
          });
        }
        break;
      }
      case "quoted_phrase": {
        const v = sig.value as { phrase?: string } | null;
        if (v?.phrase) s.quotedPhrases.push(v.phrase);
        break;
      }
      case "sentiment": {
        const v = sig.value as { sentiment?: string } | null;
        if (v?.sentiment) s.sentiment = v.sentiment;
        break;
      }
      case "cadence_hint": {
        s.isRecurring = true;
        break;
      }
    }
  }
  return s;
}

function excerpt(text: string, n: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length <= n ? t : t.slice(0, n) + "…";
}

function truncatePreservingEnds(text: string, cap: number): string {
  if (!text) return "";
  if (text.length <= cap) return text;
  const head = Math.floor(cap * 0.7);
  const tail = cap - head - 20;
  return `${text.slice(0, head)}\n\n[…truncated…]\n\n${text.slice(-tail)}`;
}

function personNames(personIds: string[], db: EvidenceDatabase): string[] {
  return personIds
    .map((pid) => db.people[pid]?.displayName)
    .filter((n): n is string => !!n);
}

function itemToSummary(itemId: string, db: EvidenceDatabase): ItemSummary | null {
  const item = db.items[itemId];
  if (!item) return null;
  const sigs = db.signalsByItem[itemId] ?? [];
  return {
    itemId,
    source: item.source,
    timestamp: item.timestamp,
    title: item.title,
    readerRole: item.readerRole,
    participants: personNames(item.participantIds, db),
    excerpt: excerpt(item.rawText, ITEM_EXCERPT_CAP),
    signals: summariseSignals(sigs),
  };
}

/* ── Downstream-reference discovery (investigator-local) ──── */

function findDownstreamItemIds(
  subject: SourceItem,
  db: EvidenceDatabase
): string[] {
  const titleKey = subject.title.toLowerCase().trim();
  if (titleKey.length < 8) return [];
  const out: string[] = [];
  for (const id of db.indices.byTime) {
    if (id === subject.itemId) continue;
    const other = db.items[id];
    if (!other) continue;
    if (other.timestamp <= subject.timestamp) continue;
    const hay = (other.title + "\n" + other.rawText).toLowerCase();
    if (hay.includes(titleKey)) out.push(id);
  }
  return out;
}

/* ── Counter-example pool (for standard hypotheses) ───────── */

function buildCounterExamplePool(
  stub: HypothesisStub,
  db: EvidenceDatabase,
  maxItems = 20
): ItemSummary[] {
  const supportSet = new Set(stub.supportingItemIds);
  const supportTopics = new Set<string>();
  const supportParticipants = new Set<string>();

  for (const id of stub.supportingItemIds) {
    const sigs = db.signalsByItem[id] ?? [];
    for (const sig of sigs) {
      if (sig.kind === "topic_tag") {
        const v = sig.value as { tag?: string } | null;
        if (v?.tag) supportTopics.add(v.tag);
      }
    }
    const item = db.items[id];
    if (item) for (const pid of item.participantIds) supportParticipants.add(pid);
  }

  const scored: Array<{ id: string; score: number }> = [];
  for (const id of db.indices.byTime) {
    if (supportSet.has(id)) continue;
    const item = db.items[id];
    if (!item) continue;

    let score = 0;
    for (const pid of item.participantIds) if (supportParticipants.has(pid)) score += 1;
    for (const sig of db.signalsByItem[id] ?? []) {
      if (sig.kind === "topic_tag") {
        const v = sig.value as { tag?: string } | null;
        if (v?.tag && supportTopics.has(v.tag)) score += 1;
      }
    }
    if (score > 0) scored.push({ id, score });
  }
  scored.sort((a, b) => b.score - a.score);

  return scored
    .slice(0, maxItems)
    .map((s) => itemToSummary(s.id, db))
    .filter((x): x is ItemSummary => x !== null);
}

/* ── Context assembly per stub ────────────────────────────── */

function assembleContext(
  stub: HypothesisStub,
  db: EvidenceDatabase
): InvestigationContext {
  if (stub.type === "document_review" && stub.subjectItemId) {
    const subject = db.items[stub.subjectItemId];
    if (!subject) {
      // The ranker shouldn't send us an invalid stub, but fail soft: treat as standard
      return {
        kind: "standard",
        data: {
          supportingItems: stub.supportingItemIds
            .map((id) => itemToSummary(id, db))
            .filter((x): x is ItemSummary => x !== null),
          counterExampleItems: buildCounterExamplePool(stub, db),
        },
      };
    }

    const subjectSummary = {
      itemId: subject.itemId,
      title: subject.title,
      timestamp: subject.timestamp,
      readerRole: subject.readerRole,
      participants: personNames(subject.participantIds, db),
      fullText: truncatePreservingEnds(subject.rawText, DOC_EXCERPT_CAP),
      signals: summariseSignals(db.signalsByItem[subject.itemId] ?? []),
    };

    let precedentDocs: DocumentInvestigationContext["precedentDocs"];
    if (stub.basis === "recurring_pattern" && stub.relatedItemIds?.length) {
      precedentDocs = stub.relatedItemIds
        .map((id) => db.items[id])
        .filter((item): item is SourceItem => !!item)
        .map((item) => ({
          itemId: item.itemId,
          title: item.title,
          timestamp: item.timestamp,
          fullText: truncatePreservingEnds(item.rawText, DOC_EXCERPT_CAP),
        }));
    }

    const downstreamIds = findDownstreamItemIds(subject, db);
    const downstreamItems = downstreamIds
      .map((id) => {
        const item = db.items[id];
        if (!item) return null;
        return {
          itemId: item.itemId,
          source: item.source,
          timestamp: item.timestamp,
          title: item.title,
          excerpt: excerpt(item.rawText, ITEM_EXCERPT_CAP),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const supportingItems = stub.supportingItemIds
      .filter((id) => id !== subject.itemId) // already in subjectDoc
      .map((id) => itemToSummary(id, db))
      .filter((x): x is ItemSummary => x !== null);

    return {
      kind: "document_review",
      data: {
        subjectDoc: subjectSummary,
        precedentDocs,
        downstreamItems,
        supportingItems,
      },
    };
  }

  // Standard path
  const supportingItems = stub.supportingItemIds
    .map((id) => itemToSummary(id, db))
    .filter((x): x is ItemSummary => x !== null);
  const counterExampleItems = buildCounterExamplePool(stub, db);
  return { kind: "standard", data: { supportingItems, counterExampleItems } };
}

/* ── Prompt construction ──────────────────────────────────── */

const INVESTIGATION_SYSTEM_CORE = `You are an investigator writing a single wiki page from a specific hypothesis about a business's operations. You have been given the hypothesis stub (the claim to stress-test), supporting items, and related context.

Your job is to CONCLUDE, not to explore. Probe the counter-examples, yes — but once you know what the evidence supports, commit and write the page. Do not produce exploratory prose, hedging, thinking-out-loud, or meta-commentary about your own reasoning. The reader sees the page, not your process.

Three rules that follow from this:
  • Reach a position. If the evidence supports the hypothesis at claimed strength, write it. If weaker, sharpen or narrow the claim to what the evidence actually supports. If the counter-examples overwhelm the supporting items, the right confidence is low (0.3–0.5) and the page should acknowledge the narrower claim — not pretend the original held.
  • Respect the length bound. 300–500 words of body, hard. If the evidence only supports 250 words, write 250 — do not pad. Pages feel sharper when they stop as soon as they've landed the point.
  • No restatement. Don't recap the stub, don't introduce yourself, don't narrate transitions ("now let's examine…"). Go straight to the finding.

Confidence should reflect what you actually found, not what you hoped to find.

OUTPUT SHAPE — return ONLY a JSON object, no preamble, no markdown:

{
  "title":                      "<concrete, specific, 6–10 words>",
  "summary":                    "<2–3 sentence card summary; written in the same voice as the body>",
  "body":                       "<300–500 words. Every substantive claim carries [[cite:N]] where N is a 1-based index into citations>",
  "whyItMatters":               "<one paragraph — operational relevance of this pattern>",
  "whatQorperaWouldTrackNext":  "<1–2 sentences — concrete signals Qorpera would watch to keep this page current. Name specific sources, cadences, entities. Not 'we'd monitor trends'.>",
  "citations": [
    { "itemId": "<itemId from context>", "timestamp": "<ISO>", "source": "gmail"|"drive"|"calendar", "snippet": "<≤200 chars verbatim from the item>", "anchorText": "<how this citation reads inline, e.g. 'sent to Acme Corp, 14 Feb'>" }
  ],
  "contradictions": [   <!-- optional; populate when you find inconsistencies -->
    { "claim": "<the inconsistency>", "affectedItemIds": ["<itemIds from context>"], "proposedUpdate": "<concrete propagation: what Qorpera would change, where>" }
  ],
  "downstreamEffects": [   <!-- optional; populate when observable -->
    { "summary": "<what this set in motion, with count>", "affectedItemIds": ["<itemIds from context>"] }
  ],
  "confidence": 0..1,
  "modeSignal": "insight" | "accuracy"
}

modeSignal rubric:
- "insight" when the page reveals a genuinely non-obvious pattern — the reader says "how did you know that?"
- "accuracy" when the value is precision over revelation — "here's exactly how X runs, to the day". Use this when the data is thin on surprise but rich on specificity.

${STYLE_CONSTRAINTS}`;

function buildSystemPrompt(stub: HypothesisStub): string {
  const voiceBlock = (() => {
    switch (stub.scope) {
      case "reader":
        return `VOICE: second person ("you send", "your Tuesdays"). The reader is the subject.`;
      case "teammate":
        return `VOICE: the teammate's first name ("Maria sends", "Lars reviews"). The subject is a specific named person, not the reader.`;
      case "team":
        return `VOICE: "your team" / "the team". No single named subject.`;
      case "company":
        return `VOICE: the company name or "the company". No single named subject.`;
    }
  })();

  const typeBlock =
    stub.type === "document_review"
      ? `\n${DOC_REVIEW_CONSTRAINTS}`
      : "";

  return `${INVESTIGATION_SYSTEM_CORE}\n\n${voiceBlock}${typeBlock}`;
}

function buildUserPrompt(
  stub: HypothesisStub,
  ctx: InvestigationContext,
  readerDisplayName: string
): string {
  const stubBlock = `HYPOTHESIS STUB TO INVESTIGATE:
${JSON.stringify(
  {
    id: stub.id,
    type: stub.type,
    scope: stub.scope,
    claim: stub.claim,
    workingTitle: stub.workingTitle,
    basis: stub.basis,
    nonObviousness: stub.nonObviousness,
    specificity: stub.specificity,
    counterExamplesToProbe: stub.counterExamplesToProbe,
  },
  null,
  2
)}

Reader name for voice rules: "${readerDisplayName}"`;

  if (ctx.kind === "document_review") {
    const d = ctx.data;
    return `${stubBlock}

SUBJECT DOCUMENT (full text available — you may quote verbatim):
${JSON.stringify(
  {
    itemId: d.subjectDoc.itemId,
    title: d.subjectDoc.title,
    timestamp: d.subjectDoc.timestamp,
    readerRole: d.subjectDoc.readerRole,
    participants: d.subjectDoc.participants,
    signals: d.subjectDoc.signals,
  },
  null,
  2
)}

FULL TEXT:
---
${d.subjectDoc.fullText}
---

${
  d.precedentDocs && d.precedentDocs.length > 0
    ? `PRECEDENT DOCUMENTS (full text — quote verbatim for "could have helped" pulls):
${d.precedentDocs
  .map(
    (p) =>
      `--- Precedent: ${p.title} (${p.timestamp}, itemId: ${p.itemId}) ---\n${p.fullText}`
  )
  .join("\n\n")}
`
    : ""
}

DOWNSTREAM ITEMS (things that came after the subject and reference it — candidates for downstreamEffects and contradictions):
${JSON.stringify(d.downstreamItems, null, 2)}

OTHER SUPPORTING ITEMS (summaries only — do NOT quote these verbatim beyond the short snippet in citations):
${JSON.stringify(d.supportingItems, null, 2)}

Write the Page JSON now.`;
  }

  // Standard context
  const s = ctx.data;
  return `${stubBlock}

SUPPORTING ITEMS (the items the stub cites as evidence for the pattern):
${JSON.stringify(s.supportingItems, null, 2)}

COUNTER-EXAMPLE POOL (adjacent items — check these for evidence that would falsify the claim):
${JSON.stringify(s.counterExampleItems, null, 2)}

Write the Page JSON now.`;
}

/* ── Opus call with retry ─────────────────────────────────── */

async function callOpus(system: string, user: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  let lastErr: Error | null = null;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(OPUS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: OPUS_MODEL,
        max_tokens: 4000,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });

    if (res.ok) {
      const data = await res.json();
      const text =
        data.content?.[0]?.type === "text" ? (data.content[0].text as string) : "";
      if (!text) throw new Error("Empty response from Anthropic");
      return text;
    }

    const retryable = res.status === 429 || res.status >= 500;
    const body = await res.text().catch(() => "");
    lastErr = new Error(`Anthropic Opus ${res.status}: ${body.slice(0, 200)}`);
    if (!retryable || attempt === MAX_ATTEMPTS) break;

    const retryAfterHeader = res.headers.get("retry-after");
    const retryAfterMs = retryAfterHeader ? parseInt(retryAfterHeader, 10) * 1000 : 0;
    const backoffMs = retryAfterMs > 0 ? retryAfterMs : 2000 * Math.pow(2, attempt - 1);
    await new Promise((r) => setTimeout(r, backoffMs));
  }
  throw lastErr ?? new Error("Opus call failed");
}

/* ── Response parsing + validation ────────────────────────── */

interface RawPage {
  title?: string;
  summary?: string;
  body?: string;
  whyItMatters?: string;
  whatQorperaWouldTrackNext?: string;
  citations?: Array<{
    itemId?: string;
    timestamp?: string;
    source?: string;
    snippet?: string;
    anchorText?: string;
  }>;
  contradictions?: Array<{
    claim?: string;
    affectedItemIds?: string[];
    proposedUpdate?: string;
  }>;
  downstreamEffects?: Array<{
    summary?: string;
    affectedItemIds?: string[];
  }>;
  confidence?: number;
  modeSignal?: string;
}

function clamp01(n: unknown): number {
  if (typeof n !== "number" || !isFinite(n)) return 0.5;
  return Math.max(0, Math.min(1, n));
}

function parseAndValidate(
  responseText: string,
  stub: HypothesisStub,
  db: EvidenceDatabase
): Omit<Page, "id" | "type" | "scope" | "fromHypothesisId"> & {
  // returns the investigator-produced body — the caller merges identity fields
  __placeholder?: never;
} {
  const cleaned = responseText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace < 0 || lastBrace <= firstBrace) {
    throw new Error("No JSON object in investigator response");
  }
  const raw = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as RawPage;

  const validItemIds = new Set(db.indices.byTime);

  // Citations: keep only those that reference real items.
  const citationsRaw = Array.isArray(raw.citations) ? raw.citations : [];
  const citations: Citation[] = [];
  for (const c of citationsRaw) {
    if (
      c.itemId &&
      validItemIds.has(c.itemId) &&
      typeof c.snippet === "string" &&
      typeof c.anchorText === "string"
    ) {
      const item = db.items[c.itemId];
      citations.push({
        itemId: c.itemId,
        timestamp: c.timestamp ?? item.timestamp,
        source: (c.source ?? item.source) as Citation["source"],
        snippet: c.snippet.slice(0, 220),
        anchorText: c.anchorText.slice(0, 80),
      });
    }
  }
  if (citations.length === 0) {
    throw new Error("Investigator produced no valid citations");
  }

  // Contradictions: propagate only those with a concrete proposedUpdate.
  const contradictions: Contradiction[] | undefined = Array.isArray(raw.contradictions)
    ? raw.contradictions
        .filter(
          (c): c is Required<Pick<Contradiction, "claim" | "proposedUpdate">> & {
            affectedItemIds?: string[];
          } =>
            typeof c.claim === "string" &&
            typeof c.proposedUpdate === "string" &&
            c.proposedUpdate.trim().length > 10
        )
        .map((c) => ({
          claim: c.claim,
          affectedItemIds: (c.affectedItemIds ?? []).filter((id) => validItemIds.has(id)),
          proposedUpdate: c.proposedUpdate,
        }))
    : undefined;

  const downstreamEffects: DownstreamEffect[] | undefined = Array.isArray(raw.downstreamEffects)
    ? raw.downstreamEffects
        .filter((d): d is Required<Pick<DownstreamEffect, "summary">> & {
          affectedItemIds?: string[];
        } => typeof d.summary === "string" && d.summary.trim().length > 0)
        .map((d) => ({
          summary: d.summary,
          affectedItemIds: (d.affectedItemIds ?? []).filter((id) => validItemIds.has(id)),
        }))
    : undefined;

  const title = (raw.title ?? stub.workingTitle).toString();
  const summary = (raw.summary ?? "").toString();
  const body = (raw.body ?? "").toString();
  const whyItMatters = (raw.whyItMatters ?? "").toString();
  const whatNext = (raw.whatQorperaWouldTrackNext ?? "").toString();
  const confidence = clamp01(raw.confidence);
  const modeSignal: "insight" | "accuracy" =
    raw.modeSignal === "accuracy" ? "accuracy" : "insight";

  if (!body || body.length < 200) throw new Error("Investigator body too short");
  if (!whyItMatters) throw new Error("Investigator missing whyItMatters");
  if (!whatNext) throw new Error("Investigator missing whatQorperaWouldTrackNext");

  return {
    title,
    summary,
    body,
    whyItMatters,
    whatQorperaWouldTrackNext: whatNext,
    citations,
    ...(contradictions && contradictions.length ? { contradictions } : {}),
    ...(downstreamEffects && downstreamEffects.length ? { downstreamEffects } : {}),
    confidence,
    modeSignal,
    // stub-backed identity fields (filled by merge)
    subjectPersonId: stub.subjectPersonId,
    subjectItemId: stub.subjectItemId,
    basis: stub.basis,
    relatedItemIds: stub.relatedItemIds,
  };
}

/* ── Public API ───────────────────────────────────────────── */

/**
 * Investigate a single hypothesis. Returns the finished Page, or null if
 * the investigator's output was unusable (missing citations, too-short body,
 * API failure). The ranker filters nulls.
 */
export async function investigate(
  stub: HypothesisStub,
  db: EvidenceDatabase,
  readerContext: ReaderContext
): Promise<Page | null> {
  const readerDisplayName =
    db.people[db.readerId]?.displayName ?? readerContext.readerName ?? "you";

  const ctx = assembleContext(stub, db);
  const system = buildSystemPrompt(stub);
  const user = buildUserPrompt(stub, ctx, readerDisplayName);

  try {
    const text = await callOpus(system, user);
    const parsed = parseAndValidate(text, stub, db);
    const page: Page = {
      id: `page_${stub.id}`,
      type: stub.type,
      scope: stub.scope,
      subjectPersonId: parsed.subjectPersonId,
      subjectItemId: parsed.subjectItemId,
      basis: parsed.basis,
      relatedItemIds: parsed.relatedItemIds,
      title: parsed.title,
      summary: parsed.summary,
      body: parsed.body,
      whyItMatters: parsed.whyItMatters,
      whatQorperaWouldTrackNext: parsed.whatQorperaWouldTrackNext,
      citations: parsed.citations,
      contradictions: parsed.contradictions,
      downstreamEffects: parsed.downstreamEffects,
      confidence: parsed.confidence,
      modeSignal: parsed.modeSignal,
      fromHypothesisId: stub.id,
    };
    return page;
  } catch (err) {
    console.warn(
      `[wiki-sample/investigator] Stub ${stub.id} (${stub.type}) failed: ${err instanceof Error ? err.message : String(err)}`
    );
    return null;
  }
}

/**
 * Investigate a batch of hypotheses in parallel, capped at `concurrency`.
 * Opus rate limits make 3 parallel a safe default. For 4–6 stubs the total
 * wall time is roughly 1–1.5 minutes.
 */
export async function investigateBatch(
  stubs: HypothesisStub[],
  db: EvidenceDatabase,
  readerContext: ReaderContext,
  options: { concurrency?: number; onProgress?: (done: number, total: number) => void } = {}
): Promise<Page[]> {
  const concurrency = options.concurrency ?? DEFAULT_CONCURRENCY;
  const results: Array<Page | null> = new Array(stubs.length);
  let nextIndex = 0;
  let done = 0;

  async function worker() {
    while (true) {
      const i = nextIndex++;
      if (i >= stubs.length) return;
      results[i] = await investigate(stubs[i], db, readerContext);
      done++;
      options.onProgress?.(done, stubs.length);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, stubs.length) }, () => worker())
  );
  return results.filter((p): p is Page => p !== null);
}
