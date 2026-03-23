type L = { da: string; en: string };

export const PL: Record<string, L> = {
  shell_label:    { da: "Platformen",                                                                                                            en: "Platform" },
  shell_title:    { da: "Se Qorpera i praksis.",                                                                                                 en: "See Qorpera in action." },
  shell_subtitle: { da: "Fra ops\u00e6tning til daglig brug \u2014 trin for trin gennem platformens sider og funktioner.",                        en: "From setup to daily use \u2014 step by step through the platform\u2019s pages and features." },

  s1_label: { da: "Kom i gang",                  en: "Get started" },
  s1_title: { da: "Ops\u00e6tning p\u00e5 under 10 minutter.",   en: "Setup in under 10 minutes." },
  s1_p1:    { da: "Opret jeres organisationskort: afdelinger, teammedlemmer, roller. Forbind jeres v\u00e6rkt\u00f8jer via OAuth \u2014 Gmail, HubSpot, Stripe, Slack og flere. Ingen installation, ingen konfiguration.", en: "Create your org chart: departments, team members, roles. Connect your tools via OAuth \u2014 Gmail, HubSpot, Stripe, Slack, and more. No installation, no configuration." },
  s1_p2:    { da: "Data begynder at flyde ind med det samme. Inden for timer ser I de f\u00f8rste situationer, som Qorpera opdager i jeres drift.", en: "Data starts flowing in immediately. Within hours, you\u2019ll see the first situations Qorpera detects in your operations." },
  s1_video: { da: "Ops\u00e6tning og onboarding", en: "Setup and onboarding" },

  s2_label: { da: "Kortet",                                                  en: "The Map" },
  s2_title: { da: "Jeres virksomhed, \u00e9t overblik.",                      en: "Your business, one overview." },
  s2_p1:    { da: "I bygger skelettet \u2014 afdelinger, medarbejdere, dokumenter. AI\u2019en fylder det med operationel data fra jeres v\u00e6rkt\u00f8jer. Kontakter, deals og fakturaer forbindes automatisk til de rigtige afdelinger og personer.", en: "You build the skeleton \u2014 departments, employees, documents. The AI fills it with operational data from your tools. Contacts, deals, and invoices are automatically linked to the right departments and people." },
  s2_p2:    { da: "Upload playbooks og procesvejledninger. De bliver til s\u00f8gbar viden, som AI\u2019en bruger n\u00e5r den vurderer situationer.", en: "Upload playbooks and process guides. They become searchable knowledge the AI uses when evaluating situations." },
  s2_video: { da: "Organisationskortet",           en: "The org chart" },

  s3_label: { da: "Situationer",                                              en: "Situations" },
  s3_title: { da: "De ting I overser i dag.",                                  en: "The things you\u2019re missing today." },
  s3_p1:    { da: "En situation er et m\u00f8nster sammensat af signaler fra flere systemer. Forfalden faktura + ubesvarede mails + kommende fornyelse = frafaldrisiko. D\u00e9t er \u00e9n situation.", en: "A situation is a pattern composed of signals from multiple systems. Overdue invoice + unanswered emails + upcoming renewal = churn risk. That\u2019s one situation." },
  s3_p2:    { da: "AI\u2019en finder dem proaktivt \u2014 l\u00f8bende scanning af struktureret data og realtidsvurdering af indg\u00e5ende mails og beskeder. Hver situation viser det fulde bevisspor og en anbefalet handling.", en: "The AI finds them proactively \u2014 continuous scanning of structured data and real-time evaluation of incoming emails and messages. Each situation shows the full evidence trail and a recommended action." },
  s3_video: { da: "Situationer og detektering",    en: "Situations and detection" },

  s4_label: { da: "R\u00e5dgiver",                                            en: "Advisor" },
  s4_title: { da: "Stil sp\u00f8rgsm\u00e5l, f\u00e5 svar med kilde.",        en: "Ask questions, get answers with sources." },
  s4_p1:    { da: "R\u00e5dgiveren er ikke en chatbot. Sp\u00f8rg \u201chordan g\u00e5r det med Q1-rapporten?\u201d og den henter dokumentstatus, teamaktivitet og udest\u00e5ende punkter \u2014 med kildehenvisning.", en: "The Advisor isn\u2019t a chatbot. Ask \u201chow\u2019s the Q1 report going?\u201d and it pulls document status, team activity, and outstanding items \u2014 with source references." },
  s4_p2:    { da: "Den g\u00e6tter aldrig. Hvert svar er baseret p\u00e5 faktiske data fra jeres systemer. Den kan ogs\u00e5 handle: sende mails, opdatere CRM, oprette opgaver \u2014 alt via jeres egne logins.", en: "It never guesses. Every answer is based on actual data from your systems. It can also take action: send emails, update CRM, create tasks \u2014 all through your own logins." },
  s4_video: { da: "R\u00e5dgiveren i brug",        en: "The Advisor in use" },

  s5_label: { da: "Godkendelser",                                             en: "Approvals" },
  s5_title: { da: "Godkend, tilpas eller afvis.",                              en: "Approve, adjust, or reject." },
  s5_p1:    { da: "N\u00e5r AI\u2019en finder en situation og foresl\u00e5r en handling, l\u00e6gger den den i jeres godkendelsk\u00f8. I ser hvad den vil g\u00f8re, hvorfor, og evidensen bag.", en: "When the AI finds a situation and proposes an action, it places it in your approval queue. You see what it wants to do, why, and the evidence behind it." },
  s5_p2:    { da: "Godkend udf\u00f8rer handlingen. Tilpas lader jer justere. Afvis l\u00e6rer AI\u2019en hvad I ikke \u00f8nsker. Hver beslutning g\u00f8r den klogere \u2014 og bygger dens track record op.", en: "Approve executes the action. Adjust lets you modify it. Reject teaches the AI what you don\u2019t want. Every decision makes it smarter \u2014 and builds its track record." },
  s5_video: { da: "Godkendelsesflowet",            en: "The approval flow" },

  s6_label: { da: "Forbindelser",                                             en: "Connections" },
  s6_title: { da: "Jeres eksisterende v\u00e6rkt\u00f8jer.",                   en: "Your existing tools." },
  s6_p1:    { da: "Gmail, Kalender, Drive \u2014 per medarbejder. HubSpot, Stripe, Slack, e-conomic \u2014 for hele organisationen. Data synkroniseres l\u00f8bende, og poster matches automatisk p\u00e5 tv\u00e6rs af systemer.", en: "Gmail, Calendar, Drive \u2014 per employee. HubSpot, Stripe, Slack, e-conomic \u2014 for the entire organization. Data syncs continuously, and records are automatically matched across systems." },
  s6_p2:    { da: "Skriveadgang er en separat tilladelse. AI\u2019en kan ikke r\u00f8re jeres systemer, medmindre I eksplicit aktiverer det.", en: "Write access is a separate permission. The AI can\u2019t touch your systems unless you explicitly enable it." },
  s6_video: { da: "Tilslutning af v\u00e6rkt\u00f8jer", en: "Connecting tools" },

  s7_label: { da: "Tillid",                                                   en: "Trust" },
  s7_title: { da: "I bestemmer hvad Qorpera m\u00e5.",                         en: "You decide what Qorpera can do." },
  s7_p1:    { da: "AI\u2019en starter med nul ansvar. Efterh\u00e5nden som den viser sig pr\u00e6cis p\u00e5 en opgavetype, kan I give den mere autonomi. I s\u00e6tter gr\u00e6nsen \u2014 og kan tr\u00e6kke den tilbage \u00f8jeblikkeligt.", en: "The AI starts with zero responsibility. As it proves accurate on a task type, you can give it more autonomy. You set the boundary \u2014 and can revoke it instantly." },
  s7_p2:    { da: "Politikker er h\u00e5rde regler, der altid g\u00e6lder. Siger en politik \u201ckr\u00e6v godkendelse\u201d p\u00e5 e-mails, g\u00e5r hver eneste mail gennem jer \u2014 uanset AI\u2019ens autonominiveau.", en: "Policies are hard rules that always apply. If a policy says \u201crequire approval\u201d on emails, every single email goes through you \u2014 regardless of the AI\u2019s autonomy level." },
  s7_video: { da: "Tillidsgradienten og politikker", en: "The trust gradient and policies" },

  video_coming: { da: "Video kommer snart", en: "Video coming soon" },
};
