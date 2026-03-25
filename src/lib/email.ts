import { Resend } from "resend";

let _resend: Resend | null = null;
function getResend(): Resend {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}

const from = process.env.EMAIL_FROM ?? "Qorpera <noreply@qorpera.com>";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

interface SendOpts {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(opts: SendOpts) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("[email] RESEND_API_KEY not set — skipping send");
    return { ok: false, error: "no_api_key" };
  }

  try {
    const { data, error } = await getResend().emails.send({
      from,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      ...(opts.text ? { text: opts.text } : {}),
    });
    if (error) {
      console.error("[email] Resend error:", error);
      return { ok: false, error: error.message };
    }
    return { ok: true, id: data?.id };
  } catch (err) {
    console.error("[email] Send failed:", err);
    return { ok: false, error: String(err) };
  }
}

/** Notify the team about a new contact form submission */
export async function sendContactNotification(data: {
  name: string;
  email: string;
  company?: string;
  role?: string;
  interest?: string;
  message: string;
}) {
  const teamEmail = process.env.TEAM_EMAIL ?? "jonas@qorpera.com";
  return sendEmail({
    to: teamEmail,
    subject: `Ny kontakt: ${data.name} fra ${data.company ?? "ukendt"}`,
    html: `
      <div style="font-family:sans-serif;color:#0f1117;max-width:600px">
        <h2 style="margin:0 0 16px">Ny henvendelse via qorpera.com</h2>
        <table style="border-collapse:collapse;width:100%">
          <tr><td style="padding:6px 12px 6px 0;color:#6b7089;vertical-align:top">Navn</td><td style="padding:6px 0">${esc(data.name)}</td></tr>
          <tr><td style="padding:6px 12px 6px 0;color:#6b7089;vertical-align:top">Email</td><td style="padding:6px 0"><a href="mailto:${esc(data.email)}">${esc(data.email)}</a></td></tr>
          ${data.company ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7089;vertical-align:top">Virksomhed</td><td style="padding:6px 0">${esc(data.company)}</td></tr>` : ""}
          ${data.role ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7089;vertical-align:top">Rolle</td><td style="padding:6px 0">${esc(data.role)}</td></tr>` : ""}
          ${data.interest ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7089;vertical-align:top">Interesse</td><td style="padding:6px 0">${esc(data.interest)}</td></tr>` : ""}
          <tr><td style="padding:6px 12px 6px 0;color:#6b7089;vertical-align:top">Besked</td><td style="padding:6px 0">${esc(data.message)}</td></tr>
        </table>
      </div>
    `,
    text: `Ny henvendelse\n\nNavn: ${data.name}\nEmail: ${data.email}\nVirksomhed: ${data.company ?? "-"}\nBesked: ${data.message}`,
  });
}

/** Send the AI exposure report summary to the user */
export async function sendReportEmail(data: {
  to: string;
  companyName: string;
  industry: string;
  employeeCount: number;
  totalHours: number;
  weightedScore: number;
  capacityValue?: string;
  lang?: string;
}) {
  const da = data.lang === "da";
  const subject = da
    ? `Din AI-eksponeringsrapport — ${data.companyName}`
    : `Your AI exposure report — ${data.companyName}`;

  const html = `
    <div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#0f1117;max-width:600px;margin:0 auto">
      <!-- Header -->
      <div style="background:#0f1117;padding:24px 32px;border-radius:12px 12px 0 0">
        <span style="color:#fff;font-size:18px;font-weight:600;letter-spacing:-0.02em">qorpera</span>
        <span style="color:rgba(255,255,255,0.4);font-size:13px;margin-left:12px">${da ? "AI-eksponeringsrapport" : "AI Exposure Report"}</span>
      </div>
      <div style="background:#2563eb;height:3px"></div>

      <!-- Body -->
      <div style="padding:32px;border:1px solid #e5e5e7;border-top:none;border-radius:0 0 12px 12px">
        <p style="margin:0 0 8px;font-size:15px;color:#6b7089">${da ? "Hej" : "Hi"} 👋</p>
        <p style="margin:0 0 24px;font-size:15px;line-height:1.6">
          ${da
            ? `Tak fordi du brugte Qorperas AI-eksponeringsanalyse for <strong>${esc(data.companyName)}</strong>. Her er et overblik over dine resultater.`
            : `Thanks for using Qorpera's AI exposure analysis for <strong>${esc(data.companyName)}</strong>. Here's a summary of your results.`}
        </p>

        <!-- Metrics card -->
        <div style="background:#f5f7ff;border-radius:10px;padding:24px;margin-bottom:24px">
          <div style="font-size:36px;font-weight:700;color:#2563eb;font-family:monospace;line-height:1">
            ~${Math.round(data.totalHours)}
          </div>
          <div style="font-size:14px;color:#0f1117;margin-top:6px">
            ${da ? "AI-adresserbare timer pr. uge" : "AI-addressable hours per week"}
          </div>
          <div style="margin-top:16px;display:flex;gap:24px">
            <div>
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#6b7089">${da ? "Gns. score" : "Avg. score"}</div>
              <div style="font-size:18px;font-weight:700;color:#0f1117">${data.weightedScore.toFixed(1)}/10</div>
            </div>
            <div>
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#6b7089">${da ? "Medarbejdere" : "Employees"}</div>
              <div style="font-size:18px;font-weight:700;color:#0f1117">${data.employeeCount}</div>
            </div>
            ${data.capacityValue ? `
            <div>
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#6b7089">${da ? "Årlig kapacitetsværdi" : "Annual capacity value"}</div>
              <div style="font-size:18px;font-weight:700;color:#059669">${esc(data.capacityValue ?? "")}</div>
            </div>` : ""}
          </div>
        </div>

        <p style="font-size:14px;line-height:1.6;color:#3d4152;margin:0 0 24px">
          ${da
            ? "Gå tilbage til rapporten for at se den fulde rollefordeling, branchebenchmark og download din PDF. Du kan også booke et kald med os for at drøfte, hvordan I kan handle på disse tal."
            : "Return to the report to see the full role breakdown, industry benchmark, and download your PDF. You can also book a call with us to discuss how to act on these numbers."}
        </p>

        <!-- CTA -->
        <div style="text-align:center;margin:32px 0 16px">
          <a href="https://app.qorpera.com/register"
             style="display:inline-block;background:#2563eb;color:#fff;padding:14px 32px;border-radius:10px;font-size:15px;font-weight:600;text-decoration:none">
            ${da ? "Kom i gang med Qorpera →" : "Get started with Qorpera →"}
          </a>
        </div>
        <p style="text-align:center;font-size:12px;color:#6b7089;margin:0">
          ${da ? "Eller svar på denne email for at tale med os direkte." : "Or reply to this email to talk to us directly."}
        </p>
      </div>

      <!-- Footer -->
      <div style="padding:20px 32px;text-align:center">
        <p style="font-size:11px;color:#6b7089;margin:0">
          Qorpera · qorpera.com<br/>
          ${da ? "Du modtager denne email fordi du brugte AI-eksponeringsanalysen." : "You received this email because you used the AI exposure analysis."}
        </p>
      </div>
    </div>
  `;

  const text = da
    ? `Din AI-eksponeringsrapport for ${data.companyName}\n\n~${Math.round(data.totalHours)} AI-adresserbare timer pr. uge\nGns. score: ${data.weightedScore.toFixed(1)}/10\n${data.employeeCount} medarbejdere analyseret\n\nKom i gang: https://app.qorpera.com/register`
    : `Your AI exposure report for ${data.companyName}\n\n~${Math.round(data.totalHours)} AI-addressable hours per week\nAvg. score: ${data.weightedScore.toFixed(1)}/10\n${data.employeeCount} employees analyzed\n\nGet started: https://app.qorpera.com/register`;

  return sendEmail({ to: data.to, subject, html, text });
}
