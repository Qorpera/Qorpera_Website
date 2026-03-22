"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/motion-primitives";
import { MarketingPageShell } from "@/components/marketing-page-shell";

/* ═══════════════════════════════════════════════════════════════════════
   Category nav
   ═══════════════════════════════════════════════════════════════════════ */

const CATEGORIES = [
  { id: "alle", label: "Alle" },
  { id: "salg", label: "Salg" },
  { id: "marketing", label: "Marketing" },
  { id: "økonomi", label: "Økonomi" },
  { id: "drift", label: "Drift" },
  { id: "hr", label: "HR" },
  { id: "it", label: "IT" },
  { id: "support", label: "Support" },
  { id: "jura", label: "Jura" },
] as const;

function CategoryNav({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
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
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Visual primitives
   ═══════════════════════════════════════════════════════════════════════ */

function SystemBadge({ name, color }: { name: string; color: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide"
      style={{ background: `${color}12`, color }}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {name}
    </span>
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
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
        {/* Header */}
        <div className="border-b border-[var(--border)] px-5 py-4 sm:px-6">
          <h3 className="font-sans text-lg font-bold tracking-[-0.3px] text-[var(--ink)]">
            {heading}
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{subtitle}</p>
        </div>

        {/* Step tabs */}
        <div className="flex overflow-x-auto border-b border-[var(--border)] px-3 sm:px-4">
          {steps.map((step, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`group relative shrink-0 cursor-pointer px-3 py-3 font-sans text-[13px] font-medium transition ${
                i === active
                  ? "text-[var(--accent)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink-soft)]"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition ${
                    i === active
                      ? "bg-[var(--accent)] text-white"
                      : "bg-[var(--surface)] text-[var(--ink-muted)] group-hover:text-[var(--ink-soft)]"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="hidden sm:inline">{step.title}</span>
              </span>
              {i === active && (
                <motion.div
                  layoutId={`tab-${id}`}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Content — fixed height so all panels are the same size */}
        <div className="relative min-h-[280px] px-5 py-5 sm:px-6">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {steps[active].systems.map((s) => (
              <SystemBadge key={s.name} name={s.name} color={s.color} />
            ))}
          </div>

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

interface ScenarioData {
  signals: { sys: string; color: string; text: string }[];
  situation: { title: string; desc: string; priority?: string };
  proposal: { summary: string; items: string[] };
  result: { label: string; detail: string };
  extraSystems?: { name: string; color: string }[];
}

function makeSteps(d: ScenarioData): WalkthroughStep[] {
  const priorityColor =
    d.situation.priority === "Kritisk"
      ? "#ef4444"
      : d.situation.priority === "Høj"
        ? "#f59e0b"
        : "#3b82f6";

  return [
    {
      title: "Signal",
      systems: d.signals.map((s) => ({ name: s.sys, color: s.color })),
      content: (
        <div className="space-y-2.5">
          {d.signals.map((r) => (
            <div
              key={r.sys + r.text}
              className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
            >
              <span
                className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full"
                style={{ background: r.color }}
              />
              <p className="font-sans text-[13px] leading-relaxed text-[var(--ink-soft)]">
                <span className="font-semibold text-[var(--ink)]">{r.sys}:</span> {r.text}
              </p>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Situation",
      systems: [{ name: "Qorpera", color: "#2563eb" }],
      content: (
        <div
          className="rounded-xl border p-5"
          style={{
            borderColor: `${priorityColor}33`,
            background: `${priorityColor}08`,
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span
                className="font-sans text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: priorityColor }}
              >
                Ny situation
              </span>
              <h4 className="mt-1 font-sans text-base font-bold text-[var(--ink)]">
                {d.situation.title}
              </h4>
            </div>
            {d.situation.priority && (
              <span
                className="shrink-0 rounded-full px-3 py-1 font-sans text-[11px] font-semibold"
                style={{ background: `${priorityColor}15`, color: priorityColor }}
              >
                {d.situation.priority}
              </span>
            )}
          </div>
          <p className="mt-3 font-sans text-[13px] leading-relaxed text-[var(--ink-muted)]">
            {d.situation.desc}
          </p>
        </div>
      ),
    },
    {
      title: "Handling",
      systems: [
        { name: "Qorpera AI", color: "#a855f7" },
        ...(d.extraSystems ?? []),
      ],
      content: (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <span className="rounded-full bg-[#a855f7]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#a855f7]">
            Forslag
          </span>
          <p className="mt-2 font-sans text-sm font-semibold text-[var(--ink)]">
            {d.proposal.summary}
          </p>
          <div className="mt-3 space-y-2">
            {d.proposal.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 font-sans text-[9px] font-bold text-[var(--accent)]">
                  {i + 1}
                </span>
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
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#22c55e]/15 font-sans text-xs text-[#22c55e]">
              ✓
            </span>
            <p className="font-sans text-[13px] font-semibold text-[#22c55e]">{d.result.label}</p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <p className="font-sans text-[13px] leading-relaxed text-[var(--ink-soft)]">
              {d.result.detail}
            </p>
          </div>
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
    title: "Signaler",
    systems: [
      { name: "Stripe", color: "#635bff" },
      { name: "Gmail", color: "#ea4335" },
      { name: "HubSpot", color: "#ff7a59" },
    ],
    content: (
      <div className="space-y-2.5">
        {[
          { sys: "Stripe", color: "#635bff", text: "Faktura #4071 — 14 dage forsinket. Beløb: 28.500 kr." },
          { sys: "Gmail", color: "#ea4335", text: "2 rykkermails sendt (dag 3 og dag 10). Ingen svar modtaget." },
          { sys: "HubSpot", color: "#ff7a59", text: "Kontakt: Acme ApS. Fornyelse om 60 dage. Deal-værdi: 342.000 kr/år." },
        ].map((r) => (
          <div key={r.sys} className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <span className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: r.color }} />
            <p className="font-sans text-[13px] leading-relaxed text-[var(--ink-soft)]">
              <span className="font-semibold text-[var(--ink)]">{r.sys}:</span> {r.text}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Situation",
    systems: [{ name: "Qorpera", color: "#2563eb" }],
    content: (
      <div className="rounded-xl border border-[#f59e0b]/20 bg-[#f59e0b]/[0.04] p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#f59e0b]">Ny situation</span>
            <h4 className="mt-1 font-sans text-base font-bold text-[var(--ink)]">Faktura #4071 — forfalden med frafaldrisiko</h4>
          </div>
          <span className="shrink-0 rounded-full bg-[#f59e0b]/10 px-3 py-1 font-sans text-[11px] font-semibold text-[#f59e0b]">Høj prioritet</span>
        </div>
        <p className="mt-3 font-sans text-[13px] leading-relaxed text-[var(--ink-muted)]">Tildelt: Økonomi · Relateret kontakt: Acme ApS · 3 signaler fra 3 systemer</p>
      </div>
    ),
  },
  {
    title: "Ræsonnement",
    systems: [{ name: "Qorpera AI", color: "#a855f7" }],
    content: (
      <div className="space-y-2.5">
        {[
          { q: "Betalingshistorik?", a: "Betalt til tiden 11 af 12 gange. Én forsinkelse (5 dage) sidste år." },
          { q: "Kontoværdi?", a: "342.000 kr/år. Top 15% af kundebasen." },
          { q: "Virksomhedspolitik?", a: "Playbook: personlig opfølgning før inkasso ved kunder > 200k/år." },
        ].map((item) => (
          <div key={item.q} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
            <p className="font-sans text-[12px] font-semibold text-[#a855f7]">{item.q}</p>
            <p className="mt-0.5 font-sans text-[13px] text-[var(--ink-soft)]">{item.a}</p>
          </div>
        ))}
        <div className="rounded-lg border border-[#a855f7]/20 bg-[#a855f7]/[0.04] px-4 py-2.5">
          <p className="font-sans text-[12px] font-semibold text-[#a855f7]">Konklusion</p>
          <p className="mt-0.5 font-sans text-[13px] text-[var(--ink-soft)]">
            &ldquo;Send personlig opfølgning fra account manager. Kunden har stærk historik — sandsynligvis en forglemmelse.&rdquo;
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "Forslag",
    systems: [{ name: "Qorpera", color: "#2563eb" }],
    content: (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#a855f7]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#a855f7]">Forslag</span>
          <span className="font-sans text-[13px] text-[var(--ink-muted)]">Afventer godkendelse</span>
        </div>
        <p className="mt-3 font-sans text-sm font-semibold text-[var(--ink)]">Send personlig opfølgning til Acme ApS</p>
        <div className="mt-3 rounded-lg border border-[var(--border)] bg-white p-3">
          <p className="font-sans text-[13px] italic leading-relaxed text-[var(--ink-soft)]">
            &ldquo;Hej Martin — jeg kan se, at faktura #4071 stadig er åben. Vil lige tjekke om der er noget, vi kan hjælpe med fra vores side?&rdquo;
          </p>
        </div>
        <div className="mt-4 flex gap-2">
          <span className="rounded-lg bg-[#22c55e]/10 px-4 py-1.5 font-sans text-[13px] font-semibold text-[#22c55e]">Godkend</span>
          <span className="rounded-lg border border-[var(--border)] bg-white px-4 py-1.5 font-sans text-[13px] font-semibold text-[var(--ink-muted)]">Tilpas</span>
          <span className="rounded-lg border border-[var(--border)] bg-white px-4 py-1.5 font-sans text-[13px] font-semibold text-[var(--ink-muted)]">Afvis</span>
        </div>
      </div>
    ),
  },
  {
    title: "Udført",
    systems: [{ name: "Gmail", color: "#ea4335" }, { name: "Qorpera", color: "#2563eb" }],
    content: (
      <div className="space-y-2.5">
        <div className="flex items-center gap-3 rounded-lg border border-[#22c55e]/20 bg-[#22c55e]/[0.04] px-4 py-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#22c55e]/15 font-sans text-xs text-[#22c55e]">✓</span>
          <div>
            <p className="font-sans text-[13px] font-semibold text-[#22c55e]">E-mail sendt</p>
            <p className="font-sans text-[11px] text-[var(--ink-muted)]">Via Sofie Hansens Gmail · 14:32 · Sporbar i audit-log</p>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <p className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-muted)]">Audit-log</p>
          <div className="space-y-1 font-mono text-[11px] text-[var(--ink-muted)]">
            <p>14:32:01 — Handling godkendt af Sofie Hansen</p>
            <p>14:32:03 — E-mail sendt til martin@acme.dk</p>
            <p>14:32:03 — Situation #4071 → afventer svar</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Læring",
    systems: [{ name: "Qorpera AI", color: "#a855f7" }],
    content: (
      <div className="space-y-4">
        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-muted)]">
            Tillidsudvikling — &quot;Forfalden faktura med frafaldrisiko&quot;
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#a855f7] to-[#6366f1]" style={{ width: "35%" }} />
            </div>
            <span className="font-sans text-[12px] font-semibold text-[#a855f7]">Foreslå</span>
          </div>
          <div className="mt-2 flex justify-between font-sans text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
            <span>Observér</span>
            <span>Foreslå</span>
            <span>Udfør</span>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <p className="font-sans text-[13px] leading-relaxed text-[var(--ink-soft)]">
            3 godkendelser i træk. Når I er klar, kan I hæve autonominiveauet — så handler Qorpera selv og notificerer jer bagefter.
          </p>
        </div>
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
          items: ["Send opfølgningsmail der besvarer det ubesvarede spørgsmål", "Vedhæft opdateret tilbud med gyldighedsdato", "Sæt reminder for opfølgende opkald om 2 dage"],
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
          items: ["Book check-in møde med kundens projektleder", "Forbered brugsrapport der viser uudnyttede features", "Tilbyd personlig genoptræning på ubrugte moduler"],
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
          items: ["Slå de to HubSpot-aktiviteter sammen under én ejer", "Send korrigerende mail til kunden med ét samlet tilbud", "Opdatér territory-regler for at forhindre overlap"],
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
          items: ["Generér deal-sundhedsrapport med foreslået næste handling per deal", "Flag 4 deals uden kundeaktivitet som \"Kold\"", "Book pipeline-review med salgsleder"],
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
          items: ["Pausér Google Ads kampagnen midlertidigt", "Analysér top 3 søgeord med høj CPC og lav konvertering", "Flyt 60% af restbudget til bedst-performende LinkedIn-kampagne"],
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
          items: ["Identificér de 3 termer med højest konverteringspotentiale", "Udarbejd briefs for 3 dybdegående artikler", "Opdatér 2 eksisterende artikler med frisk data og længere format"],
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
          items: ["Send opdaterede e-mail-templates til alle sælgere", "Arkivér gamle templates i delt drev", "Opsæt påmindelse om brand guidelines til salgskanalen på Slack"],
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
          items: ["Send budgetrapport til afdelingsleder med detaljeret breakdown", "Fremhæv de 4 ikke-godkendte abonnementer", "Foreslå udgiftsstop for resten af kvartalet"],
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
          items: ["Send tilbagebetalingsanmodning til Vendor Nordic med dokumentation", "Markér duplikat i e-conomic", "Foreslå duplikat-tjek regel i betalingsflowet"],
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
          items: ["Send betalingspåmindelser til 3 udestående fakturaer", "Kontakt 2 Stripe-kunder om forfaldne betalinger", "Identificér udgifter der kan udskydes 2 uger"],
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
          items: ["Identificér de 8 tidskritiske tickets", "Foreslå midlertidig delegation til COO for beløb under 50.000 kr.", "Send samlet overblik til CFO for remote-godkendelse af resten"],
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
          items: ["Opret task hos Team B med kontekst fra Team A's arbejde", "Notificér Team B-leder på Slack", "Send statusopdatering til kunden med ny tidsramme"],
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
          items: ["Send ugentlig compliance-rapport til teamleder", "Tilføj obligatorisk tjekliste-felt i Jira-workflow", "Book 15-min genopfrisknings-session med teamet"],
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
          items: ["Notificér teamleder om engagement-trend (anonymiseret signaler)", "Foreslå uformel 1:1 samtale inden for 48 timer", "Forbered talking points om udviklingsmuligheder og trivsel"],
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
          items: ["Opret adgang til 3 manglende teamdrev", "Send velkomst-tjekliste til Jonas med vigtige ressourcer", "Notificér IT om ufuldstændig onboarding"],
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
          items: ["Send anonym trivselsspørgeskema til teamet", "Book 1:1 med teamleder om observationer", "Forbered handleplan baseret på resultater"],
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
          items: ["Kontakt de 2 teams der oprindeligt anmodede om værktøjerne — bekræft at de ikke bruges", "Opsig de 2 med kommende fornyelse inden deadline", "Sæt review-påmindelse for de 2 øvrige"],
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
          items: ["Bloker IP-adressen og tilhørende range i firewall", "Aktivér rate limiting på login-endpoint", "Send sikkerhedsnotifikation til IT-ansvarlig", "Verificér at MFA er aktiv for alle admin-konti"],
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
          items: ["Tildel ticket til senior support-agent med højeste prioritet", "Send personlig undskyldningsmail til kunden med forventet løsningstid", "Notificér account manager om churn-risiko"],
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
          items: ["Opret samlet bug-report med alle 8 cases til produktteamet", "Send proaktiv besked til berørte kunder med workaround", "Tilføj kendt fejl til support-vidensbasen"],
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
          items: ["Send genforhandlingsanmodning til CloudServe inden for 48 timer", "Forbered forbrugsdata som forhandlingsgrundlag", "Identificér alternative leverandører som backup"],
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
          items: ["Identificér de 3 ikke-compliant integration-flows", "Notificér Data Protection Officer med gap-analyse", "Udarbejd tidsplan for implementering af samtykke-logning"],
        },
        result: { label: "Compliance genskabt, DPO informeret", detail: "Samtykke-logning implementeret i alle 3 flows inden for 2 uger. DPO bekræftede fuld compliance." },
      },
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════
   Department view — stacked walkthroughs
   ═══════════════════════════════════════════════════════════════════════ */

function DepartmentView({ deptId }: { deptId: string }) {
  const scenarios = DEPT_WALKTHROUGHS[deptId];
  if (!scenarios) return null;
  const label = CATEGORIES.find((c) => c.id === deptId)?.label ?? deptId;

  return (
    <div>
      <div className="mb-8 flex items-center gap-2">
        <h3 className="font-sans text-xl font-bold text-[var(--ink)]">{label}</h3>
        <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-sans text-[12px] font-medium text-[var(--ink-muted)]">
          {scenarios.length} {scenarios.length === 1 ? "scenarie" : "scenarier"}
        </span>
      </div>
      <div className="space-y-6">
        {scenarios.map((s, i) => (
          <AnimatedWalkthrough
            key={s.heading}
            id={`${deptId}-${i}`}
            heading={s.heading}
            subtitle={s.subtitle}
            steps={makeSteps(s.data)}
          />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main page component
   ═══════════════════════════════════════════════════════════════════════ */

export function UseCasesClient() {
  const [activeCategory, setActiveCategory] = useState("alle");

  return (
    <MarketingPageShell
      label="Eksempler"
      title="Se hvordan Qorpera håndterer en reel situation."
      subtitle="Fra det øjeblik signalet fanges, til opgaven er løst."
    >
      <CategoryNav active={activeCategory} onSelect={setActiveCategory} />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeCategory === "alle" ? (
            <div className="space-y-12">
              {/* Featured examples */}
              <div className="space-y-6">
                <AnimatedWalkthrough
                  id="invoice"
                  heading="Den forfaldne faktura"
                  subtitle="Økonomi + Salg — fra signal til løsning i 6 trin"
                  steps={INVOICE_STEPS}
                />
                <AnimatedWalkthrough
                  id="newhire"
                  heading="Den nyansatte uden udstyr"
                  subtitle="HR + IT — opdaget og løst inden første arbejdsdag"
                  steps={HIRE_STEPS}
                />
              </div>
              {/* All departments */}
              {CATEGORIES.filter((c) => c.id !== "alle").map((cat) => {
                const scenarios = DEPT_WALKTHROUGHS[cat.id];
                if (!scenarios) return null;
                return (
                  <div key={cat.id}>
                    <div className="mb-6 flex items-center gap-2">
                      <h3 className="font-sans text-xl font-bold text-[var(--ink)]">{cat.label}</h3>
                      <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-sans text-[12px] font-medium text-[var(--ink-muted)]">
                        {scenarios.length}
                      </span>
                    </div>
                    <div className="space-y-6">
                      {scenarios.map((s, i) => (
                        <AnimatedWalkthrough
                          key={s.heading}
                          id={`all-${cat.id}-${i}`}
                          heading={s.heading}
                          subtitle={s.subtitle}
                          steps={makeSteps(s.data)}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <DepartmentView deptId={activeCategory} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Spacer before MarketingCta */}
      <div className="h-20" />
    </MarketingPageShell>
  );
}
