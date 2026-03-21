"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";
import {
  ROLES,
  ROLE_MAP,
  TEMPLATES,
  TOOLS,
  COUNTRIES,
  CURRENCY_MAP,
  UI,
  getIndustryAvgScore,
  scoreBg,
  scoreTx,
  type Lang,
} from "@/lib/calculator-data";

/* ── Types ───────────────────────────────────────────────────── */

interface CompanyRole {
  id: string;
  count: number;
}

interface ReportRow {
  name: string;
  count: number;
  score: number;
  wage: number;
  hrsPerWeek: number;
  totalHrsWeek: number;
  freedK: number;
  totalFreedK: number;
}

/* ── Constants ───────────────────────────────────────────────── */

const HOURS_PER_WEEK = 37.5;
const ACCENT = "#2563eb";

const C = {
  bg: "#fafafa",
  card: "#ffffff",
  border: "#e5e5e7",
  ink: "#000000",
  soft: "#000000",
  muted: "#000000",
  radius: 10,
} as const;

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: C.card,
  border: `1px solid ${C.border}`,
  borderRadius: C.radius,
  padding: "12px 14px",
  fontSize: 15,
  color: C.ink,
  outline: "none",
};

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  cursor: "pointer",
  appearance: "none" as const,
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%236b7089' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
};

/* ── Component ───────────────────────────────────────────────── */

