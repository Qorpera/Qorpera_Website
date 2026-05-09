import { describe, expect, it } from "vitest";
import { aggregate } from "../aggregator";
import { rank } from "../ranker";
import type {
  SignalBundle,
  Page,
  HypothesisStub,
  SourceItem,
} from "../pipeline-schema";
import type { ReaderContext } from "../types";

/* ──────────────────────────────────────────────────────────────
   Pipeline smoke test.

   Goal: catch obvious shape regressions without hitting Anthropic.
   We seed the aggregator with a small handcrafted bundle set, run
   it to an EvidenceDatabase, then hand a set of synthetic pages +
   stubs to the ranker and assert on the final SampleRunOutput shape.

   The extract/hypothesise/investigate stages depend on Anthropic
   responses and should be integration-tested separately against a
   recorded transcript once the first live run has produced one.
   ────────────────────────────────────────────────────────────── */

const reader: ReaderContext = {
  readerEmail: "jonas@qorpera.com",
  readerName: "Jonas Krug",
  readerDomain: "qorpera.com",
};

function mkItem(overrides: Partial<SourceItem>): SourceItem {
  return {
    itemId: overrides.itemId ?? "item_mock",
    source: overrides.source ?? "drive",
    itemType: overrides.itemType ?? "document",
    timestamp: overrides.timestamp ?? new Date("2026-03-15").toISOString(),
    title: overrides.title ?? "Proposal",
    rawText: overrides.rawText ?? "",
    participantIds: overrides.participantIds ?? [],
    readerRole: overrides.readerRole ?? "author",
    ...overrides,
  };
}

function mkBundle(item: SourceItem, overrides: Partial<SignalBundle> = {}): SignalBundle {
  return {
    item,
    signals: overrides.signals ?? [],
    readerInvolvementScore: overrides.readerInvolvementScore ?? 0.8,
    docAttributes: overrides.docAttributes,
    threadPosition: overrides.threadPosition,
  };
}

function mkPage(overrides: Partial<Page>): Page {
  return {
    id: overrides.id ?? "page_test",
    type: overrides.type ?? "hidden_process",
    scope: overrides.scope ?? "reader",
    title: overrides.title ?? "Test title",
    summary: overrides.summary ?? "Summary",
    body: overrides.body ?? "Body with [[cite:1]] marker.",
    whyItMatters: overrides.whyItMatters ?? "Matters because.",
    whatQorperaWouldTrackNext: overrides.whatQorperaWouldTrackNext ?? "Would track X, Y, Z.",
    citations: overrides.citations ?? [
      {
        itemId: "item_1",
        timestamp: new Date("2026-03-15").toISOString(),
        source: "drive",
        snippet: "snippet",
        anchorText: "Proposal, 15 Mar",
      },
    ],
    confidence: overrides.confidence ?? 0.8,
    modeSignal: overrides.modeSignal ?? "insight",
    fromHypothesisId: overrides.fromHypothesisId ?? "h_001",
    ...overrides,
  };
}

function mkStub(overrides: Partial<HypothesisStub>): HypothesisStub {
  return {
    id: overrides.id ?? "h_001",
    type: overrides.type ?? "hidden_process",
    scope: overrides.scope ?? "reader",
    claim: overrides.claim ?? "Claim about X",
    workingTitle: overrides.workingTitle ?? "Working title",
    supportingItemIds: overrides.supportingItemIds ?? ["item_1"],
    nonObviousness: overrides.nonObviousness ?? 7,
    specificity: overrides.specificity ?? 7,
    evidenceBreadth: overrides.evidenceBreadth ?? 3,
    counterExamplesToProbe: overrides.counterExamplesToProbe ?? ["probe 1"],
    ...overrides,
  };
}

describe("aggregator", () => {
  it("anchors the reader and counts people", () => {
    const item = mkItem({ itemId: "item_1", rawText: "working with Maria Holm" });
    const bundle = mkBundle(item, {
      signals: [
        {
          kind: "entity_mention",
          value: { kind: "person", name: "Maria Holm", email: "maria@acme.com" },
          confidence: 0.9,
        },
        {
          kind: "entity_mention",
          value: { kind: "person", name: "Lars Jensen" },
          confidence: 0.8,
        },
      ],
    });
    const { database, stats } = aggregate([bundle], reader);

    expect(database.readerId).toBeTruthy();
    expect(database.people[database.readerId].isReader).toBe(true);
    expect(stats.peopleResolved).toBe(3); // reader + Maria + Lars
  });

  it("scores high-value docs when reader authored recent substantive material", () => {
    const item = mkItem({
      itemId: "item_recent_proposal",
      timestamp: new Date(Date.now() - 7 * 86_400_000).toISOString(),
      readerRole: "author",
      title: "Acme Corp proposal Q2",
    });
    const bundle = mkBundle(item, {
      readerInvolvementScore: 0.95,
      docAttributes: {
        docTypeGuess: "proposal",
        isSubstantive: true,
        sectionCountEstimate: 5,
        wordCountEstimate: 1200,
      },
    });
    const { database } = aggregate([bundle], reader);
    const hv = database.indices.highValueDocs;
    expect(hv.length).toBe(1);
    expect(hv[0].valueScore).toBeGreaterThan(0.5);
    expect(hv[0].reasons.join(" ")).toContain("reader is primary author");
    expect(hv[0].docType).toBe("proposal");
  });

  it("does not include thin or off-type docs in highValueDocs", () => {
    const thin = mkBundle(
      mkItem({ itemId: "item_thin", readerRole: "author", title: "Notes" }),
      {
        docAttributes: {
          docTypeGuess: "note",
          isSubstantive: false,
          sectionCountEstimate: 0,
          wordCountEstimate: 40,
        },
      }
    );
    const { database } = aggregate([thin], reader);
    expect(database.indices.highValueDocs.length).toBe(0);
  });
});

