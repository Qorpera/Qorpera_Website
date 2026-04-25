import type { WikiSampleJob, JobStatus, ReaderContext } from "./types";
import type { SampleRunOutput } from "./pipeline-schema";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — job storage.

   Two backends behind a single API:
     • In-memory (default) — for local dev. Module-scoped Map, kept
       warm via globalThis across Next.js HMR reloads.
     • Neon (activated when NEON_WIKI_SAMPLE_URL is set) — for
       production. Survives serverless cold starts; shares state
       across function instances; enables rate-limit + analytics
       queries.

   Public API is identical either way. Runner/routes don't know which
   backend they're hitting. Migration to Neon is just setting the
   env var and running src/lib/wiki-sample/migration.sql against it.
   ────────────────────────────────────────────────────────────── */

const usingNeon = !!process.env.NEON_WIKI_SAMPLE_URL;

/* ── In-memory backend ────────────────────────────────────── */

const globalStore = globalThis as typeof globalThis & {
  __wikiSampleStore?: Map<string, WikiSampleJob>;
};

function memStore(): Map<string, WikiSampleJob> {
  if (!globalStore.__wikiSampleStore) globalStore.__wikiSampleStore = new Map();
  return globalStore.__wikiSampleStore;
}

/* ── Neon backend (lazy) ──────────────────────────────────── */

type NeonSqlFn = (
  strings: TemplateStringsArray,
  ...values: unknown[]
) => Promise<Record<string, unknown>[]>;

let neonSql: NeonSqlFn | null = null;

async function getNeon(): Promise<NeonSqlFn> {
  if (neonSql) return neonSql;
  const mod = await import("@neondatabase/serverless");
  neonSql = mod.neon(process.env.NEON_WIKI_SAMPLE_URL!) as unknown as NeonSqlFn;
  return neonSql;
}

function rowToJob(row: Record<string, unknown>): WikiSampleJob {
  return {
    token: String(row.token),
    email: String(row.email),
    companyName: String(row.company_name),
    industry: String(row.industry),
    lang: row.lang === "en" ? "en" : "da",
    status: row.status as JobStatus,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
    completedAt: row.completed_at ? new Date(String(row.completed_at)).toISOString() : undefined,
    itemsSeen: row.items_seen != null ? Number(row.items_seen) : undefined,
    itemsTotal: row.items_total != null ? Number(row.items_total) : undefined,
    readerContext: (row.reader_context as ReaderContext | null) ?? undefined,
    runOutput: (row.run_output as SampleRunOutput | null) ?? undefined,
    error: row.error ? String(row.error) : undefined,
  };
}

/* ── Common helpers ───────────────────────────────────────── */

function newToken(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/* ── Public API ───────────────────────────────────────────── */

export async function createJob(data: {
  email: string;
  companyName: string;
  industry: string;
  lang: "da" | "en";
}): Promise<WikiSampleJob> {
  const now = new Date().toISOString();
  const job: WikiSampleJob = {
    token: newToken(),
    email: data.email,
    companyName: data.companyName,
    industry: data.industry,
    lang: data.lang,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  if (usingNeon) {
    const sql = await getNeon();
    await sql`
      INSERT INTO wiki_samples (
        token, email, company_name, industry, lang, status, created_at, updated_at
      ) VALUES (
        ${job.token}, ${job.email}, ${job.companyName}, ${job.industry},
        ${job.lang}, ${job.status}, ${job.createdAt}, ${job.updatedAt}
      )
    `;
  } else {
    memStore().set(job.token, job);
  }
  return job;
}

export async function getJob(token: string): Promise<WikiSampleJob | undefined> {
  if (usingNeon) {
    const sql = await getNeon();
    const rows = await sql`SELECT * FROM wiki_samples WHERE token = ${token} LIMIT 1`;
    return rows[0] ? rowToJob(rows[0]) : undefined;
  }
  return memStore().get(token);
}

export async function updateJob(
  token: string,
  patch: Partial<
    Pick<
      WikiSampleJob,
      | "status"
      | "itemsSeen"
      | "itemsTotal"
      | "runOutput"
      | "readerContext"
      | "error"
      | "completedAt"
    >
  >
): Promise<WikiSampleJob | undefined> {
  const updatedAt = new Date().toISOString();

  if (usingNeon) {
    const sql = await getNeon();
    // Build one UPDATE statement with only the fields in `patch`.
    // @neondatabase/serverless tagged templates don't support dynamic columns directly,
    // so we COALESCE to keep unchanged fields.
    await sql`
      UPDATE wiki_samples
      SET
        status        = COALESCE(${patch.status ?? null},         status),
        items_seen    = COALESCE(${patch.itemsSeen ?? null},      items_seen),
        items_total   = COALESCE(${patch.itemsTotal ?? null},     items_total),
        reader_context = COALESCE(${patch.readerContext ? JSON.stringify(patch.readerContext) : null}::jsonb, reader_context),
        run_output    = COALESCE(${patch.runOutput ? JSON.stringify(patch.runOutput) : null}::jsonb, run_output),
        error         = COALESCE(${patch.error ?? null},          error),
        completed_at  = COALESCE(${patch.completedAt ?? null},    completed_at),
        updated_at    = ${updatedAt}
      WHERE token = ${token}
    `;
    const rows = await sql`SELECT * FROM wiki_samples WHERE token = ${token} LIMIT 1`;
    return rows[0] ? rowToJob(rows[0]) : undefined;
  }

  const cur = memStore().get(token);
  if (!cur) return undefined;
  const next: WikiSampleJob = { ...cur, ...patch, updatedAt };
  memStore().set(token, next);
  return next;
}

export async function setStatus(token: string, status: JobStatus): Promise<WikiSampleJob | undefined> {
  const completedAt =
    status === "complete" || status === "failed" ? new Date().toISOString() : undefined;
  return updateJob(token, { status, ...(completedAt ? { completedAt } : {}) });
}

export async function setRunOutput(
  token: string,
  runOutput: SampleRunOutput
): Promise<WikiSampleJob | undefined> {
  return updateJob(token, { runOutput });
}

/**
 * Rate-limit helper — used before firing off an expensive sample.
 * Returns the number of samples this email has created within the last
 * N days. Caller decides the threshold. In-memory store doesn't track
 * history beyond the current session, so dev returns 0.
 */
export async function countRecentSamplesForEmail(
  email: string,
  withinDays = 7
): Promise<number> {
  if (!usingNeon) return 0; // in-memory has no history
  const sql = await getNeon();
  const sinceIso = new Date(Date.now() - withinDays * 86_400_000).toISOString();
  const rows = await sql`
    SELECT COUNT(*)::int AS n FROM wiki_samples
    WHERE email = ${email} AND created_at >= ${sinceIso}
  `;
  return Number(rows[0]?.n ?? 0);
}
