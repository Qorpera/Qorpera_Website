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
      <Section label="Kortet" title="Jeres virksomhed, ét overblik.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                I bygger strukturen: afdelinger, teammedlemmer, entitetstyper.
                AI&apos;en fylder den med operationel data fra jeres værktøjer.
                Resultatet er ét samlet billede af hele virksomheden.
              </p>
              <p>
                En HubSpot-kontakt og en Stripe-kunde bliver automatisk til
                én entitet. Ingen manuelle sammenfletninger. Ingen
                duplicate-oprydning.
              </p>
              <p>
                Upload playbooks, politikker og procesvejledninger til
                afdelinger. De bliver til søgbar viden, som AI&apos;en bruger,
                når den vurderer situationer og foreslår handlinger.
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
        title="De ting I overser i dag."
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                En situation er ikke en enkelt notifikation. Det er et
                mønster på tværs af systemer. Faktura forfalden + 2 ubesvarede
                mails + fornyelse om 60 dage = frafaldrisiko. Dét er én
                situation.
              </p>
              <p>
                AI&apos;en finder dem proaktivt på to måder: løbende scanning
                af jeres data og realtidsvurdering af indgående mails og
                beskeder. I slipper for at krydstjekke systemer manuelt.
              </p>
              <p>
                Hver situation viser den udløsende entitet, det fulde
                bevisspor og en anbefaling. I ser præcis hvad der sker,
                hvor signalerne kommer fra, og hvad næste skridt bør være.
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
                        Ingen betaling registreret · Påmindelse sendt to gange · Fornyelse om 60 dage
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
                      { c: "#f59e0b", t: "2 påmindelser sendt, intet svar", s: "Gmail" },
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
                    name: "Q1-rapport ufuldstændig — 2 afsnit mangler",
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
                    name: "Kundemødenoter — ikke uddelt",
                    ctx: "Mødet var i går · 4 deltagere venter",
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
      <Section label="Rådgiver" title="Stil spørgsmål, få svar med kilde.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Rådgiveren er ikke en chatbot. Spørg &ldquo;hvordan går
                det med Q1-rapporten?&rdquo; og den henter dokumentstatus,
                teamaktivitet, deadlines og udestående punkter — med kildehenvisning i hvert svar.
              </p>
              <p>
                Den gætter aldrig. Hvert svar er baseret på faktiske data
                fra jeres tilsluttede værktøjer. Ingen hallucination, ingen
                generiske råd.
              </p>
              <p>
                Rådgiveren kan også handle: sende mails, svare på tråde,
                søge i dokumenter. Alt sker via jeres egne logins og
                underlagt jeres godkendelsesregler.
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
                        { k: "Gået i stå", v: "2" },
                        { k: "Omsætningsprognose", v: "128.000 kr." },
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
                      Hvilke aftaler kræver opfølgning denne uge?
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
                    Spørg om hvad som helst...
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
        title="Godkend, tilpas eller afvis."
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                AI&apos;en starter med nul ansvar. Når den finder en situation
                og foreslår en handling, lægger den den i jeres
                godkendelseskø. I ser hvad den vil gøre, hvorfor, og
                evidensen bag.
              </p>
              <p>
                Godkend udfører handlingen via jeres egne logins. Rediger
                lader jer justere før udførelse. Afvis lærer AI&apos;en, hvad
                I ikke ønsker. I har altid det sidste ord.
              </p>
              <p>
                Hver beslutning gør AI&apos;en klogere. Efterhånden som den
                viser sig præcis på en opgavetype, kan I gradvist give den
                mere autonomi. Tillid optjenes — den tildeles ikke.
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
                  Send en opfølgningsmail til Nordic Healths finanskontakt,
                  inden den automatiske påmindelsessekvens aktiveres.
                </p>
                <div className="mt-3 rounded-md border-l-2 border-amber-500/30 bg-white/[0.02] px-3.5 py-2.5">
                  <div className="mb-1.5 font-mono text-[10px] text-white/30">
                    Baseret på 3 signaler på tværs af Stripe, Gmail og HubSpot
                  </div>
                  <div className="space-y-1">
                    {[
                      "Ingen betaling siden 28. feb. · Stripe",
                      "2 påmindelser sendt, intet svar · Gmail",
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
                  Send påmindelser til marketing- og driftsledere om deres
                  udestående afsnit.
                </p>
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Section 5: Connections ─────────────────────────── */}
      <Section label="Forbindelser" title="Jeres eksisterende værktøjer. Intet nyt at lære.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Qorpera kobler sig på de værktøjer, jeres team allerede
                bruger. Gmail, Kalender, Drive — per medarbejder. HubSpot,
                Stripe, Slack — for hele organisationen. Ingen nye systemer
                at lære.
              </p>
              <p>
                Data synkroniseres løbende. Poster matches automatisk på
                tværs af værktøjer. En HubSpot-kontakt og en Gmail-adresse
                bliver til én entitet — uden manuelt arbejde.
              </p>
              <p>
                Alle tokens er krypteret med AES-256-GCM og dekrypteres kun
                i det øjeblik, de bruges. Intet gemmes i klartekst.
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
      <Section label="Læring" title="Klogere for hver beslutning.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Hver medarbejder får en personlig AI-assistent. Den starter
                med at observere — følge situationer og lære af jeres
                beslutninger. Det er den sammensatte fordel: jo mere I
                bruger Qorpera, jo bedre bliver den.
              </p>
              <p>
                Godkendelser opbygger en track record per opgavetype.
                Afvisninger giver korrektion og nulstiller tælleren.
                AI&apos;en beviser sig én opgave ad gangen.
              </p>
              <p>
                Når track recorden er god nok, kan I forfremme AI&apos;en
                til næste autonominiveau. Progressionen er synlig per
                medarbejder og per opgavetype. Ingen black box.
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
                <span className="text-right">Række</span>
              </div>

              {/* Rows */}
              {[
                {
                  name: "Maria R.",
                  ai: "Marias assistent",
                  task: "Fakturapåmindelser",
                  level: "Autonom",
                  levelColor: "#22c55e",
                  rate: "94%",
                  streak: "12",
                },
                {
                  name: "David K.",
                  ai: "Davids assistent",
                  task: "Aftaleopfølgning",
                  level: "Notificer",
                  levelColor: "#f59e0b",
                  rate: "78%",
                  streak: "5",
                },
                {
                  name: "Sarah L.",
                  ai: "Sarahs assistent",
                  task: "Onboarding-opgaver",
                  level: "Overvåget",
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
      <Section label="Politikker" title="Jeres regler gælder altid.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Politikker er hårde regler, der trumfer alt — inklusive
                AI&apos;ens autonominiveau. Siger en politik &ldquo;kræv
                godkendelse&rdquo; på e-mail-afsendelser, går hver eneste
                mail gennem jer. Uanset hvad.
              </p>
              <p>
                Tre regeltyper: ALLOW (tillad), DENY (bloker altid),
                REQUIRE_APPROVAL (menneske skal godkende). Reglerne
                knyttes til afdelinger og handlingstyper.
              </p>
              <p>
                AI&apos;en tjekker politikker før den begynder at tænke —
                ikke efter. Governance er ikke et eftervalg. Det er
                udgangspunktet.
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
