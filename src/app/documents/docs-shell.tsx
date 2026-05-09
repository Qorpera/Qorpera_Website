"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { DC } from "@/lib/docs-i18n";

/* ──────────────────────────────────────────────────────────────
   Docs shell — editorial register.

     • No tabs. The sidebar already lists every page; tabs duplicate.
     • Sidebar groups use the red kicker pattern ("#d25845", 2px
       tracking, 11px uppercase) so the chrome matches the rest of
       the marketing site rather than feeling like a generic doc site.
     • The active link takes a heavy ink rule on the left; inactive
       links use ink-soft with a quiet hover to ink.
     • Right-rail TOC echoes the same kicker treatment.
   ────────────────────────────────────────────────────────────── */

interface NavItem {
  slug: string;
  da: string;
  en: string;
}

interface NavGroup {
  da: string;
  en: string;
  items: NavItem[];
}

const DOCS_NAV: NavGroup[] = [
  {
    da: "Platform", en: "Platform",
    items: [
      { slug: "", da: "Overblik", en: "Overview" },
      { slug: "how-it-works", da: "Sådan virker det", en: "How it works" },
      { slug: "getting-started", da: "Kom i gang", en: "Getting started" },
      { slug: "the-wiki", da: "Vidensbasen", en: "The wiki" },
    ],
  },
  {
    da: "Drift", en: "Operations",
    items: [
      { slug: "situations", da: "Situationer", en: "Situations" },
      { slug: "reasoning-engine", da: "Ræsonneringsmotor", en: "Reasoning engine" },
      { slug: "trust-gradient", da: "Tillidsgradienten", en: "Trust gradient" },
      { slug: "projects", da: "Projekter", en: "Projects" },
      { slug: "system-jobs", da: "Systemjobs", en: "System jobs" },
    ],
  },
  {
    da: "Integrationer", en: "Integrations",
    items: [
      { slug: "connecting-tools", da: "Forbind værktøjer", en: "Connecting tools" },
      { slug: "google-workspace", da: "Google Workspace", en: "Google Workspace" },
      { slug: "microsoft-365", da: "Microsoft 365", en: "Microsoft 365" },
      { slug: "slack", da: "Slack", en: "Slack" },
      { slug: "hubspot", da: "HubSpot", en: "HubSpot" },
      { slug: "stripe", da: "Stripe", en: "Stripe" },
    ],
  },
  {
    da: "Governance", en: "Governance",
    items: [
      { slug: "policy-engine", da: "Politikmotor", en: "Policy engine" },
      { slug: "audit-trail", da: "Revisionsspor", en: "Audit trail" },
      { slug: "security-compliance", da: "Sikkerhed & compliance", en: "Security & compliance" },
    ],
  },
];

const ALL_NAV_ITEMS = DOCS_NAV.flatMap((g) => g.items);

function slugToHref(slug: string) {
  return slug === "" ? "/documents" : `/documents/${slug}`;
}

/* ── Auto TOC ─────────────────────────────────────────────────── */

function AutoTOC() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      const h2s = document.querySelectorAll("article h2[id]");
      const items = Array.from(h2s).map((h) => ({
        id: h.id,
        text: h.textContent || "",
      }));
      setHeadings(items);
      if (items.length > 0) setActiveId(items[0].id);
    }, 50);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (headings.length === 0) return;
    const ids = headings.map((h) => h.id);
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        for (const id of ids) {
          if (visible.has(id)) {
            setActiveId(id);
            break;
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    for (const { id } of headings) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="hidden w-[200px] shrink-0 xl:block">
      <nav className="sticky top-[88px] py-12 pr-4">
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[#d25845]">
          {DC["toc_heading"]?.[lang] ?? "On this page"}
        </p>
        <div className="space-y-0.5 border-l border-[var(--border)]">
          {headings.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`-ml-px block border-l-[2px] py-[4px] pl-3 font-sans text-[12.5px] leading-snug no-underline transition
                ${
                  activeId === item.id
                    ? "border-[var(--ink)] font-semibold text-[var(--ink)]"
                    : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
            >
              {item.text}
            </a>
          ))}
        </div>
      </nav>
    </aside>
  );
}

/* ── Nav footer (prev / next) ────────────────────────────────── */

function DocNavFooter() {
  const { lang } = useLang();
  const pathname = usePathname();
  const currentSlug =
    pathname === "/documents" ? "" : pathname.replace("/documents/", "");
  const idx = ALL_NAV_ITEMS.findIndex((item) => item.slug === currentSlug);

  const prev = idx > 0 ? ALL_NAV_ITEMS[idx - 1] : undefined;
  const next =
    idx >= 0 && idx < ALL_NAV_ITEMS.length - 1
      ? ALL_NAV_ITEMS[idx + 1]
      : undefined;

  if (!prev && !next) return null;

  return (
    <div className="mt-20 flex items-end justify-between gap-6 border-t border-[var(--ink)] pt-8 pb-20">
      {prev ? (
        <Link
          href={slugToHref(prev.slug)}
          className="group block max-w-[48%] no-underline"
        >
          <span className="block font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {lang === "da" ? "Forrige" : "Previous"}
          </span>
          <span className="mt-2 block font-serif text-[19px] italic leading-[1.3] text-[var(--ink)] decoration-[var(--ink)]/30 underline-offset-[4px] group-hover:underline">
            ← {prev[lang]}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={slugToHref(next.slug)}
          className="group block max-w-[48%] text-right no-underline"
        >
          <span className="block font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {DC["nav_next"]?.[lang] ?? "Next"}
          </span>
          <span className="mt-2 block font-serif text-[19px] italic leading-[1.3] text-[var(--ink)] decoration-[var(--ink)]/30 underline-offset-[4px] group-hover:underline">
            {next[lang]} →
          </span>
        </Link>
      ) : (
        <span />
      )}
    </div>
  );
}

/* ── Shell ────────────────────────────────────────────────────── */

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <DocsShellContent key={pathname} pathname={pathname}>
      {children}
    </DocsShellContent>
  );
}

function DocsShellContent({
  children,
  pathname,
}: {
  children: React.ReactNode;
  pathname: string;
}) {
  const { lang } = useLang();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (slug: string) => pathname === slugToHref(slug);

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Mobile toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ink)] text-white shadow-lg lg:hidden"
        aria-label="Toggle navigation"
      >
        <svg
          width="20"
          height="20"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          {sidebarOpen ? (
            <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      </button>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-40 h-[calc(100vh-64px)] w-[260px] shrink-0
          overflow-y-auto border-r border-[var(--border)] bg-[var(--surface)]
          px-6 py-10 transition-transform duration-200
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:sticky lg:top-16 lg:block lg:translate-x-0`}
      >
        <nav className="space-y-7">
          {DOCS_NAV.map((group) => (
            <div key={group.da}>
              <p className="mb-2.5 font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                {group[lang]}
              </p>
              <div className="space-y-px">
                {group.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={slugToHref(item.slug)}
                    className={`block border-l-[2px] py-[5px] pl-3 font-sans text-[13.5px] no-underline transition
                      ${
                        isActive(item.slug)
                          ? "border-[var(--ink)] font-semibold text-[var(--ink)]"
                          : "border-transparent text-[var(--ink-soft)] hover:border-[var(--ink)]/20 hover:text-[var(--ink)]"
                      }`}
                  >
                    {item[lang]}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 px-6 py-12 sm:px-10 lg:px-16">
        <article className="mx-auto max-w-[720px]">
          {children}
          <DocNavFooter />
        </article>
      </main>

      <AutoTOC />
    </div>
  );
}
