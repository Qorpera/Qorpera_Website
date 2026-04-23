import type {
  SignalBundle,
  Signal,
  EvidenceDatabase,
  Person,
  SourceItem,
  DocumentAttributes,
} from "./pipeline-schema";
import type { ReaderContext } from "./types";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — aggregator.

   Pure JS. Takes SignalBundle[] + ReaderContext and produces the
   EvidenceDatabase the hypothesis generator will read. No LLM calls.

   Two decisions baked in:
   1. Identity resolution is conservative. Email is the primary key.
      Full names become their own canonical key; first-name-only
      mentions don't auto-merge into longer forms. A false merge is
      worse than a miss for a demo — it reads as "the AI confused
      two of my people" and that's unrecoverable.
   2. highValueDocs scoring is transparent. Weights are constants at
      the top of this file; each doc's `reasons` array captures which
      rules fired. This is what the investigator reads when picking
      which doc to review — it should be auditable.
   ────────────────────────────────────────────────────────────── */

/* ── Scoring weights for highValueDocs (tunable) ─────────────── */

const DOC_VALUE_WEIGHTS = {
  readerIsPrimaryAuthor: 0.30,
  readerCentrallyInvolved: 0.10, // kicks in if author didn't
  substantive: 0.15,             // word count >= 300 AND isSubstantive
  highValueDocType: 0.20,        // proposal / report / contract / plan / deck / analysis
  recentWithin30d: 0.15,
  recentWithin90d: 0.08,         // one-shot — only fires if 30d didn't
  recentWithin180d: 0.03,
  perDownstreamReference: 0.05,  // capped by maxDownstreamBoost
  maxDownstreamBoost: 0.20,
  notSubstantivePenalty: -0.20,
  lowValueDocTypePenalty: -0.15, // note / other
};

const HIGH_VALUE_DOC_TYPES = new Set([
  "proposal",
  "report",
  "contract",
  "plan",
  "deck",
  "analysis",
]);

const LOW_VALUE_DOC_TYPES = new Set(["note", "other"]);

const DOC_VALUE_THRESHOLD = 0.5;

/* ── Person registry helpers ──────────────────────────────── */

function canonicalKey(name: string | undefined, email: string | undefined): string {
  if (email && email.includes("@")) return email.trim().toLowerCase();
  if (!name) return "";
  // Lowercase + collapse whitespace. Don't strip apostrophes — "o'brien" is not "obrien".
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function newPersonId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return "p_" + crypto.randomUUID().slice(0, 12);
  }
  return "p_" + Math.random().toString(36).slice(2, 14);
}

function domainFromEmail(email: string): string {
  const at = email.lastIndexOf("@");
  return at >= 0 ? email.slice(at + 1).toLowerCase() : "";
}

/**
 * Builds the person registry. The reader is always the first entry.
 * Other people are collected from entity_mention signals and from the
 * participantIds already resolved on items during ingestion.
 *
 * Resolution is intentionally conservative — see file header.
 */
