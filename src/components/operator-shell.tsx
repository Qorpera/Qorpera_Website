"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";

type L = { da: string; en: string };
type NavLeaf = { href: string } & L;
type NavSection = { key: string; children?: NavLeaf[]; href?: string } & L;
type NavGroup = { key: string; children: NavLeaf[]; sections?: NavSection[] } & L;
type NavItem = NavLeaf | NavGroup;

const isGroup = (item: NavItem): item is NavGroup => "children" in item;

const AI_ANALYSIS_LINK: NavLeaf = { href: "/ai-check", da: "Kør AI-analyse", en: "Run AI Analysis" };
const DATA_HOSTING_LINK: NavLeaf = { href: "/data-hosting", da: "Data & Hosting", en: "Data & Hosting" };

const NAV: NavItem[] = [
  AI_ANALYSIS_LINK,
  {
    key: "product",
    da: "Produkter",
    en: "Products",
    children: [
      { href: "/atlas", da: "Atlas", en: "Atlas" },
      { href: "/work", da: "Work", en: "Work" },
    ],
    sections: [
      {
        key: "explore",
        da: "",
        en: "",
        children: [
          { href: "/atlas", da: "Atlas", en: "Atlas" },
          { href: "/work", da: "Work", en: "Work" },
        ],
      },
    ],
  },
  {
    key: "learn",
    da: "Viden",
    en: "Learn",
    children: [
      { href: "/learn/tutorials", da: "Tutorials", en: "Tutorials" },
      { href: "/learn/faq", da: "FAQ", en: "FAQ" },
      { href: "/use-cases", da: "Eksempler", en: "Use cases" },
      { href: "/documents", da: "Dokumentation", en: "Documentation" },
      DATA_HOSTING_LINK,
      { href: "/about", da: "Om", en: "About" },
      { href: "/research", da: "Research", en: "Research" },
      { href: "/news", da: "Nyheder", en: "News" },
    ],
    sections: [
      {
        key: "resources",
        da: "Ressourcer",
        en: "Resources",
        children: [
          { href: "/learn/tutorials", da: "Tutorials", en: "Tutorials" },
          { href: "/learn/faq", da: "FAQ", en: "FAQ" },
          { href: "/use-cases", da: "Eksempler", en: "Use cases" },
          { href: "/documents", da: "Dokumentation", en: "Documentation" },
        ],
      },
      {
        key: "company",
        da: "Virksomhed",
        en: "Company",
        children: [
          DATA_HOSTING_LINK,
          { href: "/about", da: "Om", en: "About" },
          { href: "/research", da: "Research", en: "Research" },
          { href: "/news", da: "Nyheder", en: "News" },
        ],
      },
    ],
  },
];

const TRY_OPTIONS: NavLeaf[] = [
  { href: "/signup?product=qorpera-atlas", da: "Qorpera Atlas", en: "Qorpera Atlas" },
  { href: "/signup?product=qorpera-work", da: "Qorpera Work", en: "Qorpera Work" },
];

const STANDALONE_MOBILE_LINKS = [AI_ANALYSIS_LINK];
const TRY_MOBILE_SECTION_LABEL: L = { da: "Prøv Qorpera", en: "Try Qorpera" };

const menuPanelStyle = {
  animation: "qorperaMenuIn 170ms cubic-bezier(0.16, 1, 0.3, 1) both",
};

