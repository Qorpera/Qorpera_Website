type L = { da: string; en: string };

export const HP: Record<string, L> = {
  // Hero — outcome-focused, not tech-focused (Brief 02 + 05)
  hero_1:         { da: "Proaktiv AI Integration",                                      en: "Proactive AI Integration" },
  hero_sub:       { da: "Qorpera overvåger jeres systemer, opdager situationer der kræver handling, og foreslår næste skridt — før I selv når at spørge. Proaktivt, på jeres betingelser.", en: "Qorpera monitors your systems, detects situations that need action, and recommends the next step — before you even ask. Proactively, on your terms." },
  hero_cta:       { da: "Beregn jeres AI-potentiale — gratis →",                         en: "Calculate your AI potential — free →" },
  hero_cta_sub:   { da: "Gratis. 2 minutter. Ingen login.",                             en: "Free. 2 minutes. No login." },
  hero_see:       { da: "Sådan virker det ↓",                                           en: "How it works ↓" },

  // Why this matters
  gap_badge:      { da: "Hvorfor Qorpera",                                                en: "Why Qorpera" },
  gap_p1:         { da: "AI er smart nok. Men den ved ikke hvad der foregår i din virksomhed. En medarbejder ved, at mailen fra kunden hænger sammen med den opgave de lige har afsluttet. AI'en ved det ikke endnu — fordi den ikke har fået overblikket. Uden den viden kan den kun reagere på det, I beder den om, med den begrænsede kontekst I manuelt har givet den.", en: "AI is smart enough. But it doesn't know what's happening in your business. An employee knows that the customer's email relates to the task they just completed. The AI doesn't — because your tools don't talk to each other. Without that knowledge, it can only react to what you ask it, with the limited context you've manually provided." },
  gap_p2:         { da: "Qorpera giver jeres virksomhed den samme bevidsthed som en medarbejder har. Vi forbinder jeres værktøjer og bygger ét samlet billede af virksomheden — så Qorpera kan handle ud fra hvad der faktisk sker.", en: "Qorpera gives your business the same awareness an employee has. We connect your tools and build one unified picture of the business — so Qorpera can act on what's actually happening." },
  gap_source:     { da: "Kilde:",                                                       en: "Source:" },

  // Five layers — tabs
  tab_connect:    { da: "Forbind",    en: "Connect" },
  tab_understand: { da: "Forstå",     en: "Understand" },
  tab_detect:     { da: "Opdag",      en: "Detect" },
  tab_propose:    { da: "Foreslå",    en: "Propose" },
  tab_learn:      { da: "Lær",        en: "Learn" },

  // Five layers — scene 0 (Connect)
  s0_label:       { da: "Lag 1 — Jeres værktøjer forbindes",                            en: "Layer 1 — Your tools connect" },
  s0_desc:        { da: "Log ind med jeres eksisterende systemer. E-mails, deals, beskeder, fakturaer og kalenderaftaler flyder ind i ét samlet billede.", en: "Log in with your existing systems. Emails, deals, messages, invoices, and calendar events flow into one unified picture." },

  // Five layers — scene 1 (Understand)
  s1_label:       { da: "Lag 2 — Én kunde, alle systemer",                              en: "Layer 2 — One customer, every system" },
  s1_desc:        { da: "Samme kunde i HubSpot, Stripe og Gmail? Qorpera samler dem automatisk til én profil med al kontekst.", en: "Same customer in HubSpot, Stripe, and Gmail? Qorpera merges them automatically into one profile with full context." },
  s1_merge:       { da: "↓ automatisk sammenflettet ↓",                                 en: "↓ automatically merged ↓" },
  s1_result:      { da: "Én kunde. Fire systemer. Komplet overblik.",                    en: "One customer. Four systems. Complete picture." },

  // Five layers — scene 2 (Detect)
  s2_label:       { da: "Lag 3 — Problemer opdages tidligt",                             en: "Layer 3 — Problems detected early" },
  s2_desc:        { da: "Qorpera analyserer signaler fra alle virksomhedens systemer og opdager nye situationer som kræver handling.", en: "Qorpera analyses signals across all your business systems and detects new situations that need action." },

  // Five layers — scene 3 (Propose)
  s3_label:       { da: "Lag 4 — Konkret forslag, ikke gætværk",                        en: "Layer 4 — Concrete proposals, not guesswork" },
  s3_desc:        { da: "For hver situation anbefaler Qorpera en handling baseret på evidens fra jeres data. I godkender, redigerer eller afviser.", en: "For each situation, Qorpera recommends an action based on evidence from your data. You approve, edit, or reject." },
  s3_sit:         { da: "Frafaldrisiko — Acme Corp",                                    en: "Churn risk — Acme Corp" },
  s3_proposal:    { da: "Ring Acme Corp personligt inden den automatiske rykker sendes. Kontoen er høj-værdi og signalerne tyder på frustration — ikke forsømmelse.", en: "Call Acme Corp personally before the automated reminder is sent. The account is high-value and the signals suggest frustration — not negligence." },
  s3_basis:       { da: "Baseret på 5 signaler fra Gmail, Stripe, HubSpot og Support",  en: "Based on 5 signals across Gmail, Stripe, HubSpot, and Support" },
  s3_approve:     { da: "Godkend",                                                      en: "Approve" },
  s3_edit:        { da: "Tilpas",                                                       en: "Edit" },
  s3_reject:      { da: "Afvis",                                                        en: "Reject" },
  s3_sit2:        { da: "Stagneret aftale — Nordic Health",                              en: "Stalled deal — Nordic Health" },
  s3_proposal2:   { da: "Kontakt den sekundære kontaktperson mens champion-kontakten er på ferie.", en: "Reach out to the secondary contact while the champion is away." },

  // Five layers — scene 4 (Learn)
  s4_label:       { da: "Lag 5 — Klogere for hver beslutning",                          en: "Layer 5 — Smarter with every decision" },
  s4_desc:        { da: "Hver godkendelse og afvisning gør Qorpera klogere. Over tid optjener den autonomi til at håndtere rutineopgaver selv — men kun efter I siger god for det.", en: "Every approval and rejection makes Qorpera smarter. Over time it earns the autonomy to handle routine tasks on its own — but only after you greenlight it." },
  s4_accuracy:    { da: "Præcision",                                                    en: "Accuracy" },
  s4_acc_from:    { da: "↑ fra 62%",                                                    en: "↑ from 62%" },
  s4_decisions:   { da: "Beslutninger",                                                  en: "Decisions" },
  s4_dec_sub:     { da: "7 klaret autonomt",                                             en: "7 handled autonomously" },
  s4_response:    { da: "Reaktionstid",                                                  en: "Response time" },
  s4_resp_sub:    { da: "↓ fra 4,2 timer",                                               en: "↓ from 4.2 hours" },
  s4_chart:       { da: "Forslagspræcision",                                             en: "Proposal accuracy" },
  s4_w1:          { da: "Uge 1",   en: "Week 1" },
  s4_w2:          { da: "Uge 2",   en: "Week 2" },
  s4_w3:          { da: "Uge 3",   en: "Week 3" },
  s4_now:         { da: "Nu",      en: "Now" },

  // Situations (detect scene) — natural Danish, not literal translation
  sit1_name:      { da: "Frafaldrisiko — Acme Corp",                                    en: "Churn risk — Acme Corp" },
  sit1_ctx:       { da: "Ingen kontakt i 21 dage · Forfalden faktura · NPS faldet",      en: "No contact in 21 days · Overdue invoice · NPS dropped" },
  sit1_dept:      { da: "Akut",                                                          en: "Urgent" },
  sit2_name:      { da: "Stagneret aftale — Nordic Health",                               en: "Deal stalling — Nordic Health" },
  sit2_ctx:       { da: "Tilbud sendt for 12 dage siden · Intet svar · Kontaktperson på ferie", en: "Proposal sent 12 days ago · No reply · Champion on leave" },
  sit2_dept:      { da: "Salg",                                                          en: "Sales" },
  sit3_name:      { da: "Ny ansat — intet udstyr klar",                                  en: "New hire — no equipment ready" },
  sit3_ctx:       { da: "Starter om 3 dage · Laptop ikke bestilt · Onboarding mangler",  en: "Starts in 3 days · Laptop not ordered · No onboarding scheduled" },
  sit4_name:      { da: "Månedsrapport klar — venter på godkendelse",                    en: "Monthly report ready — awaiting approval" },
  sit4_ctx:       { da: "Data synkroniseret · Finans OK · Mangler CEO-underskrift",      en: "Data synced · Finance approved · Needs CEO sign-off" },
  sit4_dept:      { da: "Drift",                                                         en: "Ops" },

  // Tool events
  tool_emails:    { da: "2.847 e-mails",    en: "2,847 emails" },
  tool_messages:  { da: "12.409 beskeder",  en: "12,409 messages" },
  tool_records:   { da: "847 poster",       en: "847 records" },
  tool_payments:  { da: "1.203 betalinger", en: "1,203 payments" },
  tool_events:    { da: "634 begivenheder", en: "634 events" },
  tool_items:     { da: "3.102 elementer",  en: "3,102 items" },

  // Five layers section headings — clearer, more concrete
  layers_badge:   { da: "Sådan virker det",                                              en: "How it works" },
  layers_title:   { da: "Fem lag. Fra data til handling.",                                en: "Five layers. From data to action." },
  layers_sub:     { da: "Qorpera forbinder jeres værktøjer, bygger et samlet billede af virksomheden, opdager situationer der kræver handling, og lærer fra hver eneste beslutning.", en: "Qorpera connects your tools, builds a unified picture of the business, detects situations that need action, and learns from every decision." },
  layers_note:    { da: "Alle lag kører kontinuerligt, på tværs af alle afdelinger.",    en: "Every layer runs continuously, across every department." },
  layers_link:    { da: "Se den fulde arkitektur →",                                     en: "See the full architecture →" },

  // Trust — prose style, like the about page
  trust_badge:    { da: "Tillid optjenes",                                               en: "Trust is earned" },
  trust_title:    { da: "Qorpera starter med nul ansvar.",                                 en: "Qorpera starts with zero responsibility." },
  trust_p1:       { da: "Tænk på, hvordan I onboarder en ny medarbejder. I giver dem ikke adgang til alt fra dag ét. I viser dem rundt på kontoret, vejleder dem om deres arbejdsopgaver, lader dem observere hvordan opgaverne udføres, og giver dem gradvist mere ansvar.", en: "Think about how you onboard a new hire. You don't give them full access from day one. You show them around the office, guide them through their tasks, let them observe how work gets done, and gradually give them more responsibility." },
  trust_p2:       { da: "Qorpera fungerer på samme måde. Den starter med at observere — forbinder jeres værktøjer og viser jer hvad den ser. Derefter begynder den at foreslå handlinger baseret på evidens fra jeres data. I godkender, afviser, eller vejleder.", en: "Qorpera works the same way. It starts by observing — connects your tools and shows you what it sees. Then it starts proposing actions based on evidence from your data. You approve, reject, or guide." },
  trust_p3:       { da: "Over tid optjener den retten til at handle selv — én opgavetype ad gangen. I bestemmer tempoet, og I kan trække det tilbage når som helst.", en: "Over time it earns the right to act on its own — one task type at a time. You set the pace, and you can revoke it at any time." },

  // Use cases — shorter, more direct
  uc_badge:       { da: "I praksis",                                                     en: "In practice" },
  uc_title:       { da: "Konkrete situationer Qorpera fanger.",                          en: "Real situations Qorpera catches." },
  uc_sub:         { da: "Salg, finans, drift, HR, IT — se hvordan Qorpera opdager mønstre i jeres data og foreslår handlinger.", en: "Sales, finance, operations, HR, IT — see how Qorpera detects patterns in your data and recommends actions." },
  uc_btn:         { da: "Se eksempler →",                                                en: "See examples →" },

  // AI Check CTA — outcome-focused (Brief 01: "Se hvor meget tid din virksomhed kan spare")
  aic_title:      { da: "Se hvor meget tid jeres team bruger på opgaver AI allerede kan klare.",  en: "See how much time your team spends on tasks AI can already handle." },
  aic_sub:        { da: "Gratis analyse baseret på 342 erhvervs AI-eksponeringsdata. Jeres branche, jeres roller, jeres tal.", en: "Free analysis based on AI exposure data for 342 occupations. Your industry, your roles, your numbers." },
  aic_btn:        { da: "Start gratis analyse →",                                       en: "Start free analysis →" },

  // Final CTA — concrete, not abstract
  cta_title:      { da: "Klar til at se jeres virksomhed tydeligt?",                      en: "Ready to see your business clearly?" },
  cta_sub:        { da: "Opret jeres virksomhed, forbind jeres værktøjer og se hvad Qorpera finder — live, på jeres data.", en: "Register your business, connect your tools, and see what Qorpera finds — live, on your data." },
  cta_btn:        { da: "Opret jeres virksomhed →",                                      en: "Register your business →" },
};