export function Calculator() {
  const [lang, setLang] = useState<Lang>("da");
  const [step, setStep] = useState(0);

  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [empCount, setEmpCount] = useState("");
  const [countryCode, setCountryCode] = useState("");

  const [companyRoles, setCompanyRoles] = useState<CompanyRole[]>([]);
  const [addRoleId, setAddRoleId] = useState("");

  const [emailUnlocked, setEmailUnlocked] = useState(false);
  const [gateEmail, setGateEmail] = useState("");
  const [llmNarrative, setLlmNarrative] = useState<string | null>(null);
  const [narrativeLoading, setNarrativeLoading] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeSteps, setAnalyzeSteps] = useState<boolean[]>([false, false, false, false, false]);
  const [reportReady, setReportReady] = useState(false);
  const barsRef = useRef<HTMLDivElement>(null);

  const t = useCallback((key: string) => UI[key]?.[lang] ?? key, [lang]);

  /* ── Navigation ────────────────────────────────────────────── */

  function goStep(n: number) {
    if (n === 1) {
      if (!companyName.trim()) { alert(t("v_name")); return; }
      if (!industry) { alert(t("v_industry")); return; }
      if (!empCount || parseInt(empCount) < 1) { alert(t("v_employees")); return; }
      if (!countryCode) { alert(t("v_country")); return; }
      loadTemplate(industry, parseInt(empCount));
    }
    if (n === 2) {
      runAnalysis();
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setStep(n);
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

  /* ── Analysis animation ──────────────────────────────────── */

  function runAnalysis() {
    setAnalyzing(true);
    setReportReady(false);
    setAnalyzeSteps([false, false, false, false, false]);

    let i = 0;
    const iv = setInterval(() => {
      if (i < 5) {
        setAnalyzeSteps((prev) => { const next = [...prev]; next[i] = true; return next; });
        i++;
      } else {
        clearInterval(iv);
        setTimeout(() => { setAnalyzing(false); setReportReady(true); }, 400);
      }
    }, 500);
  }

  /* ── Report data ───────────────────────────────────────────── */

  const reportRows: ReportRow[] = companyRoles
    .filter((r) => r.count > 0 && ROLE_MAP[r.id])
    .map((r) => {
      const role = ROLE_MAP[r.id];
      const hrsPerWeek = HOURS_PER_WEEK * (role.score / 10);
      const freedK = role.wage * (role.score / 10);
      return {
        name: role.name[lang], count: r.count, score: role.score, wage: role.wage,
        hrsPerWeek, totalHrsWeek: hrsPerWeek * r.count, freedK, totalFreedK: freedK * r.count,
      };
    })
    .sort((a, b) => b.totalHrsWeek - a.totalHrsWeek);

  const totalEmp = reportRows.reduce((s, r) => s + r.count, 0);
  const totalHrsWeek = reportRows.reduce((s, r) => s + r.totalHrsWeek, 0);
  const totalFreedK = reportRows.reduce((s, r) => s + r.totalFreedK, 0);
  const weightedScore = totalEmp > 0 ? reportRows.reduce((s, r) => s + r.score * r.count, 0) / totalEmp : 0;
  const highExpEmp = reportRows.filter((r) => r.score >= 7).reduce((s, r) => s + r.count, 0);
  const highExpPct = totalEmp > 0 ? Math.round((highExpEmp / totalEmp) * 100) : 0;
  const perEmpHrs = totalEmp > 0 ? totalHrsWeek / totalEmp : 0;
  const industryAvg = getIndustryAvgScore(industry);
  const scoreDiff = weightedScore - industryAvg;
  const loc = lang === "da" ? "da-DK" : "en";

  // Currency conversion
  const cur = CURRENCY_MAP[countryCode] ?? { symbol: "€", rate: 1.0, code: "EUR" };
  function fmtMoney(eurK: number): string {
    const amount = eurK * 1000 * cur.rate;
    const useNordic = ["DKK", "SEK", "NOK"].includes(cur.code);
    if (useNordic) {
      // Danish/Nordic: no decimals, period as thousands separator
      const formatted = Math.round(amount).toLocaleString("da-DK", { maximumFractionDigits: 0 });
      return `${cur.symbol} ${formatted}`;
    }
    return `${cur.symbol}${Math.round(amount).toLocaleString("en", { maximumFractionDigits: 0 })}`;
  }

  useEffect(() => {
    if (!reportReady || !barsRef.current) return;
    const bars = barsRef.current.querySelectorAll<HTMLDivElement>("[data-bar-width]");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { bars.forEach((b) => { b.style.width = b.dataset.barWidth ?? "0%"; }); });
    });
  }, [reportReady]);

  /* ── Narrative ─────────────────────────────────────────────── */

  function narrative(): string {
    const top3 = reportRows.slice(0, 3).map((r) => r.name);
    const top3Str = top3.join(", ");
    const indLabel = TEMPLATES[industry]?.label[lang] ?? "";
    const cmp = scoreDiff > 0.3 ? t("r_above") : scoreDiff < -0.3 ? t("r_below") : t("r_at");

    if (lang === "da") {
      return `Baseret p\u00e5 offentlige AI-eksponeringsdata bruger ${companyName}\u2019s team estimeret ~${Math.round(totalHrsWeek)} timer om ugen p\u00e5 opgaver, hvor nuv\u00e6rende AI-teknologi allerede kan assistere. De roller med st\u00f8rst AI-overlap er ${top3Str}. Dette er ikke en forudsigelse om jobtab \u2014 det er en indikation af, hvor jeres team har mulighed for at arbejde smartere. Sammenlignet med branchegennemsnittet for ${indLabel} (${industryAvg.toFixed(1)}/10) ligger jeres virksomhed ${cmp}.`;
    }
    return `Based on published AI exposure data, ${companyName}\u2019s team spends an estimated ~${Math.round(totalHrsWeek)} hours per week on tasks where current AI technology could already assist. The roles with the greatest AI overlap are ${top3Str}. This isn\u2019t a prediction of job loss \u2014 it\u2019s an indication of where your team has the opportunity to work smarter. Compared to the ${indLabel} industry average (${industryAvg.toFixed(1)}/10), your company is ${cmp}.`;
  }

  /* ── Email gate submit ─────────────────────────────────────── */

  function submitGateEmail() {
    if (!gateEmail.trim()) return;
    fetch("/api/calculator-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: gateEmail.trim(),
        companyName: companyName.trim(),
        industry,
        employeeCount: parseInt(empCount) || 0,
        country: countryCode,
        weightedScore: Math.round(weightedScore * 10) / 10,
        totalHours: Math.round(totalHrsWeek),
      }),
    }).catch(() => {});
    setEmailUnlocked(true);

    // Fetch LLM narrative (fire-and-forget, falls back to template)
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
          score: r.score,
          hrsPerWeek: r.hrsPerWeek,
        })),
        totalHrsWeek,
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

  /* ── PDF generation ──────────────────────────────────────── */

  function generatePDF() {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pw = 210;
    const margin = 20;
    const cw = pw - margin * 2;
    let y = 20;

    const blue = "#2563eb";
    const ink = "#0f1117";
    const muted = "#6b7089";

    // Header
    doc.setFontSize(22);
    doc.setTextColor(ink);
    doc.text("Qorpera", margin, y);
    doc.setFontSize(10);
    doc.setTextColor(muted);
    doc.text("AI Exposure Report", margin + 48, y);
    y += 6;
    doc.setDrawColor(blue);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + cw, y);
    y += 10;

    // Company info
    doc.setFontSize(12);
    doc.setTextColor(ink);
    doc.text(companyName, margin, y);
    doc.setFontSize(9);
    doc.setTextColor(muted);
    doc.text(`${TEMPLATES[industry]?.label[lang] ?? industry}  ·  ${totalEmp} ${lang === "da" ? "medarbejdere" : "employees"}  ·  ${new Date().toLocaleDateString(loc)}`, margin, y + 5);
    y += 14;

    // Headline metrics
    doc.setFillColor(245, 247, 255);
    doc.roundedRect(margin, y, cw, 28, 3, 3, "F");
    doc.setFontSize(24);
    doc.setTextColor(blue);
    doc.text(`~${Math.round(totalHrsWeek)} ${lang === "da" ? "timer/uge" : "hrs/week"}`, margin + 6, y + 12);
    doc.setFontSize(11);
    doc.setTextColor(ink);
    doc.text(fmtMoney(totalFreedK), margin + 6, y + 22);
    doc.setFontSize(8);
    doc.setTextColor(muted);
    doc.text(lang === "da" ? "estimeret årlig besparelse" : "estimated annual savings", margin + 6 + doc.getTextWidth(fmtMoney(totalFreedK)) + 3, y + 22);

    // Right side metrics
    doc.setFontSize(10);
    doc.setTextColor(ink);
    const rx = margin + cw - 60;
    doc.text(`${weightedScore.toFixed(1)}/10 ${lang === "da" ? "gns. score" : "avg. score"}`, rx, y + 12);
    doc.text(`${perEmpHrs.toFixed(1)} ${lang === "da" ? "timer/person" : "hrs/person"}`, rx, y + 22);
    y += 36;

    // Role breakdown table
    doc.setFontSize(9);
    doc.setTextColor(blue);
    doc.text(lang === "da" ? "FORDELING PR. ROLLE" : "BREAKDOWN BY ROLE", margin, y);
    y += 5;

    // Table header
    doc.setFillColor(15, 17, 23);
    doc.rect(margin, y, cw, 7, "F");
    doc.setFontSize(7);
    doc.setTextColor(255, 255, 255);
    doc.text(lang === "da" ? "Rolle" : "Role", margin + 3, y + 5);
    doc.text("#", margin + 90, y + 5);
    doc.text("Score", margin + 105, y + 5);
    doc.text(lang === "da" ? "Timer/uge" : "Hrs/week", margin + 125, y + 5);
    doc.text(lang === "da" ? "Total" : "Total", margin + 150, y + 5);
    y += 7;

    // Table rows
    doc.setFontSize(7);
    reportRows.forEach((r, i) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }
      if (i % 2 === 0) {
        doc.setFillColor(250, 250, 250);
        doc.rect(margin, y, cw, 6, "F");
      }
      doc.setTextColor(ink);
      doc.text(r.name.length > 38 ? r.name.substring(0, 38) + "…" : r.name, margin + 3, y + 4.5);
      doc.text(String(r.count), margin + 90, y + 4.5);
      doc.setTextColor(blue);
      doc.text(`${r.score}/10`, margin + 105, y + 4.5);
      doc.setTextColor(ink);
      doc.text(`${r.hrsPerWeek.toFixed(1)}h`, margin + 125, y + 4.5);
      doc.text(`${r.totalHrsWeek.toFixed(1)}h`, margin + 150, y + 4.5);
      y += 6;
    });
    y += 6;

    // Industry benchmark
    if (y > 240) { doc.addPage(); y = 20; }
    doc.setFontSize(9);
    doc.setTextColor(blue);
    doc.text(lang === "da" ? "BRANCHEBENCHMARK" : "INDUSTRY BENCHMARK", margin, y);
    y += 6;
    doc.setFontSize(9);
    doc.setTextColor(ink);
    doc.text(`${lang === "da" ? "Din virksomhed" : "Your company"}: ${weightedScore.toFixed(1)}/10`, margin, y);
    doc.text(`${lang === "da" ? "Branchegennemsnit" : "Industry average"}: ${industryAvg.toFixed(1)}/10`, margin, y + 5);
    y += 14;

    // Narrative
    if (y > 230) { doc.addPage(); y = 20; }
    doc.setFontSize(9);
    doc.setTextColor(blue);
    doc.text(lang === "da" ? "HVAD BETYDER DETTE" : "WHAT THIS MEANS", margin, y);
    y += 5;
    doc.setFontSize(8);
    doc.setTextColor(ink);
    const narrativeLines = doc.splitTextToSize(llmNarrative ?? narrative(), cw);
    doc.text(narrativeLines, margin, y);
    y += narrativeLines.length * 3.5 + 8;

    // Methodology footer
    if (y > 255) { doc.addPage(); y = 20; }
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, margin + cw, y);
    y += 5;
    doc.setFontSize(6);
    doc.setTextColor(muted);
    const methodText = lang === "da"
      ? "Metode: AI-eksponeringsscorer fra Karpathy/BLS (marts 2026). 342 erhverv scoret 0-10. Lønninger justeret via Eurostat 2024. Sektorvalidering fra Anthropic."
      : "Methodology: AI exposure scores from Karpathy/BLS (March 2026). 342 occupations scored 0-10. Wages via Eurostat 2024. Sector validation from Anthropic.";
    const methodLines = doc.splitTextToSize(methodText, cw);
    doc.text(methodLines, margin, y);
    y += methodLines.length * 2.5 + 6;

    // CTA
    doc.setFontSize(8);
    doc.setTextColor(blue);
    doc.text(lang === "da"
      ? "Vil du handle på disse tal? Besøg qorpera.com eller kontakt jonas@qorpera.com"
      : "Want to act on these numbers? Visit qorpera.com or contact jonas@qorpera.com",
      margin, y);

    // Download
    const safeName = companyName.trim().replace(/[^a-zA-Z0-9æøåÆØÅ_-]/g, "_") || "company";
    doc.save(`${safeName}-ai-exposure-report.pdf`);
  }

  /* ── Render ────────────────────────────────────────────────── */

  const dotClass = (i: number) =>
    `h-1 rounded-sm transition-colors duration-300 ${
      i < step ? "bg-[#2563eb]" : i === step ? "bg-[#2563eb]/40" : "bg-[#e5e5e7]"
    }`;

  return (
    <div
      className="relative z-[60] -mt-16 min-h-screen font-sans"
      style={{ background: C.bg, color: C.ink, WebkitFontSmoothing: "antialiased" }}
    >
      <div className="mx-auto max-w-[720px] px-6 py-8">
        {/* ── Header ── */}
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 no-underline" style={{ color: C.ink }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark-black.png" alt="Qorpera" className="h-8" style={{ filter: "brightness(0)" }} />
            <span className="text-lg font-semibold tracking-[-0.02em]">Qorpera</span>
          </Link>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition hover:border-[#3d4152]"
            style={{ borderColor: C.border, color: C.muted, background: "transparent", cursor: "pointer", appearance: "auto" }}
          >
            <option value="da">Dansk</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* ── Step dots ── */}
        {step < 2 && (
          <div className="mb-8 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={dotClass(i)} style={{ width: "100%" }} />
            ))}
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 0 — Company info
            ═══════════════════════════════════ */}
        {step === 0 && (
          <div className="animate-[fadeCalcIn_0.4s_ease]">
            <h1 className="mb-3 text-[clamp(28px,5vw,42px)] font-bold leading-[1.15] tracking-[-0.03em]" style={{ color: C.ink }}>
              {t("hero_1")}
              <br />
              <span className="italic" style={{ color: ACCENT }}>{t("hero_2")}?</span>
            </h1>
            <p className="mb-8 max-w-[560px] text-[15px] leading-relaxed" style={{ color: C.muted }}>
              {t("hero_sub")}
            </p>

            <div className="mb-5">
              <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>
                {t("company_name")}
              </label>
              <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder={t("company_ph")} style={inputStyle} />
            </div>

            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("industry")}</label>
                <select value={industry} onChange={(e) => setIndustry(e.target.value)} style={selectStyle}>
                  <option value="">{t("industry_ph")}</option>
                  {Object.entries(TEMPLATES).map(([k, v]) => (
                    <option key={k} value={k}>{v.label[lang]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("employees")}</label>
                <input type="number" value={empCount} onChange={(e) => setEmpCount(e.target.value)} placeholder={t("employees_ph")} min={1} max={10000} style={inputStyle} />
              </div>
            </div>

            <div className="mb-5">
              <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("country")}</label>
              <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} style={selectStyle}>
                <option value="">{t("country_ph")}</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.name[lang]}</option>
                ))}
              </select>
            </div>

            <div className="mt-8 flex items-center justify-end border-t pt-6" style={{ borderColor: C.border }}>
              <button
                onClick={() => goStep(1)}
                className="rounded-[10px] px-7 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px"
                style={{ background: ACCENT, boxShadow: "0 2px 8px rgba(37,99,235,0.25)" }}
              >
                {t("next_team")}
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 1 — Team composition
            ═══════════════════════════════════ */}
        {step === 1 && (
          <div className="animate-[fadeCalcIn_0.4s_ease]">
            <h1 className="mb-3 text-[clamp(28px,5vw,42px)] font-bold leading-[1.15] tracking-[-0.03em]" style={{ color: C.ink }}>
              {t("team_1")}
              <br />
              <span className="italic" style={{ color: ACCENT }}>{t("team_2")}?</span>
            </h1>
            <p className="mb-6 max-w-[560px] leading-relaxed" style={{ color: C.muted }}>
              {t("team_sub")}
            </p>

            <div className="mb-4 flex max-h-[420px] flex-col gap-1.5 overflow-y-auto pr-1">
              {companyRoles.map((cr, i) => {
                const role = ROLE_MAP[cr.id];
                if (!role) return null;
                return (
                  <div
                    key={cr.id}
                    className="grid items-center gap-2 rounded-lg border px-3 py-2 text-sm"
                    style={{ gridTemplateColumns: "1fr 100px 40px", background: C.card, borderColor: C.border }}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className="truncate" style={{ color: C.ink }}>{role.name[lang]}</span>
                      <span
                        className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold"
                        style={{ background: scoreBg(role.score), color: scoreTx(role.score) }}
                      >
                        {role.score}/10
                      </span>
                    </div>
                    <input
                      type="number" min={0} max={999} value={cr.count}
                      onChange={(e) => updateCount(i, e.target.value)}
                      className="w-full rounded-md border px-2 py-1.5 text-center font-mono text-sm"
                      style={{ background: C.bg, borderColor: C.border, color: C.ink }}
                    />
                    <button
                      onClick={() => removeRole(i)}
                      className="flex h-7 w-7 items-center justify-center rounded-md border-none bg-transparent text-base transition hover:bg-red-500/10 hover:text-red-500"
                      style={{ color: C.muted, cursor: "pointer" }}
                    >
                      &times;
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <select value={addRoleId} onChange={(e) => setAddRoleId(e.target.value)} className="flex-1 text-[13px]" style={{ ...selectStyle, padding: "8px 10px" }}>
                <option value="">{t("add_role")}</option>
                {ROLES.filter((r) => !usedRoleIds.has(r.id)).map((r) => (
                  <option key={r.id} value={r.id}>{r.name[lang]} ({r.score}/10)</option>
                ))}
              </select>
              <button
                onClick={addRole}
                className="rounded-lg border bg-transparent px-3.5 py-1.5 text-[13px] font-semibold transition hover:border-[#3d4152]"
                style={{ borderColor: C.border, color: C.muted, cursor: "pointer" }}
              >
                {t("add_btn")}
              </button>
            </div>

            <div className="mt-3 text-[13px]" style={{ color: C.muted }}>
              {t("total_assigned")}{" "}
              <span className="font-mono font-semibold" style={{ color: C.ink }}>{totalAssigned}</span>
            </div>

            {totalAssigned !== parseInt(empCount) && parseInt(empCount) > 0 && (() => {
              const diff = Math.abs(totalAssigned - parseInt(empCount));
              const pct = diff / parseInt(empCount);
              const warnColor = pct > 0.2 ? "#ef4444" : "#f59e0b";
              return (
                <div className="mt-2 rounded-lg border px-3 py-2 text-[13px]" style={{ borderColor: warnColor, color: warnColor, background: `${warnColor}08` }}>
                  {t("v_mismatch").replace("{n}", empCount)}{" "}
                  <span className="font-mono font-semibold">({t("v_entered")} {empCount} · {t("v_assigned")} {totalAssigned})</span>
                </div>
              );
            })()}

            <div className="mt-8 flex items-center justify-between border-t pt-6" style={{ borderColor: C.border }}>
              <button
                onClick={() => goStep(0)}
                className="rounded-[10px] border bg-transparent px-7 py-3 text-[15px] font-semibold transition hover:border-[#3d4152]"
                style={{ borderColor: C.border, color: C.muted, cursor: "pointer" }}
              >
                {t("back")}
              </button>
              <button
                onClick={() => goStep(2)}
                className="rounded-[10px] px-7 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px"
                style={{ background: ACCENT, boxShadow: "0 2px 8px rgba(37,99,235,0.25)" }}
              >
                {t("generate")}
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════
            STEP 2 — Analyzing + Report
            ═══════════════════════════════════ */}
        {step === 2 && (
          <>
            {analyzing && (
              <div className="py-16 text-center animate-[fadeCalcIn_0.4s_ease]">
                <h2 className="mb-6 text-2xl font-semibold" style={{ color: C.ink }}>
                  {t("analyzing")}{" "}
                  <span style={{ color: ACCENT }}>{companyName}</span>
                </h2>
                <div className="mx-auto max-w-[360px] text-left">
                  {[t("a_step1"), t("a_step2"), t("a_step3"), t("a_step4"), t("a_step5")].map((label, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 py-2.5 text-sm transition-colors duration-300"
                      style={{ color: analyzeSteps[i] ? C.ink : C.muted }}
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] text-[11px] transition-all duration-300"
                        style={{
                          borderColor: analyzeSteps[i] ? ACCENT : C.border,
                          background: analyzeSteps[i] ? ACCENT : "transparent",
                          color: analyzeSteps[i] ? "#ffffff" : "transparent",
                        }}
                      >
                        ✓
                      </span>
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reportReady && (
              <div className="animate-[fadeCalcIn_0.6s_ease]" ref={barsRef}>
                {/* ── FREE RESULTS (always visible) ── */}

                {/* Hero */}
                <div
                  className="relative mb-8 overflow-hidden rounded-2xl border p-10 text-center"
                  style={{ borderColor: C.border, background: C.card }}
                >
                  <div
                    className="pointer-events-none absolute -right-20 -top-20 h-[200px] w-[200px] rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)" }}
                  />
                  <div className="font-mono text-[clamp(48px,10vw,72px)] font-bold leading-none" style={{ color: ACCENT }}>
                    ~{Math.round(totalHrsWeek)}
                  </div>
                  <div className="mt-2 text-lg font-medium" style={{ color: C.ink }}>
                    {t("r_hero_line")}
                  </div>
                </div>

                {/* Stats */}
                <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-[10px] border p-4" style={{ background: C.card, borderColor: C.border }}>
                    <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_emp_analyzed")}</div>
                    <div className="font-mono text-2xl font-bold" style={{ color: C.ink }}>{totalEmp}</div>
                    <div className="mt-1 text-xs" style={{ color: C.muted }}>{t("r_across")} {reportRows.length} {t("r_roles")}</div>
                  </div>
                  <div className="rounded-[10px] border p-4" style={{ background: C.card, borderColor: C.border }}>
                    <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_avg_exposure")}</div>
                    <div className="font-mono text-2xl font-bold" style={{ color: ACCENT }}>{weightedScore.toFixed(1)}/10</div>
                    <div className="mt-1 text-xs" style={{ color: C.muted }}>{highExpPct}% {t("r_high_pct")}</div>
                  </div>
                  <div className="rounded-[10px] border p-4" style={{ background: C.card, borderColor: C.border }}>
                    <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_hrs_person")}</div>
                    <div className="font-mono text-2xl font-bold" style={{ color: ACCENT }}>{perEmpHrs.toFixed(1)}</div>
                    <div className="mt-1 text-xs" style={{ color: C.muted }}>{t("r_hrs_sub")}</div>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="mb-8">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_breakdown")}</h3>
                  <div
                    className="grid items-center gap-2 border-b pb-2 text-[11px] font-semibold uppercase tracking-[0.5px]"
                    style={{ gridTemplateColumns: "1fr 60px 1fr 80px", color: C.muted, borderColor: C.border }}
                  >
                    <span>{t("r_role")}</span>
                    <span className="text-center">{t("r_score")}</span>
                    <span>{t("r_ai_share")}</span>
                    <span className="text-right">{t("r_hrs_col")}</span>
                  </div>
                  {reportRows.map((r) => (
                    <div
                      key={r.name}
                      className="grid items-center gap-2 border-b py-2.5 text-[13px]"
                      style={{ gridTemplateColumns: "1fr 60px 1fr 80px", borderColor: C.border }}
                    >
                      <span style={{ color: C.ink }}>
                        {r.name}{" "}
                        <span className="text-[11px]" style={{ color: C.muted }}>&times;{r.count}</span>
                      </span>
                      <span className="text-center font-mono text-xs" style={{ color: C.soft }}>{r.score}/10</span>
                      <div className="h-2 overflow-hidden rounded" style={{ background: "#f0f0f2" }}>
                        <div
                          className="h-full rounded transition-all"
                          data-bar-width={`${r.score * 10}%`}
                          style={{ width: "0%", background: scoreBg(r.score), transitionDuration: "600ms" }}
                        />
                      </div>
                      <span className="text-right font-mono font-semibold" style={{ color: ACCENT }}>
                        {r.hrsPerWeek.toFixed(1)}h
                      </span>
                    </div>
                  ))}
                </div>

                {/* ── EMAIL GATE ── */}
                {!emailUnlocked && (
                  <div
                    className="mb-8 rounded-2xl border-[1.5px] p-8"
                    style={{ borderColor: "rgba(37,99,235,0.25)", background: "rgba(37,99,235,0.03)" }}
                  >
                    <h3 className="mb-3 text-center text-xl font-bold" style={{ color: C.ink }}>
                      {t("gate_title")}
                    </h3>
                    <ul className="mx-auto mb-6 max-w-[360px] space-y-2 text-sm" style={{ color: C.soft }}>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>✓</span> {t("gate_get1")}
                      </li>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>✓</span> {t("gate_get2")}
                      </li>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>✓</span> {t("gate_get3")}
                      </li>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>✓</span> {t("gate_get4")}
                      </li>
                    </ul>
                    <div className="mx-auto flex max-w-[400px] gap-2">
                      <input
                        type="email"
                        value={gateEmail}
                        onChange={(e) => setGateEmail(e.target.value)}
                        placeholder={t("gate_email_ph")}
                        onKeyDown={(e) => e.key === "Enter" && submitGateEmail()}
                        style={{ ...inputStyle, flex: 1 }}
                      />
                      <button
                        onClick={submitGateEmail}
                        className="shrink-0 rounded-[10px] px-6 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px"
                        style={{ background: ACCENT, boxShadow: "0 2px 8px rgba(37,99,235,0.25)" }}
                      >
                        {t("gate_btn")}
                      </button>
                    </div>
                  </div>
                )}

                {/* ── GATED RESULTS (email required) ── */}
                {emailUnlocked && (
                  <>
                    {/* Savings card */}
                    <div
                      className="relative mb-8 overflow-hidden rounded-2xl border p-8 text-center"
                      style={{ borderColor: "rgba(37,99,235,0.2)", background: "rgba(37,99,235,0.03)" }}
                    >
                      <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>
                        {t("r_savings")}
                      </div>
                      <div className="font-mono text-[clamp(36px,8vw,56px)] font-bold leading-none" style={{ color: ACCENT }}>
                        {fmtMoney(totalFreedK)}
                      </div>
                      <div className="mt-2 text-sm" style={{ color: C.muted }}>
                        {t("r_savings_sub")}
                      </div>
                    </div>

                    {/* Narrative */}
                    <div className="mb-8 rounded-[10px] border p-5" style={{ background: C.card, borderColor: C.border }}>
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_summary")}</h3>
                      {narrativeLoading ? (
                        <div className="flex items-center gap-2 py-3">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
                          <span className="text-[13px]" style={{ color: C.muted }}>
                            {lang === "da" ? "Genererer personlig analyse..." : "Generating personalized analysis..."}
                          </span>
                        </div>
                      ) : (
                        <p className="text-[14px] leading-relaxed" style={{ color: C.soft }}>
                          {llmNarrative ?? narrative()}
                        </p>
                      )}
                    </div>

                    {/* PDF download */}
                    <div className="mb-8 text-center">
                      <button
                        onClick={generatePDF}
                        className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] px-7 py-3 text-[15px] font-semibold transition hover:-translate-y-px"
                        style={{ borderColor: ACCENT, color: ACCENT, background: "rgba(37,99,235,0.04)", cursor: "pointer" }}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 2v9M4.5 7.5 8 11l3.5-3.5M3 13h10" />
                        </svg>
                        {t("r_download_pdf")}
                      </button>
                    </div>

                    {/* Benchmark */}
                    <div className="mb-8 rounded-[10px] border p-5" style={{ background: C.card, borderColor: C.border }}>
                      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_benchmark")}</h3>
                      <div className="flex flex-col gap-3">
                        <div>
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span style={{ color: C.muted }}>{t("r_your_company")}</span>
                            <span className="font-mono font-semibold" style={{ color: ACCENT }}>{weightedScore.toFixed(1)}/10</span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded" style={{ background: "#f0f0f2" }}>
                            <div className="h-full rounded transition-all duration-700" style={{ width: `${weightedScore * 10}%`, background: ACCENT }} />
                          </div>
                        </div>
                        <div>
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span style={{ color: C.muted }}>{t("r_ind_avg")} ({TEMPLATES[industry]?.label[lang]})</span>
                            <span className="font-mono font-semibold" style={{ color: C.muted }}>{industryAvg.toFixed(1)}/10</span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded" style={{ background: "#f0f0f2" }}>
                            <div className="h-full rounded transition-all duration-700" style={{ width: `${industryAvg * 10}%`, background: "#d1d5db" }} />
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-xs" style={{ color: C.muted }}>
                        {scoreDiff > 0.3
                          ? `${Math.abs(scoreDiff).toFixed(1)} ${lang === "da" ? "point" : "points"} ${t("r_above")}`
                          : scoreDiff < -0.3
                            ? `${Math.abs(scoreDiff).toFixed(1)} ${lang === "da" ? "point" : "points"} ${t("r_below")}`
                            : t("r_at")}
                      </p>
                    </div>

                    {/* CTA */}
                    <div className="mb-8 rounded-2xl border-[1.5px] p-8 text-center" style={{ borderColor: "rgba(37,99,235,0.2)", background: "rgba(37,99,235,0.03)" }}>
                      <h3 className="mb-2 text-xl font-bold" style={{ color: C.ink }}>{t("r_cta_title")}</h3>
                      <p className="mx-auto mb-5 max-w-[480px] text-sm" style={{ color: C.muted }}>{t("r_cta_text")}</p>
                      <a
                        href="/contact"
                        className="inline-block rounded-[10px] px-9 py-3.5 text-base font-semibold text-white no-underline transition hover:-translate-y-px"
                        style={{ background: ACCENT, boxShadow: "0 2px 12px rgba(37,99,235,0.25)" }}
                      >
                        {t("r_cta_btn")}
                      </a>
                    </div>
                  </>
                )}

                {/* Tool readiness — static badges */}
                <div className="mb-8 rounded-[10px] border p-5" style={{ background: C.card, borderColor: C.border }}>
                  <h3 className="mb-2 text-sm font-semibold" style={{ color: C.ink }}>{t("r_tool_ready")}</h3>
                  <p className="mb-3 text-[13px]" style={{ color: C.muted }}>{t("r_tool_text")}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {TOOLS.map((tool) => (
                      <span key={tool.id} className="rounded-md border px-2.5 py-1 text-xs" style={{ background: "rgba(37,99,235,0.06)", color: ACCENT, borderColor: "rgba(37,99,235,0.2)" }}>
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Start over */}
                <div className="mb-4 text-center">
                  <button
                    onClick={() => { setStep(0); setReportReady(false); setAnalyzing(false); setEmailUnlocked(false); setGateEmail(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="rounded-lg border bg-transparent px-5 py-2 text-sm font-medium transition hover:border-[#3d4152]"
                    style={{ borderColor: C.border, color: C.muted, cursor: "pointer" }}
                  >
                    {t("r_start_over")}
                  </button>
                </div>

                {/* Source */}
                <div className="border-t pt-4 text-[11px] leading-relaxed" style={{ color: C.muted, borderColor: C.border, opacity: 0.6 }}>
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
