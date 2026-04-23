"use client";

import { useState } from "react";
import { BlogPostShell } from "@/components/blog-post-shell";
import { getPost, POSTS, type BlogPost } from "@/lib/blog-posts";

/* ──────────────────────────────────────────────────────────────
   Coming-soon article shell.

   Renders a minimal placeholder page for a post that isn't
   published yet: title + kicker + deck from POSTS, a slug-keyed
   cartoon illustration, and an inline form that collects emails
   via POST /api/notify so readers can be notified on publish.
   ────────────────────────────────────────────────────────────── */

type IllustrationProps = { title: string };
type Illustration = (props: IllustrationProps) => React.ReactElement;

const ILLUSTRATIONS: Record<string, Illustration> = {
  "the-language-tax": LanguageTaxCartoon,
  "working-with-ai": WorkingWithAiCartoon,
  "economics-of-ai-supervised-enterprises": CostStructureCartoon,
};

export function ComingSoonArticle({ slug }: { slug: string }) {
  const post = getPost(slug);
  if (!post) return null;

  const Illustration = ILLUSTRATIONS[slug];
  const latest = POSTS.find((p) => !p.comingSoon && p.slug !== slug);

  return (
    <BlogPostShell
      kicker={post.kicker}
      title={post.title}
      deck={post.deck}
      publishedOn="Coming soon"
      hero={Illustration ? <Illustration title={post.title} /> : undefined}
    >
      <div className="mx-auto max-w-[520px] text-center">
        <NotifyForm slug={slug} />
      </div>

      {latest ? <LatestArticleCard post={latest} /> : null}
    </BlogPostShell>
  );
}

function LatestArticleCard({ post }: { post: BlogPost }) {
  return (
    <section className="mx-auto mt-24 max-w-[640px]">
      <div className="mb-8 flex items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--red-soft)]">
          Read our latest instead
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
      </div>
      <a
        href={`/blog/${post.slug}`}
        className="group relative flex items-center gap-6 overflow-hidden border border-[var(--border)] bg-[var(--surface-warm)] p-7 no-underline shadow-[0_2px_6px_rgba(15,17,23,0.05)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[var(--ink)]/50 hover:shadow-[0_18px_40px_rgba(15,17,23,0.15),0_2px_6px_rgba(15,17,23,0.08)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            background:
              "radial-gradient(ellipse 120% 80% at 15% 10%, rgba(255,252,244,0.92) 0%, rgba(255,252,244,0) 55%)",
          }}
        />
        <div className="relative flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
              {post.kicker}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-[var(--ink-muted)]/40" />
            <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
              {post.readingTime}
            </span>
          </div>
          <h3 className="mt-4 font-serif text-[26px] italic leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-2 font-serif text-[15px] leading-[1.5] text-[var(--ink-soft)]">
            {post.deck}
          </p>
        </div>
        <div className="relative shrink-0">
          <svg
            aria-hidden="true"
            width="44"
            height="12"
            viewBox="0 0 44 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[var(--ink)] transition-transform duration-300 ease-out group-hover:translate-x-[5px]"
          >
            <line x1="0" y1="6" x2="38" y2="6" />
            <polyline points="33 1 38 6 33 11" />
          </svg>
        </div>
      </a>
    </section>
  );
}

function NotifyForm({ slug }: { slug: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "submitting") return;
    setState("submitting");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slug }),
      });
      if (!res.ok) throw new Error("submit failed");
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <p className="font-serif text-[19px] italic leading-[1.55] text-[var(--ink)]">
        Thanks &mdash; we&rsquo;ll let you know the moment this lands.
      </p>
    );
  }

  return (
    <>
      <p className="font-serif text-[19px] italic leading-[1.55] text-[var(--ink-soft)]">
        Great publications take time&hellip; Leave your email and we&rsquo;ll let you know when it&rsquo;s ready.
      </p>
      <form onSubmit={handleSubmit} className="mx-auto mt-7 flex max-w-[420px] gap-2">
        <input
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={state === "submitting"}
          aria-label="Email address"
          className="flex-1 rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 font-sans text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-glow)]"
        />
        <button
          type="submit"
          disabled={state === "submitting"}
          className="rounded-lg bg-[var(--ink)] px-5 py-2.5 font-sans text-sm font-semibold text-white transition hover:bg-[var(--ink-soft)] disabled:opacity-60"
        >
          {state === "submitting" ? "Sending…" : "Notify me"}
        </button>
      </form>
      {state === "error" ? (
        <p className="mt-3 font-sans text-[13px] text-[var(--red-soft)]">
          Something went wrong. Try again?
        </p>
      ) : null}
    </>
  );
}

