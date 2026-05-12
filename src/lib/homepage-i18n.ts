type L = { da: string; en: string };

export const HP: Record<string, L> = {
  // ── Hero ──────────────────────────────────────────────────────────────
  hero_before: {
    en: "Transforming your work with ",
    da: "Transformerer jeres arbejde med ",
  },
  hero_emphasis: {
    en: "AI",
    da: "AI",
  },
  hero_after: {
    en: "",
    da: "",
  },
  hero_down: {
    en: "See how it works",
    da: "Se hvordan det fungerer",
  },

  // Plain-language purpose statement under the hero — explicitly written so
  // Google's OAuth reviewer can read what Qorpera is, who it's for, and what
  // it does. Also carries an inline privacy-policy link so the home page has
  // one above the fold.
  hero_purpose_pre: {
    en: "Qorpera is an AI workforce platform for company operations. We connect to your Gmail, Drive, Calendar and other operational tools, and let AI handle day-to-day work — drafts, follow-ups, longer projects — under your supervision. See our ",
    da: "Qorpera er en AI-arbejdsstyrkeplatform til virksomheders drift. Vi forbinder til jeres Gmail, Drive, Kalender og andre driftsværktøjer og lader AI håndtere det daglige arbejde — udkast, opfølgninger, længere projekter — under jeres supervision. Læs vores ",
  },
  hero_purpose_privacy: {
    en: "Privacy Policy",
    da: "Privatlivspolitik",
  },
  hero_purpose_after: {
    en: " for how we handle your data.",
    da: " for at se hvordan vi håndterer jeres data.",
  },

  // ── Section 1 — what it feels like ────────────────────────────────────
  // Product visuals
  visuals_atlas_label: {
    en: "Atlas",
    da: "Atlas",
  },
  visuals_atlas_title: {
    en: "The company context layer",
    da: "Virksomhedens kontekstlag",
  },
  visuals_atlas_body: {
    en: "Atlas gives AI the customers, documents, people, and operating memory it needs before work begins.",
    da: "Atlas giver AI de kunder, dokumenter, mennesker og den driftshukommelse, den skal bruge, fÃ¸r arbejdet begynder.",
  },
  visuals_atlas_link: {
    en: "See Atlas",
    da: "Se Atlas",
  },
  visuals_work_label: {
    en: "Work",
    da: "Work",
  },
  visuals_work_title: {
    en: "The supervised execution surface",
    da: "Fladen til superviseret eksekvering",
  },
  visuals_work_body: {
    en: "Work turns situations into prepared drafts, evidence, and approvals before anything reaches the outside world.",
    da: "Work omsÃ¦tter situationer til forberedte udkast, evidens og godkendelser, fÃ¸r noget nÃ¥r omverdenen.",
  },
  visuals_work_link: {
    en: "See Work",
    da: "Se Work",
  },

  sec2_title: {
    en: "Tomorrow's work, drafted overnight.",
    da: "Morgendagens arbejde, udarbejdet mens du sov.",
  },
  sec2_p1: {
    en: "A customer sends a difficult email at 11pm. A colleague needs help on a report. A change in schedule moves Friday's meeting up. While you sleep, Qorpera sees it happen. And because it knows you're not waiting at the keyboard, it takes its time.",
    da: "En kunde sender en vanskelig e-mail kl. 23. En kollega har brug for hjælp med en rapport. En ændring i kalenderen rykker fredagens møde frem. Mens du sover, ser Qorpera det ske. Og fordi den ved, du ikke venter ved tastaturet, tager den sig god tid.",
  },
  sec2_p2: {
    en: "It reads how you've written to this kind of customer before, what usual success criteria for that kind of report looks like, and what preparation Friday's meeting would require. It considers several ways to respond, discards the ones that sound off, and picks the one that fits your voice and the nuance of the situation. Where it isn't sure, it says so.",
    da: "Den læser, hvordan du har skrevet til denne slags kunde før, hvordan de sædvanlige succeskriterier for den slags rapport ser ud, og hvilken forberedelse fredagens møde ville kræve. Den overvejer flere måder at svare på, forkaster dem, der lyder forkert, og vælger den, der passer til din tone og situationens nuance. Hvor den er i tvivl, siger den det.",
  },
  sec2_p3: {
    en: "In the morning, you open your workspace. The situation is laid out clearly — what happened, why it matters, what Qorpera thinks you should do, and why. A draft sits below it, waiting for review. You read, perhaps adjust a sentence, approve, and move on.",
    da: "Om morgenen åbner du dit arbejdsrum. Situationen er lagt tydeligt frem — hvad der skete, hvorfor det betyder noget, hvad Qorpera mener, du bør gøre, og hvorfor. Et udkast ligger under det, klar til gennemgang. Du læser, justerer måske en sætning, godkender, og går videre.",
  },
  sec2_close: {
    en: "You wake up to drafts, not tasks.",
    da: "Du vågner op til udkast, ikke opgaver.",
  },
  sec2_link: {
    en: "Read the architecture",
    da: "Læs arkitekturen",
  },

  // ── Section 2 — what you actually need ────────────────────────────────
  sec3_title: {
    en: "The AI you want takes its time.",
    da: "Den AI, du vil have, tager sig god tid.",
  },
  sec3_p1: {
    en: "The AI you want is the one that reads everything relevant before it writes. That considers several drafts and picks the best one. That flags where it's uncertain rather than papering over it. This kind of AI costs a little more to run per decision — and a lot less when you add up the mistakes it doesn't make.",
    da: "Den AI, du vil have, er den, der læser alt relevant, før den skriver. Der overvejer flere udkast og vælger det bedste. Der markerer, hvor den er i tvivl i stedet for at skjule det. Den slags AI koster lidt mere at køre pr. beslutning — og langt mindre, når du lægger de fejl sammen, den undgår.",
  },
  sec3_close: {
    en: "Thinking is cheaper than being wrong.",
    da: "At tænke er billigere end at tage fejl.",
  },
  sec3_link: {
    en: "See the platform",
    da: "Se platformen",
  },

  // ── AI-Tjek (rendered inline as a sub-hero) ──────────────────────────
  sec4_sub: {
    en: "We've built a *free* AI exposure analysis. Find out how much your work changes with AI. Five minutes, no sign-up. You'll get *real examples* of how AI handles your *actual work*.",
    da: "Vi har bygget en *gratis* AI-eksponeringsanalyse. Find ud af, hvor meget dit arbejde ændrer sig med AI. Fem minutter, ingen oprettelse. Du får *konkrete eksempler* på, hvordan AI håndterer dit *faktiske arbejde*.",
  },
  sec4_link: {
    en: "Run the check",
    da: "Kør analysen",
  },

  // ── Closing ──────────────────────────────────────────────────────────
  close_title: {
    en: "Qorpera is in private beta.",
    da: "Qorpera er i lukket beta.",
  },
  close_link: {
    en: "Get early access",
    da: "Få tidlig adgang",
  },
};
