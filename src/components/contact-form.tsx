"use client";

import { useState, useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { SH } from "@/lib/shared-i18n";
import { Turnstile } from "@/components/turnstile";

type FormState = "idle" | "submitting" | "success" | "error";
type L = { da: string; en: string };

interface ContactFormProps {
  /** Override the submit button label (default: shared form_submit). */
  submitLabel?: L;
  /** Render the submit button right-aligned and sized to content instead of full-width. */
  submitCompact?: boolean;
  /** Minimal variant — only name, email, and message. */
  minimal?: boolean;
}

/* Form accent is Qorpera's warm red (#d25845), matching the site's kicker
   colour. Inline hex rather than a CSS variable so the focus ring / shadow
   rgba values can share the same hue. */
const ACCENT = "#d25845";
const ACCENT_DIM = "#b84631";

export function ContactForm({ submitLabel, submitCompact, minimal }: ContactFormProps = {}) {
  const { lang } = useLang();
  const t = useCallback((key: string) => SH[key]?.[lang] ?? key, [lang]);
  const [state, setState] = useState<FormState>("idle");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    const form = e.currentTarget;
    const getVal = <T extends HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
      name: string,
    ): string => {
      const el = form.elements.namedItem(name) as T | null;
      return el ? el.value : "";
    };
    const data = {
      name: getVal<HTMLInputElement>("name"),
      email: getVal<HTMLInputElement>("email"),
      company: getVal<HTMLInputElement>("company"),
      role: getVal<HTMLInputElement>("role"),
      interest: getVal<HTMLSelectElement>("interest"),
      message: getVal<HTMLTextAreaElement>("message"),
      turnstileToken,
    };

    if (!turnstileToken) {
      setState("error");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div
        className="mt-8 rounded-xl border p-8 text-center"
        style={{ borderColor: `${ACCENT}33`, background: `${ACCENT}0f` }}
      >
        <div
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
          style={{ background: `${ACCENT}1f` }}
        >
          <svg className="h-6 w-6" style={{ color: ACCENT }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("form_success_title")}</h3>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          {t("form_success_body")}
        </p>
      </div>
    );
  }

  const resolvedSubmit = submitLabel ? submitLabel[lang] : t("form_submit");

  const fieldFocusClass =
    "focus:border-[color:var(--form-accent)] focus:ring-1 focus:ring-[color:var(--form-accent)]/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-4"
      style={{ ["--form-accent" as string]: ACCENT }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("form_name")} name="name" required placeholder={t("form_name_placeholder")} focusClass={fieldFocusClass} />
        <Field label={t("form_email")} name="email" type="email" required placeholder={t("form_email_placeholder")} focusClass={fieldFocusClass} />
      </div>
      {!minimal && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("form_company")} name="company" required placeholder={t("form_company_placeholder")} focusClass={fieldFocusClass} />
            <Field label={t("form_role")} name="role" placeholder={t("form_role_placeholder")} focusClass={fieldFocusClass} />
          </div>

          <div>
            <label className="mb-1.5 block font-sans text-xs font-medium text-[var(--ink-muted)]">
              {t("form_interest_label")}
            </label>
            <div className="relative">
              <select
                name="interest"
                className={`w-full appearance-none rounded-[10px] border border-[var(--border)] bg-white px-3 py-2.5 pr-10 font-sans text-[13px] text-[var(--ink)] outline-none transition ${fieldFocusClass}`}
                defaultValue=""
              >
                <option value="" disabled>{t("form_interest_default")}</option>
                <option value="demo">{t("form_interest_demo")}</option>
                <option value="pilot">{t("form_interest_pilot")}</option>
                <option value="other">{t("form_interest_other")}</option>
              </select>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 4.5l4 4 4-4" />
              </svg>
            </div>
          </div>
        </>
      )}

      <div>
        <label className="mb-1.5 block font-sans text-xs font-medium text-[var(--ink-muted)]">
          {t("form_message")}
        </label>
        <textarea
          name="message"
          rows={4}
          required
          placeholder={t("form_message_placeholder")}
          className={`w-full resize-none rounded-[10px] border border-[var(--border)] bg-white px-3 py-2.5 font-sans text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none transition ${fieldFocusClass}`}
        />
      </div>

      {state === "error" && (
        <p className="text-[13px] text-[var(--red-soft)]">{t("form_error")}</p>
      )}

      <Turnstile
        onToken={(token) => setTurnstileToken(token)}
        onExpire={() => setTurnstileToken(null)}
      />

      <div className={submitCompact ? "flex justify-end" : ""}>
        <button
          type="submit"
          disabled={state === "submitting"}
          style={{ background: ACCENT }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = ACCENT_DIM)}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = ACCENT)}
          className={
            submitCompact
              ? "rounded-[10px] px-6 py-2.5 font-sans text-[13px] font-semibold text-white transition disabled:opacity-50"
              : "w-full rounded-[10px] py-3 font-sans text-sm font-semibold text-white transition disabled:opacity-50"
          }
        >
          {state === "submitting" ? t("form_submitting") : resolvedSubmit}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  focusClass,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  focusClass: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-sans text-xs font-medium text-[var(--ink-muted)]">
        {label} {required && <span style={{ color: `${ACCENT}80` }}>*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={`w-full rounded-[10px] border border-[var(--border)] bg-white px-3 py-2.5 font-sans text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none transition ${focusClass}`}
      />
    </div>
  );
}
