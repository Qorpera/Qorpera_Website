import type { SourceItem } from "./pipeline-schema";
import type { ReaderContext } from "./types";
import { extractDocText } from "./doc-extract";

/* ──────────────────────────────────────────────────────────────
   Google ingestion — Drive + Gmail + Calendar → SourceItem[].

   Raw fetch against Google REST APIs. Read-only. Per the spec:
     • Drive: 100 most recent document-like files (skip images, video, folders)
     • Gmail: 200 most recent messages (sent + received, skip Spam/Trash)
     • Calendar: 50 most recent events

   Items are normalised to SourceItem and returned in a flat array, ready
   to feed into the extractor. No persistence. The access token is used
   within minutes of issuance and then thrown away.
   ────────────────────────────────────────────────────────────── */

const DRIVE_CAP = 100;
const GMAIL_CAP = 200;
const CALENDAR_CAP = 50;
const GMAIL_BODY_CAP_CHARS = 12_000;
const DRIVE_BODY_CAP_CHARS = 20_000;

export interface IngestProgressCallback {
  (phase: "drive" | "gmail" | "calendar", done: number, total: number): void;
}

export interface IngestOptions {
  driveCap?: number;
  gmailCap?: number;
  calendarCap?: number;
  onProgress?: IngestProgressCallback;
}

export async function ingestGoogle(
  accessToken: string,
  readerContext: ReaderContext,
  options: IngestOptions = {}
): Promise<SourceItem[]> {
  const driveCap = options.driveCap ?? DRIVE_CAP;
  const gmailCap = options.gmailCap ?? GMAIL_CAP;
  const calCap = options.calendarCap ?? CALENDAR_CAP;

  // Fetch three streams in parallel. Each stream reports progress independently.
  const [drive, gmail, calendar] = await Promise.all([
    ingestDrive(accessToken, readerContext, driveCap, options.onProgress),
    ingestGmail(accessToken, readerContext, gmailCap, options.onProgress),
    ingestCalendar(accessToken, readerContext, calCap, options.onProgress),
  ]);

  return [...drive, ...gmail, ...calendar];
}

/* ── Drive ────────────────────────────────────────────────── */

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  owners?: Array<{ emailAddress?: string; displayName?: string }>;
  webViewLink?: string;
}

const DRIVE_DOCUMENT_MIMES = new Set([
  "application/vnd.google-apps.document",
  "application/vnd.google-apps.spreadsheet",
  "application/vnd.google-apps.presentation",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/markdown",
]);

