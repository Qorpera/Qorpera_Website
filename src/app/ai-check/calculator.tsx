"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";
import { WS } from "@/lib/wiki-sample-i18n";
import {
  ROLES,
  ROLE_MAP,
  TEMPLATES,
  TOOLS,
  UI,
  getIndustryAvgScore,
  TIERS,
  getTier,
  CATEGORY_ANCHORS,
  type TierKey,
} from "@/lib/calculator-data";
import { useLang } from "@/lib/lang-context";
import { Turnstile } from "@/components/turnstile";

/* ──────────────────────────────────────────────────────────────
   AI-Tjek — the flagship conversion experience.

   Editorial register: warm paper, DM Sans + Newsreader, red kickers,
   ink primary buttons. Functional behavior preserved — 3-step wizard,
   validation, email gate with Turnstile, narrative API, PDF.
   ────────────────────────────────────────────────────────────── */

type AnalysisMode = "" | "company" | "team" | "self";

interface CompanyRole {
  id: string;
  count: number;
}

interface ReportRow {
  name: string;
  count: number;
  score: number;
  tier: TierKey;
  cat: string;
}

/* ── Design tokens ─────────────────────────────────────────── */

const KICKER_RED = "#d25845";

const inputClass =
  "w-full rounded-[10px] border border-[var(--border)] bg-white px-4 py-3 font-sans text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] hover:border-[var(--ink)]/25 focus:border-[var(--ink)] focus:outline-none focus:shadow-[0_0_0_3px_rgba(15,17,23,0.08)] transition";

/* Custom dropdown trigger — matches the input chrome but we control the
   panel ourselves (see FancySelect) so the popup can be editorialised:
   rounded corners, inline chevron, hover states on options. Native
   <select> panels are OS-chrome and can't be styled across browsers. */
const selectBtnClass = [
  "flex w-full items-center justify-between gap-3",
  "rounded-[10px] border border-[var(--border)] bg-white",
  "px-4 py-3",
  "font-sans text-[15px] font-medium text-[var(--ink)]",
  "cursor-pointer text-left",
  "hover:border-[var(--ink)]/25 hover:bg-[var(--surface-warm)]",
  "focus:border-[var(--ink)] focus:outline-none focus:shadow-[0_0_0_3px_rgba(15,17,23,0.08)]",
  "transition",
].join(" ");

const errBorder = "!border-[#ef4444]";

const primaryBtn =
  "inline-flex items-center justify-center rounded-[10px] bg-[var(--ink)] px-7 py-3 font-sans text-[15px] font-semibold text-white transition hover:bg-[var(--ink-soft)]";

const secondaryBtn =
  "inline-flex items-center justify-center rounded-[10px] border border-[var(--border)] bg-transparent px-6 py-3 font-sans text-[14px] font-medium text-[var(--ink-soft)] transition hover:border-[var(--ink)]/30 hover:text-[var(--ink)]";

const labelClass =
  "mb-2 block font-sans text-[11.5px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]";

const labelErrClass =
  "mb-2 block font-sans text-[11.5px] font-semibold uppercase tracking-[2px] text-[#ef4444]";

function hexToRgb(hex: string) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

/* Brand marks for the provider-picker buttons. Inline SVGs so they render
   reliably without any image loading step. Sized to sit cleanly next to
   the button label. */
function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#fff" d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#fff" fillOpacity="0.85" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.32A9 9 0 0 0 9 18z" />
      <path fill="#fff" fillOpacity="0.7" d="M3.97 10.72a5.41 5.41 0 0 1 0-3.44V4.96H.96a9 9 0 0 0 0 8.08l3.01-2.32z" />
      <path fill="#fff" fillOpacity="0.55" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.96l3.01 2.32C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

function MicrosoftMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 23 23" aria-hidden="true">
      <path fill="currentColor" d="M1 1h10v10H1z" fillOpacity="0.85" />
      <path fill="currentColor" d="M12 1h10v10H12z" fillOpacity="0.65" />
      <path fill="currentColor" d="M1 12h10v10H1z" fillOpacity="0.65" />
      <path fill="currentColor" d="M12 12h10v10H12z" fillOpacity="0.85" />
    </svg>
  );
}

/* Render *word* as Newsreader serif italic emphasis — matches the
   landing-page renderEmphasis pattern. */
function renderEmphasis(input: string) {
  return input.split(/(\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <span key={i} className="font-serif font-normal italic tracking-[-0.02em]">
          {part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
}

/* ── Fancy select (hover/click-open combobox) ───────────────── */

interface FancyOption {
  value: string;
  label: string;
  hint?: string;
}

function FancySelect({
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  options: FancyOption[];
  placeholder: string;
  error?: boolean;
}) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const closePanel = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!open) return;
    // Focus the search input shortly after mount; scroll the selected option into view.
    const t = setTimeout(() => {
      searchRef.current?.focus();
      if (panelRef.current && value) {
        const el = panelRef.current.querySelector<HTMLElement>(`[data-value="${CSS.escape(value)}"]`);
        el?.scrollIntoView({ block: "nearest" });
      }
    }, 10);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    const onMouse = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        closePanel();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onMouse);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onMouse);
    };
  }, [open, value]);

  const selected = options.find((o) => o.value === value);
  const selectedLabel = selected?.label ?? placeholder;

  const q = query.trim().toLowerCase();
  const filteredOptions = q
    ? options.filter((o) =>
        o.label.toLowerCase().includes(q) || (o.hint?.toLowerCase().includes(q) ?? false)
      )
    : options;

  const searchPlaceholder = lang === "da" ? "Søg..." : "Search...";
  const noResults = lang === "da" ? "Ingen resultater for" : "No matches for";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => (open ? closePanel() : setOpen(true))}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`
          ${selectBtnClass}
          ${error ? "!border-[#ef4444]" : ""}
          ${open ? "!border-[var(--ink)] !shadow-[0_0_0_3px_rgba(15,17,23,0.08)]" : ""}
        `}
      >
        <span className={!selected ? "text-[var(--ink-muted)]" : ""}>
          {selectedLabel}
        </span>
        <svg
          width="14" height="14" viewBox="0 0 20 20"
          fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round"
          className={`shrink-0 text-[var(--ink)] transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>

      {open && (
        <div
          ref={panelRef}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-[360px] overflow-y-auto rounded-2xl border border-[var(--border)] bg-white shadow-[0_12px_28px_-12px_rgba(15,17,23,0.25),0_2px_4px_rgba(15,17,23,0.04)] animate-[fadeCalcIn_0.15s_ease]"
        >
          {/* Sticky search bar */}
          <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-[var(--border)] bg-white px-4 py-2.5">
            <svg
              width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round"
              className="shrink-0 text-[var(--ink-muted)]"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full border-none bg-transparent font-sans text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
            />
          </div>

          <div role="listbox" className="py-2">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 font-serif text-[14px] italic text-[var(--ink-muted)]">
                {noResults} &ldquo;{query}&rdquo;
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const active = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    data-value={opt.value}
                    role="option"
                    aria-selected={active}
                    onClick={() => { onChange(opt.value); closePanel(); }}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left font-sans text-[14.5px] transition
                      ${active
                        ? "bg-[var(--surface-warm)] font-semibold text-[var(--ink)]"
                        : "text-[var(--ink-soft)] hover:bg-[var(--surface-warm)] hover:text-[var(--ink)]"}`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {opt.hint && (
                      <span className="shrink-0 font-sans text-[11.5px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
                        {opt.hint}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Work-email guard ────────────────────────────────────── */

/* Google and Microsoft require OAuth apps to be verified for sensitive
   scopes to work with personal consumer accounts. Ours isn't verified yet,
   so personal-domain emails either block at the provider consent screen
   (Microsoft) or show a scary "unverified app" warning and often fail
   (Google). We catch it upfront with a friendly nudge. */

const PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com", "googlemail.com",
  "yahoo.com", "yahoo.co.uk", "yahoo.dk", "ymail.com",
  "hotmail.com", "hotmail.dk", "hotmail.co.uk",
  "outlook.com", "outlook.dk",
  "live.com", "live.dk", "msn.com",
  "icloud.com", "me.com", "mac.com",
  "protonmail.com", "proton.me",
  "aol.com", "mail.com",
  "gmx.com", "gmx.de", "gmx.net",
  "yandex.com", "yandex.ru",
  "zoho.com", "fastmail.com",
  "tutanota.com", "tuta.com",
  "web.de", "t-online.de", "freenet.de",
  "free.fr", "orange.fr", "laposte.net",
  "pm.me",
]);

function isPersonalEmailDomain(email: string): boolean {
  const at = email.lastIndexOf("@");
  if (at < 0) return false;
  const domain = email.slice(at + 1).trim().toLowerCase();
  return PERSONAL_EMAIL_DOMAINS.has(domain);
}

/* ── OAuth error banner ──────────────────────────────────── */

const OAUTH_ERROR_MESSAGES: Record<
  string,
  { da: string; en: string }
> = {
  access_denied: {
    da: "Google-forbindelsen blev afbrudt. Ingen data blev hentet.",
    en: "The Google connection was cancelled. No data was pulled.",
  },
  no_job: {
    da: "Din session udløb, før vi kunne starte analysen. Prøv igen — det tager 30 sekunder.",
    en: "Your session expired before we could start the analysis. Give it another go — takes 30 seconds.",
  },
  bad_state: {
    da: "Vi kunne ikke bekræfte forbindelsen sikkert. Prøv igen. Kontakt os, hvis det gentager sig.",
    en: "We couldn't verify the connection securely. Try again. Reach out if it keeps happening.",
  },
  missing_params: {
    da: "Google vendte tilbage med ufuldstændige data. Prøv igen, eller skift browser.",
    en: "Google returned incomplete data. Try again, or switch browsers.",
  },
};

function OauthErrorBanner({
  code,
  lang,
  onDismiss,
}: {
  code: string;
  lang: "da" | "en";
  onDismiss: () => void;
}) {
  const known = OAUTH_ERROR_MESSAGES[code];
  const message = known
    ? known[lang]
    : lang === "da"
      ? `Der opstod en fejl ved Google-forbindelsen (${code}). Prøv igen, eller skriv til contact@qorpera.com.`
      : `Something went wrong with the Google connection (${code}). Try again, or reach out at contact@qorpera.com.`;

  return (
    <div className="mb-8 flex items-start gap-4 rounded-xl border border-[#d25845]/40 bg-[#d25845]/[0.06] px-5 py-4">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d25845] font-sans text-[11px] font-bold text-white">
        !
      </span>
      <div className="flex-1">
        <p className="font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
          {lang === "da" ? "Forbindelsen mislykkedes" : "Connection failed"}
        </p>
        <p className="mt-1 font-serif text-[15px] leading-[1.55] text-[var(--ink)]">
          {message}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 cursor-pointer font-sans text-[13px] font-semibold text-[var(--ink-soft)] transition hover:text-[var(--ink)]"
        aria-label={lang === "da" ? "Luk" : "Dismiss"}
      >
        ×
      </button>
    </div>
  );
}

