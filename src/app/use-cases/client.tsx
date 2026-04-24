"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/motion-primitives";
import { useLang, type Lang } from "@/lib/lang-context";
import { ConnectorMark } from "@/components/connector-logos";
import { DEPT_THUMBS } from "@/components/usecases-thumbnails";
import {
  DEPT_SCENARIOS,
  type ActionType,
  type DeliverableType,
  type DeptScenario,
  type IdeaData,
  type L,
  type Priority,
  type ProjectData,
  type ProposalAction,
  type ScenarioData,
  type SituationData,
} from "./scenarios";

/* Highlight numbers, IDs (#nnnn), percentages, currency amounts, and similar
   concrete data points inside headlines. */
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
   i18n helpers
   ═══════════════════════════════════════════════════════════════════════ */

const pick = (v: L, lang: Lang) => v[lang];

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

const KIND_LABEL: Record<
  ScenarioData["kind"],
  { da: string; en: string }
> = {
  situation: { da: "Situation", en: "Situation" },
  project: { da: "Projekt", en: "Project" },
  idea: { da: "Idé", en: "Idea" },
};

const ACTION_LABEL: Record<ActionType, L> = {
  email: { da: "E-mail", en: "Email" },
  slack: { da: "Slack", en: "Slack" },
  document: { da: "Dokument", en: "Document" },
  calendar: { da: "Kalender", en: "Calendar" },
  jira: { da: "Jira", en: "Jira" },
  order: { da: "Bestilling", en: "Order" },
};

const DELIVERABLE_LABEL: Record<DeliverableType, L> = {
  document: { da: "Dokument", en: "Document" },
  email: { da: "E-mail", en: "Email" },
  deck: { da: "Præsentation", en: "Slide deck" },
  sheet: { da: "Regneark", en: "Spreadsheet" },
  code: { da: "Kode", en: "Code" },
};

const PRIORITY_LABEL: Record<Priority, L> = {
  high: { da: "Høj", en: "High" },
  critical: { da: "Kritisk", en: "Critical" },
};

/* ═══════════════════════════════════════════════════════════════════════
   Visual primitives
   ═══════════════════════════════════════════════════════════════════════ */