describe("ranker", () => {
  it("picks 3 pages when confidence floor is met", () => {
    const pages = [
      mkPage({ id: "p1", fromHypothesisId: "h_001", scope: "reader", type: "hidden_process", confidence: 0.85 }),
      mkPage({ id: "p2", fromHypothesisId: "h_002", scope: "reader", type: "temporal_rhythm", confidence: 0.8 }),
      mkPage({ id: "p3", fromHypothesisId: "h_003", scope: "reader", type: "leak", confidence: 0.75 }),
    ];
    const stubs = [
      mkStub({ id: "h_001", type: "hidden_process", nonObviousness: 8, specificity: 7 }),
      mkStub({ id: "h_002", type: "temporal_rhythm", nonObviousness: 7, specificity: 7 }),
      mkStub({ id: "h_003", type: "leak", nonObviousness: 6, specificity: 6 }),
    ];
    const { database } = aggregate(
      [mkBundle(mkItem({ itemId: "item_1" }))],
      reader
    );
    const { output, diagnostics } = rank(pages, stubs, database, "self");
    expect(output.pages.length).toBeGreaterThanOrEqual(3);
    expect(output.modeSignal).toBe("insight");
    expect(diagnostics.floorUsed).toBe(0.7);
  });

  it("relaxes the confidence floor when needed to hit min count", () => {
    const pages = [
      mkPage({ id: "p1", fromHypothesisId: "h_001", confidence: 0.65 }),
      mkPage({ id: "p2", fromHypothesisId: "h_002", type: "leak", confidence: 0.62 }),
      mkPage({ id: "p3", fromHypothesisId: "h_003", type: "strength", confidence: 0.61 }),
    ];
    const stubs = [
      mkStub({ id: "h_001", nonObviousness: 6 }),
      mkStub({ id: "h_002", type: "leak", nonObviousness: 6 }),
      mkStub({ id: "h_003", type: "strength", nonObviousness: 5 }),
    ];
    const { database } = aggregate(
      [mkBundle(mkItem({ itemId: "item_1" }))],
      reader
    );
    const { diagnostics } = rank(pages, stubs, database, "self");
    expect(diagnostics.floorUsed).toBe(0.6);
    expect(diagnostics.finalCount).toBeGreaterThanOrEqual(3);
  });

  it("flips to accuracy mode when non-obviousness is low", () => {
    const pages = [
      mkPage({ id: "p1", fromHypothesisId: "h_001", confidence: 0.8 }),
      mkPage({ id: "p2", fromHypothesisId: "h_002", type: "leak", confidence: 0.8 }),
      mkPage({ id: "p3", fromHypothesisId: "h_003", type: "strength", confidence: 0.8 }),
    ];
    const stubs = [
      mkStub({ id: "h_001", nonObviousness: 2, specificity: 8 }),
      mkStub({ id: "h_002", type: "leak", nonObviousness: 3, specificity: 9 }),
      mkStub({ id: "h_003", type: "strength", nonObviousness: 3, specificity: 8 }),
    ];
    const { database } = aggregate(
      [mkBundle(mkItem({ itemId: "item_1" }))],
      reader
    );
    const { output } = rank(pages, stubs, database, "self");
    expect(output.modeSignal).toBe("accuracy");
  });

  it("produces a teaser from unused stubs", () => {
    const pages = [
      mkPage({ id: "p1", fromHypothesisId: "h_001", confidence: 0.8 }),
      mkPage({ id: "p2", fromHypothesisId: "h_002", type: "leak", confidence: 0.8 }),
      mkPage({ id: "p3", fromHypothesisId: "h_003", type: "strength", confidence: 0.8 }),
    ];
    const stubs = [
      mkStub({ id: "h_001", nonObviousness: 7 }),
      mkStub({ id: "h_002", type: "leak", nonObviousness: 7 }),
      mkStub({ id: "h_003", type: "strength", nonObviousness: 7 }),
      // Unused, should make it into the teaser
      mkStub({ id: "h_unused_a", type: "strategic_theme", scope: "company", nonObviousness: 8 }),
      mkStub({ id: "h_unused_b", type: "stakeholder_map", scope: "company", nonObviousness: 7 }),
    ];
    const { database } = aggregate(
      [mkBundle(mkItem({ itemId: "item_1" }))],
      reader
    );
    const { output } = rank(pages, stubs, database, "self");
    expect(output.whatElseWeWouldBuild.length).toBe(2);
    expect(output.whatElseWeWouldBuild.map((t) => t.type)).toContain("strategic_theme");
  });
});
