type L = { da: string; en: string };

/* ──────────────────────────────────────────────────────────────
   Legal — privacy + terms.

   Section bodies are multi-paragraph strings; double newlines render
   as paragraph breaks (the client uses `whitespace-pre-line`). Lines
   prefixed with "— " render as visual bullets.
   ────────────────────────────────────────────────────────────── */

export const LG: Record<string, L> = {
  /* ═══════════════════════════════════════════════════════════════
     PRIVACY
     ═══════════════════════════════════════════════════════════════ */

  priv_title: {
    da: "Privatlivspolitik",
    en: "Privacy Policy",
  },

  priv_intro: {
    da: "Qorpera ApS (“vi”, “os”) behandler persondata ansvarligt og i overensstemmelse med GDPR og dansk databeskyttelseslovgivning. Denne politik beskriver hvad vi indsamler på qorpera.com — herunder AI-eksponeringsanalysen, AI-Check’et hvor vi læser din Gmail, Drive og Kalender, samt vores kontakt- og privat beta-formularer — hvordan vi opbevarer det, hvem vi deler det med, og hvor længe vi gemmer det.",
    en: "Qorpera ApS (“we”, “us”) processes personal data responsibly and in accordance with the GDPR and Danish data protection legislation. This policy explains what we collect on qorpera.com — including the AI exposure calculator, the AI-Check that reads your Gmail, Drive, and Calendar, and our contact and private-beta forms — how we store it, who we share it with, and how long we keep it.",
  },

  /* ── What we collect ──────────────────────────────────── */

  priv_h_collection: { da: "Hvad vi indsamler", en: "What We Collect" },
  priv_collection: {
    da: "Vi indsamler kun de oplysninger, du selv giver os:\n\n— AI-eksponeringsanalysen: virksomhedsnavn, branche, medarbejderantal, land og din e-mailadresse.\n— Kontaktformular og privat beta-ansøgning: navn, e-mail, virksomhed, rolle og indholdet af din besked.\n— AI-Check (vidensprøve): se det dedikerede afsnit nedenfor om Google-kontodata.\n\nVi bruger ikke cookies til reklamer, analyse-tracking eller profilering på tværs af sites. Sitet bruger Cloudflare Turnstile til at blokere automatiseret misbrug på formularer; Turnstile kører en JavaScript-udfordring og kan sætte en kortlivet udfordringscookie, men sporer dig ikke på tværs af sites.",
    en: "We only collect what you provide:\n\n— AI exposure calculator: company name, industry, employee count, country, and your email address.\n— Contact form and private-beta application: name, email, company, role, and the content of your message.\n— AI-Check wiki sample: see the dedicated Google Account Data section below.\n\nWe do not use cookies for advertising, analytics tracking, or cross-site profiling. The site uses Cloudflare Turnstile to block automated abuse on forms; Turnstile runs a JavaScript challenge and may set a short-lived challenge cookie, but does not track you across sites.",
  },

  /* ── Google account data (OAuth verification critical) ──── */

  priv_h_google: { da: "Google-kontodata", en: "Google Account Data" },
  priv_google: {
    da: "Når du forbinder din Google-konto via AI-Check, beder Qorpera om læseadgang til:\n\n— Gmail-beskeder, for at identificere kommunikationsmønstre og tilbagevendende temaer i hvordan du og dit team arbejder.\n— Drive-filer, for at udtrække struktureret information om de dokumenter, du regelmæssigt producerer.\n— Kalenderbegivenheder, for at forstå hvordan din tid er fordelt mellem møder, fokustid og interessenter.\n\nVi bruger Google-data udelukkende til at generere de vidensider, vi sender tilbage til dig. Mere konkret:\n\n— Data læses én gang under analysen og læses aldrig igen.\n— Mønstersyntese udføres af Anthropics Claude-modeller på vores vegne; råt indhold (e-mails, filer) behandles under kørslen og kasseres, når kørslen er færdig.\n— Genererede vidensider og korpus-resuméer gemmes i 90 dage, så du kan læse din rapport igen, og slettes derefter automatisk.\n— OAuth-adgangstokens krypteres med AES-256-GCM, bruges under kørslen og kasseres umiddelbart bagefter.\n— Vi gemmer ikke noget råt Google-indhold efter analysen.\n— Vi bruger ikke dine Google-data til at udvikle, træne eller forbedre generelle AI-modeller.\n— Vi sælger, overdrager eller bruger ikke dine Google-data til reklameformål.\n— Vi tillader ikke mennesker at læse dine Google-data, undtagen når det er nødvendigt for sikkerhedsundersøgelser, for at overholde gældende lovgivning, eller for begrænsede operationer som aggregeret, anonymiseret kvalitetskontrol.\n\nQorperas brug af information modtaget fra Google API’er overholder Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), herunder Limited Use-kravene.",
    en: "When you connect your Google account through AI-Check, Qorpera requests read-only access to:\n\n— Gmail messages, to identify communication patterns and recurring themes in how you and your team work.\n— Drive files, to extract structural information about the documents you regularly produce.\n— Calendar events, to understand how your time is allocated between meetings, focus blocks, and stakeholders.\n\nWe use Google data exclusively to generate the wiki pages we send back to you. Specifically:\n\n— Data is read once during the analysis and never re-read.\n— Pattern synthesis is performed by Anthropic’s Claude models on our behalf; raw content (emails, files) is processed during the run and discarded when the run completes.\n— Generated wiki pages and corpus summaries are retained for 90 days so you can re-read your report, then automatically deleted.\n— OAuth access tokens are encrypted with AES-256-GCM, used during the run, and discarded immediately after.\n— We do not retain any of your raw Google content after the analysis.\n— We do not use your Google data to develop, train, or improve generalised AI models.\n— We do not sell, transfer, or use your Google data for advertising purposes.\n— We do not allow humans to read your Google data, except as necessary for security investigations, to comply with applicable law, or for limited operations like aggregated, anonymised quality monitoring.\n\nQorpera’s use of information received from Google APIs adheres to the Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
  },

  /* ── Storage ──────────────────────────────────────────── */

  priv_h_storage: { da: "Opbevaring og sikkerhed", en: "Storage and Security" },
  priv_storage: {
    da: "Strukturerede data opbevares i Neon Postgres i Frankfurt, Tyskland (EU). Krypteret i hvile med AES-256-GCM. Trafik over netværket går over TLS 1.2+. Vi bruger et lille antal underdatabehandlere (oplistet nedenfor) til at levere tjenesten; vi sælger, udlejer eller deler ikke dine data til andre formål.",
    en: "Structured data is stored in Neon Postgres in Frankfurt, Germany (EU). Encrypted at rest with AES-256-GCM. Network traffic uses TLS 1.2+. We rely on a small number of sub-processors (listed below) to deliver the service; we do not sell, rent, or share your data for any other purpose.",
  },

  /* ── Sub-processors ───────────────────────────────────── */

  priv_h_subprocessors: { da: "Underdatabehandlere", en: "Sub-processors" },
  priv_subprocessors: {
    da: "Vi bruger følgende underdatabehandlere til at drive tjenesten:\n\n— Anthropic (USA): kører Claude-modellerne, der syntetiserer mønstre fra dine data under AI-Check-analysen.\n— Neon (Frankfurt, EU): hoster den krypterede Postgres-database, der opbevarer analyse-tilstand og genererede rapporter.\n— Resend (USA): leverer transaktionelle e-mails (din AI-Check-rapport, kontaktformular-notifikationer) til modtagerindbakker globalt.\n— Vercel (Frankfurt, EU): hoster applikationen og de serverless-funktioner, der håndterer forespørgsler og OAuth-callbacks.\n— Cloudflare: leverer Turnstile-bot-beskyttelsen på vores formularer.\n\nHver underdatabehandler er bundet af en databehandleraftale under GDPR. Væsentlige ændringer i listen afspejles i denne politik.",
    en: "We rely on the following sub-processors to operate the service:\n\n— Anthropic (US): runs the Claude models that synthesise patterns from your data during the AI-Check analysis.\n— Neon (Frankfurt, EU): hosts the encrypted Postgres database that stores analysis state and generated reports.\n— Resend (US): delivers transactional emails (your AI-Check report, contact-form notifications) to recipient inboxes globally.\n— Vercel (Frankfurt, EU): hosts the application and the serverless functions that handle requests and OAuth callbacks.\n— Cloudflare: provides the Turnstile bot-protection challenge on our forms.\n\nEach sub-processor is bound by a data processing agreement under GDPR. Material changes are reflected in this policy.",
  },

  /* ── Retention ────────────────────────────────────────── */

  priv_h_retention: { da: "Opbevaringsperioder", en: "Data Retention" },
  priv_retention: {
    da: "Opbevaringsperioder pr. datakategori:\n\n— AI-eksponeringsanalysens input (virksomhedsnavn, branche, m.v.): op til 12 måneder, brugt til at vedligeholde branchebenchmark. Du kan til enhver tid bede om sletning tidligere.\n— AI-Check (vidensprøve): syntetiserede sider og resuméer gemmes i 90 dage og slettes derefter automatisk. Råt Google-indhold gemmes ikke.\n— Kontaktformular og privat beta-ansøgninger: gemmes indtil du beder os slette dem, eller op til 24 måneder ved manglende opfølgningsaktivitet.\n— Serverlogs: 30 dage til fejlfinding og sikkerhedsundersøgelser, derefter slettet.",
    en: "Retention windows by data category:\n\n— AI exposure calculator inputs (company name, industry, etc.): up to 12 months, used to maintain industry benchmarks. You can ask us to delete sooner.\n— AI-Check wiki sample: synthesised pages and summaries are kept 90 days, then automatically deleted. Raw Google content is not retained.\n— Contact form and private-beta applications: kept until you ask us to delete them, or up to 24 months in the absence of follow-up activity.\n— Server logs: 30 days for debugging and security investigations, then deleted.",
  },

  /* ── Your rights ──────────────────────────────────────── */

  priv_h_rights: { da: "Dine rettigheder", en: "Your Rights" },
  priv_rights: {
    da: "Du har ret til indsigt, berigtigelse, sletning, begrænsning af behandling og dataportabilitet. Du har også ret til at klage til Datatilsynet. Kontakt os på",
    en: "You have the right to access, rectification, deletion, restriction of processing, and data portability. You also have the right to lodge a complaint with the Danish Data Protection Agency (Datatilsynet). Contact us at",
  },
  priv_rights_end: {
    da: "for at udnytte disse rettigheder.",
    en: "to exercise these rights.",
  },

  /* ── Changes ──────────────────────────────────────────── */

  priv_h_changes: { da: "Ændringer i denne politik", en: "Changes to this Policy" },
  priv_changes: {
    da: "Vi kan opdatere denne politik, når tjenesten udvikler sig. Væsentlige ændringer afspejles i “Senest opdateret”-datoen nederst. Fortsat brug af sitet efter en væsentlig ændring udgør accept af den opdaterede politik.",
    en: "We may update this policy as the service evolves. Material changes are reflected in the “Last updated” date at the bottom. Continued use of the site after a material change constitutes acceptance of the updated policy.",
  },

  /* ── Contact ──────────────────────────────────────────── */

  priv_h_contact: { da: "Kontakt", en: "Contact" },
  location: { da: "København, Danmark", en: "Copenhagen, Denmark" },

  priv_updated: {
    da: "Senest opdateret: 25. april 2026",
    en: "Last updated: 25 April 2026",
  },

  /* ═══════════════════════════════════════════════════════════════
     TERMS OF SERVICE
     ═══════════════════════════════════════════════════════════════ */

  terms_title: { da: "Handelsbetingelser", en: "Terms of Service" },

  terms_intro: {
    da: "Disse betingelser (“Betingelserne”) regulerer din adgang til og brug af qorpera.com og de tjenester, vi leverer offentligt fra sitet — herunder AI-eksponeringsanalysen og AI-Check-vidensprøven (“Fri tjenester”) — samt Qorpera-platformen, når og hvis du bliver Kunde på et betalt abonnement (“Platformen”). Ved at bruge sitet eller Platformen accepterer du Betingelserne.",
    en: "These terms (“the Terms”) govern your access to and use of qorpera.com and the services we provide publicly from the site — including the AI exposure calculator and the AI-Check wiki sample (“Free Services”) — as well as the Qorpera platform, if and when you become a paying Customer (“the Platform”). By using the site or the Platform, you accept the Terms.",
  },

  /* (1) Definitions */
  terms_h1: { da: "1. Definitioner", en: "1. Definitions" },
  terms_s1: {
    da: "“Fri tjenester” betegner AI-eksponeringsanalysen og AI-Check-vidensprøven, der er gratis at bruge fra qorpera.com og ikke kræver en konto.\n“Platformen” betegner Qorperas AI-drevne software, der leveres til Kunder på et betalt abonnement, herunder webapplikationer, API’er og integrationspunkter.\n“Kunden” er den juridiske enhed eller person, der opretter en konto på Platformen.\n“Bruger” er enhver person, der tilgår Platformen på vegne af Kunden.",
    en: "“Free Services” means the AI exposure calculator and the AI-Check wiki sample, which are free to use from qorpera.com and do not require an account.\n“The Platform” means Qorpera’s AI-powered software delivered to paying Customers, including web applications, APIs, and integration points.\n“The Customer” is the legal entity or person who creates an account on the Platform.\n“User” is any person who accesses the Platform on behalf of the Customer.",
  },

  /* (2) Acceptable Use */
  terms_h_acceptable: { da: "2. Acceptabel brug", en: "2. Acceptable Use" },
  terms_acceptable: {
    da: "Du må ikke:\n\n— bruge sitet eller tjenesterne på en måde, der overtræder gældende lov, herunder regler om persondata, eksportkontrol og immaterielle rettigheder;\n— forsøge at omgå rate limits, autentificering eller bot-beskyttelse;\n— bruge Fri tjenester til at indlæse eller analysere data, du ikke selv ejer eller har lovlig ret til at læse;\n— prøve at uddrage træningsdata, reverse-engineere modellerne eller bruge output til at træne konkurrerende AI-modeller;\n— overbelaste eller forstyrre tjenesten med automatiserede forespørgsler ud over normale mønstre;\n— udgive dig for at være en anden eller indsende usande oplysninger.\n\nVi forbeholder os retten til at suspendere adgang ved overtrædelser uden varsel.",
    en: "You may not:\n\n— use the site or services in any way that violates applicable law, including rules on personal data, export control, and intellectual property;\n— attempt to bypass rate limits, authentication, or bot protection;\n— use the Free Services to ingest or analyse data you do not own or are not lawfully entitled to read;\n— attempt to extract training data, reverse-engineer the models, or use the output to train competing AI models;\n— overload or disrupt the service with automated requests beyond normal usage patterns;\n— impersonate another person or submit false information.\n\nWe reserve the right to suspend access for violations without notice.",
  },

  /* (3) Account (paid) */
  terms_h2: { da: "3. Konto og adgang (Platformen)", en: "3. Account and Access (Platform)" },
  terms_s2: {
    da: "Dette afsnit gælder Kunder på Platformen. Du er ansvarlig for at holde dine loginoplysninger fortrolige og for al aktivitet, der finder sted under din konto. Du skal straks underrette os, hvis du mistænker uautoriseret adgang. Fri tjenester kræver ingen konto.",
    en: "This section applies to Customers on the Platform. You are responsible for keeping your login credentials confidential and for all activity that occurs under your account. You must notify us immediately if you suspect unauthorised access. Free Services require no account.",
  },

  /* (4) Pricing (paid) */
  terms_h3: { da: "4. Priser og betaling (Platformen)", en: "4. Pricing and Payment (Platform)" },
  terms_s3: {
    da: "Platformen afregnes efter forbrug. Prisen beregnes på baggrund af Kundens faktiske AI-API-tokenforbrug gennem Qorpera. Afhængigt af kontoopsætningen pålægges et tillæg, så den samlede pris typisk udgør 1,5–4× den underliggende API-omkostning. Alle beløb er eksklusive moms, medmindre andet er angivet. Detaljeret forbrugsoversigt er tilgængelig i Platformen. Fri tjenester er gratis at bruge.",
    en: "The Platform is billed based on usage. Pricing is calculated based on the Customer’s actual AI API token consumption through Qorpera. Depending on account configuration, a markup is applied, so the total price typically amounts to 1.5–4× the underlying API cost. All amounts exclude VAT unless otherwise stated. Detailed usage reports are available in the Platform. Free Services are free of charge.",
  },

  /* (5) Customer/User Data */
  terms_h4: { da: "5. Kunde- og brugerdata", en: "5. Customer and User Data" },
  terms_s4_pre: {
    da: "Du beholder fuldt ejerskab over alle data, du uploader til eller forbinder med tjenesten (“Brugerdata”). Vi behandler Brugerdata udelukkende for at levere og forbedre tjenesten, i overensstemmelse med vores",
    en: "You retain full ownership of all data you upload to or connect with the service (“User Data”). We process User Data solely to deliver and improve the service, in accordance with our",
  },
  terms_s4_link: { da: "privatlivspolitik", en: "privacy policy" },

  /* (6) AI-Generated Content */
  terms_h5: { da: "6. AI-genereret indhold", en: "6. AI-Generated Content" },
  terms_s5: {
    da: "Tjenesterne anvender kunstig intelligens til at analysere data og foreslå handlinger. AI-genereret indhold er vejledende og udgør ikke juridisk, økonomisk eller faglig rådgivning. Du er ansvarlig for alle beslutninger truffet på baggrund af tjenestens output.",
    en: "The services use artificial intelligence to analyse data and propose actions. AI-generated content is advisory and does not constitute legal, financial, or professional advice. You are responsible for all decisions made based on the service’s output.",
  },

  /* (7) Availability */
  terms_h6: { da: "7. Tilgængelighed", en: "7. Availability" },
  terms_s6: {
    da: "Fri tjenester leveres som de er, uden tilgængeligheds-SLA. For Platformen tilstræber vi en oppetid på 99,5 %, men garanterer ikke uafbrudt drift. Planlagt vedligeholdelse varsles mindst 48 timer i forvejen. Vi er ikke ansvarlige for nedetid forårsaget af tredjeparter eller force majeure.",
    en: "Free Services are provided as-is, without an availability SLA. For the Platform we aim for 99.5% uptime but do not guarantee uninterrupted service. Planned maintenance is announced at least 48 hours in advance. We are not liable for downtime caused by third parties or force majeure.",
  },

  /* (8) IP */
  terms_h_ip: { da: "8. Immaterielle rettigheder", en: "8. Intellectual Property" },
  terms_ip: {
    da: "Qorpera ejer alle rettigheder, herunder ophavsret og varemærker, til sitet, Platformen, vores modelkonfigurationer, prompts og dokumentation. Du får en begrænset, ikke-eksklusiv ret til at bruge tjenesten til dens tiltænkte formål. AI-genereret output, der er genereret på baggrund af dine Brugerdata, må du frit bruge til egne formål. Du må ikke kopiere, omgå eller skabe afledte værker af selve tjenesten eller dens underliggende systemer.",
    en: "Qorpera owns all rights, including copyright and trademarks, in the site, the Platform, our model configurations, prompts, and documentation. You receive a limited, non-exclusive right to use the service for its intended purpose. AI-generated output produced from your User Data is yours to use freely for your own purposes. You may not copy, circumvent, or create derivative works of the service itself or its underlying systems.",
  },

  /* (9) Liability */
  terms_h7: { da: "9. Ansvarsbegrænsning", en: "9. Limitation of Liability" },
  terms_s7: {
    da: "Qorperas samlede erstatningsansvar er begrænset til det største af (a) det beløb, du har betalt for tjenesten i de 12 måneder, der går forud for kravet, eller (b) 5.000 DKK, hvor (a) er nul (eksempelvis Fri tjenester). Vi er ikke ansvarlige for indirekte tab, herunder driftstab, tabt fortjeneste eller tab af data.",
    en: "Qorpera’s total liability is limited to the greater of (a) the amount you have paid for the service in the 12 months preceding the claim, or (b) 5,000 DKK where (a) is zero (e.g. for Free Services). We are not liable for indirect losses, including loss of operations, lost profits, or loss of data.",
  },

  /* (10) Balance / withdrawal (paid) */
  terms_h8: { da: "10. Saldo og udbetaling (Platformen)", en: "10. Balance and Withdrawal (Platform)" },
  terms_s8: {
    da: "Midler indsat på Kundens konto til AI-API-kald kan til enhver tid trækkes ud, så længe de ikke er forbrugt. Udbetaling sker til den betalingsmetode, der blev brugt ved indbetaling, medmindre andet aftales. Gælder ikke for Fri tjenester.",
    en: "Funds deposited in the Customer’s account for AI API calls can be withdrawn at any time, as long as they have not been consumed. Withdrawal is made to the payment method used for the deposit, unless otherwise agreed. Does not apply to Free Services.",
  },

  /* (11) Termination */
  terms_h9: { da: "11. Opsigelse", en: "11. Termination" },
  terms_s9: {
    da: "Du kan til enhver tid stoppe med at bruge sitet eller tjenesterne. For Platformen: Kunden kan til enhver tid opsige sin konto; ved opsigelse udbetales eventuel ubrugt saldo, og Brugerdata kan eksporteres i op til 30 dage, hvorefter de slettes permanent. Vi kan suspendere eller opsige din adgang ved væsentlige overtrædelser af disse Betingelser.",
    en: "You may stop using the site or services at any time. For the Platform: the Customer may terminate their account at any time; upon termination, any unused balance is refunded, and User Data may be exported for up to 30 days, after which it is permanently deleted. We may suspend or terminate your access for material breaches of these Terms.",
  },

  /* (12) Changes */
  terms_h10: { da: "12. Ændringer af betingelserne", en: "12. Changes to the Terms" },
  terms_s10: {
    da: "Vi kan opdatere disse Betingelser med 30 dages varsel. Fortsat brug af sitet eller tjenesterne efter en ændring udgør accept af de opdaterede Betingelser.",
    en: "We may update these Terms with 30 days’ notice. Continued use of the site or services after a change constitutes acceptance of the updated Terms.",
  },

  /* (13) Governing law */
  terms_h11: { da: "13. Lovvalg og værneting", en: "13. Governing Law and Jurisdiction" },
  terms_s11: {
    da: "Betingelserne er underlagt dansk ret. Eventuelle tvister afgøres ved Københavns Byret.",
    en: "The Terms are governed by Danish law. Any disputes shall be settled by the Copenhagen City Court.",
  },

  terms_h_contact: { da: "Kontakt", en: "Contact" },
  terms_updated: {
    da: "Senest opdateret: 25. april 2026",
    en: "Last updated: 25 April 2026",
  },
};
