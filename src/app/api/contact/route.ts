import { sendContactNotification } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  ApiRequestError,
  apiJson,
  fieldString,
  isEmail,
  readJsonBody,
} from "@/lib/api-security";

export async function POST(req: Request) {
  try {
    const body = await readJsonBody<Record<string, unknown>>(req, 16 * 1024);

    const valid = await verifyTurnstile(body.turnstileToken as string | undefined);
    if (!valid) {
      return apiJson({ error: "bot_detected" }, { status: 403 });
    }

    const name = fieldString(body.name, 120);
    const email = fieldString(body.email, 320).toLowerCase();
    const company = fieldString(body.company, 120);
    const role = fieldString(body.role, 120);
    const interest = fieldString(body.interest, 80);
    const message = fieldString(body.message, 4_000);

    if (!name || !isEmail(email) || !message) {
      return apiJson({ error: "invalid_fields" }, { status: 400 });
    }

    console.log("[Contact Inquiry]", {
      emailDomain: email.split("@")[1],
      hasCompany: Boolean(company),
      hasRole: Boolean(role),
      interest,
      messageLength: message.length,
    });

    const result = await sendContactNotification({
      name,
      email,
      company,
      role,
      interest,
      message,
    });

    if (!result.ok) {
      console.error("[contact] Email send failed:", result.error);
      return apiJson({ error: "email_send_failed" }, { status: 502 });
    }

    return apiJson({ ok: true });
  } catch (err) {
    if (err instanceof ApiRequestError) {
      return apiJson({ error: err.code }, { status: err.status });
    }
    return apiJson({ error: "Invalid request" }, { status: 400 });
  }
}