async function ingestDrive(
  accessToken: string,
  reader: ReaderContext,
  cap: number,
  onProgress?: IngestProgressCallback
): Promise<SourceItem[]> {
  const q = [
    "trashed = false",
    "mimeType != 'application/vnd.google-apps.folder'",
    "not mimeType contains 'image/'",
    "not mimeType contains 'video/'",
    "not mimeType contains 'audio/'",
  ].join(" and ");

  const listUrl = new URL("https://www.googleapis.com/drive/v3/files");
  listUrl.searchParams.set("q", q);
  listUrl.searchParams.set("orderBy", "modifiedTime desc");
  listUrl.searchParams.set("pageSize", String(Math.min(cap, 1000)));
  listUrl.searchParams.set(
    "fields",
    "files(id,name,mimeType,modifiedTime,owners(emailAddress,displayName),webViewLink)"
  );

  const listRes = await fetch(listUrl.toString(), {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!listRes.ok) {
    const body = await listRes.text().catch(() => "");
    throw new Error(`Drive list ${listRes.status}: ${body.slice(0, 200)}`);
  }
  const listData = (await listRes.json()) as { files?: DriveFile[] };
  const files = (listData.files ?? [])
    .filter((f) => DRIVE_DOCUMENT_MIMES.has(f.mimeType))
    .slice(0, cap);

  const items: SourceItem[] = [];
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    try {
      const rawText = await fetchDriveFileText(accessToken, f);
      items.push(fileToSourceItem(f, rawText, reader));
    } catch (err) {
      console.warn(
        `[wiki-sample/ingest] drive ${f.id} failed: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    onProgress?.("drive", i + 1, files.length);
  }
  return items;
}

async function fetchDriveFileText(accessToken: string, f: DriveFile): Promise<string> {
  // Google Workspace docs need an export; binary files need a raw download.
  if (f.mimeType === "application/vnd.google-apps.document") {
    return exportDrive(accessToken, f.id, "text/plain");
  }
  if (f.mimeType === "application/vnd.google-apps.spreadsheet") {
    return exportDrive(accessToken, f.id, "text/csv");
  }
  if (f.mimeType === "application/vnd.google-apps.presentation") {
    return exportDrive(accessToken, f.id, "text/plain");
  }
  // PDFs & Office files: we pull the content as arraybuffer and extract text.
  // For a sample that stays in scope, PDFs/DOCX can be skipped unless a
  // proper text extractor is wired. Returning empty is honest; the aggregator
  // tracks isSubstantive from the extraction pass and handles thin content.
  if (f.mimeType === "text/plain" || f.mimeType === "text/markdown") {
    const res = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) throw new Error(`Drive get ${res.status}`);
    const text = await res.text();
    return text.slice(0, DRIVE_BODY_CAP_CHARS);
  }
  // Binary formats (PDF, DOCX, XLSX, PPTX). Download as buffer → doc-extract.
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`Drive get ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const extracted = await extractDocText(buf, f.mimeType, f.name ?? "(untitled)");
  return extracted.text.slice(0, DRIVE_BODY_CAP_CHARS);
}

async function exportDrive(
  accessToken: string,
  fileId: string,
  mimeType: string
): Promise<string> {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}/export?mimeType=${encodeURIComponent(mimeType)}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!res.ok) throw new Error(`Drive export ${res.status}`);
  const text = await res.text();
  return text.slice(0, DRIVE_BODY_CAP_CHARS);
}

function driveItemType(mime: string): SourceItem["itemType"] {
  if (mime === "application/vnd.google-apps.document") return "document";
  if (mime === "application/vnd.google-apps.spreadsheet") return "spreadsheet";
  if (mime === "application/vnd.google-apps.presentation") return "slide";
  if (mime === "application/pdf") return "pdf";
  return "document";
}

function fileToSourceItem(f: DriveFile, rawText: string, reader: ReaderContext): SourceItem {
  const ownerEmail = f.owners?.[0]?.emailAddress?.toLowerCase();
  const isReaderAuthor = ownerEmail === reader.readerEmail.toLowerCase();
  const readerRole: SourceItem["readerRole"] = isReaderAuthor ? "author" : "recipient";

  return {
    itemId: `drive_${f.id}`,
    source: "drive",
    itemType: driveItemType(f.mimeType),
    timestamp: f.modifiedTime ?? new Date().toISOString(),
    title: f.name || "(untitled)",
    sourceUrl: f.webViewLink,
    rawText,
    participantIds: [], // Drive doesn't give us a resolved participant set; filled by aggregator from mentions
    readerRole,
  };
}

/* ── Gmail ────────────────────────────────────────────────── */

interface GmailMessageMeta {
  id: string;
  threadId?: string;
}

interface GmailMessageFull {
  id: string;
  threadId?: string;
  internalDate?: string;
  labelIds?: string[];
  payload?: GmailPayload;
  snippet?: string;
}

interface GmailPayload {
  headers?: Array<{ name: string; value: string }>;
  body?: { data?: string; size?: number };
  parts?: GmailPayload[];
  mimeType?: string;
}

async function ingestGmail(
  accessToken: string,
  reader: ReaderContext,
  cap: number,
  onProgress?: IngestProgressCallback
): Promise<SourceItem[]> {
  // Skip spam/trash, otherwise most recent first.
  const q = "-in:spam -in:trash";
  const items: SourceItem[] = [];

  const listUrl = new URL("https://gmail.googleapis.com/gmail/v1/users/me/messages");
  listUrl.searchParams.set("q", q);
  listUrl.searchParams.set("maxResults", String(Math.min(cap, 500)));

  const listRes = await fetch(listUrl.toString(), {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!listRes.ok) {
    const body = await listRes.text().catch(() => "");
    throw new Error(`Gmail list ${listRes.status}: ${body.slice(0, 200)}`);
  }
  const listData = (await listRes.json()) as { messages?: GmailMessageMeta[] };
  const metas = (listData.messages ?? []).slice(0, cap);

  // Fetch messages with bounded concurrency — Gmail rate-limits quickly.
  const concurrency = 5;
  let idx = 0;

  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= metas.length) return;
      const meta = metas[i];
      try {
        const full = await fetchGmailMessage(accessToken, meta.id);
        const item = gmailToSourceItem(full, reader);
        if (item) items.push(item);
      } catch (err) {
        console.warn(
          `[wiki-sample/ingest] gmail ${meta.id} failed: ${err instanceof Error ? err.message : String(err)}`
        );
      }
      onProgress?.("gmail", i + 1, metas.length);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, metas.length) }, () => worker()));
  return items;
}

