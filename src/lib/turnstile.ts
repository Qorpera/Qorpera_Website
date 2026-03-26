const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

interface VerifyResult {
  success: boolean;
  "error-codes"?: string[];
}

export async function verifyTurnstile(token: string | null | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  // In development without keys, skip verification
  if (!secret) {
    console.warn("[turnstile] No TURNSTILE_SECRET_KEY — skipping verification");
    return true;
  }

  if (!token) return false;

  try {
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token,
      }),
    });

    const data: VerifyResult = await res.json();
    return data.success === true;
  } catch (err) {
    console.error("[turnstile] Verification error:", err);
    return false;
  }
}
