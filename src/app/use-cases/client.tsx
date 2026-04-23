"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/motion-primitives";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { useLang, type Lang } from "@/lib/lang-context";
import { UC } from "@/lib/use-cases-i18n";
import { ConnectorMark } from "@/components/connector-logos";

/* Highlight numbers, IDs (#nnnn), percentages, currency amounts, and similar
   concrete data points inside situation headlines. */
const HIGHLIGHT_RE =
  /(#\d+|\d+[.,\d]*\s?(?:%|kr|DKK|dage|days|uger|weeks|mdr|måneder|months|timer|hours|min|år|years|mio|Q[1-4])|\d+[.,\d]*(?=\s|$|\.|,|—))/gi;

function highlightImportant(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(HIGHLIGHT_RE);
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <span key={`${match.index}-${match[0]}`} className="text-[#d25845]">
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/* ═══════════════════════════════════════════════════════════════════════
   Category nav
   ═══════════════════════════════════════════════════════════════════════ */

const CATEGORIES = [
  { id: "alle", da: "Alle", en: "All" },
  { id: "salg", da: "Salg", en: "Sales" },
  { id: "marketing", da: "Marketing", en: "Marketing" },
  { id: "økonomi", da: "Økonomi", en: "Finance" },
  { id: "drift", da: "Drift", en: "Operations" },
  { id: "hr", da: "HR", en: "HR" },
  { id: "it", da: "IT", en: "IT" },
  { id: "support", da: "Support", en: "Support" },
  { id: "jura", da: "Jura", en: "Legal" },
] as const;

function CategoryNav({
  active,
  onSelect,
  lang,
}: {
  active: string;
  onSelect: (id: string) => void;
  lang: Lang;
}) {
  return (
    <div className="-mx-4 mb-12 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
      <div className="flex gap-2 pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`shrink-0 cursor-pointer rounded-full px-4 py-2 font-sans text-sm font-medium transition ${
              cat.id === active
                ? "bg-[var(--ink)] text-white"
                : "border border-[var(--border)] bg-white text-[var(--ink-soft)] hover:border-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {cat[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Visual primitives
   ═══════════════════════════════════════════════════════════════════════ */

const RED = "#d25845";

function SourcesRow({ systems }: { systems: { name: string; color: string }[] }) {
  if (!systems.length) return null;
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]">
      <span className="text-[var(--ink)]/60">Sources</span>
      {systems.map((s, i) => (
        <span key={s.name + i} className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
          {s.name}
        </span>
      ))}
    </div>
  );
}

/* Small helpers used by step content blocks below */

function SignalRow({ sys, text }: { sys: string; text: string }) {
  return (
    <div className="flex items-start gap-4 border-b border-[var(--border)] py-4 last:border-b-0">
      <ConnectorMark name={sys} size={28} />
      <p className="font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
        {text}
      </p>
    </div>
  );
}

function SituationCard({
  title,
  desc,
  priority,
}: {
  title: string;
  desc: string;
  priority?: string;
}) {
  const isHigh = priority === "Høj" || priority === "High";
  const isCritical = priority === "Kritisk" || priority === "Critical";
  return (
    <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
          New situation
        </p>
        {priority && (isHigh || isCritical) && (
          <span className="flex items-center gap-1.5 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d25845]" />
            {priority}
          </span>
        )}
      </div>
      <h4 className="mt-2 font-sans text-[19px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
        {highlightImportant(title)}
      </h4>
      <p className="mt-3 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
        {highlightImportant(desc)}
      </p>
    </div>
  );
}

function ApprovalRow() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="rounded-lg bg-[var(--ink)] px-4 py-1.5 font-sans text-[13px] font-semibold text-white">
        Approve
      </span>
      <span className="rounded-lg border border-[var(--ink)]/25 px-4 py-1.5 font-sans text-[13px] font-semibold text-[var(--ink)]">
        Adjust
      </span>
      <span className="rounded-lg border border-[var(--ink)]/25 px-4 py-1.5 font-sans text-[13px] font-semibold text-[var(--ink)]">
        Reject
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Animated walkthrough — compact auto-advancing panel
   ═══════════════════════════════════════════════════════════════════════ */

interface WalkthroughStep {
  title: string;
  systems: { name: string; color: string }[];
  content: React.ReactNode;
}

const STEP_DURATION = 10500;

function AnimatedWalkthrough({
  id,
  heading,
  subtitle,
  steps,
}: {
  id: string;
  heading: string;
  subtitle: string;
  steps: WalkthroughStep[];
}) {
  const [active, setActive] = useState(0);
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION);
    return () => clearTimeout(timer);
  }, [active, epoch, steps.length]);

  const goTo = useCallback((i: number) => {
    setActive(i);
    setEpoch((e) => e + 1);
  }, []);

  return (
    <FadeIn>
      <div className="overflow-hidden rounded-2xl border border-[var(--ink)]/20 bg-[var(--surface-warm)]">
        {/* Header — editorial */}
        <div className="border-b border-[var(--ink)]/15 px-6 py-5 sm:px-8">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            In My Work
          </p>
          <h3 className="mt-1 font-sans text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
            {heading}
          </h3>
          <p className="mt-1 font-serif text-[14px] italic leading-[1.5] text-[var(--ink)]/65">
            {subtitle}
          </p>
        </div>

        {/* Step tabs — ink underline, numbered */}
        <div className="flex overflow-x-auto border-b border-[var(--ink)]/15 px-4 sm:px-6">
          {steps.map((step, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`group relative shrink-0 cursor-pointer px-3 py-3.5 font-sans text-[13px] font-semibold transition ${
                  isActive
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink)]/45 hover:text-[var(--ink)]/75"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`font-sans text-[11px] font-semibold tracking-[1.5px] ${
                      isActive ? "text-[#d25845]" : "text-[var(--ink)]/35"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="hidden sm:inline">{step.title}</span>
                </span>
                {isActive && (
                  <motion.div
                    layoutId={`tab-${id}`}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--ink)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="relative min-h-[320px] px-6 py-7 sm:px-8">
          <SourcesRow systems={steps[active].systems} />

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {steps[active].content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </FadeIn>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Data-driven step builder — Signal → Situation → Handling → Resultat
   ═══════════════════════════════════════════════════════════════════════ */

interface ProposalAction {
  type: "email" | "slack" | "document" | "calendar" | "jira" | "order";
  label: string;
  content: string;
  via: string;
}

const ACTION_TYPE_LABEL: Record<ProposalAction["type"], string> = {
  email: "E-mail",
  slack: "Slack",
  document: "Dokument",
  calendar: "Kalender",
  jira: "Jira",
  order: "Bestilling",
};

interface ScenarioData {
  signals: { sys: string; color: string; text: string }[];
  situation: { title: string; desc: string; priority?: string };
  proposal: { summary: string; actions: ProposalAction[] };
  result: { label: string; detail: string };
  extraSystems?: { name: string; color: string }[];
}

function makeSteps(d: ScenarioData): WalkthroughStep[] {
  return [
    {
      title: "Signals",
      systems: d.signals.map((s) => ({ name: s.sys, color: s.color })),
      content: (
        <div>
          <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
            What Qorpera saw
          </p>
          <div>
            {d.signals.map((r) => (
              <SignalRow key={r.sys + r.text} sys={r.sys} text={r.text} />
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Situation",
      systems: [{ name: "Qorpera", color: RED }],
      content: (
        <SituationCard
          title={d.situation.title}
          desc={d.situation.desc}
          priority={d.situation.priority}
        />
      ),
    },
    {
      title: "Proposal",
      systems: [{ name: "Qorpera", color: RED }, ...(d.extraSystems ?? [])],
      content: (
        <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
              Proposed actions
            </p>
            <span className="font-sans text-[11.5px] uppercase tracking-[1.5px] text-[var(--ink)]/50">
              {d.proposal.actions.length} ·{" "}
              {d.proposal.actions.length === 1 ? "action" : "actions"}
            </span>
          </div>
          <h4 className="mt-2 font-sans text-[18px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
            {d.proposal.summary}
          </h4>
          <ol className="mt-5 space-y-4">
            {d.proposal.actions.map((action, i) => (
              <li
                key={i}
                className="border-t border-[var(--border)] pt-4"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
                    {ACTION_TYPE_LABEL[action.type]}
                  </span>
                  <span className="font-sans text-[12px] text-[var(--ink)]/55">
                    {action.via}
                  </span>
                </div>
                <p className="mt-1 font-sans text-[14px] font-semibold text-[var(--ink)]">
                  {action.label}
                </p>
                <p className="mt-1 font-serif text-[15px] italic leading-[1.55] text-[var(--ink)]/75">
                  &ldquo;{action.content}&rdquo;
                </p>
              </li>
            ))}
          </ol>
          <ApprovalRow />
        </div>
      ),
    },
    {
      title: "Result",
      systems: [{ name: "Qorpera", color: RED }],
      content: (
        <div>
          <div className="flex items-center gap-3 border-b border-[var(--ink)]/15 pb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--ink)] text-[13px] text-[var(--ink)]">
              ✓
            </span>
            <p className="font-sans text-[15px] font-bold text-[var(--ink)]">
              {d.result.label}
            </p>
          </div>
          <p className="mt-4 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
            {d.result.detail}
          </p>
        </div>
      ),
    },
  ];
}

/* ═══════════════════════════════════════════════════════════════════════
   Featured examples — detailed 6-step walkthroughs
   ═══════════════════════════════════════════════════════════════════════ */

const INVOICE_STEPS: WalkthroughStep[] = [
  {
    title: "Signals",
    systems: [
      { name: "Stripe", color: RED },
      { name: "Gmail", color: RED },
      { name: "HubSpot", color: RED },
    ],
    content: (
      <div>
        <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
          What Qorpera saw
        </p>
        <div>
          <SignalRow
            sys="Stripe"
            text="Invoice #4071 — 14 days overdue. Amount: 28,500 DKK."
          />
          <SignalRow
            sys="Gmail"
            text="2 reminder emails sent (day 3 and day 10). No reply received."
          />
          <SignalRow
            sys="HubSpot"
            text="Contact: Acme ApS. Renewal in 60 days. Deal value: 342,000 DKK / year."
          />
        </div>
      </div>
    ),
  },
  {
    title: "Situation",
    systems: [{ name: "Qorpera", color: RED }],
    content: (
      <SituationCard
        title="Invoice #4071 — overdue, churn risk"
        desc="Assigned to Finance · Related contact: Acme ApS · 3 signals from 3 systems."
        priority="High"
      />
    ),
  },
  {
    title: "Reasoning",
    systems: [{ name: "Qorpera", color: RED }],
    content: (
      <div>
        <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
          How it reached the proposal
        </p>
        <dl>
          {[
            {
              q: "Payment history?",
              a: "On time 11 of 12 times. One 5-day delay last year.",
            },
            {
              q: "Account value?",
              a: "342,000 DKK / year. Top 15% of the customer base.",
            },
            {
              q: "Company policy?",
              a: "Playbook: personal follow-up before collections on customers > 200k / year.",
            },
          ].map((item) => (
            <div
              key={item.q}
              className="border-b border-[var(--border)] py-3 last:border-b-0"
            >
              <dt className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
                {item.q}
              </dt>
              <dd className="mt-1 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 font-serif text-[17px] italic leading-[1.5] text-[var(--ink)]">
          &ldquo;Send a personal follow-up from the account manager. The customer
          has a strong history — likely an oversight.&rdquo;
        </p>
      </div>
    ),
  },
  {
    title: "Proposal",
    systems: [{ name: "Qorpera", color: RED }, { name: "Gmail", color: RED }],
    content: (
      <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            Proposed action
          </p>
          <span className="font-sans text-[11.5px] uppercase tracking-[1.5px] text-[var(--ink)]/50">
            Awaiting approval
          </span>
        </div>
        <h4 className="mt-2 font-sans text-[18px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
          Send personal follow-up to Acme ApS
        </h4>
        <div className="mt-5 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
              E-mail
            </span>
            <span className="font-sans text-[12px] text-[var(--ink)]/55">
              via Sofie&rsquo;s Gmail → martin@acme.dk
            </span>
          </div>
          <p className="mt-2 font-serif text-[16px] italic leading-[1.55] text-[var(--ink)]">
            &ldquo;Hi Martin — I can see invoice #4071 is still open. Just
            wanted to check if there&rsquo;s anything we can help with from our
            side?&rdquo;
          </p>
        </div>
        <ApprovalRow />
      </div>
    ),
  },
  {
    title: "Done",
    systems: [{ name: "Gmail", color: RED }, { name: "Qorpera", color: RED }],
    content: (
      <div>
        <div className="flex items-center gap-3 border-b border-[var(--ink)]/15 pb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--ink)] text-[13px] text-[var(--ink)]">
            ✓
          </span>
          <div>
            <p className="font-sans text-[15px] font-bold text-[var(--ink)]">
              Email sent
            </p>
            <p className="font-sans text-[12px] text-[var(--ink)]/55">
              via Sofie Hansen&rsquo;s Gmail · 14:32 · traceable in audit log
            </p>
          </div>
        </div>
        <div className="mt-5">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
            Audit log
          </p>
          <div className="mt-2 space-y-1 font-mono text-[12px] text-[var(--ink)]/70">
            <p>14:32:01 — action approved by Sofie Hansen</p>
            <p>14:32:03 — email sent to martin@acme.dk</p>
            <p>14:32:03 — situation #4071 → awaiting reply</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Learning",
    systems: [{ name: "Qorpera", color: RED }],
    content: (
      <div>
        <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
          Saved as learning material
        </p>
        <div className="mt-4 grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          {/* Source card */}
          <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-4">
            <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
              This case
            </p>
            <p className="mt-1 font-sans text-[14px] font-bold text-[var(--ink)]">
              Invoice #4071 — Acme ApS
            </p>
            <p className="mt-1 font-serif text-[13px] italic leading-[1.5] text-[var(--ink)]/70">
              Overdue, high-value, strong history → personal follow-up
              approved.
            </p>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center text-[var(--ink)]/60 md:pt-2">
            <svg
              width="44"
              height="20"
              viewBox="0 0 44 20"
              aria-hidden="true"
              className="md:rotate-0 rotate-90"
            >
              <path
                d="M2 10 H 36 M30 4 L 38 10 L 30 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Org wiki card */}
          <div className="rounded-xl border border-[var(--ink)]/15 bg-[var(--surface)] p-4">
            <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
              Added to Org Wiki
            </p>
            <p className="mt-1 font-sans text-[14px] font-bold text-[var(--ink)]">
              Pattern · overdue-invoice / high-value
            </p>
            <ul className="mt-2 space-y-0.5 font-sans text-[12px] leading-[1.55] text-[var(--ink)]/70">
              <li>· Linked to Acme ApS</li>
              <li>· Linked to &ldquo;Collections playbook&rdquo;</li>
              <li>· Reused next time a similar signal appears</li>
            </ul>
          </div>
        </div>

        <p className="mt-6 font-serif text-[16px] italic leading-[1.55] text-[var(--ink)]">
          Every approved — or corrected — case becomes part of what Qorpera
          knows about your business. The longer you use it, the sharper it
          gets.
        </p>
      </div>
    ),
  },
];

const HIRE_STEPS: WalkthroughStep[] = [
  {
    title: "Signal",
    systems: [{ name: "BambooHR", color: "#73c41d" }],
    content: (
      <div className="space-y-2.5">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <p className="font-sans text-[13px] text-[var(--ink-soft)]">
            <span className="font-semibold text-[var(--ink)]">Ny medarbejder:</span> Anders Larsen starter mandag d. 24. Stilling: Product Designer.
          </p>
        </div>
        <div className="rounded-lg border border-[#ef4444]/20 bg-[#ef4444]/[0.04] px-4 py-3">
          <p className="font-sans text-[13px] text-[#ef4444]">IT-asset-listen er tom. Ingen laptop, ingen konti, ingen adgangskort.</p>
        </div>
      </div>
    ),
  },
  {
    title: "Situation",
    systems: [{ name: "Qorpera", color: "#2563eb" }],
    content: (
      <div className="rounded-xl border border-[#f59e0b]/20 bg-[#f59e0b]/[0.04] p-5">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#f59e0b]">Ny situation</span>
        <h4 className="mt-1 font-sans text-base font-bold text-[var(--ink)]">Nyansatte uden udstyr — Anders Larsen</h4>
        <p className="mt-2 font-sans text-[13px] text-[var(--ink-muted)]">
          Startdato om 3 hverdage. Laptop, konti (Figma, Slack, GitHub) og adgangskort mangler. Ingen IT-opgave oprettet.
        </p>
      </div>
    ),
  },
  {
    title: "Handling",
    systems: [{ name: "Qorpera AI", color: "#a855f7" }, { name: "Slack", color: "#4a154b" }],
    content: (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <span className="rounded-full bg-[#a855f7]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#a855f7]">Forslag</span>
        <div className="mt-3 space-y-2">
          {["Bestil MacBook Pro 14\" via IT-indkøbsflow", "Opret konti: Figma, Slack, GitHub, Google Workspace", "Bestil adgangskort via facilitetsformular", "Notificér manager (Louise) på Slack"].map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 font-sans text-[9px] font-bold text-[var(--accent)]">{i + 1}</span>
              <p className="font-sans text-[13px] text-[var(--ink-soft)]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Resultat",
    systems: [{ name: "Qorpera", color: "#2563eb" }],
    content: (
      <div className="space-y-2.5">
        <div className="flex items-center gap-3 rounded-lg border border-[#22c55e]/20 bg-[#22c55e]/[0.04] px-4 py-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#22c55e]/15 font-sans text-xs text-[#22c55e]">✓</span>
          <div>
            <p className="font-sans text-[13px] font-semibold text-[#22c55e]">Godkendt fredag kl. 14:12</p>
            <p className="font-sans text-[11px] text-[var(--ink-muted)]">Alt klart inden Anders&apos; første dag</p>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <p className="font-sans text-[13px] leading-relaxed text-[var(--ink-soft)]">
            Laptop bestilt. Konti oprettet. Adgangskort rekvireret. Louise notificeret. Anders starter mandag med alt klar.
          </p>
        </div>
      </div>
    ),
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   Department scenario walkthroughs
   ═══════════════════════════════════════════════════════════════════════ */

interface DeptScenario {
  heading: string;
  subtitle: string;
  data: ScenarioData;
}

const DEPT_WALKTHROUGHS: Record<string, DeptScenario[]> = {
  /* ── Salg ─────────────────────────────────────────────────────────── */
  salg: [
    {
      heading: "Tabt lead",
      subtitle: "Salg — opfølgning glemt, deal ved at gå tabt",
      data: {
        signals: [
          { sys: "HubSpot", color: "#ff7a59", text: "Deal \"Greenfield 50 enheder\" — ingen aktivitet i 21 dage. Sidste stage: Tilbud sendt." },
          { sys: "Gmail", color: "#ea4335", text: "Prospect svarede med et spørgsmål d. 2/3. Ingen har svaret." },
        ],
        situation: { title: "Tabt lead — Greenfield Manufacturing", desc: "Deal-værdi: 185.000 kr. Prospect ventede svar — ingen reagerede. Konkurrent nævnt i nylig LinkedIn-post.", priority: "Høj" },
        proposal: {
          summary: "Genoptag kontakten med personlig besked",
          actions: [
            { type: "email", label: "Re: Tilbud — 50 enheder, Greenfield Manufacturing", content: "Hej Sarah — undskyld den sene tilbagevending. Leveringstiden til den sydlige lokation er 10 hverdage fra ordrebekræftelse. Jeg har vedhæftet et opdateret tilbud der dækker alle 3 lokationer med leveringsplan. Har du tid til et kort opkald torsdag?", via: "Sofies Gmail" },
            { type: "document", label: "Opdateret tilbud — 50 enheder, 3 lokationer", content: "Tilbud #GF-2026-031. Enhedspris: 3.700 kr. Total: 185.000 kr. Levering: Nordlig 5 hverdage, Central 7 hverdage, Sydlig 10 hverdage. Gyldighed: 14 dage.", via: "Google Drive · Vedhæftet i mail" },
            { type: "calendar", label: "Opfølgningsopkald — Sarah Chen, Greenfield", content: "Torsdag kl. 14:00, 15 min. Agenda: bekræft leveringsplan, afklar eventuelle spørgsmål, næste skridt.", via: "Google Calendar" },
          ],
        },
        result: { label: "Mail sendt, møde booket", detail: "Prospect svarede samme dag. Møde booket til torsdag. Deal flyttet til Forhandling." },
      },
    },
    {
      heading: "Stille frafald",
      subtitle: "Salg — kunden forsvinder uden at sige noget",
      data: {
        signals: [
          { sys: "Produkt", color: "#6366f1", text: "Login-aktivitet faldet 65% over 6 uger. Bruger kun én af fire moduler." },
          { sys: "HubSpot", color: "#ff7a59", text: "Fornyelse om 45 dage. Ingen kontakt siden onboarding." },
          { sys: "Zendesk", color: "#03363d", text: "Ingen support-henvendelser i 3 måneder — tidligere gennemsnit: 2/mdr." },
        ],
        situation: { title: "Stille frafald — Nordic Solutions ApS", desc: "Kundeværdi: 96.000 kr/år. Faldende engagement uden klager. Risiko for at fornyelsen glider.", priority: "Høj" },
        proposal: {
          summary: "Proaktiv outreach fra account manager",
          actions: [
            { type: "email", label: "Tjek ind — Nordic Solutions", content: "Hej Anders — vi har ikke talt sammen siden onboarding, og jeg ville høre hvordan det går. Jeg kan se I primært bruger rapportmodulet — vi har 3 andre moduler der kan spare jer tid på forecasting og pipeline-tracking. Har du 20 minutter til en kort gennemgang?", via: "Jacobs Gmail" },
            { type: "document", label: "Brugsrapport — Nordic Solutions", content: "Aktivt: Rapportmodul (daglig brug). Uudnyttet: Forecasting, Pipeline-tracking, Automatisering. Estimeret tidsbesparelse ved fuld adoption: 6 timer/uge.", via: "Google Drive · Vedhæftet i mail" },
            { type: "calendar", label: "Check-in med Anders, Nordic Solutions", content: "Onsdag kl. 10:00, 20 min. Agenda: gennemgang af uudnyttede moduler, demo af forecasting-funktionen.", via: "Google Calendar" },
          ],
        },
        result: { label: "Møde afholdt, engagement genoprettet", detail: "Kunden kendte ikke til tre features. Træningsmøde booket. Login-aktivitet steg 40% ugen efter." },
      },
    },
    {
      heading: "Dobbeltarbejde",
      subtitle: "Salg — to sælgere på samme prospect",
      data: {
        signals: [
          { sys: "HubSpot", color: "#ff7a59", text: "Kontakt \"Lars Berg, TechVenture\" har aktiviteter fra både Maria K. og Jakob S." },
          { sys: "Gmail", color: "#ea4335", text: "To separate tilbudsmails sendt med 3 dages mellemrum — forskellige priser." },
        ],
        situation: { title: "Dobbeltarbejde — TechVenture ApS", desc: "To sælgere bearbejder samme prospect uafhængigt. Kunden har modtaget to tilbud med 12% prisforskel.", priority: "Kritisk" },
        proposal: {
          summary: "Konsolidér og tildel primær ejer",
          actions: [
            { type: "email", label: "Opdateret tilbud — TechVenture ApS", content: "Hej Lars — du har hørt fra to af vores folk, og det beklager vi. Maria er jeres faste kontaktperson fremover. Vedhæftet er ét samlet tilbud der erstatter de tidligere. Ring endelig direkte til Maria hvis du har spørgsmål.", via: "Marias Gmail" },
            { type: "document", label: "Samlet tilbud — TechVenture ApS", content: "Konsolideret tilbud der erstatter #TV-001 og #TV-002. Pris: den laveste af de to oprindelige. Kontaktperson: Maria K.", via: "Google Drive · Vedhæftet i mail" },
            { type: "slack", label: "#salg — Territory-overlap opdaget", content: "Maria og Jakob bearbejdede TechVenture uafhængigt. Maria er tildelt som primær. Territory-regler opdateret så overlap ikke gentager sig.", via: "Slack #salg" },
          ],
        },
        result: { label: "Aktiviteter sammenlagt, én kontaktperson", detail: "Maria tildelt som primær. Jakob informeret. Nyt samlet tilbud sendt. Kunden svarede positivt." },
      },
    },
    {
      heading: "Pipeline-stagnation",
      subtitle: "Salg — deals sidder fast uden fremgang",
      data: {
        signals: [
          { sys: "HubSpot", color: "#ff7a59", text: "12 deals i stage \"Proposal\" i over 30 dage. Samlet pipeline-værdi: 2,1 mio. kr." },
          { sys: "Kalender", color: "#4285f4", text: "Kun 3 af de 12 har planlagte møder. 9 deals uden næste aktivitet." },
        ],
        situation: { title: "Pipeline-stagnation — Q2 pipeline", desc: "75% af deals i proposal-stage har ingen planlagt næste handling. Pipeline-hastighed faldet til laveste i 6 mdr.", priority: "Høj" },
        proposal: {
          summary: "Deal-review med konkrete næste handlinger",
          actions: [
            { type: "document", label: "Pipeline-sundhedsrapport — Q2", content: "12 deals i Proposal-stage. 9 uden planlagt næste handling. 4 markeret som Kold (ingen kundeaktivitet i 30+ dage). Anbefaling: luk de 4 kolde, tildel konkret næste handling til de resterende 8. Samlet pipeline i risiko: 2,1 mio. kr.", via: "Google Drive · Deles med salgsleder" },
            { type: "calendar", label: "Pipeline-review med salgsteamet", content: "Fredag kl. 09:00, 30 min. Agenda: gennemgå de 12 stagnerede deals, beslut næste handling per deal, luk kolde deals.", via: "Google Calendar · 4 deltagere" },
            { type: "slack", label: "#salg — 4 deals markeret som Kold", content: "4 deals i Proposal-stage har ingen kundeaktivitet i 30+ dage og er markeret som Kold i HubSpot. Gennemgås på fredag. Sælgere: tjek jeres tildelte deals inden mødet.", via: "Slack #salg" },
          ],
        },
        result: { label: "Pipeline renset og accelereret", detail: "8 deals fik nye aktiviteter. 4 lukket som tabt (frigjort tid). Pipeline-hastighed steg 35% på 2 uger." },
      },
    },
  ],

  /* ── Marketing ────────────────────────────────────────────────────── */
  marketing: [
    {
      heading: "Kampagne uden effekt",
      subtitle: "Marketing — budget brænder, pipeline flytter sig ikke",
      data: {
        signals: [
          { sys: "Google Ads", color: "#4285f4", text: "Kampagne \"Q2 Lead Gen\" — 45.000 kr. spend, CTR 0.3%, 2 leads (målsætning: 25)." },
          { sys: "HubSpot", color: "#ff7a59", text: "Ingen af de 2 leads er konverteret til opportunity. Begge bouncede efter first touch." },
        ],
        situation: { title: "Kampagne uden effekt — Q2 Lead Gen", desc: "Spend-to-lead ratio 15x over benchmark. Ingen pipeline-bevægelse efter 3 uger.", priority: "Høj" },
        proposal: {
          summary: "Pausér kampagne og reallocér budget",
          actions: [
            { type: "slack", label: "#marketing — Kampagne-anbefaling", content: "Q2 Lead Gen på Google Ads har brugt 45.000 kr. og leveret 2 leads (mål: 25). CTR er 0,3%. Anbefaling: pausér og flyt 27.000 kr. til LinkedIn-kampagnen som kører med 3x bedre CPL.", via: "Slack #marketing" },
            { type: "document", label: "Søgeordsanalyse — Q2 Lead Gen", content: "Top 3 søgeord med høj CPC og lav konvertering: [term A] 89 kr/klik, 0 leads. [term B] 67 kr/klik, 0 leads. [term C] 54 kr/klik, 1 lead. Anbefaling: udeluk alle 3 og reallocér.", via: "Google Sheets · Deles med marketing" },
            { type: "email", label: "Budgetændring — Google Ads → LinkedIn", content: "Hej finans — vi flytter 27.000 kr. fra Google Ads Q2 Lead Gen til LinkedIn-kampagnen pga. underperformance. Se vedhæftede analyse. Ingen samlet budgetændring — kun omallokering.", via: "Gmail til økonomi" },
          ],
        },
        result: { label: "Budget reallokeret, CPL halveret", detail: "Google Ads pauseret. LinkedIn-kampagne fik 40% mere budget og genererede 18 leads på 2 uger." },
      },
    },
    {
      heading: "Content-gap",
      subtitle: "Marketing — konkurrenten dominerer jeres kerneemner",
      data: {
        signals: [
          { sys: "Search Console", color: "#4285f4", text: "Ranking tabt for 5 kernetermer. Position faldet fra top 5 til side 2 over 8 uger." },
          { sys: "Ahrefs", color: "#3b82f6", text: "Konkurrent X publicerede 12 artikler inden for jeres niche de seneste 6 uger." },
        ],
        situation: { title: "Content-gap — kerneemner overtaget af konkurrent", desc: "5 vigtige søgetermer tabt til konkurrent X. Estimeret tabt trafik: 3.200 besøg/mdr.", priority: "Høj" },
        proposal: {
          summary: "Prioriteret content-plan for generobrering",
          actions: [
            { type: "document", label: "Content-brief #1: Komplet guide til [kerneterm]", content: "Mål: generobre position 1-5 (nuværende: side 2). Format: 2.500+ ord med data-tabeller og case study. Konkurrentens artikel: 1.800 ord, ingen originale data. Vores vinkel: primære kundedata + benchmark-tal fra Q1.", via: "Google Docs · Deles med content-teamet" },
            { type: "document", label: "Opdateringsplan — 2 eksisterende artikler", content: "Artikel A: tilføj Q1-data, udvid fra 1.200 til 2.000 ord. Artikel B: tilføj sammenlignings-tabel og FAQ-sektion. Begge publiceres inden fredag.", via: "Google Docs" },
            { type: "calendar", label: "Content-sprint: Generobrering af kerneemner", content: "Mandag-fredag. 3 nye briefs tildelt skribenter. Daglig 10-min standup kl. 09:30 for at tracke fremdrift.", via: "Google Calendar · 3 deltagere" },
          ],
        },
        result: { label: "3 artikler publiceret, 2 termer genvundet", detail: "Inden for 4 uger er 2 af 5 kernesøgetermer tilbage i top 5. Organisk trafik steget 22%." },
      },
    },
    {
      heading: "Brand-drift",
      subtitle: "Marketing — kommunikation glider fra guidelines",
      data: {
        signals: [
          { sys: "Gmail", color: "#ea4335", text: "3 kundemails sendt med gammelt logo og forkert tagline. Afsender: salgsafdelingen." },
          { sys: "Slack", color: "#4a154b", text: "2 medarbejdere delte uautoriserede rabatkoder i kundegruppe." },
        ],
        situation: { title: "Brand-drift — inkonsistent kundekommunikation", desc: "Salgsafdelingen bruger forældede templates. 5 kundemails med forkert branding sendt denne uge.", priority: "Høj" },
        proposal: {
          summary: "Opdatér templates og notificér teamet",
          actions: [
            { type: "slack", label: "#salg — Nye e-mail-templates", content: "Hej team — 5 kundemails i denne uge brugte det gamle logo og tagline. Nye templates ligger nu i det delte drev (link). Slet de gamle versioner fra jeres kladder. Spørgsmål? Skriv til marketing.", via: "Slack #salg" },
            { type: "document", label: "Arkivering — Forældede templates", content: "3 gamle templates flyttet til mappen \"Arkiv — brug ikke\" i delt drev. Nye templates uploadet med korrekt logo, tagline og farver.", via: "Google Drive" },
            { type: "email", label: "Brand guidelines — påmindelse", content: "Hej salgsteam — vedhæftet er de opdaterede brand guidelines (v2.3). Vigtigste ændringer: nyt logo, opdateret tagline, farvepalette. Brug kun templates fra den delte mappe. Kontakt marketing hvis I er i tvivl.", via: "Gmail til salgsteamet" },
          ],
        },
        result: { label: "Templates opdateret, guidelines delt", detail: "Alle sælgere har nye templates. Slack-reminder sendt. Ingen brand-afvigelser den følgende uge." },
      },
    },
  ],

  /* ── Økonomi ──────────────────────────────────────────────────────── */
  økonomi: [
    {
      heading: "Budget-blindspot",
      subtitle: "Økonomi — afdeling overskrider rammen ubemærket",
      data: {
        signals: [
          { sys: "e-conomic", color: "#1a73e8", text: "Marketing-afdelingens forbrug: 312.000 kr. Budget: 250.000 kr. Overskridelse: 25%." },
          { sys: "Stripe", color: "#635bff", text: "4 nye SaaS-abonnementer oprettet denne måned — ingen budgetgodkendelse registreret." },
        ],
        situation: { title: "Budget-blindspot — Marketing overskridelse Q1", desc: "25% over budget med 3 uger tilbage af kvartalet. Primært drevet af ikke-godkendte SaaS-køb.", priority: "Kritisk" },
        proposal: {
          summary: "Frys nye udgifter og notificér leder",
          actions: [
            { type: "email", label: "Budgetoverskridelse Q1 — Marketing", content: "Hej Mette — Marketing har brugt 312.000 kr. af et budget på 250.000 kr. (25% over). Hovedårsag: 4 nye SaaS-abonnementer uden budgetgodkendelse (samlet 18.400 kr/kvartal). Se vedhæftede breakdown. Anbefaling: udgiftsstop for resten af Q1.", via: "Gmail til afdelingsleder" },
            { type: "document", label: "Budgetrapport — Marketing Q1 breakdown", content: "Forbrug: 312.000 kr. Budget: 250.000 kr. Overskridelse: 62.000 kr. (25%). 4 ikke-godkendte abonnementer: Værktøj A (4.200 kr/kv), Værktøj B (5.800 kr/kv), Værktøj C (3.400 kr/kv), Værktøj D (5.000 kr/kv).", via: "Google Sheets · Vedhæftet i mail" },
            { type: "slack", label: "#økonomi — Udgiftsstop Marketing", content: "Udgiftsstop aktiveret for Marketing resten af Q1. Ingen nye indkøb uden CFO-godkendelse. 4 ikke-godkendte SaaS-abonnementer under evaluering.", via: "Slack #økonomi" },
          ],
        },
        result: { label: "Overskridelse stoppet, 2 abonnementer opsagt", detail: "Leder informeret. 2 af 4 ubrugte SaaS-tools opsagt. Besparelse: 18.000 kr/kvartal." },
      },
    },
    {
      heading: "Duplikatbetaling",
      subtitle: "Økonomi — samme faktura betalt to gange",
      data: {
        signals: [
          { sys: "e-conomic", color: "#1a73e8", text: "Faktura #8892 fra Vendor Nordic — betalt 14/2 og 21/2. Beløb: 47.500 kr. begge gange." },
        ],
        situation: { title: "Duplikatbetaling — Vendor Nordic faktura #8892", desc: "Samme faktura betalt to gange med 7 dages mellemrum. Leverandør har ikke kontaktet jer.", priority: "Høj" },
        proposal: {
          summary: "Kræv tilbagebetaling og opdatér kontrolflow",
          actions: [
            { type: "email", label: "Tilbagebetalingsanmodning — Faktura #8892", content: "Kære Vendor Nordic — vi har konstateret at faktura #8892 (47.500 kr.) er betalt dobbelt, den 14/2 og 21/2. Vedhæftet er dokumentation for begge transaktioner. Vi anmoder venligst om kreditnota eller tilbagebetaling inden 10 hverdage.", via: "Gmail til Vendor Nordic" },
            { type: "document", label: "Duplikat-dokumentation — Faktura #8892", content: "Transaktion 1: 14/2, 47.500 kr., ref. #TXN-4401. Transaktion 2: 21/2, 47.500 kr., ref. #TXN-4478. Begge matcher faktura #8892. Screenshot af begge betalinger vedhæftet.", via: "Google Drive · Vedhæftet i mail" },
            { type: "jira", label: "FIN-312: Implementér duplikat-tjek i betalingsflow", content: "Ny regel: flag automatisk hvis samme fakturanummer, beløb og leverandør betales inden for 30 dage. Prioritet: Høj. Tildelt: Finans-IT.", via: "Jira · Finans-backlog" },
          ],
        },
        result: { label: "Tilbagebetaling modtaget", detail: "Vendor Nordic krediterede 47.500 kr. inden for 5 dage. Duplikat-tjek implementeret i betalingsflow." },
      },
    },
    {
      heading: "Cashflow-gap",
      subtitle: "Økonomi — likviditetshul nærmer sig",
      data: {
        signals: [
          { sys: "e-conomic", color: "#1a73e8", text: "Forventet saldo om 14 dage: -85.000 kr. 3 store fakturaer udestående." },
          { sys: "Stripe", color: "#635bff", text: "2 kunder med forfaldne abonnementsbetalinger — samlet: 62.000 kr." },
        ],
        situation: { title: "Cashflow-gap — negativ saldo forventet uge 12", desc: "Likviditetsunderskud på 85.000 kr. om 14 dage. Drevet af forsinkede indbetalinger og store faste udgifter.", priority: "Kritisk" },
        proposal: {
          summary: "Accelerér indbetalinger og udskyd udgifter",
          actions: [
            { type: "email", label: "Betalingspåmindelse — 3 udestående fakturaer", content: "Hej [kunde] — vi skriver vedr. faktura #[nr] på [beløb] med forfaldsdato [dato]. Vi kan se den stadig er åben. Er der noget vi kan hjælpe med? Vi sætter pris på hurtig afregning. Betalingsinfo er vedhæftet.", via: "Gmail · Personlig mail til 3 kunder" },
            { type: "email", label: "Forfaldne Stripe-betalinger — 2 kunder", content: "Hej [kunde] — jeres abonnementsbetaling på [beløb] er forfalden. Vi har forsøgt at trække beløbet, men betalingen fejlede. Opdatér venligst betalingsmetoden her: [link]. Kontakt os hvis der er spørgsmål.", via: "Gmail · 2 Stripe-kunder" },
            { type: "document", label: "Likviditetsplan — Udgifter der kan udskydes", content: "3 leverandørbetalinger kan udskydes 14 dage uden kontraktbrud: Leverandør A (18.000 kr), Leverandør B (24.000 kr), Leverandør C (12.000 kr). Samlet: 54.000 kr. frigjort likviditet.", via: "Google Sheets · Deles med CFO" },
          ],
        },
        result: { label: "Likviditet sikret, gap lukket", detail: "2 af 3 fakturaer betalt inden deadline. Én leverandørbetaling udskudt. Saldo forblev positiv." },
      },
    },
  ],

  /* ── Drift ────────────────────────────────────────────────────────── */
  drift: [
    {
      heading: "Flaskehals",
      subtitle: "Drift — godkendelseskø blokerer fremdrift",
      data: {
        signals: [
          { sys: "Jira", color: "#0052cc", text: "Godkendelseskø: 23 tickets i \"Awaiting Approval\". Gennemsnitlig ventetid: 4.2 dage." },
          { sys: "Kalender", color: "#4285f4", text: "Godkender (CFO) har ingen ledige slots denne uge. Rejse næste uge." },
        ],
        situation: { title: "Flaskehals — godkendelseskø vokser", desc: "23 ventende godkendelser. Enkelt godkenderpunkt (CFO) utilgængelig i 10 dage. 8 tickets er tidskritiske.", priority: "Kritisk" },
        proposal: {
          summary: "Eskaler tidskritiske og foreslå delegering",
          actions: [
            { type: "email", label: "Godkendelseskø — 23 ventende, 8 tidskritiske", content: "Hej Thomas — 23 tickets venter godkendelse, 8 er tidskritiske. Da du er på rejse næste uge, foreslår vi at COO godkender alt under 50.000 kr. De resterende kan du gennemgå via mobil — overblik vedhæftet med ét klik per godkendelse.", via: "Gmail til CFO" },
            { type: "slack", label: "DM til COO — Midlertidig delegation", content: "Hej Louise — Thomas er utilgængelig i 10 dage. Du er sat op som midlertidig godkender for alle tickets under 50.000 kr. 8 tidskritiske tickets venter — link til godkendelseskø her.", via: "Slack DM til COO" },
            { type: "document", label: "Godkendelsesoverblik — 23 tickets", content: "8 tidskritiske (deadline inden fredag). 15 standard. Sorteret efter deadline. Ét klik per godkendelse via mobil-link. Samlet værdi: 890.000 kr.", via: "Google Sheets · Vedhæftet til CFO" },
          ],
        },
        result: { label: "Kø reduceret fra 23 til 5", detail: "8 kritiske godkendt af COO. CFO godkendte 10 via mobil. Gennemsnitlig ventetid faldt til 1 dag." },
      },
    },
    {
      heading: "Handoff-fejl",
      subtitle: "Drift — opgave falder mellem to teams",
      data: {
        signals: [
          { sys: "Slack", color: "#4a154b", text: "Kunde nævner \"ventende leverance\" i #support — ingen internt ansvarlig." },
          { sys: "Jira", color: "#0052cc", text: "Task \"Leverance Acme\" afsluttet af Team A. Ingen tilsvarende task hos Team B." },
        ],
        situation: { title: "Handoff-fejl — leverance til Acme faldet mellem teams", desc: "Team A markerede deres del som færdig. Team B har aldrig modtaget overlevering. Kunden venter.", priority: "Kritisk" },
        proposal: {
          summary: "Genoptag leverancen og opret handoff-task",
          actions: [
            { type: "jira", label: "OPS-487: Leverance Acme — Team B handoff", content: "Overlevering fra Team A. Kontekst, filer og specifikationer linket. Deadline: fredag. Prioritet: Kritisk. Tildelt: Team B.", via: "Jira · Ops-backlog" },
            { type: "slack", label: "#team-b — Handoff: Leverance Acme", content: "Hej @Kasper — Team A har afsluttet deres del af Acme-leverancen, men handoff blev aldrig registreret. Kunden venter. Kontekst og filer samlet i Jira OPS-487. Ny deadline: fredag.", via: "Slack #team-b" },
            { type: "email", label: "Statusopdatering — Leverance Acme", content: "Hej Acme — tak for jeres tålmodighed. Jeres leverance er overdraget til vores Team B og forventes afsluttet inden fredag. I hører fra os med bekræftelse. Kontakt os direkte hvis I har spørgsmål.", via: "Gmail til kunden" },
          ],
        },
        result: { label: "Leverance genoptaget, kunde informeret", detail: "Team B påbegyndte inden for 2 timer. Kunde modtog opdatering. Leverance gennemført med 3 dages forsinkelse (i stedet for ubestemt)." },
      },
    },
    {
      heading: "Procesglidning",
      subtitle: "Drift — teamet stopper med at følge standardprocessen",
      data: {
        signals: [
          { sys: "Jira", color: "#0052cc", text: "Kun 30% af tickets følger kvalitetstjek-processen (standard: 100%). Faldende trend over 6 uger." },
          { sys: "Qorpera", color: "#2563eb", text: "3 kundeklager relateret til kvalitetsmangler denne måned — op fra 0 i januar." },
        ],
        situation: { title: "Procesglidning — kvalitetstjek springes over", desc: "Kvalitetstjek-processen ignoreres i 70% af tilfælde. Korrelerer med stigning i kundeklager.", priority: "Høj" },
        proposal: {
          summary: "Genindør processen med synlighed",
          actions: [
            { type: "document", label: "Ugentlig compliance-rapport — Kvalitetstjek", content: "Uge 11: 30% af tickets fulgte kvalitetstjek-processen (standard: 100%). Faldende i 6 uger. 3 kundeklager korrelerer med manglende tjek. Forslag: obligatorisk felt + genopfriskning.", via: "Google Sheets · Deles med teamleder" },
            { type: "jira", label: "OPS-501: Tilføj obligatorisk kvalitetstjek-felt", content: "Tilføj påkrævet checkbox \"Kvalitetstjek udført\" til workflow-steget før Done. Blokerer for lukning uden afkrydsning. Prioritet: Høj.", via: "Jira · Ops-backlog" },
            { type: "calendar", label: "Genopfrisknings-session: Kvalitetsprocessen", content: "Tirsdag kl. 14:00, 15 min. Hele teamet. Agenda: gennemgang af processen, nye Jira-krav, Q&A.", via: "Google Calendar · 8 deltagere" },
          ],
        },
        result: { label: "Compliance steget til 85%", detail: "Obligatorisk felt tilføjet. Teamleder følger op ugentligt. Kundeklager faldet til 0 i marts." },
      },
    },
  ],

  /* ── HR ───────────────────────────────────────────────────────────── */
  hr: [
    {
      heading: "Stille opsigelse",
      subtitle: "HR — medarbejder er på vej ud af døren",
      data: {
        signals: [
          { sys: "BambooHR", color: "#73c41d", text: "3 sygedage de seneste 4 uger (normalt: 0-1). Ingen ferieansøgninger planlagt." },
          { sys: "Slack", color: "#4a154b", text: "Aktivitet faldet 50%. Ingen beskeder i teamkanaler i 2 uger." },
          { sys: "Kalender", color: "#4285f4", text: "Aflyste 3 team-møder i træk. LinkedIn-profil opdateret i går." },
        ],
        situation: { title: "Stille opsigelse — Sarah M., Senior Developer", desc: "Markant fald i engagement over 4 uger. LinkedIn-profil-opdatering tyder på jobsøgning.", priority: "Høj" },
        proposal: {
          summary: "Proaktiv 1:1 med nærmeste leder",
          actions: [
            { type: "slack", label: "DM til @Henrik (teamleder)", content: "Hej Henrik — Qorpera har registreret et markant fald i engagement hos én af dine senior-udviklere de seneste 4 uger. En uformel 1:1 snart ville være godt. Talking points er forberedt og sat i din kalender.", via: "Slack DM" },
            { type: "calendar", label: "1:1 Henrik ↔ Sarah M. — Uformel check-in", content: "Torsdag kl. 15:00, 30 min. Uformel samtale. Talking points: udviklingsmuligheder, trivsel, arbejdsbelastning, karrierevej.", via: "Google Calendar" },
            { type: "document", label: "Talking points — Engagement-samtale", content: "Anonymiserede signaler: fravær +3, Slack-aktivitet -50%, 3 aflyste møder. Foreslåede emner: Er der noget der frustrerer dig? Ser du udviklingsmuligheder? Hvad kan vi gøre anderledes?", via: "Google Docs · Kun synlig for Henrik" },
          ],
        },
        result: { label: "Samtale afholdt, medarbejder fastholdt", detail: "Lederen holdt samtale fredag. Sarah var frustreret over manglende udviklingsmuligheder. Ny rolle-plan aftalt. LinkedIn-opdatering var til netværksformål." },
        extraSystems: [{ name: "Slack", color: "#4a154b" }],
      },
    },
    {
      heading: "Onboarding-huller",
      subtitle: "HR — ny medarbejder mangler adgange 2 uger efter start",
      data: {
        signals: [
          { sys: "BambooHR", color: "#73c41d", text: "Medarbejder \"Jonas P.\" startede 10/3. IT-onboarding markeret som \"Ikke påbegyndt\"." },
          { sys: "Google Workspace", color: "#4285f4", text: "Konto oprettet, men ingen aktivitet i Docs eller Drive. Mangler adgang til 3 teamdrev." },
        ],
        situation: { title: "Onboarding-huller — Jonas P., 2 uger efter start", desc: "Ny medarbejder har ikke fuldført IT-onboarding. Mangler adgang til team-ressourcer. Ingen har fulgt op.", priority: "Høj" },
        proposal: {
          summary: "Færdiggør onboarding og tildel adgange",
          actions: [
            { type: "email", label: "Velkomst-tjekliste — Jonas P.", content: "Hej Jonas — velkommen! Vi har tildelt adgang til de 3 teamdrev du manglede (Produkt, Design, Releases). Tjekliste: 1) Gennemgå team-wikien. 2) Mød dit buddy-team i #onboarding. 3) Book intro med din leder.", via: "Gmail til Jonas" },
            { type: "jira", label: "IT-112: Onboarding Jonas P. — Fuldstændiggør", content: "Opret adgang til teamdrev: Produkt, Design, Releases. Verificér Google Workspace-aktivering. Status: Ikke påbegyndt → I gang. Prioritet: Høj.", via: "Jira · IT-backlog" },
            { type: "slack", label: "#it-helpdesk — Ufuldstændig onboarding", content: "Jonas P. (startet 10/3) mangler stadig adgang til 3 teamdrev og har ikke fuldført IT-onboarding. Jira-task IT-112 oprettet. Venligst prioritér i dag.", via: "Slack #it-helpdesk" },
          ],
        },
        result: { label: "Onboarding fuldført", detail: "Alle adgange tildelt samme dag. Jonas kan nu tilgå alle team-ressourcer. IT-tjekliste opdateret." },
      },
    },
    {
      heading: "Fraværsmønster",
      subtitle: "HR — uforklaret fraværsmønster i team",
      data: {
        signals: [
          { sys: "BambooHR", color: "#73c41d", text: "Kundesupport-teamet: 14 sygedage denne måned (normalt: 4). 3 af 6 medarbejdere." },
          { sys: "Kalender", color: "#4285f4", text: "Sygedagene falder primært mandag og fredag." },
        ],
        situation: { title: "Fraværsmønster — Kundesupport-teamet", desc: "3,5x højere fravær end normalt. Mønsteret tyder på trivsels- eller arbejdsmiljøproblem.", priority: "Høj" },
        proposal: {
          summary: "Facilitér anonym trivselsmåling",
          actions: [
            { type: "email", label: "Anonym trivselsmåling — Kundesupport", content: "Hej team — vi gennemfører en kort, anonym trivselsmåling (5 spørgsmål, 2 minutter). Jeres svar er 100% anonyme. Link: [trivselsmåling]. Deadline: fredag kl. 16.", via: "Gmail til support-teamet" },
            { type: "calendar", label: "1:1 HR ↔ Teamleder — Fraværsmønster", content: "Onsdag kl. 11:00, 30 min. Agenda: gennemgå fraværsdata, trivselsmåling-resultater (når klar), handleplan.", via: "Google Calendar" },
            { type: "document", label: "Handleplan-skabelon — Trivselsindsats", content: "Skabelon klar til udfyldning efter trivselsmåling. Sektioner: identificerede problemer, foreslåede tiltag, tidsplan, ansvarlig, opfølgningsdato.", via: "Google Docs · Deles med HR + teamleder" },
          ],
        },
        result: { label: "Årsag identificeret, handling iværksat", detail: "Trivselsmåling afslørede frustration over vagtplan-ændringer. Vagtplan revideret. Fravær normaliseret inden for 3 uger." },
      },
    },
  ],

  /* ── IT ───────────────────────────────────────────────────────────── */
  it: [
    {
      heading: "Licensspild",
      subtitle: "IT — betalte værktøjer ingen bruger",
      data: {
        signals: [
          { sys: "SaaS-overblik", color: "#6366f1", text: "4 værktøjer med aktive licenser og 0 logins de seneste 60 dage. Samlet: 12.400 kr/mdr." },
          { sys: "e-conomic", color: "#1a73e8", text: "Automatisk fornyelse for 2 af 4 om 8 dage." },
        ],
        situation: { title: "Licensspild — 4 ubrugte SaaS-værktøjer", desc: "48.800 kr/kvartal på værktøjer uden aktivitet. 2 fornyes automatisk om 8 dage.", priority: "Høj" },
        proposal: {
          summary: "Opsig ubrugte licenser før fornyelse",
          actions: [
            { type: "slack", label: "#design + #data — Licensbekræftelse", content: "Hej team — vi har 4 SaaS-licenser uden logins i 60 dage (samlet 12.400 kr/mdr). 2 fornyes automatisk om 8 dage. Bruger I stadig [Værktøj A] og [Værktøj B]? Svar inden onsdag, ellers opsiges de.", via: "Slack #design + #data" },
            { type: "email", label: "Opsigelse — [Værktøj A] og [Værktøj B]", content: "Kære [leverandør] — vi ønsker at opsige vores licenser for [Værktøj A] og [Værktøj B] med virkning fra næste fornyelsesdato. Kontonr: [X]. Bekræft venligst modtagelsen.", via: "Gmail til 2 leverandører" },
            { type: "calendar", label: "Påmindelse: Review af 2 øvrige licenser", content: "Om 30 dage. Gennemgå om [Værktøj C] og [Værktøj D] stadig er inaktive. Hvis ja, opsig inden næste fornyelse.", via: "Google Calendar" },
          ],
        },
        result: { label: "3 licenser opsagt, 1 beholdt", detail: "3 af 4 opsagt (1 bruges faktisk af én person — licens nedskaleret). Årlig besparelse: 134.000 kr." },
      },
    },
    {
      heading: "Sikkerhedsadvarsel",
      subtitle: "IT — uautoriseret adgangsforsøg",
      data: {
        signals: [
          { sys: "Auth-log", color: "#ef4444", text: "47 fejlslagne login-forsøg mod admin-panelet fra ukendt IP i Rumænien. Tidsrum: 02:00-04:30." },
          { sys: "Cloudflare", color: "#f48120", text: "IP-adressen er flagget i 3 abuse-databaser." },
        ],
        situation: { title: "Sikkerhedsadvarsel — brute force mod admin-panel", desc: "Systematisk angrebsforsøg mod admin-login. Ingen adgang opnået, men forsøgene er vedvarende.", priority: "Kritisk" },
        proposal: {
          summary: "Bloker IP og styrk adgangskontrol",
          actions: [
            { type: "slack", label: "#it-sikkerhed — Brute force-advarsel", content: "KRITISK: 47 fejlslagne login-forsøg mod admin-panelet fra IP 185.xx.xx.xx (Rumænien, 3 abuse-DB flags) kl. 02:00-04:30. Ingen adgang opnået. IP-range blokeret, rate limiting aktiveret. Bekræft MFA for alle admin-konti.", via: "Slack #it-sikkerhed" },
            { type: "jira", label: "SEC-089: Firewall-regel + Rate limiting", content: "IP-range 185.xx.0.0/16 blokeret i firewall. Rate limiting aktiveret: max 5 fejlslagne login/min per IP. Verificér MFA-status for alle 12 admin-konti. Prioritet: Kritisk.", via: "Jira · Sikkerhed-backlog" },
            { type: "email", label: "Sikkerhedsrapport — Angrebsforsøg", content: "Hej Peter (IT-ansvarlig) — vi har registreret og blokeret et brute force-angreb mod admin-panelet i nat. Alle foranstaltninger er truffet. Se fuld rapport i Jira SEC-089. Ingen data kompromitteret.", via: "Gmail til IT-ansvarlig" },
          ],
        },
        result: { label: "IP blokeret, sikkerhed styrket", detail: "IP-range blokeret. Rate limiting aktiveret. Alle admin-konti bekræftet med MFA. Ingen yderligere forsøg." },
      },
    },
  ],

  /* ── Support ──────────────────────────────────────────────────────── */
  support: [
    {
      heading: "Eskalering overset",
      subtitle: "Support — kritisk ticket ligger ubehandlet",
      data: {
        signals: [
          { sys: "Zendesk", color: "#03363d", text: "Ticket #4521 (prioritet: Urgent) — ubesvaret i 26 timer. SLA-grænse: 4 timer." },
          { sys: "Gmail", color: "#ea4335", text: "Kunden har sendt 3 opfølgningsmails. Seneste: \"Vi overvejer at skifte leverandør.\"" },
        ],
        situation: { title: "Eskalering overset — Ticket #4521, DataFlow Solutions", desc: "Urgent ticket ubesvaret i 26 timer (SLA: 4 timer). Kunden truer med at skifte. Kontoværdi: 240.000 kr/år.", priority: "Kritisk" },
        proposal: {
          summary: "Øjeblikkelig eskalering til senioragent",
          actions: [
            { type: "email", label: "Re: Ticket #4521 — DataFlow Solutions", content: "Kære DataFlow — vi beklager den forsinkede respons. Vores senior support-team har overtaget sagen og arbejder på en løsning nu. Forventet opdatering inden 2 timer. Jeres direkte kontakt: lena@firma.dk.", via: "Gmail til kunden" },
            { type: "slack", label: "DM til @Lena — Eskaleret ticket", content: "Ticket #4521 (DataFlow Solutions, 240.000 kr/år) er 26 timer forsinket (SLA: 4 timer). Kunden truer med at skifte. Overtag venligst med højeste prioritet. Kontekst og historik i Zendesk.", via: "Slack DM til senior agent" },
            { type: "slack", label: "DM til @Account Manager — Churn-risiko", content: "DataFlow Solutions (240.000 kr/år) har en kritisk support-sag der har overskredet SLA med 22 timer. Kunden nævnte leverandørskifte. Senior agent er på sagen. Overvej proaktiv outreach efter løsning.", via: "Slack DM" },
          ],
        },
        result: { label: "Ticket løst, kunde fastholdt", detail: "Senior agent svarede inden for 30 minutter. Problem løst. Account manager fulgte op med kompensation. Kunden fornyede." },
        extraSystems: [{ name: "Slack", color: "#4a154b" }],
      },
    },
    {
      heading: "Gentagende problem",
      subtitle: "Support — samme fejl rapporteres igen og igen",
      data: {
        signals: [
          { sys: "Zendesk", color: "#03363d", text: "8 tickets de seneste 14 dage med emnet \"Eksport fejler\". Alle fra forskellige kunder." },
          { sys: "Qorpera", color: "#2563eb", text: "Mønster identificeret: alle 8 bruger Chrome v122+ og eksporterer til CSV." },
        ],
        situation: { title: "Gentagende problem — CSV-eksport fejler i Chrome", desc: "Systematisk fejl der rammer flere kunder. Support løser hvert tilfælde individuelt uden at koble dem.", priority: "Høj" },
        proposal: {
          summary: "Eskaler til produkt og notificér berørte kunder",
          actions: [
            { type: "jira", label: "BUG-2041: CSV-eksport fejler i Chrome v122+", content: "8 kundetickets med samme fejl. Reproducerbar i Chrome v122+ ved CSV-eksport. Workaround: Firefox eller Excel-eksport. Alle 8 cases linket. Prioritet: Høj.", via: "Jira · Produkt-backlog" },
            { type: "email", label: "Kendt fejl — CSV-eksport", content: "Hej — vi er opmærksomme på en fejl der påvirker CSV-eksport i Chrome v122+. Vores team arbejder på et fix. Workaround: brug Firefox eller \"Eksportér som Excel\". Vi giver besked når fejlen er løst.", via: "Gmail til 8 berørte kunder" },
            { type: "document", label: "Vidensbase: CSV-eksport fejl (Chrome v122+)", content: "Kendt fejl: CSV-eksport fejler i Chrome v122+. Berørte: alle brugere med Chrome 122+. Workaround: Firefox eller Excel-eksport. Status: Under investigation. Jira: BUG-2041.", via: "Zendesk vidensbase" },
          ],
        },
        result: { label: "Bug fixet, kunder informeret", detail: "Produktteamet deployede fix inden for 48 timer. Alle 8 kunder notificeret. Ticket-volumen for emnet faldt til 0." },
      },
    },
  ],

  /* ── Jura ──────────────────────────────────────────────────────────── */
  jura: [
    {
      heading: "Kontraktudløb",
      subtitle: "Jura — fornyelse glemmes, vilkår forringes",
      data: {
        signals: [
          { sys: "Kontrakt-system", color: "#14b8a6", text: "Leverandøraftale med CloudServe udløber om 21 dage. Automatisk fornyelse med 15% prisstiging." },
          { sys: "e-conomic", color: "#1a73e8", text: "Nuværende betaling: 23.000 kr/mdr. Ny pris ved automatisk fornyelse: 26.450 kr/mdr." },
        ],
        situation: { title: "Kontraktudløb — CloudServe aftale", desc: "Automatisk fornyelse om 21 dage med 15% prisøgning. Opsigelsesvarsel: 30 dage (frist overskredet). Genforhandling mulig.", priority: "Høj" },
        proposal: {
          summary: "Kontakt leverandør om genforhandling",
          actions: [
            { type: "email", label: "Genforhandling af aftale — CloudServe", content: "Kære CloudServe — vores aftale udløber om 21 dage. Vi ønsker at drøfte fornyelsesvilkårene. Vores forbrug har været stabilt i 12 måneder, og vi ser gerne en forlængelse på nuværende prisniveau mod længere binding. Kan vi mødes denne uge?", via: "Gmail til CloudServe" },
            { type: "document", label: "Forhandlingsgrundlag — CloudServe", content: "12 måneders forbrugsdata: stabilt, ingen overskridelser. Nuværende pris: 23.000 kr/mdr. Automatisk fornyelsespris: 26.450 kr/mdr (+15%). Alternative leverandører identificeret: AltCloud (21.000 kr/mdr), NordicHost (24.500 kr/mdr).", via: "Google Sheets · Internt dokument" },
            { type: "calendar", label: "Forhandlingsmøde — CloudServe", content: "Torsdag kl. 10:00, 45 min. Deltagere: Juridisk + Indkøb. Agenda: genforhandling af vilkår, præsentation af forbrugsdata, drøftelse af bindingsperiode.", via: "Google Calendar · 3 deltagere" },
          ],
        },
        result: { label: "Genforhandlet, prisforhøjelse reduceret", detail: "CloudServe accepterede 5% forhøjelse i stedet for 15% mod 24-måneders binding. Årlig besparelse: 29.700 kr." },
      },
    },
    {
      heading: "Compliance-brist",
      subtitle: "Jura — lovændring, praksis følger ikke med",
      data: {
        signals: [
          { sys: "Regulativ-feed", color: "#14b8a6", text: "Ny EU-dataforordning trådt i kraft 1/3. Krav: samtykke-logning ved tredjepartsdata." },
          { sys: "Qorpera", color: "#2563eb", text: "Intern praksis: ingen samtykke-logning i 3 af 4 integrations-flows." },
        ],
        situation: { title: "Compliance-brist — manglende samtykke-logning", desc: "Ny forordning kræver logning ved tredjepartsdatadeling. 3 integrationer overholder ikke kravet.", priority: "Kritisk" },
        proposal: {
          summary: "Implementér logning og notificér DPO",
          actions: [
            { type: "email", label: "Compliance gap-analyse — Samtykke-logning", content: "Hej Anna (DPO) — den nye EU-dataforordning (ikraft 1/3) kræver samtykke-logning ved tredjepartsdatadeling. 3 af vores 4 integrationsflows overholder ikke kravet. Gap-analyse og tidsplan vedhæftet. Behøver din godkendelse.", via: "Gmail til DPO" },
            { type: "document", label: "Gap-analyse: 3 ikke-compliant integrationsflows", content: "Flow 1: CRM → Marketing (mangler logning). Flow 2: Support → Analytics (mangler logning). Flow 3: HR → Payroll (mangler logning). Flow 4: Salg → Fakturering (OK). Implementeringsplan: 2 uger, tildelt backend-team.", via: "Google Docs · Vedhæftet i mail" },
            { type: "jira", label: "LEGAL-045: Samtykke-logning i 3 integrationsflows", content: "Implementér samtykke-logning i Flow 1, 2 og 3 inden 1/4. Sprint-estimat: 8 story points. Prioritet: Kritisk. Blokerer: compliance-deadline.", via: "Jira · Backend-backlog" },
          ],
        },
        result: { label: "Compliance genskabt, DPO informeret", detail: "Samtykke-logning implementeret i alle 3 flows inden for 2 uger. DPO bekræftede fuld compliance." },
      },
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════
   Tile grid + tab nav — editorial redesign
   ═══════════════════════════════════════════════════════════════════════ */

import { DEPT_THUMBS } from "@/components/usecases-thumbnails";

type FlatScenario = {
  id: string;
  deptId: string;
  heading: string;
  subtitle: string;
  data: ScenarioData;
};

function Tile({
  scenario,
  deptLabel,
  onOpen,
}: {
  scenario: FlatScenario;
  deptLabel: string;
  onOpen: () => void;
}) {
  const Thumb = DEPT_THUMBS[scenario.deptId];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex flex-col text-left"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border)] transition group-hover:border-[var(--ink)]">
        {Thumb && <Thumb />}
        <div className="pointer-events-none absolute left-4 top-4">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {deptLabel}
          </span>
        </div>
      </div>
      <h3 className="mt-5 font-sans text-[20px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
        {scenario.heading}
      </h3>
      <p className="mt-2 font-serif text-[15px] italic leading-[1.5] text-[var(--ink)]/70">
        {scenario.subtitle}
      </p>
      <span className="mt-3 font-sans text-[13px] font-semibold text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 group-hover:underline">
        {scenario.subtitle.length > 0 ? "See it in action →" : "→"}
      </span>
    </button>
  );
}

export function UseCasesClient() {
  const { lang } = useLang();
  const [activeCategory, setActiveCategory] = useState("alle");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const deptLabel = (id: string): string => {
    const cat = CATEGORIES.find((c) => c.id === id);
    return cat ? cat[lang] : id;
  };

  const scenarios: FlatScenario[] =
    activeCategory === "alle"
      ? CATEGORIES.filter((c) => c.id !== "alle").flatMap((c) =>
          (DEPT_WALKTHROUGHS[c.id] ?? []).map((s, i) => ({
            id: `${c.id}-${i}`,
            deptId: c.id,
            heading: s.heading,
            subtitle: s.subtitle,
            data: s.data,
          })),
        )
      : (DEPT_WALKTHROUGHS[activeCategory] ?? []).map((s, i) => ({
          id: `${activeCategory}-${i}`,
          deptId: activeCategory,
          heading: s.heading,
          subtitle: s.subtitle,
          data: s.data,
        }));

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-10 sm:pt-16 lg:px-10">
      {/* ── Hero ───────────────────────────────────────────── */}
      <header className="border-b-[3px] border-[var(--ink)] pb-5 text-center md:pb-6">
        <FadeIn>
          <h1
            className="font-sans text-[clamp(32px,4.5vw,56px)] font-black leading-[1] tracking-[-0.04em] text-[var(--ink)]"
            style={{ WebkitTextStroke: "1.5px currentColor" }}
          >
            {lang === "da" ? "EKSEMPLER" : "USE CASES"}
          </h1>
        </FadeIn>
      </header>

      {/* ── Featured walkthrough ───────────────────────────── */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-24">
        <FadeIn>
          <div className="mx-auto max-w-5xl">
            <p className="mb-5 font-sans text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.02em] text-[var(--ink)]">
              {lang === "da" ? "Et fuldt eksempel" : "A full example"}
            </p>
            <AnimatedWalkthrough
              id="invoice"
              heading={
                lang === "da"
                  ? "Den forfaldne faktura"
                  : "The overdue invoice"
              }
              subtitle={
                lang === "da"
                  ? "Økonomi + Salg — fra signal til løsning i 6 trin"
                  : "Finance + Sales — from signal to resolution in 6 steps"
              }
              steps={INVOICE_STEPS}
            />
          </div>
        </FadeIn>
      </section>

      {/* ── Tabs + grid ────────────────────────────────────── */}
      <section className="border-t border-[var(--border)] pt-16 md:pt-20">
        <FadeIn>
          <p className="mb-8 font-sans text-[18px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]">
            {lang === "da" ? "Efter afdeling" : "By department"}
          </p>
        </FadeIn>
        <div className="-mx-2 mb-12 flex flex-wrap gap-x-6 gap-y-1 border-b border-[var(--border)] px-2">
          {CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setExpandedId(null);
                }}
                className={`relative -mb-px cursor-pointer py-3 font-sans text-[15px] font-semibold transition ${
                  isActive
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink)]/50 hover:text-[var(--ink)]"
                }`}
              >
                {cat[lang]}
                {isActive && (
                  <motion.span
                    layoutId="tab-underline"
                    className="absolute inset-x-0 -bottom-px h-[3px] bg-[var(--ink)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 gap-x-8 gap-y-14 pb-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {scenarios.map((s) => {
              const isOpen = expandedId === s.id;
              if (isOpen) {
                return (
                  <div key={s.id} className="md:col-span-2 lg:col-span-3">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
                        {deptLabel(s.deptId)}
                      </p>
                      <button
                        type="button"
                        onClick={() => setExpandedId(null)}
                        className="cursor-pointer font-sans text-[13px] font-semibold text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
                      >
                        {lang === "da" ? "Luk ×" : "Close ×"}
                      </button>
                    </div>
                    <AnimatedWalkthrough
                      id={s.id}
                      heading={s.heading}
                      subtitle={s.subtitle}
                      steps={makeSteps(s.data)}
                    />
                  </div>
                );
              }
              return (
                <Tile
                  key={s.id}
                  scenario={s}
                  deptLabel={deptLabel(s.deptId)}
                  onOpen={() => setExpandedId(s.id)}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