/* ──────────────────────────────────────────────────────────────
   Cartoon illustrations — each a simple line-art vignette on
   warm paper, rounded card frame matching the site's hero feel.
   ────────────────────────────────────────────────────────────── */

function CartoonFrame({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <div
      className="mx-auto w-full max-w-[720px] overflow-hidden rounded-[24px]"
      style={{
        boxShadow:
          "0 1px 2px rgba(15,17,23,0.05), 0 14px 32px -8px rgba(15,17,23,0.12)",
      }}
    >
      <svg
        viewBox="0 0 720 380"
        className="block h-auto w-full"
        role="img"
        aria-label={label}
      >
        <defs>
          <radialGradient id="cs-paper-a" cx="18%" cy="14%" r="62%">
            <stop offset="0%" stopColor="#f6efdc" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f6efdc" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cs-paper-b" cx="85%" cy="90%" r="65%">
            <stop offset="0%" stopColor="#e6d9b3" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e6d9b3" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="cs-dots"
            x="0"
            y="0"
            width="13"
            height="13"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.9" fill="#2a2620" opacity="0.13" />
          </pattern>
          <filter id="cs-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.08 0" />
          </filter>
        </defs>
        <rect width="720" height="380" fill="#ebe2ca" />
        <rect width="720" height="380" fill="url(#cs-paper-a)" />
        <rect width="720" height="380" fill="url(#cs-paper-b)" />
        <rect width="720" height="380" fill="url(#cs-dots)" />
        <rect
          width="720"
          height="380"
          filter="url(#cs-grain)"
          style={{ mixBlendMode: "multiply" }}
        />
        {children}
      </svg>
    </div>
  );
}

function LanguageTaxCartoon({ title }: IllustrationProps) {
  return (
    <CartoonFrame label={`${title} — placeholder illustration of two speech bubbles of different sizes`}>
      {/* Big speech bubble — confident */}
      <g>
        <rect
          x="130"
          y="95"
          width="270"
          height="150"
          rx="28"
          ry="28"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="2.6"
        />
        <polygon
          points="192,245 200,285 230,245"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <text
          x="265"
          y="194"
          fontFamily="'Newsreader', Georgia, serif"
          fontSize="78"
          fontStyle="italic"
          fill="#0f1117"
          textAnchor="middle"
        >
          Aa
        </text>
      </g>

      {/* Small speech bubble — faded */}
      <g opacity="0.42">
        <rect
          x="450"
          y="170"
          width="140"
          height="90"
          rx="18"
          ry="18"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="1.8"
        />
        <polygon
          points="488,260 498,288 518,260"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <text
          x="520"
          y="228"
          fontFamily="'Newsreader', Georgia, serif"
          fontSize="42"
          fill="#0f1117"
          textAnchor="middle"
        >
          ??
        </text>
      </g>

      {/* A whisper of connecting thought between the two */}
      <g stroke="#0f1117" strokeWidth="1.3" strokeDasharray="2 6" fill="none" opacity="0.4">
        <path d="M 395 190 Q 425 170, 450 195" strokeLinecap="round" />
      </g>
    </CartoonFrame>
  );
}

