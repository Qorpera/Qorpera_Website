"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

/* ──────────────────────────────────────────────────────────────
   HarnessDiagram — interactive figure for the LLM agent
   architecture blog post. Center logo with three category rings
   (Memory / Skills / Protocols) and a hexagonal harness ring of
   six cross-cutting nodes. Hover any node or category label to
   reveal a descriptive card.
   ────────────────────────────────────────────────────────────── */

const ICONS: Record<string, string> = {
  flask:
    '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20L14 9V3"/><path d="M7.5 14h9"/>',
  focus:
    '<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
  fileText:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3z"/>',
  shield:
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  userCheck:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
  book:
    '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  scale:
    '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1zM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1zM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  gitBranch:
    '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  clipboard:
    '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M8 12h8M8 16h5"/>',
  library: '<path d="M3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16"/><path d="M7 7v14M11 7v14M15 7v14"/>',
  userCog:
    '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h4"/><circle cx="18" cy="15" r="3"/><path d="M18 12v1M18 17v1M15.5 13.5l.7.7M20.5 16.5l.7.7M15 15h1M21 15h-1M15.5 16.5l.7-.7M20.5 13.5l.7-.7"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  sparkles:
    '<path d="M12 3v4M12 17v4M5 12H1M23 12h-4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  checkCircle:
    '<circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 10"/>',
  plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
  searchCode:
    '<circle cx="10" cy="10" r="7"/><path d="m21 21-6-6M8 8l-2 2 2 2M12 8l2 2-2 2"/>',
  radar:
    '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
};

type Cat = {
  id: string;
  x: number;
  y: number;
  rc: number;
  name: string;
  kicker: string;
  desc: string;
};

type DiagramNode = {
  id: string;
  kind: "center" | "harness" | "node";
  cat: "center" | "harness" | "memory" | "skills" | "protocols";
  x: number;
  y: number;
  label: string;
  lines?: string[];
  original?: string;
  icon?: string;
  kicker: string;
  desc: string;
  src?: string;
  delay: number;
};

const CENTER = { x: 600, y: 560 };

const CATS: Cat[] = [
  {
    id: "memory",
    x: 600,
    y: 200,
    rc: 170,
    name: "Memory",
    kicker: "The moat",
    desc: "Memory, not reasoning, is the moat. Five layers: per-cycle investigation state, the operator wiki (company synthesis), learned preferences, situation history, and a third knowledge layer — curated practitioner reference.",
  },
  {
    id: "skills",
    x: 214,
    y: 664,
    rc: 170,
    name: "Skills",
    kicker: "How it acts",
    desc: "What Qorpera brings to every decision: a per-situation-type playbook, closed-world governance that cites its evidence, and decision heuristics distilled from resolved outcomes.",
  },
  {
    id: "protocols",
    x: 986,
    y: 664,
    rc: 170,
    name: "Protocols",
    kicker: "How it interfaces",
    desc: "Four interface edges: the human via proposal-leading approval surfaces, the world via OAuth connectors, the model-to-model interface via speculative-search, and the signal-ingestion edge that detects situations before reasoning begins.",
  },
];