export function MarketingShell({ children }: { children: React.ReactNode }) {
  const { lang } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const isPhonePreview = new URLSearchParams(window.location.search).has("phonePreview");
    if (!isPhonePreview) {
      return;
    }

    document.documentElement.classList.add("phone-preview-scrollbars");
    document.body.classList.add("phone-preview-scrollbars");

    return () => {
      document.documentElement.classList.remove("phone-preview-scrollbars");
      document.body.classList.remove("phone-preview-scrollbars");
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const mediaQuery = window.matchMedia("(min-width: 640px)");
    const closeOnDesktop = () => {
      if (mediaQuery.matches) {
        setMobileOpen(false);
      }
    };

    closeOnDesktop();
    mediaQuery.addEventListener("change", closeOnDesktop);
    return () => mediaQuery.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen">
      <style>{`
        @keyframes qorperaMenuIn {
          from {
            opacity: 0;
            transform: translateY(-6px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

      `}</style>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(251,250,247,0.85)] backdrop-blur-[20px]">
        <div className="mx-auto flex h-16 max-w-[1290px] items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            className="font-sans text-[19px] font-black leading-none tracking-[-0.03em] text-[var(--ink)] no-underline"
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
                  className="font-sans text-sm font-medium text-[var(--ink)] no-underline underline-offset-[4px] transition hover:underline hover:opacity-70"
                >
                  {item[lang]}
                </Link>
              ),
            )}
            <TryQorperaMenu lang={lang} />
          </nav>
          <button
            ref={mobileButtonRef}
            type="button"
            aria-label="Open navigation"
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            className="grid h-10 w-10 place-items-center border border-[var(--ink)]/15 bg-white/70 sm:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <span className="grid w-5 gap-1" aria-hidden="true">
              <span className="h-0.5 bg-[var(--ink)]" />
              <span className="h-0.5 bg-[var(--ink)]" />
              <span className="h-0.5 bg-[var(--ink)]" />
            </span>
          </button>
        </div>
      </header>
      {mobileOpen ? (
        <MobileNav
          lang={lang}
          onClose={() => setMobileOpen(false)}
          returnFocusRef={mobileButtonRef}
        />
      ) : null}
      <main className="pt-16">{children}</main>
    </div>
  );
}

