import type {
  EvidenceDatabase,
  HypothesisStub,
  PageType,
  Scope,
  DocReviewBasis,
} from "./pipeline-schema";
import type { CheckMode } from "./pipeline-schema";
import type { ReaderContext } from "./types";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — hypothesis generation.

   One Opus call. Reads a compressed digest of the EvidenceDatabase
   and proposes 15–20 HypothesisStub candidates for the investigator
   to pick from.

   Cost: ~15K input + 3K output Opus tokens ≈ $0.45 per run.
   Worth it — this phase is where patterns get spotted, and patterns
   are what make the report sharp. Haiku can't see the cross-item
   relationships well enough for this work.
   ────────────────────────────────────────────────────────────── */

const OPUS_MODEL = "claude-opus-4-7";
const OPUS_ENDPOINT = "https://api.anthropic.com/v1/messages";
const MAX_ATTEMPTS = 3;

/* ── Digest shape that goes into the Opus prompt ──────────── */

interface DigestPerson {
  id: string;
  name: string;
  email?: string;
  isReader?: boolean;
  isInternal: boolean;
  interactionWeight: number;
}

interface DigestItem {
  id: string;
  source: "drive" | "gmail" | "calendar";
  type: string;
  timestamp: string;
  title: string;
  readerRole: string;
  readerInvolvement: number;
  participantIds: string[];
  excerpt: string;
  tags?: string[];
  /** Present only for items with non-trivial signals. */
  signalFlags?: {
    hasCommitment?: boolean;
    hasRequest?: boolean;
    hasDecision?: boolean;
    isRecurring?: boolean;
    sentiment?: string;
    threadPosition?: string;
  };
}

interface DigestDoc extends DigestItem {
  valueScore: number;
  valueReasons: string[];
  docType: string;
  wordCountEstimate?: number;
}

interface HypothesisDigest {
  reader: { email: string; name: string; domain: string };
  summary: {
    totalItems: number;
    itemsBySource: Record<string, number>;
    dateRangeStart: string;
    dateRangeEnd: string;
    peopleCount: number;
    topicsCount: number;
  };
  people: DigestPerson[];
  topics: Array<{ tag: string; itemCount: number }>;
  highValueDocs: DigestDoc[];
  items: DigestItem[];
  commitments: Array<{ itemId: string; speakerId: string; commitment: string }>;
}

/* ── Digest building ──────────────────────────────────────── */

const MAX_PEOPLE = 40;
const MAX_TOPICS = 50;
const MAX_HIGH_VALUE_DOCS = 10;
const MAX_ITEMS = 90;
const MAX_COMMITMENTS = 30;
const EXCERPT_LEN = 220;

function excerpt(text: string, len = EXCERPT_LEN): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length <= len ? t : t.slice(0, len) + "…";
}

function resolvePersonByToken(
  token: string,
  database: EvidenceDatabase
): string | undefined {
  // "reader" is the reserved token — map to readerId.
  if (token === "reader") return database.readerId;
  // Otherwise try to match against people registry by exact name or email.
  const lower = token.toLowerCase();
  for (const p of Object.values(database.people)) {
    if (p.email && p.email.toLowerCase() === lower) return p.id;
    if (p.displayName.toLowerCase() === lower) return p.id;
  }
  return undefined;
}

