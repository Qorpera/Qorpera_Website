type L = { da: string; en: string };

export const HP: Record<string, L> = {
  // Hero — outcome-focused, not tech-focused (Brief 02 + 05)
  hero_1:         { da: "Transformér dit team med AI",                                   en: "Transform your team with AI" },
  hero_sub:       { da: "AI er ikke et svært sprog dit team ikke forstår. Årsagen til at dit team ikke bruger AI er at de skal starte. Qorpera bringer AI til dem — på deres aktuelle opgaver, uanset deres tekniske kompetencer.", en: "AI is not a difficult language your team can\u2019t speak. The reason your team fail to use AI is they have to start. Qorpera brings AI to them — on their actual work, with zero technical skills needed." },
  hero_cta:       { da: "Kom i gang med dit team →",                                    en: "Get your team started →" },
  hero_cta_sub:   { da: "Gratis at komme i gang. Ingen kreditkort.",                    en: "Free to get started. No credit card." },
  hero_see:       { da: "Sådan virker det ↓",                                           en: "How it works ↓" },

  // Why this matters
  gap_badge:      { da: "Den egentlige barriere",                                        en: "The real barrier" },
  gap_p1:         { da: "Jeres teams job er under forandring. Alle roller — kundechefer, økonomi, drift, HR — bliver omformet af AI. Men for de fleste teams er selv den mest tekniske medarbejder begrænset til at stile chatGPT generiske spørgsmål. Qorpera ændrer det. Vi forbinder til jeres værktøjer, lærer hvordan hver persons job faktisk fungerer, og giver hvert teammedlem en AI-companion der proaktivt hjælper dem  — på deres rigtige arbejde, ikke generiske prompts. Jeres team bliver eksperter i at arbejde med AI, Uanset teknisk baggrund, når AI starter for jer.", en: "Your team's jobs are transforming. Every role — account managers, finance, operations, HR — is being reshaped by AI. But most people's AI experience is limited to asking ChatGPT questions. Not because they lack ambition, but because no tool connects AI to their actual work, their actual customers, their actual daily decisions." },
  gap_p2:         { da: "Qorpera ændrer det. Vi forbinder til jeres værktøjer, lærer hvordan hver persons job faktisk fungerer, og giver hvert teammedlem en AI-companion der hjælper dem — på deres rigtige arbejde, ikke generiske prompts. Jeres team bliver eksperter i at arbejde med AI. Uanset teknisk baggrund.", en: "Qorpera changes that. It connects to your tools, learns how each person's job actually works, and gives every team member an AI companion that helps them — on their real work, not generic prompts. Your team becomes expert at working with AI. Regardless of their technical background." },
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
  layers_title:   { da: "Dit teams AI-rejse, trin for trin.",                              en: "Your team's AI journey, step by step." },
  layers_sub:     { da: "Enhver medarbejder får en AI-companion der lærer deres arbejde, finder det vigtige, og bliver dygtigere i takt med at jeres team opbygger tillid.", en: "Every employee gets an AI companion that learns their work, surfaces what matters, and grows more capable as your team builds confidence." },
  layers_note:    { da: "Alle lag kører kontinuerligt, på tværs af alle afdelinger.",    en: "Every layer runs continuously, across every department." },
  layers_link:    { da: "Se den fulde arkitektur →",                                     en: "See the full architecture →" },

  // Trust — prose style, like the about page
  trust_badge:    { da: "Tillid optjenes",                                               en: "Trust is earned" },
  trust_title:    { da: "Jeres team leder. AI følger.",                                    en: "Your team leads. AI follows." },
  trust_p1:       { da: "Tænk på, hvordan I onboarder en ny medarbejder. I giver dem ikke adgang til alt fra dag ét. I viser dem rundt på kontoret, vejleder dem om deres arbejdsopgaver, lader dem observere hvordan opgaverne udføres, og giver dem gradvist mere ansvar.", en: "Think about how you onboard a new hire. You don't give them full access from day one. You show them around the office, guide them through their tasks, let them observe how work gets done, and gradually give them more responsibility." },
  trust_p2:       { da: "Qorpera fungerer på samme måde. Den starter med at vise jeres team, hvad den bemærker — mønstre, risici, muligheder på tværs af jeres værktøjer. Derefter begynder den at foreslå handlinger med evidens. Jeres team vurderer, retter og opbygger ægte forståelse for, hvordan AI ser deres arbejde.", en: "Qorpera works the same way. It starts by showing your team what it notices — patterns, risks, opportunities across your tools. Then it starts proposing actions with evidence. Your team evaluates, corrects, and builds real understanding of how AI sees their work." },
  trust_p3:       { da: "Over tid lærer jeres team præcis, hvilke opgaver AI klarer godt. Dem automatiserer I — én type ad gangen, kun efter jeres team siger god for det. Resultatet er ikke bare effektivitet. Det er et team der reelt forstår, hvordan man arbejder med AI.", en: "Over time, your team learns exactly which tasks AI handles well. Those get automated — one type at a time, only after your team says so. The result isn't just efficiency. It's a team that genuinely understands how to work with AI." },

  // Use cases — shorter, more direct
  uc_badge:       { da: "I praksis",                                                     en: "In practice" },
  uc_title:       { da: "Se hvordan jeres team arbejder med AI — i praksis.",             en: "See how your team works with AI — in practice." },
  uc_sub:         { da: "Salg, finans, drift, HR, IT — rigtige eksempler på medarbejdere der arbejder med AI på daglige beslutninger.", en: "Sales, finance, operations, HR, IT — real examples of employees working alongside AI on daily decisions." },
  uc_btn:         { da: "Se eksempler →",                                                en: "See examples →" },

  // AI Check CTA — outcome-focused (Brief 01: "Se hvor meget tid din virksomhed kan spare")
  aic_title:      { da: "Se hvordan AI transformerer hver rolle i din virksomhed.",               en: "See how AI will transform each role at your company." },
  aic_sub:        { da: "Gratis transformationsanalyse baseret på 342 erhverv. Se hvilke roller der ændrer sig mest — og hvordan jeres team tilpasser sig.", en: "Free transformation analysis based on 342 occupations. See which roles will change most — and how your team can adapt." },
  aic_btn:        { da: "Se jeres teams AI-parathed →",                                  en: "See your team's AI readiness →" },

  // Final CTA — concrete, not abstract
  cta_title:      { da: "Klar til at transformere hvordan jeres team arbejder?",           en: "Ready to transform how your team works?" },
  cta_sub:        { da: "Giv dit team en AI-companion der lærer deres faktiske arbejde. 10 minutter at sætte op, ingen tekniske kompetencer krævet.", en: "Give your team an AI companion that learns their actual work. 10 minutes to set up, no technical skills needed." },
  cta_btn:        { da: "Kom i gang med dit team →",                                     en: "Get your team started →" },
};
