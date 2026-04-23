import type { SourceItem } from "./pipeline-schema";
import type { ReaderContext } from "./types";
import { extractDocText } from "./doc-extract";

/* ──────────────────────────────────────────────────────────────
   Microsoft ingestion — Outlook + OneDrive + Calendar → SourceItem[].

   Uses Microsoft Graph v1.0. Read-only. Shape mirrors google-ingest
   so the pipeline below ingestion doesn't know which provider fed it.

   Text extraction for Office documents is deliberately simple for
   this sample: .txt/.md/.csv read as-is; Word/Excel/PowerPoint are
   noted with a stub ("[document: ...]") so the extractor can still
   flag them as document_review candidates on metadata alone. Proper
   Word/Excel parsing belongs in the full product, not a 5-minute demo.
   ────────────────────────────────────────────────────────────── */

const OUTLOOK_CAP = 200;
const ONEDRIVE_CAP = 100;
const CALENDAR_CAP = 50;
const OUTLOOK_BODY_CAP_CHARS = 12_000;
const ONEDRIVE_BODY_CAP_CHARS = 20_000;

const GRAPH_BASE = "https://graph.microsoft.com/v1.0";

export interface IngestProgressCallback {
  (phase: "onedrive" | "outlook" | "calendar", done: number, total: number): void;
}

export interface MicrosoftIngestOptions {
  onedriveCap?: number;
  outlookCap?: number;
  calendarCap?: number;
  onProgress?: IngestProgressCallback;
}

export async function ingestMicrosoft(
  accessToken: string,
  readerContext: ReaderContext,
  options: MicrosoftIngestOptions = {}
): Promise<SourceItem[]> {
  const onedriveCap = options.onedriveCap ?? ONEDRIVE_CAP;
  const outlookCap = options.outlookCap ?? OUTLOOK_CAP;
  const calCap = options.calendarCap ?? CALENDAR_CAP;

  const [drive, mail, calendar] = await Promise.all([
    ingestOneDrive(accessToken, readerContext, onedriveCap, options.onProgress),
    ingestOutlook(accessToken, readerContext, outlookCap, options.onProgress),
    ingestOutlookCalendar(accessToken, readerContext, calCap, options.onProgress),
  ]);

  return [...drive, ...mail, ...calendar];
}

/* ── OneDrive ─────────────────────────────────────────────── */

interface OneDriveItem {
  id: string;
  name?: string;
  size?: number;
  file?: { mimeType?: string };
  folder?: unknown;
  webUrl?: string;
  lastModifiedDateTime?: string;
  createdBy?: { user?: { email?: string; displayName?: string } };
  lastModifiedBy?: { user?: { email?: string; displayName?: string } };
}

const TEXT_MIMES = new Set([
  "text/plain",
  "text/markdown",
  "text/csv",
  "application/json",
]);
const OFFICE_MIMES = new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/pdf",
]);