function WorkingWithAiCartoon({ title }: IllustrationProps) {
  return (
    <CartoonFrame label={`${title} — placeholder illustration of a person exchanging work with a small machine`}>
      {/* Human silhouette — head + shoulders */}
      <g>
        <circle
          cx="220"
          cy="150"
          r="38"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="2.6"
        />
        <path
          d="M 158 290 Q 158 212, 220 212 Q 282 212, 282 290 Z"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Dot eyes */}
        <circle cx="208" cy="148" r="2.6" fill="#0f1117" />
        <circle cx="232" cy="148" r="2.6" fill="#0f1117" />
        {/* Small smile */}
        <path d="M 208 164 Q 220 172, 232 164" stroke="#0f1117" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* Exchange — a folded paper hovering in the middle */}
      <g>
        <polygon
          points="340,180 395,165 400,215 345,230"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="352" y1="188" x2="388" y2="178" stroke="#0f1117" strokeWidth="1.3" opacity="0.6" />
        <line x1="354" y1="200" x2="390" y2="190" stroke="#0f1117" strokeWidth="1.3" opacity="0.6" />
        <line x1="356" y1="212" x2="385" y2="203" stroke="#0f1117" strokeWidth="1.3" opacity="0.6" />
      </g>

      {/* Dashed arc — ideas flowing between them */}
      <g stroke="#0f1117" strokeWidth="1.6" strokeDasharray="3 7" fill="none" opacity="0.55">
        <path d="M 282 160 Q 330 120, 380 145" strokeLinecap="round" />
      </g>

      {/* Machine — a little box with a blinking eye */}
      <g>
        <rect
          x="460"
          y="130"
          width="150"
          height="130"
          rx="18"
          ry="18"
          fill="#f5f4f1"
          stroke="#0f1117"
          strokeWidth="2.6"
        />
        {/* Eye */}
        <circle cx="535" cy="180" r="22" fill="#0f1117" />
        <circle cx="543" cy="173" r="4" fill="#f5f4f1" />
        {/* Antenna */}
        <line x1="535" y1="130" x2="535" y2="108" stroke="#0f1117" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="535" cy="103" r="5" fill="#0f1117" />
        {/* Mouth indicator bar */}
        <rect x="505" y="225" width="60" height="5" rx="2" fill="#0f1117" opacity="0.6" />
      </g>
    </CartoonFrame>
  );
}

function CostStructureCartoon({ title }: IllustrationProps) {
  return (
    <CartoonFrame label={`${title} — placeholder illustration of a balance scale weighing coins against time`}>
      {/* Base */}
      <line x1="280" y1="320" x2="440" y2="320" stroke="#0f1117" strokeWidth="3" strokeLinecap="round" />
      {/* Pole */}
      <line x1="360" y1="320" x2="360" y2="100" stroke="#0f1117" strokeWidth="3" strokeLinecap="round" />
      {/* Pivot */}
      <circle cx="360" cy="98" r="6" fill="#0f1117" />

      {/* Beam — slight tilt toward coins */}
      <g transform="rotate(-4 360 110)">
        <line x1="200" y1="110" x2="520" y2="110" stroke="#0f1117" strokeWidth="2.6" strokeLinecap="round" />
        {/* Left chains */}
        <line x1="200" y1="110" x2="182" y2="185" stroke="#0f1117" strokeWidth="1.4" />
        <line x1="200" y1="110" x2="218" y2="185" stroke="#0f1117" strokeWidth="1.4" />
        {/* Right chains */}
        <line x1="520" y1="110" x2="502" y2="175" stroke="#0f1117" strokeWidth="1.4" />
        <line x1="520" y1="110" x2="538" y2="175" stroke="#0f1117" strokeWidth="1.4" />
        {/* Left pan */}
        <path d="M 150 185 Q 200 212, 250 185" fill="none" stroke="#0f1117" strokeWidth="2.6" strokeLinecap="round" />
        {/* Right pan */}
        <path d="M 470 175 Q 520 198, 570 175" fill="none" stroke="#0f1117" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Coin stack on left pan */}
      <g transform="translate(0, 6)">
        <ellipse cx="186" cy="190" rx="28" ry="7" fill="#f5f4f1" stroke="#0f1117" strokeWidth="1.6" />
        <ellipse cx="186" cy="178" rx="28" ry="7" fill="#f5f4f1" stroke="#0f1117" strokeWidth="1.6" />
        <ellipse cx="186" cy="166" rx="28" ry="7" fill="#f5f4f1" stroke="#0f1117" strokeWidth="1.6" />
        <text
          x="186"
          y="170"
          fontFamily="'Newsreader', Georgia, serif"
          fontSize="15"
          fontStyle="italic"
          fill="#0f1117"
          textAnchor="middle"
        >
          $
        </text>
      </g>

      {/* Clock on right pan */}
      <g transform="translate(530, 165)">
        <circle cx="0" cy="0" r="26" fill="#f5f4f1" stroke="#0f1117" strokeWidth="2" />
        <line x1="0" y1="0" x2="0" y2="-16" stroke="#0f1117" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="0" y1="0" x2="12" y2="5" stroke="#0f1117" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="0" cy="0" r="2" fill="#0f1117" />
        {/* hour marks */}
        <circle cx="0" cy="-22" r="1.2" fill="#0f1117" />
        <circle cx="22" cy="0" r="1.2" fill="#0f1117" />
        <circle cx="0" cy="22" r="1.2" fill="#0f1117" />
        <circle cx="-22" cy="0" r="1.2" fill="#0f1117" />
      </g>
    </CartoonFrame>
  );
}