function MobileNav({
  lang,
  onClose,
  returnFocusRef,
}: {
  lang: "da" | "en";
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [openSubcategory, setOpenSubcategory] = useState<string | null>(null);

  useEffect(() => {
    const returnFocusElement = returnFocusRef.current;
    closeButtonRef.current?.focus();

    return () => {
      returnFocusElement?.focus();
    };
  }, [returnFocusRef]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") {
      return;
    }

    const panel = panelRef.current;
    if (!panel) {
      return;
    }

    const focusableElements = Array.from(
      panel.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])",
      ),
    );
    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-[rgba(15,17,23,0.28)] backdrop-blur-[2px] sm:hidden" onClick={onClose}>
      <div
        ref={panelRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="absolute inset-x-0 top-0 flex max-h-screen flex-col overflow-hidden border-b border-[var(--ink)]/12 bg-[rgba(251,250,247,0.94)] p-5 shadow-[0_30px_70px_-34px_rgba(15,17,23,0.65)]"
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <Link
            href="/"
            className="font-sans text-[19px] font-black leading-none tracking-[-0.03em] text-[var(--ink)] no-underline"
            onClick={onClose}
          >
            Qorpera
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close navigation"
            className="grid h-10 w-10 place-items-center border border-[var(--ink)]/15 bg-white"
            onClick={onClose}
          >
            <span className="text-2xl leading-none" aria-hidden="true">x</span>
          </button>
        </div>

        <nav className="mobile-nav-scroll grid min-h-0 w-full max-w-full gap-3 overflow-y-auto overflow-x-hidden py-3" aria-label="Mobile navigation">
          {STANDALONE_MOBILE_LINKS.map((item) => (
            <MobileNavLink key={item.href} item={item} lang={lang} onClose={onClose} standalone />
          ))}

          {NAV.filter(isGroup).map((item) => (
            <MobileNavCategory
              key={item.key}
              categoryKey={item.key}
              title={item[lang]}
              isOpen={openCategory === item.key}
              onToggle={() => setOpenCategory((current) => (current === item.key ? null : item.key))}
            >
              {item.sections ? (
                item.key === "learn" ? (
                  <div className="grid gap-2">
                    {item.sections.map((section) => (
                      <MobileNavSubcategory
                        key={section.key}
                        subcategoryKey={section.key}
                        title={section[lang]}
                        isOpen={openSubcategory === section.key}
                        onToggle={() => setOpenSubcategory((current) => (current === section.key ? null : section.key))}
                      >
                        {section.children?.map((child) => (
                          <MobileNavLink key={child.href} item={child} lang={lang} onClose={onClose} />
                        ))}
                      </MobileNavSubcategory>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {item.sections.map((section) => (
                      <div
                        key={section.key}
                        className="grid gap-1 border-t border-[var(--border)]/70 pt-2 first:border-t-0 first:pt-0"
                      >
                        {section.href ? (
                          <MobileNavLink
                            item={{ href: section.href, da: section.da, en: section.en }}
                            lang={lang}
                            onClose={onClose}
                            variant="section"
                          />
                        ) : section[lang] ? (
                          <p className="px-1 font-sans text-[12px] font-bold uppercase tracking-[1.3px] text-[var(--ink-muted)]">
                            {section[lang]}
                          </p>
                        ) : null}
                        {section.children?.map((child) => (
                          <MobileNavLink key={child.href} item={child} lang={lang} onClose={onClose} />
                        ))}
                      </div>
                    ))}
                  </div>
                )
              ) : (
                item.children.map((child) => (
                  <MobileNavLink key={child.href} item={child} lang={lang} onClose={onClose} />
                ))
              )}
            </MobileNavCategory>
          ))}

          <MobileNavCategory
            categoryKey="try"
            title={TRY_MOBILE_SECTION_LABEL[lang]}
            isOpen={openCategory === "try"}
            onToggle={() => setOpenCategory((current) => (current === "try" ? null : "try"))}
          >
            {TRY_OPTIONS.map((item) => (
              <MobileNavLink key={item.href} item={item} lang={lang} onClose={onClose} />
            ))}
          </MobileNavCategory>
        </nav>
      </div>
    </div>
  );
}

function MobileNavCategory({
  categoryKey,
  title,
  isOpen,
  onToggle,
  children,
}: {
  categoryKey: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="grid min-w-0 gap-2">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`mobile-nav-category-${categoryKey}`}
        className="flex min-h-10 w-full min-w-0 max-w-full items-center justify-between border-b border-[var(--ink)]/15 bg-transparent py-1.5 font-sans text-[13px] font-black uppercase tracking-[1.6px] text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        onClick={onToggle}
      >
        <span className="min-w-0 truncate">{title}</span>
        <span className={`text-[18px] leading-none text-[var(--ink-muted)] transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">
          +
        </span>
      </button>
      {isOpen ? (
        <div id={`mobile-nav-category-${categoryKey}`} className="grid gap-1">
          {children}
        </div>
      ) : null}
    </section>
  );
}

function MobileNavSubcategory({
  subcategoryKey,
  title,
  isOpen,
  onToggle,
  children,
}: {
  subcategoryKey: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="grid min-w-0 gap-1 border-t border-[var(--border)]/70 pt-1.5 first:border-t-0 first:pt-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`mobile-nav-subcategory-${subcategoryKey}`}
        className="flex min-h-10 w-full min-w-0 max-w-full items-center justify-between bg-transparent px-1 py-1.5 font-sans text-[12px] font-bold uppercase tracking-[1.3px] text-[var(--ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        onClick={onToggle}
      >
        <span className="min-w-0 truncate">{title}</span>
        <span className={`text-[17px] leading-none transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">
          +
        </span>
      </button>
      {isOpen ? (
        <div id={`mobile-nav-subcategory-${subcategoryKey}`} className="grid gap-1">
          {children}
        </div>
      ) : null}
    </section>
  );
}

function MobileNavLink({
  item,
  lang,
  onClose,
  variant = "default",
  standalone = false,
}: {
  item: NavLeaf;
  lang: "da" | "en";
  onClose: () => void;
  variant?: "default" | "section";
  standalone?: boolean;
}) {
  return (
    <Link
      href={item.href}
      className={`flex min-h-10 w-full min-w-0 max-w-full items-center justify-between gap-4 border-b border-[var(--border)]/70 py-1.5 font-sans leading-tight text-[var(--ink)] no-underline ${
        standalone
          ? "text-[18px] font-semibold"
          : variant === "section"
          ? "text-[15px] font-bold uppercase tracking-[1px] text-[var(--ink-muted)]"
          : "text-[18px] font-semibold"
      }`}
      onClick={onClose}
    >
      <span className="min-w-0 truncate">{item[lang]}</span>
      <span className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true">-&gt;</span>
    </Link>
  );
}

function TryQorperaMenu({ lang }: { lang: "da" | "en" }) {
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
    timer.current = setTimeout(() => setOpen(true), 120);
  };
  const scheduleClose = () => {
    clear();
    timer.current = setTimeout(() => setOpen(false), 180);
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
        className="flex h-[34px] w-[154px] items-center justify-between overflow-hidden rounded-lg bg-[var(--ink)] pl-4 font-sans text-sm font-semibold leading-5 text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset] transition hover:bg-[var(--ink-soft)]"
      >
        <span>Try Qorpera</span>
        <span className="flex h-full w-10 items-center justify-center border-l border-white/15">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            aria-hidden="true"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path
              d="M3 4.5 6 7.5 9 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full pt-3"
          onMouseEnter={clear}
          onMouseLeave={scheduleClose}
        >
          <div
            className="w-[248px] origin-top-right rounded-2xl bg-[rgba(251,250,247,0.98)] px-6 py-5 shadow-[0_24px_60px_-28px_rgba(15,17,23,0.45)] ring-1 ring-[var(--ink)]/5 backdrop-blur-[20px] will-change-transform"
            style={menuPanelStyle}
          >
            <p className="mb-2 font-sans text-[13px] font-semibold text-[var(--ink-muted)]">
              Products
            </p>
            {TRY_OPTIONS.map((option) => (
              <Link
                key={option.href}
                href={option.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-1.5 text-[18px] leading-6 text-[var(--ink)] no-underline transition hover:underline"
              >
                <span>{option[lang]}</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  aria-hidden="true"
                  className="ml-5 text-[var(--ink-muted)]"
                >
                  <path
                    d="M4.2 2.2h6.6v6.6M10.8 2.2 2.2 10.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      )}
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
        className="flex items-center gap-1 font-sans text-sm font-medium text-[var(--ink)] underline-offset-[4px] transition hover:underline hover:opacity-70"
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
          className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 ${
            item.sections ? "w-[320px] max-w-[calc(100vw-3rem)]" : ""
          }`}
          onMouseEnter={clear}
          onMouseLeave={scheduleClose}
        >
          <div
            className={`origin-top rounded-2xl bg-[rgba(251,250,247,0.98)] px-6 py-5 shadow-[0_24px_60px_-28px_rgba(15,17,23,0.45)] ring-1 ring-[var(--ink)]/5 backdrop-blur-[20px] will-change-transform ${
              item.sections ? "w-full" : "w-[248px]"
            }`}
            style={menuPanelStyle}
          >
            {item.sections ? (
              <div className="space-y-4">
                {item.sections.map((section) => (
                  <div
                    key={section.key}
                    className="border-t border-[var(--ink)]/10 pt-4 first:border-t-0 first:pt-0"
                  >
                    {section.href ? (
                      <Link
                        href={section.href}
                        role="menuitem"
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between font-sans text-[13px] font-semibold text-[var(--ink-muted)] no-underline transition hover:text-[var(--ink)] ${
                          section.children?.length ? "mb-2" : ""
                        }`}
                      >
                        <span>{section[lang]}</span>
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 13 13"
                          aria-hidden="true"
                          className="ml-4 shrink-0"
                        >
                          <path
                            d="M4.2 2.2h6.6v6.6M10.8 2.2 2.2 10.8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    ) : section[lang] ? (
                      <p className="mb-2 font-sans text-[13px] font-semibold text-[var(--ink-muted)]">
                        {section[lang]}
                      </p>
                    ) : null}
                    {section.children?.map((child) => (
                      <MenuLink
                        key={child.href}
                        item={child}
                        lang={lang}
                        onClick={() => setOpen(false)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <>
                <p className="mb-2 font-sans text-[13px] font-semibold text-[var(--ink-muted)]">
                  {item[lang]}
                </p>
                {item.children.map((child) => (
                  <MenuLink key={child.href} item={child} lang={lang} onClick={() => setOpen(false)} />
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function MenuLink({
  item,
  lang,
  onClick,
}: {
  item: NavLeaf;
  lang: "da" | "en";
  onClick: () => void;
}) {
  return (
    <Link
      href={item.href}
      role="menuitem"
      onClick={onClick}
      className="flex items-center justify-between py-1.5 text-[18px] leading-6 text-[var(--ink)] no-underline transition hover:underline"
    >
      <span>{item[lang]}</span>
      <svg
        width="13"
        height="13"
        viewBox="0 0 13 13"
        aria-hidden="true"
        className="ml-5 shrink-0 text-[var(--ink-muted)]"
      >
        <path
          d="M4.2 2.2h6.6v6.6M10.8 2.2 2.2 10.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
