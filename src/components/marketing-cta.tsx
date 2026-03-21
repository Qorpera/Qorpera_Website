"use client";

import Link from "next/link";

export function MarketingCta() {
  return (
    <section className="bg-[var(--ink)] px-6 py-[100px] text-center text-white lg:px-10">
      <div className="mx-auto max-w-[520px]">
        <h2 className="font-sans text-[clamp(28px,3.5vw,44px)] font-bold tracking-[-0.5px]">
          Jo længere I venter, jo mere indhenter konkurrenterne.
        </h2>
        <p className="mt-4 text-lg leading-[1.6] text-white/40">
          Qorpera lærer fra jeres data og beslutninger. Den viden akkumulerer
          — og den kan ikke kopieres ved at skifte til et nyt værktøj om et år.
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