/* ── Component ────────────────────────────────────────────── */

export function Calculator() {
  const { lang } = useLang();
  const [mode, setMode] = useState<AnalysisMode>("");
  const [step, setStep] = useState(0);

  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [empCount, setEmpCount] = useState("");
  const [selfRoleId, setSelfRoleId] = useState("");

  const [companyRoles, setCompanyRoles] = useState<CompanyRole[]>([]);
  const [addRoleId, setAddRoleId] = useState("");

  // Contact email is collected up-front in Step 0 alongside the other fields.
  // The old "email gate" mid-report pattern was confusing: silent button
  // failures and users expecting to be asked before the analysis ran.
  const [contactEmail, setContactEmail] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [llmNarrative, setLlmNarrative] = useState<string | null>(null);
  const [narrativeLoading, setNarrativeLoading] = useState(false);

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeSteps, setAnalyzeSteps] = useState<boolean[]>([false, false, false, false, false]);
  const [reportReady, setReportReady] = useState(false);

  const [wsLoading, setWsLoading] = useState(false);
  const [wsError, setWsError] = useState<string | null>(null);
  const [wsTurnstileToken, setWsTurnstileToken] = useState<string | null>(null);
  const [wsTurnstileReset, setWsTurnstileReset] = useState(0);
  const [oauthError, setOauthError] = useState<string | null>(null);
  const router = useRouter();

  // OAuth callbacks from /api/wiki-sample/callback redirect here with an
  // ?oauth_error=... query string when anything goes wrong (state mismatch,
  // missing job, access denied by the user, etc.). Surface it as a banner
  // and clean the URL so a refresh doesn't re-trigger it.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const err = params.get("oauth_error");
    if (!err) return;
    setOauthError(err);
    params.delete("oauth_error");
    const qs = params.toString();
    const clean = window.location.pathname + (qs ? `?${qs}` : "");
    window.history.replaceState(null, "", clean);
  }, []);

  const ws = useCallback((key: string) => WS[key]?.[lang] ?? key, [lang]);

  const t = useCallback((key: string) => UI[key]?.[lang] ?? key, [lang]);

  // Lead capture + narrative generation fire once when the report is ready.
  // Using an effect keyed to `reportReady` (not a direct call from goStep(2))
  // so derived values like weightedScore and reportRows are stable — this
  // matters in self mode where companyRoles was just set synchronously.
  const leadFiredRef = useRef(false);
  useEffect(() => {
    if (!reportReady || leadFiredRef.current) return;
    leadFiredRef.current = true;
    submitLead();
    // submitLead reads many component-scoped values; not including them in
    // the dep array is intentional — we fire exactly once per report cycle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reportReady]);

  /* ── Navigation ────────────────────────────────────────── */

  /**
   * Shared Step-0 validation. Email + Turnstile are required on every mode
   * because the report is emailed out and we want the lead captured before
   * we spend Haiku / Opus on an analysis.
   */
  function validateContact(errs: Record<string, boolean>): boolean {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmed = contactEmail.trim();
    if (!emailRe.test(trimmed)) errs.email = true;
    else if (isPersonalEmailDomain(trimmed)) errs.emailPersonal = true;
    if (!turnstileToken) errs.turnstile = true;
    return Object.keys(errs).length === 0;
  }

  // Live flag so we can show a gentle warning under the input the moment
  // a personal domain is entered (before the user clicks Next / Connect).
  const emailIsPersonal = (() => {
    const trimmed = contactEmail.trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRe.test(trimmed) && isPersonalEmailDomain(trimmed);
  })();

  /** Fire the lead capture + narrative generation the moment analysis starts. */
  function submitLead() {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(contactEmail.trim()) || !turnstileToken) return;
    fetch("/api/calculator-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: contactEmail.trim(),
        companyName: companyName.trim(),
        industry,
        employeeCount: parseInt(empCount) || 0,
        weightedScore: Math.round(weightedScore * 10) / 10,
        highCriticalCount,
        totalRoleCategories: reportRows.length,
        lang,
        turnstileToken,
      }),
    }).catch(() => {});

    setNarrativeLoading(true);
    fetch("/api/generate-narrative", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName: companyName.trim(),
        industry,
        lang,
        reportRows: reportRows.map((r) => ({
          name: r.name,
          count: r.count,
          tier: r.tier,
        })),
        highCriticalCount,
        totalRoleCategories: reportRows.length,
        weightedScore,
        industryAvg,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.narrative) setLlmNarrative(data.narrative);
      })
      .catch(() => {})
      .finally(() => setNarrativeLoading(false));
  }

  function goStep(n: number) {
    if (n === 1) {
      const errs: Record<string, boolean> = {};
      if (mode === "company" && !companyName.trim()) errs.name = true;
      if (!industry) errs.industry = true;
      if (!empCount || parseInt(empCount) < 1) errs.employees = true;
      validateContact(errs);
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;
      // Team mode has no name input — default so the report has something to render.
      if (mode === "team" && !companyName.trim()) {
        setCompanyName(lang === "da" ? "Jeres team" : "Your team");
      }
      loadTemplate(industry, parseInt(empCount));
    }
    if (n === 2) {
      if (mode === "self") {
        const errs: Record<string, boolean> = {};
        if (!selfRoleId) errs.selfRole = true;
        if (!industry) errs.industry = true;
        validateContact(errs);
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;
        const roleLabel = ROLE_MAP[selfRoleId]?.name[lang] ?? "";
        setCompanyName(roleLabel);
        setCompanyRoles([{ id: selfRoleId, count: 1 }]);
        setEmpCount("1");
      }
      // Drop into the opt-in choice screen. runAnalysis fires only when the
      // user skips the personalized deep-dive — rendered as phase="choice"
      // when !analyzing && !reportReady.
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pickMode(m: AnalysisMode) {
    setMode(m);
    setErrors({});
    setStep(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetToModePicker() {
    setMode("");
    setStep(0);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function loadTemplate(ind: string, totalEmp: number) {
    const tmpl = TEMPLATES[ind];
    if (!tmpl) return;
    const tmplTotal = tmpl.roles.reduce((s, r) => s + r.c, 0);
    const scale = totalEmp / tmplTotal;
    setCompanyRoles(
      tmpl.roles.filter((r) => ROLE_MAP[r.id]).map((r) => ({
        id: r.id,
        count: Math.max(1, Math.round(r.c * scale)),
      }))
    );
  }

  function updateCount(i: number, v: string) {
    setCompanyRoles((prev) => prev.map((r, idx) => idx === i ? { ...r, count: Math.max(0, parseInt(v) || 0) } : r));
  }

  function removeRole(i: number) {
    setCompanyRoles((prev) => prev.filter((_, idx) => idx !== i));
  }

  function addRole() {
    if (!addRoleId) return;
    setCompanyRoles((prev) => [...prev, { id: addRoleId, count: 1 }]);
    setAddRoleId("");
  }

  const totalAssigned = companyRoles.reduce((s, r) => s + r.count, 0);
  const usedRoleIds = new Set(companyRoles.map((r) => r.id));

  /* ── Analysis animation ────────────────────────────────── */

  function runAnalysis() {
    setAnalyzing(true);
    setReportReady(false);
    setAnalyzeSteps([false, false, false, false, false]);

    let i = 0;
    const iv = setInterval(() => {
      if (i < 5) {
        const idx = i;
        setAnalyzeSteps((prev) => { const next = [...prev]; next[idx] = true; return next; });
        i++;
      } else {
        clearInterval(iv);
        setTimeout(() => { setAnalyzing(false); setReportReady(true); }, 400);
      }
    }, 500);
  }

  /* ── Report data ───────────────────────────────────────── */

  const reportRows: ReportRow[] = companyRoles
    .filter((r) => r.count > 0 && ROLE_MAP[r.id])
    .map((r) => {
      const role = ROLE_MAP[r.id];
      return {
        name: role.name[lang],
        count: r.count,
        score: role.score,
        tier: getTier(role.score),
        cat: role.cat,
      };
    })
    .sort((a, b) => b.score - a.score);

  const totalEmp = reportRows.reduce((s, r) => s + r.count, 0);
  const weightedScore = totalEmp > 0 ? reportRows.reduce((s, r) => s + r.score * r.count, 0) / totalEmp : 0;
  const industryAvg = getIndustryAvgScore(industry);
  const scoreDiff = weightedScore - industryAvg;

  const highCriticalRoles = reportRows.filter((r) => r.tier === "high" || r.tier === "critical");
  const highCriticalCount = highCriticalRoles.length;
  const highCriticalEmp = highCriticalRoles.reduce((s, r) => s + r.count, 0);
  const highCriticalPct = totalEmp > 0 ? Math.round((highCriticalEmp / totalEmp) * 100) : 0;

  const companyTier = getTier(weightedScore);
  const industryTier = getTier(industryAvg);

  /* ── Narrative ─────────────────────────────────────────── */

  function narrative(): string {
    const top3 = reportRows.slice(0, 3).map((r) => r.name);
    const top3Str = top3.join(", ");
    const indLabel = TEMPLATES[industry]?.label[lang] ?? "";
    const cmp = scoreDiff > 0.3 ? t("r_above") : scoreDiff < -0.3 ? t("r_below") : t("r_at");

    if (lang === "da") {
      return `Baseret på AI-eksponeringsdata for 342 erhverv har ${highCriticalCount} ud af ${reportRows.length} rollekategorier i ${companyName}’s team Stor omstilling eller Grundlæggende ændring. De mest eksponerede roller er ${top3Str} — alle i domæner hvor AI allerede transformerer arbejdsgange markant. Dette er ikke en forudsigelse om jobtab — det er en indikation af, hvor jeres team står overfor fundamental forandring. Sammenlignet med branchegennemsnittet for ${indLabel} ligger jeres virksomhed ${cmp}.`;
    }
    return `Based on AI exposure data for 342 occupations, ${highCriticalCount} out of ${reportRows.length} role categories on ${companyName}’s team have Major shift or Fundamental change. The most exposed roles are ${top3Str} — all in domains where AI is already fundamentally transforming workflows. This isn’t a prediction of job loss — it’s an indication of where your team faces fundamental change. Compared to the ${indLabel} industry average, your company is ${cmp}.`;
  }

  /* ── Wiki-sample CTA handler ─────────────────────────── */

  async function startWikiSample(provider: "google" | "microsoft") {
    if (wsLoading) return;
    if (isPersonalEmailDomain(contactEmail.trim())) {
      setWsError("personal_email");
      return;
    }
    if (!wsTurnstileToken) {
      setWsError("turnstile_pending");
      return;
    }
    setWsLoading(true);
    setWsError(null);
    try {
      // Propagate AI-Check mode to the wiki-sample ranker so it biases
      // scope targets accordingly ("self" → reader-heavy pages, "team" →
      // team-heavy, "company" → company-heavy).
      const resolvedMode: "company" | "team" | "self" =
        mode === "team" || mode === "self" ? mode : "company";
      const res = await fetch("/api/wiki-sample/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: contactEmail.trim(),
          companyName: companyName.trim() || (TEMPLATES[industry]?.label[lang] ?? ""),
          industry,
          lang,
          provider,
          mode: resolvedMode,
          // Fresh Turnstile token from the wiki-sample CTA widget (the email-gate
          // one is single-use and long expired by the time the user gets here).
          turnstileToken: wsTurnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.token) {
        setWsError(data.error ?? "failed");
        setWsLoading(false);
        // Turnstile tokens are single-use; force a fresh challenge on retry.
        setWsTurnstileReset((n) => n + 1);
        setWsTurnstileToken(null);
        return;
      }

      // Stash the basic calculator report so the waiting page can offer it
      // as a second tab while the wiki-sample runs. Keyed by the sample token
      // so it survives the OAuth round-trip but can't collide with another
      // run. Tier labels are pre-resolved here so the waiting page doesn't
      // have to import calculator-data.
      try {
        const stash = {
          companyName: companyName.trim() || (TEMPLATES[industry]?.label[lang] ?? ""),
          industryLabel: TEMPLATES[industry]?.label[lang] ?? "",
          employeeCount: parseInt(empCount) || totalEmp,
          mode: resolvedMode,
          lang,
          weightedScore: Math.round(weightedScore * 100) / 100,
          highCriticalCount,
          totalRoles: reportRows.length,
          industryAvg: Math.round(industryAvg * 100) / 100,
          reportRows: reportRows.map((r) => ({
            name: r.name,
            count: r.count,
            tier: r.tier,
            tierLabel: TIERS[r.tier].label[lang],
            tierColor: TIERS[r.tier].pillBg,
          })),
          narrative: narrative(),
        };
        localStorage.setItem(`qorpera:br:${data.token}`, JSON.stringify(stash));
      } catch {
        // localStorage can throw in private browsing / quota — non-fatal.
      }

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }
      router.push(`/ai-check/wiki-sample?token=${data.token}`);
    } catch {
      setWsError("network");
      setWsLoading(false);
    }
  }

  /* ── PDF generation ───────────────────────────────────── */

  function generatePDF() {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pw = 210;
    const ph = 297;
    const margin = 20;
    const cw = pw - margin * 2;
    let y = 0;

    const red = "#d25845";
    const ink = "#0f1117";
    const muted = "#6b7089";

    doc.setFillColor(15, 17, 23);
    doc.rect(0, 0, pw, 28, "F");
    doc.setFillColor(210, 88, 69);
    doc.rect(0, 28, pw, 1.5, "F");
    doc.setFontSize(18);
    doc.setTextColor(255, 255, 255);
    doc.text("qorpera", margin, 14);
    doc.setFontSize(9);
    doc.setTextColor(180, 180, 190);
    doc.text(lang === "da" ? "Transformationsparathed" : "Transformation Readiness Assessment", margin, 22);
    const loc = lang === "da" ? "da-DK" : "en";
    const dateStr = new Date().toLocaleDateString(loc);
    doc.setFontSize(8);
    doc.text(dateStr, pw - margin - doc.getTextWidth(dateStr), 22);
    y = 38;

    doc.setFontSize(16);
    doc.setTextColor(ink);
    doc.text(companyName, margin, y);
    doc.setFontSize(9);
    doc.setTextColor(muted);
    doc.text(`${TEMPLATES[industry]?.label[lang] ?? industry}  ·  ${totalEmp} ${lang === "da" ? "medarbejdere" : "employees"}`, margin, y + 6);
    y += 16;

    doc.setFillColor(245, 241, 235);
    doc.roundedRect(margin, y, cw, 22, 3, 3, "F");
    doc.setFontSize(22);
    doc.setTextColor(ink);
    const numW = doc.getTextWidth(`${highCriticalCount} `);
    doc.text(`${highCriticalCount}`, margin + 6, y + 12);
    doc.setFontSize(10);
    doc.setTextColor(ink);
    doc.text(`${lang === "da" ? "ud af" : "out of"} ${reportRows.length}`, margin + 6 + numW, y + 12);
    doc.setFontSize(9);
    doc.setTextColor(muted);
    doc.text(lang === "da" ? "rollekategorier har Stor omstilling eller Grundlæggende ændring" : "role categories have Major shift or Fundamental change", margin + 6, y + 18);
    y += 30;

    doc.setFontSize(8);
    doc.setTextColor(red);
    doc.text(lang === "da" ? "FORDELING PR. ROLLE" : "BREAKDOWN BY ROLE", margin, y);
    y += 5;

    doc.setFillColor(15, 17, 23);
    doc.roundedRect(margin, y, cw, 7, 1.5, 1.5, "F");
    doc.setFontSize(7);
    doc.setTextColor(255, 255, 255);
    doc.text(lang === "da" ? "Rolle" : "Role", margin + 3, y + 5);
    doc.text(lang === "da" ? "Antal" : "Count", margin + 90, y + 5);
    doc.text("AI-overlap", margin + 115, y + 5);
    y += 7;

    doc.setFontSize(7);
    reportRows.forEach((r, i) => {
      if (y > 265) { doc.addPage(); y = 20; }
      if (i % 2 === 0) {
        doc.setFillColor(248, 246, 242);
        doc.rect(margin, y, cw, 6, "F");
      }
      doc.setTextColor(ink);
      const nameStr = r.name.length > 36 ? r.name.substring(0, 36) + "…" : r.name;
      doc.text(nameStr, margin + 3, y + 4.5);
      doc.text(`×${r.count}`, margin + 90, y + 4.5);

      const tier = TIERS[r.tier];
      const rgb = hexToRgb(tier.pillBg);
      doc.setFillColor(rgb.r, rgb.g, rgb.b);
      const tierLabel = tier.label[lang];
      const badgeW = doc.getTextWidth(tierLabel) + 4;
      doc.roundedRect(margin + 115, y + 0.8, badgeW, 4.5, 1.2, 1.2, "F");
      const textRgb = hexToRgb(tier.pillText);
      doc.setTextColor(textRgb.r, textRgb.g, textRgb.b);
      doc.setFontSize(6.5);
      doc.text(tierLabel, margin + 117, y + 4.2);
      doc.setFontSize(7);

      y += 6;
    });
    y += 8;

    if (y > 235) { doc.addPage(); y = 20; }
    doc.setFontSize(8);
    doc.setTextColor(red);
    doc.text(lang === "da" ? "BRANCHEBENCHMARK" : "INDUSTRY BENCHMARK", margin, y);
    y += 6;

    const compT = TIERS[companyTier];
    const indT = TIERS[industryTier];
    doc.setFontSize(8);
    doc.setTextColor(ink);
    doc.text(`${lang === "da" ? "Din virksomhed" : "Your company"}: ${compT.label[lang]} AI-overlap`, margin, y);
    y += 5;
    doc.text(`${lang === "da" ? "Branchegennemsnit" : "Industry avg."} (${TEMPLATES[industry]?.label[lang] ?? industry}): ${indT.label[lang]} AI-overlap`, margin, y);
    y += 5;
    doc.setTextColor(muted);
    if (scoreDiff > 0.3) {
      doc.text(lang === "da" ? "Jeres team er mere eksponeret end branchegennemsnittet" : "Your team is more exposed than the industry average", margin, y);
    } else if (scoreDiff < -0.3) {
      doc.text(lang === "da" ? "Jeres team er mindre eksponeret end branchegennemsnittet" : "Your team is less exposed than the industry average", margin, y);
    } else {
      doc.text(lang === "da" ? "Jeres team er på linje med branchegennemsnittet" : "Your team is in line with the industry average", margin, y);
    }
    y += 10;

    if (y > 225) { doc.addPage(); y = 20; }
    doc.setFontSize(8);
    doc.setTextColor(red);
    doc.text(lang === "da" ? "HVAD BETYDER DETTE" : "WHAT THIS MEANS", margin, y);
    y += 5;
    doc.setFontSize(8);
    doc.setTextColor(ink);
    const narrativeLines = doc.splitTextToSize(llmNarrative ?? narrative(), cw);
    doc.text(narrativeLines, margin, y);
    y += narrativeLines.length * 3.5 + 8;

    if (y > 245) { doc.addPage(); y = 20; }
    doc.setFontSize(8);
    doc.setTextColor(red);
    doc.text(lang === "da" ? "AI-ADOPTION I DANMARK" : "AI ADOPTION IN DENMARK", margin, y);
    y += 5;
    doc.setFontSize(7.5);
    doc.setTextColor(ink);
    const urgencyLines = doc.splitTextToSize(t("r_urgency_text"), cw);
    doc.text(urgencyLines, margin, y);
    y += urgencyLines.length * 3 + 3;
    doc.setFontSize(6.5);
    doc.setTextColor(muted);
    doc.text(t("r_urgency_source"), margin, y);
    y += 8;

    if (y > 255) { doc.addPage(); y = 20; }
    doc.setDrawColor(216, 211, 196);
    doc.line(margin, y, margin + cw, y);
    y += 5;
    doc.setFontSize(6);
    doc.setTextColor(muted);
    const methodLines = doc.splitTextToSize(t("r_source"), cw);
    doc.text(methodLines, margin, y);
    y += methodLines.length * 2.5 + 6;

    if (y > 270) { doc.addPage(); y = 20; }
    doc.setFillColor(245, 241, 235);
    doc.roundedRect(margin, y, cw, 12, 2, 2, "F");
    doc.setFontSize(9);
    doc.setTextColor(ink);
    doc.text(lang === "da"
      ? "Vil du handle på dette? Besøg qorpera.com eller skriv til contact@qorpera.com"
      : "Want to act on this? Visit qorpera.com or email contact@qorpera.com",
      margin + 4, y + 7.5);

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setFontSize(7);
      doc.setTextColor(muted);
      doc.text("qorpera.com", margin, ph - 10);
      doc.text(`${p}/${totalPages}`, pw - margin - 10, ph - 10);
    }

    const safeName = companyName.trim().replace(/[^a-zA-Z0-9æøåÆØÅ_-]/g, "_") || "company";
    doc.save(`${safeName}-transformation-readiness.pdf`);
  }

  /* ── Progress indicator ───────────────────────────────── */

  const steps = (() => {
    if (mode === "self") {
      return [
        { n: "01", label: lang === "da" ? "Dig" : "You" },
        { n: "02", label: lang === "da" ? "Rapport" : "Report" },
      ];
    }
    const firstLabel =
      mode === "team"
        ? lang === "da" ? "Team" : "Team"
        : lang === "da" ? "Virksomhed" : "Company";
    const secondLabel =
      mode === "team"
        ? lang === "da" ? "Roller" : "Roles"
        : lang === "da" ? "Team" : "Team";
    return [
      { n: "01", label: firstLabel },
      { n: "02", label: secondLabel },
      { n: "03", label: lang === "da" ? "Rapport" : "Report" },
    ];
  })();
  // Self-mode: step 2 is the final (Report). Map the internal step index
  // to the progress column so the bar tracks correctly when Step 1 is skipped.
  const progressIdx = mode === "self" && step === 2 ? 1 : step;

  /* ── Render ───────────────────────────────────────────── */

  return (
    <div className="relative z-[60] -mt-16 min-h-screen bg-[var(--surface)] text-[var(--ink)]">
      {/* Ambient red hairline at the very top — brand signature */}
      <div className="h-[3px] w-full bg-[var(--ink)]" />

      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-8 sm:pt-12">
        {/* ── Internal header ── */}
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="font-sans text-[20px] font-bold tracking-[-0.5px] text-[var(--ink)] no-underline"
          >
            Qorpera
          </Link>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
            AI-{lang === "da" ? "Tjek" : "Check"}
          </span>
        </div>

        {oauthError && (
          <OauthErrorBanner
            code={oauthError}
            lang={lang}
            onDismiss={() => setOauthError(null)}
          />
        )}

        {/* ── Step progress ── */}
        {mode !== "" && step < 2 && (
          <div className="mb-12">
            <div
              className="grid gap-3"
              style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
            >
              {steps.map((s, i) => (
                <div key={s.n}>
                  <div
                    className={`h-[2px] w-full transition-colors ${
                      i < progressIdx
                        ? "bg-[var(--ink)]"
                        : i === progressIdx
                        ? "bg-[#d25845]"
                        : "bg-[var(--border)]"
                    }`}
                  />
                  <div className="mt-2 flex items-baseline gap-2">
                    <span
                      className="font-sans text-[11px] font-semibold tracking-[2px]"
                      style={{ color: i === progressIdx ? KICKER_RED : i < progressIdx ? "var(--ink)" : "var(--ink-muted)" }}
                    >
                      {s.n}
                    </span>
                    <span
                      className="font-sans text-[12px] font-medium"
                      style={{ color: i === progressIdx ? "var(--ink)" : "var(--ink-muted)" }}
                    >
                      {s.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════
            PRE-STEP — Mode selector
            ═══════════════════════════════════ */}
        {mode === "" && step === 0 && (
          <div className="animate-[fadeCalcIn_0.4s_ease]">
            <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
              {t("mode_kicker")}
            </p>
            <h1 className="mb-5 font-sans text-[clamp(32px,5.2vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
              {t("mode_title_1")} {renderEmphasis(`*${t("mode_title_2")}?*`)}
            </h1>
            <p className="mb-12 max-w-[580px] font-serif text-[19px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
              {t("mode_sub")}
            </p>
            <ul className="border-t border-[var(--border)]">
              {[
                { id: "company" as const, title: t("mode_company_t"), desc: t("mode_company_d") },
                { id: "team" as const, title: t("mode_team_t"), desc: t("mode_team_d") },
                { id: "self" as const, title: t("mode_self_t"), desc: t("mode_self_d") },
              ].map((m, i) => (
                <li key={m.id}>
                  <button
                    onClick={() => pickMode(m.id)}
                    className="group grid w-full items-center gap-x-4 border-b border-[var(--border)] py-6 text-left transition hover:bg-[var(--surface-warm)]"
                    style={{ gridTemplateColumns: "52px 1fr 24px" }}
                  >
                    <span className="self-start pt-[3px] font-sans text-[12px] font-semibold tracking-[2px] text-[#d25845]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-sans text-[19px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                        {m.title}
                      </h3>
                      <p className="mt-1.5 font-serif text-[16px] leading-[1.55] text-[var(--ink-soft)]">
                        {m.desc}
                      </p>
                    </div>
                    <svg
                      className="h-5 w-5 self-start pt-1 text-[var(--ink-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"
                    >
                      <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 0 — Company/Team info
            ═══════════════════════════════════ */}
        {(mode === "company" || mode === "team") && step === 0 && (
          <div className="animate-[fadeCalcIn_0.4s_ease]">
            <button
              onClick={resetToModePicker}
              className="mb-5 font-sans text-[12px] font-medium text-[var(--ink-muted)] underline-offset-[3px] transition hover:text-[var(--ink)] hover:underline"
            >
              {t("change_mode")}
            </button>
            <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
              {t("hero_badge")}
            </p>
            <h1 className="mb-5 font-sans text-[clamp(32px,5.2vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
              {t(mode === "team" ? "team_hero_1" : "hero_1")} {lang === "da" ? "for " : "to "}{renderEmphasis(lang === "da" ? "*AI-transformation?*" : "*AI transformation?*")}
            </h1>
            <p className="mb-12 max-w-[580px] font-serif text-[19px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
              {t("hero_sub")}
            </p>

            {mode === "company" && (
              <div className="mb-6">
                <label className={errors.name ? labelErrClass : labelClass}>
                  {t("company_name")} *
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => { setCompanyName(e.target.value); setErrors((p) => ({ ...p, name: false })); }}
                  placeholder={t("company_ph")}
                  className={`${inputClass} ${errors.name ? errBorder : ""}`}
                />
                {errors.name && <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">{t("v_name")}</p>}
              </div>
            )}

            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={errors.industry ? labelErrClass : labelClass}>
                  {t("industry")} *
                </label>
                <FancySelect
                  value={industry}
                  onChange={(v) => { setIndustry(v); setErrors((p) => ({ ...p, industry: false })); }}
                  options={Object.entries(TEMPLATES).map(([k, v]) => ({ value: k, label: v.label[lang] }))}
                  placeholder={t("industry_ph")}
                  error={!!errors.industry}
                />
                {errors.industry && <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">{t("v_industry")}</p>}
              </div>
              <div>
                <label className={errors.employees ? labelErrClass : labelClass}>
                  {mode === "team" ? t("team_size") : t("employees")} *
                </label>
                <input
                  type="number"
                  value={empCount}
                  onChange={(e) => { setEmpCount(e.target.value); setErrors((p) => ({ ...p, employees: false })); }}
                  placeholder={t("employees_ph")}
                  min={1}
                  max={10000}
                  className={`${inputClass} ${errors.employees ? errBorder : ""}`}
                />
                {errors.employees && <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">{t("v_employees")}</p>}
              </div>
            </div>

            {/* Contact + verification — required up-front so the report
                is emailed out and the Haiku/Opus pipeline is rate-limited. */}
            <div className="mb-6">
              <label className={errors.email ? labelErrClass : labelClass}>
                {lang === "da" ? "E-mail" : "Email"} *
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => { setContactEmail(e.target.value); setErrors((p) => ({ ...p, email: false })); }}
                placeholder={lang === "da" ? "din@virksomhed.dk" : "you@company.com"}
                className={`${inputClass} ${errors.email ? errBorder : ""}`}
              />
              {errors.email ? (
                <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">
                  {lang === "da" ? "Indtast venligst en gyldig e-mailadresse." : "Please enter a valid email address."}
                </p>
              ) : errors.emailPersonal || emailIsPersonal ? (
                <p className="mt-1.5 font-sans text-[12px] text-[#c2870d]">
                  {lang === "da"
                    ? "Brug venligst en arbejdsmail. Google og Microsoft tillader kun, at verificerede konti forbinder private adresser — vi er endnu ikke verificeret."
                    : "Please use a work email. Google and Microsoft only allow verified apps to connect personal addresses — we aren't verified yet."}
                </p>
              ) : null}
            </div>

            <Turnstile
              onToken={(token) => { setTurnstileToken(token); setErrors((p) => ({ ...p, turnstile: false })); }}
              onExpire={() => setTurnstileToken(null)}
              resetKey={turnstileReset}
            />
            {errors.turnstile && (
              <p className="mb-3 font-sans text-[12px] text-[#ef4444]">
                {lang === "da" ? "Vent venligst på verifikationen før du fortsætter." : "Please wait for the verification before continuing."}
              </p>
            )}

            <div className="mt-6 flex items-center justify-end border-t border-[var(--border)] pt-10">
              <button
                onClick={() => goStep(1)}
                className={`${primaryBtn} disabled:cursor-not-allowed disabled:opacity-60`}
                disabled={!turnstileToken}
              >
                {t("next_team")}
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 0 — Self (individual role)
            ═══════════════════════════════════ */}
        {mode === "self" && step === 0 && (
          <div className="animate-[fadeCalcIn_0.4s_ease]">
            <button
              onClick={resetToModePicker}
              className="mb-5 font-sans text-[12px] font-medium text-[var(--ink-muted)] underline-offset-[3px] transition hover:text-[var(--ink)] hover:underline"
            >
              {t("change_mode")}
            </button>
            <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
              {t("hero_badge")}
            </p>
            <h1 className="mb-5 font-sans text-[clamp(32px,5.2vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
              {t("self_hero_1")} {lang === "da" ? "for " : "to "}{renderEmphasis(lang === "da" ? "*AI-transformation?*" : "*AI transformation?*")}
            </h1>
            <p className="mb-12 max-w-[580px] font-serif text-[19px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
              {t("hero_sub")}
            </p>

            <div className="mb-6">
              <label className={errors.selfRole ? labelErrClass : labelClass}>
                {t("self_role")} *
              </label>
              <FancySelect
                value={selfRoleId}
                onChange={(v) => { setSelfRoleId(v); setErrors((p) => ({ ...p, selfRole: false })); }}
                options={ROLES.map((r) => ({
                  value: r.id,
                  label: r.name[lang],
                  hint: TIERS[getTier(r.score)].label[lang],
                }))}
                placeholder={t("self_role_ph")}
                error={!!errors.selfRole}
              />
              {errors.selfRole && (
                <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">
                  {lang === "da" ? "Vælg venligst din rolle." : "Please select your role."}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label className={errors.industry ? labelErrClass : labelClass}>
                {t("industry")} *
              </label>
              <FancySelect
                value={industry}
                onChange={(v) => { setIndustry(v); setErrors((p) => ({ ...p, industry: false })); }}
                options={Object.entries(TEMPLATES).map(([k, v]) => ({ value: k, label: v.label[lang] }))}
                placeholder={t("industry_ph")}
                error={!!errors.industry}
              />
              {errors.industry && <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">{t("v_industry")}</p>}
            </div>

            <div className="mb-6">
              <label className={errors.email ? labelErrClass : labelClass}>
                {lang === "da" ? "E-mail" : "Email"} *
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => { setContactEmail(e.target.value); setErrors((p) => ({ ...p, email: false })); }}
                placeholder={lang === "da" ? "din@email.dk" : "you@company.com"}
                className={`${inputClass} ${errors.email ? errBorder : ""}`}
              />
              {errors.email ? (
                <p className="mt-1.5 font-sans text-[12px] text-[#ef4444]">
                  {lang === "da" ? "Indtast venligst en gyldig e-mailadresse." : "Please enter a valid email address."}
                </p>
              ) : errors.emailPersonal || emailIsPersonal ? (
                <p className="mt-1.5 font-sans text-[12px] text-[#c2870d]">
                  {lang === "da"
                    ? "Brug venligst en arbejdsmail. Google og Microsoft tillader kun, at verificerede konti forbinder private adresser — vi er endnu ikke verificeret."
                    : "Please use a work email. Google and Microsoft only allow verified apps to connect personal addresses — we aren't verified yet."}
                </p>
              ) : null}
            </div>

            <Turnstile
              onToken={(token) => { setTurnstileToken(token); setErrors((p) => ({ ...p, turnstile: false })); }}
              onExpire={() => setTurnstileToken(null)}
              resetKey={turnstileReset}
            />
            {errors.turnstile && (
              <p className="mb-3 font-sans text-[12px] text-[#ef4444]">
                {lang === "da" ? "Vent venligst på verifikationen før du fortsætter." : "Please wait for the verification before continuing."}
              </p>
            )}

            <div className="mt-6 flex items-center justify-end border-t border-[var(--border)] pt-10">
              <button
                onClick={() => goStep(2)}
                className={`${primaryBtn} disabled:cursor-not-allowed disabled:opacity-60`}
                disabled={!turnstileToken}
              >
                {t("self_generate")}
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 1 — Team composition
            ═══════════════════════════════════ */}
        {step === 1 && (
          <div className="animate-[fadeCalcIn_0.4s_ease]">
            <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
              {lang === "da" ? "02 · Sammensæt teamet" : "02 · Compose the team"}
            </p>
            <h1 className="mb-5 font-sans text-[clamp(32px,5.2vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
              {t("team_1")} {renderEmphasis(lang === "da" ? "*ud?*" : "*look like?*")}
            </h1>
            <p className="mb-10 max-w-[580px] font-serif text-[18px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
              {t("team_sub")}
            </p>

            <div className="mb-5 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {companyRoles.map((cr, i) => {
                const role = ROLE_MAP[cr.id];
                if (!role) return null;
                const tier = TIERS[getTier(role.score)];
                return (
                  <div
                    key={cr.id}
                    className="grid items-center gap-3 py-3"
                    style={{ gridTemplateColumns: "1fr 88px 36px" }}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <span className="truncate font-sans text-[14px] text-[var(--ink)]">{role.name[lang]}</span>
                      <span
                        className="shrink-0 rounded-full px-2 py-0.5 font-sans text-[10px] font-semibold"
                        style={{ background: tier.pillBg, color: tier.pillText }}
                      >
                        {tier.label[lang]}
                      </span>
                    </div>
                    <input
                      type="number"
                      min={0}
                      max={999}
                      value={cr.count}
                      onChange={(e) => updateCount(i, e.target.value)}
                      className="w-full rounded-md border border-[var(--border)] bg-white px-2 py-1.5 text-center font-mono text-[14px] text-[var(--ink)] focus:border-[var(--ink)]/40 focus:outline-none"
                    />
                    <button
                      onClick={() => removeRole(i)}
                      className="flex h-7 w-7 items-center justify-center rounded-md border-0 bg-transparent text-[var(--ink-muted)] transition hover:bg-red-500/10 hover:text-red-500"
                      aria-label="remove"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1">
                <FancySelect
                  value={addRoleId}
                  onChange={(v) => setAddRoleId(v)}
                  options={ROLES.filter((r) => !usedRoleIds.has(r.id)).map((r) => ({
                    value: r.id,
                    label: r.name[lang],
                    hint: TIERS[getTier(r.score)].label[lang],
                  }))}
                  placeholder={t("add_role")}
                />
              </div>
              <button
                onClick={addRole}
                className="rounded-[10px] border border-[var(--border)] bg-transparent px-4 py-2.5 font-sans text-[13px] font-semibold text-[var(--ink-soft)] transition hover:border-[var(--ink)]/30 hover:text-[var(--ink)]"
              >
                {t("add_btn")}
              </button>
            </div>

            <div className="mt-4 font-sans text-[13px] text-[var(--ink-muted)]">
              {t("total_assigned")}{" "}
              <span className="font-mono font-semibold text-[var(--ink)]">{totalAssigned}</span>
            </div>

            {totalAssigned !== parseInt(empCount) && parseInt(empCount) > 0 && (() => {
              const diff = Math.abs(totalAssigned - parseInt(empCount));
              const pct = diff / parseInt(empCount);
              const warnColor = pct > 0.2 ? "#ef4444" : "#c2870d";
              return (
                <div
                  className="mt-3 rounded-lg border-l-[3px] bg-transparent px-4 py-3 font-sans text-[13px]"
                  style={{ borderLeftColor: warnColor, color: warnColor }}
                >
                  {t("v_mismatch").replace("{n}", empCount)}{" "}
                  <span className="font-mono font-semibold">({t("v_entered")} {empCount} · {t("v_assigned")} {totalAssigned})</span>
                </div>
              );
            })()}

            <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6">
              <button onClick={() => goStep(0)} className={secondaryBtn}>
                {t("back")}
              </button>
              <button onClick={() => goStep(2)} className={primaryBtn}>
                {t("generate")}
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 2 — Personalized opt-in → Analyzing → Report
            ═══════════════════════════════════ */}
        {step === 2 && (
          <>
            {/* ── Opt-in choice: personalized deep-dive vs basic report ── */}
            {!analyzing && !reportReady && (
              <div className="animate-[fadeCalcIn_0.4s_ease]">
                <button
                  onClick={() => goStep(mode === "self" ? 0 : 1)}
                  className="mb-5 font-sans text-[12px] font-medium text-[var(--ink-muted)] underline-offset-[3px] transition hover:text-[var(--ink)] hover:underline"
                >
                  ← {t("back")}
                </button>
                <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                  {mode === "self"
                    ? (lang === "da" ? "02 · Før din rapport" : "02 · Before your report")
                    : (lang === "da" ? "03 · Før din rapport" : "03 · Before your report")}
                </p>
                <h2 className="mb-5 font-sans text-[clamp(28px,4.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
                  {ws("cta_title")}
                </h2>
                <p className="mb-8 max-w-[580px] font-serif text-[17px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
                  {ws("cta_body")}
                </p>

                <div className="mb-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => startWikiSample("google")}
                    disabled={wsLoading || emailIsPersonal}
                    className="inline-flex items-center gap-2.5 rounded-[10px] bg-[var(--ink)] px-7 py-3.5 font-sans text-[15px] font-semibold text-white transition hover:bg-[var(--ink-soft)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <GoogleMark />
                    {wsLoading
                      ? (lang === "da" ? "Starter…" : "Starting…")
                      : (lang === "da" ? "Forbind Google →" : "Connect Google →")}
                  </button>
                  <button
                    onClick={() => startWikiSample("microsoft")}
                    disabled={wsLoading || emailIsPersonal}
                    className="inline-flex items-center gap-2.5 rounded-[10px] border border-[var(--ink)] bg-transparent px-7 py-3.5 font-sans text-[15px] font-semibold text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <MicrosoftMark />
                    {wsLoading
                      ? (lang === "da" ? "Starter…" : "Starting…")
                      : (lang === "da" ? "Forbind Microsoft →" : "Connect Microsoft →")}
                  </button>
                </div>
                {emailIsPersonal && (
                  <p className="mb-4 font-sans text-[12px] text-[#c2870d]">
                    {lang === "da"
                      ? "Forbind-knapperne aktiveres, når du bruger din arbejdsmail."
                      : "Connect buttons unlock once you use your work email."}
                  </p>
                )}

                <p className="mb-4 font-sans text-[12px] text-[var(--ink-muted)]">
                  {ws("cta_meta")}
                </p>

                {/* Fresh Turnstile token required by the wiki-sample start
                    endpoint — the step-0 token was already consumed by the
                    lead-capture POST and is single-use. */}
                <div className="flex items-center">
                  <Turnstile
                    onToken={(token) => setWsTurnstileToken(token)}
                    onExpire={() => setWsTurnstileToken(null)}
                    resetKey={wsTurnstileReset}
                  />
                </div>

                {wsError && (
                  <p className="mb-3 font-sans text-[12px] text-[#ef4444]">
                    {wsError === "turnstile_pending"
                      ? (lang === "da" ? "Vent venligst et øjeblik på verifikationen." : "Please wait a moment for verification.")
                      : wsError === "rate_limited_recent_sample"
                      ? (lang === "da" ? "Vi har allerede genereret en analyse til denne e-mail i de sidste 7 dage." : "We already generated a sample for this email in the last 7 days.")
                      : wsError === "personal_email"
                      ? (lang === "da" ? "Brug din arbejdsmail — private adresser kan ikke forbinde endnu." : "Use your work email — personal addresses can't connect yet.")
                      : (lang === "da" ? "Noget gik galt. Prøv igen." : "Something went wrong. Try again.")}
                  </p>
                )}

                <div className="mt-10 border-t border-[var(--border)] pt-6">
                  <button
                    onClick={() => runAnalysis()}
                    disabled={wsLoading}
                    className="font-sans text-[14px] font-medium text-[var(--ink-muted)] underline underline-offset-[4px] decoration-[var(--ink-muted)]/40 transition hover:text-[var(--ink)] hover:decoration-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {lang === "da"
                      ? "Spring over — vis basisrapporten →"
                      : "Skip — just show the basic report →"}
                  </button>
                </div>
              </div>
            )}

            {analyzing && (
              <div className="py-16 animate-[fadeCalcIn_0.4s_ease]">
                <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                  {lang === "da" ? "03 · Analyse kører" : "03 · Analysis running"}
                </p>
                <h2 className="mb-10 font-sans text-[clamp(28px,4.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
                  {t("analyzing")}{" "}
                  {renderEmphasis(`*${companyName}*`)}
                </h2>
                <ol className="space-y-0 border-t border-[var(--border)]">
                  {[t("a_step1"), t("a_step2"), t("a_step3"), t("a_step4"), t("a_step5")].map((label, i) => (
                    <li
                      key={i}
                      className="grid items-center gap-4 border-b border-[var(--border)] py-4 transition-colors duration-300"
                      style={{ gridTemplateColumns: "auto 24px 1fr", color: analyzeSteps[i] ? "var(--ink)" : "var(--ink-muted)" }}
                    >
                      <span
                        className="font-sans text-[12px] font-semibold tracking-[2px]"
                        style={{ color: analyzeSteps[i] ? KICKER_RED : "var(--ink-muted)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] text-[11px] transition-all duration-300"
                        style={{
                          borderColor: analyzeSteps[i] ? "var(--ink)" : "var(--border)",
                          background: analyzeSteps[i] ? "var(--ink)" : "transparent",
                          color: analyzeSteps[i] ? "#ffffff" : "transparent",
                        }}
                      >
                        ✓
                      </span>
                      <span className="font-sans text-[15px] leading-[1.45]">{label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {reportReady && (
              <div className="animate-[fadeCalcIn_0.6s_ease]">
                {/* ── Report header + big metric ── */}
                <div className="mb-12">
                  <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                    {lang === "da" ? "Rapport" : "Report"} · {companyName}
                  </p>
                  <div className="border-b-[3px] border-[var(--ink)] pb-10">
                    <div className="flex items-baseline gap-3">
                      <span className="font-sans text-[clamp(72px,14vw,128px)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[var(--ink)]">
                        {highCriticalCount}
                      </span>
                      <span className="font-serif text-[22px] italic leading-[1.2] text-[var(--ink-muted)]">
                        {t("r_hero_of")} {reportRows.length}
                      </span>
                    </div>
                    <p className="mt-4 max-w-[580px] font-serif text-[20px] leading-[1.45] tracking-[-0.006em] text-[var(--ink)]">
                      {lang === "da"
                        ? <>rollekategorier i jeres team står overfor{" "}
                            <strong className="font-semibold" style={{ color: TIERS.high.pillBg }}>Stor omstilling</strong>{" "}eller{" "}
                            <strong className="font-semibold" style={{ color: TIERS.critical.pillBg }}>Grundlæggende ændring</strong>.</>
                        : <>role categories on your team face{" "}
                            <strong className="font-semibold" style={{ color: TIERS.high.pillBg }}>Major shift</strong>{" "}or{" "}
                            <strong className="font-semibold" style={{ color: TIERS.critical.pillBg }}>Fundamental change</strong>.</>
                      }
                    </p>
                  </div>
                </div>

                {/* ── Stats row ── */}
                <div className="mb-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {[
                    { kicker: t("r_emp_analyzed"), value: totalEmp, sub: `${t("r_across")} ${reportRows.length} ${t("r_roles")}` },
                    { kicker: t("r_role_cats"), value: reportRows.length, sub: t("r_in_team") },
                    { kicker: t("r_transform"), value: highCriticalCount, sub: `${highCriticalPct}% ${t("r_transform_sub")}` },
                  ].map((s, i) => (
                    <div key={i} className="border-t border-[var(--ink)] pt-4">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
                        {s.kicker}
                      </p>
                      <p className="mt-2 font-sans text-[44px] font-extrabold leading-none tracking-[-0.02em] text-[var(--ink)]">
                        {s.value}
                      </p>
                      <p className="mt-2 font-serif text-[14px] leading-[1.45] text-[var(--ink-muted)]">
                        {s.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* ── Breakdown ── */}
                <section className="mb-14">
                  <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                    {t("r_breakdown")}
                  </p>
                  <div
                    className="grid border-t border-b border-[var(--border)] py-3 font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]"
                    style={{ gridTemplateColumns: "1fr 60px 180px" }}
                  >
                    <span>{t("r_role")}</span>
                    <span className="text-right">{t("r_count")}</span>
                    <span className="text-right">{t("r_overlap")}</span>
                  </div>
                  <ul className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
                    {reportRows.map((r) => {
                      const tier = TIERS[r.tier];
                      return (
                        <li key={r.name} className="grid items-center py-4" style={{ gridTemplateColumns: "1fr 60px 180px" }}>
                          <div>
                            <div className="font-sans text-[15px] font-medium text-[var(--ink)]">
                              {r.name}
                            </div>
                            {(r.tier === "high" || r.tier === "critical") && CATEGORY_ANCHORS[r.cat] && (
                              <div className="mt-1 font-serif text-[13px] italic leading-[1.4] text-[var(--ink-muted)]">
                                {t("r_anchor_same")} {CATEGORY_ANCHORS[r.cat][lang]}
                              </div>
                            )}
                          </div>
                          <span className="text-right font-mono text-[14px] text-[var(--ink-soft)]">×{r.count}</span>
                          <div className="text-right">
                            <span
                              className="inline-block rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold"
                              style={{ background: tier.pillBg, color: tier.pillText }}
                            >
                              {tier.label[lang]}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* ── Urgency pulled quote ── */}
                <section className="mb-14">
                  <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                    {t("r_urgency_title")}
                  </p>
                  <blockquote className="border-l-[3px] border-[var(--ink)] pl-6">
                    <p className="font-serif text-[20px] leading-[1.55] tracking-[-0.006em] text-[var(--ink)]">
                      {t("r_urgency_text")}
                    </p>
                    <footer className="mt-3 font-sans text-[12px] text-[var(--ink-muted)]">
                      {t("r_urgency_source")}
                    </footer>
                  </blockquote>
                </section>

                {/* Email was collected up-front in Step 0, so the full report
                    is shown here unconditionally — no mid-report gate. */}
                {/* Narrative */}
                <section className="mb-14">
                      <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                        {t("r_narrative")}
                      </p>
                      {narrativeLoading ? (
                        <div className="flex items-center gap-2.5 py-4">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--ink)] border-t-transparent" />
                          <span className="font-sans text-[14px] text-[var(--ink-muted)]">
                            {lang === "da" ? "Genererer transformationsanalyse..." : "Generating transformation analysis..."}
                          </span>
                        </div>
                      ) : (
                        <blockquote className="border-l-[3px] border-[var(--ink)] pl-6">
                          <p className="font-serif text-[20px] italic leading-[1.55] tracking-[-0.006em] text-[var(--ink)]">
                            {llmNarrative ?? narrative()}
                          </p>
                        </blockquote>
                      )}
                    </section>

                    {/* PDF download */}
                    <div className="mb-14">
                      <button onClick={generatePDF} className={secondaryBtn}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                          <path d="M8 2v9M4.5 7.5 8 11l3.5-3.5M3 13h10" />
                        </svg>
                        {t("r_download_pdf")}
                      </button>
                    </div>

                    {/* Benchmark */}
                    <section className="mb-14">
                      <p className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                        {t("r_benchmark")}
                      </p>
                      <p className="mb-5 font-serif text-[15px] italic leading-[1.55] text-[var(--ink-muted)]">
                        {t("r_bench_note")}
                      </p>
                      <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                        <div className="flex items-center justify-between py-4">
                          <span className="font-sans text-[15px] font-medium text-[var(--ink)]">{t("r_your_company")}</span>
                          <span
                            className="rounded-full px-3 py-1 font-sans text-[12px] font-semibold"
                            style={{ background: TIERS[companyTier].pillBg, color: TIERS[companyTier].pillText }}
                          >
                            {TIERS[companyTier].label[lang]}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-4">
                          <span className="font-sans text-[15px] text-[var(--ink-soft)]">
                            {t("r_ind_avg")} <span className="text-[var(--ink-muted)]">({TEMPLATES[industry]?.label[lang]})</span>
                          </span>
                          <span
                            className="rounded-full px-3 py-1 font-sans text-[12px] font-semibold"
                            style={{ background: TIERS[industryTier].pillBg, color: TIERS[industryTier].pillText }}
                          >
                            {TIERS[industryTier].label[lang]}
                          </span>
                        </div>
                      </div>
                      <p className="mt-4 font-serif text-[15px] italic leading-[1.55] text-[var(--ink)]">
                        {scoreDiff > 0.3
                          ? lang === "da" ? "Jeres team er mere eksponeret end branchegennemsnittet." : "Your team is more exposed than the industry average."
                          : scoreDiff < -0.3
                            ? lang === "da" ? "Jeres team er mindre eksponeret end branchegennemsnittet." : "Your team is less exposed than the industry average."
                            : lang === "da" ? "Jeres team er på linje med branchegennemsnittet." : "Your team is in line with the industry average."}
                      </p>
                    </section>

                    {/* Secondary CTA — direct signup */}
                    <section className="mb-14 py-4">
                      <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                        {lang === "da" ? "Eller — hop direkte i" : "Or — jump straight in"}
                      </p>
                      <h3 className="mb-4 max-w-[560px] font-sans text-[clamp(22px,2.8vw,28px)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                        {t("r_cta_title")}
                      </h3>
                      <p className="mb-6 max-w-[560px] font-serif text-[16px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
                        {t("r_cta_text")}
                      </p>
                      <a
                        href="/signup"
                        className="font-sans text-[15px] font-medium text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/30 transition hover:decoration-[var(--ink)]"
                      >
                        {t("r_cta_btn")}
                      </a>
                    </section>

                {/* Tool readiness */}
                <section className="mb-12">
                  <p className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]" style={{ color: KICKER_RED }}>
                    {t("r_tool_ready")}
                  </p>
                  <p className="mb-4 font-serif text-[15px] italic leading-[1.55] text-[var(--ink-muted)]">
                    {t("r_tool_text")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TOOLS.map((tool) => (
                      <span
                        key={tool.id}
                        className="rounded-full border border-[var(--border)] bg-white px-3 py-1 font-sans text-[12px] font-medium text-[var(--ink-soft)]"
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Start over */}
                <div className="mb-8 text-center">
                  <button
                    onClick={() => {
                      setMode("");
                      setStep(0);
                      setReportReady(false);
                      setAnalyzing(false);
                      setContactEmail("");
                      setTurnstileToken(null);
                      setTurnstileReset((n) => n + 1);
                      setSelfRoleId("");
                      setCompanyRoles([]);
                      setLlmNarrative(null);
                      setWsError(null);
                      setWsLoading(false);
                      setWsTurnstileToken(null);
                      setWsTurnstileReset((n) => n + 1);
                      leadFiredRef.current = false;
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="font-sans text-[14px] font-medium text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/30 transition hover:decoration-[var(--ink)]"
                  >
                    {t("r_start_over")}
                  </button>
                </div>

                {/* Source */}
                <div className="border-t border-[var(--border)] pt-5 font-sans text-[11px] leading-[1.6] text-[var(--ink-muted)]">
                  {t("r_source")}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeCalcIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
