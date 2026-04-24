import { NextResponse } from "next/server";
import { sendContactNotification } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const valid = await verifyTurnstile(body.turnstileToken);
    if (!valid) {
      return NextResponse.json({ error: "bot_detected" }, { status: 403 });
    }

    const { name, email, company, message } = body as {
      name?: string;
      email?: string;
      company?: string;
      role?: string;
      interest?: string;
      message?: string;
    };

    // company is optional — the minimal contact form doesn't collect it.
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    console.log("[Contact Inquiry]", { name, email, company, role: body.role, interest: body.interest, message });

    // Send notification email to team
    sendContactNotification({
      name,
      email,
      company,
      role: body.role,
      interest: body.interest,
      message,
    }).catch((err) => console.error("[contact] Email send failed:", err));

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
