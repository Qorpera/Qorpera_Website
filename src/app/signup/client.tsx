"use client";

import { useState } from "react";

export function SignupClient() {
  const [cvr, setCvr] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function formatCvr(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 4) return digits;
    return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  }

  return (
    <div className="text-center">
      <h1 className="font-sans text-3xl font-bold tracking-[-0.5px] text-[var(--ink)]">
        Opret jeres virksomhed
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-soft)]">
        Indtast jeres CVR-nummer og e-mail, så klargør vi jeres konto.
        Platformen åbner på{" "}
        <span className="font-medium text-[var(--ink)]">app.qorpera.com</span>.
      </p>

      {!submitted ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mx-auto mt-10 max-w-sm space-y-4 text-left"
        >
          <div>
            <label
              htmlFor="cvr"
              className="block font-sans text-[13px] font-medium text-[var(--ink)]"
            >
              CVR-nummer
            </label>
            <input
              id="cvr"
              type="text"
              inputMode="numeric"
              required
              placeholder="1234 5678"
              value={cvr}
              onChange={(e) => setCvr(formatCvr(e.target.value))}
              className="mt-1 w-full rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 font-sans text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-glow)]"
            />
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              8-cifret dansk CVR-nummer
            </p>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-sans text-[13px] font-medium text-[var(--ink)]"
            >
              Arbejdsmail
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="dig@virksomhed.dk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 font-sans text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-glow)]"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-[var(--ink)] px-6 py-3 font-sans text-sm font-semibold text-white transition hover:bg-[var(--ink-soft)]"
          >
            Opret konto
          </button>

          <p className="text-center text-[12px] text-[var(--ink-muted)]">
            Ved at oprette accepterer du vores{" "}
            <a
              href="/privacy"
              className="text-[var(--ink-soft)] underline hover:text-[var(--ink)]"
            >
              privatlivspolitik
            </a>
            .
          </p>
        </form>
      ) : (
        <div className="mx-auto mt-10 max-w-sm rounded-2xl border border-[var(--border)] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-glow)]">
            <svg
              className="h-6 w-6 text-[var(--accent)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h2 className="mt-4 font-sans text-lg font-semibold text-[var(--ink)]">
            Vi klargør jeres konto
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            I modtager en mail på <strong>{email}</strong> med adgang til
            platformen, så snart den er klar.
          </p>
        </div>
      )}
    </div>
  );
}