const NODES: DiagramNode[] = [
  /* ── CENTER ── */
  {
    id: "qorpera",
    kind: "center",
    cat: "center",
    x: 600,
    y: 560,
    label: "Qorpera",
    original: "(Harness)",
    kicker: "The business harness",
    desc: "A durable body wrapped around whatever frontier model serves the current task best. Connects to tools, synthesizes organizational memory, detects situations requiring decisions, reasons with domain expertise, proposes actions humans approve. The model is the cortex; the body is everything we build.",
    delay: 0,
  },

  /* ── HARNESS RING (6 nodes, hexagonal) ── */
  {
    id: "focused",
    kind: "harness",
    cat: "harness",
    x: 675,
    y: 430,
    label: "Focused Invocations",
    lines: ["Focused", "Invocations"],
    original: "(Sub-agent orchestration)",
    icon: "focus",
    kicker: "Structure replaces specialization",
    desc: "A templated wiki section is a specialist, by virtue of being a templated wiki section. The section defines what's produced, the template defines shape, retrieval follows from both. A three-phase pattern — grounding, section writing, integration — coordinates multi-invocation reasoning through durable wiki substrate.",
    delay: 700,
  },
  {
    id: "citation",
    kind: "harness",
    cat: "harness",
    x: 750,
    y: 560,
    label: "Citation & Audit",
    lines: ["Citation", "& Audit"],
    original: "(Observability)",
    icon: "fileText",
    kicker: "Readable on one page",
    desc: "Every reasoning claim cites its wiki source. The full investigation, action plan, step results, and timeline render on a single page — no separate audit store. This doubles as the EU AI Act deployer-transparency substrate for Article 26.",
    delay: 780,
  },
  {
    id: "triage",
    kind: "harness",
    cat: "harness",
    x: 675,
    y: 690,
    label: "Context Triage",
    lines: ["Context", "Triage"],
    original: "(Compression)",
    icon: "filter",
    kicker: "Prune at phase boundaries",
    desc: "Retrieval returns heterogeneous candidate sets; the reasoner triages with explicit chain-of-thought — given this situation involves X, Y, Z, which candidates inform reasoning? Threshold-activated around 70% context fill, done at logical boundaries rather than mid-thought. Pruning patterns feed back as a learned retrieval signal.",
    delay: 860,
  },
  {
    id: "adversarial",
    kind: "harness",
    cat: "harness",
    x: 525,
    y: 690,
    label: "Adversarial Challenge",
    lines: ["Adversarial", "Challenge"],
    original: "(Evaluator)",
    icon: "shield",
    kicker: "Verify before trust",
    desc: "An independent verification engine attacks investigation findings. Critical challenges reduce page trust level — provisional, established, authoritative, challenged, quarantined. Cross-page contradictions are logged. A biological defense, so errors are caught before they compound.",
    delay: 940,
  },
  {
    id: "supervised",
    kind: "harness",
    cat: "harness",
    x: 450,
    y: 560,
    label: "Supervised Operation",
    lines: ["Supervised", "Operation"],
    original: "(Approval loop)",
    icon: "userCheck",
    kicker: "Observe → Propose → Act",
    desc: "Every situation flows detect → investigate → propose → human approves → execute. No automatic promotion to autonomy; operators review their approval history and make explicit delegation decisions per situation type. Data-driven, never threshold-triggered.",
    delay: 1020,
  },
  {
    id: "sandbox",
    kind: "harness",
    cat: "harness",
    x: 525,
    y: 430,
    label: "Sandbox",
    lines: ["Sandbox"],
    original: "(Deep reasoning)",
    icon: "flask",
    kicker: "Think harder than you have to",
    desc: "Multi-pass internal experimentation before showing anything: counterfactual proposals, self-critique, dry-run execution, ablation, shadow-mode drafts. Activated when at least two of {uncertainty high, urgency low, impact high} hold. Economically rational for async workflows; prohibitive for anyone serving keystrokes.",
    delay: 1100,
  },

  /* ── SKILLS (3 nodes around (214, 664)) ── */
  {
    id: "playbooks",
    kind: "node",
    cat: "skills",
    x: 214,
    y: 494,
    label: "Playbooks",
    lines: ["Playbooks"],
    original: "(Operational procedure)",
    icon: "book",
    kicker: "Per situation-type",
    desc: "Each situation type has a playbook wiki page with detection criteria, resolution patterns, known failure modes, and learned preferences. Template sections: resolution patterns, known failure modes, decision heuristics, learned preferences, playbook governance. Not a static SOP — updated from every resolved situation.",
    delay: 1200,
  },
  {
    id: "heuristics",
    kind: "node",
    cat: "skills",
    x: 361,
    y: 749,
    label: "Decision Heuristics",
    lines: ["Decision", "Heuristics"],
    original: "(Distilled experience)",
    icon: "gitBranch",
    kicker: "Distilled from outcomes",
    desc: "Confidence-scored rules distilled from resolved situations. Phone calls beat email for late invoices from Nordisk Partners — with the when, the evidence, reinforcements, contradictions, last seen. Updated via exponential moving average: reinforced by recurring pattern, decayed by contradiction or time. The mechanism by which Qorpera actually improves.",
    delay: 1260,
  },
  {
    id: "governance",
    kind: "node",
    cat: "skills",
    x: 67,
    y: 749,
    label: "Governance Policies",
    lines: ["Governance", "Policies"],
    original: "(Normative constraints)",
    icon: "scale",
    kicker: "Closed-world reasoning",
    desc: "The agent cannot hallucinate its way out of missing context. Every claim is cited to retrieved evidence; uncertainty surfaces via explicit missingContext. Policies evaluate before reasoning begins and re-verify after the plan is written. Safety as foundation, not add-on.",
    delay: 1320,
  },

  /* ── MEMORY (5 nodes around (600, 200)) ── */
  {
    id: "wiki",
    kind: "node",
    cat: "memory",
    x: 600,
    y: 370,
    label: "Operator Wiki",
    lines: ["Operator Wiki"],
    original: "(Semantic knowledge)",
    icon: "library",
    kicker: "Company-specific synthesis",
    desc: "Living organizational intelligence synthesized from actual data. Seventeen page types — person profiles, domain hubs, company overviews, external relationships, processes, projects, initiatives. Every claim cited. Versioned with trust levels. Reasoning is commoditized; structured self-updating company knowledge is not.",
    delay: 1400,
  },
  {
    id: "preferences",
    kind: "node",
    cat: "memory",
    x: 762,
    y: 253,
    label: "Learned Preferences",
    lines: ["Learned", "Preferences"],
    original: "(Personalized memory)",
    icon: "userCog",
    kicker: "Per person, per type",
    desc: "EMA-updated preferences per (person, situation-type) from the deliberation pass. Recipient communication patterns, sender voice samples, approach bias. Every deliberation decision — answered by operator or auto-applied — updates the preference. Most AI products are static after deployment; this one compounds.",
    delay: 1460,
  },
  {
    id: "system-intel",
    kind: "node",
    cat: "memory",
    x: 700,
    y: 62,
    label: "System Intelligence",
    lines: ["System", "Intelligence"],
    original: "(Third knowledge layer)",
    icon: "sparkles",
    kicker: "The third layer",
    desc: "Curated practitioner reference, delta-extracted from professional literature — would Claude get this right without this book? — plus empirical patterns aggregated across operators. Activated as the primary anchor when operator-scope confidence is low. Exists nowhere else at SMB scale.",
    delay: 1520,
  },
  {
    id: "investigation",
    kind: "node",
    cat: "memory",
    x: 500,
    y: 62,
    label: "Investigation State",
    lines: ["Investigation", "State"],
    original: "(Working context)",
    icon: "clipboard",
    kicker: "Across reasoning cycles",
    desc: "A persistent investigation-state section on the situation page, updated across cycles rather than rebuilt each time. The only coherent coordination medium for multi-invocation reasoning — there is no way to hand over a context window between LLM API calls.",
    delay: 1580,
  },
  {
    id: "history",
    kind: "node",
    cat: "memory",
    x: 438,
    y: 253,
    label: "Situation History",
    lines: ["Situation", "History"],
    original: "(Episodic experience)",
    icon: "clock",
    kicker: "Full resolved pages",
    desc: "Every resolved situation is kept as a complete wiki page: trigger, investigation, action plan, step results, timeline, outcomes, learnings. Five hundred to fifteen hundred words per learnings section — not two-hundred-character truncation. Raw material for heuristic distillation.",
    delay: 1640,
  },

  /* ── PROTOCOLS (4 nodes around (986, 664)) ── */
  {
    id: "speculative",
    kind: "node",
    cat: "protocols",
    x: 866,
    y: 544,
    label: "Speculative-Search",
    lines: ["Speculative-", "Search"],
    original: "(Agent-agent)",
    icon: "searchCode",
    kicker: "Opus marks, Haiku explores",
    desc: "Opus accumulates candidate investigation paths, then Haiku instances parallelize across them and return short structured findings. Opus integrates and prunes. Inverts the cost profile — the frontier model stays focused on primary reasoning; breadth is handled in the cheap phase. Findings discipline: report nothing if nothing relevant emerged.",
    delay: 1700,
  },
  {
    id: "approval",
    kind: "node",
    cat: "protocols",
    x: 1106,
    y: 544,
    label: "Operator Approval",
    lines: ["Operator", "Approval"],
    original: "(Agent-user)",
    icon: "checkCircle",
    kicker: "Proposal-leading surface",
    desc: "How the human reviews what the agent proposes. Proposal-leading header, step-level approval on action plans, deliberation clarifications capped at two per situation. Accept or reject, no defer. The review surface is where trust compounds, one situation at a time.",
    delay: 1760,
  },
  {
    id: "connectors",
    kind: "node",
    cat: "protocols",
    x: 1106,
    y: 784,
    label: "Connectors",
    lines: ["Connectors"],
    original: "(Agent-tools)",
    icon: "plug",
    kicker: "OAuth to the business",
    desc: "Read and write across Google Workspace, Microsoft 365, HubSpot, Stripe, Slack, Salesforce, e-conomic, Intercom, and the Nordic stack: Fortnox, Visma.net, Exact Online, Sage, DATEV. Domain-wide delegation and application permissions for company-wide onboarding without per-seat clicks.",
    delay: 1820,
  },
  {
    id: "async",
    kind: "node",
    cat: "protocols",
    x: 866,
    y: 784,
    label: "Async Invocations",
    lines: ["Async", "Invocations"],
    original: "(Signal ingestion)",
    icon: "radar",
    kicker: "Situations and ideas",
    desc: "Detection runs continuously in the background. Content-based evaluation reads incoming communications batched by person; the wiki activity pipeline writes summaries to person and domain pages that trigger new situation candidates. Initiative detection identifies proactive patterns across situations, wiki insights, and organizational activity. The input edge of the harness — before the reasoning loop ever begins.",
    delay: 1880,
  },
];

