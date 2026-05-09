import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "./calculator";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: { absolute: "How is AI transforming the roles in your business? — Qorpera" },
  description:
    "Free AI transformation analysis based on data for 342 occupations. See which roles change most and how your team adapts. 2 minutes, no login.",
  alternates: { canonical: "/ai-check" },
  openGraph: {
    title: "How is AI transforming the roles in your business?",
    description:
      "Free AI transformation analysis based on data for 342 occupations. See which roles change most and how your team adapts. 2 minutes, no login.",
    siteName: "Qorpera",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Qorpera AI Exposure Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How is AI transforming the roles in your business?",
    description:
      "Free AI transformation analysis based on data for 342 occupations. See which roles change most and how your team adapts. 2 minutes, no login.",
    images: ["/og-image.png"],
  },
};

export default function AiCheckPage() {
  return (
    <>
      <Calculator />
      <MethodologySection />
      <MarketingFooter />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────
   SEO methodology content — editorial register.
   Server-rendered below the calculator for crawlers.
   ────────────────────────────────────────────────────────────── */

const RED_KICKER = "font-sans text-[11.5px] font-semibold uppercase tracking-[2px] text-[#d25845]";

function MethodologySection() {
  return (
    <section className="relative z-[60] bg-[var(--surface)] text-[var(--ink)]">
      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-4">
        <div className="border-t border-[var(--border)] pt-16">
          <p className={RED_KICKER}>Method</p>
          <h2 className="mt-3 font-sans text-[clamp(28px,4vw,40px)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            The method behind the analysis
          </h2>

          {/* What is AI exposure? */}
          <h3 className="mt-12 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            What is AI transformation?
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            AI transformation measures the degree to which AI is reshaping a given occupation. The
            concept comes from a research project by Andrej Karpathy (March 2026) that systematically
            scored 342 occupations against the Bureau of Labor Statistics&apos; detailed job descriptions.
            The score doesn&apos;t predict whether the job disappears — it indicates whether the way the
            work is done is changing.
          </p>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            The score is <em className="italic">not</em> a prediction of job loss, a share of automatable
            hours, or a measure of current AI adoption. It&apos;s a directional indicator of{" "}
            <em className="italic">where</em> AI will have the most impact — not <em className="italic">how much</em>.
            Sector-level validation is supplemented with data from Anthropic&apos;s report
            &ldquo;Labor market impacts of AI&rdquo; (March 2026) and the ILO&apos;s assessment (March 2026),
            which emphasise that exposure scores capture &ldquo;technological susceptibility, not labour-market
            outcomes.&rdquo;
          </p>

          {/* Adoption context */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            Denmark and AI — key figures
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Denmark is a European frontrunner on AI adoption:
          </p>
          <ul className="mt-5 space-y-3 border-t border-[var(--border)] pt-5">
            {[
              { bold: "42% of Danish companies use AI", rest: "— more than double the EU average of 20%.", src: "Statistics Denmark, 2025" },
              { bold: "37% of companies with 10–49 employees", rest: "now use AI — up from 10% in 2023.", src: "Statistics Denmark" },
              { bold: "70% of Danish AI use is limited to ChatGPT", rest: "for simple text generation.", src: "Dansk Erhverv" },
              { bold: "74% of Danish SMB leaders cite employees' skills gap", rest: "as the biggest barrier to AI adoption.", src: "Dansk Erhverv" },
            ].map((item, i) => (
              <li key={i} className="font-serif text-[16.5px] leading-[1.6] text-[var(--ink-soft)]">
                <strong className="font-semibold text-[var(--ink)]">{item.bold}</strong> {item.rest}{" "}
                <span className="font-sans text-[12px] text-[var(--ink-muted)]">({item.src})</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-serif text-[19px] italic leading-[1.55] text-[var(--ink)]">
            The numbers tell a clear story — Danish companies are willing to use AI, but most are stuck
            at the most basic application. The gap between AI&apos;s capability and actual utilisation
            is enormous — and that gap is exactly where the value sits.
          </p>

          {/* How the calculator works */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            How the analysis works
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            The analysis follows a structured four-step method:
          </p>
          <ol className="mt-6 border-t border-[var(--border)]">
            {[
              { title: "Industry → role template", desc: "Your industry defines a typical role distribution, scaled to your headcount." },
              { title: "Role adjustment", desc: "You tune the distribution so it matches your actual team." },
              { title: "AI exposure score per role", desc: "Each role is matched against Karpathy's 342-occupation dataset and classified into four overlap tiers (from Gradual change to Fundamental change)." },
              { title: "Industry benchmark", desc: "Your team composition is compared with the typical role distribution for your industry to show whether you are more or less exposed than average." },
            ].map((step, i) => (
              <li
                key={i}
                className="grid grid-cols-[52px_1fr] gap-x-4 border-b border-[var(--border)] py-5 sm:grid-cols-[64px_1fr] sm:gap-x-6"
              >
                <span className="pt-[3px] font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-sans text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 font-serif text-[16px] leading-[1.55] text-[var(--ink-soft)]">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            We deliberately <em className="italic">don&apos;t</em> show hours, money, or percentages. Karpathy&apos;s
            score measures the degree to which AI is reshaping an occupation — not a linear share of
            automatable hours. A 9/10 score doesn&apos;t mean 90% of work time can be automated; it means
            the role is facing fundamental change in how the work is done.
          </p>

          {/* What this means */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            What does it mean for your business?
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            The result is a transformation curve for your team. Roles with <em className="italic">Major shift</em>{" "}
            or <em className="italic">Fundamental change</em> are in the same zone as translators, bookkeepers
            and software developers — occupations where the way the work is done is already fundamentally
            different from two years ago. Not because the jobs disappeared, but because they were
            transformed. The employees who adapted are thriving. This is about helping your team do
            the same.
          </p>

          {/* About Qorpera */}
          <h3 className="mt-14 font-sans text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
            About Qorpera
          </h3>
          <p className="mt-4 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
            Qorpera is how your team becomes expert at working with AI — on their actual jobs. The
            platform connects your tools, gives every employee an AI companion that learns their work,
            and builds competence through real daily decisions. No technical prerequisites. No generic
            courses. AI that knows your business, helping your team.
          </p>
          <p className="mt-6">
            <Link
              href="/"
              className="font-sans text-[14px] font-medium text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/30 transition hover:decoration-[var(--ink)]"
            >
              Learn more about Qorpera →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
