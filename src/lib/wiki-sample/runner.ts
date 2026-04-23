import { getJob, setStatus, setRunOutput, updateJob } from "./storage";
import { extractBatch } from "./extractor";
import { aggregate } from "./aggregator";
import { generateHypotheses } from "./hypothesizer";
import { investigateBatch } from "./investigator";
import { rank } from "./ranker";
import { sendWikiSampleEmail } from "./mailer";
import type { SourceItem, CheckMode } from "./pipeline-schema";
import type { ReaderContext } from "./types";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — real runner.

   Orchestrates the full pipeline against pre-ingested items. When
   Google OAuth + ingestion land, the `items: SourceItem[]` argument
   is produced by the ingestion layer; this runner doesn't care where
   the items came from.

   Pipeline: extract → aggregate → hypothesise → investigate → rank.
   Each phase updates job status so the waiting page can narrate
   progress. Failures per phase are either fatal (ingestion, aggregation)
   or graceful (individual extraction items, individual investigations).

   Budget: $3.50–5 per run. Not a hard cap — the pipeline completes
   naturally when the ranker has its final set.
   ────────────────────────────────────────────────────────────── */

const INVESTIGATE_MAX = 6;
const EXTRACT_CONCURRENCY = 10;
const INVESTIGATE_CONCURRENCY = 3;

export interface RunPipelineArgs {
  token: string;
  items: SourceItem[];
  readerContext: ReaderContext;
  mode: CheckMode;
}

/**
 * Walk a job through the real pipeline. Fire-and-forget from the callsite.
 *
 * The runner logs phase diagnostics via console.info and updates the job
 * record at each phase boundary. The waiting page reads from the same
 * job record — no separate event channel needed.
 */
export async function runPipeline({
  token,
  items,
  readerContext,
  mode,
}: RunPipelineArgs): Promise<void> {
  const startedAt = Date.now();

  try {
    // Persist reader context up-front so later phases can read it from the job.
    await updateJob(token, { readerContext });

    /* ── Phase 1: extraction ─────────────────────────── */
    await setStatus(token, "ingesting");
    await updateJob(token, { itemsSeen: 0, itemsTotal: items.length });

    const bundles = await extractBatch(items, readerContext, {
      concurrency: EXTRACT_CONCURRENCY,
      // Fire-and-forget progress writes — don't block extraction on storage I/O.
      onProgress: (done) => {
        updateJob(token, { itemsSeen: done }).catch(() => {});
      },
    });

    const extractFailureRate =
      bundles.filter((b) => b.signals.length === 0 && b.readerInvolvementScore === 0).length /
      Math.max(1, bundles.length);
    console.info(
      `[wiki-sample/runner] extract done: ${bundles.length} bundles, failure rate ${(extractFailureRate * 100).toFixed(1)}%`
    );
    if (extractFailureRate > 0.5) {
      // Too many items failed — likely an auth or API issue; don't waste Opus on bad data.
      throw new Error(`Extraction failure rate too high: ${(extractFailureRate * 100).toFixed(0)}%`);
    }

    /* ── Phase 2: aggregation (pure JS) ──────────────── */
    await setStatus(token, "synthesising");
    const { database, stats } = aggregate(bundles, readerContext);
    console.info(`[wiki-sample/runner] aggregate done:`, stats);

    /* ── Phase 3: hypothesis generation ──────────────── */
    const hypoResult = await generateHypotheses(database, readerContext, mode);
    console.info(`[wiki-sample/runner] hypotheses:`, hypoResult.diagnostics);
    if (hypoResult.hypotheses.length === 0) {
      throw new Error("Hypothesis generator returned no usable candidates");
    }

    /* ── Phase 4: investigation — top N hypotheses ───── */
    // Rank stubs by a cheap proxy score before investigation: non-obviousness ×
    // specificity × evidenceBreadth. The ranker will re-score pages with
    // actual confidence once investigations return; this pre-filter just keeps
    // us from burning Opus on obviously weak candidates.
    const stubsSorted = [...hypoResult.hypotheses].sort(
      (a, b) =>
        b.nonObviousness * b.specificity * Math.max(1, b.evidenceBreadth) -
        a.nonObviousness * a.specificity * Math.max(1, a.evidenceBreadth)
    );
    const stubsToInvestigate = stubsSorted.slice(0, INVESTIGATE_MAX);

    await setStatus(token, "ranking"); // UI-visible: investigate + rank collapse into one bar segment
    const pages = await investigateBatch(stubsToInvestigate, database, readerContext, {
      concurrency: INVESTIGATE_CONCURRENCY,
    });
    console.info(
      `[wiki-sample/runner] investigate done: ${pages.length} of ${stubsToInvestigate.length} pages`
    );

    if (pages.length === 0) {
      throw new Error("No pages survived investigation");
    }

    /* ── Phase 5: rank + assemble ────────────────────── */
    const rankResult = rank(pages, hypoResult.hypotheses, database, mode);
    console.info(`[wiki-sample/runner] rank done:`, rankResult.diagnostics);

    /* ── Phase 6: emailing ───────────────────────────── */
    await setStatus(token, "emailing");
    const job = await getJob(token);
    if (job?.email) {
      // Fire-and-forget. The waiting page renders the same output in-app — the
      // email is the persistence / share artefact. A send failure here doesn't
      // fail the run; the user still gets the in-app reveal and we log for retry.
      sendWikiSampleEmail({
        to: job.email,
        companyName: job.companyName,
        lang: job.lang,
        runOutput: rankResult.output,
      })
        .then((r) =>
          r.ok
            ? console.info(`[wiki-sample/runner] email sent: ${r.id ?? ""}`)
            : console.warn(`[wiki-sample/runner] email failed: ${r.error}`)
        )
        .catch((err) => console.warn(`[wiki-sample/runner] email exception:`, err));
    }

    await setRunOutput(token, rankResult.output);
    await setStatus(token, "complete");

    const totalMs = Date.now() - startedAt;
    console.info(`[wiki-sample/runner] complete in ${(totalMs / 1000).toFixed(1)}s`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[wiki-sample/runner] failed: ${msg}`);
    await updateJob(token, { error: msg });
    await setStatus(token, "failed");
  }
}

/**
 * Convenience wrapper for the start/callback route once Google OAuth is live.
 * Reads items + reader context off the job, then delegates to runPipeline.
 */
export async function runPipelineFromJob(
  token: string,
  items: SourceItem[],
  mode: CheckMode
): Promise<void> {
  const job = await getJob(token);
  if (!job) {
    console.error(`[wiki-sample/runner] no job for token ${token}`);
    return;
  }
  if (!job.readerContext) {
    await updateJob(token, { error: "Missing reader context — OAuth callback didn't populate it" });
    await setStatus(token, "failed");
    return;
  }
  await runPipeline({
    token,
    items,
    readerContext: job.readerContext,
    mode,
  });
}
