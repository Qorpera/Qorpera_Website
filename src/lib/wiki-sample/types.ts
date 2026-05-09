/* ──────────────────────────────────────────────────────────────
   Wiki sample — shared types.

   The sample feature lets a user connect Google Workspace after the
   AI-Check; we read ~350 items, synthesise 8–12 candidate wiki pages,
   rank to the 4 most valuable, and email them. This file defines the
   shape of a sample job and its result pages.
   ────────────────────────────────────────────────────────────── */

import type { SampleRunOutput } from "./pipeline-schema";

export type JobStatus =
  | "pending"
  | "ingesting"
  | "synthesising"
  | "ranking"
  | "emailing"
  | "complete"
  | "failed";

export const STATUS_ORDER: JobStatus[] = [
  "pending",
  "ingesting",
  "synthesising",
  "ranking",
  "emailing",
  "complete",
];

export function statusProgress(s: JobStatus): number {
  if (s === "failed") return 0;
  const idx = STATUS_ORDER.indexOf(s);
  return idx === -1 ? 0 : idx / (STATUS_ORDER.length - 1);
}

// The canonical "result of a sample run" shape is `SampleRunOutput` from
// pipeline-schema.ts. This file references it indirectly via WikiSampleJob.runOutput.

/**
 * Reader identity captured after Google OAuth succeeds. Needed by the
 * extractor so it can score reader-involvement correctly, and by the
 * investigator for voice rules on reader-scoped pages.
 *
 * Populated post-OAuth from Google's userinfo endpoint (primary) with a
 * fallback to signature extraction on the first batch of emails if userinfo
 * doesn't give us a display name.
 *
 * NEVER surfaced on the /status endpoint — this is PII for internal pipeline
 * use only.
 */
export interface ReaderContext {
  readerEmail: string;
  readerName?: string;
  /** Everything after "@" in readerEmail — used to classify teammates vs externals. */
  readerDomain: string;
}

export interface WikiSampleJob {
  token: string;
  email: string;
  companyName: string;
  industry: string;
  lang: "da" | "en";
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  // Counters surfaced on the status endpoint so the waiting page can
  // show "Read 247 of 350 items" during ingestion without exposing raw data.
  itemsSeen?: number;
  itemsTotal?: number;
  /** Populated after OAuth / identity resolution. Used internally, never exposed via /status. */
  readerContext?: ReaderContext;
  /** Final artefact the user sees. Populated once status === "complete". */
  runOutput?: SampleRunOutput;
  /** Short human-readable error when status === "failed". */
  error?: string;
}

export interface StartRequestBody {
  email: string;
  companyName: string;
  industry: string;
  lang: "da" | "en";
  /** "google" (default) or "microsoft" — which workspace to connect. */
  provider?: "google" | "microsoft";
  /**
   * "company" (default) | "team" | "self" — propagated from the AI-Check mode
   * so the ranker can bias scope targets appropriately. A self-mode reader gets
   * more reader-scoped pages; a company-mode reader gets more company-scoped.
   */
  mode?: "company" | "team" | "self";
  turnstileToken?: string;
}

export interface StartResponse {
  ok: boolean;
  token?: string;
  /** Null for now (OAuth not yet wired) — will be the Google consent URL. */
  redirectUrl?: string | null;
  error?: string;
}

export interface StatusResponse {
  ok: boolean;
  job?: Pick<
    WikiSampleJob,
    | "status"
    | "companyName"
    | "lang"
    | "itemsSeen"
    | "itemsTotal"
    | "runOutput"
    | "error"
  > & {
    maskedEmail?: string;
  };
  error?: string;
}