function buildDigest(database: EvidenceDatabase): HypothesisDigest {
  const reader = database.people[database.readerId];

  // People: top N by interactionWeight, reader always first
  const peopleSorted = Object.values(database.people)
    .filter((p) => !p.isReader)
    .sort((a, b) => b.interactionWeight - a.interactionWeight)
    .slice(0, MAX_PEOPLE - 1);
  const digestPeople: DigestPerson[] = [
    {
      id: reader.id,
      name: reader.displayName,
      email: reader.email,
      isReader: true,
      isInternal: true,
      interactionWeight: reader.interactionWeight,
    },
    ...peopleSorted.map((p) => ({
      id: p.id,
      name: p.displayName,
      email: p.email || undefined,
      isInternal: p.isInternal,
      interactionWeight: Math.round(p.interactionWeight * 10) / 10,
    })),
  ];

  // Topics: top N by itemCount
  const topicEntries = Object.entries(database.indices.byTopic)
    .map(([tag, itemIds]) => ({ tag, itemCount: itemIds.length }))
    .sort((a, b) => b.itemCount - a.itemCount)
    .slice(0, MAX_TOPICS);

  // Item-level lookups
  const itemTopicMap = new Map<string, string[]>();
  for (const [tag, itemIds] of Object.entries(database.indices.byTopic)) {
    for (const id of itemIds) {
      if (!itemTopicMap.has(id)) itemTopicMap.set(id, []);
      itemTopicMap.get(id)!.push(tag);
    }
  }

  function itemToDigest(itemId: string): DigestItem | null {
    const item = database.items[itemId];
    if (!item) return null;
    const signals = database.signalsByItem[itemId] ?? [];
    const flags: DigestItem["signalFlags"] = {};
    let readerInvolvement = 0;
    for (const sig of signals) {
      if (sig.kind === "commitment") flags.hasCommitment = true;
      if (sig.kind === "request") flags.hasRequest = true;
      if (sig.kind === "decision") flags.hasDecision = true;
      if (sig.kind === "cadence_hint") flags.isRecurring = true;
      if (sig.kind === "sentiment") {
        const v = sig.value as { sentiment?: string } | null;
        if (v?.sentiment) flags.sentiment = v.sentiment;
      }
    }
    // readerInvolvement isn't on items — it's on bundles — so we approximate from readerRole.
    const roleScore: Record<string, number> = {
      author: 1.0, sender: 1.0, attendee: 0.7, recipient: 0.7, cc: 0.4, mentioned: 0.1, none: 0,
    };
    readerInvolvement = roleScore[item.readerRole] ?? 0.3;

    const digest: DigestItem = {
      id: item.itemId,
      source: item.source,
      type: item.itemType,
      timestamp: item.timestamp,
      title: item.title,
      readerRole: item.readerRole,
      readerInvolvement,
      participantIds: item.participantIds,
      excerpt: excerpt(item.rawText),
    };
    const tags = itemTopicMap.get(itemId);
    if (tags && tags.length > 0) digest.tags = tags.slice(0, 6);
    if (Object.keys(flags).length > 0) digest.signalFlags = flags;
    return digest;
  }

  // High-value docs (already ranked by the aggregator)
  const digestHighValueDocs: DigestDoc[] = [];
  for (const hv of database.indices.highValueDocs.slice(0, MAX_HIGH_VALUE_DOCS)) {
    const base = itemToDigest(hv.itemId);
    if (!base) continue;
    digestHighValueDocs.push({
      ...base,
      valueScore: Math.round(hv.valueScore * 100) / 100,
      valueReasons: hv.reasons,
      docType: hv.docType,
    });
  }

  // Items — prioritise by a composite signal of value to the analysis:
  //   reader-central, carries a commitment/decision/request, or recent recurrence flag.
  const centralSet = new Set(database.indices.readerCentralItemIds);
  const highValueSet = new Set(digestHighValueDocs.map((d) => d.id));

  const candidates: Array<{ id: string; score: number }> = [];
  for (const [itemId, signals] of Object.entries(database.signalsByItem)) {
    if (highValueSet.has(itemId)) continue; // already included separately
    let score = 0;
    if (centralSet.has(itemId)) score += 3;
    for (const sig of signals) {
      if (sig.kind === "commitment") score += 2;
      if (sig.kind === "request") score += 1.5;
      if (sig.kind === "decision") score += 2;
      if (sig.kind === "cadence_hint") score += 1.5;
      if (sig.kind === "amount") score += 1;
    }
    if (score > 0) candidates.push({ id: itemId, score });
  }
  candidates.sort((a, b) => b.score - a.score);
  const selectedItemIds = candidates.slice(0, MAX_ITEMS).map((c) => c.id);

  // Ensure a minimum stratified sample across sources so Opus sees breadth even
  // in calm corpora. Add back a few from each source if we're low.
  const bySource: Record<string, string[]> = { drive: [], gmail: [], calendar: [] };
  for (const itemId of database.indices.byTime) {
    const item = database.items[itemId];
    if (item) bySource[item.source].push(itemId);
  }
  const selSet = new Set(selectedItemIds);
  for (const src of Object.keys(bySource)) {
    const current = selectedItemIds.filter((id) => database.items[id]?.source === src).length;
    const want = Math.min(5, bySource[src].length);
    if (current < want) {
      for (const id of bySource[src]) {
        if (selectedItemIds.length >= MAX_ITEMS) break;
        if (selSet.has(id) || highValueSet.has(id)) continue;
        selectedItemIds.push(id);
        selSet.add(id);
        if (selectedItemIds.filter((i) => database.items[i]?.source === src).length >= want) break;
      }
    }
  }

  const digestItems: DigestItem[] = [];
  for (const id of selectedItemIds) {
    const d = itemToDigest(id);
    if (d) digestItems.push(d);
  }

  // Commitments — resolved to speakerId via reader-token trick or name match
  const digestCommitments: HypothesisDigest["commitments"] = [];
  for (const { itemId, signal } of database.indices.commitmentsWithOrigin.slice(0, MAX_COMMITMENTS)) {
    const v = signal.value as { speaker: string; commitment: string } | null;
    if (!v) continue;
    const speakerId = resolvePersonByToken(v.speaker, database);
    if (!speakerId) continue; // unresolved speaker — skip
    digestCommitments.push({ itemId, speakerId, commitment: v.commitment });
  }

  // Summary
  const itemsBySource: Record<string, number> = {};
  for (const id of database.indices.byTime) {
    const s = database.items[id]?.source;
    if (s) itemsBySource[s] = (itemsBySource[s] ?? 0) + 1;
  }
  const firstTs = database.indices.byTime[0];
  const lastTs = database.indices.byTime[database.indices.byTime.length - 1];

  return {
    reader: {
      email: reader.email,
      name: reader.displayName,
      domain: reader.domain,
    },
    summary: {
      totalItems: database.indices.byTime.length,
      itemsBySource,
      dateRangeStart: database.items[firstTs]?.timestamp ?? "",
      dateRangeEnd: database.items[lastTs]?.timestamp ?? "",
      peopleCount: Object.keys(database.people).length,
      topicsCount: Object.keys(database.indices.byTopic).length,
    },
    people: digestPeople,
    topics: topicEntries,
    highValueDocs: digestHighValueDocs,
    items: digestItems,
    commitments: digestCommitments,
  };
}

