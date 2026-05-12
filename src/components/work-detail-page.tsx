"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion-primitives";
import { QorperaAtlasFigure } from "@/components/qorpera-atlas-figure";
import { useLang } from "@/lib/lang-context";

const COPY = {
  en: {
    srTitle: "Work by Qorpera",
    details: [
      {
        label: "01",
        title: "Proposals with evidence",
        body:
          "Work turns detected situations into prepared output: what happened, why it matters, what Qorpera recommends, and the draft or workflow needed to act.",
        points: [
          "Source context stays attached to every proposal.",
          "Uncertainty is visible before a decision is made.",
          "Drafts, follow-ups, briefs, and work packages start ready for review.",
        ],
      },
      {
        label: "02",
        title: "Approval before action",
        body:
          "The product is designed for repeated supervision. People can approve, edit, reject, or delegate only after the work has earned trust.",
        points: [
          "Approval surfaces keep humans in control of external action.",
          "Every decision improves the operating record for that situation type.",
          "Safe automation starts with review, not silent autonomy.",
        ],
      },
    ],
    ctaTitle: "See Work in motion.",
    ctaBody:
      "Open the Work walkthrough to see the situation feed, draft review, approval controls, and longer work packages in sequence.",
    ctaLabel: "Open Work walkthrough",
  },
  da: {
    srTitle: "Work by Qorpera",
    details: [
      {
        label: "01",
        title: "Proposals with evidence",
        body:
          "Work turns detected situations into prepared output: what happened, why it matters, what Qorpera recommends, and the draft or workflow needed to act.",
        points: [
          "Source context stays attached to every proposal.",
          "Uncertainty is visible before a decision is made.",
          "Drafts, follow-ups, briefs, and work packages start ready for review.",
        ],
      },
      {
        label: "02",
        title: "Approval before action",
        body:
          "The product is designed for repeated supervision. People can approve, edit, reject, or delegate only after the work has earned trust.",
        points: [
          "Approval surfaces keep humans in control of external action.",
          "Every decision improves the operating record for that situation type.",
          "Safe automation starts with review, not silent autonomy.",
        ],
      },
    ],
    ctaTitle: "See Work in motion.",
    ctaBody:
      "Open the Work walkthrough to see the situation feed, draft review, approval controls, and longer work packages in sequence.",
    ctaLabel: "Open Work walkthrough",
  },
} as const;

const workSituations = [
  {
    id: "primary",
    company: "Logo Land",
    title: "Potential customer",
    action: "Draft customer follow-up",
    files: [
      {
        name: "Customer-brief.doc",
        favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico",
      },
      {
        name: "Signal-sheet.xlsx",
        favicon: "https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico",
      },
      {
        name: "Review-route.doc",
        favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico",
      },
    ],
    situationClass: "work-situation-card-primary",
    screenClass: "work-screen-situation-card-primary",
    inputs: [
      {
        id: "email",
        favicon: "https://outlook.live.com/favicon.ico",
        iconClass: "work-input-icon-email",
        label: "Email",
        tone: "warm",
      },
      {
        id: "document",
        favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico",
        iconClass: "work-input-icon-document",
        label: "Document",
        tone: "paper",
      },
      {
        id: "spreadsheet",
        favicon: "https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico",
        iconClass: "work-input-icon-spreadsheet",
        label: "Spreadsheet",
        tone: "sheet",
      },
      {
        id: "news",
        favicon: "https://www.google.com/s2/favicons?domain=news.google.com&sz=64",
        iconClass: "work-input-icon-news",
        label: "Google News",
        tone: "news",
      },
    ],
  },
  {
    id: "secondary",
    company: "Logo Land",
    title: "Service complaints",
    action: "Prepare service response",
    files: [
      {
        name: "Complaint-response.doc",
        favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico",
      },
      {
        name: "Service-log.xlsx",
        favicon: "https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico",
      },
      {
        name: "Escalation-notes.doc",
        favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico",
      },
    ],
    situationClass: "work-situation-card-secondary",
    screenClass: "work-screen-situation-card-secondary",
    inputs: [
      {
        id: "email",
        favicon: "https://outlook.live.com/favicon.ico",
        iconClass: "work-input-icon-email",
        label: "Email",
        tone: "warm",
      },
      {
        id: "crm",
        favicon: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=64",
        iconClass: "work-input-icon-crm",
        label: "CRM signal",
        tone: "signal",
      },
      {
        id: "calendar",
        favicon: "https://calendar.google.com/googlecalendar/images/favicons_2020q4/calendar_31.ico",
        iconClass: "work-input-icon-calendar",
        label: "Calendar",
        tone: "calendar",
      },
    ],
  },
] as const;

