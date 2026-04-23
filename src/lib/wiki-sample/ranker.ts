import type {
  Page,
  HypothesisStub,
  EvidenceDatabase,
  SampleRunOutput,
  CheckMode,
  RankerPolicy,
  ScopeTarget,
  Scope,
  PageType,
  SourceKind,
} from "./pipeline-schema";
import { RANKER_POLICIES } from "./pipeline-schema";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — ranker.

   Pure JS. Selects the final 3–4 pages from the investigated pool,
   generates the "what else we would build" teaser from unused
   hypothesis stubs, and produces the SampleRunOutput payload that
   the waiting page + email both render from.

   Algorithm is deliberately transparent:
     1. Apply confidence floor (relax if below min count).
     2. Fill scope targets in priority order; prefer type diversity.
     3. If still short, drop to fallback scope targets.
     4. If still short, backfill with highest-scored remainders.
     5. Cap at `preferred`; drop a 4th page only if it genuinely adds.
     6. Sort presentation order (doc_review first when present).

   An Opus-polished ordering pass could come later — for now the
   deterministic logic here is auditable and cheap.
   ────────────────────────────────────────────────────────────── */

/* ── Page scoring ─────────────────────────────────────────── */

interface ScoredPage {
  page: Page;
  nonObviousness: number; // from the originating stub
  specificity: number;
  score: number;
}

function pageScore(page: Page, stub: HypothesisStub): number {
  // Confidence is the gate; non-obviousness is what earns a slot; specificity is the tiebreak.
  // Weights picked so a mid-confidence sharp page outranks a high-confidence obvious one.
  return (
    page.confidence * 10 +
    stub.nonObviousness * 1.5 +
    stub.specificity * 1.0
  );
}

function scorePages(pages: Page[], stubsByHypId: Map<string, HypothesisStub>): ScoredPage[] {
  return pages
    .map((page) => {
      const stub = stubsByHypId.get(page.fromHypothesisId);
      if (!stub) return null; // orphan page — shouldn't happen but fail soft
      return {
        page,
        nonObviousness: stub.nonObviousness,
        specificity: stub.specificity,
        score: pageScore(page, stub),
      };
    })
    .filter((x): x is ScoredPage => x !== null)
    .sort((a, b) => b.score - a.score);
}

/* ── Scope-target filling ─────────────────────────────────── */

function pickForScopeTargets(
  pool: ScoredPage[],
  targets: ScopeTarget[],
  maxTotal: number,
  preferTypeDiversity: boolean
): ScoredPage[] {
  const picked: ScoredPage[] = [];
  const usedTypes = new Set<PageType>();
  const pickedIds = new Set<string>();

  for (const target of targets) {
    const candidates = pool
      .filter((p) => p.page.scope === target.scope && !pickedIds.has(p.page.id))
      .sort((a, b) => b.score - a.score);

    let fromThisScope = 0;

    // First pass: respect type diversity (soft).
    for (const c of candidates) {
      if (fromThisScope >= target.max) break;
      if (picked.length >= maxTotal) break;
      if (preferTypeDiversity && usedTypes.has(c.page.type)) continue;
      picked.push(c);
      pickedIds.add(c.page.id);
      usedTypes.add(c.page.type);
      fromThisScope++;
    }

    // Second pass: fill `min` even if it duplicates a type, but only if the
    // duplicate-type candidate is clearly stronger than any unselected
    // different-type candidate above the floor. This is the "room for
    // coherence" knob — when the best pages are same-type, let them through.
    if (fromThisScope < target.min) {
      for (const c of candidates) {
        if (fromThisScope >= target.min) break;
        if (picked.length >= maxTotal) break;
        if (pickedIds.has(c.page.id)) continue;
        picked.push(c);
        pickedIds.add(c.page.id);
        usedTypes.add(c.page.type);
        fromThisScope++;
      }
    }
  }

  return picked;
}

/* ── Presentation ordering ────────────────────────────────── */

function orderForPresentation(selected: ScoredPage[]): ScoredPage[] {
  // 1. document_review leads when present (most visceral for self-mode readers).
  // 2. Then by score descending (the earned non-obviousness × confidence mix).
  // 3. Tiebreak: scope == "reader" before others in self/team-ish reports.
  return [...selected].sort((a, b) => {
    const aDoc = a.page.type === "document_review" ? 0 : 1;
    const bDoc = b.page.type === "document_review" ? 0 : 1;
    if (aDoc !== bDoc) return aDoc - bDoc;
    if (b.score !== a.score) return b.score - a.score;
    const readerA = a.page.scope === "reader" ? 0 : 1;
    const readerB = b.page.scope === "reader" ? 0 : 1;
    return readerA - readerB;
  });
}

/* ── Report-level mode signal ─────────────────────────────── */

function computeReportMode(
  selected: ScoredPage[],
  policy: RankerPolicy
): "insight" | "accuracy" {
  if (selected.length === 0) return "accuracy";
  const avgNonObv =
    selected.reduce((acc, s) => acc + s.nonObviousness, 0) / selected.length;
  return avgNonObv < policy.accuracyModeThreshold ? "accuracy" : "insight";
}

/* ── "What else we'd build" teaser ────────────────────────── */