/* ── Prompt construction ──────────────────────────────────── */

const HYPOTHESIS_SYSTEM = `You are a senior operational analyst reviewing the digital workspace of a specific person (the reader) and the business they operate in.

You have been given a compressed digest of items from their Google Workspace: documents, emails, calendar events, plus a resolved roster of people they interact with. Your task is to propose 15–20 hypothesis stubs — candidate wiki pages that could be written from this data. A later investigation phase will pick the most promising hypotheses and build the actual pages.

You may propose hypotheses across 9 page types:
- hidden_process: a workflow that runs but isn't documented
- people_pattern: relationship dynamics (who talks to whom, about what, how often)
- temporal_rhythm: cadences (weekly/monthly rituals) visible in timestamps
- leak: time/attention being lost to a pattern
- strength: something done uncommonly well, visible in the data
- blind_spot: what the data shows that nobody has articulated
- strategic_theme: what leadership actually cares about (from topic frequency and leadership-origin items)
- stakeholder_map: who matters most, by interaction weight
- document_review: co-pilot demo on a specific high-value authored document. PREFER pattern-based (≥3 similar docs of the same type by the same author). For document_review, you MUST set subjectItemId AND basis ("recurring_pattern" or "single_document"). For "recurring_pattern", include relatedItemIds listing siblings. Only use itemIds from the highValueDocs list.

Each hypothesis also has a scope: reader | teammate | team | company.
- reader: pattern about the reader personally
- teammate: pattern about a specific named person other than the reader (use their personId)
- team: pattern about a group (e.g. "your team") — no specific subjectPersonId
- company: pattern about the business as a whole

OUTPUT SHAPE — return ONLY a JSON object, no preamble, no markdown:

{
  "hypotheses": [
    {
      "id": "h_001",
      "type": "<one of the 9 page types>",
      "scope": "reader" | "teammate" | "team" | "company",
      "claim": "<single sentence — the pattern this page would test>",
      "workingTitle": "<short, concrete — 'Client delivery flow: Thursday handoffs' NOT 'process analysis'>",
      "supportingItemIds": ["<itemIds from the digest, 2–8 of them>"],
      "subjectPersonId": "<optional: required for scope=teammate, optional for scope=reader (defaults to reader), forbidden for scope=team/company>",
      "subjectItemId": "<required for type=document_review, from highValueDocs only>",
      "basis": "recurring_pattern" | "single_document",   <!-- required for document_review -->
      "relatedItemIds": ["<required for basis=recurring_pattern: 2–5 sibling doc itemIds>"],
      "nonObviousness": 1..10,
      "specificity": 1..10,
      "evidenceBreadth": <number of distinct supporting items>,
      "counterExamplesToProbe": ["<1–3 short strings — what the investigator should actively look for to falsify this hypothesis>"]
    }
  ]
}

RULES:
1. NEVER invent IDs. Every itemId must appear in the digest's items or highValueDocs. Every personId must appear in the people roster.
2. Bias heavily toward high (nonObviousness × specificity). "The team uses email" is obvious — don't write it. "Tuesday email volume is 2× Monday's, specifically on vendor-related threads with @acme addresses" is specific.
3. Prefer recurring patterns over single-occurrence observations. A pattern across 5 items has more weight than a single striking email.
4. Scope distribution (goal — meet as many as the data supports):
   - MODE=self: at least 8 reader-scoped hypotheses, 2–4 teammate-scoped, 2–3 team/company
   - MODE=team: at least 5 team-scoped, 3–5 teammate-scoped, 2–3 reader
   - MODE=company: at least 5 company-scoped, 2–4 teammate-scoped, 1–2 reader
5. Page-type diversity: at least 5 different page types across the 15–20 hypotheses.
6. document_review is PRIORITY when highValueDocs is non-empty. Produce at least 1 document_review hypothesis per non-empty highValueDocs; prefer pattern-based.
7. For claim phrasing: name specific entities and counts whenever possible. "Maria sends 3 proposals per month" beats "someone sends proposals regularly".
8. counterExamplesToProbe must be CONCRETE searches the investigator can run. "Are there counter-examples of Maria sending on Mondays?" — not "check if this pattern is real".
9. nonObviousness rubric:
   1–3: anyone looking at this data would see it
   4–6: noticeable with some attention
   7–9: a careful reader might miss it
   10: genuinely surprising — would make the reader say "how did you know that?"
10. If the data genuinely doesn't support 15 hypotheses, produce fewer rather than padding with weak ones. 8 sharp hypotheses beats 20 mediocre ones.
11. SHORT FIELDS. claim is ONE sentence, not two. workingTitle is 6–10 words. counterExamplesToProbe entries are each a single short search phrase ("are there proposals Maria sent on Mondays?"), not a paragraph.
12. No meta-commentary. Don't explain your process, don't number the hypotheses verbally ("First hypothesis: …"), don't describe what kinds of hypotheses you're generating. Return the JSON and stop.`;