const [primarySituation, secondarySituation] = workSituations;

const workSituationDraftLineCount = 11;
const screenSituationDraftLineCount = 8;

const workSituationTrace = [
  ["context", "Scan attached inputs"],
  ["signals", "Extract fresh signals"],
  ["playbook", "Match company playbook"],
  ["similar", "Compare precedents"],
  ["stakeholders", "Resolve stakeholders"],
  ["risks", "Score risk window"],
  ["draft", "Assemble draft"],
  ["handoff", "Prepare review route"],
] as const;

const screenSituationRows = [
  { group: "Active situations", title: "Renewal check-in", state: "Active", rowClass: "work-screen-situation-row-active" },
  { group: "Active situations", title: "Ops handoff", state: "Active", rowClass: "work-screen-situation-row-active" },
  { group: "Pending situations", title: "Invoice follow-up", state: "Pending", rowClass: "work-screen-situation-row-pending" },
  { group: "Pending situations", title: "Vendor review", state: "Pending", rowClass: "work-screen-situation-row-pending" },
  { group: "Complete situations", title: "Customer email", state: "Complete", rowClass: "work-screen-situation-row-complete" },
] as const;

function WorkSorterCell() {
  return (
    <div className="work-sorter-cell">
      <span className="work-sorter-shadow" aria-hidden="true" />
      <span className="work-sorter-figure-frame">
        <QorperaAtlasFigure
          className="work-sorter-figure"
          height={132}
          sideSpread={0.75}
          tileSize={24.5}
          title="Qorpera Work"
          width={132}
        />
      </span>
    </div>
  );
}

function HomepageWorkGroundFigure() {
  return (
    <span className="homepage-work-ground-figure">
      <span className="homepage-work-ground-face">
        <span className="homepage-work-ground-eye homepage-work-ground-eye-left" />
        <span className="homepage-work-ground-eye homepage-work-ground-eye-right" />
      </span>
      <span className="homepage-work-ground-body" />
      <span className="homepage-work-ground-hand homepage-work-ground-hand-left" />
      <span className="homepage-work-ground-hand homepage-work-ground-hand-right" />
      <span className="homepage-work-ground-foot homepage-work-ground-foot-left" />
      <span className="homepage-work-ground-foot homepage-work-ground-foot-right" />
    </span>
  );
}

function HomepageWorkScreenFigures() {
  const face = (
    <span className="homepage-work-screen-face">
      <span className="homepage-work-screen-eye" />
      <span className="homepage-work-screen-eye" />
    </span>
  );

  return (
    <div className="homepage-work-screen-figures" aria-hidden="true">
      <span className="homepage-work-screen-peeker homepage-work-screen-peeker-top">
        <span className="homepage-work-screen-hand homepage-work-screen-hand-top-left" />
        <span className="homepage-work-screen-hand homepage-work-screen-hand-top-right" />
        {face}
      </span>
      <HomepageWorkGroundFigure />
      <span className="homepage-work-screen-peeker homepage-work-screen-peeker-bottom">
        <span className="homepage-work-screen-hand homepage-work-screen-hand-bottom-grip" />
        {face}
        <span className="homepage-work-screen-body" />
        <span className="homepage-work-screen-free-arm" />
        <span className="homepage-work-screen-leg homepage-work-screen-leg-left" />
        <span className="homepage-work-screen-leg homepage-work-screen-leg-right" />
      </span>
    </div>
  );
}

