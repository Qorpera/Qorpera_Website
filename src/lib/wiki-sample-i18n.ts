type L = { da: string; en: string };

export const WS: Record<string, L> = {
  // CTA on the AI-Check report
  cta_kicker:      { da: "Vil du se det på jeres egne data?",                                         en: "Want to see this on your own data?" },
  cta_title:       { da: "Se hvad Qorpera lærer fra jeres egne data",                                 en: "See what Qorpera learns from your own data" },
  cta_body:        { da: "Forbind Google eller Microsoft én gang. Vi læser jeres filer, e-mails og kalender, syntetiserer det til vidensider og sender jer de vigtigste tre til fire.", en: "Connect Google or Microsoft once. We read your files, emails, and calendar, synthesise it into wiki pages, and send you the three to four most valuable." },
  cta_btn:         { da: "Start gratis analyse →",                                                    en: "Start free analysis →" },
  cta_meta:        { da: "Gratis · 5–10 minutter · Read-only adgang · Data slettes efter",            en: "Free · 5–10 minutes · Read-only access · Data deleted after" },

  // Waiting page — status + reveal
  page_kicker:     { da: "Qorpera analyserer",                                                        en: "Qorpera is analysing" },
  page_title_a:    { da: "Vi læser din Gmail, Drive og Kalender.",                                    en: "We're reading your Gmail, Drive, and Calendar." },
  page_title_b:    { da: "Og bygger de første vidensider.",                                           en: "Building your first wiki pages." },

  status_pending:      { da: "Starter op…",                                en: "Starting up…" },
  status_ingesting:    { da: "Læser filer, e-mails og kalender",          en: "Reading files, emails, and calendar" },
  status_synthesising: { da: "Syntetiserer mønstre til vidensider",       en: "Synthesising patterns into wiki pages" },
  status_ranking:      { da: "Vælger de mest værdifulde",                 en: "Selecting the most valuable" },
  status_emailing:     { da: "Sender jeres rapport",                      en: "Sending your report" },
  status_complete:     { da: "Klar",                                      en: "Complete" },
  status_failed:       { da: "Noget gik galt",                            en: "Something went wrong" },

  items_read:      { da: "læst af",                                        en: "read of" },

  // Reveal
  reveal_kicker:   { da: "Her er hvad vi fandt",                           en: "Here's what we found" },
  reveal_title:    { da: "Vidensider fra jeres data",                      en: "Wiki pages from your data" },
  reveal_lead:     { da: "Hver side er bygget udelukkende på mønstre fra jeres egne dokumenter og kommunikation — ikke fra gæt eller branchenormer. Vi skriver kun det vi kan bakke op, så nogle gange er det tre sider og nogle gange fire.", en: "Every page is built solely from patterns in your own documents and communication — not from guesswork or industry norms. We only write what we can back up, so sometimes that's three pages and sometimes four." },
  why_label:       { da: "Hvorfor det betyder noget",                      en: "Why this matters" },
  evidence_from:   { da: "baseret på",                                     en: "based on" },
  evidence_items:  { da: "datapunkter",                                    en: "data points" },
  relevance:       { da: "Operationel relevans",                           en: "Operational relevance" },

  // Email confirmation block
  email_sent_prefix: { da: "Vi har sendt rapporten til",                   en: "We've sent the report to" },
  email_sent_suffix: { da: "så du kan læse den igen senere.",              en: "so you can read it again later." },

  // Final CTA
  next_kicker:     { da: "Det her var fra fem minutters scanning",         en: "This came from five minutes of scanning" },
  next_title:      { da: "Forestil jer det på hele jeres værktøjsstak.",    en: "Imagine it across your entire tool stack." },
  next_body:       { da: "Qorpera forbinder til alle jeres forretningsværktøjer og bygger vidensbasen kontinuerligt. I får ikke 4 sider — I får hundredvis, og de opdateres hver dag.", en: "Qorpera connects to every tool in your business and builds the wiki continuously. You don't get 4 pages — you get hundreds, and they update every day." },
  next_btn:        { da: "Kom i gang med Qorpera →",                       en: "Get started with Qorpera →" },

  // Platform info (shown while waiting)
  platform_kicker: { da: "Mens vi arbejder",                               en: "While we work" },
  platform_title:  { da: "Sådan fungerer vidensbasen",                     en: "How the wiki actually works" },

  platform_p1:     { da: "Qorpera læser jeres data én gang og syntetiserer den til sider — ikke flade databaseposter, men sammenhængende artikler med strukturerede egenskaber, krydsreferencer og aktivitetsspor.", en: "Qorpera reads your data once and synthesises it into pages — not flat database records, but coherent articles with structured properties, cross-references, and activity trails." },
  platform_p2:     { da: "Sider versioneres med tillidsniveauer (foreløbig, etableret, autoritativ). Ingen side kan påvirke en beslutning uden uafhængig verifikation. Det er sådan vi holder AI&apos;en ærlig.", en: "Pages are versioned with trust levels (provisional, established, authoritative). No page can influence a decision without independent verification. This is how we keep the AI honest." },
  platform_p3:     { da: "I dagligdagen henter ræsonneringsmotoren kontekst fra vidensbasen før hver beslutning — ikke bare data fra ét værktøj, men det samlede billede på tværs af jeres systemer.",     en: "In day-to-day operation, the reasoning engine assembles context from the wiki before every decision — not just data from one tool, but the complete picture across your systems." },

  // Failure
  fail_title:      { da: "Noget gik galt",                                 en: "Something went wrong" },
  fail_body:       { da: "Vi kunne ikke færdiggøre analysen. Prøv igen om lidt — eller skriv til contact@qorpera.com hvis problemet fortsætter.", en: "We couldn't finish the analysis. Try again in a moment — or reach out to contact@qorpera.com if the issue persists." },
  fail_retry:      { da: "Prøv igen",                                      en: "Try again" },
};
