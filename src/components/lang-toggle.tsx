"use client";

import { useLang } from "@/lib/lang-context";
import type { Lang } from "@/lib/lang-context";

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value as Lang)}
      className="rounded-lg border border-[var(--border)] bg-transparent px-2 py-1 font-mono text-[11px] text-[var(--ink-muted)] transition hover:border-[var(--ink-soft)]"
      style={{ cursor: "pointer", appearance: "auto" }}
    >
      <option value="da">DA</option>
      <option value="en">EN</option>
    </select>
  );
}