function WorkMachineFigure({
  className = "",
  showCta = true,
  showHomepageScreenFigures = false,
}: {
  className?: string;
  showCta?: boolean;
  showHomepageScreenFigures?: boolean;
}) {
  const figureClassName = className
    ? `work-machine-visual ${className}`
    : "work-machine-visual";

  return (
          <figure className={figureClassName}>
            <div className="work-machine-stage">
              <div className="work-visual-brand">Qorpera Work</div>
              <div className="work-assembly-line" aria-hidden="true">
                <div className="work-conveyor">
                  <div className="work-conveyor-frame">
                    <div className="work-conveyor-rail work-conveyor-rail-top" />
                    <div className="work-conveyor-belt">
                      {Array.from({ length: 24 }).map((_, index) => (
                        <span className="work-conveyor-plate" key={index} />
                      ))}
                    </div>
                    <div className="work-conveyor-rail work-conveyor-rail-bottom" />
                    <div className="work-conveyor-side work-conveyor-side-left" />
                    <div className="work-conveyor-side work-conveyor-side-right" />
                  </div>
                </div>

                {primarySituation.inputs.map((input) => (
                  <div
                    aria-label={`${primarySituation.title} ${input.label}`}
                    className={`work-input-token work-input-token-${input.tone} work-input-token-${input.id}`}
                    key={input.label}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      className={`work-input-icon ${input.iconClass}`}
                      decoding="async"
                      draggable={false}
                      height={34}
                      loading="eager"
                      src={input.favicon}
                      width={34}
                    />
                  </div>
                ))}

                {secondarySituation.inputs.map((input) => (
                  <div
                    aria-label={`${secondarySituation.title} ${input.label}`}
                    className={`work-input-token work-input-token-secondary work-input-token-${input.tone} work-input-token-${input.id}-secondary`}
                    key={`${input.label}-second-batch`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      className={`work-input-icon ${input.iconClass}`}
                      decoding="async"
                      draggable={false}
                      height={34}
                      loading="eager"
                      src={input.favicon}
                      width={34}
                    />
                  </div>
                ))}

                <WorkSorterCell />

                {!showHomepageScreenFigures ? workSituations.map((situation) => (
                  <div className={`work-situation-card ${situation.situationClass}`} key={situation.situationClass}>
                    <div className="work-situation-surface">
                      <div className="work-situation-verification">
                        <div className="work-situation-verification-copy">
                          <span className="work-situation-verification-state work-situation-verification-state-pending">
                            Verifying...
                          </span>
                          <strong className="work-situation-verification-state work-situation-verification-state-complete">
                            Verified
                          </strong>
                        </div>
                        <span className="work-situation-verification-meter" aria-hidden="true" />
                      </div>
                      <span className="work-situation-status" aria-hidden="true">
                        <span className="work-processing-cog" />
                      </span>
                      <div className="work-situation-frame">
                        <div className="work-situation-main">
                          <div className="work-situation-icons">
                            {situation.inputs.map((input) => (
                              <span key={`${situation.id}-${input.id}-situation`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  alt=""
                                  decoding="async"
                                  draggable={false}
                                  height={18}
                                  loading="eager"
                                  src={input.favicon}
                                  width={18}
                                />
                              </span>
                            ))}
                          </div>
                          <strong>{situation.title}</strong>
                        </div>
                      </div>
                      <div className="work-situation-trace">
                        <div className="work-situation-trace-track">
                          <div className="work-situation-trace-roll">
                            {workSituationTrace.map(([id, label]) => (
                              <span
                                className={`work-situation-trace-roll-row work-situation-trace-roll-${id}`}
                                key={`${situation.id}-${id}-roll`}
                              >
                                <strong className="work-situation-trace-text">{label}</strong>
                              </span>
                            ))}
                          </div>
                          <div className="work-situation-trace-hold">
                            {workSituationTrace.slice(-3).map(([id, label]) => (
                              <span
                                className={`work-situation-trace-hold-line work-situation-trace-hold-${id}`}
                                key={`${situation.id}-${id}-hold`}
                              >
                                <strong className="work-situation-trace-text">{label}</strong>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="work-situation-document">
                        <span className="work-situation-document-label">Draft proposal</span>
                        <strong className="work-situation-document-title">{situation.action}</strong>
                        <div className="work-situation-document-lines">
                          {Array.from({ length: workSituationDraftLineCount }).map((_, lineIndex) => (
                            <span key={`${situation.id}-draft-line-${lineIndex}`} />
                          ))}
                        </div>
                      </div>
                      <div className="work-situation-document-attachments">
                        {situation.files.slice(0, 2).map((file) => (
                          <span
                            className="work-situation-document-attachment"
                            data-attachment-type={file.name.endsWith(".xlsx") ? "xlsx" : "doc"}
                            key={`${situation.id}-${file.name}`}
                          >
                            <span className="work-situation-document-file" aria-hidden="true">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                alt=""
                                className="work-situation-document-attachment-icon"
                                decoding="async"
                                draggable={false}
                                height={14}
                                loading="eager"
                                src={file.favicon}
                                width={14}
                              />
                            </span>
                            <span>{file.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )) : null}

                <div className="work-active-screen">
                  {showHomepageScreenFigures ? <HomepageWorkScreenFigures /> : null}
                  <div className="work-screen-panel">
                    <div className="work-screen-chrome" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="work-screen-top">
                      <span>Active work</span>
                      <strong>Supervisor view</strong>
                    </div>
                    <div className="work-screen-layout">
                      <div className="work-screen-sidebar" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="work-screen-main">
                        <div className="work-screen-work-card work-screen-situation-list">
                          <div className="work-screen-situation-list-head">
                            <span>Existing situations</span>
                            <strong>Situation rows</strong>
                          </div>
                          <div className="work-screen-situation-stage">
                            <div className="work-screen-situation-row work-screen-situation-row-incoming work-screen-situation-row-incoming-secondary">
                              <span>Pending situations</span>
                              <strong>Service complaints</strong>
                              <em>New situation</em>
                            </div>
                            <div className="work-screen-situation-row work-screen-situation-row-incoming work-screen-situation-row-incoming-primary">
                              <span>Pending situations</span>
                              <strong>Potential customer</strong>
                              <em>New situation</em>
                            </div>
                            {workSituations.map((situation) => (
                              <div className={`work-screen-situation-card ${situation.screenClass}`} key={situation.screenClass}>
                                <div className="work-screen-situation-workspace">
                                  <div className="work-screen-situation-copy">
                                    <strong>{situation.title}</strong>
                                    <p>{situation.action}</p>
                                  </div>
                                  <div className="work-screen-situation-draft-lines" aria-hidden="true">
                                    {Array.from({ length: screenSituationDraftLineCount }).map((_, lineIndex) => (
                                      <span key={`${situation.id}-screen-draft-line-${lineIndex}`} />
                                    ))}
                                  </div>
                                  <div className="work-screen-situation-files">
                                    {situation.files.slice(0, 2).map((file) => (
                                      <span
                                        className="work-screen-situation-file"
                                        data-attachment-type={file.name.endsWith(".xlsx") ? "xlsx" : "doc"}
                                        key={`${situation.id}-screen-${file.name}`}
                                      >
                                        <span className="work-screen-situation-file-icon" aria-hidden="true">
                                          {/* eslint-disable-next-line @next/next/no-img-element */}
                                          <img
                                            alt=""
                                            decoding="async"
                                            draggable={false}
                                            height={14}
                                            loading="eager"
                                            src={file.favicon}
                                            width={14}
                                          />
                                        </span>
                                        <span>{file.name}</span>
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div className="work-screen-situation-actions">
                                  <span className="work-screen-approve-button">
                                    <span className="work-screen-approve-button-label">Approve</span>
                                    <span className="work-screen-approved-button-label">Approved</span>
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="work-screen-queue work-screen-situation-row-stack">
                            {screenSituationRows.map((row, index) => (
                              <div
                                className={`work-screen-situation-row work-screen-queue-row work-screen-queue-row-${index + 1} ${row.rowClass}`}
                                key={`${row.group}-${row.title}`}
                              >
                                <span>{row.group}</span>
                                <strong>{row.title}</strong>
                                <em>{row.state}</em>
                              </div>
                            ))}
                          </div>
                          <div className="work-screen-completed-row-stage">
                            <div className="work-screen-situation-row work-screen-situation-row-completed">
                              <span>Complete situations</span>
                              <strong>Service complaints</strong>
                              <em>Completed</em>
                            </div>
                            <div className="work-screen-situation-row work-screen-situation-row-completed work-screen-situation-row-completed-primary">
                              <span>Complete situations</span>
                              <strong>Potential customer</strong>
                              <em>Completed</em>
                            </div>
                          </div>
                          <div className="work-screen-controls work-screen-list-controls" aria-hidden="true">
                            <span>Approve</span>
                            <span>Edit</span>
                            <span>Hold</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <svg
                      aria-hidden="true"
                      className="work-approval-cursor"
                      focusable="false"
                      viewBox="0 0 30 34"
                    >
                      <path
                        className="work-approval-cursor-arrow"
                        d="M4 3.5 4 30.5 12.3 22.5 16.3 31.2 21.4 28.9 17.2 20.7 26.8 20.7 4 3.5Z"
                        fill="#fff"
                        stroke="#111"
                        strokeLinejoin="round"
                        strokeWidth={3}
                      />
                      <path
                        className="work-approval-cursor-pointer"
                        d="M12 3.5c1.45 0 2.6 1.15 2.6 2.6v8.2l0.85-0.9c0.78-0.84 2.1-0.9 2.96-0.12 0.4 0.36 0.62 0.83 0.68 1.33 0.9-0.42 2.02-0.2 2.68 0.58 0.35 0.42 0.53 0.93 0.53 1.45 0.82-0.2 1.72 0.08 2.28 0.78 0.48 0.6 0.62 1.4 0.38 2.13l-1.5 5.4c-0.78 2.78-3.32 4.7-6.22 4.7h-3.22c-2.08 0-4.02-1.04-5.17-2.77l-4.02-6.05c-0.56-0.84-0.35-1.97 0.47-2.55 0.76-0.54 1.8-0.43 2.43 0.26l2.67 2.88V6.1c0-1.45 1.15-2.6 2.6-2.6Z"
                        fill="#fff"
                        stroke="#111"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.6}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            {showCta ? (
              <figcaption className="work-visual-cta">
                <h3>
                  <span className="work-visual-cta-line">
                    Wake up to <span className="work-visual-cta-emphasis">Drafts</span>,
                  </span>
                  <span className="work-visual-cta-action-row">
                    <span>not <span className="work-visual-cta-emphasis">Tasks</span></span>
                    <Link href="/signup?product=qorpera-work">Try Work</Link>
                  </span>
                </h3>
              </figcaption>
            ) : null}
          </figure>
  );
}

function WorkHero() {
  return (
    <section aria-labelledby="work-page-title" className="work-page-hero">
      <div className="work-page-hero-panel">
        <div className="work-page-hero-copy">
          <h1 id="work-page-title">
            <span>Qorpera</span>
            {" "}
            <span>Work</span>
          </h1>
          <p>Get started with AI-Supervised work</p>
          <Link href="/signup?product=qorpera-work">Try Work</Link>
        </div>
        <div className="work-page-hero-art">
          <WorkHomepageVisual />
        </div>
      </div>
    </section>
  );
}

export function WorkExecutionModel() {
  return (
    <section
      aria-label="Qorpera Work execution model"
      className="work-machine-section"
    >
      <h1 className="sr-only">Work by Qorpera</h1>
      <div className="work-machine-scroll-shell">
        <div className="work-machine-sticky">
          <WorkMachineFigure />
        </div>
      </div>

    </section>
  );
}

export function WorkHomepageVisual() {
  return (
    <div className="homepage-work-visual" aria-hidden="true">
      <WorkMachineFigure
        className="work-machine-visual-homepage"
        showCta={false}
        showHomepageScreenFigures
      />
    </div>
  );
}

export function WorkDetailPage() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <main className="bg-[var(--surface)] text-[var(--ink)]">
      <WorkHero />

      <div id="work-details" className="product-page-lower-band work-page-lower-band">
        <section className="product-page-detail-grid work-page-details-grid">
          {copy.details.map((detail, index) => (
            <FadeIn delay={index * 0.06} key={detail.title}>
              <article className="flex min-h-[390px] h-full flex-col border border-[rgba(15,17,23,0.14)] bg-white p-8 sm:p-10">
                <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[rgba(15,17,23,0.58)]">
                  {detail.label}
                </p>
                <h2 className="mt-6 max-w-[560px] font-sans text-[clamp(30px,4.2vw,58px)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--ink)]">
                  {detail.title}
                </h2>
                <p className="mt-7 max-w-[620px] text-[17px] leading-relaxed text-[var(--ink-soft)]">
                  {detail.body}
                </p>
                <ul className="mt-8 space-y-3 font-sans text-[14px] leading-relaxed text-[var(--ink)]">
                  {detail.points.map((point) => (
                    <li className="grid grid-cols-[12px_1fr] gap-3" key={point}>
                      <span className="mt-2 h-1.5 w-1.5 bg-[rgba(15,17,23,0.34)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </section>

        <section className="product-page-cta-section">
          <FadeIn delay={0.08}>
            <Link
              href="/learn/tutorials?platform=work"
              className="group grid min-h-[320px] items-end border border-[rgba(15,17,23,0.2)] bg-[var(--ink)] p-8 text-white no-underline transition hover:bg-[var(--accent)] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
            >
              <div>
                <h2 className="max-w-[720px] font-sans text-[clamp(34px,5vw,72px)] font-bold leading-[0.96] tracking-[-0.04em]">
                  {copy.ctaTitle}
                </h2>
                <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-white/72">
                  {copy.ctaBody}
                </p>
              </div>
              <span className="mt-8 inline-flex h-12 items-center justify-center border border-white/36 px-5 font-sans text-sm font-bold text-white transition group-hover:bg-white group-hover:text-[var(--accent)] lg:mt-0">
                {copy.ctaLabel} -&gt;
              </span>
            </Link>
          </FadeIn>
        </section>
      </div>
    </main>
  );
}
