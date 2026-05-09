type L = { da: string; en: string };

export const PL: Record<string, L> = {
  shell_label:    { da: "Platformen", en: "Platform" },
  shell_title:    { da: "En rundtur gennem Qorpera.",                                                                                                                                en: "A walk-through of Qorpera." },
  shell_subtitle: { da: "Fra første tilslutning til det daglige arbejde — se siderne jeres team faktisk bruger, og hvad AI’en gør på hver af dem.",                                  en: "From first setup to daily work — see the pages your team actually uses, and what the AI does on each of them." },

  /* 01 · Setup ------------------------------------------------------- */
  s1_label: { da: "Opsætning",                                                                                                                                                       en: "Setup" },
  s1_title: { da: "Fra nul til en klar AI på under 10 minutter.",                                                                                                                    en: "From zero to a ready AI in under 10 minutes." },
  s1_p1:    { da: "I inviterer jeres team, forbinder e-mail, dokumenter, kalender og andre værktøjer via OAuth, og Qorpera begynder at læse — uden at handle. Ingen installation, ingen konfigurationsfil.", en: "You invite your team, connect email, documents, calendar, and any other tools via OAuth, and Qorpera starts reading — without acting. No installation, no configuration file." },
  s1_p2:    { da: "Inden for timer har AI’en tegnet de første konturer af jeres virksomhed: kunder, projekter, roller, politikker. Det er det, I reviewer før den rører noget.",      en: "Within hours the AI has sketched the first outlines of your business: customers, projects, roles, policies. That’s what you review before it touches anything." },
  s1_video: { da: "Tilslut værktøjer og kom i gang", en: "Connect tools and get started" },

  /* 02 · Org Wiki ---------------------------------------------------- */
  s2_label: { da: "Org Wiki",                                                                                                                                                         en: "Org Wiki" },
  s2_title: { da: "Den levende hukommelse. AI skriver, I kuraterer.",                                                                                                                 en: "The living memory. AI writes, you curate." },
  s2_p1:    { da: "Org Wiki’en er ikke en organisationsdiagram, I tegner. Det er et dokument, AI’en fører — med alt den har lært om jeres virksomhed: kunder, processer, politikker, nøglepersoner, beslutninger. Hvert kort linker tilbage til den data, det blev bygget på.", en: "The Org Wiki isn’t an org chart you draw. It’s a document the AI keeps — with everything it has learned about your business: customers, processes, policies, key people, decisions. Every card links back to the data it was built from." },
  s2_p2:    { da: "I læser igennem og retter. Det, AI’en ved her, bruger den i alt andet — så at kuratere wiki’en er den hurtigste måde at ændre, hvordan den tænker på hele jeres organisation.",                                                        en: "You read through and correct. What the AI knows here feeds everything else — so curating the wiki is the fastest way to change how it thinks about your whole organization." },
  s2_video: { da: "Rundt i Org Wiki’en", en: "Tour of the Org Wiki" },

  /* 03 · My Work ----------------------------------------------------- */
  s3_label: { da: "My Work",                                                                                                                                                          en: "My Work" },
  s3_title: { da: "Dagens arbejde, samlet et sted.",                                                                                                                                 en: "Your day, in one place." },
  s3_p1:    { da: "My Work er den feed, AI’en har lagt op til jer: situationer, den har fundet, udkast, den har skrevet, handlinger, den vil foreslå. I stedet for at starte fra en tom prompt, starter I med en liste over ting, der allerede er gjort klar.", en: "My Work is the feed the AI has prepared for you: situations it has spotted, drafts it has written, actions it wants to take. Instead of starting from a blank prompt, you start with a list of things already lined up." },
  s3_p2:    { da: "Godkendelser sker her, i flowet — Godkend, Tilpas, Afvis. AI’en viser beviset bag hvert forslag, så valget aldrig er et blindt stempel. Det er også her tilliden opbygges, én opgavetype ad gangen.",                                                  en: "Approvals happen right here, inline — Approve, Adjust, Reject. The AI shows the evidence behind each proposal, so the choice is never a blind stamp. This is also where trust is built, one task type at a time." },
  s3_video: { da: "En dag i My Work", en: "A day in My Work" },

  /* 04 · Ideas ------------------------------------------------------- */
  s4_label: { da: "Ideas",                                                                                                                                                            en: "Ideas" },
  s4_title: { da: "Spørg om hvad som helst. Den har læst alt.",                                                                                                                      en: "Ask anything. It’s read everything." },
  s4_p1:    { da: "Ideas er jeres rådgiver — en samtale med en AI, der har fuld adgang til Org Wiki’en, jeres værktøjer og jeres politikker. Spørg “hvordan går det med Acme-aftalen?” og den samler status fra e-mails, dokumenter, kalender og noter i ét svar.", en: "Ideas is your advisor — a conversation with an AI that has full access to the Org Wiki, your tools, and your policies. Ask “how’s the Acme deal going?” and it pulls status from email, documents, calendar, and notes into a single answer." },
  s4_p2:    { da: "Den kan også handle: sende en mail, opdatere et dokument, oprette en opgave. Hvis politikken kræver godkendelse, lander handlingen i My Work i stedet for at ske med det samme. Intet gæt — hvert svar peger på de kilder, det er bygget på.", en: "It can also act: send an email, update a document, create a task. If policy requires approval, the action lands in My Work instead of happening immediately. No guessing — every answer points at the sources it was built from." },
  s4_video: { da: "En samtale med Ideas", en: "A conversation with Ideas" },

  /* 05 · Projects ---------------------------------------------------- */
  s5_label: { da: "Projects",                                                                                                                                                          en: "Projects" },
  s5_title: { da: "Længere arbejdsforløb, AI’en følger med i.",                                                                                                                     en: "Longer arcs of work the AI tracks with you." },
  s5_p1:    { da: "Nogle ting tager en dag. Andre tager et kvartal. Et projekt i Qorpera samler mål, dokumenter, kommunikation og handlinger ét sted — og AI’en holder status løbende, så I ikke skal spørge.",                                              en: "Some things take a day. Others take a quarter. A project in Qorpera gathers the goal, the documents, the communication, and the actions in one place — and the AI keeps status current, so you don’t have to ask." },
  s5_p2:    { da: "Projekter er hvor AI’en skifter fra reaktiv til proaktiv: den ser, når noget driver væk fra målet, eller når et næste skridt er klar til at blive taget, og løfter det ind i My Work.",                                                  en: "Projects are where the AI shifts from reactive to proactive: it notices when something drifts from the goal or when a next step is ready to take, and surfaces it into My Work." },
  s5_video: { da: "Et projekt fra start til slut", en: "A project from start to finish" },

  /* 06 · System Jobs ------------------------------------------------- */
  s6_label: { da: "System Jobs",                                                                                                                                                       en: "System Jobs" },
  s6_title: { da: "Baggrundsarbejde, der bare kører.",                                                                                                                                en: "Background work that just runs." },
  s6_p1:    { da: "Et System Job er en opgave, I har lært AI’en én gang — og som den så udfører løbende: gennemgå nye fakturaer hver morgen, sammenfat ugens kundesignaler hver fredag, markér kontrakter der nærmer sig udløb.",                        en: "A System Job is a task you taught the AI once — and it runs on its own from then on: review new invoices each morning, summarize the week’s customer signals every Friday, flag contracts nearing expiry." },
  s6_p2:    { da: "I ser altid hvad jobbet har gjort, hvornår, og på hvilket grundlag. Skulle dømmekraften skride, skruer I ned for autonomien igen — én opgavetype ad gangen, altid reversibelt.",                                                       en: "You always see what the job did, when, and on what basis. If judgment slips, you dial the autonomy back — one task type at a time, always reversible." },
  s6_video: { da: "Et System Job i drift", en: "A System Job running" },

  /* 07 · Connections ------------------------------------------------- */
  s7_label: { da: "Connections",                                                                                                                                                       en: "Connections" },
  s7_title: { da: "Værktøjerne I allerede bruger — under jeres kontrol.",                                                                                                            en: "The tools you already use — under your control." },
  s7_p1:    { da: "Gmail, Kalender, Drive per medarbejder. HubSpot, Stripe, Slack, e-conomic og flere for hele organisationen. Forbindelser sker gennem jeres egne logins, og data synkroniseres løbende.",                                                     en: "Gmail, Calendar, Drive per employee. HubSpot, Stripe, Slack, e-conomic and more for the whole organization. Connections run through your own logins, and data syncs continuously." },
  s7_p2:    { da: "Skriveadgang er en separat tilladelse. Politikker er hårde regler, der altid gælder — siger en politik “kræv godkendelse på udgående mails”, så lander hver eneste mail i My Work, uanset hvor meget tillid AI’en ellers har optjent.", en: "Write access is a separate permission. Policies are hard rules that always apply — if a policy says “require approval on outbound email”, every single email lands in My Work, regardless of how much trust the AI has otherwise earned." },
  s7_video: { da: "Forbind værktøjer og sæt politikker", en: "Connecting tools and setting policies" },

  demo_kicker: { da: "Den fulde tur",           en: "The full tour" },
  demo_label:  { da: "Se hele Qorpera på 2 minutter", en: "See all of Qorpera in 2 minutes" },
  grid_kicker: { da: "Side for side",           en: "Page by page" },
  video_coming: { da: "Video kommer snart", en: "Video coming soon" },
};