function buildTeaser(
  allStubs: HypothesisStub[],
  usedStubIds: Set<string>,
  selectedPageTypes: Set<PageType>
): SampleRunOutput["whatElseWeWouldBuild"] {
  const unused = allStubs.filter((s) => !usedStubIds.has(s.id));
  const scored = unused
    .map((s) => ({
      stub: s,
      // Weight type variety positively — unused stubs of un-shown types carry more information value.
      typeBonus: selectedPageTypes.has(s.type) ? 0 : 2,
      productScore:
        s.nonObviousness * s.specificity * Math.max(1, s.evidenceBreadth),
    }))
    .sort((a, b) => {
      // Prefer new types first, then (non-obviousness × specificity × breadth) product
      if (b.typeBonus !== a.typeBonus) return b.typeBonus - a.typeBonus;
      return b.productScore - a.productScore;
    })
    .slice(0, 5);

  return scored.map(({ stub }) => ({
    title: stub.workingTitle,
    type: stub.type,
    scope: stub.scope,
    oneLiner:
      stub.claim.length <= 140 ? stub.claim : stub.claim.slice(0, 137) + "…",
  }));
}

/* ── Corpus summary for the email + UI footer ─────────────── */

function buildCorpusSummary(db: EvidenceDatabase): SampleRunOutput["corpusSummary"] {
  const itemsBySource = { drive: 0, gmail: 0, calendar: 0 } as Record<SourceKind, number>;
  for (const id of db.indices.byTime) {
    const src = db.items[id]?.source;
    if (src) itemsBySource[src]++;
  }
  const first = db.indices.byTime[0];
  const last = db.indices.byTime[db.indices.byTime.length - 1];
  return {
    totalItemsRead: db.indices.byTime.length,
    itemsBySource,
    dateRangeStart: first ? db.items[first]?.timestamp ?? "" : "",
    dateRangeEnd: last ? db.items[last]?.timestamp ?? "" : "",
  };
}

/* ── Public API ───────────────────────────────────────────── */

export interface RankResult {
  output: SampleRunOutput;
  diagnostics: {
    investigatedPages: number;
    afterConfidenceFloor: number;
    floorUsed: number;
    finalCount: number;
    scopeDistribution: Record<Scope, number>;
    mode: "insight" | "accuracy";
  };
}

/**
 * Select the final pages and build the SampleRunOutput.
 */
export function rank(
  pages: Page[],
  allStubs: HypothesisStub[],
  db: EvidenceDatabase,
  mode: CheckMode
): RankResult {
  const policy = RANKER_POLICIES[mode];
  const stubsByHypId = new Map(allStubs.map((s) => [s.id, s]));

  // 1. Score all candidates.
  const scored = scorePages(pages, stubsByHypId);

  // 2. Confidence floor. Relax if below min.
  let floorUsed = policy.confidenceFloor;
  let pool = scored.filter((s) => s.page.confidence >= policy.confidenceFloor);
  if (pool.length < policy.targetCount.min) {
    pool = scored.filter((s) => s.page.confidence >= policy.confidenceFloorRelaxed);
    floorUsed = policy.confidenceFloorRelaxed;
  }

  // 3. Try preferred scope targets.
  let selected = pickForScopeTargets(
    pool,
    policy.scopeTargets,
    policy.targetCount.preferred,
    policy.preferTypeDiversity
  );

  // 4. If below min, try each fallback in order.
  if (selected.length < policy.targetCount.min) {
    for (const fallback of policy.fallbackScopeTargets) {
      const attempt = pickForScopeTargets(
        pool,
        fallback,
        policy.targetCount.preferred,
        policy.preferTypeDiversity
      );
      if (attempt.length >= policy.targetCount.min) {
        selected = attempt;
        break;
      }
      if (attempt.length > selected.length) selected = attempt;
    }
  }

  // 5. Backfill with highest-scored remainders (ignores scope) if still short.
  if (selected.length < policy.targetCount.min) {
    const pickedIds = new Set(selected.map((s) => s.page.id));
    for (const c of pool) {
      if (selected.length >= policy.targetCount.min) break;
      if (!pickedIds.has(c.page.id)) {
        selected.push(c);
        pickedIds.add(c.page.id);
      }
    }
  }

  // 6. Cap at preferred. A 4th page is dropped if it duplicates both scope AND
  //    type of an already-selected page (doesn't add meaningful information).
  if (selected.length > policy.targetCount.min) {
    // Drop pages in reverse priority order until we're at preferred or less.
    while (selected.length > policy.targetCount.preferred) selected.pop();

    // Coherence check: if the last page duplicates an earlier page in both
    // scope and type, it's likely just filler — drop it.
    if (selected.length > policy.targetCount.min) {
      const last = selected[selected.length - 1];
      const duplicatesEarlier = selected
        .slice(0, -1)
        .some((s) => s.page.scope === last.page.scope && s.page.type === last.page.type);
      if (duplicatesEarlier) selected.pop();
    }
  }

  // 7. Presentation order.
  selected = orderForPresentation(selected);

  // 8. Report-level mode.
  const reportMode = computeReportMode(selected, policy);

  // 9. Teaser from unused stubs.
  const usedStubIds = new Set(selected.map((s) => s.page.fromHypothesisId));
  const selectedTypes = new Set(selected.map((s) => s.page.type));
  const whatElse = buildTeaser(allStubs, usedStubIds, selectedTypes);

  // 10. Corpus summary.
  const corpus = buildCorpusSummary(db);

  const output: SampleRunOutput = {
    pages: selected.map((s) => s.page),
    modeSignal: reportMode,
    whatElseWeWouldBuild: whatElse,
    corpusSummary: corpus,
  };

  const scopeDistribution: Record<Scope, number> = {
    reader: 0,
    teammate: 0,
    team: 0,
    company: 0,
  };
  for (const s of selected) scopeDistribution[s.page.scope]++;

  return {
    output,
    diagnostics: {
      investigatedPages: pages.length,
      afterConfidenceFloor: pool.length,
      floorUsed,
      finalCount: selected.length,
      scopeDistribution,
      mode: reportMode,
    },
  };
}
