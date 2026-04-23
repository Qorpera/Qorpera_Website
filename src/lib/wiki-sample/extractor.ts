import type {
  SignalBundle,
  Signal,
  SourceItem,
  SignalKind,
  DocumentAttributes,
  ThreadPosition,
} from "./pipeline-schema";
import type { ReaderContext } from "./types";
export type { ReaderContext };

/* ──────────────────────────────────────────────────────────────
   Wiki sample — per-item signal extraction.

   One Haiku call per SourceItem. Returns a flat JSON payload which
   is mapped into Signal[] + other SignalBundle fields. Per-source
   prompts target the different shapes of email vs doc vs event.

   Cost: ~$0.003–$0.005 per item at Haiku 4.5 pricing. 350 items per
   run ≈ $1–$1.75 for this phase. Fits the ~$2.50 total run budget.
   ────────────────────────────────────────────────────────────── */

const HAIKU_MODEL = "claude-haiku-4-5-20251001";
const HAIKU_ENDPOINT = "https://api.anthropic.com/v1/messages";

/* ── Raw JSON shape Haiku returns ──────────────────────────── */

interface RawExtraction {
  entities: Array<{
    kind: "person" | "company" | "project" | "other";
    name: string;
    email?: string;
    confidence: number;
    snippet?: string;
  }>;
  topics: Array<{ tag: string; confidence: number }>;
  amounts: Array<{
    value: number;
    currency: string;
    context: string;
    snippet?: string;
    confidence: number;
  }>;
  dates: Array<{
    iso: string;
    context: string;
    snippet?: string;
    confidence: number;
  }>;
  commitments: Array<{
    /** "reader" is a reserved token meaning the reader made the commitment; otherwise the name as written. */
    speaker: string;
    commitment: string;
    snippet?: string;
    confidence: number;
  }>;
  requests: Array<{
    /** "reader" is a reserved token meaning the reader is asking; otherwise the name as written. */
    asker: string;
    request: string;
    snippet?: string;
    resolved: boolean;
    confidence: number;
  }>;
  decisions: Array<{
    decision: string;
    /** Participant refs; "reader" is reserved for the reader, others are names as written. */
    participants: string[];
    snippet?: string;
    confidence: number;
  }>;
  sentiment: "neutral" | "urgent" | "frustrated" | "enthusiastic";
  /** Single flag — the item is part of a recurring activity. No granularity beyond that; the aggregator derives frequency from timestamps. */
  is_recurring: boolean;
  quoted_phrases: Array<{ phrase: string; salience: number }>;
  reader_involvement_score: number;
  document_attributes?: {
    doc_type_guess:
      | "proposal"
      | "report"
      | "contract"
      | "plan"
      | "deck"
      | "analysis"
      | "note"
      | "other";
    is_substantive: boolean;
    section_count_estimate: number;
    word_count_estimate: number;
    primary_author_email?: string;
  };
  thread_position?: "first_contact" | "follow_up" | "escalation";
}

/* ── Shared instructions appended to every source-specific prompt ── */

