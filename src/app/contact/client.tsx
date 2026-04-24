"use client";

import { useLang } from "@/lib/lang-context";
import { ContactForm } from "@/components/contact-form";

export function ContactClient() {
  const { lang } = useLang();

  return (
    <div className="mx-auto w-full max-w-xl px-6 pb-16 pt-20 sm:pt-24">
      <div className="text-center">
        <h1 className="font-sans text-3xl font-bold tracking-[-0.5px] text-[var(--ink)] sm:text-4xl">
          {lang === "da" ? "Skriv til os" : "Get in touch"}
        </h1>
      </div>

      <div className="mt-10 rounded-2xl border border-[var(--border)] bg-white p-8">
        <ContactForm minimal />
      </div>
    </div>
  );
}
