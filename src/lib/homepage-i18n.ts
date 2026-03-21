type L = { da: string; en: string };

export const HP: Record<string, L> = {
  // Hero — outcome-focused, not tech-focused (Brief 02 + 05)
  hero_1:         { da: "Proaktiv AI Integration",                                      en: "Proactive AI Integration" },
  hero_sub:       { da: "Forbind jeres værktøjer på 5 minutter. Se hvad der kræver jeres opmærksomhed i dag. Lad AI'en håndtere resten — gradvist, på jeres betingelser.", en: "Connect your tools in 5 minutes. See what needs your attention today. Let the AI handle the rest — gradually, on your terms." },
  hero_cta:       { da: "Se hvor eksponeret din virksomhed er →",                       en: "See how exposed your business is →" },
  hero_cta_sub:   { da: "Gratis. 2 minutter. Ingen login.",                             en: "Free. 2 minutes. No login." },
  hero_see:       { da: "Sådan virker det ↓",                                           en: "How it works ↓" },

  // Integration gap — concrete, Danish stats (Brief 01)
  gap_badge:      { da: "Problemet",                                                    en: "The problem" },
  gap_85:         { da: "af driftsopgaver kan\nAI allerede håndtere",                   en: "of operations tasks\nAI can already handle" },
  gap_20:         { da: "af dem bliver\nfaktisk automatiseret",                          en: "of those are\nactually automated" },
  gap_text:       { da: "AI er smart nok. Problemet er, at den ikke kender din virksomhed",  en: "AI is smart enough. The problem is it doesn't know your business" },
  gap_text2:      { da: "— jeres kunder, processer, værktøjer og aftaler. Uden den kontekst er AI bare en chatbot.", en: "— your customers, processes, tools, and deals. Without that context, AI is just a chatbot." },
  gap_source:     { da: "Kilde:",                                                       en: "Source:" },
  gap_b1_tag:     { da: "Løses af andre",                                               en: "Solved by others" },
  gap_b1_title:   { da: "Smartere modeller",                                            en: "Smarter models" },
  gap_b1_desc:    { da: "OpenAI, Anthropic og Google løser det hvert kvartal.",         en: "OpenAI, Anthropic, and Google solve this every quarter." },
  gap_b2_title:   { da: "Kontekst og integration",                                      en: "Context and integration" },
  gap_b2_desc:    { da: "Infrastrukturen der giver AI'en adgang til jeres forretning — på tværs af alle systemer.", en: "The infrastructure that gives AI access to your business — across every system." },
  gap_b3_title:   { da: "Kontrol og tillid",                                            en: "Control and trust" },
  gap_b3_desc:    { da: "Mekanismen der sikrer at AI'en beviser sin kompetence før den får ansvar.", en: "The mechanism that ensures AI proves its competence before getting responsibility." },
  gap_footer:     { da: "Qorpera løser de to barrierer ingen andre adresserer: kontekst på tværs af jeres værktøjer, og en tillidsmodel der lader AI'en optjene ansvar.", en: "Qorpera solves the two barriers nobody else addresses: cross-tool context, and a trust model that lets AI earn responsibility." },

  // Five layers — tabs
  tab_connect:    { da: "Forbind",    en: "Connect" },
  tab_understand: { da: "Forstå",     en: "Understand" },
  tab_detect:     { da: "Opdag",      en: "Detect" },
  tab_propose:    { da: "Foreslå",    en: "Propose" },
  tab_learn:      { da: "Lær",        en: "Learn" },

  // Five layers — scene 0 (Connect)
  s0_label:       { da: "Lag 1 — Jeres værktøjer forbindes",                            en: "Layer 1 — Your tools connect" },
  s0_desc:        { da: "OAuth-login til jeres eksisterende systemer. E-mails, deals, beskeder, fakturaer og kalenderaftaler flyder ind i ét samlet billede.", en: "OAuth login to your existing systems. Emails, deals, messages, invoices, and calendar events flow into one unified picture." },

  // Five layers — scene 1 (Understand)
  s1_label:       { da: "Lag 2 — Én kunde, alle systemer",                              en: "Layer 2 — One customer, every system" },
  s1_desc:        { da: "Samme kunde i HubSpot, Stripe og Gmail? Qorpera samler dem automatisk til én profil med al kontekst.", en: "Same customer in HubSpot, Stripe, and Gmail? Qorpera merges them automatically into one profile with full context." },
  s1_merge:       { da: "↓ automatisk sammenflettet ↓",                                 en: "↓ automatically merged ↓" },
  s1_result:      { da: "Én kunde. Fire systemer. Komplet overblik.",                    en: "One customer. Four systems. Complete picture." },

  // Five layers — scene 2 (Detect)
  s2_label:       { da: "Lag 3 — Problemer opdages tidligt",                             en: "Layer 3 — Problems detected early" },
  s2_desc:        { da: "AI'en kombinerer signaler fra flere systemer og opdager situationer der kræver handling — før de eskalerer.", en: "The AI combines signals across systems and detects situations that need action — before they escalate." },

  // Five layers — scene 3 (Propose)
  s3_label:       { da: "Lag 4 — Konkret forslag, ikke gætværk",                        en: "Layer 4 — Concrete proposals, not guesswork" },
  s3_desc:        { da: "For hver situation anbefaler AI'en en handling baseret på evidens fra jeres data. I godkender, redigerer eller afviser.", en: "For each situation, the AI recommends an action based on evidence from your data. You approve, edit, or reject." },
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
  s4_desc:        { da: "Hver godkendelse og afvisning træner AI'en. Over tid optjener den autonomi til at håndtere rutineopgaver selv — men kun efter I siger god for det.", en: "Every approval and rejection trains the AI. Over time it earns the autonomy to handle routine tasks on its own — but only after you greenlight it." },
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

  // Trust gradient — fear→solution framing (Brief 02 + 06)
  trust_badge:    { da: "Kontrol og tillid",                                             en: "Control and trust" },
  trust_title_1:  { da: "AI'en starter med nul ansvar.",                                 en: "The AI starts with zero responsibility." },
  trust_title_2:  { da: "Den optjener jeres tillid over tid.",                           en: "It earns your trust over time." },
  trust_o_time:   { da: "Uge 1+",       en: "Week 1+" },
  trust_o_title:  { da: "Observer",                                                      en: "Observe" },
  trust_o_desc:   { da: "AI'en overvåger driften på tværs af jeres systemer. Den viser jer hvad der sker — men rører ikke ved noget. I ser præcis hvad den ville have gjort.", en: "The AI monitors operations across your systems. It shows you what's happening — but doesn't touch anything. You see exactly what it would have done." },
  trust_o_sit:    { da: "Situation opdaget",                                             en: "Situation detected" },
  trust_o_inv:    { da: "Faktura #4071 — 14 dage forfalden",                             en: "Invoice #4071 — 14 days overdue" },
  trust_o_sig:    { da: "Stemning ↓ · Fornyelse om 60 dage",                             en: "Sentiment ↓ · Renewal in 60 days" },
  trust_p_time:   { da: "Uge 2–4+",     en: "Weeks 2–4+" },
  trust_p_title:  { da: "Foreslå",                                                      en: "Propose" },
  trust_p_desc:   { da: "AI'en anbefaler konkrete handlinger med evidens fra jeres data. I godkender, tilpasser eller afviser. Hvert svar gør den klogere.", en: "The AI recommends concrete actions with evidence from your data. You approve, adjust, or reject. Every response makes it smarter." },
  trust_p_act:    { da: "Anbefalet handling",                                            en: "Recommended action" },
  trust_p_text:   { da: "Personligt opkald inden automatisk rykker",                     en: "Personal call before automated reminder" },
  trust_a_time:   { da: "Måned 2+",     en: "Month 2+" },
  trust_a_title:  { da: "Handl",                                                        en: "Act" },
  trust_a_desc:   { da: "Når præcisionen er høj nok for en given opgavetype, kan I give AI'en lov til at handle selv. I sætter grænsen. I kan trække den tilbage øjeblikkeligt.", en: "When accuracy is high enough for a given task type, you can let the AI act independently. You set the threshold. You can revoke it instantly." },
  trust_a_done:   { da: "Klaret automatisk",                                            en: "Handled automatically" },
  trust_a_text:   { da: "Opfølgning sendt · CRM opdateret",                              en: "Follow-up sent · CRM updated" },
  trust_a_stats:  { da: "Præcision: 94% · 47 beslutninger",                             en: "Accuracy: 94% · 47 decisions" },
  trust_footer:   { da: "Andre AI-værktøjer har enten adgang, eller de har ikke. Automatiseringer kører blindt. Assistenter venter på at blive spurgt. Qorpera er det eneste system hvor AI'en beviser sin kompetence — én opgavetype ad gangen — før den får ansvar.", en: "Other AI tools either have access or they don't. Automations run blind. Assistants wait to be asked. Qorpera is the only system where AI proves its competence — one task type at a time — before getting responsibility." },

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
  cta_title:      { da: "Jo længere I venter, jo mere indhenter konkurrenterne.",        en: "The longer you wait, the more your competitors catch up." },
  cta_sub:        { da: "Qorpera lærer fra jeres data og beslutninger. Den viden akkumulerer — og den kan ikke kopieres ved at skifte til et nyt værktøj om et år.", en: "Qorpera learns from your data and decisions. That knowledge accumulates — and it can't be replicated by switching to a new tool a year from now." },
  cta_btn:        { da: "Tal med os →",                                                  en: "Talk to us →" },
};