/* ── Rotation ─────────────────────────────────────────────────
   Spin the category rings + non-centre nodes around the harness
   centre to break the axis-aligned triangle into an organic
   composition. Harness ring nodes rotate too so the inner
   hexagon tilts with the outer structure.
   ────────────────────────────────────────────────────────────── */

const ROTATION_DEG = -15;

function rotate(x: number, y: number) {
  const rad = (ROTATION_DEG * Math.PI) / 180;
  const dx = x - CENTER.x;
  const dy = y - CENTER.y;
  return {
    x: CENTER.x + dx * Math.cos(rad) - dy * Math.sin(rad),
    y: CENTER.y + dx * Math.sin(rad) + dy * Math.cos(rad),
  };
}

/* Per-category asymmetric adjustments applied AFTER rotation.
   Qorpera moves slightly up-right; Memory grows and moves further left;
   Skills shrinks and moves up-left; Protocols moves down-right. */
const CENTER_OFFSET = { dx: 25, dy: -25 };
const EFFECTIVE_CENTER = {
  x: CENTER.x + CENTER_OFFSET.dx,
  y: CENTER.y + CENTER_OFFSET.dy,
};

const CAT_OFFSETS: Record<string, { dx: number; dy: number }> = {
  memory: { dx: -260, dy: 55 },
  skills: { dx: -30, dy: -25 },
  protocols: { dx: 45, dy: 95 },
};