async function ingestOneDrive(
  accessToken: string,
  reader: ReaderContext,
  cap: number,
  onProgress?: IngestProgressCallback
): Promise<SourceItem[]> {
  // `/me/drive/recent` returns items the user has recently interacted with — the
  // best proxy for "work they're actually doing" without traversing the whole drive.
  const url = `${GRAPH_BASE}/me/drive/recent?$top=${Math.min(cap * 2, 200)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`OneDrive recent ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as { value?: OneDriveItem[] };
  const items = (data.value ?? [])
    .filter((it) => it.file && !it.folder && it.file.mimeType)
    .filter((it) => TEXT_MIMES.has(it.file!.mimeType!) || OFFICE_MIMES.has(it.file!.mimeType!))
    .slice(0, cap);

  const result: SourceItem[] = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      const rawText = await fetchOneDriveText(accessToken, it);
      result.push(oneDriveToSourceItem(it, rawText, reader));
    } catch (err) {
      console.warn(
        `[wiki-sample/ingest-ms] onedrive ${it.id} failed: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    onProgress?.("onedrive", i + 1, items.length);
  }
  return result;
}

async function fetchOneDriveText(accessToken: string, it: OneDriveItem): Promise<string> {
  const mime = it.file?.mimeType ?? "";
  const res = await fetch(`${GRAPH_BASE}/me/drive/items/${it.id}/content`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`OneDrive content ${res.status}`);

  if (TEXT_MIMES.has(mime)) {
    const text = await res.text();
    return text.slice(0, ONEDRIVE_BODY_CAP_CHARS);
  }

  // Office documents — real extraction via doc-extract (Word, Excel, PDF, etc.)
  const buf = Buffer.from(await res.arrayBuffer());
  const extracted = await extractDocText(buf, mime, it.name ?? "(untitled)");
  return extracted.text.slice(0, ONEDRIVE_BODY_CAP_CHARS);
}

function oneDriveItemType(mime: string): SourceItem["itemType"] {
  if (mime.includes("wordprocessingml") || mime === "application/msword") return "document";
  if (mime.includes("spreadsheetml") || mime === "application/vnd.ms-excel") return "spreadsheet";
  if (mime.includes("presentationml") || mime === "application/vnd.ms-powerpoint") return "slide";
  if (mime === "application/pdf") return "pdf";
  return "document";
}

function oneDriveToSourceItem(
  it: OneDriveItem,
  rawText: string,
  reader: ReaderContext
): SourceItem {
  const ownerEmail = it.createdBy?.user?.email?.toLowerCase();
  const isReaderAuthor = ownerEmail === reader.readerEmail.toLowerCase();
  const readerRole: SourceItem["readerRole"] = isReaderAuthor ? "author" : "recipient";
  return {
    itemId: `onedrive_${it.id}`,
    source: "drive",
    itemType: oneDriveItemType(it.file?.mimeType ?? ""),
    timestamp: it.lastModifiedDateTime ?? new Date().toISOString(),
    title: it.name ?? "(untitled)",
    sourceUrl: it.webUrl,
    rawText,
    participantIds: [],
    readerRole,
  };
}

/* ── Outlook ──────────────────────────────────────────────── */

interface OutlookMessage {
  id: string;
  conversationId?: string;
  subject?: string;
  bodyPreview?: string;
  body?: { contentType?: string; content?: string };
  from?: { emailAddress?: { address?: string; name?: string } };
  toRecipients?: Array<{ emailAddress?: { address?: string; name?: string } }>;
  ccRecipients?: Array<{ emailAddress?: { address?: string; name?: string } }>;
  receivedDateTime?: string;
  sentDateTime?: string;
  internetMessageHeaders?: Array<{ name: string; value: string }>;
}

async function ingestOutlook(
  accessToken: string,
  reader: ReaderContext,
  cap: number,
  onProgress?: IngestProgressCallback
): Promise<SourceItem[]> {
  const url =
    `${GRAPH_BASE}/me/messages?` +
    new URLSearchParams({
      $top: String(Math.min(cap, 999)),
      $orderby: "receivedDateTime desc",
      $select:
        "id,conversationId,subject,bodyPreview,body,from,toRecipients,ccRecipients,receivedDateTime,sentDateTime,internetMessageHeaders",
    }).toString();

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Outlook list ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as { value?: OutlookMessage[] };
  const msgs = (data.value ?? []).slice(0, cap);

  const items: SourceItem[] = [];
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i];
    const item = outlookToSourceItem(m, reader);
    if (item) items.push(item);
    onProgress?.("outlook", i + 1, msgs.length);
  }
  return items;
}

function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function hasListUnsubscribe(m: OutlookMessage): boolean {
  const headers = m.internetMessageHeaders ?? [];
  return headers.some((h) => h.name.toLowerCase() === "list-unsubscribe");
}

function outlookToSourceItem(m: OutlookMessage, reader: ReaderContext): SourceItem | null {
  // Pre-filter automated mail same way as Gmail ingest.
  if (hasListUnsubscribe(m)) return null;

  const readerAddr = reader.readerEmail.toLowerCase();
  const fromAddr = m.from?.emailAddress?.address?.toLowerCase() ?? "";
  const toAddrs = (m.toRecipients ?? [])
    .map((r) => r.emailAddress?.address?.toLowerCase() ?? "")
    .filter(Boolean);
  const ccAddrs = (m.ccRecipients ?? [])
    .map((r) => r.emailAddress?.address?.toLowerCase() ?? "")
    .filter(Boolean);

  let readerRole: SourceItem["readerRole"] = "mentioned";
  if (fromAddr === readerAddr) readerRole = "sender";
  else if (toAddrs.includes(readerAddr)) readerRole = "recipient";
  else if (ccAddrs.includes(readerAddr)) readerRole = "cc";
  else if (toAddrs.length === 0 && ccAddrs.length === 0) readerRole = "none";

  const bodyRaw = m.body?.content ?? "";
  const bodyText = m.body?.contentType === "html" ? stripHtml(bodyRaw) : bodyRaw;
  const rawText = (bodyText || m.bodyPreview || "").slice(0, OUTLOOK_BODY_CAP_CHARS);

  return {
    itemId: `outlook_${m.id}`,
    source: "gmail", // Kept as "gmail" in source tag to match downstream ingest taxonomy;
    // the user-facing label is resolved at render time from the item's history.
    itemType: "email",
    timestamp: m.receivedDateTime ?? m.sentDateTime ?? new Date().toISOString(),
    title: m.subject || "(no subject)",
    rawText,
    participantIds: [],
    readerRole,
  };
}

/* ── Outlook Calendar ─────────────────────────────────────── */

interface OutlookEvent {
  id: string;
  subject?: string;
  bodyPreview?: string;
  body?: { contentType?: string; content?: string };
  location?: { displayName?: string };
  start?: { dateTime?: string; timeZone?: string };
  end?: { dateTime?: string; timeZone?: string };
  attendees?: Array<{
    emailAddress?: { address?: string; name?: string };
    type?: string;
    status?: { response?: string };
  }>;
  organizer?: { emailAddress?: { address?: string; name?: string } };
  seriesMasterId?: string;
  recurrence?: unknown;
  type?: string;
}

async function ingestOutlookCalendar(
  accessToken: string,
  reader: ReaderContext,
  cap: number,
  onProgress?: IngestProgressCallback
): Promise<SourceItem[]> {
  const now = new Date();
  const past = new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000);
  const url =
    `${GRAPH_BASE}/me/calendar/calendarView?` +
    new URLSearchParams({
      startDateTime: past.toISOString(),
      endDateTime: now.toISOString(),
      $top: String(Math.min(cap, 999)),
      $orderby: "start/dateTime DESC",
      $select:
        "id,subject,bodyPreview,body,location,start,end,attendees,organizer,seriesMasterId,recurrence,type",
    }).toString();

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}`, Prefer: `outlook.timezone="UTC"` },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Outlook calendar ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as { value?: OutlookEvent[] };
  const events = (data.value ?? []).slice(0, cap);

  const items: SourceItem[] = events.map((e, i) => {
    onProgress?.("calendar", i + 1, events.length);
    return outlookEventToSourceItem(e, reader);
  });
  return items;
}

