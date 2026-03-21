type L = { da: string; en: string };

export const HP: Record<string, L> = {
  // Hero
  badge:          { da: "AI-integration til voksende virksomheder",                     en: "AI workforce integration for growing businesses" },
  hero_1:         { da: "Proaktiv AI Integration",                                      en: "Proactive AI Integration" },
  hero_sub:       { da: "Qorpera lærer AI, hvordan din virksomhed fungerer — jeres afdelinger, kunder, værktøjer og politikker — og lader den gradvist overtage de opgaver, jeres team ikke burde lave manuelt.", en: "Qorpera teaches AI how your company works — your departments, your customers, your tools, your policies — then gradually lets it take over the tasks your team shouldn't be doing manually." },
  hero_cta:       { da: "Tjek din virksomheds AI-eksponering →",                       en: "Check your company's AI exposure →" },
  hero_cta_sub:   { da: "Gratis. 2 minutter. Ingen login.",                             en: "Free. 2 minutes. No login." },
  hero_see:       { da: "Se hvordan det virker ↓",                                      en: "See how it works ↓" },

  // Integration gap
  gap_badge:      { da: "Integrationskløften",                                          en: "The integration gap" },
  gap_85:         { da: "af virksomhedsoperationer\nAI allerede kan klare",             en: "of business operations tasks\nAI can already perform" },
  gap_20:         { da: "af de opgaver virksomheder\nfaktisk bruger AI til",            en: "of those tasks businesses\nare actually using AI for" },
  gap_text:       { da: "Kløften er ikke intelligens. AI er smart nok. Kløften er, at AI ikke kender din virksomhed", en: "The gap isn't intelligence. AI is smart enough. The gap is that AI doesn't know your business" },
  gap_text2:      { da: "— jeres kunder, jeres team, jeres processer, jeres værktøjer. Uden den kontekst kan den ikke udføre reelt arbejde.", en: "— your customers, your team, your processes, your tools. Without that context, it can't do real work." },
  gap_source:     { da: "Kilde:",                                                       en: "Source:" },
  gap_b1_tag:     { da: "Løst af andre",                                                en: "Solved by others" },
  gap_b1_title:   { da: "Modelbegrænsninger",                                           en: "Model limitations" },
  gap_b1_desc:    { da: "Bliver løst af AI-laboratorier hvert kvartal.",                en: "Being solved by the labs every quarter." },
  gap_b2_title:   { da: "Yderligere softwareværktøjer",                                 en: "Additional software tools" },
  gap_b2_desc:    { da: "Infrastrukturen der forbinder AI til en specifik virksomhed.",  en: "The infrastructure that connects AI to a specific business." },
  gap_b3_title:   { da: "Menneskelig gennemgang af AI-arbejde",                         en: "Human review of AI work" },
  gap_b3_desc:    { da: "Tillidsmekanismen der lader mennesker overlade ansvar sikkert.", en: "The trust mechanism that lets humans hand off responsibility safely." },
  gap_footer:     { da: "Qorpera løser barriere 2 og 3: infrastrukturlaget og tillidslaget.", en: "Qorpera solves barriers 2 and 3: the infrastructure layer and the trust layer." },

  // Five layers — tabs
  tab_connect:    { da: "Forbind",    en: "Connect" },
  tab_understand: { da: "Forstå",     en: "Understand" },
  tab_detect:     { da: "Opdag",      en: "Detect" },
  tab_propose:    { da: "Foreslå",    en: "Propose" },
  tab_learn:      { da: "Lær",        en: "Learn" },

  // Five layers — scene 0 (Connect)
  s0_label:       { da: "Lag 1 — Dine værktøjer forbindes",                             en: "Layer 1 — Your tools connect" },
  s0_desc:        { da: "Log ind med dine eksisterende værktøjer. Hver e-mail, handel, besked og betaling strømmer ind i én datastrøm.", en: "Sign in to your existing tools. Every email, deal, message, and payment flows into one stream." },

  // Five layers — scene 1 (Understand)
  s1_label:       { da: "Lag 2 — Din virksomhed bliver ét billede",                     en: "Layer 2 — Your business becomes one picture" },
  s1_desc:        { da: "Den samme kunde, leverandør eller projekt spredt over værktøjer samles automatisk til ét overblik.", en: "The same customer, vendor, or project scattered across tools is automatically linked into a single view." },
  s1_merge:       { da: "↓ matchet og sammenført ↓",                                    en: "↓ matched and merged ↓" },
  s1_result:      { da: "Én entitet. Fire værktøjer. Komplet billede.",                  en: "One entity. Four tools. Complete picture." },

  // Five layers — scene 2 (Detect)
  s2_label:       { da: "Lag 3 — Situationer dukker op",                                en: "Layer 3 — Situations surface" },
  s2_desc:        { da: "AI'en spotter mønstre på tværs af jeres værktøjer, der kræver opmærksomhed — før de bliver til problemer.", en: "The AI spots patterns across your tools that need attention — before they become problems." },

  // Five layers — scene 3 (Propose)
  s3_label:       { da: "Lag 4 — AI'en foreslår handling",                              en: "Layer 4 — The AI proposes what to do" },
  s3_desc:        { da: "For hver situation anbefaler AI'en en specifik handling. Du godkender, redigerer eller afviser.", en: "For each situation, the AI recommends a specific action. You approve, edit, or reject." },
  s3_sit:         { da: "Frafaldrisiko — Acme Corp",                                    en: "Churn risk — Acme Corp" },
  s3_proposal:    { da: "Planlæg et personligt opfølgningsopkald med Acme Corp inden den automatiske rykkerpåmindelse sendes. Deres konto er høj-værdi, og signalerne tyder på frustration, ikke forsømmelse.", en: "Schedule a personal check-in call with Acme Corp before sending the automated overdue reminder. Their account is high-value and the signals suggest frustration, not negligence." },
  s3_basis:       { da: "Baseret på 5 signaler fra Gmail, Stripe, HubSpot og Support",  en: "Based on 5 signals across Gmail, Stripe, HubSpot, and Support" },
  s3_approve:     { da: "Godkend",                                                      en: "Approve" },
  s3_edit:        { da: "Rediger",                                                      en: "Edit" },
  s3_reject:      { da: "Afvis",                                                        en: "Reject" },
  s3_sit2:        { da: "Handel gået i stå — Nordic Health",                             en: "Deal stalling — Nordic Health" },
  s3_proposal2:   { da: "Kontakt den sekundære kontaktperson for at holde momentum, mens championkontakten er på ferie.", en: "Reach out to the secondary contact to keep momentum while the champion is away." },

  // Five layers — scene 4 (Learn)
  s4_label:       { da: "Lag 5 — Det bliver klogere",                                   en: "Layer 5 — It gets smarter" },
  s4_desc:        { da: "Hver beslutning du træffer, lærer systemet. Over tid optjener det autonomi til at håndtere rutineopgaver selv.", en: "Every decision you make teaches the system. Over time, it earns the autonomy to handle routine tasks on its own." },
  s4_accuracy:    { da: "Nøjagtighed",                                                  en: "Accuracy" },
  s4_acc_from:    { da: "↑ fra 62%",                                                    en: "↑ from 62%" },
  s4_decisions:   { da: "Beslutninger",                                                  en: "Decisions" },
  s4_dec_sub:     { da: "7 håndteret autonomt",                                          en: "7 handled autonomously" },
  s4_response:    { da: "Responstid",                                                    en: "Response time" },
  s4_resp_sub:    { da: "↓ fra 4,2 timer",                                               en: "↓ from 4.2 hours" },
  s4_chart:       { da: "Forslagsnøjagtighed",                                           en: "Proposal accuracy" },
  s4_w1:          { da: "Uge 1",   en: "Week 1" },
  s4_w2:          { da: "Uge 2",   en: "Week 2" },
  s4_w3:          { da: "Uge 3",   en: "Week 3" },
  s4_now:         { da: "Nu",      en: "Now" },

  // Situations (detect scene)
  sit1_name:      { da: "Frafaldrisiko — Acme Corp",                                    en: "Churn risk — Acme Corp" },
  sit1_ctx:       { da: "Ingen kontakt i 21 dage · Forfalden faktura · NPS faldet",      en: "No contact in 21 days · Overdue invoice · NPS dropped" },
  sit1_dept:      { da: "Akut",                                                          en: "Urgent" },
  sit2_name:      { da: "Handel gået i stå — Nordic Health",                              en: "Deal stalling — Nordic Health" },
  sit2_ctx:       { da: "Tilbud sendt for 12 dage siden · Intet svar · Champion på ferie", en: "Proposal sent 12 days ago · No reply · Champion on leave" },
  sit2_dept:      { da: "Salg",                                                          en: "Sales" },
  sit3_name:      { da: "Ny ansat starter — intet udstyr tildelt",                       en: "New hire starting — no equipment assigned" },
  sit3_ctx:       { da: "Startdato om 3 dage · Laptop ikke bestilt · Ingen onboarding planlagt", en: "Start date in 3 days · Laptop not ordered · No onboarding scheduled" },
  sit4_name:      { da: "Månedsrapport klar — afventer gennemgang",                      en: "Monthly report ready — awaiting review" },
  sit4_ctx:       { da: "Alle data synkroniseret · Finans godkendt · Mangler CEO-underskrift", en: "All data synced · Finance approved · Needs CEO sign-off" },
  sit4_dept:      { da: "Drift",                                                         en: "Ops" },

  // Tool events
  tool_emails:    { da: "2.847 e-mails",    en: "2,847 emails" },
  tool_messages:  { da: "12.409 beskeder",  en: "12,409 messages" },
  tool_records:   { da: "847 poster",       en: "847 records" },
  tool_payments:  { da: "1.203 betalinger", en: "1,203 payments" },
  tool_events:    { da: "634 begivenheder", en: "634 events" },
  tool_items:     { da: "3.102 elementer",  en: "3,102 items" },

  // Five layers section headings
  layers_badge:   { da: "Se det virke",                                                 en: "See it work" },
  layers_title:   { da: "Fem lag. Én intelligens.",                                     en: "Five layers. One intelligence." },
  layers_sub:     { da: "Qorpera forvandler usammenhængende forretningsværktøjer til én samlet operationel intelligens, der observerer, ræsonnerer, handler og lærer.", en: "Qorpera turns disconnected business tools into a single operational intelligence that watches, reasons, acts, and learns." },
  layers_note:    { da: "Hvert lag kører kontinuerligt, på tværs af alle afdelinger.",  en: "Every layer runs continuously, across every department." },
  layers_link:    { da: "Se den fulde arkitektur →",                                    en: "See the full architecture →" },

  // Trust gradient
  trust_badge:    { da: "Tillidsgradienten",                                            en: "The trust gradient" },
  trust_title_1:  { da: "AI-autonomi er ikke en kontakt du tænder.",                    en: "AI autonomy isn't a switch you flip." },
  trust_title_2:  { da: "Det er noget systemet optjener.",                              en: "It's something the system earns." },
  trust_o_time:   { da: "Uge 1+",       en: "Week 1+" },
  trust_o_title:  { da: "Observer",                                                     en: "Observe" },
  trust_o_desc:   { da: "AI'en overvåger jeres drift på tværs af alle tilsluttede værktøjer. Den opdager situationer med fuld kontekst på tværs af systemer.", en: "The AI monitors your operations across every connected tool. It surfaces situations with the full cross-system context to understand them." },
  trust_o_sit:    { da: "Situation registreret",                                        en: "Situation detected" },
  trust_o_inv:    { da: "Faktura #4071 — 14 dage forfalden",                            en: "Invoice #4071 — 14 days overdue" },
  trust_o_sig:    { da: "Stemning ↓ · Fornyelse om 60 dage",                            en: "Sentiment ↓ · Renewal in 60 days" },
  trust_p_time:   { da: "Uge 2–4+",     en: "Weeks 2–4+" },
  trust_p_title:  { da: "Foreslå",                                                     en: "Propose" },
  trust_p_desc:   { da: "AI'en anbefaler specifikke handlinger. Du ser præcis, hvad den vil gøre og hvorfor. Godkend, rediger eller afvis — hver respons lærer den.", en: "The AI recommends specific actions. You see exactly what it wants to do and why. Approve, edit, or reject — every response teaches it." },
  trust_p_act:    { da: "Anbefalet handling",                                           en: "Recommended action" },
  trust_p_text:   { da: "Personligt opfølgningsopkald inden rykker",                    en: "Personal check-in before reminder" },
  trust_a_time:   { da: "Måned 2+",     en: "Month 2+" },
  trust_a_title:  { da: "Handl",                                                       en: "Act" },
  trust_a_desc:   { da: "Efterhånden som forslagsnøjagtigheden stiger, får AI'en gradvist mere autonomi — én opgavetype ad gangen. Fuld synlighed. Øjeblikkelig tilbagekaldelse.", en: "As proposal accuracy increases, the AI is gradually given more autonomous privileges — one task type at a time. Full visibility. Instant revoke." },
  trust_a_done:   { da: "Håndteret automatisk",                                        en: "Handled automatically" },
  trust_a_text:   { da: "Opfølgning sendt · CRM opdateret",                             en: "Follow-up sent · CRM updated" },
  trust_a_stats:  { da: "Nøjagtighed: 94% · 47 beslutninger",                          en: "Accuracy: 94% · 47 decisions" },
  trust_footer:   { da: "Alle andre AI-værktøjer har enten tilladelse, eller de har ikke. Automatiseringer kører bare. Assistenter venter på at blive spurgt. Qorpera er det eneste system, hvor AI optjener autonomi gennem demonstreret kompetence — én opgavetype ad gangen.", en: "Every other AI tool either has permission or it doesn't. Automations just run. Assistants wait to be asked. Qorpera is the only system where AI earns autonomy through demonstrated competence — one task type at a time." },

  // Use cases
  uc_badge:       { da: "Eksempler",                                                    en: "Use cases" },
  uc_title:       { da: "Se hvordan det virker i praksis.",                              en: "See how it works across your business." },
  uc_sub:         { da: "Animerede gennemgange af salg, finans, drift, HR, IT og mere — der viser, hvordan Qorpera opdager virkelige situationer og hvordan den kan reagere.", en: "Animated walkthroughs across sales, finance, operations, HR, IT, and more — showing how Qorpera detects real situations and how it could respond." },
  uc_btn:         { da: "Se eksempler →",                                               en: "Discover use cases →" },

  // AI Check CTA
  aic_title:      { da: "Hvor meget af din virksomhed kan AI allerede klare?",          en: "How much of your business could AI already handle?" },
  aic_sub:        { da: "Gratis, personlig AI-eksponeringsanalyse baseret på jeres roller og branche. Ingen login. 2 minutter.", en: "Free, personalized AI exposure analysis based on your roles and industry. No login. 2 minutes." },
  aic_btn:        { da: "Gratis AI-analyse — 2 minutter →",                             en: "Free AI analysis — 2 minutes →" },

  // Final CTA
  cta_title:      { da: "Med Qorpera er forspringet permanent.",                        en: "With Qorpera, getting in front of the curve is permanent." },
  cta_sub:        { da: "Fremtidens arbejde er datadrevet. Når vores system indsamler og lærer fra jeres data, kan sene adoptører ikke indhente jer.", en: "The future of work is data driven. When our system collects and learns from your data, late adopters won't be able to catch up." },
  cta_btn:        { da: "Kontakt os",                                                   en: "Get in contact" },
};
