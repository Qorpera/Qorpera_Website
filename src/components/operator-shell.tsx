"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";

type L = { da: string; en: string };
type NavLeaf = { href: string } & L;
type NavGroup = { key: string; children: NavLeaf[] } & L;
type NavItem = NavLeaf | NavGroup;

const isGroup = (item: NavItem): item is NavGroup => "children" in item;

const NAV: NavItem[] = [
  { href: "/ai-check", da: "AI-Tjek", en: "AI Check" },
  {
    key: "product",
    da: "Produkt",
    en: "Product",
    children: [
      { href: "/platform", da: "Platformen", en: "Platform" },
      { href: "/use-cases", da: "Eksempler", en: "Use cases" },
    ],
  },
  {
    key: "learn",
    da: "Viden",
    en: "Learn",
    children: [
      { href: "/about", da: "Om", en: "About" },
      { href: "/blog", da: "Blog", en: "Blog" },
      { href: "/documents", da: "Dokumentation", en: "Documentation" },
    ],
  },
];

export function MarketingShell({ children }: { children: React.ReactNode }) {
  const { lang } = useLang();

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(236,232,222,0.85)] backdrop-blur-[20px]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            className="font-sans text-[20px] font-bold tracking-[-0.5px] text-[var(--ink)] no-underline"
          >
            Qorpera
          </Link>
          <nav className="hidden items-center gap-6 sm:flex">
            {NAV.map((item) =>
              isGroup(item) ? (
                <NavDropdown key={item.key} item={item} lang={lang} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-sans text-sm font-medium text-[var(--ink)] no-underline transition hover:opacity-70"
                >
                  {item[lang]}
                </Link>
              ),
            )}
            <a
              href="https://app.qorpera.com/register"
              className="font-sans text-sm font-medium text-[var(--ink)] no-underline transition hover:opacity-70"
            >
              {lang === "da" ? "Opret" : "Sign up"}
            </a>
            <a
              href="https://app.qorpera.com/login"
              className="rounded-lg bg-[var(--ink)] px-5 py-2 font-sans text-sm font-semibold text-white no-underline transition hover:bg-[var(--ink-soft)]"
            >
              {lang === "da" ? "Gå til platformen" : "Go to platform"}
            </a>
          </nav>
          <a
            href="https://app.qorpera.com/login"
            className="rounded-lg bg-[var(--ink)] px-4 py-2 font-sans text-sm font-semibold text-white no-underline sm:hidden"
          >
            {lang === "da" ? "Platform" : "Platform"}
          </a>
        </div>
      </header>
      <main className="pt-16">{children}</main>
    </div>
  );
}

function NavDropdown({ item, lang }: { item: NavGroup; lang: "da" | "en" }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };
  const scheduleOpen = () => {
    clear();
    timer.current = setTimeout(() => setOpen(true), 140);
  };
  const scheduleClose = () => {
    clear();
    timer.current = setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={scheduleOpen}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 font-sans text-sm font-medium text-[var(--ink)] transition hover:opacity-70"
      >
        {item[lang]}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M2 4l3 3 3-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full pt-3"
          onMouseEnter={clear}
          onMouseLeave={scheduleClose}
        >
          <div className="min-w-[200px] rounded-lg border border-[var(--border)] bg-[rgba(236,232,222,0.98)] p-2 shadow-[0_12px_28px_-16px_rgba(0,0,0,0.25)] backdrop-blur-[20px]">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 font-sans text-sm font-medium text-[var(--ink)] no-underline transition hover:bg-[var(--ink)]/5"
              >
                {child[lang]}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