const RING_SIZES: Record<string, number> = {
  memory: 200,
  skills: 145,
  protocols: 170,
};

const ORIGINAL_RING_RADIUS = 170;

const CATS_R: Cat[] = CATS.map((c) => {
  const rotated = rotate(c.x, c.y);
  const offset = CAT_OFFSETS[c.id] ?? { dx: 0, dy: 0 };
  return {
    ...c,
    x: rotated.x + offset.dx,
    y: rotated.y + offset.dy,
    rc: RING_SIZES[c.id] ?? c.rc,
  };
});

const NODES_R: DiagramNode[] = NODES.map((n) => {
  if (n.cat === "center") {
    return { ...n, x: n.x + CENTER_OFFSET.dx, y: n.y + CENTER_OFFSET.dy };
  }

  const rotated = rotate(n.x, n.y);

  if (n.cat === "harness") {
    // Harness-ring nodes follow the effective centre.
    return {
      ...n,
      x: rotated.x + CENTER_OFFSET.dx,
      y: rotated.y + CENTER_OFFSET.dy,
    };
  }

  // Outer-category nodes: scale distance-to-category by the new ring
  // radius, then apply the category's offset.
  const originalCat = CATS.find((c) => c.id === n.cat);
  const catRotated = originalCat ? rotate(originalCat.x, originalCat.y) : rotated;
  const nodeRelX = rotated.x - catRotated.x;
  const nodeRelY = rotated.y - catRotated.y;
  const ringScale = (RING_SIZES[n.cat] ?? ORIGINAL_RING_RADIUS) / ORIGINAL_RING_RADIUS;
  const offset = CAT_OFFSETS[n.cat] ?? { dx: 0, dy: 0 };

  return {
    ...n,
    x: catRotated.x + nodeRelX * ringScale + offset.dx,
    y: catRotated.y + nodeRelY * ringScale + offset.dy,
  };
});