const SHARED_EXTRACTION_RULES = `Output a single JSON object and NOTHING else — no preamble, no markdown fences, no trailing prose. The object must conform to this shape:

{
  "entities":          Array<{ "kind": "person"|"company"|"project"|"other", "name": string, "email"?: string, "confidence": 0..1, "snippet"?: string }>,
  "topics":            Array<{ "tag": string, "confidence": 0..1 }>,          // slug-style, e.g. "vendor_negotiation"
  "amounts":           Array<{ "value": number, "currency": string, "context": string, "snippet"?: string, "confidence": 0..1 }>,
  "dates":             Array<{ "iso": string, "context": string, "snippet"?: string, "confidence": 0..1 }>,
  "commitments":       Array<{ "speaker": "reader" | string, "commitment": string, "snippet"?: string, "confidence": 0..1 }>,
  "requests":          Array<{ "asker":   "reader" | string, "request":    string, "snippet"?: string, "resolved": boolean, "confidence": 0..1 }>,
  "decisions":         Array<{ "decision": string, "participants": Array<"reader" | string>, "snippet"?: string, "confidence": 0..1 }>,
  "sentiment":         "neutral" | "urgent" | "frustrated" | "enthusiastic",
  "is_recurring":      boolean,
  "quoted_phrases":    Array<{ "phrase": string, "salience": 0..1 }>,
  "reader_involvement_score": 0..1,
  "document_attributes"?:  { ... },   // Drive only; see Drive-specific prompt
  "thread_position"?:      "first_contact" | "follow_up" | "escalation"   // email only
}

RULES:
- If a section has no content, return an empty array (or omit optional top-level keys).
- NEVER fabricate. Only include entities, amounts, dates, commitments, requests, and decisions that appear VERBATIM in the text you are reading. Do not infer from context or prior knowledge.
- A thin or formulaic item should produce mostly empty arrays and a low reader_involvement_score. Do not fill fields with weak content to look thorough — empty arrays are fine. Downstream pipeline weights empty extractions correctly; padded ones corrupt the signal.
- snippet values are short verbatim excerpts (≤200 chars) from the item text. Use them as citation anchors later.
- Entity "name" is the name as written (preserve capitalisation); "email" is included only if explicitly visible in the text.
- Topics are slug-style lowercase with underscores. Prefer specific tags over generic ones ("q2_board_prep" beats "meeting").
- Quoted phrases are short (≤15 words), salient, and would be recognisable to the reader. Pick up to 4.
- speaker / asker / participants person references:
    • Use the literal string "reader" when the person is the reader (the Google Workspace owner).
    • Otherwise use the name exactly as it appears in the text ("Maria", "Maria Holm", "Lars J.").
    • NEVER use generic role labels ("the author", "the sender", "the team", "we").
- is_recurring is TRUE when this item is part of a repeating activity — a weekly report, a monthly review, a recurring meeting, a sync that clearly happens on a cadence. Base this on explicit signal in the text (titles like "Weekly…", "Monthly…", references to "as usual", "every Friday"), not inference. FALSE for one-off items. No granularity beyond the boolean; the aggregator infers frequency from timestamps across items.
- reader_involvement_score rubric:
    1.0 = reader authored this document, or a personal request is made of them and action is explicitly theirs
    0.7 = reader is the primary recipient of a message, a required meeting attendee, or a co-author
    0.4 = reader is cc'd, one of many recipients, an optional attendee, or contributed peripherally
    0.1 = reader is mentioned only, or is peripherally aware
    0.0 = reader is not involved at all
- All confidence values must be in [0, 1].`;

/* ── Drive document prompt ─────────────────────────────────── */

function buildDrivePrompt(item: SourceItem, ctx: ReaderContext): { system: string; user: string } {
  const system = `You are an extraction engine reading a single document from a business's Google Drive. Your task is to produce structured signals that will power a knowledge graph describing how this business operates.

Focus on what's SPECIFIC to this document — named entities, concrete dates, actual amounts, quotable phrases. Do not generalise. Do not produce labels that could apply to any document.

ADDITIONAL FIELD for Drive items:
"document_attributes": {
  "doc_type_guess": "proposal" | "report" | "contract" | "plan" | "deck" | "analysis" | "note" | "other",
  "is_substantive": boolean,           // true for real work; false for stubs, notes, templates
  "section_count_estimate": integer,   // your best guess at how many substantive sections exist
  "word_count_estimate": integer,      // rough count of words in the body
  "primary_author_email"?: string      // from signature, header, or metadata if identifiable
}

${SHARED_EXTRACTION_RULES}`;

  const user = `Reader context:
- Reader email: ${ctx.readerEmail}
- Reader domain: ${ctx.readerDomain}
${ctx.readerName ? `- Reader name: ${ctx.readerName}` : ""}

Document metadata:
- Title: ${item.title}
- Timestamp: ${item.timestamp}
- Item type: ${item.itemType}
- Reader's role on this item: ${item.readerRole}

Document text:
---
${truncate(item.rawText, 8000)}
---

Produce the JSON extraction now.`;

  return { system, user };
}

/* ── Email prompt ──────────────────────────────────────────── */

function buildEmailPrompt(item: SourceItem, ctx: ReaderContext): { system: string; user: string } {
  const system = `You are an extraction engine reading a single email (or email thread) from a business inbox. Your task is to produce structured signals that will power a knowledge graph describing how this business operates.

Emails are where commitments, requests, and decisions happen in text. Attend especially to:
- Language like "I'll…", "we will…", "by Friday…" → commitments
- Open questions or asks → requests (mark resolved=false unless clearly closed within the message)
- "Let's go with…", "agreed…" → decisions
- Escalation language ("third time I'm asking", "as discussed last week") → thread_position: "escalation" and potentially a non-neutral sentiment

ADDITIONAL FIELD for emails:
"thread_position": "first_contact" | "follow_up" | "escalation"

${SHARED_EXTRACTION_RULES}`;

  const user = `Reader context:
- Reader email: ${ctx.readerEmail}
- Reader domain: ${ctx.readerDomain}
${ctx.readerName ? `- Reader name: ${ctx.readerName}` : ""}

Email metadata:
- Subject: ${item.title}
- Timestamp: ${item.timestamp}
- Reader's role: ${item.readerRole}

Email text:
---
${truncate(item.rawText, 4000)}
---

Produce the JSON extraction now.`;

  return { system, user };
}

