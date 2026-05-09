"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion-primitives";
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
    title: "Logo Land launch signal",
    action: "Draft launch follow-up",
    countLabel: "4 inputs",
    bundleClass: "work-bundle-primary",
    draftClass: "work-draft-packet-primary",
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
    title: "Logo Land renewal review",
    action: "Prepare renewal agenda",
    countLabel: "3 inputs",
    bundleClass: "work-bundle-secondary",
    draftClass: "work-draft-packet-secondary",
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

const activeWorkRows = [
  ["Logo Land launch", "Review"],
  ["Renewal agenda", "Prepared"],
  ["Customer email", "Sent"],
] as const;

const draftLineWidths = ["92%", "74%", "86%", "58%"] as const;

function WorkSorterCell() {
  return (
    <div className="work-sorter-cell">
      <div className="work-sorter-mast" />
      <div className="work-sorter-head">
        <span className="work-sorter-scan" aria-hidden="true" />
        <span className="work-sorter-mark">Q</span>
      </div>

      <div className="work-sorter-arm-primary">
        <span className="work-sorter-shoulder" />
        <span className="work-sorter-upper" />
        <span className="work-sorter-forearm" />
        <span className="work-sorter-gripper" />
      </div>

      <div className="work-sorter-arm-side">
        <span className="work-sorter-shoulder" />
        <span className="work-sorter-upper" />
        <span className="work-sorter-forearm" />
        <span className="work-sorter-gripper" />
      </div>

    </div>
  );
}

function WorkDraftStation() {
  return (
    <div className="work-draft-station">
      <div className="work-draft-mast" />
      <div className="work-draft-head">
        <span />
        <strong>Q</strong>
      </div>
      <div className="work-draft-arm-primary">
        <span className="work-draft-shoulder" />
        <span className="work-draft-upper" />
        <span className="work-draft-forearm" />
        <span className="work-draft-gripper" />
      </div>

      <div className="work-draft-arm-side">
        <span className="work-draft-shoulder" />
        <span className="work-draft-upper" />
        <span className="work-draft-forearm" />
        <span className="work-draft-gripper" />
      </div>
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
                <div className="work-input-chute">
                  <div className="work-input-chute-core">
                    <span className="work-input-port" />
                    <span className="work-input-port" />
                    <span className="work-input-port" />
                  </div>
                  <div className="work-input-chute-mouth" />
                </div>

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

                <div className={`work-bundle ${primarySituation.bundleClass}`}>
                  <div className="work-bundle-icons">
                    {primarySituation.inputs.map((input) => (
                      <span key={input.id}>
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
                  <strong>{primarySituation.title}</strong>
                  <span>{primarySituation.countLabel}</span>
                </div>

                <div className={`work-bundle ${secondarySituation.bundleClass}`}>
                  <div className="work-bundle-icons">
                    {secondarySituation.inputs.map((input) => (
                      <span key={`${input.id}-second-situation`}>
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
                  <strong>Proactive work</strong>
                  <span>{secondarySituation.countLabel}</span>
                </div>

                <WorkDraftStation />

                {workSituations.map((situation) => (
                  <div className={`work-draft-packet ${situation.draftClass}`} key={situation.draftClass}>
                    <div className="work-draft-packet-top">
                      <strong>{situation.action}</strong>
                      <span>Ready</span>
                    </div>
                    <div className="work-draft-packet-lines">
                      {draftLineWidths.map((width, index) => (
                        <span key={`${situation.id}-${width}-${index}`} style={{ width }} />
                      ))}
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
                        <span className="work-screen-situation-company">{situation.company}</span>
                        <strong>{situation.title}</strong>
                        <p>{situation.action}</p>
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
