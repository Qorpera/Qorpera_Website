"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { WS } from "@/lib/wiki-sample-i18n";
import { statusProgress, STATUS_ORDER } from "@/lib/wiki-sample/types";
import type { JobStatus, StatusResponse } from "@/lib/wiki-sample/types";
import type { SampleRunOutput, Page, Citation } from "@/lib/wiki-sample/pipeline-schema";

const KICKER_RED = "#d25845";
const POLL_INTERVAL_MS = 2000;

/** Shape stashed by the calculator under `qorpera:br:${token}` in localStorage. */
interface BasicReportStash {
  companyName: string;
  industryLabel: string;
  employeeCount: number;
  mode: "company" | "team" | "self";
  lang: "da" | "en";
  weightedScore: number;
  highCriticalCount: number;
  totalRoles: number;
  industryAvg: number;
  reportRows: {
    name: string;
    count: number;
    tier: string;
    tierLabel: string;
    tierColor: string;
  }[];
  narrative: string;
}

type ActiveTab = "live" | "basic";

/* ──────────────────────────────────────────────────────────────
   Waiting page — live status + in-page reveal.

   Renders the full SampleRunOutput with citations, contradictions,
   downstream effects, and a "what else we would build" teaser.
   Layout matches Qorpera's editorial register — warm paper, heavy
   ink rules, red kickers, Newsreader serif bodies.
   ────────────────────────────────────────────────────────────── */