/* ── Calendar event prompt ─────────────────────────────────── */

function buildCalendarPrompt(item: SourceItem, ctx: ReaderContext): { system: string; user: string } {
  const system = `You are an extraction engine reading a single calendar event from a business calendar.

Calendar events are typically sparse text but rich in entity/cadence signal. Focus on:
- attendees → entities (resolve to people)
- recurrence signals → is_recurring: true when the event is clearly part of a series ("Weekly sync", "Monthly review", explicit series metadata in the description)
- topics from title and description
- dates (the event itself, plus any deadlines mentioned in the description)

For calendar events, the following are typically EMPTY unless explicitly present in the description:
- commitments, requests, decisions, quoted_phrases, amounts

reader_involvement_score rubric for calendar:
  1.0 = reader organized / is a required attendee in a small meeting
  0.7 = reader is an attendee
  0.4 = reader is optional attendee
  0.2 = reader declined or is on a large broadcast
  0.0 = reader is not on the event

Do NOT include document_attributes. Do NOT include thread_position.

${SHARED_EXTRACTION_RULES}`;

  const user = `Reader context:
- Reader email: ${ctx.readerEmail}
- Reader domain: ${ctx.readerDomain}
${ctx.readerName ? `- Reader name: ${ctx.readerName}` : ""}

Event metadata:
- Title: ${item.title}
- Timestamp: ${item.timestamp}
- Reader's role: ${item.readerRole}

Event text (description + location + attendee list):
---
${truncate(item.rawText, 2000)}
---

Produce the JSON extraction now.`;

  return { system, user };
}

/* ── Core Haiku call ───────────────────────────────────────── */

const MAX_ATTEMPTS = 3;

/**
 * Calls Haiku with retry + backoff on transient failures (429 / 5xx).
 * Non-retryable errors (4xx other than 429, malformed responses) throw
 * immediately — the per-item fail-closed in extractSignals handles them.
 */
async function callHaiku(system: string, user: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  let lastErr: Error | null = null;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(HAIKU_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: HAIKU_MODEL,
        max_tokens: 2000,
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
    lastErr = new Error(`Anthropic API ${res.status}: ${body.slice(0, 200)}`);

    if (!retryable || attempt === MAX_ATTEMPTS) break;

    // Honor Retry-After when present, else exponential backoff (1s, 2s, 4s).
    const retryAfterHeader = res.headers.get("retry-after");
    const retryAfterMs = retryAfterHeader ? parseInt(retryAfterHeader, 10) * 1000 : 0;
    const backoffMs = retryAfterMs > 0 ? retryAfterMs : 1000 * Math.pow(2, attempt - 1);
    await new Promise((r) => setTimeout(r, backoffMs));
  }
  throw lastErr ?? new Error("Anthropic call failed");
}

/* ── Response parsing — tolerant to minor noise ────────────── */

function parseExtraction(responseText: string): RawExtraction {
  // Haiku sometimes wraps JSON in a code fence even when told not to.
  const cleaned = responseText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();

  // Find the first { and the matching final } — defensive slice.
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace < 0 || lastBrace <= firstBrace) {
    throw new Error("No JSON object found in response");
  }
  const jsonText = cleaned.slice(firstBrace, lastBrace + 1);
  return JSON.parse(jsonText) as RawExtraction;
}

/* ── Flatten RawExtraction → Signal[] ──────────────────────── */

function asArray<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}

