"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { HP } from "@/lib/homepage-i18n";
import { useLang } from "@/lib/lang-context";

/* ────────────────────────────────────────────
   Scroll-triggered fade-up animation helper
   ──────────────────────────────────────────── */

function FadeUp({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ────────────────────────────────────────────
   Main landing page
   ──────────────────────────────────────────── */

export function LandingClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => HP[key]?.[lang] ?? key, [lang]);

  return (
    <div>
      {/* ═══════════════════════════════════════
          HERO
          ═══════════════════════════════════════ */}
      <section className="px-6 pb-[80px] pt-[116px] text-center lg:px-10">
        <FadeUp delay={100}>
          <h1 className="mx-auto max-w-[820px] font-sans text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.1] tracking-[-1.5px] text-[var(--ink)]">
            {t("hero_1")}
          </h1>
        </FadeUp>

        <FadeUp delay={250}>
          <p className="mx-auto mt-7 max-w-[620px] font-serif text-[20px] leading-[1.6] text-[var(--ink-soft)]">
            {t("hero_sub")}
          </p>
        </FadeUp>

        <FadeUp delay={350}>
          <div className="mt-10 flex flex-col items-center gap-3">
            <a
              href="https://app.qorpera.com/register"
              className="rounded-[12px] bg-[var(--accent)] px-10 py-4 font-sans text-[18px] font-semibold text-white no-underline shadow-[0_4px_16px_rgba(37,99,235,0.3)] transition hover:-translate-y-px hover:bg-[var(--accent-dim)] hover:shadow-[0_6px_24px_rgba(37,99,235,0.35)]"
            >
              {t("hero_cta")}
            </a>
            <span className="font-sans text-[13px] font-medium text-[var(--ink-muted)]">
              {t("hero_cta_sub")}
            </span>
            <a
              href="#how"
              className="mt-3 font-sans text-[14px] font-medium text-[var(--ink-muted)] no-underline transition hover:text-[var(--ink)]"
            >
              {t("hero_see")}
            </a>
          </div>
        </FadeUp>
      </section>

      {/* ═══════════════════════════════════════
          WHY QORPERA — prose
          ═══════════════════════════════════════ */}
      <section className="bg-[var(--surface-warm)] px-6 py-[80px] lg:px-10">
        <div className="mx-auto max-w-[680px]">
          <FadeUp>
            <div className="mb-4 font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--accent)]">
              {t("gap_badge")}
            </div>
          </FadeUp>
          <FadeUp delay={100}>
            <div className="space-y-5 text-[17px] leading-[1.7] text-[var(--ink-soft)]">
              <p>{t("gap_p1")}</p>
              <p className="font-medium text-[var(--ink)]">{t("gap_p2")}</p>
            </div>
          </FadeUp>
          <FadeUp delay={200}>
            <p className="mt-8 font-sans text-xs text-[var(--ink-muted)]">
              {t("gap_source")}{" "}
              <a
                href="https://www.anthropic.com/research/labor-market-impacts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-muted)] no-underline hover:text-[var(--ink)]"
              >
                Anthropic, &ldquo;Labor market impacts of AI,&rdquo; March 2026
              </a>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HOW IT WORKS — clean five-step flow
          ═══════════════════════════════════════ */}
      <section id="how" className="px-6 py-[80px] lg:px-10">
        <div className="mx-auto max-w-[780px]">
          <FadeUp>
            <div className="mb-4 font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--accent)]">
              {t("layers_badge")}
            </div>
            <h2 className="mb-12 font-sans text-[clamp(26px,3.5vw,36px)] font-bold leading-[1.2] tracking-[-0.5px] text-[var(--ink)]">
              {t("layers_title")}
            </h2>
          </FadeUp>

          <div className="relative space-y-0">
            {/* Vertical connecting line */}
            <div className="absolute left-[19px] top-[40px] bottom-[40px] hidden w-px bg-[var(--border)] sm:block" />

            {[
              { n: "1", title: lang === "da" ? "Forbind" : "Connect", desc: lang === "da" ? "Jeres eksisterende værktøjer kobles til på få minutter. E-mails, deals, fakturaer, beskeder — alt det jeres team allerede arbejder med flyder ind ét sted." : "Your existing tools connect in minutes. Emails, deals, invoices, messages — everything your team already works with flows into one place." },
              { n: "2", title: lang === "da" ? "Forstå" : "Understand", desc: lang === "da" ? "Jeres AI-companion kortlægger virksomheden: kunder, projekter, teammedlemmer, relationer. Den bygger den kontekst, der gør den faktisk brugbar — som at briefe en brilliant ny kollega." : "Your AI companion maps the business: customers, projects, team members, relationships. It builds the context that makes it actually useful — like briefing a brilliant new colleague." },
              { n: "3", title: lang === "da" ? "Se" : "See", desc: lang === "da" ? "Jeres team begynder at se, hvad der tidligere var usynligt. Signaler på tværs af systemer som ingen enkelt person kunne følge — en kunde i risiko, en aftale der køler af, en deadline der glider. AI opdager det. I lærer mønstrene." : "Your team starts seeing what was previously invisible. Signals across systems that no one person could track — a churn risk forming, a deal going cold, a deadline slipping. AI spots it. You learn the patterns." },
              { n: "4", title: lang === "da" ? "Beslut" : "Decide", desc: lang === "da" ? "For hver situation foreslår AI en handling med evidens. Jeres team vurderer, godkender eller retter. Hver interaktion opbygger reel forståelse for, hvor AI har ret — og hvor den ikke har." : "For each situation, AI proposes an action with evidence. Your team reviews, approves, or corrects. Every interaction builds real understanding of where AI gets it right — and where it doesn't." },
              { n: "5", title: lang === "da" ? "Voks" : "Grow", desc: lang === "da" ? "Jeres team bliver målbart bedre til at arbejde med AI. Over tid bliver rutinesituationer håndteret automatisk — men kun dem jeres team har verificeret, én type ad gangen, i jeres tempo." : "Your team becomes measurably better at working with AI. Over time, routine situations get handled automatically — but only the ones your team has verified, one type at a time, at your pace." },
            ].map((step, i) => (
              <FadeUp key={step.n} delay={i * 80}>
                <div className="flex gap-5 py-5">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-white font-sans text-sm font-bold text-[var(--accent)]">
                    {step.n}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-sans text-[17px] font-semibold text-[var(--ink)]">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--ink-soft)]">{step.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════
          TRUST — prose
          ═══════════════════════════════════════ */}
      <section className="bg-[var(--surface-warm)] px-6 py-[80px] lg:px-10">
        <div className="mx-auto max-w-[680px]">
          <FadeUp>
            <div className="mb-4 font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--accent)]">
              {t("trust_badge")}
            </div>
            <h2 className="mb-8 font-sans text-[clamp(26px,3.5vw,36px)] font-bold leading-[1.2] tracking-[-0.5px] text-[var(--ink)]">
              {t("trust_title")}
            </h2>
          </FadeUp>
          <FadeUp delay={100}>
            <div className="space-y-5 text-[17px] leading-[1.7] text-[var(--ink-soft)]">
              <p>{t("trust_p1")}</p>
              <p>{t("trust_p2")}</p>
              <p className="font-medium text-[var(--ink)]">{t("trust_p3")}</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          AI CHECK — calculator CTA
          ═══════════════════════════════════════ */}
      <section className="bg-[var(--ink)] px-6 py-[70px] lg:px-10">
        <FadeUp>
          <div className="mx-auto max-w-[640px] rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
            <h2 className="font-sans text-[clamp(22px,3vw,30px)] font-bold leading-[1.2] tracking-[-0.5px] text-white">
              {t("aic_title")}
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[15px] leading-[1.6] text-white/40">
              {t("aic_sub")}
            </p>
            <div className="mt-8">
              <a
                href="/ai-check"
                className="inline-block rounded-[10px] bg-white px-8 py-3.5 font-sans text-base font-semibold text-[var(--ink)] no-underline transition hover:-translate-y-px hover:bg-[#f0f0f0]"
              >
                {t("aic_btn")}
              </a>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ═══════════════════════════════════════
          USE CASES — redirect
          ═══════════════════════════════════════ */}
      <section className="px-6 py-[80px] text-center lg:px-10">
        <div className="mx-auto max-w-[700px]">
          <FadeUp>
            <div className="mb-4 font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--accent)]">
              {t("uc_badge")}
            </div>
            <h2 className="font-sans text-[clamp(28px,3.5vw,40px)] font-bold leading-[1.15] tracking-[-0.5px]">
              {t("uc_title")}
            </h2>
            <p className="mt-5 text-lg leading-[1.6] text-[var(--ink-soft)]">
              {t("uc_sub")}
            </p>
            <div className="mt-8">
              <a
                href="/use-cases"
                className="inline-block rounded-[10px] border-[1.5px] border-[var(--border)] bg-white px-8 py-3.5 font-sans text-base font-semibold text-[var(--ink)] no-underline transition hover:border-[var(--ink-muted)] hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
              >
                {t("uc_btn")}
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA
          ═══════════════════════════════════════ */}
      <section
        id="cta"
        className="border-t border-white/10 bg-[var(--ink)] px-6 py-[80px] text-center text-white lg:px-10"
      >
        <div className="mx-auto max-w-[520px]">
          <FadeUp>
            <h2 className="font-sans text-[clamp(28px,3.5vw,44px)] font-bold tracking-[-0.5px]">
              {t("cta_title")}
            </h2>
            <p className="mt-4 text-lg leading-[1.6] text-white/40">
              {t("cta_sub")}
            </p>
          </FadeUp>
          <FadeUp delay={100}>
            <div className="mt-10">
              <a
                href="https://app.qorpera.com/register"
                className="inline-block rounded-[10px] bg-white px-8 py-3.5 font-sans text-base font-semibold text-[var(--ink)] no-underline transition hover:-translate-y-px hover:bg-[#f0f0f0]"
              >
                {t("cta_btn")}
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
