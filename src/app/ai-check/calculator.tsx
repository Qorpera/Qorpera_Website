"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";
import {
  ROLES,
  ROLE_MAP,
  TEMPLATES,
  TOOLS,
  COUNTRIES,
  UI,
  getIndustryAvgScore,
  TIERS,
  getTier,
  CATEGORY_ANCHORS,
  type TierKey,
} from "@/lib/calculator-data";
import { useLang } from "@/lib/lang-context";
import { Turnstile } from "@/components/turnstile";

/* ── Types ───────────────────────────────────────────────────── */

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

/* ── Constants ───────────────────────────────────────────────── */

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

const errBorder: React.CSSProperties = { borderColor: "#ef4444" };

function hexToRgb(hex: string) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

/* ── Component ───────────────────────────────────────────────── */

export function Calculator() {
  const { lang } = useLang();
  const [step, setStep] = useState(0);

  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [empCount, setEmpCount] = useState("");
  const [countryCode, setCountryCode] = useState("");

  const [companyRoles, setCompanyRoles] = useState<CompanyRole[]>([]);
  const [addRoleId, setAddRoleId] = useState("");

  const [emailUnlocked, setEmailUnlocked] = useState(false);
  const [gateEmail, setGateEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [llmNarrative, setLlmNarrative] = useState<string | null>(null);
  const [narrativeLoading, setNarrativeLoading] = useState(false);

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeSteps, setAnalyzeSteps] = useState<boolean[]>([false, false, false, false, false]);
  const [reportReady, setReportReady] = useState(false);

  const t = useCallback((key: string) => UI[key]?.[lang] ?? key, [lang]);

  /* ── Navigation ────────────────────────────────────────────── */

  function goStep(n: number) {
    if (n === 1) {
      const errs: Record<string, boolean> = {};
      if (!companyName.trim()) errs.name = true;
      if (!industry) errs.industry = true;
      if (!empCount || parseInt(empCount) < 1) errs.employees = true;
      if (!countryCode) errs.country = true;
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;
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
        const idx = i;
        setAnalyzeSteps((prev) => { const next = [...prev]; next[idx] = true; return next; });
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

  /* ── Narrative ─────────────────────────────────────────────── */

  function narrative(): string {
    const top3 = reportRows.slice(0, 3).map((r) => r.name);
    const top3Str = top3.join(", ");
    const indLabel = TEMPLATES[industry]?.label[lang] ?? "";
    const cmp = scoreDiff > 0.3 ? t("r_above") : scoreDiff < -0.3 ? t("r_below") : t("r_at");

    if (lang === "da") {
      return `Baseret p\u00e5 AI-eksponeringsdata for 342 erhverv har ${highCriticalCount} ud af ${reportRows.length} rollekategorier i ${companyName}\u2019s team Stor omstilling eller Grundl\u00e6ggende \u00e6ndring. De mest eksponerede roller er ${top3Str} \u2014 alle i dom\u00e6ner hvor AI allerede transformerer arbejdsgange markant. Dette er ikke en forudsigelse om jobtab \u2014 det er en indikation af, hvor jeres team st\u00e5r overfor fundamental forandring. Sammenlignet med branchegennemsnittet for ${indLabel} ligger jeres virksomhed ${cmp}.`;
    }
    return `Based on AI exposure data for 342 occupations, ${highCriticalCount} out of ${reportRows.length} role categories on ${companyName}\u2019s team have Major shift or Fundamental change. The most exposed roles are ${top3Str} \u2014 all in domains where AI is already fundamentally transforming workflows. This isn\u2019t a prediction of job loss \u2014 it\u2019s an indication of where your team faces fundamental change. Compared to the ${indLabel} industry average, your company is ${cmp}.`;
  }

  /* ── Email gate submit ─────────────────────────────────────── */

  function submitGateEmail() {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(gateEmail.trim())) { setEmailError(true); return; }
    if (!turnstileToken) return;
    setEmailError(false);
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
        highCriticalCount,
        totalRoleCategories: reportRows.length,
        lang,
        turnstileToken,
      }),
    }).catch(() => {});
    setEmailUnlocked(true);

    // Fetch LLM narrative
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

  /* ── PDF generation ──────────────────────────────────────── */

  function generatePDF() {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pw = 210;
    const ph = 297;
    const margin = 20;
    const cw = pw - margin * 2;
    let y = 0;

    const blue = "#2563eb";
    const ink = "#0f1117";
    const muted = "#6b7089";

    // ── Branded header bar ──
    doc.setFillColor(15, 17, 23);
    doc.rect(0, 0, pw, 28, "F");
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 28, pw, 1.5, "F");
    doc.setFontSize(18);
    doc.setTextColor(255, 255, 255);
    doc.text("qorpera", margin, 14);
    doc.setFontSize(9);
    doc.setTextColor(160, 170, 190);
    doc.text(lang === "da" ? "Transformationsparathed" : "Transformation Readiness Assessment", margin, 22);
    const loc = lang === "da" ? "da-DK" : "en";
    const dateStr = new Date().toLocaleDateString(loc);
    doc.setFontSize(8);
    doc.text(dateStr, pw - margin - doc.getTextWidth(dateStr), 22);
    y = 38;

    // ── Company info ──
    doc.setFontSize(16);
    doc.setTextColor(ink);
    doc.text(companyName, margin, y);
    doc.setFontSize(9);
    doc.setTextColor(muted);
    doc.text(`${TEMPLATES[industry]?.label[lang] ?? industry}  \u00b7  ${totalEmp} ${lang === "da" ? "medarbejdere" : "employees"}`, margin, y + 6);
    y += 16;

    // ── Headline card ──
    doc.setFillColor(245, 247, 255);
    doc.roundedRect(margin, y, cw, 22, 3, 3, "F");
    doc.setFontSize(22);
    doc.setTextColor(blue);
    const numW = doc.getTextWidth(`${highCriticalCount} `);
    doc.text(`${highCriticalCount}`, margin + 6, y + 12);
    doc.setFontSize(10);
    doc.setTextColor(ink);
    doc.text(`${lang === "da" ? "ud af" : "out of"} ${reportRows.length}`, margin + 6 + numW, y + 12);
    doc.setFontSize(9);
    doc.setTextColor(muted);
    doc.text(lang === "da" ? "rollekategorier har Stor omstilling eller Grundl\u00e6ggende \u00e6ndring" : "role categories have Major shift or Fundamental change", margin + 6, y + 18);
    y += 30;

    // ── Role breakdown table ──
    doc.setFontSize(9);
    doc.setTextColor(blue);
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
        doc.setFillColor(250, 250, 252);
        doc.rect(margin, y, cw, 6, "F");
      }
      doc.setTextColor(ink);
      const nameStr = r.name.length > 36 ? r.name.substring(0, 36) + "\u2026" : r.name;
      doc.text(nameStr, margin + 3, y + 4.5);
      doc.text(`\u00d7${r.count}`, margin + 90, y + 4.5);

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

    // ── Benchmark ──
    if (y > 235) { doc.addPage(); y = 20; }
    doc.setFontSize(9);
    doc.setTextColor(blue);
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
      doc.text(lang === "da" ? "Jeres team er p\u00e5 linje med branchegennemsnittet" : "Your team is in line with the industry average", margin, y);
    }
    y += 10;

    // ── Narrative ──
    if (y > 225) { doc.addPage(); y = 20; }
    doc.setFontSize(9);
    doc.setTextColor(blue);
    doc.text(lang === "da" ? "HVAD BETYDER DETTE" : "WHAT THIS MEANS", margin, y);
    y += 5;
    doc.setFontSize(8);
    doc.setTextColor(ink);
    const narrativeLines = doc.splitTextToSize(llmNarrative ?? narrative(), cw);
    doc.text(narrativeLines, margin, y);
    y += narrativeLines.length * 3.5 + 8;

    // ── Urgency stats ──
    if (y > 245) { doc.addPage(); y = 20; }
    doc.setFontSize(9);
    doc.setTextColor(blue);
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

    // ── Methodology footer ──
    if (y > 255) { doc.addPage(); y = 20; }
    doc.setDrawColor(220, 220, 225);
    doc.line(margin, y, margin + cw, y);
    y += 5;
    doc.setFontSize(6);
    doc.setTextColor(muted);
    const methodLines = doc.splitTextToSize(t("r_source"), cw);
    doc.text(methodLines, margin, y);
    y += methodLines.length * 2.5 + 6;

    // ── CTA ──
    if (y > 270) { doc.addPage(); y = 20; }
    doc.setFillColor(245, 247, 255);
    doc.roundedRect(margin, y, cw, 12, 2, 2, "F");
    doc.setFontSize(9);
    doc.setTextColor(blue);
    doc.text(lang === "da"
      ? "Vil du handle p\u00e5 dette? Bes\u00f8g qorpera.com eller kontakt jonas@qorpera.com"
      : "Want to act on this? Visit qorpera.com or contact jonas@qorpera.com",
      margin + 4, y + 7.5);

    // ── Footer on every page ──
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setFontSize(7);
      doc.setTextColor(muted);
      doc.text("qorpera.com", margin, ph - 10);
      doc.text(`${p}/${totalPages}`, pw - margin - 10, ph - 10);
    }

    const safeName = companyName.trim().replace(/[^a-zA-Z0-9\u00e6\u00f8\u00e5\u00c6\u00d8\u00c5_-]/g, "_") || "company";
    doc.save(`${safeName}-transformation-readiness.pdf`);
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
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5" style={{ borderColor: "rgba(37,99,235,0.2)", background: "rgba(37,99,235,0.04)" }}>
              <span className="text-[12px] font-semibold" style={{ color: ACCENT }}>{t("hero_badge")}</span>
            </div>
            <h1 className="mb-3 text-[clamp(28px,5vw,42px)] font-bold leading-[1.15] tracking-[-0.03em]" style={{ color: C.ink }}>
              {t("hero_1")}
              <br />
              <span className="italic" style={{ color: ACCENT }}>{t("hero_2")}?</span>
            </h1>
            <p className="mb-8 max-w-[560px] text-[15px] leading-relaxed" style={{ color: C.muted }}>
              {t("hero_sub")}
            </p>

            <div className="mb-5">
              <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: errors.name ? "#ef4444" : C.muted }}>
                {t("company_name")} *
              </label>
              <input type="text" value={companyName} onChange={(e) => { setCompanyName(e.target.value); setErrors((p) => ({ ...p, name: false })); }} placeholder={t("company_ph")} style={{ ...inputStyle, ...(errors.name ? errBorder : {}) }} />
              {errors.name && <p className="mt-1 text-[12px] text-[#ef4444]">{t("v_name")}</p>}
            </div>

            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: errors.industry ? "#ef4444" : C.muted }}>{t("industry")} *</label>
                <select value={industry} onChange={(e) => { setIndustry(e.target.value); setErrors((p) => ({ ...p, industry: false })); }} style={{ ...selectStyle, ...(errors.industry ? errBorder : {}) }}>
                  <option value="">{t("industry_ph")}</option>
                  {Object.entries(TEMPLATES).map(([k, v]) => (
                    <option key={k} value={k}>{v.label[lang]}</option>
                  ))}
                </select>
                {errors.industry && <p className="mt-1 text-[12px] text-[#ef4444]">{t("v_industry")}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: errors.employees ? "#ef4444" : C.muted }}>{t("employees")} *</label>
                <input type="number" value={empCount} onChange={(e) => { setEmpCount(e.target.value); setErrors((p) => ({ ...p, employees: false })); }} placeholder={t("employees_ph")} min={1} max={10000} style={{ ...inputStyle, ...(errors.employees ? errBorder : {}) }} />
                {errors.employees && <p className="mt-1 text-[12px] text-[#ef4444]">{t("v_employees")}</p>}
              </div>
            </div>

            <div className="mb-5">
              <label className="mb-1.5 block text-[13px] font-medium uppercase tracking-[0.5px]" style={{ color: errors.country ? "#ef4444" : C.muted }}>{t("country")} *</label>
              <select value={countryCode} onChange={(e) => { setCountryCode(e.target.value); setErrors((p) => ({ ...p, country: false })); }} style={{ ...selectStyle, ...(errors.country ? errBorder : {}) }}>
                <option value="">{t("country_ph")}</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.name[lang]}</option>
                ))}
              </select>
              {errors.country && <p className="mt-1 text-[12px] text-[#ef4444]">{t("v_country")}</p>}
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
                const tier = TIERS[getTier(role.score)];
                return (
                  <div
                    key={cr.id}
                    className="grid items-center gap-2 rounded-lg border px-3 py-2 text-sm"
                    style={{ gridTemplateColumns: "1fr 100px 40px", background: C.card, borderColor: C.border }}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className="truncate" style={{ color: C.ink }}>{role.name[lang]}</span>
                      <span
                        className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{ background: tier.pillBg, color: tier.pillText }}
                      >
                        {tier.label[lang]}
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
                  <option key={r.id} value={r.id}>{r.name[lang]} ({TIERS[getTier(r.score)].label[lang]})</option>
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
                        &#10003;
                      </span>
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reportReady && (
              <div className="animate-[fadeCalcIn_0.6s_ease]">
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
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="font-mono text-[clamp(48px,10vw,72px)] font-bold leading-none" style={{ color: ACCENT }}>
                      {highCriticalCount}
                    </span>
                    <span className="text-lg" style={{ color: C.muted }}>
                      {t("r_hero_of")}
                    </span>
                    <span className="font-mono text-[clamp(48px,10vw,72px)] font-bold leading-none" style={{ color: C.ink }}>
                      {reportRows.length}
                    </span>
                  </div>
                  <div className="mt-3 text-lg font-medium" style={{ color: C.ink }}>
                    {lang === "da"
                      ? <>rollekategorier i jeres team har <span className="font-bold" style={{ color: TIERS.high.pillBg }}>Stor omstilling</span> eller <span className="font-bold" style={{ color: TIERS.critical.pillBg }}>Grundl&#230;ggende &#230;ndring</span></>
                      : <>role categories on your team have <span className="font-bold" style={{ color: TIERS.high.pillBg }}>Major shift</span> or <span className="font-bold" style={{ color: TIERS.critical.pillBg }}>Fundamental change</span></>
                    }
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
                    <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_role_cats")}</div>
                    <div className="font-mono text-2xl font-bold" style={{ color: ACCENT }}>{reportRows.length}</div>
                    <div className="mt-1 text-xs" style={{ color: C.muted }}>{t("r_in_team")}</div>
                  </div>
                  <div className="rounded-[10px] border p-4" style={{ background: C.card, borderColor: C.border }}>
                    <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_transform")}</div>
                    <div className="font-mono text-2xl font-bold" style={{ color: TIERS.critical.pillBg }}>{highCriticalCount}</div>
                    <div className="mt-1 text-xs" style={{ color: C.muted }}>{highCriticalPct}% {t("r_transform_sub")}</div>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="mb-8">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_breakdown")}</h3>
                  <div
                    className="flex items-center justify-between border-b pb-2 text-[11px] font-semibold uppercase tracking-[0.5px]"
                    style={{ color: C.muted, borderColor: C.border }}
                  >
                    <span>{t("r_role")}</span>
                    <span>{t("r_overlap")}</span>
                  </div>
                  {(emailUnlocked ? reportRows : reportRows.slice(0, 3)).map((r) => {
                    const tier = TIERS[r.tier];
                    return (
                      <div key={r.name} className="border-b py-3" style={{ borderColor: C.border }}>
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[13px]" style={{ color: C.ink }}>
                            {r.name}{" "}
                            <span className="text-[11px]" style={{ color: C.muted }}>&times;{r.count}</span>
                          </div>
                          <span
                            className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                            style={{ background: tier.pillBg, color: tier.pillText }}
                          >
                            {tier.label[lang]}
                          </span>
                        </div>
                        {(r.tier === "high" || r.tier === "critical") && CATEGORY_ANCHORS[r.cat] && (
                          <div className="mt-1 text-[11px]" style={{ color: C.muted }}>
                            {t("r_anchor_same")} {CATEGORY_ANCHORS[r.cat][lang]}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {!emailUnlocked && reportRows.length > 3 && (
                    <div className="relative">
                      <div className="pointer-events-none select-none" style={{ filter: "blur(5px)", opacity: 0.4 }}>
                        {reportRows.slice(3, 6).map((r) => {
                          const tier = TIERS[r.tier];
                          return (
                            <div key={r.name} className="border-b py-3" style={{ borderColor: C.border }}>
                              <div className="flex items-center justify-between gap-2">
                                <div className="text-[13px]" style={{ color: C.ink }}>
                                  {r.name} <span className="text-[11px]" style={{ color: C.muted }}>&times;{r.count}</span>
                                </div>
                                <span className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold" style={{ background: tier.pillBg, color: tier.pillText }}>
                                  {tier.label[lang]}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="rounded-lg bg-white/90 px-4 py-2 text-[13px] font-semibold shadow-sm" style={{ color: ACCENT }}>
                          +{reportRows.length - 3} {lang === "da" ? "roller mere" : "more roles"} &darr;
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Urgency stats (free) */}
                <div className="mb-8 rounded-[10px] border p-5" style={{ background: C.card, borderColor: C.border }}>
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_urgency_title")}</h3>
                  <p className="text-[14px] leading-relaxed" style={{ color: C.soft }}>
                    {t("r_urgency_text")}
                  </p>
                  <p className="mt-2 text-[11px]" style={{ color: C.muted, opacity: 0.7 }}>
                    {t("r_urgency_source")}
                  </p>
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
                        <span style={{ color: ACCENT }}>&#10003;</span> {t("gate_get1")}
                      </li>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>&#10003;</span> {t("gate_get2")}
                      </li>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>&#10003;</span> {t("gate_get3")}
                      </li>
                      <li className="flex items-center gap-2">
                        <span style={{ color: ACCENT }}>&#10003;</span> {t("gate_get4")}
                      </li>
                    </ul>
                    <div className="mx-auto max-w-[400px]">
                      <div className="flex gap-2">
                        <input
                          type="email"
                          value={gateEmail}
                          onChange={(e) => { setGateEmail(e.target.value); setEmailError(false); }}
                          placeholder={t("gate_email_ph")}
                          onKeyDown={(e) => e.key === "Enter" && submitGateEmail()}
                          style={{ ...inputStyle, flex: 1, ...(emailError ? errBorder : {}) }}
                        />
                        <button
                          onClick={submitGateEmail}
                          className="shrink-0 rounded-[10px] px-6 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px"
                          style={{ background: ACCENT, boxShadow: "0 2px 8px rgba(37,99,235,0.25)" }}
                        >
                          {t("gate_btn")}
                        </button>
                      </div>
                      {emailError && <p className="mt-1.5 text-center text-[12px] text-[#ef4444]">{lang === "da" ? "Indtast venligst en gyldig e-mailadresse." : "Please enter a valid email address."}</p>}
                      <Turnstile
                        onToken={(token) => setTurnstileToken(token)}
                        onExpire={() => setTurnstileToken(null)}
                      />
                    </div>
                  </div>
                )}

                {/* ── GATED RESULTS (email required) ── */}
                {emailUnlocked && (
                  <>
                    {/* Narrative */}
                    <div className="mb-8 rounded-[10px] border p-5" style={{ background: C.card, borderColor: C.border }}>
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_narrative")}</h3>
                      {narrativeLoading ? (
                        <div className="flex items-center gap-2 py-3">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
                          <span className="text-[13px]" style={{ color: C.muted }}>
                            {lang === "da" ? "Genererer transformationsanalyse..." : "Generating transformation analysis..."}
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
                      <h3 className="mb-1 text-sm font-semibold uppercase tracking-[0.5px]" style={{ color: C.muted }}>{t("r_benchmark")}</h3>
                      <p className="mb-4 text-[11px]" style={{ color: C.muted, opacity: 0.7 }}>{t("r_bench_note")}</p>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between rounded-lg border px-4 py-3" style={{ borderColor: C.border }}>
                          <span className="text-sm" style={{ color: C.ink }}>{t("r_your_company")}</span>
                          <span
                            className="rounded-full px-3 py-1 text-[12px] font-semibold"
                            style={{ background: TIERS[companyTier].pillBg, color: TIERS[companyTier].pillText }}
                          >
                            {TIERS[companyTier].label[lang]}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border px-4 py-3" style={{ borderColor: C.border }}>
                          <span className="text-sm" style={{ color: C.muted }}>{t("r_ind_avg")} ({TEMPLATES[industry]?.label[lang]})</span>
                          <span
                            className="rounded-full px-3 py-1 text-[12px] font-semibold"
                            style={{ background: TIERS[industryTier].pillBg, color: TIERS[industryTier].pillText }}
                          >
                            {TIERS[industryTier].label[lang]}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-xs" style={{ color: C.muted }}>
                        {scoreDiff > 0.3
                          ? lang === "da" ? "Jeres team er mere eksponeret end branchegennemsnittet" : "Your team is more exposed than the industry average"
                          : scoreDiff < -0.3
                            ? lang === "da" ? "Jeres team er mindre eksponeret end branchegennemsnittet" : "Your team is less exposed than the industry average"
                            : t("r_at")}
                      </p>
                    </div>

                    {/* CTA */}
                    <div className="mb-8 rounded-2xl border-[1.5px] p-8 text-center" style={{ borderColor: "rgba(37,99,235,0.2)", background: "rgba(37,99,235,0.03)" }}>
                      <h3 className="mb-2 text-xl font-bold" style={{ color: C.ink }}>{t("r_cta_title")}</h3>
                      <p className="mx-auto mb-5 max-w-[480px] text-sm" style={{ color: C.muted }}>{t("r_cta_text")}</p>
                      <a
                        href="https://app.qorpera.com/register"
                        className="inline-block rounded-[10px] px-9 py-3.5 text-base font-semibold text-white no-underline transition hover:-translate-y-px"
                        style={{ background: ACCENT, boxShadow: "0 2px 12px rgba(37,99,235,0.25)" }}
                      >
                        {t("r_cta_btn")}
                      </a>
                    </div>
                  </>
                )}

                {/* Tool readiness */}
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