function rawToSignals(raw: RawExtraction): Signal[] {
  const signals: Signal[] = [];
  const push = (kind: SignalKind, value: unknown, confidence: number, snippet?: string) => {
    signals.push({ kind, value, confidence: clamp01(confidence), ...(snippet ? { snippet } : {}) });
  };

  for (const e of asArray<RawExtraction["entities"][number]>(raw.entities)) {
    push("entity_mention", { kind: e.kind, name: e.name, email: e.email }, e.confidence, e.snippet);
  }
  for (const t of asArray<RawExtraction["topics"][number]>(raw.topics)) {
    push("topic_tag", { tag: t.tag }, t.confidence);
  }
  for (const a of asArray<RawExtraction["amounts"][number]>(raw.amounts)) {
    push(
      "amount",
      { value: a.value, currency: a.currency, context: a.context },
      a.confidence,
      a.snippet
    );
  }
  for (const d of asArray<RawExtraction["dates"][number]>(raw.dates)) {
    push("date_mention", { iso: d.iso, context: d.context }, d.confidence, d.snippet);
  }
  for (const c of asArray<RawExtraction["commitments"][number]>(raw.commitments)) {
    push(
      "commitment",
      { speaker: c.speaker, commitment: c.commitment },
      c.confidence,
      c.snippet
    );
  }
  for (const r of asArray<RawExtraction["requests"][number]>(raw.requests)) {
    push(
      "request",
      { asker: r.asker, request: r.request, resolved: r.resolved },
      r.confidence,
      r.snippet
    );
  }
  for (const d of asArray<RawExtraction["decisions"][number]>(raw.decisions)) {
    push(
      "decision",
      { decision: d.decision, participants: asArray<string>(d.participants) },
      d.confidence,
      d.snippet
    );
  }
  if (raw.sentiment && raw.sentiment !== "neutral") {
    push("sentiment", { sentiment: raw.sentiment }, 0.8);
  }
  // Single recurring marker — aggregator derives frequency from timestamps across items flagged this way.
  if (raw.is_recurring === true) {
    push("cadence_hint", { recurring: true }, 0.8);
  }
  for (const q of asArray<RawExtraction["quoted_phrases"][number]>(raw.quoted_phrases)) {
    push("quoted_phrase", { phrase: q.phrase }, q.salience);
  }

  return signals;
}

/* ── Public API ────────────────────────────────────────────── */

/**
 * Extract structured signals from one SourceItem.
 *
 * Fails closed: on any API or parse error, returns an empty bundle with
 * reader_involvement_score 0 so the pipeline continues. Failures are logged
 * but don't kill the run — one unparseable email shouldn't block the other 349.
 */
export async function extractSignals(
  item: SourceItem,
  ctx: ReaderContext
): Promise<SignalBundle> {
  const { system, user } =
    item.source === "drive"
      ? buildDrivePrompt(item, ctx)
      : item.source === "gmail"
      ? buildEmailPrompt(item, ctx)
      : buildCalendarPrompt(item, ctx);

  try {
    const responseText = await callHaiku(system, user);
    const raw = parseExtraction(responseText);

    const docAttributes: DocumentAttributes | undefined = raw.document_attributes
      ? {
          docTypeGuess: raw.document_attributes.doc_type_guess,
          isSubstantive: !!raw.document_attributes.is_substantive,
          sectionCountEstimate: raw.document_attributes.section_count_estimate ?? 0,
          wordCountEstimate: raw.document_attributes.word_count_estimate ?? 0,
          primaryAuthorEmail: raw.document_attributes.primary_author_email,
        }
      : undefined;

    const threadPosition: ThreadPosition | undefined = raw.thread_position;

    return {
      item,
      signals: rawToSignals(raw),
      readerInvolvementScore: clamp01(raw.reader_involvement_score ?? 0),
      ...(docAttributes ? { docAttributes } : {}),
      ...(threadPosition ? { threadPosition } : {}),
    };
  } catch (err) {
    console.warn(
      `[wiki-sample/extractor] Item ${item.itemId} (${item.source}) failed: ${err instanceof Error ? err.message : String(err)}`
    );
    return {
      item,
      signals: [],
      readerInvolvementScore: 0,
    };
  }
}

/**
 * Batch extractor with bounded concurrency — ~10 parallel by default which is
 * well under Anthropic's per-minute limits for Haiku. Real runner calls this.
 */
export async function extractBatch(
  items: SourceItem[],
  ctx: ReaderContext,
  options: { concurrency?: number; onProgress?: (done: number, total: number) => void } = {}
): Promise<SignalBundle[]> {
  const concurrency = options.concurrency ?? 10;
  const results: SignalBundle[] = new Array(items.length);
  let nextIndex = 0;
  let done = 0;

  async function worker() {
    while (true) {
      const i = nextIndex++;
      if (i >= items.length) return;
      results[i] = await extractSignals(items[i], ctx);
      done++;
      options.onProgress?.(done, items.length);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => worker())
  );
  return results;
}

/* ── Helpers ───────────────────────────────────────────────── */

function truncate(text: string, maxChars: number): string {
  if (!text) return "";
  if (text.length <= maxChars) return text;
  // Keep beginning and end — the middle of long docs is usually the least
  // informative (boilerplate). Signals for authorship and conclusion are at
  // the ends.
  const head = Math.floor(maxChars * 0.7);
  const tail = maxChars - head - 40; // 40 chars for the gap marker
  return `${text.slice(0, head)}\n\n[…truncated…]\n\n${text.slice(-tail)}`;
}

function clamp01(n: number): number {
  if (typeof n !== "number" || !isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}
