import Link from "next/link";
import { MarketingCta } from "@/components/marketing-cta";
import type { CommercialSeoPageContent } from "@/lib/commercial-seo-pages";
import { getSiteUrl } from "@/lib/site-url";

function JsonLd({ page }: { page: CommercialSeoPageContent }) {
  const url = `${getSiteUrl()}/${page.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.title,
      description: page.description,
      url,
      isPartOf: {
        "@type": "WebSite",
        name: "Qorpera",
        url: getSiteUrl(),
      },
      publisher: {
        "@type": "Organization",
        name: "Qorpera",
        url: getSiteUrl(),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function CommercialSeoPage({ page }: { page: CommercialSeoPageContent }) {
  return (
    <>
      <JsonLd page={page} />
      <main className="bg-[var(--surface)] text-[var(--ink)]">
        <section className="border-b border-[var(--border)] px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div className="max-w-[840px]">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                {page.kicker}
              </p>
              <h1 className="mt-5 font-sans text-[clamp(42px,7vw,92px)] font-black leading-[0.94] tracking-[-0.03em]">
                {page.title}
              </h1>
              <p className="mt-8 max-w-[760px] font-serif text-[clamp(21px,2.4vw,31px)] italic leading-[1.3] text-[var(--ink)]">
                {page.eyebrow}
              </p>
              <p className="mt-7 max-w-[700px] font-serif text-[18px] leading-[1.7] text-[var(--ink-soft)]">
                {page.hero}
              </p>
              <div className="mt-9 flex flex-wrap gap-4 font-sans text-[14px] font-semibold">
                <Link
                  href={page.primaryCta.href}
                  className="rounded-[6px] bg-[var(--ink)] px-5 py-3 text-white no-underline transition hover:bg-[var(--ink)]/90"
                >
                  {page.primaryCta.label}
                </Link>
                <Link
                  href={page.secondaryCta.href}
                  className="rounded-[6px] border border-[var(--ink)]/20 px-5 py-3 text-[var(--ink)] no-underline transition hover:border-[var(--ink)]"
                >
                  {page.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="border-l-0 border-t border-[var(--border)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                Operating model
              </p>
              <div className="mt-5 space-y-6">
                {page.proofPoints.map((item) => (
                  <div key={item.label}>
                    <p className="font-sans text-[12px] font-semibold uppercase tracking-[1.6px] text-[var(--ink)]/45">
                      {item.label}
                    </p>
                    <p className="mt-1 font-serif text-[21px] italic leading-[1.25] text-[var(--ink)]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-5xl">
            {page.sections.map((section) => (
              <article
                key={section.title}
                className="grid gap-8 border-t border-[var(--border)] py-14 lg:grid-cols-[220px_minmax(0,1fr)]"
              >
                <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                  {section.kicker}
                </p>
                <div>
                  <h2 className="font-sans text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.02em]">
                    {section.title}
                  </h2>
                  <p className="mt-6 font-serif text-[18px] leading-[1.7] text-[var(--ink-soft)]">
                    {section.body}
                  </p>
                  <ul className="mt-8 grid gap-4 md:grid-cols-3">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="border-t border-[var(--border)] pt-4 font-serif text-[16px] leading-[1.55] text-[var(--ink)]"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-[var(--border)] bg-[var(--surface-warm)] px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              Where it fits
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {page.productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-[8px] border border-[var(--border)] bg-white p-7 no-underline transition hover:border-[var(--ink)]/40"
                >
                  <p className="font-sans text-[12px] font-semibold uppercase tracking-[1.7px] text-[#d25845]">
                    {link.label}
                  </p>
                  <h3 className="mt-3 font-sans text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                    {link.title}
                  </h3>
                  <p className="mt-4 font-serif text-[17px] leading-[1.6] text-[var(--ink-soft)]">
                    {link.body}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              Questions
            </p>
            <div className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {page.faqs.map((faq) => (
                <article key={faq.question} className="py-7">
                  <h2 className="font-sans text-[22px] font-bold tracking-[-0.01em]">
                    {faq.question}
                  </h2>
                  <p className="mt-3 font-serif text-[17px] leading-[1.65] text-[var(--ink-soft)]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <MarketingCta />
      </main>
    </>
  );
}
