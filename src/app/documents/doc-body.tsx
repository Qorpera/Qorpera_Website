"use client";

import { useLang } from "@/lib/lang-context";

export function DocBody({ da, en }: { da: React.ReactNode; en: React.ReactNode }) {
  const { lang } = useLang();
  return <>{lang === "da" ? da : en}</>;
}