function buildPeople(
  bundles: SignalBundle[],
  readerContext: ReaderContext
): { people: Record<string, Person>; readerId: string; resolveKey: Map<string, string> } {
  const people: Record<string, Person> = {};
  const resolveKey = new Map<string, string>(); // canonical key → personId

  // Anchor the reader first.
  const readerId = newPersonId();
  const readerKey = canonicalKey(undefined, readerContext.readerEmail);
  people[readerId] = {
    id: readerId,
    email: readerContext.readerEmail,
    displayName: readerContext.readerName ?? readerContext.readerEmail.split("@")[0],
    domain: readerContext.readerDomain,
    isReader: true,
    isInternal: true,
    interactionWeight: 0,
  };
  resolveKey.set(readerKey, readerId);
  // "reader" is a reserved token — any commitment/request/decision referring to
  // "reader" resolves to this person.
  resolveKey.set("reader", readerId);

  const getOrCreate = (name: string | undefined, email: string | undefined): string | null => {
    const key = canonicalKey(name, email);
    if (!key) return null;
    const existing = resolveKey.get(key);
    if (existing) return existing;
    const id = newPersonId();
    const resolvedEmail = email && email.includes("@") ? email.toLowerCase() : "";
    const domain = resolvedEmail ? domainFromEmail(resolvedEmail) : "";
    people[id] = {
      id,
      email: resolvedEmail,
      displayName: name ?? (resolvedEmail ? resolvedEmail.split("@")[0] : key),
      domain,
      isReader: false,
      isInternal: domain !== "" && domain === readerContext.readerDomain,
      interactionWeight: 0,
    };
    resolveKey.set(key, id);
    return id;
  };

  // Walk all entity_mention signals with kind=person.
  for (const b of bundles) {
    for (const sig of b.signals) {
      if (sig.kind !== "entity_mention") continue;
      const v = sig.value as { kind: string; name: string; email?: string } | null;
      if (!v || v.kind !== "person") continue;
      const id = getOrCreate(v.name, v.email);
      if (id) {
        // Each mention contributes to interaction weight, scaled by reader involvement.
        const w = 0.5 + 0.5 * b.readerInvolvementScore;
        people[id].interactionWeight += sig.confidence * w;
      }
    }
  }

  return { people, readerId, resolveKey };
}

/* ── Per-item participant reconciliation ──────────────────── */

/**
 * Cross-reference items.participantIds (already resolved during ingestion)
 * with the person registry. This ensures that meeting attendees and email
 * recipients land in byParticipant, even when they weren't mentioned in body
 * text and thus missed the entity_mention pass.
 *
 * NOTE: ingestion provides participantIds as personIds from its own resolver.
 * We trust those. If the ingestion resolver creates a new Person for, say, a
 * meeting attendee whose name never appeared in body text, that Person should
 * already be in the registry via the ingestion pass. If not, participantIds
 * are best-effort opaque strings the aggregator treats as-is.
 */
function attachParticipantsToIndex(
  bundles: SignalBundle[],
  byParticipant: Record<string, string[]>
) {
  for (const b of bundles) {
    for (const pid of b.item.participantIds) {
      if (!byParticipant[pid]) byParticipant[pid] = [];
      byParticipant[pid].push(b.item.itemId);
    }
  }
}

/* ── Topic + time indices ─────────────────────────────────── */

function buildTopicIndex(bundles: SignalBundle[]): Record<string, string[]> {
  const byTopic: Record<string, string[]> = {};
  for (const b of bundles) {
    const seen = new Set<string>();
    for (const sig of b.signals) {
      if (sig.kind !== "topic_tag") continue;
      const v = sig.value as { tag: string } | null;
      if (!v?.tag) continue;
      if (seen.has(v.tag)) continue;
      seen.add(v.tag);
      if (!byTopic[v.tag]) byTopic[v.tag] = [];
      byTopic[v.tag].push(b.item.itemId);
    }
  }
  return byTopic;
}

function buildTimeIndex(bundles: SignalBundle[]): string[] {
  return [...bundles]
    .sort((a, b) => a.item.timestamp.localeCompare(b.item.timestamp))
    .map((b) => b.item.itemId);
}

function readerCentralIds(bundles: SignalBundle[]): string[] {
  const central: SourceItem["readerRole"][] = ["sender", "author", "attendee"];
  return bundles
    .filter((b) => b.readerInvolvementScore >= 0.7 || central.includes(b.item.readerRole))
    .map((b) => b.item.itemId);
}

function flattenCommitments(bundles: SignalBundle[]): { itemId: string; signal: Signal }[] {
  const out: { itemId: string; signal: Signal }[] = [];
  for (const b of bundles) {
    for (const sig of b.signals) {
      if (sig.kind === "commitment") out.push({ itemId: b.item.itemId, signal: sig });
    }
  }
  return out;
}

