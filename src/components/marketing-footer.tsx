export function MarketingFooter() {
  return (
    <footer className="border-t border-[var(--border)] py-10 text-center font-sans text-[13px] leading-relaxed text-[var(--ink-muted)]">
      <p>
        Qorpera ApS · CVR: 44 XX XX XX ·{" "}
        <a href="mailto:jonas@qorpera.com" className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
          jonas@qorpera.com
        </a>
      </p>
      <p className="mt-1">
        Data opbevares i EU (Frankfurt) · Krypteret med AES-256-GCM
      </p>
      <p className="mt-1">
        København, Danmark ·{" "}
        <a href="/privacy" className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
          Privatlivspolitik
        </a>
        {" · "}
        <a href="/terms" className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
          Handelsbetingelser
        </a>
      </p>
    </footer>
  );
}