function SourcesRow({ systems }: { systems: string[] }) {
  if (!systems.length) return null;
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]">
      <span className="text-[var(--ink)]/60">Sources</span>
      {systems.map((s, i) => (
        <span key={s + i} className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
          {s}
        </span>
      ))}
    </div>
  );
}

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
  lang,
}: {
  title: string;
  desc: string;
  priority?: Priority;
  lang: Lang;
}) {
  return (
    <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
          {lang === "da" ? "Ny situation" : "New situation"}
        </p>
        {priority && (
          <span className="flex items-center gap-1.5 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d25845]" />
            {pick(PRIORITY_LABEL[priority], lang)}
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

function ApprovalRow({ lang }: { lang: Lang }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="rounded-lg bg-[var(--ink)] px-4 py-1.5 font-sans text-[13px] font-semibold text-white">
        {lang === "da" ? "Godkend" : "Approve"}
      </span>
      <span className="rounded-lg border border-[var(--ink)]/25 px-4 py-1.5 font-sans text-[13px] font-semibold text-[var(--ink)]">
        {lang === "da" ? "Tilpas" : "Adjust"}
      </span>
      <span className="rounded-lg border border-[var(--ink)]/25 px-4 py-1.5 font-sans text-[13px] font-semibold text-[var(--ink)]">
        {lang === "da" ? "Afvis" : "Reject"}
      </span>
    </div>
  );
}

function ProposalBlock({
  proposal,
  lang,
}: {
  proposal: { summary: L; actions: ProposalAction[] };
  lang: Lang;
}) {
  return (
    <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
          {lang === "da" ? "Foreslåede handlinger" : "Proposed actions"}
        </p>
        <span className="font-sans text-[11.5px] uppercase tracking-[1.5px] text-[var(--ink)]/50">
          {proposal.actions.length} ·{" "}
          {proposal.actions.length === 1
            ? lang === "da"
              ? "handling"
              : "action"
            : lang === "da"
              ? "handlinger"
              : "actions"}
        </span>
      </div>
      <h4 className="mt-2 font-sans text-[18px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
        {pick(proposal.summary, lang)}
      </h4>
      <ol className="mt-5 space-y-4">
        {proposal.actions.map((action, i) => (
          <li key={i} className="border-t border-[var(--border)] pt-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
                {pick(ACTION_LABEL[action.type], lang)}
              </span>
              <span className="font-sans text-[12px] text-[var(--ink)]/55">
                {pick(action.via, lang)}
              </span>
            </div>
            <p className="mt-1 font-sans text-[14px] font-semibold text-[var(--ink)]">
              {pick(action.label, lang)}
            </p>
            <p className="mt-1 font-serif text-[15px] italic leading-[1.55] text-[var(--ink)]/75">
              &ldquo;{pick(action.content, lang)}&rdquo;
            </p>
          </li>
        ))}
      </ol>
      <ApprovalRow lang={lang} />
    </div>
  );
}

function ResultBlock({
  result,
  lang,
}: {
  result: { label: L; detail: L };
  lang: Lang;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-[var(--ink)]/15 pb-4">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--ink)] text-[13px] text-[var(--ink)]">
          ✓
        </span>
        <p className="font-sans text-[15px] font-bold text-[var(--ink)]">
          {pick(result.label, lang)}
        </p>
      </div>
      <p className="mt-4 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
        {pick(result.detail, lang)}
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Animated walkthrough
   ═══════════════════════════════════════════════════════════════════════ */

interface WalkthroughStep {
  title: string;
  systems: string[];
  content: React.ReactNode;
}

const STEP_DURATION = 10500;

function AnimatedWalkthrough({
  id,
  heading,
  subtitle,
  kind,
  steps,
  lang,
}: {
  id: string;
  heading: string;
  subtitle: string;
  kind: ScenarioData["kind"];
  steps: WalkthroughStep[];
  lang: Lang;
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
        {/* Header */}
        <div className="border-b border-[var(--ink)]/15 px-6 py-5 sm:px-8">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {pick(KIND_LABEL[kind], lang)}
          </p>
          <h3 className="mt-1 font-sans text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
            {heading}
          </h3>
          <p className="mt-1 font-serif text-[14px] italic leading-[1.5] text-[var(--ink)]/65">
            {subtitle}
          </p>
        </div>

        {/* Step tabs */}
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
   Per-kind step builders
   ═══════════════════════════════════════════════════════════════════════ */

function makeSituationSteps(d: SituationData, lang: Lang): WalkthroughStep[] {
  return [
    {
      title: lang === "da" ? "Signaler" : "Signals",
      systems: d.signals.map((s) => s.sys),
      content: (
        <div>
          <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
            {lang === "da" ? "Hvad Qorpera så" : "What Qorpera saw"}
          </p>
          <div>
            {d.signals.map((r) => (
              <SignalRow
                key={r.sys + r.text[lang]}
                sys={r.sys}
                text={pick(r.text, lang)}
              />
            ))}
          </div>
        </div>
      ),
    },
    {
      title: lang === "da" ? "Situation" : "Situation",
      systems: ["Qorpera"],
      content: (
        <SituationCard
          title={pick(d.situation.title, lang)}
          desc={pick(d.situation.desc, lang)}
          priority={d.situation.priority}
          lang={lang}
        />
      ),
    },
    {
      title: lang === "da" ? "Forslag" : "Proposal",
      systems: ["Qorpera"],
      content: <ProposalBlock proposal={d.proposal} lang={lang} />,
    },
    {
      title: lang === "da" ? "Resultat" : "Result",
      systems: ["Qorpera"],
      content: <ResultBlock result={d.result} lang={lang} />,
    },
  ];
}

function makeProjectSteps(d: ProjectData, lang: Lang): WalkthroughStep[] {
  return [
    {
      title: lang === "da" ? "Brief" : "Brief",
      systems: ["Qorpera"],
      content: (
        <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-5">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {lang === "da" ? "Opgave modtaget" : "Brief received"}
          </p>
          <h4 className="mt-2 font-sans text-[19px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
            {highlightImportant(pick(d.brief.title, lang))}
          </h4>
          <p className="mt-3 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
            {highlightImportant(pick(d.brief.desc, lang))}
          </p>
          <div className="mt-4 flex items-center gap-2 font-sans text-[13px] text-[var(--ink)]/70">
            <span className="font-semibold text-[#d25845]">
              {lang === "da" ? "Deadline:" : "Deadline:"}
            </span>
            <span>{pick(d.brief.deadline, lang)}</span>
          </div>
        </div>
      ),
    },
    {
      title: lang === "da" ? "Plan" : "Plan",
      systems: ["Qorpera"],
      content: (
        <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-5">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {lang === "da" ? "Planlagt tilgang" : "Planned approach"}
          </p>
          <h4 className="mt-2 font-sans text-[18px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
            {pick(d.plan.summary, lang)}
          </h4>
          <ol className="mt-5 space-y-3">
            {d.plan.steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 border-t border-[var(--border)] pt-3 first:border-t-0 first:pt-0"
              >
                <span className="font-sans text-[11px] font-semibold text-[#d25845] mt-0.5 w-6 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
                  {pick(step, lang)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      title: lang === "da" ? "Arbejdslog" : "Work log",
      systems: Array.from(new Set(d.workLog.map((w) => w.system))),
      content: (
        <div>
          <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
            {lang === "da"
              ? "Arbejde mens holdet sov"
              : "Work while the team slept"}
          </p>
          <ol className="relative border-l border-[var(--ink)]/20 pl-5">
            {d.workLog.map((w, i) => (
              <li
                key={i}
                className="relative mb-4 pb-4 last:mb-0 last:pb-0 border-b border-[var(--border)] last:border-b-0"
              >
                <span className="absolute -left-[23px] top-1 flex h-3 w-3 items-center justify-center rounded-full bg-[var(--surface-warm)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--ink)]" />
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-mono text-[12px] font-semibold text-[#d25845]">
                    {w.time}
                  </span>
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/55">
                    {w.system}
                  </span>
                </div>
                <p className="mt-1 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
                  {pick(w.action, lang)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      title: lang === "da" ? "Leverancer" : "Deliverables",
      systems: ["Qorpera"],
      content: (
        <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
              {lang === "da" ? "Klar til review" : "Ready for review"}
            </p>
            <span className="font-sans text-[11.5px] uppercase tracking-[1.5px] text-[var(--ink)]/50">
              {d.deliverables.length}{" "}
              {d.deliverables.length === 1
                ? lang === "da"
                  ? "leverance"
                  : "deliverable"
                : lang === "da"
                  ? "leverancer"
                  : "deliverables"}
            </span>
          </div>
          <ol className="mt-5 space-y-4">
            {d.deliverables.map((dl, i) => (
              <li key={i} className="border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
                    {pick(DELIVERABLE_LABEL[dl.type], lang)}
                  </span>
                  <span className="font-sans text-[12px] text-[var(--ink)]/55">
                    {pick(dl.via, lang)}
                  </span>
                </div>
                <p className="mt-1 font-sans text-[15px] font-semibold text-[var(--ink)]">
                  {pick(dl.label, lang)}
                </p>
              </li>
            ))}
          </ol>
          <ApprovalRow lang={lang} />
        </div>
      ),
    },
    {
      title: lang === "da" ? "Resultat" : "Result",
      systems: ["Qorpera"],
      content: <ResultBlock result={d.result} lang={lang} />,
    },
  ];
}

function makeIdeaSteps(d: IdeaData, lang: Lang): WalkthroughStep[] {
  return [
    {
      title: lang === "da" ? "Observation" : "Observation",
      systems: d.observation.signals.map((s) => s.sys),
      content: (
        <div>
          <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/50">
            {lang === "da" ? "Mønster fundet" : "Pattern spotted"}
          </p>
          <p className="mb-5 font-serif text-[16px] italic leading-[1.55] text-[var(--ink)]">
            {pick(d.observation.summary, lang)}
          </p>
          <div>
            {d.observation.signals.map((r) => (
              <SignalRow
                key={r.sys + r.text[lang]}
                sys={r.sys}
                text={pick(r.text, lang)}
              />
            ))}
          </div>
        </div>
      ),
    },
    {
      title: lang === "da" ? "Hypotese" : "Hypothesis",
      systems: ["Qorpera"],
      content: (
        <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-5">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {lang === "da" ? "Hvis dette passer, så..." : "If this holds, then..."}
          </p>
          <h4 className="mt-2 font-sans text-[19px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
            {highlightImportant(pick(d.hypothesis.title, lang))}
          </h4>
          <p className="mt-3 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
            {highlightImportant(pick(d.hypothesis.body, lang))}
          </p>
        </div>
      ),
    },
    {
      title: lang === "da" ? "Koncept" : "Concept",
      systems: ["Qorpera"],
      content: (
        <div className="rounded-xl border border-[var(--ink)]/15 bg-white p-5">
          <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {lang === "da" ? "Foreslået koncept" : "Proposed concept"}
          </p>
          <h4 className="mt-2 font-sans text-[18px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
            {pick(d.concept.title, lang)}
          </h4>
          <p className="mt-3 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
            {pick(d.concept.body, lang)}
          </p>
          {d.concept.examples && d.concept.examples.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
              {d.concept.examples.map((ex, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 font-serif text-[14px] leading-[1.55] text-[var(--ink)]/80"
                >
                  <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]/60" />
                  <span>{pick(ex, lang)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
    {
      title: lang === "da" ? "Forslag" : "Proposal",
      systems: ["Qorpera"],
      content: <ProposalBlock proposal={d.proposal} lang={lang} />,
    },
    {
      title: lang === "da" ? "Resultat" : "Result",
      systems: ["Qorpera"],
      content: <ResultBlock result={d.result} lang={lang} />,
    },
  ];
}

function makeSteps(data: ScenarioData, lang: Lang): WalkthroughStep[] {
  switch (data.kind) {
    case "situation":
      return makeSituationSteps(data, lang);
    case "project":
      return makeProjectSteps(data, lang);
    case "idea":
      return makeIdeaSteps(data, lang);
  }
}

/* ═══════════════════════════════════════════════════════════════════════
   Tile + page
   ═══════════════════════════════════════════════════════════════════════ */

type FlatScenario = DeptScenario & { deptId: string };

function Tile({
  scenario,
  deptLabel,
  onOpen,
  lang,
}: {
  scenario: FlatScenario;
  deptLabel: string;
  onOpen: () => void;
  lang: Lang;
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
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {deptLabel}
          </span>
        </div>
        <div className="pointer-events-none absolute right-4 top-4">
          <span className="rounded-full bg-white/85 px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)] backdrop-blur-sm">
            {pick(KIND_LABEL[scenario.data.kind], lang)}
          </span>
        </div>
      </div>
      <h3 className="mt-5 font-sans text-[20px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
        {pick(scenario.heading, lang)}
      </h3>
      <p className="mt-2 font-serif text-[15px] italic leading-[1.5] text-[var(--ink)]/70">
        {pick(scenario.subtitle, lang)}
      </p>
      <span className="mt-3 font-sans text-[13px] font-semibold text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 group-hover:underline">
        {lang === "da" ? "Se hele forløbet →" : "See it in action →"}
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
          (DEPT_SCENARIOS[c.id] ?? []).map((s) => ({ ...s, deptId: c.id })),
        )
      : (DEPT_SCENARIOS[activeCategory] ?? []).map((s) => ({
          ...s,
          deptId: activeCategory,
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

      {/* ── Intro ──────────────────────────────────────────── */}
      <section className="py-14 md:py-16">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-[clamp(18px,2.2vw,24px)] leading-[1.5] text-[var(--ink)]/80">
              {lang === "da"
                ? "Qorpera gør tre ting for din forretning. Den reagerer, når noget kræver handling. Den udfører længere opgaver selvstændigt. Og den kommer med idéer, ingen bad den om."
                : "Qorpera does three things for your business. It reacts when something needs handling. It runs longer work on its own. And it proposes ideas no one asked for."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {(["situation", "project", "idea"] as const).map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-[var(--ink)]/25 px-4 py-1.5 font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]"
                >
                  {pick(KIND_LABEL[k], lang)}
                </span>
              ))}
            </div>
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
                  <div
                    key={s.id}
                    className="md:col-span-2 lg:col-span-3"
                  >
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
                      heading={pick(s.heading, lang)}
                      subtitle={pick(s.subtitle, lang)}
                      kind={s.data.kind}
                      steps={makeSteps(s.data, lang)}
                      lang={lang}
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
                  lang={lang}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