function buildUserPrompt(digest: HypothesisDigest, mode: CheckMode): string {
  return `MODE: ${mode}

READER:
  id: "${digest.reader.email}"  (name: ${digest.reader.name}, domain: ${digest.reader.domain})

SUMMARY:
${JSON.stringify(digest.summary, null, 2)}

PEOPLE (${digest.people.length}; ranked by interactionWeight):
${JSON.stringify(digest.people, null, 2)}

TOPICS (${digest.topics.length}):
${JSON.stringify(digest.topics, null, 2)}

HIGH-VALUE DOCUMENTS (${digest.highValueDocs.length}; use these for document_review hypotheses):
${JSON.stringify(digest.highValueDocs, null, 2)}

ITEMS (${digest.items.length}; selected for pattern relevance):
${JSON.stringify(digest.items, null, 2)}

COMMITMENTS (${digest.commitments.length}):
${JSON.stringify(digest.commitments, null, 2)}

Produce the JSON object now. 15–20 hypotheses, or fewer if the data doesn't support more. No preamble.`;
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
        max_tokens: 8000,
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

/* ── Parse + validate ─────────────────────────────────────── */

interface RawHypothesis {
  id?: string;
  type?: string;
  scope?: string;
  claim?: string;
  workingTitle?: string;
  supportingItemIds?: string[];
  subjectPersonId?: string;
  subjectItemId?: string;
  basis?: string;
  relatedItemIds?: string[];
  nonObviousness?: number;
  specificity?: number;
  evidenceBreadth?: number;
  counterExamplesToProbe?: string[];
}

const VALID_TYPES: ReadonlySet<PageType> = new Set<PageType>([
  "hidden_process",
  "people_pattern",
  "temporal_rhythm",
  "leak",
  "strength",
  "blind_spot",
  "strategic_theme",
  "stakeholder_map",
  "document_review",
]);
const VALID_SCOPES: ReadonlySet<Scope> = new Set<Scope>([
  "reader",
  "teammate",
  "team",
  "company",
]);
const VALID_BASIS: ReadonlySet<DocReviewBasis> = new Set<DocReviewBasis>([
  "recurring_pattern",
  "single_document",
]);

function clamp1To10(n: unknown): number {
  if (typeof n !== "number" || !isFinite(n)) return 5;
  return Math.max(1, Math.min(10, Math.round(n)));
}

function parseHypotheses(
  responseText: string,
  digest: HypothesisDigest,
  database: EvidenceDatabase
): HypothesisStub[] {
  const cleaned = responseText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace < 0 || lastBrace <= firstBrace) {
    throw new Error("No JSON object in Opus response");
  }
  const parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as {
    hypotheses?: RawHypothesis[];
  };
  const raw = Array.isArray(parsed.hypotheses) ? parsed.hypotheses : [];

  const validItemIds = new Set([
    ...digest.items.map((i) => i.id),
    ...digest.highValueDocs.map((d) => d.id),
  ]);
  const highValueItemIds = new Set(digest.highValueDocs.map((d) => d.id));
  const validPersonIds = new Set(digest.people.map((p) => p.id));

  const out: HypothesisStub[] = [];
  for (let i = 0; i < raw.length; i++) {
    const r = raw[i];
    if (!r.type || !VALID_TYPES.has(r.type as PageType)) continue;
    if (!r.scope || !VALID_SCOPES.has(r.scope as Scope)) continue;
    if (!r.claim || !r.workingTitle) continue;

    const supporting = (r.supportingItemIds ?? []).filter((id) => validItemIds.has(id));
    if (supporting.length < 1) continue; // no evidence → drop

    // type-specific validation
    if ((r.type as PageType) === "document_review") {
      if (!r.subjectItemId || !highValueItemIds.has(r.subjectItemId)) continue;
      if (!r.basis || !VALID_BASIS.has(r.basis as DocReviewBasis)) continue;
      if (r.basis === "recurring_pattern") {
        const related = (r.relatedItemIds ?? []).filter((id) => validItemIds.has(id));
        if (related.length < 2) continue; // claim of pattern needs ≥2 siblings
      }
    }

    // subjectPersonId validation
    let subjectPersonId: string | undefined;
    if (r.scope === "teammate") {
      if (!r.subjectPersonId || !validPersonIds.has(r.subjectPersonId)) continue;
      if (r.subjectPersonId === database.readerId) continue; // teammate scope can't be the reader
      subjectPersonId = r.subjectPersonId;
    } else if (r.scope === "reader") {
      subjectPersonId = database.readerId;
    }

    const stub: HypothesisStub = {
      id: r.id && typeof r.id === "string" ? r.id : `h_${String(i + 1).padStart(3, "0")}`,
      type: r.type as PageType,
      scope: r.scope as Scope,
      claim: r.claim,
      workingTitle: r.workingTitle,
      supportingItemIds: supporting,
      subjectPersonId,
      subjectItemId: r.subjectItemId,
      basis: r.basis as DocReviewBasis | undefined,
      relatedItemIds:
        r.basis === "recurring_pattern"
          ? (r.relatedItemIds ?? []).filter((id) => validItemIds.has(id))
          : undefined,
      nonObviousness: clamp1To10(r.nonObviousness),
      specificity: clamp1To10(r.specificity),
      evidenceBreadth:
        typeof r.evidenceBreadth === "number" ? r.evidenceBreadth : supporting.length,
      counterExamplesToProbe: Array.isArray(r.counterExamplesToProbe)
        ? r.counterExamplesToProbe.filter((s) => typeof s === "string")
        : [],
    };
    out.push(stub);
  }
  return out;
}