/* ── High-value documents ─────────────────────────────────── */

/**
 * Rough downstream-reference count for a document: how many LATER items (by
 * timestamp) mention the document's title (or a substantial phrase from it)
 * in their title or rawText. This is a best-effort heuristic — the real wiki
 * does proper cross-reference tracking, but for a 5–10 minute sample this is
 * enough signal to tell which docs echo through the corpus.
 */
function countDownstreamRefs(
  doc: SourceItem,
  allItemsSortedByTime: SourceItem[]
): number {
  // Only count items strictly later than this one.
  const docTitleKey = doc.title.toLowerCase().trim();
  // Very short or generic titles can't be used as refs — would false-match.
  if (docTitleKey.length < 8) return 0;

  let refs = 0;
  for (const other of allItemsSortedByTime) {
    if (other.itemId === doc.itemId) continue;
    if (other.timestamp <= doc.timestamp) continue;
    const hay = (other.title + "\n" + other.rawText).toLowerCase();
    if (hay.includes(docTitleKey)) refs++;
  }
  return refs;
}

function scoreDocument(
  bundle: SignalBundle,
  allItemsSorted: SourceItem[],
  nowIso: string
): { valueScore: number; reasons: string[]; docType: DocumentAttributes["docTypeGuess"] } {
  const reasons: string[] = [];
  let score = 0;

  const attrs = bundle.docAttributes;
  const item = bundle.item;

  // Base docType fallback when extractor didn't provide one.
  const docType: DocumentAttributes["docTypeGuess"] = attrs?.docTypeGuess ?? "other";

  // Reader authorship / involvement
  if (item.readerRole === "author") {
    score += DOC_VALUE_WEIGHTS.readerIsPrimaryAuthor;
    reasons.push("reader is primary author");
  } else if (bundle.readerInvolvementScore >= 0.7) {
    score += DOC_VALUE_WEIGHTS.readerCentrallyInvolved;
    reasons.push("reader is centrally involved");
  }

  // Substantive
  if (attrs?.isSubstantive && attrs.wordCountEstimate >= 300) {
    score += DOC_VALUE_WEIGHTS.substantive;
    reasons.push(`substantive (~${attrs.wordCountEstimate} words)`);
  } else if (attrs && (!attrs.isSubstantive || attrs.wordCountEstimate < 300)) {
    score += DOC_VALUE_WEIGHTS.notSubstantivePenalty;
    reasons.push("thin or not substantive");
  }

  // Doc type
  if (HIGH_VALUE_DOC_TYPES.has(docType)) {
    score += DOC_VALUE_WEIGHTS.highValueDocType;
    reasons.push(`doc type: ${docType}`);
  } else if (LOW_VALUE_DOC_TYPES.has(docType)) {
    score += DOC_VALUE_WEIGHTS.lowValueDocTypePenalty;
    reasons.push(`doc type: ${docType} (low value)`);
  }

  // Recency
  const ageDays = daysBetween(item.timestamp, nowIso);
  if (ageDays <= 30) {
    score += DOC_VALUE_WEIGHTS.recentWithin30d;
    reasons.push(`recent (≤30d)`);
  } else if (ageDays <= 90) {
    score += DOC_VALUE_WEIGHTS.recentWithin90d;
    reasons.push(`recent (≤90d)`);
  } else if (ageDays <= 180) {
    score += DOC_VALUE_WEIGHTS.recentWithin180d;
    reasons.push(`recent-ish (≤180d)`);
  }

  // Downstream references
  const refs = countDownstreamRefs(item, allItemsSorted);
  if (refs > 0) {
    const boost = Math.min(
      refs * DOC_VALUE_WEIGHTS.perDownstreamReference,
      DOC_VALUE_WEIGHTS.maxDownstreamBoost
    );
    score += boost;
    reasons.push(`referenced in ${refs} later item${refs === 1 ? "" : "s"}`);
  }

  // Clamp
  const valueScore = Math.max(0, Math.min(1, score));
  return { valueScore, reasons, docType };
}