/* ── Guided tour ─────────────────────────────────────────────
   When the diagram enters the viewport the composition opens
   two-column (info card on the left, diagram on the right) and
   an auto-tour cycles through every element in narrative order:
   the centre, then Memory → Skills → Protocols → the inner
   Harness ring. Hovering any node jumps the info card to that
   element and pauses the tour; mouse-leave resumes it.
   ────────────────────────────────────────────────────────────── */

const TOUR_NODE_IDS = [
  "qorpera",
  // Memory ring
  "wiki",
  "preferences",
  "system-intel",
  "investigation",
  "history",
  // Skills
  "playbooks",
  "heuristics",
  "governance",
  // Protocols
  "approval",
  "connectors",
  "speculative",
  "async",
  // Inner harness ring
  "focused",
  "citation",
  "triage",
  "adversarial",
  "supervised",
  "sandbox",
];

const TOUR_STEP_MS = 4500;
const TOUR_EXPAND_MS = 600;

/* ──────────────────────────────────────────────────────────── */

export function HarnessDiagram() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: false, margin: "-18% 0px" });
  const expanded = inView;

  const [tourIdx, setTourIdx] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Advance the tour every TOUR_STEP_MS; paused while out of view or hovered
  useEffect(() => {
    if (!inView || hoveredId) return;
    const firstDelay = tourIdx === 0 ? TOUR_EXPAND_MS : 0;
    const nextId = setTimeout(
      () => setTourIdx((prev) => (prev + 1) % TOUR_NODE_IDS.length),
      TOUR_STEP_MS + firstDelay,
    );
    return () => clearTimeout(nextId);
  }, [inView, hoveredId, tourIdx]);

  const activeId = hoveredId ?? TOUR_NODE_IDS[tourIdx];
  const activeNode = NODES_R.find((n) => n.id === activeId) ?? null;
  const isNodeActive = (n: DiagramNode) => n.id === activeId;

  // The "category group" the active node belongs to. Centre node is
  // treated as the harness category since Qorpera ≡ the harness.
  const activeCategory = activeNode
    ? activeNode.kind === "center"
      ? "harness"
      : activeNode.cat
    : null;

  // Per-element dimming. Everything related to the active element — its
  // node, its category's ring + label + spoke, same-category siblings, and
  // the centre disc/logo — stays at full brightness. Everything else
  // drops to DIM. No radial spotlight; just clean, typography-style focus.
  const DIM = 0.22;
  const brightIfCat = (cat: string) =>
    !expanded || activeCategory === cat ? 1 : DIM;
  const brightIfHarnessRing = () =>
    !expanded || activeCategory === "harness" ? 1 : DIM;
  const nodeOpacity = (n: DiagramNode) => {
    if (!expanded) return 1;
    if (n.kind === "center") return 1; // Qorpera logo is always lit
    if (isNodeActive(n)) return 1;
    if (n.cat === activeCategory) return 1; // siblings in same group stay lit
    return DIM;
  };

  const LOGO_R = 85;

  const EASE = "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)";

  const diagramCard = (
    <div
      className="relative overflow-hidden rounded-[24px] transition-[box-shadow] duration-700 ease-out"
      style={{
        background: "#dbe1e8",
        boxShadow: expanded
          ? "inset 0 0 90px rgba(15,17,23,0.09), 0 4px 8px rgba(15,17,23,0.08), 0 40px 80px -20px rgba(15,17,23,0.22)"
          : "inset 0 0 60px rgba(15,17,23,0.06), 0 1px 2px rgba(15,17,23,0.05), 0 14px 32px -8px rgba(15,17,23,0.12)",
      }}
    >
      <div className="relative">
        <div className="w-full">
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid meet"
        className="block h-auto w-full overflow-visible"
      >
        {/* Fit-content transform: scale the rotated model to 78% and
            centre it in the 1200x720 viewBox. Combined with the −15° CCW
            rotation this positions Memory upper-left, Skills lower-left,
            Protocols middle-right — leaving the upper-right corner empty
            for the info text overlay. */}
        <g transform="translate(600 360) scale(0.78) translate(-600 -480)">
        {/* Category rings */}
        {CATS_R.map((c, i) => (
          <circle
            key={`ring-${c.id}`}
            cx={c.x}
            cy={c.y}
            r={c.rc}
            className="qh-cat-ring"
            style={{
              animationDelay: `${50 + i * 100}ms, 0s`,
              opacity: brightIfCat(c.id),
              transition: EASE,
            }}
          />
        ))}

        {/* Harness ring */}
        <circle
          cx={EFFECTIVE_CENTER.x}
          cy={EFFECTIVE_CENTER.y}
          r={150}
          className="qh-harness-ring"
          style={{
            animationDelay: "350ms, 0s",
            opacity: brightIfHarnessRing(),
            transition: EASE,
          }}
        />

        {/* Pulse rings around center */}
        {[0, 1].map((i) => (
          <circle
            key={`pulse-${i}`}
            cx={EFFECTIVE_CENTER.x}
            cy={EFFECTIVE_CENTER.y}
            r={85}
            className="qh-pulse"
            style={{ animationDelay: `${i * 2500}ms` }}
          />
        ))}

        {/* Spokes from center to each category ring edge */}
        {CATS_R.map((c, i) => {
          const dx = c.x - EFFECTIVE_CENTER.x;
          const dy = c.y - EFFECTIVE_CENTER.y;
          const dist = Math.hypot(dx, dy);
          const ux = dx / dist;
          const uy = dy / dist;
          const sx = EFFECTIVE_CENTER.x + LOGO_R * ux;
          const sy = EFFECTIVE_CENTER.y + LOGO_R * uy;
          const ex = c.x - c.rc * ux;
          const ey = c.y - c.rc * uy;
          return (
            <line
              key={`spoke-${c.id}`}
              x1={sx}
              y1={sy}
              x2={ex}
              y2={ey}
              className="qh-spoke"
              style={{
                animationDelay: `${400 + i * 100}ms, ${i * 500}ms`,
                opacity: brightIfCat(c.id),
                transition: EASE,
              }}
            />
          );
        })}

        {/* Category labels — inside each ring, centred on the ring's
            centre point. */}
        {CATS_R.map((c) => (
          <text
            key={`label-${c.id}`}
            x={c.x}
            y={c.y}
            className="qh-cat-label"
            textAnchor="middle"
            dominantBaseline="central"
            style={{
              cursor: "default",
              opacity: brightIfCat(c.id),
              transition: EASE,
            }}
          >
            {c.name}
          </text>
        ))}

        {/* Nodes */}
        {NODES_R.map((n) => (
          <g
            key={n.id}
            className={`qh-node qh-node-${n.kind} qh-node-${n.cat}${expanded && isNodeActive(n) ? " qh-active" : ""}`}
            style={{
              animationDelay: `${n.delay}ms`,
              opacity: nodeOpacity(n),
              transition: EASE,
            }}
            onMouseEnter={() => setHoveredId(n.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <g className="qh-node-body">
              {n.kind === "center" ? (
                <>
                  <circle cx={n.x} cy={n.y} r={85} className="qh-node-disc qh-center-disc" />
                  <image
                    href="/logo-mark-black.png"
                    x={n.x - 56}
                    y={n.y - 42}
                    width={112}
                    height={84}
                    preserveAspectRatio="xMidYMid meet"
                    style={{ filter: "brightness(0)" }}
                  />
                </>
              ) : (
                <>
                  <circle cx={n.x} cy={n.y} r={28} className="qh-node-disc" />
                  {n.icon ? (
                    <svg
                      x={n.x - 11}
                      y={n.y - 11}
                      width={22}
                      height={22}
                      viewBox="0 0 24 24"
                      className="qh-node-icon"
                      dangerouslySetInnerHTML={{ __html: ICONS[n.icon] ?? "" }}
                    />
                  ) : null}
                </>
              )}
            </g>

            {n.kind !== "center" && n.lines ? (
              <text
                x={n.x}
                y={n.y + 38}
                className="qh-node-label"
                textAnchor="middle"
                dominantBaseline="hanging"
              >
                {n.lines.map((line, i) => (
                  <tspan key={i} x={n.x} dy={i === 0 ? 0 : "1.15em"}>
                    {line}
                  </tspan>
                ))}
              </text>
            ) : null}
          </g>
        ))}

        </g>
      </svg>
        </div>

        {/* Info text — top-right corner only (not a full column). Sits
            in the naturally emptier upper-right area between Memory and
            Protocols. pointer-events: none so it never blocks hovers on
            the SVG nodes underneath. */}
        <div
          className="pointer-events-none relative mt-2 w-full px-4 pb-4 md:absolute md:right-[50px] md:top-[50px] md:mt-0 md:w-[40%] md:max-w-[315px] md:px-0 md:pb-0"
          style={{
            opacity: expanded ? 1 : 0,
            transition: "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3
                className="font-sans text-[17px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--ink)]"
                style={{ textShadow: "0 1px 2px rgba(219,225,232,0.95)" }}
              >
                {activeNode?.label ?? ""}
              </h3>
              {activeNode?.original ? (
                <p className="mt-1 font-serif text-[11px] italic text-[var(--ink-muted)]">
                  {activeNode.original}
                </p>
              ) : null}
              <p
                className="mt-2 font-serif text-[12px] leading-[1.5] text-[var(--ink-soft)]"
                style={{ textShadow: "0 1px 2px rgba(219,225,232,0.95)" }}
              >
                {activeNode?.desc ?? ""}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={wrapperRef}
      className="relative mx-auto w-full max-w-[920px]"
    >
      {diagramCard}
    </div>
  );
}