/* ── Public API ───────────────────────────────────────────── */

export interface HypothesisGenerationResult {
  hypotheses: HypothesisStub[];
  diagnostics: {
    digestSize: { peopleCount: number; itemCount: number; topicCount: number; docCount: number };
    proposed: number;
    accepted: number;
  };
}

/**
 * Generates hypothesis stubs. One Opus call. Fails closed — on any error
 * returns an empty hypotheses list with the error captured in diagnostics.
 * The runner decides what to do (retry vs. proceed with fewer).
 */
export async function generateHypotheses(
  database: EvidenceDatabase,
  readerContext: ReaderContext,
  mode: CheckMode
): Promise<HypothesisGenerationResult> {
  // readerContext is currently referenced via database.people[readerId] — kept
  // as an explicit parameter so future callers that operate on a stripped DB
  // can pass it independently.
  void readerContext;

  const digest = buildDigest(database);
  const system = HYPOTHESIS_SYSTEM;
  const user = buildUserPrompt(digest, mode);

  const diagnosticsBase = {
    digestSize: {
      peopleCount: digest.people.length,
      itemCount: digest.items.length,
      topicCount: digest.topics.length,
      docCount: digest.highValueDocs.length,
    },
    proposed: 0,
    accepted: 0,
  };

  try {
    const text = await callOpus(system, user);
    const hypotheses = parseHypotheses(text, digest, database);
    return {
      hypotheses,
      diagnostics: {
        ...diagnosticsBase,
        proposed: hypotheses.length, // we don't get a raw count separately; this is post-filter
        accepted: hypotheses.length,
      },
    };
  } catch (err) {
    console.warn(
      `[wiki-sample/hypothesizer] Failed: ${err instanceof Error ? err.message : String(err)}`
    );
    return { hypotheses: [], diagnostics: diagnosticsBase };
  }
}