async function fetchGmailMessage(accessToken: string, id: string): Promise<GmailMessageFull> {
  const url = `https://gmail.googleapis.com/gmail/v1/users/me/messages/${id}?format=full`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!res.ok) throw new Error(`Gmail get ${res.status}`);
  return (await res.json()) as GmailMessageFull;
}

function headerValue(headers: Array<{ name: string; value: string }> | undefined, name: string): string {
  if (!headers) return "";
  const lower = name.toLowerCase();
  return headers.find((h) => h.name.toLowerCase() === lower)?.value ?? "";
}

function extractEmailAddress(raw: string): string {
  const match = raw.match(/<([^>]+)>/);
  if (match) return match[1].toLowerCase().trim();
  return raw.toLowerCase().trim();
}

function splitAddressList(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map(extractEmailAddress)
    .filter((s) => s.includes("@"));
}

function gmailDecodePart(payload: GmailPayload | undefined): string {
  if (!payload) return "";
  // Prefer text/plain, then text/html (stripped). Fall back to snippet if empty.
  const plain = findPart(payload, "text/plain");
  if (plain?.body?.data) return decodeBase64Url(plain.body.data);
  const html = findPart(payload, "text/html");
  if (html?.body?.data) {
    const raw = decodeBase64Url(html.body.data);
    return stripHtml(raw);
  }
  return "";
}

function findPart(p: GmailPayload, mime: string): GmailPayload | undefined {
  if (p.mimeType === mime && p.body?.data) return p;
  for (const child of p.parts ?? []) {
    const found = findPart(child, mime);
    if (found) return found;
  }
  return undefined;
}

