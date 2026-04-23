import { sendEmail } from "@/lib/email";
import type {
  SampleRunOutput,
  Page,
  Citation,
  Contradiction,
  DownstreamEffect,
} from "./pipeline-schema";

/* ──────────────────────────────────────────────────────────────
   Wiki sample — email delivery.

   Editorial HTML email that matches the waiting-page register:
   warm paper, red kickers, Georgia serif body, inline-styled and
   max-width 600px for mobile. No JS, no custom fonts, no <style>
   tags (Gmail strips some of those). Tables for layout where
   Outlook would otherwise misbehave.

   Plain-text alternative is generated from the same data so
   clients without HTML rendering still get a readable report.
   ────────────────────────────────────────────────────────────── */

// Email-safe colour tokens — match the waiting page's CSS vars visually
const C = {
  ink: "#0f1117",
  inkSoft: "#3d4152",
  inkMuted: "#6b7089",
  surface: "#ece8de",
  surfaceWarm: "#f5f4f1",
  border: "#d8d3c4",
  red: "#d25845",
  white: "#ffffff",
};

// Fonts — stick to web-safe stacks. Waiting page uses Newsreader + DM Sans;
// email falls back to Georgia + Helvetica which carry the same editorial feel.
const FONT_SERIF = "Georgia, 'Times New Roman', serif";
const FONT_SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const FONT_MONO = "'SF Mono', 'Courier New', monospace";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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

