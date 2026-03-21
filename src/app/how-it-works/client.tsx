"use client";

import { Section } from "@/components/marketing-page-shell";
import { FadeIn } from "@/components/motion-primitives";

/* ── Mockup wrapper (matches platform page) ─────────────────── */

function Mockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a1a] p-5">
      {children}
    </div>
  );
}

/* ── Component ────────────────────────────────────────────────── */

export function HowItWorksClient() {
  return (
    <>
      {/* ── Layer 1: Forbind ──────────────────────────────── */}
      <Section label="Lag 1" title="Forbind jeres værktøjer.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Qorpera forbinder sig til de værktøjer, jeres team allerede
                bruger — via OAuth, uden passwords. Emails, deals, beskeder,
                fakturaer og kalenderaftaler flyder automatisk ind.
              </p>
              <p>
                Personlige integrationer (Gmail, Drive, Kalender) opsættes per
                medarbejder. Virksomhedsintegrationer (HubSpot, Stripe, Slack)
                én gang for hele organisationen.
              </p>
              <p>
                Alt synkroniseres løbende. Nye data opdateres automatisk.
                I installerer intet og lærer intet nyt.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { name: "Gmail", color: "#ea4335", count: "2.847 e-mails" },
                  { name: "Slack", color: "#611f69", count: "12.409 beskeder" },
                  { name: "HubSpot", color: "#ff7a59", count: "847 kontakter" },
                  { name: "Stripe", color: "#635bff", count: "1.203 betalinger" },
                  { name: "Google Calendar", color: "#4285f4", count: "634 begivenheder" },
                  { name: "Microsoft 365", color: "#0078d4", count: "3.102 elementer" },
                ].map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3.5 py-3"
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: tool.color }}
                      />
                      <span className="text-[13px] font-semibold text-white/85">
                        {tool.name}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-white/40">
                      {tool.count}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-center font-mono text-[10px] text-white/20">
                Løbende synkronisering · Sidst opdateret for 3 min. siden
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Layer 2: Forstå ───────────────────────────────── */}
      <Section label="Lag 2" title="Én kunde, alle systemer.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Samme kunde kan eksistere i HubSpot, Stripe og Gmail under
                forskellige navne. Qorpera matcher og sammenfletter dem
                automatisk til én samlet profil.
              </p>
              <p>
                Resultatet er en vidensgraf — en levende model af jeres
                virksomhed med kunder, leverandører, projekter og aftaler
                forbundet på tværs af alle systemer.
              </p>
              <p>
                Hver entitet beriges med relationer, historik og signaler.
                Når AI&apos;en skal vurdere en situation, har den det fulde
                billede — ikke fragmenter fra ét system.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              {/* Before: fragmented */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3.5 py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-[12px] font-semibold text-blue-400">
                    AC
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-white/80">Acme Corp</div>
                    <div className="font-mono text-[10px] text-white/30">HubSpot · Deal #2847</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3.5 py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-[12px] font-semibold text-purple-400">
                    AC
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-white/80">acme-corp</div>
                    <div className="font-mono text-[10px] text-white/30">Slack · #acme-support</div>
                  </div>
                </div>
              </div>

              {/* Merge arrow */}
              <div className="flex items-center justify-center py-2">
                <span className="rounded-full border border-blue-500/15 bg-blue-500/[0.06] px-4 py-1 font-mono text-[11px] text-[var(--accent)]">
                  ↓ automatisk sammenflettet ↓
                </span>
              </div>

              {/* After: unified */}
              <div className="flex items-center gap-3 rounded-lg border border-blue-500/20 bg-blue-500/[0.03] px-4 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-[14px] font-semibold text-blue-400">
                  AC
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-medium text-white/80">Acme Corp</div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {["HubSpot", "Slack", "Stripe", "Gmail"].map((s) => (
                      <span key={s} className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/40">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center font-mono text-[10px] text-white/20">
                Én kunde. Fire systemer. Komplet overblik.
              </p>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Layer 3: Opdag ────────────────────────────────── */}
      <Section label="Lag 3" title="Problemer opdages før de eskalerer.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                En situation er ikke én notifikation. Det er et mønster sammensat
                af signaler fra flere systemer. Forfalden faktura + ubesvarede
                mails + kommende fornyelse = frafaldrisiko.
              </p>
              <p>
                To detekteringsmetoder kører parallelt: løbende scanning af
                struktureret data (forfaldne fakturaer, stagnerende deals) og
                realtidsvurdering af indgående mails og beskeder.
              </p>
              <p>
                Hver situation tildeles automatisk den rigtige afdeling og
                medarbejder. I ser kun det, der vedrører jer.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              <div className="flex flex-col gap-2">
                {[
                  {
                    color: "#ef4444",
                    name: "Frafaldrisiko — Acme Corp",
                    ctx: "Ingen kontakt i 21 dage · Forfalden faktura · NPS faldet",
                    dept: "Akut",
                    deptColor: "#ef4444",
                    time: "2 min.",
                  },
                  {
                    color: "#f59e0b",
                    name: "Stagneret aftale — Nordic Health",
                    ctx: "Tilbud sendt for 12 dage siden · Intet svar · Kontaktperson på ferie",
                    dept: "Salg",
                    deptColor: "#f59e0b",
                    time: "18 min.",
                  },
                  {
                    color: "#3b82f6",
                    name: "Ny ansat — intet udstyr klar",
                    ctx: "Starter om 3 dage · Laptop ikke bestilt · Onboarding mangler",
                    dept: "HR",
                    deptColor: "#3b82f6",
                    time: "1 time",
                  },
                  {
                    color: "#22c55e",
                    name: "Månedsrapport klar",
                    ctx: "Data synkroniseret · Finans OK · Mangler CEO-underskrift",
                    dept: "Drift",
                    deptColor: "#22c55e",
                    time: "2 timer",
                    faded: true,
                  },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-3.5 rounded-[10px] border border-white/[0.06] bg-white/[0.03] px-4 py-3.5"
                    style={{ opacity: (s as { faded?: boolean }).faded ? 0.45 : 1 }}
                  >
                    <div className="h-9 w-1 shrink-0 rounded-full" style={{ background: s.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-white/80">{s.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-white/30">{s.ctx}</div>
                    </div>
                    <span
                      className="shrink-0 rounded px-2.5 py-1 font-mono text-[10px]"
                      style={{ background: `${s.deptColor}15`, color: s.deptColor }}
                    >
                      {s.dept}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-white/20">{s.time}</span>
                  </div>
                ))}
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Layer 4: Foreslå ──────────────────────────────── */}
      <Section label="Lag 4" title="Konkrete forslag med evidens.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                For hver situation bygger AI&apos;en en handlingsplan baseret
                udelukkende på data fra jeres systemer. Den gætter aldrig — hvis
                den mangler kontekst, siger den det.
              </p>
              <p>
                I ser hvad den anbefaler, hvorfor, og hvilke signaler der
                udløste situationen. Godkend, tilpas eller afvis. Hver
                beslutning træner AI&apos;en.
              </p>
              <p>
                Politikker sikrer at visse handlinger altid kræver godkendelse
                — uanset AI&apos;ens autonominiveau. I definerer reglerne.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              <div className="rounded-[10px] border border-white/[0.06] bg-white/[0.03] px-5 py-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/30">
                    Frafaldrisiko — Acme Corp
                  </span>
                </div>
                <p className="text-[14px] leading-[1.6] text-white/80">
                  Ring Acme Corp personligt inden den automatiske rykker sendes.
                  Kontoen er høj-værdi og signalerne tyder på frustration —
                  ikke forsømmelse.
                </p>
                <div className="mt-3 rounded-md border-l-2 border-amber-500/30 bg-white/[0.02] px-3.5 py-2.5">
                  <div className="mb-1.5 font-mono text-[10px] text-white/30">
                    Baseret på 3 signaler fra Stripe, Gmail og HubSpot
                  </div>
                  <div className="space-y-1">
                    {[
                      "Ingen betaling siden 28. feb. · Stripe",
                      "2 påmindelser sendt, intet svar · Gmail",
                      "Fornyelse om 60 dage · HubSpot",
                    ].map((s) => (
                      <div key={s} className="flex items-center gap-1.5 font-mono text-[10px] text-white/25">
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
                    Tilpas
                  </span>
                  <span className="rounded-lg bg-red-500/[0.04] px-5 py-2 font-mono text-[12px] font-medium text-red-400/50 ring-1 ring-red-500/15">
                    Afvis
                  </span>
                </div>
              </div>

              {/* Secondary (faded) */}
              <div className="mt-2.5 rounded-[10px] border border-white/[0.04] bg-white/[0.02] px-5 py-4 opacity-40">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/30">
                    Stagneret aftale — Nordic Health
                  </span>
                </div>
                <p className="text-[13px] text-white/50">
                  Kontakt den sekundære kontaktperson mens champion-kontakten er på ferie.
                </p>
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>

      {/* ── Layer 5: Lær ──────────────────────────────────── */}
      <Section label="Lag 5" title="Klogere for hver beslutning.">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>
                Hver godkendelse og afvisning træner AI&apos;en. Over tid
                opbygger den en track record per opgavetype — og kan gradueres
                til at handle mere selvstændigt.
              </p>
              <p>
                Tre niveauer: Observér (AI&apos;en viser hvad der sker),
                Foreslå (den anbefaler handlinger) og Handl (den udfører
                rutineopgaver selv). I bestemmer hvornår — og kan trække
                autonomi tilbage øjeblikkeligt.
              </p>
              <p>
                Jo længere I bruger Qorpera, jo bedre forstår den jeres
                virksomhed. Den viden akkumulerer og kan ikke kopieres.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <Mockup>
              {/* Progress chart area */}
              <div className="relative mb-4 h-[160px] rounded-lg border border-white/[0.06] bg-white/[0.03] p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 120" preserveAspectRatio="none" className="block">
                  <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <defs>
                    <linearGradient id="hiw-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6b7280" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                    <linearGradient id="hiw-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <path d="M0,100 C60,98 100,90 160,75 S240,50 300,30 S370,14 400,10 L400,120 L0,120 Z" fill="url(#hiw-area)" />
                  <path d="M0,100 C60,98 100,90 160,75 S240,50 300,30 S370,14 400,10" fill="none" stroke="url(#hiw-line)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="400" cy="10" r="4" fill="#22c55e" />
                </svg>
                <div className="absolute bottom-2 left-4 right-4 flex justify-between font-mono text-[9px] text-white/20">
                  <span>Uge 1</span><span>Uge 2</span><span>Uge 3</span><span>Nu</span>
                </div>
                <div className="absolute left-4 top-3 font-mono text-[9px] text-white/20">
                  Forslagspræcision
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
                  <div className="font-mono text-[9px] uppercase text-white/25">Præcision</div>
                  <div className="mt-1 text-[20px] font-semibold text-green-400">94%</div>
                  <div className="font-mono text-[10px] text-green-400/70">↑ fra 62%</div>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
                  <div className="font-mono text-[9px] uppercase text-white/25">Beslutninger</div>
                  <div className="mt-1 text-[20px] font-semibold text-white/90">47</div>
                  <div className="font-mono text-[10px] text-white/30">7 klaret autonomt</div>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
                  <div className="font-mono text-[9px] uppercase text-white/25">Reaktionstid</div>
                  <div className="mt-1 text-[20px] font-semibold text-blue-400">6 min.</div>
                  <div className="font-mono text-[10px] text-green-400/70">↓ fra 4,2 timer</div>
                </div>
              </div>
            </Mockup>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
