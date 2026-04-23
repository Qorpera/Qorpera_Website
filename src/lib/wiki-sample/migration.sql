-- Wiki sample — Neon schema.
-- Apply manually: `psql $NEON_WIKI_SAMPLE_URL -f src/lib/wiki-sample/migration.sql`
-- or via Neon's web SQL editor.

CREATE TABLE IF NOT EXISTS wiki_samples (
  token           TEXT PRIMARY KEY,
  email           TEXT NOT NULL,
  company_name    TEXT NOT NULL,
  industry        TEXT NOT NULL,
  lang            TEXT NOT NULL,
  status          TEXT NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at    TIMESTAMPTZ,
  items_seen      INTEGER,
  items_total     INTEGER,
  reader_context  JSONB,
  run_output      JSONB,
  error           TEXT
);

-- Index for the lead-analytics query "how many samples this month by domain"
CREATE INDEX IF NOT EXISTS wiki_samples_email_created_idx
  ON wiki_samples (email, created_at DESC);

-- Index for rate-limit lookups: "has this email seen a sample in the last 7 days?"
CREATE INDEX IF NOT EXISTS wiki_samples_created_idx
  ON wiki_samples (created_at DESC);