function buildHighValueDocs(
  bundles: SignalBundle[],
  nowIso: string
): EvidenceDatabase["indices"]["highValueDocs"] {
  const driveBundles = bundles.filter((b) => b.item.source === "drive");
  if (driveBundles.length === 0) return [];

  const allItemsSorted = [...bundles.map((b) => b.item)].sort((a, b) =>
    a.timestamp.localeCompare(b.timestamp)
  );

  const scored = driveBundles.map((b) => {
    const { valueScore, reasons, docType } = scoreDocument(b, allItemsSorted, nowIso);
    return { itemId: b.item.itemId, valueScore, reasons, docType };
  });

  return scored
    .filter((s) => s.valueScore >= DOC_VALUE_THRESHOLD)
    .sort((a, b) => b.valueScore - a.valueScore);
}

/* ── Public API ───────────────────────────────────────────── */

export interface AggregateResult {
  database: EvidenceDatabase;
  /** Diagnostics for the waiting page / logs — not exposed to the end user. */
  stats: {
    totalItems: number;
    totalSignals: number;
    peopleResolved: number;
    topicsFound: number;
    highValueDocsCount: number;
    itemsBySource: Record<string, number>;
    dateRangeStart: string;
    dateRangeEnd: string;
  };
}

export function aggregate(
  bundles: SignalBundle[],
  readerContext: ReaderContext,
  nowIso: string = new Date().toISOString()
): AggregateResult {
  // 1. Person registry (reader anchored, others resolved from entity_mentions).
  const { people, readerId } = buildPeople(bundles, readerContext);

  // 2. Item map + per-item signals, indexed by itemId.
  const items: Record<string, SourceItem> = {};
  const signalsByItem: Record<string, Signal[]> = {};
  for (const b of bundles) {
    items[b.item.itemId] = b.item;
    signalsByItem[b.item.itemId] = b.signals;
  }

  // 3. Core indices.
  const byTime = buildTimeIndex(bundles);
  const byTopic = buildTopicIndex(bundles);
  const byParticipant: Record<string, string[]> = {};
  attachParticipantsToIndex(bundles, byParticipant);
  const readerCentralItemIds = readerCentralIds(bundles);
  const commitmentsWithOrigin = flattenCommitments(bundles);
  const highValueDocs = buildHighValueDocs(bundles, nowIso);

  const database: EvidenceDatabase = {
    people,
    readerId,
    items,
    signalsByItem,
    indices: {
      byTime,
      byTopic,
      byParticipant,
      readerCentralItemIds,
      commitmentsWithOrigin,
      highValueDocs,
    },
  };

  // Diagnostics
  const totalSignals = bundles.reduce((acc, b) => acc + b.signals.length, 0);
  const itemsBySource: Record<string, number> = {};
  for (const b of bundles) {
    itemsBySource[b.item.source] = (itemsBySource[b.item.source] ?? 0) + 1;
  }
  const dateRangeStart = byTime.length > 0 ? items[byTime[0]].timestamp : nowIso;
  const dateRangeEnd = byTime.length > 0 ? items[byTime[byTime.length - 1]].timestamp : nowIso;

  return {
    database,
    stats: {
      totalItems: bundles.length,
      totalSignals,
      peopleResolved: Object.keys(people).length,
      topicsFound: Object.keys(byTopic).length,
      highValueDocsCount: highValueDocs.length,
      itemsBySource,
      dateRangeStart,
      dateRangeEnd,
    },
  };
}

/* ── Helpers ──────────────────────────────────────────────── */

function daysBetween(earlierIso: string, laterIso: string): number {
  const a = new Date(earlierIso).getTime();
  const b = new Date(laterIso).getTime();
  if (isNaN(a) || isNaN(b)) return Infinity;
  return Math.max(0, Math.floor((b - a) / (1000 * 60 * 60 * 24)));
}