export function WaitingClient() {
  const { lang } = useLang();
  const params = useSearchParams();
  const token = params.get("token") ?? "";

  const [job, setJob] = useState<StatusResponse["job"] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [basic, setBasic] = useState<BasicReportStash | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("live");

  const missingToken = !token;

  // Pull the stashed calculator output once on mount. Absent for direct URL
  // visits — the tab bar hides itself in that case. Reading localStorage has
  // to happen client-side, hence the effect + the targeted lint-disable.
  useEffect(() => {
    if (!token) return;
    try {
      const raw = localStorage.getItem(`qorpera:br:${token}`);
      if (raw) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBasic(JSON.parse(raw) as BasicReportStash);
      }
    } catch {
      // parsing / storage access errors are non-fatal
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const poll = async () => {
      try {
        const res = await fetch(`/api/wiki-sample/status?token=${encodeURIComponent(token)}`, {
          cache: "no-store",
        });
        const data: StatusResponse = await res.json();
        if (cancelled) return;
        if (!data.ok) {
          setError(data.error ?? "unknown");
          return;
        }
        setJob(data.job ?? null);
        const terminal = data.job?.status === "complete" || data.job?.status === "failed";
        if (!terminal) {
          timer = setTimeout(poll, POLL_INTERVAL_MS);
        }
      } catch {
        if (!cancelled) timer = setTimeout(poll, POLL_INTERVAL_MS);
      }
    };
    poll();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [token]);

  const status: JobStatus = job?.status ?? "pending";
  const progress = statusProgress(status);
  const isComplete = status === "complete";
  const isFailed = status === "failed" || error !== null || missingToken;

  return (
    <div className="relative z-[60] -mt-16 min-h-screen bg-[var(--surface)] text-[var(--ink)]">
      <div className="h-[3px] w-full bg-[var(--ink)]" />

      <div className="mx-auto max-w-[960px] px-6 pb-24 pt-8 sm:pt-12">
        {/* Internal header */}
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="font-sans text-[20px] font-bold tracking-[-0.5px] text-[var(--ink)] no-underline"
          >
            Qorpera
          </Link>
          <span
            className="font-sans text-[11px] font-semibold uppercase tracking-[2px]"
            style={{ color: KICKER_RED }}
          >
            AI-{lang === "da" ? "Tjek" : "Check"}
          </span>
        </div>

        {basic && !isFailed && !isComplete && (
          <TabBar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            lang={lang}
          />
        )}

        {activeTab === "basic" && basic && !isFailed ? (
          <BasicReportTab data={basic} />
        ) : isFailed ? (
          <FailureState lang={lang} />
        ) : isComplete && job?.runOutput ? (
          <ResultState
            runOutput={job.runOutput}
            companyName={job.companyName ?? ""}
            email={job.maskedEmail ?? ""}
            lang={lang}
          />
        ) : (
          <RunningState
            companyName={job?.companyName ?? ""}
            status={status}
            progress={progress}
            itemsSeen={job?.itemsSeen}
            itemsTotal={job?.itemsTotal}
            lang={lang}
          />
        )}
      </div>
    </div>
  );
}

/* ── Tab bar ───────────────────────────────────────────────── */

function TabBar({
  activeTab,
  setActiveTab,
  lang,
}: {
  activeTab: ActiveTab;
  setActiveTab: (t: ActiveTab) => void;
  lang: "da" | "en";
}) {
  const tabs: { id: ActiveTab; da: string; en: string }[] = [
    { id: "live", da: "Live analyse", en: "Live analysis" },
    { id: "basic", da: "Basisrapport", en: "Basic report" },
  ];
  return (
    <div className="mb-10 flex gap-x-6 border-b border-[var(--border)]">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`relative -mb-px cursor-pointer py-3 font-sans text-[15px] font-semibold transition ${
              isActive ? "text-[var(--ink)]" : "text-[var(--ink)]/50 hover:text-[var(--ink)]"
            }`}
          >
            {tab[lang]}
            {isActive && (
              <span className="absolute inset-x-0 -bottom-px h-[3px] bg-[var(--ink)]" />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Basic report tab ─────────────────────────────────────── */

function BasicReportTab({ data }: { data: BasicReportStash }) {
  const lang = data.lang;
  return (
    <div className="animate-[fadeCalcIn_0.3s_ease]">
      <section className="mb-12 border-b-[3px] border-[var(--ink)] pb-10">
        <p
          className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {lang === "da" ? "Basisrapport" : "Basic report"}
          {data.companyName ? ` · ${data.companyName}` : ""}
        </p>
        <h1 className="font-sans text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
          {data.highCriticalCount}{" "}
          <span className="font-serif font-normal italic tracking-[-0.02em]">
            {lang === "da" ? "ud af" : "out of"}
          </span>{" "}
          {data.totalRoles}{" "}
          <span className="font-serif font-normal italic tracking-[-0.02em]">
            {lang === "da" ? "rollekategorier står over for stor forandring" : "role categories face major change"}
          </span>
          .
        </h1>
        <p className="mt-6 max-w-[720px] font-serif text-[18px] leading-[1.6] tracking-[-0.006em] text-[var(--ink-soft)]">
          {data.narrative}
        </p>
      </section>

      <section className="mb-16">
        <p
          className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {lang === "da" ? "Roller — sorteret efter eksponering" : "Roles — sorted by exposure"}
        </p>
        <ol className="border-t border-[var(--border)]">
          {data.reportRows.map((r, i) => (
            <li
              key={i}
              className="grid grid-cols-[28px_1fr_auto_auto] items-baseline gap-x-4 border-b border-[var(--border)] py-4 sm:grid-cols-[36px_1fr_80px_auto] sm:gap-x-6"
            >
              <span className="font-sans text-[12px] font-semibold tracking-[2px] text-[var(--ink-muted)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-sans text-[15px] text-[var(--ink)]">{r.name}</span>
              <span className="text-right font-mono text-[13px] text-[var(--ink-muted)]">
                {r.count}
              </span>
              <span
                className="whitespace-nowrap rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[1px] text-white"
                style={{ background: r.tierColor }}
              >
                {r.tierLabel}
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-[640px] font-serif text-[14px] leading-[1.55] italic text-[var(--ink-muted)]">
          {lang === "da"
            ? `Jeres vægtede eksponeringsscore: ${data.weightedScore}. Branchegennemsnit for ${data.industryLabel}: ${data.industryAvg}.`
            : `Your weighted exposure score: ${data.weightedScore}. Industry average for ${data.industryLabel}: ${data.industryAvg}.`}
        </p>
      </section>

      <VideoDemoSection lang={lang} />
    </div>
  );
}

/* ── Demo video placeholder ───────────────────────────────── */

function VideoDemoSection({ lang }: { lang: "da" | "en" }) {
  return (
    <section className="mt-16 border-t-[3px] border-[var(--ink)] pt-10">
      <p
        className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
        style={{ color: KICKER_RED }}
      >
        {lang === "da" ? "Kom i gang" : "Get started"}
      </p>
      <h2 className="mb-5 font-serif text-[clamp(26px,3.4vw,36px)] font-normal italic leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
        {lang === "da" ? "Sådan kommer I i gang med AI" : "How we get you started with AI"}
      </h2>
      <p className="mb-8 max-w-[640px] font-serif text-[17px] leading-[1.6] tracking-[-0.006em] text-[var(--ink-soft)]">
        {lang === "da"
          ? "En kort rundvisning af hvordan Qorpera forbinder til jeres værktøjer, lærer jeres virksomhed at kende og gradvist tager over."
          : "A short tour of how Qorpera connects to your tools, learns your business, and gradually takes over."}
      </p>

      {/* Video slot — replace the placeholder with an <iframe src="..."> or
          <video> tag once the walkthrough is recorded. */}
      <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)]">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <svg
            className="mb-3 h-12 w-12 text-[var(--ink-muted)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
          </svg>
          <p className="font-sans text-[13px] font-medium text-[var(--ink-muted)]">
            {lang === "da" ? "5-minutters rundvisning — kommer snart" : "5-minute walkthrough — coming soon"}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Running state ─────────────────────────────────────────── */

function RunningState({
  companyName,
  status,
  progress,
  itemsSeen,
  itemsTotal,
  lang,
}: {
  companyName: string;
  status: JobStatus;
  progress: number;
  itemsSeen?: number;
  itemsTotal?: number;
  lang: "da" | "en";
}) {
  const t = (k: string) => WS[k]?.[lang] ?? k;

  return (
    <>
      <section className="mb-12 border-b-[3px] border-[var(--ink)] pb-10">
        <p
          className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {t("page_kicker")}
          {companyName ? ` · ${companyName}` : ""}
        </p>
        <h1 className="font-sans text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
          {t("page_title_a")}
          <br />
          <span className="font-serif font-normal italic tracking-[-0.02em]">
            {t("page_title_b")}
          </span>
        </h1>
      </section>

      <section className="mb-14">
        <div className="mb-8 h-[2px] w-full overflow-hidden bg-[var(--border)]">
          <div
            className="h-full bg-[var(--ink)] transition-[width] duration-500 ease-out"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <ol className="space-y-0 border-t border-[var(--border)]">
          {STATUS_ORDER.filter((s) => s !== "pending").map((s, i) => {
            const currentIdx = STATUS_ORDER.indexOf(status);
            const sIdx = STATUS_ORDER.indexOf(s);
            const done = sIdx < currentIdx;
            const active = s === status;
            const pending = sIdx > currentIdx;
            return (
              <li
                key={s}
                className="grid items-center gap-4 border-b border-[var(--border)] py-4 transition-colors"
                style={{
                  gridTemplateColumns: "auto 28px 1fr auto",
                  color: done || active ? "var(--ink)" : "var(--ink-muted)",
                }}
              >
                <span
                  className="font-sans text-[12px] font-semibold tracking-[2px]"
                  style={{
                    color: active ? KICKER_RED : done ? "var(--ink)" : "var(--ink-muted)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-all"
                  style={{
                    borderColor: done || active ? "var(--ink)" : "var(--border)",
                    background: done ? "var(--ink)" : "transparent",
                    color: done ? "#ffffff" : "transparent",
                  }}
                >
                  {done ? "✓" : active ? (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ink)]" />
                  ) : null}
                </span>
                <span className="font-sans text-[15px] leading-[1.4]">{t(`status_${s}`)}</span>
                {active && s === "ingesting" && itemsTotal ? (
                  <span className="font-mono text-[13px] text-[var(--ink-muted)]">
                    {itemsSeen ?? 0} {t("items_read")} {itemsTotal}
                  </span>
                ) : pending ? null : (
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
                    {done ? (lang === "da" ? "Færdig" : "Done") : active ? (lang === "da" ? "I gang" : "Running") : ""}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {/* "Feel free to leave" — users shouldn't have to sit and watch. */}
        <p className="mt-6 max-w-[620px] font-serif text-[15.5px] italic leading-[1.6] text-[var(--ink-muted)]">
          {lang === "da"
            ? "Vi sender den færdige rapport på mail. Du må gerne lukke fanen og komme tilbage senere — eller blive og følge med her."
            : "We'll email the full report when it's done. Feel free to close this tab and come back later — or stay and watch it unfold here."}
        </p>
      </section>

      <section className="mb-12">
        <p
          className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {t("platform_kicker")}
        </p>
        <h2 className="mb-7 font-serif text-[clamp(26px,3.4vw,36px)] font-normal italic leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
          {t("platform_title")}
        </h2>
        <div className="space-y-5 font-serif text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
          <p>{t("platform_p1")}</p>
          <p>{t("platform_p2")}</p>
          <p>{t("platform_p3")}</p>
        </div>
      </section>
    </>
  );
}

/* ── Result state ──────────────────────────────────────────── */

function ResultState({
  runOutput,
  companyName,
  email,
  lang,
}: {
  runOutput: SampleRunOutput;
  companyName: string;
  email: string;
  lang: "da" | "en";
}) {
  const t = (k: string) => WS[k]?.[lang] ?? k;

  const headline =
    runOutput.modeSignal === "accuracy"
      ? lang === "da"
        ? "Det vi kortlagde med præcision fra jeres data"
        : "What we mapped with precision from your data"
      : lang === "da"
      ? "Mønstre vi fandt i jeres egne dokumenter og kommunikation"
      : "Patterns we found in your own documents and communication";

  return (
    <div className="animate-[fadeCalcIn_0.6s_ease]">
      {/* Hero */}
      <section className="mb-14 border-b-[3px] border-[var(--ink)] pb-10">
        <p
          className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {lang === "da" ? "Rapport" : "Report"}
          {companyName ? ` · ${companyName}` : ""}
        </p>
        <h1 className="font-sans text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
          {headline}
        </h1>
        <p className="mt-6 max-w-[680px] font-serif text-[20px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
          {t("reveal_lead")}
        </p>
      </section>

      {/* Pages */}
      <div className="space-y-20">
        {runOutput.pages.map((page, i) => (
          <PageArticle
            key={page.id}
            page={page}
            index={i}
            lang={lang}
          />
        ))}
      </div>

      {/* What else we'd build */}
      {runOutput.whatElseWeWouldBuild.length > 0 && (
        <section className="mt-20 border-t border-[var(--ink)] pt-12">
          <p
            className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
            style={{ color: KICKER_RED }}
          >
            {lang === "da" ? "Med fuld adgang" : "With full access"}
          </p>
          <h2 className="mb-4 font-sans text-[clamp(24px,3vw,32px)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
            {lang === "da"
              ? "Fem sider mere vi ville have bygget"
              : "Five more pages we would have built"}
          </h2>
          <p className="mb-8 max-w-[620px] font-serif text-[16px] leading-[1.6] italic text-[var(--ink-muted)]">
            {lang === "da"
              ? "Disse er stubbe — mønstre vi så, men ikke tog den tid det ville kræve at skrive op. I produktet ville de blive bygget på samme måde som de tre ovenfor."
              : "These are stubs — patterns we saw but didn't spend the time to write up. In the product they'd be built the same way as the three above."}
          </p>
          <ol className="border-t border-[var(--border)]">
            {runOutput.whatElseWeWouldBuild.map((item, i) => (
              <li
                key={i}
                className="grid grid-cols-[52px_1fr] gap-x-4 border-b border-[var(--border)] py-5 sm:grid-cols-[60px_1fr]"
              >
                <span
                  className="pt-[3px] font-sans text-[12px] font-semibold tracking-[2px]"
                  style={{ color: KICKER_RED }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-serif text-[15px] leading-[1.55] text-[var(--ink-soft)]">
                    {item.oneLiner}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Corpus summary */}
      <CorpusSummary summary={runOutput.corpusSummary} lang={lang} />

      {/* Email confirmation */}
      {email && (
        <section className="mt-14 border-y border-[var(--border)] py-6 text-center font-serif text-[15px] italic leading-[1.6] text-[var(--ink-muted)]">
          {t("email_sent_prefix")}{" "}
          <span className="font-sans font-medium not-italic text-[var(--ink)]">{email}</span>{" "}
          {t("email_sent_suffix")}
        </section>
      )}

      {/* Final CTA */}
      <section className="mt-14 border-y-[3px] border-[var(--ink)] py-10">
        <p
          className="mb-3 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {t("next_kicker")}
        </p>
        <h3 className="mb-4 max-w-[620px] font-sans text-[clamp(26px,3.4vw,36px)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
          {t("next_title")}
        </h3>
        <p className="mb-7 max-w-[620px] font-serif text-[17px] leading-[1.55] tracking-[-0.006em] text-[var(--ink-soft)]">
          {t("next_body")}
        </p>
        <a
          href="/signup"
          className="inline-flex items-center rounded-[10px] bg-[var(--ink)] px-8 py-3.5 font-sans text-[16px] font-semibold text-white no-underline transition hover:bg-[var(--ink-soft)]"
        >
          {t("next_btn")}
        </a>
      </section>
    </div>
  );
}

/* ── Single page article ──────────────────────────────────── */

function PageArticle({
  page,
  index,
  lang,
}: {
  page: Page;
  index: number;
  lang: "da" | "en";
}) {
  const typeLabel = pageTypeLabel(page.type, lang, page.basis);

  return (
    <article className="scroll-mt-24">
      {/* Kicker row */}
      <div className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span
          className="font-sans text-[12px] font-semibold tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
          {typeLabel}
        </span>
      </div>

      <h2 className="font-sans text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
        {page.title}
      </h2>

      <p className="mt-5 max-w-[720px] font-serif text-[20px] italic leading-[1.55] tracking-[-0.006em] text-[var(--ink)]">
        {page.summary}
      </p>

      <div className="mt-7 max-w-[720px] space-y-5 font-serif text-[17.5px] leading-[1.7] tracking-[-0.006em] text-[var(--ink-soft)]">
        {renderBodyWithCitations(page.body, page.citations)}
      </div>

      {/* Why it matters */}
      <div className="mt-8 max-w-[720px] border-l-[3px] border-[var(--ink)] pl-5">
        <p
          className="mb-1 font-sans text-[11px] font-semibold uppercase tracking-[2px]"
          style={{ color: KICKER_RED }}
        >
          {lang === "da" ? "Hvorfor det betyder noget" : "Why this matters"}
        </p>
        <p className="font-serif text-[17.5px] italic leading-[1.6] text-[var(--ink)]">
          {page.whyItMatters}
        </p>
      </div>

      {/* Contradictions + propagation */}
      {page.contradictions && page.contradictions.length > 0 && (
        <div className="mt-8 max-w-[720px]">
          <p
            className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[2px]"
            style={{ color: KICKER_RED }}
          >
            {lang === "da" ? "Modsætninger + propagation" : "Contradictions + propagation"}
          </p>
          <ul className="space-y-5">
            {page.contradictions.map((c, i) => (
              <li
                key={i}
                className="border-l border-[var(--border)] pl-5 font-serif text-[16.5px] leading-[1.6] text-[var(--ink-soft)]"
              >
                <p className="font-medium text-[var(--ink)]">{c.claim}</p>
                <p className="mt-2 italic">
                  <span className="font-sans text-[11px] font-semibold uppercase not-italic tracking-[1.5px] text-[var(--ink-muted)]">
                    {lang === "da" ? "Qorpera ville" : "Qorpera would"}:{" "}
                  </span>
                  {c.proposedUpdate}
                </p>
                {c.affectedItemIds.length > 0 && (
                  <p className="mt-2 font-sans text-[12px] not-italic text-[var(--ink-muted)]">
                    {lang === "da" ? "Påvirker" : "Affects"} {c.affectedItemIds.length}{" "}
                    {lang === "da" ? "andre elementer" : "other items"}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Downstream effects */}
      {page.downstreamEffects && page.downstreamEffects.length > 0 && (
        <div className="mt-8 max-w-[720px]">
          <p
            className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[2px]"
            style={{ color: KICKER_RED }}
          >
            {lang === "da" ? "Observerede ringvirkninger" : "Observed downstream effects"}
          </p>
          <ul className="space-y-3">
            {page.downstreamEffects.map((d, i) => (
              <li
                key={i}
                className="font-serif text-[16.5px] leading-[1.6] text-[var(--ink-soft)]"
              >
                {d.summary}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* What Qorpera would track next — subtle editorial closer */}
      <div className="mt-8 max-w-[720px] border-t border-[var(--border)] pt-5">
        <p className="mb-1 font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
          {lang === "da" ? "Hvad Qorpera ville følge" : "What Qorpera would track next"}
        </p>
        <p className="font-serif text-[16.5px] leading-[1.65] text-[var(--ink-soft)]">
          {page.whatQorperaWouldTrackNext}
        </p>
      </div>

      {/* Citations index */}
      {page.citations.length > 0 && (
        <div className="mt-8 max-w-[720px] border-t border-[var(--border)] pt-5">
          <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
            {lang === "da" ? "Kilder" : "Sources"}
          </p>
          <ol className="space-y-1.5 text-[13px]">
            {page.citations.map((c, i) => (
              <li
                key={i}
                id={`${page.id}-cite-${i + 1}`}
                className="grid grid-cols-[28px_1fr] gap-x-3 font-sans leading-[1.55] text-[var(--ink-soft)]"
              >
                <span className="font-semibold text-[var(--ink)]">{i + 1}.</span>
                <span>
                  <span className="text-[var(--ink)]">{c.anchorText}</span>
                  <span className="text-[var(--ink-muted)]">
                    {" "}
                    · {c.source}
                    {c.timestamp ? ` · ${formatShortDate(c.timestamp, lang)}` : ""}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
}

/* ── Body rendering with inline citations ─────────────────── */

/**
 * Parses [[cite:N]] markers in the body and renders them as superscript
 * footnote markers that link to the page's citation index below.
 */
function renderBodyWithCitations(body: string, citations: Citation[]): React.ReactNode[] {
  // Split into paragraphs, then within each paragraph interpolate citation markers.
  const paragraphs = body.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
  const citeRegex = /\[\[cite:(\d+)\]\]/g;

  return paragraphs.map((para, pIdx) => {
    const nodes: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    // reset regex state
    citeRegex.lastIndex = 0;
    while ((match = citeRegex.exec(para)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(para.slice(lastIndex, match.index));
      }
      const n = parseInt(match[1], 10);
      if (n >= 1 && n <= citations.length) {
        nodes.push(
          <sup
            key={`${pIdx}-cite-${match.index}`}
            className="ml-[1px] inline-flex select-none items-center justify-center rounded-sm bg-[var(--ink)] px-[3px] py-0 font-sans text-[10px] font-semibold text-white"
            style={{ lineHeight: "1.4" }}
            title={citations[n - 1].anchorText}
          >
            {n}
          </sup>
        );
      }
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < para.length) nodes.push(para.slice(lastIndex));

    return <p key={pIdx}>{nodes}</p>;
  });
}

/* ── Corpus summary ───────────────────────────────────────── */

function CorpusSummary({
  summary,
  lang,
}: {
  summary: SampleRunOutput["corpusSummary"];
  lang: "da" | "en";
}) {
  const parts: string[] = [];
  // Provider-agnostic labels — same copy for Google Drive / OneDrive,
  // Gmail / Outlook, Google Calendar / Outlook Calendar. The provider is
  // an internal detail; the user sees the kind of work.
  const lbl = (src: string) =>
    lang === "da"
      ? src === "drive"
        ? "dokumenter"
        : src === "gmail"
        ? "e-mails"
        : "kalenderbegivenheder"
      : src === "drive"
      ? "documents"
      : src === "gmail"
      ? "emails"
      : "calendar events";

  for (const [src, count] of Object.entries(summary.itemsBySource)) {
    if (count > 0) parts.push(`${count} ${lbl(src)}`);
  }
  const rangeLine =
    summary.dateRangeStart && summary.dateRangeEnd
      ? `${formatShortDate(summary.dateRangeStart, lang)} — ${formatShortDate(summary.dateRangeEnd, lang)}`
      : "";

  return (
    <section className="mt-14 border-t border-[var(--border)] pt-6">
      <p
        className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[2px]"
        style={{ color: KICKER_RED }}
      >
        {lang === "da" ? "Hvad vi læste" : "What we read"}
      </p>
      <p className="font-serif text-[16px] leading-[1.6] text-[var(--ink-soft)]">
        {lang === "da"
          ? `I alt ${summary.totalItemsRead} elementer — ${parts.join(", ")}.`
          : `${summary.totalItemsRead} items total — ${parts.join(", ")}.`}
        {rangeLine && (
          <>
            {" "}
            <span className="text-[var(--ink-muted)] italic">{rangeLine}.</span>
          </>
        )}
      </p>
    </section>
  );
}

/* ── Failure state ─────────────────────────────────────────── */

function FailureState({ lang }: { lang: "da" | "en" }) {
  const t = (k: string) => WS[k]?.[lang] ?? k;
  return (
    <section className="border-t-[3px] border-[#ef4444] pt-10">
      <p
        className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[2px]"
        style={{ color: "#ef4444" }}
      >
        {t("fail_title")}
      </p>
      <h1 className="mb-6 font-sans text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
        {t("fail_title")}
      </h1>
      <p className="mb-8 max-w-[580px] font-serif text-[18px] leading-[1.6] text-[var(--ink-soft)]">
        {t("fail_body")}
      </p>
      <Link
        href="/ai-check"
        className="inline-flex items-center rounded-[10px] border border-[var(--ink)] bg-transparent px-6 py-3 font-sans text-[15px] font-medium text-[var(--ink)] no-underline transition hover:bg-[var(--ink)] hover:text-white"
      >
        {t("fail_retry")}
      </Link>
    </section>
  );
}

/* ── Helpers ───────────────────────────────────────────────── */

function pageTypeLabel(
  type: Page["type"],
  lang: "da" | "en",
  basis?: Page["basis"]
): string {
  if (type === "document_review") {
    if (basis === "recurring_pattern") {
      return lang === "da" ? "Dokumentmønster" : "Document pattern";
    }
    return lang === "da" ? "Dokumentgennemgang" : "Document review";
  }
  const map: Record<Page["type"], { da: string; en: string }> = {
    hidden_process: { da: "Skjult proces", en: "Hidden process" },
    people_pattern: { da: "Mønster om en person", en: "People pattern" },
    temporal_rhythm: { da: "Rytme i tid", en: "Temporal rhythm" },
    leak: { da: "Tab", en: "Leak" },
    strength: { da: "Styrke", en: "Strength" },
    blind_spot: { da: "Blind vinkel", en: "Blind spot" },
    strategic_theme: { da: "Strategisk tema", en: "Strategic theme" },
    stakeholder_map: { da: "Interessentkort", en: "Stakeholder map" },
    document_review: { da: "Dokumentgennemgang", en: "Document review" },
  };
  return map[type][lang];
}

function formatShortDate(iso: string, lang: "da" | "en"): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "da" ? "da-DK" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
