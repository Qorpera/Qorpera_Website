"use client";

import Link from "next/link";
import { QorperaLogo } from "./qorpera-logo";
import { LangToggle } from "./lang-toggle";
import { useLang } from "@/lib/lang-context";

const NAV_LINKS: { href: string; da: string; en: string }[] = [
  { href: "/ai-check", da: "AI-Tjek", en: "AI Check" },
  { href: "/about", da: "Om", en: "About" },
  { href: "/use-cases", da: "Eksempler", en: "Use cases" },
  { href: "/platform", da: "Platformen", en: "Platform" },
  { href: "/documents", da: "Dokumentation", en: "Documentation" },
];

export function MarketingShell({ children }: { children: React.ReactNode }) {
  const { lang } = useLang();

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[rgba(250,250,250,0.85)] backdrop-blur-[20px]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-center gap-2 font-sans text-[20px] font-bold tracking-[-0.5px] text-[var(--ink)] no-underline">
            <QorperaLogo width={48} height={48} color="var(--ink)" />
            Qorpera
          </Link>
          <nav className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hidden font-sans text-sm font-medium text-[var(--ink-muted)] no-underline transition hover:text-[var(--ink)] sm:block"
              >
                {link[lang]}
              </Link>
            ))}
            <LangToggle />
            <a
              href="https://app.qorpera.com/login"
              className="hidden font-sans text-sm font-medium text-[var(--ink-muted)] no-underline transition hover:text-[var(--ink)] sm:block"
            >
              {lang === "da" ? "Log ind" : "Log in"}
            </a>
            <a
              href="https://app.qorpera.com/register"
              className="rounded-lg bg-[var(--ink)] px-5 py-2 font-sans text-sm font-semibold text-white no-underline transition hover:bg-[var(--ink-soft)]"
            >
              {lang === "da" ? "Prøv gratis" : "Try free"}
            </a>
          </nav>
        </div>
      </header>
      <main className="pt-16">{children}</main>
    </div>
  );
}