function outlookEventToSourceItem(e: OutlookEvent, reader: ReaderContext): SourceItem {
  const readerAddr = reader.readerEmail.toLowerCase();
  const organizerAddr = e.organizer?.emailAddress?.address?.toLowerCase() ?? "";
  const attendees = e.attendees ?? [];
  const isReaderAttendee = attendees.some(
    (a) => a.emailAddress?.address?.toLowerCase() === readerAddr
  );
  const isReaderOptional = attendees.some(
    (a) =>
      a.emailAddress?.address?.toLowerCase() === readerAddr &&
      a.type === "optional"
  );

  let readerRole: SourceItem["readerRole"] = "none";
  if (organizerAddr === readerAddr) readerRole = "author";
  else if (isReaderAttendee && !isReaderOptional) readerRole = "attendee";
  else if (isReaderAttendee && isReaderOptional) readerRole = "cc";

  const attendeeLines = attendees
    .map((a) => {
      const name = a.emailAddress?.name ?? "";
      const addr = a.emailAddress?.address ?? "";
      const optional = a.type === "optional" ? " (optional)" : "";
      return `${name} <${addr}>${optional}`;
    })
    .join("\n");

  const descriptionRaw = e.body?.content ?? "";
  const description =
    e.body?.contentType === "html" ? stripHtml(descriptionRaw) : descriptionRaw || e.bodyPreview || "";

  const recurrenceLine = e.seriesMasterId || e.recurrence ? "\n[recurring series]" : "";
  const rawText = [
    description,
    e.location?.displayName ? `\nLocation: ${e.location.displayName}` : "",
    attendeeLines ? `\nAttendees:\n${attendeeLines}` : "",
    recurrenceLine,
  ]
    .filter(Boolean)
    .join("");

  return {
    itemId: `outlook_cal_${e.id}`,
    source: "calendar",
    itemType: "calendar_event",
    timestamp: e.start?.dateTime ?? new Date().toISOString(),
    title: e.subject || "(untitled event)",
    rawText,
    participantIds: [],
    readerRole,
  };
}
