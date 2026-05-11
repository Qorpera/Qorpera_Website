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

const activeWorkRows = [
  ["Potential customer", "Review"],
  ["Service complaints", "Prepared"],
  ["Customer email", "Sent"],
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

function WorkExecutionModel() {
  return (
    <section
      aria-label="Qorpera Work execution model"
      className="work-machine-section"
    >
      <h1 className="sr-only">Work by Qorpera</h1>
      <div className="work-machine-scroll-shell">
        <div className="work-machine-sticky">
          <figure className="work-machine-visual">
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

                {workSituations.map((situation) => (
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
                ))}

                <div className="work-active-screen">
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
                          <div className="work-screen-status-row">
                            <span>Prepared draft</span>
                            <strong>Human review</strong>
                          </div>
                          <div className="work-screen-work-card">
                            <div className="work-screen-draft-head">
                              <span>Needs review</span>
                              <strong>Logo Land</strong>
                            </div>
                            <div className="work-screen-draft-lines">
                              <span />
                            <span />
                            <span />
                          </div>
                          <div className="work-screen-controls">
                            <span>Approve</span>
                            <span>Edit</span>
                            <span>Hold</span>
                          </div>
                        </div>
                        <div className="work-screen-queue">
                          {activeWorkRows.map(([label, state], index) => (
                            <div className={`work-screen-queue-row work-screen-queue-row-${index + 1}`} key={label}>
                              <span>{label}</span>
                              <strong>{state}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {workSituations.map((situation) => (
                      <div className={`work-screen-situation-card ${situation.screenClass}`} key={situation.screenClass}>
                        <div className="work-screen-situation-workspace">
                          <div className="work-screen-situation-copy">
                            <span className="work-screen-situation-company">{situation.company}</span>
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
                          <span>Approve</span>
                          <strong>Sent</strong>
                        </div>
                      </div>
                    ))}
                    <div className="work-send-pulse">Sent</div>
                    <div className="work-approval-cursor" />
                  </div>
                </div>
              </div>
            </div>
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
          </figure>
        </div>
      </div>

    </section>
  );
}

export function WorkDetailPage() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <main className="bg-[var(--surface)] text-[var(--ink)]">
      <WorkExecutionModel />

      <section className="mx-auto grid w-full max-w-[1548px] gap-5 px-6 py-16 lg:grid-cols-2 lg:px-10">
        {copy.details.map((detail, index) => (
          <FadeIn delay={index * 0.06} key={detail.title}>
            <article className="flex min-h-[390px] h-full flex-col border border-[rgba(15,17,23,0.18)] bg-[var(--surface-warm)] p-8 sm:p-10">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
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
                    <span className="mt-2 h-1.5 w-1.5 bg-[#d25845]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </FadeIn>
        ))}
      </section>

      <section className="mx-auto w-full max-w-[1548px] px-6 pb-24 lg:px-10">
        <FadeIn delay={0.08}>
          <Link
            href="/learn/tutorials?platform=work"
            className="group grid min-h-[320px] items-end border border-[rgba(15,17,23,0.2)] bg-[var(--ink)] p-8 text-white no-underline transition hover:bg-[var(--ink-soft)] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <div>
              <h2 className="max-w-[720px] font-sans text-[clamp(34px,5vw,72px)] font-bold leading-[0.96] tracking-[-0.04em]">
                {copy.ctaTitle}
              </h2>
              <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-white/72">
                {copy.ctaBody}
              </p>
            </div>
            <span className="mt-8 inline-flex h-12 items-center justify-center border border-white/36 px-5 font-sans text-sm font-bold text-white transition group-hover:bg-white group-hover:text-[var(--ink)] lg:mt-0">
              {copy.ctaLabel} -&gt;
            </span>
          </Link>
        </FadeIn>
      </section>
    </main>
  );
}
