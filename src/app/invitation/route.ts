const INVITATION_HANDOFF_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "Content-Security-Policy":
    "default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "Content-Type": "text/html; charset=utf-8",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
} as const;

function invitationHandoffPage(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Open Qorpera invitation</title>
  <style>
    :root{color-scheme:light;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f4f4f2;color:#171716}
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px}.card{width:min(100%,520px);background:#fff;border:1px solid #e5e5e1;border-radius:20px;padding:36px;box-shadow:0 18px 60px rgba(23,23,22,.08)}.brand{font-weight:750;margin:0 0 32px}.eyebrow{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#676761;margin:0 0 10px}h1{font-size:30px;line-height:1.15;margin:0 0 14px}p{line-height:1.6;margin:0 0 24px;color:#4f4f4a}.actions{display:grid;gap:12px}.button{appearance:none;border:0;border-radius:11px;padding:14px 18px;font:inherit;font-weight:700;text-align:center;text-decoration:none;cursor:pointer}.primary{background:#171716;color:#fff}.secondary{background:#efefec;color:#171716}.button:disabled{cursor:not-allowed;opacity:.45}.hint{font-size:13px;margin:18px 0 0;color:#676761}.error{color:#9d2727}.hidden{display:none}@media(max-width:520px){.card{padding:28px 22px;border-radius:16px}}
  </style>
</head>
<body>
  <main class="card">
    <p class="brand">Qorpera</p>
    <p class="eyebrow">Profile invitation</p>
    <h1>Continue in the desktop app</h1>
    <p id="message">Qorpera will verify this invitation after you sign in, then show its profile and access level before anything is accepted.</p>
    <div class="actions">
      <button class="button primary" id="open" type="button">Open Qorpera</button>
      <a class="button secondary" href="/desktop" rel="noreferrer">Get Qorpera</a>
    </div>
    <p class="hint hidden" id="fallback">If the app did not open, install Qorpera and then use the link in your invitation email again.</p>
  </main>
  <script>
    (() => {
      "use strict";
      const parameters = new URLSearchParams(location.hash.slice(1));
      const invitationId = parameters.get("invitation") || "";
      const valid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(invitationId);
      const openButton = document.getElementById("open");
      const message = document.getElementById("message");
      const fallback = document.getElementById("fallback");
      history.replaceState(null, "", location.pathname + location.search);
      if (!valid) {
        openButton.disabled = true;
        message.textContent = "This invitation link is incomplete. Return to the invitation email and open the original link again.";
        message.classList.add("error");
        return;
      }
      openButton.addEventListener("click", () => {
        fallback.classList.add("hidden");
        window.location.href = "qorpera://profile-invitation/" + invitationId.toLowerCase();
        setTimeout(() => fallback.classList.remove("hidden"), 1200);
      });
    })();
  </script>
</body>
</html>`;
}

export function GET(): Response {
  return new Response(invitationHandoffPage(), { headers: INVITATION_HANDOFF_HEADERS });
}

export function HEAD(): Response {
  return new Response(null, { headers: INVITATION_HANDOFF_HEADERS });
}
