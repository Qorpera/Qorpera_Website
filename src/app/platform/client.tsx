"use client";

import { Section } from "@/components/marketing-page-shell";
import { FadeIn } from "@/components/motion-primitives";

/* ── Shared animation keyframes ─────────────────────────────── */

function MockupStyles() {
  return (
    <style>{`
      @keyframes pulseDot { 0%,100%{opacity:1} 50%{opacity:.4} }
      @keyframes flowData { 0%{left:-40px;opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{left:100%;opacity:0} }
      @keyframes typingDot { 0%,80%,100%{opacity:.3} 40%{opacity:1} }
    `}</style>
  );
}

/* ── Shared mockup wrapper ──────────────────────────────────── */

function Mockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a1a] p-5">
      {children}
    </div>
  );
}

/* ── Avatar helper ──────────────────────────────────────────── */

function Avatar({
  initials,
  bg = "bg-blue-500/15",
  text = "text-blue-400",
  ai,
}: {
  initials: string;
  bg?: string;
  text?: string;
  ai?: boolean;
}) {
  return (
    <div
      className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${bg} ${text}`}
    >
      {initials}
      {ai && (
        <span className="absolute -right-0.5 -top-0.5 text-[8px]">✦</span>
      )}
    </div>
  );
}

export function PlatformClient() {
  return (
    <>
      <MockupStyles />

      {/* ── Section 1: Department Map ──────────────────────── */}
      <Section label="Kortet" title="Din virksomhed, struktureret til AI.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Du opbygger organisationsstrukturen: afdelinger, teammedlemmer,
                entitetstyper. Det er fundamentet, som AI&apos;en bruger til at
                forst\u00e5 omfang, routing og ansvarlighed.
              </p>
              <p>
                N\u00e5r forbindelser synkroniserer, fyldes kortet med reelle
                driftsdata. En HubSpot-kontakt og en Stripe-kunde sammenflettes
                til \u00e9n entitet med det fulde tv\u00e6rg\u00e5ende billede.
              </p>
              <p>
                Upload dokumenter til afdelinger — playbooks, politikker,
                procesvejledninger. Disse bliver til s\u00f8gbar viden, som AI&apos;en
                refererer til, n\u00e5r den r\u00e6sonnerer om situationer.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    name: "Salg",
                    color: "#3b82f6",
                    members: [
                      { i: "MR", bg: "bg-blue-500/15", t: "text-blue-400" },
                      { i: "JD", bg: "bg-blue-500/15", t: "text-blue-400" },
                      { i: "AK", bg: "bg-purple-500/15", t: "text-purple-400", ai: true },
                    ],
                    stats: "3 medlemmer · 24 entiteter · 2 dok.",
                  },
                  {
                    name: "Finans",
                    color: "#22c55e",
                    members: [
                      { i: "SL", bg: "bg-green-500/15", t: "text-green-400" },
                      { i: "TM", bg: "bg-green-500/15", t: "text-green-400" },
                      { i: "AI", bg: "bg-purple-500/15", t: "text-purple-400", ai: true },
                    ],
                    stats: "3 medlemmer · 18 entiteter · 5 dok.",
                  },
                  {
                    name: "Drift",
                    color: "#f59e0b",
                    members: [
                      { i: "DK", bg: "bg-amber-500/15", t: "text-amber-400" },
                      { i: "LP", bg: "bg-amber-500/15", t: "text-amber-400" },
                      { i: "RW", bg: "bg-amber-500/15", t: "text-amber-400" },
                      { i: "AI", bg: "bg-purple-500/15", t: "text-purple-400", ai: true },
                    ],
                    stats: "4 medlemmer · 31 entiteter · 4 dok.",
                  },
                  {
                    name: "HR",
                    color: "#ef4444",
                    members: [
                      { i: "JH", bg: "bg-red-500/15", t: "text-red-400" },
                      { i: "AI", bg: "bg-purple-500/15", t: "text-purple-400", ai: true },
                    ],
                    stats: "2 medlemmer · 12 entiteter · 3 dok.",
                  },
                ].map((dept) => (
                  <div
                    key={dept.name}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3.5"
                    style={{ borderLeftColor: dept.color, borderLeftWidth: 3 }}
                  >
                    <div className="mb-2.5 text-[13px] font-medium text-white/80">
                      {dept.name}
                    </div>
                    <div className="mb-2 flex -space-x-1.5">
                      {dept.members.map((m, i) => (
                        <Avatar
                          key={i}
                          initials={m.i}
                          bg={m.bg}
                          text={m.t}
                          ai={m.ai}
                        />
                      ))}
                    </div>
                    <div className="font-mono text-[10px] text-white/25">
                      {dept.stats}
                    </div>
                  </div>
                ))}
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 2: Situations ──────────────────────────── */}
      <Section
        label="Situationer"
        title="M\u00f8nstre p\u00e5 tv\u00e6rs af systemer, afd\u00e6kket automatisk."
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                En situation er ikke en enkelt advarsel — det er et
                flersidet m\u00f8nster, som AI&apos;en samler fra forskellige v\u00e6rkt\u00f8jer.
                En forfalden faktura fra en kunde, der ikke har svaret p\u00e5 to
                p\u00e5mindelser, med en fornyelse p\u00e5 vej. D\u00e9t er \u00e9n situation.
              </p>
              <p>
                Detektering k\u00f8rer p\u00e5 to m\u00e5der: egenskabsbaseret overv\u00e5gning
                scanner entitetsdata efter en tidsplan, og indholdsbaseret
                detektering evaluerer indg\u00e5ende e-mails og beskeder for
                handlingspunkter i realtid.
              </p>
              <p>
                Hver situation er knyttet til en udl\u00f8sende entitet med det fulde
                bevisspor — hvilke signaler der udl\u00f8stes, fra hvilke v\u00e6rkt\u00f8jer,
                og hvad AI&apos;en anbefaler.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              {/* Header */}
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[13px] font-medium text-white/60">
                  Situationer
                </span>
                <div className="flex gap-1.5">
                  {["Alle", "Haster", "Mine afdelinger"].map((f, i) => (
                    <span
                      key={f}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                        i === 0
                          ? "bg-white/10 text-white/60"
                          : "text-white/25 hover:text-white/40"
                      }`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {/* Expanded top situation */}
                <div className="rounded-[10px] border border-white/[0.06] bg-white/[0.03] px-4 py-3.5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="h-9 w-1 shrink-0 rounded-full"
                      style={{ background: "#ef4444" }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-medium text-white/85">
                        Faktura #4071 — 14 dage forfalden
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-white/25">
                        Ingen betaling registreret · P\u00e5mindelse sendt to gange · Fornyelse om 60 dage
                      </div>
                    </div>
                    <span className="shrink-0 rounded bg-red-500/10 px-2.5 py-1 font-mono text-[10px] text-red-400">
                      Finans
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-white/20">
                      2 min. siden
                    </span>
                  </div>
                  {/* Evidence */}
                  <div className="mt-3 space-y-1.5 border-t border-white/[0.06] pt-3 pl-5">
                    {[
                      { c: "#ef4444", t: "Ingen betaling siden 28. feb.", s: "Stripe" },
                      { c: "#f59e0b", t: "2 p\u00e5mindelser sendt, intet svar", s: "Gmail" },
                      { c: "#3b82f6", t: "Fornyelse om 60 dage", s: "HubSpot" },
                    ].map((sig) => (
                      <div
                        key={sig.t}
                        className="flex items-center gap-2 font-mono text-[11px]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: sig.c }}
                        />
                        <span className="text-white/50">{sig.t}</span>
                        <span className="text-white/20">· {sig.s}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Other situations */}
                {[
                  {
                    color: "#f59e0b",
                    name: "Q1-rapport ufuldst\u00e6ndig — 2 afsnit mangler",
                    ctx: "Frist fredag · Marketing- og driftsafsnit er tomme",
                    dept: "Drift",
                    deptColor: "#f59e0b",
                    time: "18 min. siden",
                  },
                  {
                    color: "#3b82f6",
                    name: "Ny ansat starter — intet udstyr tildelt",
                    ctx: "Startdato om 3 dage · Laptop ikke bestilt",
                    dept: "HR",
                    deptColor: "#3b82f6",
                    time: "1t siden",
                  },
                  {
                    color: "#22c55e",
                    name: "Kundem\u00f8denoter — ikke uddelt",
                    ctx: "M\u00f8det var i g\u00e5r · 4 deltagere venter",
                    dept: "Salg",
                    deptColor: "#22c55e",
                    time: "3t siden",
                    faded: true,
                  },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-3.5 rounded-[10px] border border-white/[0.06] bg-white/[0.03] px-4 py-3.5"
                    style={{ opacity: (s as { faded?: boolean }).faded ? 0.45 : 1 }}
                  >
                    <div
                      className="h-9 w-1 shrink-0 rounded-full"
                      style={{ background: s.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-white/80">
                        {s.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-white/25">
                        {s.ctx}
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded px-2.5 py-1 font-mono text-[10px]"
                      style={{
                        background: `${s.deptColor}15`,
                        color: s.deptColor,
                      }}
                    >
                      {s.dept}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-white/20">
                      {s.time}
                    </span>
                  </div>
                ))}
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 3: Advisor ─────────────────────────────── */}
      <Section label="R\u00e5dgiver" title="Sp\u00f8rg om hvad som helst om din virksomhed.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                R\u00e5dgiveren er en samtalegr\u00e6nseflade til alt, hvad Qorpera
                ved. Sp\u00f8rg &ldquo;hvordan g\u00e5r det med Q1-rapporten?&rdquo;
                og den henter dokumentstatus, teamaktivitet, deadlines og
                udest\u00e5ende punkter i \u00e9t svar.
              </p>
              <p>
                Den bruger lukket-verden-r\u00e6sonnement — den handler kun p\u00e5
                evidens, den kan hente, og g\u00e6tter aldrig. Hvert svar er
                forankret i faktiske data fra dine tilsluttede v\u00e6rkt\u00f8jer.
              </p>
              <p>
                R\u00e5dgiveren kan ogs\u00e5 handle: sende e-mails, svare p\u00e5 tr\u00e5de,
                s\u00f8ge i dokumenter — alt sammen med dine personlige
                legitimationsoplysninger og underlagt godkendelsespolitikker.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              <div className="flex flex-col gap-3">
                {/* User message 1 */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-lg rounded-br-sm bg-[var(--accent)]/15 px-3.5 py-2.5">
                    <p className="text-[13px] text-white/80">
                      Opsummer denne uges salgspipeline
                    </p>
                  </div>
                </div>

                {/* AI response */}
                <div className="max-w-[90%] space-y-2.5">
                  <p className="text-[13px] leading-relaxed text-white/70">
                    Her er din pipeline-opsummering for denne uge:
                  </p>
                  {/* Entity snapshot card */}
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3.5">
                    <div className="mb-2.5 text-[13px] font-medium text-white/80">
                      Salgspipeline — Uge 12
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { k: "Nye aftaler", v: "7" },
                        { k: "Rykket fremad", v: "4" },
                        { k: "G\u00e5et i st\u00e5", v: "2" },
                        { k: "Oms\u00e6tningsprognose", v: "128.000\u00a0kr." },
                      ].map((s) => (
                        <div
                          key={s.k}
                          className="rounded bg-white/[0.03] px-2.5 py-1.5"
                        >
                          <div className="font-mono text-[9px] uppercase text-white/25">
                            {s.k}
                          </div>
                          <div className="text-[13px] font-medium text-white/70">
                            {s.v}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      {["HubSpot", "Gmail", "Kalender"].map((src) => (
                        <span
                          key={src}
                          className="rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[9px] text-white/30"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* User message 2 */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-lg rounded-br-sm bg-[var(--accent)]/15 px-3.5 py-2.5">
                    <p className="text-[13px] text-white/80">
                      Hvilke aftaler kr\u00e6ver opf\u00f8lgning denne uge?
                    </p>
                  </div>
                </div>

                {/* Typing indicator */}
                <div className="flex items-center gap-1 py-1 pl-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-white/30"
                      style={{
                        animation: `typingDot 1.4s infinite ${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Input bar */}
                <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5">
                  <span className="flex-1 font-mono text-[12px] text-white/20">
                    Sp\u00f8rg om hvad som helst...
                  </span>
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--accent)]/20">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-[var(--accent)]"
                    >
                      <path
                        d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 4: Approvals ───────────────────────────── */}
      <Section
        label="Godkendelser"
        title="Hver AI-handling g\u00e5r gennem dig f\u00f8rst."
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                N\u00e5r AI&apos;en opdager en situation og foresl\u00e5r en handling,
                s\u00e6tter den den i k\u00f8 til din gennemgang. Du ser, hvad den vil
                g\u00f8re, hvorfor, og evidensen bag.
              </p>
              <p>
                Godkend sender handlingen via dine legitimationsoplysninger —
                AI&apos;en bruger dine OAuth-tokens til at sende den e-mail
                eller opdatere den post. Rediger lader dig justere f\u00f8r
                udf\u00f8relse. Afvis l\u00e6rer AI&apos;en, hvad du ikke \u00f8nsker.
              </p>
              <p>
                Hver beslutning fodrer l\u00e6ringsl\u00f8kken. Efterh\u00e5nden som AI&apos;en
                viser sig pr\u00e6cis p\u00e5 en opgavetype, kan du gradvist give den
                mere autonomi.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              {/* Primary approval card */}
              <div className="rounded-[10px] border border-white/[0.06] bg-white/[0.03] px-5 py-5">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-amber-500"
                    style={{ animation: "pulseDot 2s ease infinite" }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/30">
                    Faktura #4071 — 14 dage forfalden
                  </span>
                </div>
                <p className="text-[14px] leading-[1.6] text-white/80">
                  Send en opf\u00f8lgningsmail til Nordic Healths finanskontakt,
                  inden den automatiske p\u00e5mindelsessekvens aktiveres.
                </p>
                <div className="mt-3 rounded-md border-l-2 border-amber-500/30 bg-white/[0.02] px-3.5 py-2.5">
                  <div className="mb-1.5 font-mono text-[10px] text-white/30">
                    Baseret p\u00e5 3 signaler p\u00e5 tv\u00e6rs af Stripe, Gmail og HubSpot
                  </div>
                  <div className="space-y-1">
                    {[
                      "Ingen betaling siden 28. feb. · Stripe",
                      "2 p\u00e5mindelser sendt, intet svar · Gmail",
                      "Fornyelse om 60 dage · HubSpot",
                    ].map((s) => (
                      <div
                        key={s}
                        className="flex items-center gap-1.5 font-mono text-[10px] text-white/25"
                      >
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <span className="rounded-lg bg-green-500/10 px-5 py-2 font-mono text-[12px] font-medium text-green-400 ring-1 ring-green-500/25">
                    Godkend
                  </span>
                  <span className="rounded-lg bg-blue-500/[0.07] px-5 py-2 font-mono text-[12px] font-medium text-blue-400 ring-1 ring-blue-500/20">
                    Rediger
                  </span>
                  <span className="rounded-lg bg-red-500/[0.04] px-5 py-2 font-mono text-[12px] font-medium text-red-400/50 ring-1 ring-red-500/15">
                    Afvis
                  </span>
                </div>
              </div>

              {/* Next in queue (faded) */}
              <div className="mt-2.5 rounded-[10px] border border-white/[0.04] bg-white/[0.02] px-5 py-3.5 opacity-40">
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-amber-500"
                    style={{ animation: "pulseDot 2s ease infinite 0.5s" }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/30">
                    Q1-rapport — 2 afsnit mangler
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] text-white/50">
                  Send p\u00e5mindelser til marketing- og driftsledere om deres
                  udest\u00e5ende afsnit.
                </p>
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 5: Connections ─────────────────────────── */}
      <Section label="Forbindelser" title="Et klik. Dine v\u00e6rkt\u00f8jer str\u00f8mmer ind.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Qorpera forbinder til de v\u00e6rkt\u00f8jer, dit team allerede bruger.
                Personlige forbindelser — Gmail, Kalender, Drive, Outlook,
                Teams — autoriseres per bruger. Virksomhedsforbindelser —
                HubSpot, Stripe, Slack — d\u00e6kker hele organisationen.
              </p>
              <p>
                Data synkroniseres l\u00f8bende efter en tidsplan. Systemet matcher
                poster p\u00e5 tv\u00e6rs af v\u00e6rkt\u00f8jer automatisk — en HubSpot-kontakt og
                en Gmail-adresse bliver til \u00e9n entitet.
              </p>
              <p>
                Alle tokens er krypteret med AES-256-GCM og dekrypteres kun i
                det \u00f8jeblik, API-kaldet udf\u00f8res. Intet gemmes i klartekst.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  {
                    name: "Gmail",
                    color: "#ea4335",
                    connected: true,
                    count: "2.847 e-mails",
                  },
                  {
                    name: "Google Drive",
                    color: "#4285f4",
                    connected: true,
                    count: "341 dok.",
                  },
                  {
                    name: "Slack",
                    color: "#611f69",
                    connected: true,
                    count: "12.409 beskeder",
                  },
                  {
                    name: "HubSpot",
                    color: "#ff7a59",
                    connected: true,
                    count: "847 poster",
                  },
                  {
                    name: "Stripe",
                    color: "#635bff",
                    connected: true,
                    count: "1.203 betalinger",
                  },
                  {
                    name: "Microsoft 365",
                    color: "#0078d4",
                    connected: false,
                    count: "",
                  },
                ].map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3.5 py-3"
                  >
                    <div className="mb-1.5 flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: tool.connected ? "#22c55e" : "#6b7280",
                          animation: tool.connected
                            ? "pulseDot 3s ease infinite"
                            : "none",
                        }}
                      />
                      <span className="text-[12px] font-medium text-white/80">
                        {tool.name}
                      </span>
                    </div>
                    {tool.connected ? (
                      <div className="font-mono text-[10px] text-white/25">
                        Tilsluttet · {tool.count}
                      </div>
                    ) : (
                      <div className="font-mono text-[10px] text-[var(--accent)]">
                        Tilslut →
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-3 text-center font-mono text-[10px] text-white/15">
                Sidst synkroniseret for 3 min. siden
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 6: AI Learning ─────────────────────────── */}
      <Section label="L\u00e6ring" title="Se den blive klogere.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Hver medarbejder f\u00e5r en personlig AI-assistent, oprettet
                automatisk, n\u00e5r de starter. Den begynder med at observere —
                f\u00f8lge situationer og hvordan dit team h\u00e5ndterer dem.
              </p>
              <p>
                N\u00e5r du godkender forslag, sporer AI&apos;en sin pr\u00e6cision per
                opgavetype. Fortl\u00f8bende godkendelser opbygger en track record.
                Afvisninger nulstiller t\u00e6lleren og giver korrektion.
              </p>
              <p>
                N\u00e5r AI&apos;en n\u00e5r en graduerings-t\u00e6rskel p\u00e5 en opgavetype, kan
                administratorer forfremme den til n\u00e6ste autonominiveau.
                Progressionen er synlig per teammedlem, per opgavetype.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              {/* Table header */}
              <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-4 border-b border-white/[0.08] pb-2.5 font-mono text-[10px] uppercase tracking-wider text-white/30">
                <span>Teammedlem</span>
                <span className="text-right">Niveau</span>
                <span className="text-right">Rate</span>
                <span className="text-right">R\u00e6kke</span>
              </div>

              {/* Rows */}
              {[
                {
                  name: "Maria R.",
                  ai: "Marias assistent",
                  task: "Fakturap\u00e5mindelser",
                  level: "Autonom",
                  levelColor: "#22c55e",
                  rate: "94%",
                  streak: "12",
                },
                {
                  name: "David K.",
                  ai: "Davids assistent",
                  task: "Aftaleopf\u00f8lgning",
                  level: "Notificer",
                  levelColor: "#f59e0b",
                  rate: "78%",
                  streak: "5",
                },
                {
                  name: "Sarah L.",
                  ai: "Sarahs assistent",
                  task: "Onboarding-opgaver",
                  level: "Overv\u00e5get",
                  levelColor: "#6b7280",
                  rate: "65%",
                  streak: "2",
                },
                {
                  name: "Jonas H.",
                  ai: "Jonas&apos; assistent",
                  task: "Ugentlige opsummeringer",
                  level: "Notificer",
                  levelColor: "#f59e0b",
                  rate: "82%",
                  streak: "7",
                },
              ].map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-x-4 border-b border-white/[0.04] py-3"
                >
                  <div>
                    <div className="text-[13px] font-medium text-white/80">
                      {row.name}
                    </div>
                    <div className="font-mono text-[10px] text-white/25">
                      {row.task}
                    </div>
                  </div>
                  <span
                    className="rounded px-2 py-0.5 text-right font-mono text-[10px]"
                    style={{
                      background: `${row.levelColor}15`,
                      color: row.levelColor,
                    }}
                  >
                    {row.level}
                  </span>
                  <span className="text-right font-mono text-[12px] text-white/60">
                    {row.rate}
                  </span>
                  <span className="text-right font-mono text-[11px] text-white/30">
                    {row.streak}
                  </span>
                </div>
              ))}
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 7: Policies ────────────────────────────── */}
      <Section label="Politikker" title="Du s\u00e6tter reglerne. Altid.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Politikker er h\u00e5rde regler, der tilsides\u00e6tter alt — inklusive
                AI&apos;ens autonominiveau. Hvis en politik siger
                REQUIRE_APPROVAL p\u00e5 e-mail-afsendelser, g\u00e5r hver e-mail
                gennem dig, selv hvis AI&apos;en er autonom p\u00e5 andre opgaver.
              </p>
              <p>
                Tre regeltyper: ALLOW (tillad handling), DENY (bloker
                ubetinget), REQUIRE_APPROVAL (krav om menneskelig gennemgang).
                Regler er afst\u00e5et til afdelinger og handlingstyper.
              </p>
              <p>
                AI&apos;en evaluerer politikker f\u00f8r r\u00e6sonnement, ikke efter.
                Governance kommer f\u00f8rst.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              {/* Header */}
              <div className="mb-3 flex items-center gap-2">
                <span className="text-[13px] font-medium text-white/60">
                  Aktive politikker
                </span>
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/30">
                  5 regler
                </span>
              </div>

              {/* Policy rows */}
              <div className="flex flex-col gap-1.5">
                {[
                  {
                    action: "Send e-mail",
                    dept: "Salg",
                    verdict: "REQUIRE_APPROVAL",
                    color: "#f59e0b",
                  },
                  {
                    action: "Opdater CRM-post",
                    dept: "Salg",
                    verdict: "ALLOW",
                    color: "#22c55e",
                  },
                  {
                    action: "Send e-mail",
                    dept: "Finans",
                    verdict: "DENY",
                    color: "#ef4444",
                  },
                  {
                    action: "Opret entitet",
                    dept: "Alle afdelinger",
                    verdict: "ALLOW",
                    color: "#22c55e",
                  },
                  {
                    action: "Slet entitet",
                    dept: "Alle afdelinger",
                    verdict: "DENY",
                    color: "#ef4444",
                  },
                ].map((rule, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.03] px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-white/80">
                        {rule.action}
                      </div>
                      <div className="font-mono text-[10px] text-white/25">
                        {rule.dept}
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded px-2.5 py-1 font-mono text-[10px] font-medium"
                      style={{
                        background: `${rule.color}12`,
                        color: rule.color,
                      }}
                    >
                      {rule.verdict}
                    </span>
                  </div>
                ))}
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
