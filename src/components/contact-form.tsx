"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      role: (form.elements.namedItem("role") as HTMLInputElement).value,
      interest: (form.elements.namedItem("interest") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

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
      <div className="mt-8 rounded-xl border border-[var(--accent)]/15 bg-[var(--accent-glow)] p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-glow)]">
          <svg className="h-6 w-6 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-sans text-lg font-semibold text-[var(--ink)]">Tak!</h3>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Vi har modtaget din besked og vender tilbage inden for én hverdag.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Navn" name="name" required placeholder="Dit navn" />
        <Field label="E-mail" name="email" type="email" required placeholder="dig@virksomhed.dk" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Virksomhed" name="company" required placeholder="Virksomhedens navn" />
        <Field label="Rolle" name="role" placeholder="f.eks. COO, driftsdirektør" />
      </div>

      <div>
        <label className="mb-1.5 block font-sans text-xs font-medium text-[var(--ink-muted)]">
          Hvad er du interesseret i?
        </label>
        <select
          name="interest"
          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2.5 font-sans text-[13px] text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20"
          defaultValue=""
        >
          <option value="" disabled>Vælg en mulighed</option>
          <option value="demo">Anmod om en demo</option>
          <option value="pilot">Start et pilotprojekt</option>
          <option value="enterprise">Enterprise-implementering</option>
          <option value="partnership">Partnerskabsforespørgsel</option>
          <option value="other">Noget andet</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block font-sans text-xs font-medium text-[var(--ink-muted)]">
          Besked
        </label>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Fortæl os om din drift, og hvad du gerne vil forbedre..."
          className="w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2.5 font-sans text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20"
        />
      </div>

      {state === "error" && (
        <p className="text-[13px] text-[var(--red-soft)]">Noget gik galt. Prøv venligst igen, eller skriv til os direkte.</p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full rounded-[10px] bg-[var(--accent)] py-3 font-sans text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.25)] transition hover:bg-[var(--accent-dim)] disabled:opacity-50"
      >
        {state === "submitting" ? "Sender..." : "Send besked"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-sans text-xs font-medium text-[var(--ink-muted)]">
        {label} {required && <span className="text-[var(--accent)]/50">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2.5 font-sans text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20"
      />
    </div>
  );
}