function decodeBase64Url(data: string): string {
  try {
    return Buffer.from(data, "base64url").toString("utf-8");
  } catch {
    return "";
  }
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

function gmailToSourceItem(msg: GmailMessageFull, reader: ReaderContext): SourceItem | null {
  const headers = msg.payload?.headers;
  const subject = headerValue(headers, "Subject");
  const fromAddr = extractEmailAddress(headerValue(headers, "From"));
  const toList = splitAddressList(headerValue(headers, "To"));
  const ccList = splitAddressList(headerValue(headers, "Cc"));
  const dateHeader = headerValue(headers, "Date");

  // Pre-filter automated emails per the spec (List-Unsubscribe + marketing body patterns)
  const listUnsub = headerValue(headers, "List-Unsubscribe");
  if (listUnsub) return null;

  const readerAddr = reader.readerEmail.toLowerCase();
  const isReaderSender = fromAddr === readerAddr;
  const isReaderRecipient = toList.includes(readerAddr);
  const isReaderCc = ccList.includes(readerAddr);

  let readerRole: SourceItem["readerRole"] = "mentioned";
  if (isReaderSender) readerRole = "sender";
  else if (isReaderRecipient) readerRole = "recipient";
  else if (isReaderCc) readerRole = "cc";
  else if (toList.length === 0 && ccList.length === 0) readerRole = "none";

  const rawText = gmailDecodePart(msg.payload).slice(0, GMAIL_BODY_CAP_CHARS) || msg.snippet || "";

  // Timestamp: prefer Date header, fallback to internalDate
  let timestamp = new Date().toISOString();
  if (dateHeader) {
    const t = new Date(dateHeader);
    if (!isNaN(t.getTime())) timestamp = t.toISOString();
  } else if (msg.internalDate) {
    const t = new Date(Number(msg.internalDate));
    if (!isNaN(t.getTime())) timestamp = t.toISOString();
  }

  return {
    itemId: `gmail_${msg.id}`,
    source: "gmail",
    itemType: "email",
    timestamp,
    title: subject || "(no subject)",
    rawText,
    participantIds: [], // filled by aggregator via resolved emails in entity_mention signals
    readerRole,
  };
}

/* ── Calendar ─────────────────────────────────────────────── */

interface CalendarEvent {
  id: string;
  summary?: string;
  description?: string;
  location?: string;
  start?: { dateTime?: string; date?: string };
  end?: { dateTime?: string; date?: string };
  attendees?: Array<{
    email?: string;
    displayName?: string;
    organizer?: boolean;
    optional?: boolean;
    responseStatus?: string;
  }>;
  organizer?: { email?: string; displayName?: string };
  recurringEventId?: string;
  recurrence?: string[];
}

async function ingestCalendar(
  accessToken: string,
  reader: ReaderContext,
  cap: number,
  onProgress?: IngestProgressCallback
): Promise<SourceItem[]> {
  const now = new Date();
  const past = new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000); // 120 days back
  const url = new URL("https://www.googleapis.com/calendar/v3/calendars/primary/events");
  url.searchParams.set("orderBy", "startTime");
  url.searchParams.set("singleEvents", "true");
  url.searchParams.set("timeMin", past.toISOString());
  url.searchParams.set("timeMax", now.toISOString());
  url.searchParams.set("maxResults", String(Math.min(cap, 2500)));

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Calendar ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as { items?: CalendarEvent[] };

  // Most recent first, capped.
  const events = (data.items ?? [])
    .sort((a, b) => {
      const aT = a.start?.dateTime ?? a.start?.date ?? "";
      const bT = b.start?.dateTime ?? b.start?.date ?? "";
      return bT.localeCompare(aT);
    })
    .slice(0, cap);

  const items: SourceItem[] = events.map((e, i) => {
    onProgress?.("calendar", i + 1, events.length);
    return calendarToSourceItem(e, reader);
  });
  return items;
}

function calendarToSourceItem(e: CalendarEvent, reader: ReaderContext): SourceItem {
  const readerAddr = reader.readerEmail.toLowerCase();
  const attendees = e.attendees ?? [];
  const isReaderAttendee = attendees.some((a) => a.email?.toLowerCase() === readerAddr);
  const isReaderOrganizer = e.organizer?.email?.toLowerCase() === readerAddr;
  const isReaderOptional = attendees.some(
    (a) => a.email?.toLowerCase() === readerAddr && a.optional === true
  );

  let readerRole: SourceItem["readerRole"] = "none";
  if (isReaderOrganizer) readerRole = "author";
  else if (isReaderAttendee && !isReaderOptional) readerRole = "attendee";
  else if (isReaderAttendee && isReaderOptional) readerRole = "cc";

  const attendeeLines = attendees
    .map((a) => `${a.displayName ?? ""} <${a.email ?? ""}>${a.optional ? " (optional)" : ""}`)
    .join("\n");

  const recurrenceLine =
    e.recurringEventId || (e.recurrence && e.recurrence.length > 0)
      ? "\n[recurring series]"
      : "";

  const rawText = [
    e.description ?? "",
    e.location ? `\nLocation: ${e.location}` : "",
    attendeeLines ? `\nAttendees:\n${attendeeLines}` : "",
    recurrenceLine,
  ]
    .filter(Boolean)
    .join("");

  return {
    itemId: `calendar_${e.id}`,
    source: "calendar",
    itemType: "calendar_event",
    timestamp: e.start?.dateTime ?? e.start?.date ?? new Date().toISOString(),
    title: e.summary || "(untitled event)",
    rawText,
    participantIds: [],
    readerRole,
  };
}
