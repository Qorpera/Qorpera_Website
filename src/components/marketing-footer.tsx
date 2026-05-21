"use client";

import Link from "next/link";
import { useCallback } from "react";
import { useLang, type Lang } from "@/lib/lang-context";
import { SH } from "@/lib/shared-i18n";
import { QorperaLogo } from "@/components/qorpera-logo";

type L = { da: string; en: string };

interface FooterLink {
  href: string;
  da: string;
  en: string;
}

interface FooterColumn {
  title: L;
  links: FooterLink[];
}

const COLUMNS: FooterColumn[] = [
  {
    title: { da: "Produkt", en: "Product" },
    links: [
      { href: "/cloud", da: "Qorpera Cloud", en: "Qorpera Cloud" },
      { href: "/desktop", da: "Qorpera Desktop", en: "Qorpera Desktop" },
      { href: "/data-hosting", da: "Data & hosting", en: "Data & hosting" },
      { href: "/ai-check", da: "AI-Tjek", en: "AI Check" },
    ],
  },
  {
    title: { da: "Viden", en: "Learn" },
    links: [
      { href: "/learn/tutorials", da: "Tutorials", en: "Tutorials" },
      { href: "/learn/faq", da: "FAQ", en: "FAQ" },
      { href: "/research", da: "Research", en: "Research" },
      { href: "/news", da: "Nyheder", en: "News" },
      { href: "/use-cases", da: "Eksempler", en: "Use cases" },
      { href: "/ai-workforce-integration", da: "AI workforce integration", en: "AI workforce integration" },
      { href: "/company-context-for-ai", da: "Company context for AI", en: "Company context for AI" },
      { href: "/supervised-ai-execution", da: "Supervised AI execution", en: "Supervised AI execution" },
      { href: "/documents", da: "Dokumentation", en: "Documentation" },
      { href: "/about", da: "Om", en: "About" },
    ],
  },
  {
    title: { da: "Virksomhed", en: "Company" },
    links: [
      { href: "/contact", da: "Kontakt", en: "Contact" },
      { href: "/signup", da: "Privat beta", en: "Private beta" },
    ],
  },
  {
    title: { da: "Juridisk", en: "Legal" },
    links: [
      { href: "/privacy", da: "Privatlivspolitik", en: "Privacy Policy" },
      { href: "/terms", da: "Handelsbetingelser", en: "Terms of Service" },
    ],
  },
];

function Column({ column, lang }: { column: FooterColumn; lang: Lang }) {
  return (
    <div>
      <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]">
        {column.title[lang]}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {column.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-sans text-[14px] text-[var(--ink-soft)] no-underline transition hover:text-[var(--ink)]"
            >
              {link[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MarketingFooter() {
  const { lang } = useLang();
  const t = useCallback((key: string) => SH[key]?.[lang] ?? key, [lang]);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-warm)]">
      <div className="mx-auto w-full max-w-7xl px-6 pt-16 pb-10 lg:px-10">
        {/* ── Top: logo + columns ────────────────────────────── */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.2fr_repeat(4,1fr)] md:gap-8">
          {/* Logo + tagline */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block no-underline">
              <QorperaLogo width={48} />
            </Link>
            <p className="mt-5 max-w-[260px] font-sans text-[14px] leading-[1.5] text-[var(--ink-soft)]">
              {lang === "da"
                ? "AI, der faktisk arbejder inde i din virksomhed."
                : "AI that actually works inside your business."}
            </p>
          </div>

          {/* Columns */}
          {COLUMNS.map((col, i) => (
            <Column key={i} column={col} lang={lang} />
          ))}
        </div>

        {/* ── Bottom: copyright + meta ───────────────────────── */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-[12px] text-[var(--ink-muted)] md:flex-row md:items-center md:justify-between">
          <p className="font-sans">
            © {year} Qorpera ApS · {t("footer_location")} ·{" "}
            <a
              href="mailto:contact@qorpera.com"
              className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]"
            >
              contact@qorpera.com
            </a>
          </p>
          <p className="font-sans">{t("footer_data")}</p>
        </div>
      </div>
    </footer>
  );
}