function pageTypeLabel(
  type: Page["type"],
  lang: "da" | "en",
  basis?: Page["basis"]
): string {
  if (type === "document_review") {
    if (basis === "recurring_pattern") return lang === "da" ? "Dokumentmønster" : "Document pattern";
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

/* ── Inline citation rendering ────────────────────────────── */

/**
 * Replaces [[cite:N]] markers in body text with superscript numeric spans.
 * Paragraph splitting on blank lines. Output is safe HTML (we escape body
 * content before replacing markers).
 */
function renderBodyHTML(body: string, citations: Citation[]): string {
  const paragraphs = body.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
  return paragraphs
    .map((para) => {
      // Escape the paragraph first, then re-inject citation HTML
      const escaped = esc(para);
      const withCites = escaped.replace(/\[\[cite:(\d+)\]\]/g, (_m, ns) => {
        const n = parseInt(ns, 10);
        if (n < 1 || n > citations.length) return "";
        return `<sup style="display:inline-block;margin-left:2px;padding:1px 4px;background:${C.ink};color:${C.white};font-family:${FONT_SANS};font-size:9px;font-weight:600;border-radius:2px;line-height:1.3;">${n}</sup>`;
      });
      return `<p style="margin:0 0 18px 0;font-family:${FONT_SERIF};font-size:16px;line-height:1.7;color:${C.inkSoft};">${withCites}</p>`;
    })
    .join("\n");
}

function renderCitationsIndex(citations: Citation[], lang: "da" | "en"): string {
  if (citations.length === 0) return "";
  const rows = citations
    .map(
      (c, i) => `
        <tr>
          <td style="padding:4px 8px 4px 0;vertical-align:top;font-family:${FONT_SANS};font-size:12px;font-weight:600;color:${C.ink};width:24px;">${i + 1}.</td>
          <td style="padding:4px 0;font-family:${FONT_SANS};font-size:12px;line-height:1.55;color:${C.inkSoft};">
            <span style="color:${C.ink};">${esc(c.anchorText)}</span>
            <span style="color:${C.inkMuted};"> · ${esc(c.source)}${c.timestamp ? ` · ${esc(formatShortDate(c.timestamp, lang))}` : ""}</span>
          </td>
        </tr>`
    )
    .join("");
  return `
    <div style="margin-top:24px;padding-top:16px;border-top:1px solid ${C.border};">
      <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.inkMuted};">
        ${lang === "da" ? "Kilder" : "Sources"}
      </p>
      <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        ${rows}
      </table>
    </div>`;
}

function renderContradictions(
  contradictions: Contradiction[] | undefined,
  lang: "da" | "en"
): string {
  if (!contradictions || contradictions.length === 0) return "";
  const items = contradictions
    .map(
      (c) => `
        <div style="margin-bottom:16px;padding-left:14px;border-left:1px solid ${C.border};">
          <p style="margin:0 0 6px 0;font-family:${FONT_SERIF};font-size:15px;line-height:1.6;color:${C.ink};font-weight:500;">${esc(c.claim)}</p>
          <p style="margin:0 0 6px 0;font-family:${FONT_SERIF};font-size:15px;line-height:1.6;font-style:italic;color:${C.inkSoft};">
            <span style="font-family:${FONT_SANS};font-style:normal;font-size:10.5px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:${C.inkMuted};">${lang === "da" ? "Qorpera ville" : "Qorpera would"}: </span>
            ${esc(c.proposedUpdate)}
          </p>
          ${
            c.affectedItemIds.length > 0
              ? `<p style="margin:0;font-family:${FONT_SANS};font-size:11px;color:${C.inkMuted};">${lang === "da" ? "Påvirker" : "Affects"} ${c.affectedItemIds.length} ${lang === "da" ? "andre elementer" : "other items"}</p>`
              : ""
          }
        </div>`
    )
    .join("");
  return `
    <div style="margin-top:24px;">
      <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
        ${lang === "da" ? "Modsætninger + propagation" : "Contradictions + propagation"}
      </p>
      ${items}
    </div>`;
}

function renderDownstream(
  effects: DownstreamEffect[] | undefined,
  lang: "da" | "en"
): string {
  if (!effects || effects.length === 0) return "";
  const items = effects
    .map(
      (d) => `
        <p style="margin:0 0 10px 0;font-family:${FONT_SERIF};font-size:15px;line-height:1.6;color:${C.inkSoft};">${esc(d.summary)}</p>`
    )
    .join("");
  return `
    <div style="margin-top:24px;">
      <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
        ${lang === "da" ? "Observerede ringvirkninger" : "Observed downstream effects"}
      </p>
      ${items}
    </div>`;
}

/* ── Full page card ──────────────────────────────────────── */

function renderPageCard(page: Page, index: number, lang: "da" | "en"): string {
  const typeLabel = pageTypeLabel(page.type, lang, page.basis);
  const bodyHTML = renderBodyHTML(page.body, page.citations);

  return `
    <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-bottom:48px;">
      <tr>
        <td style="padding:0;">
          <!-- Kicker -->
          <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;">
            <span style="color:${C.red};">${String(index + 1).padStart(2, "0")}</span>
            <span style="color:${C.inkMuted};"> &nbsp;·&nbsp; ${esc(typeLabel)}</span>
          </p>

          <!-- Title -->
          <h2 style="margin:0 0 14px 0;font-family:${FONT_SANS};font-size:24px;font-weight:700;line-height:1.2;letter-spacing:-0.5px;color:${C.ink};">
            ${esc(page.title)}
          </h2>

          <!-- Summary -->
          <p style="margin:0 0 20px 0;font-family:${FONT_SERIF};font-size:18px;font-style:italic;line-height:1.55;color:${C.ink};">
            ${esc(page.summary)}
          </p>

          <!-- Body -->
          ${bodyHTML}

          <!-- Why it matters -->
          <div style="margin-top:20px;padding-left:14px;border-left:3px solid ${C.ink};">
            <p style="margin:0 0 6px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
              ${lang === "da" ? "Hvorfor det betyder noget" : "Why this matters"}
            </p>
            <p style="margin:0;font-family:${FONT_SERIF};font-size:16px;font-style:italic;line-height:1.6;color:${C.ink};">
              ${esc(page.whyItMatters)}
            </p>
          </div>

          ${renderContradictions(page.contradictions, lang)}
          ${renderDownstream(page.downstreamEffects, lang)}

          <!-- What Qorpera would track next -->
          <div style="margin-top:24px;padding-top:16px;border-top:1px solid ${C.border};">
            <p style="margin:0 0 6px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.inkMuted};">
              ${lang === "da" ? "Hvad Qorpera ville følge" : "What Qorpera would track next"}
            </p>
            <p style="margin:0;font-family:${FONT_SERIF};font-size:15px;line-height:1.65;color:${C.inkSoft};">
              ${esc(page.whatQorperaWouldTrackNext)}
            </p>
          </div>

          ${renderCitationsIndex(page.citations, lang)}
        </td>
      </tr>
    </table>`;
}

/* ── Teaser + corpus summary ──────────────────────────────── */

function renderTeaser(
  teaser: SampleRunOutput["whatElseWeWouldBuild"],
  lang: "da" | "en"
): string {
  if (teaser.length === 0) return "";
  const rows = teaser
    .map(
      (t, i) => `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid ${C.border};vertical-align:top;">
            <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="width:48px;padding-right:12px;vertical-align:top;font-family:${FONT_SANS};font-size:12px;font-weight:600;letter-spacing:2px;color:${C.red};">
                  ${String(i + 1).padStart(2, "0")}
                </td>
                <td>
                  <p style="margin:0 0 4px 0;font-family:${FONT_SANS};font-size:15px;font-weight:600;letter-spacing:-0.2px;color:${C.ink};">${esc(t.title)}</p>
                  <p style="margin:0;font-family:${FONT_SERIF};font-size:14px;line-height:1.55;color:${C.inkSoft};">${esc(t.oneLiner)}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    )
    .join("");
  return `
    <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-top:40px;padding-top:32px;border-top:1px solid ${C.ink};">
      <tr><td>
        <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
          ${lang === "da" ? "Med fuld adgang" : "With full access"}
        </p>
        <h3 style="margin:0 0 12px 0;font-family:${FONT_SANS};font-size:22px;font-weight:700;line-height:1.2;letter-spacing:-0.3px;color:${C.ink};">
          ${lang === "da" ? "Sider mere vi ville have bygget" : "More pages we would have built"}
        </h3>
        <p style="margin:0 0 18px 0;font-family:${FONT_SERIF};font-size:14px;font-style:italic;line-height:1.55;color:${C.inkMuted};">
          ${lang === "da" ? "Stubbe — mønstre vi så, men ikke skrev op. I produktet ville de blive bygget med samme metode som ovenfor." : "Stubs — patterns we saw but didn't spend time writing up. In the product they'd be built using the same method as above."}
        </p>
      </td></tr>
      ${rows}
    </table>`;
}

function renderCorpus(
  summary: SampleRunOutput["corpusSummary"],
  lang: "da" | "en"
): string {
  const parts: string[] = [];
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
  const range =
    summary.dateRangeStart && summary.dateRangeEnd
      ? `${formatShortDate(summary.dateRangeStart, lang)} — ${formatShortDate(summary.dateRangeEnd, lang)}`
      : "";

  return `
    <div style="margin-top:32px;padding-top:20px;border-top:1px solid ${C.border};">
      <p style="margin:0 0 8px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
        ${lang === "da" ? "Hvad vi læste" : "What we read"}
      </p>
      <p style="margin:0;font-family:${FONT_SERIF};font-size:15px;line-height:1.6;color:${C.inkSoft};">
        ${lang === "da" ? `I alt ${summary.totalItemsRead} elementer` : `${summary.totalItemsRead} items total`}
        ${parts.length ? ` — ${parts.join(", ")}` : ""}.
        ${range ? `<span style="color:${C.inkMuted};font-style:italic;"> ${esc(range)}.</span>` : ""}
      </p>
    </div>`;
}

/* ── Full email HTML ──────────────────────────────────────── */

function renderHTML(opts: {
  companyName: string;
  lang: "da" | "en";
  runOutput: SampleRunOutput;
}): string {
  const { companyName, lang, runOutput } = opts;
  const isDA = lang === "da";

  const headline =
    runOutput.modeSignal === "accuracy"
      ? isDA
        ? "Det vi kortlagde med præcision fra jeres data"
        : "What we mapped with precision from your data"
      : isDA
      ? "Mønstre vi fandt i jeres egne dokumenter og kommunikation"
      : "Patterns we found in your own documents and communication";

  const lead = isDA
    ? "Hver side er bygget udelukkende på mønstre fra jeres egne dokumenter og kommunikation — ikke fra gæt eller branchenormer. Vi skriver kun det vi kan bakke op."
    : "Every page is built solely from patterns in your own documents and communication — not from guesswork or industry norms. We only write what we can back up.";

  const pagesHTML = runOutput.pages.map((p, i) => renderPageCard(p, i, lang)).join("\n");

  const ctaTitle = isDA
    ? "Forestil jer det på hele jeres værktøjsstak"
    : "Imagine it across your entire tool stack";
  const ctaBody = isDA
    ? "Dette kom fra fem til ti minutters scanning af én forbindelse. Qorpera forbinder til alle jeres forretningsværktøjer og bygger vidensbasen kontinuerligt — I får hundredvis af sider, ikke tre."
    : "This came from five to ten minutes scanning one connection. Qorpera connects to every business tool you use and builds the wiki continuously — you get hundreds of pages, not three.";
  const ctaBtn = isDA ? "Kom i gang med Qorpera →" : "Get started with Qorpera →";

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${esc(isDA ? `Qorpera har analyseret ${companyName}` : `Qorpera has analysed ${companyName}`)}</title>
</head>
<body style="margin:0;padding:0;background:${C.surface};">
  <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;background:${C.surface};border-collapse:collapse;">
    <tr>
      <td align="center" style="padding:24px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;border-collapse:collapse;">
          <!-- Brand bar -->
          <tr><td style="height:3px;background:${C.ink};line-height:3px;font-size:0;">&nbsp;</td></tr>

          <!-- Header -->
          <tr>
            <td style="padding:24px 24px 0 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;">
                <tr>
                  <td style="font-family:${FONT_SANS};font-size:20px;font-weight:700;letter-spacing:-0.5px;color:${C.ink};">Qorpera</td>
                  <td align="right" style="font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">AI-${isDA ? "Tjek" : "Check"}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td style="padding:32px 24px 24px 24px;border-bottom:3px solid ${C.ink};">
              <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
                ${isDA ? "Rapport" : "Report"}${companyName ? ` · ${esc(companyName)}` : ""}
              </p>
              <h1 style="margin:0;font-family:${FONT_SANS};font-size:30px;font-weight:800;line-height:1.15;letter-spacing:-0.8px;color:${C.ink};">
                ${esc(headline)}
              </h1>
              <p style="margin:16px 0 0 0;font-family:${FONT_SERIF};font-size:17px;line-height:1.55;color:${C.inkSoft};">
                ${esc(lead)}
              </p>
            </td>
          </tr>

          <!-- Pages -->
          <tr>
            <td style="padding:40px 24px 0 24px;">
              ${pagesHTML}
            </td>
          </tr>

          <!-- Teaser -->
          <tr>
            <td style="padding:0 24px;">
              ${renderTeaser(runOutput.whatElseWeWouldBuild, lang)}
            </td>
          </tr>

          <!-- Corpus -->
          <tr>
            <td style="padding:0 24px;">
              ${renderCorpus(runOutput.corpusSummary, lang)}
            </td>
          </tr>

          <!-- Final CTA -->
          <tr>
            <td style="padding:40px 24px 0 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;border-top:3px solid ${C.ink};border-bottom:3px solid ${C.ink};">
                <tr><td style="padding:28px 0;">
                  <p style="margin:0 0 10px 0;font-family:${FONT_SANS};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.red};">
                    ${isDA ? "Det her var fra en enkelt forbindelse" : "This came from one connection"}
                  </p>
                  <h3 style="margin:0 0 14px 0;font-family:${FONT_SANS};font-size:24px;font-weight:700;line-height:1.2;letter-spacing:-0.4px;color:${C.ink};">
                    ${esc(ctaTitle)}
                  </h3>
                  <p style="margin:0 0 22px 0;font-family:${FONT_SERIF};font-size:16px;line-height:1.55;color:${C.inkSoft};">
                    ${esc(ctaBody)}
                  </p>
                  <a href="https://app.qorpera.com/register"
                     style="display:inline-block;padding:12px 28px;background:${C.ink};color:${C.white};font-family:${FONT_SANS};font-size:15px;font-weight:600;text-decoration:none;border-radius:8px;">
                    ${esc(ctaBtn)}
                  </a>
                </td></tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:28px 24px;text-align:center;">
              <p style="margin:0;font-family:${FONT_SANS};font-size:11px;line-height:1.6;color:${C.inkMuted};">
                Qorpera · qorpera.com<br/>
                ${isDA ? "I modtager denne email fordi I kørte Qorperas vidensbase-sample." : "You received this email because you ran a Qorpera wiki sample."}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/* ── Plain-text fallback ──────────────────────────────────── */

function renderText(opts: {
  companyName: string;
  lang: "da" | "en";
  runOutput: SampleRunOutput;
}): string {
  const { companyName, lang, runOutput } = opts;
  const isDA = lang === "da";

  const lines: string[] = [];
  lines.push(`Qorpera · AI-${isDA ? "Tjek" : "Check"}`);
  lines.push(`${isDA ? "Rapport" : "Report"}${companyName ? ` — ${companyName}` : ""}`);
  lines.push("=".repeat(60));
  lines.push("");

  for (let i = 0; i < runOutput.pages.length; i++) {
    const p = runOutput.pages[i];
    lines.push(`${String(i + 1).padStart(2, "0")} · ${pageTypeLabel(p.type, lang, p.basis).toUpperCase()}`);
    lines.push(p.title);
    lines.push("-".repeat(Math.min(60, p.title.length)));
    lines.push("");
    lines.push(p.summary);
    lines.push("");
    // Strip [[cite:N]] markers — plain text doesn't support superscript
    lines.push(p.body.replace(/\[\[cite:(\d+)\]\]/g, "[$1]"));
    lines.push("");
    lines.push(`${isDA ? "HVORFOR DET BETYDER NOGET" : "WHY THIS MATTERS"}: ${p.whyItMatters}`);
    lines.push("");
    if (p.contradictions?.length) {
      lines.push(isDA ? "MODSÆTNINGER + PROPAGATION:" : "CONTRADICTIONS + PROPAGATION:");
      for (const c of p.contradictions) {
        lines.push(`• ${c.claim}`);
        lines.push(`  ${isDA ? "Qorpera ville" : "Qorpera would"}: ${c.proposedUpdate}`);
      }
      lines.push("");
    }
    if (p.downstreamEffects?.length) {
      lines.push(isDA ? "OBSERVEREDE RINGVIRKNINGER:" : "OBSERVED DOWNSTREAM EFFECTS:");
      for (const d of p.downstreamEffects) lines.push(`• ${d.summary}`);
      lines.push("");
    }
    lines.push(`${isDA ? "HVAD QORPERA VILLE FØLGE" : "WHAT QORPERA WOULD TRACK NEXT"}: ${p.whatQorperaWouldTrackNext}`);
    lines.push("");
    if (p.citations.length) {
      lines.push(isDA ? "Kilder:" : "Sources:");
      for (let j = 0; j < p.citations.length; j++) {
        const c = p.citations[j];
        lines.push(
          `  [${j + 1}] ${c.anchorText} · ${c.source}${c.timestamp ? ` · ${formatShortDate(c.timestamp, lang)}` : ""}`
        );
      }
      lines.push("");
    }
    lines.push("");
  }

  if (runOutput.whatElseWeWouldBuild.length) {
    lines.push("=".repeat(60));
    lines.push(isDA ? "MED FULD ADGANG — SIDER VI VILLE HAVE BYGGET:" : "WITH FULL ACCESS — MORE PAGES WE WOULD HAVE BUILT:");
    lines.push("");
    for (let i = 0; i < runOutput.whatElseWeWouldBuild.length; i++) {
      const t = runOutput.whatElseWeWouldBuild[i];
      lines.push(`${String(i + 1).padStart(2, "0")} ${t.title}`);
      lines.push(`   ${t.oneLiner}`);
    }
    lines.push("");
  }

  lines.push("=".repeat(60));
  lines.push(
    isDA
      ? `Dette kom fra ${runOutput.corpusSummary.totalItemsRead} elementer. Qorpera forbinder til hele jeres stak.`
      : `This came from ${runOutput.corpusSummary.totalItemsRead} items. Qorpera connects to your entire stack.`
  );
  lines.push(
    isDA ? "Kom i gang: https://app.qorpera.com/register" : "Get started: https://app.qorpera.com/register"
  );
  lines.push("");
  lines.push("Qorpera · qorpera.com");

  return lines.join("\n");
}

/* ── Public API ───────────────────────────────────────────── */

export interface SendWikiSampleEmailArgs {
  to: string;
  companyName: string;
  lang: "da" | "en";
  runOutput: SampleRunOutput;
}

export async function sendWikiSampleEmail(args: SendWikiSampleEmailArgs) {
  const { to, companyName, lang } = args;
  const isDA = lang === "da";
  const subject = isDA
    ? `Qorpera har analyseret ${companyName || "jeres data"} — her er hvad vi fandt`
    : `Qorpera has analysed ${companyName || "your data"} — here's what we found`;

  return sendEmail({
    to,
    subject,
    html: renderHTML(args),
    text: renderText(args),
  });
}
// Silence "unused constant" for FONT_MONO — reserved for future code-style blocks.
void FONT_MONO;
