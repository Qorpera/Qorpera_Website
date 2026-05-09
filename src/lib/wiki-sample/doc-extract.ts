/*
   Document text extraction - Word / PowerPoint / PDF / text.

   Server-side only. Libraries (`mammoth`, `pdf-parse`) are dynamic-imported so
   the bundle for other routes stays clean.

   Each extractor returns plain text with reasonable formatting; errors fall
   back to a descriptive stub so the extractor upstream can still flag the item
   as a document_review candidate based on metadata alone.
*/

const MAX_CHARS = 20_000;
const MAX_INPUT_BYTES = 5 * 1024 * 1024;

export interface ExtractResult {
  text: string;
  /** true when real content was extracted, false if we fell back to a stub. */
  ok: boolean;
}

function stub(filename: string, mime: string, reason: string): ExtractResult {
  return {
    text: `[document: ${filename} (${mime})] - ${reason}`,
    ok: false,
  };
}

function cap(s: string): string {
  return s.length <= MAX_CHARS ? s : `${s.slice(0, MAX_CHARS)}\n\n[truncated]`;
}

/**
 * Extract text from a binary document buffer. Dispatches on MIME type.
 */
export async function extractDocText(
  buf: Buffer,
  mimeType: string,
  filename = "(untitled)"
): Promise<ExtractResult> {
  try {
    if (buf.byteLength > MAX_INPUT_BYTES) {
      return stub(filename, mimeType, "file too large for safe text extraction");
    }

    const m = mimeType.toLowerCase();

    if (
      m.includes("wordprocessingml") ||
      m === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const { default: mammoth } = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer: buf });
      return { text: cap(result.value.trim()), ok: true };
    }
    if (m === "application/msword") {
      return stub(filename, mimeType, "legacy .doc format not supported");
    }

    // Binary spreadsheets are intentionally not parsed here. The `xlsx` parser
    // has unresolved advisories, and workspace files are untrusted input.
    if (
      m.includes("spreadsheetml") ||
      m === "application/vnd.ms-excel" ||
      m === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ) {
      return stub(filename, mimeType, "binary spreadsheet extraction disabled");
    }

    if (
      m.includes("presentationml") ||
      m === "application/vnd.ms-powerpoint" ||
      m === "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    ) {
      return stub(filename, mimeType, "slide-deck text extraction pending");
    }

    if (m === "application/pdf") {
      const mod = (await import("pdf-parse")) as unknown as
        | { default: (buf: Buffer) => Promise<{ text: string }> }
        | ((buf: Buffer) => Promise<{ text: string }>);
      const fn =
        typeof mod === "function"
          ? (mod as (buf: Buffer) => Promise<{ text: string }>)
          : (mod as { default: (buf: Buffer) => Promise<{ text: string }> }).default;
      const result = await fn(buf);
      const text = (result?.text ?? "").trim();
      return text ? { text: cap(text), ok: true } : stub(filename, mimeType, "empty PDF");
    }

    if (m.startsWith("text/")) {
      return { text: cap(buf.toString("utf-8")), ok: true };
    }

    return stub(filename, mimeType, "unsupported MIME type");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[wiki-sample/doc-extract] ${filename} (${mimeType}): ${msg}`);
    return stub(filename, mimeType, `extraction failed: ${msg.slice(0, 80)}`);
  }
}
