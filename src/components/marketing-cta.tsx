"use client";

import Link from "next/link";

export function MarketingCta() {
  return (
    <section className="bg-[var(--ink)] px-6 py-[100px] text-center text-white lg:px-10">
      <div className="mx-auto max-w-[520px]">
        <h2 className="font-sans text-[clamp(28px,3.5vw,44px)] font-bold tracking-[-0.5px]">
          Klar til at se jeres virksomhed tydeligt?
        </h2>
        <p className="mt-4 text-lg leading-[1.6] text-white/40">
          Forbind jeres værktøjer og se hvad Qorpera finder — live, på jeres
          data. Ingen forpligtelser. Ingen opsætning.
        </p>
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-block rounded-[10px] bg-white px-8 py-3.5 font-sans text-base font-semibold text-[var(--ink)] no-underline transition hover:-translate-y-px hover:bg-[#f0f0f0]"
          >
            Tal med os →
          </Link>
        </div>
      </div>
    </section>
  );
}
