type L = { da: string; en: string };

export const HP: Record<string, L> = {
  // â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  hero_before: {
    en: "Transforming work",
    da: "Transformerer jeres arbejde med ",
  },
  hero_emphasis: {
    en: "with AI",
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

  // Plain-language purpose statement under the hero â€” explicitly written so
  // Google's OAuth reviewer can read what Qorpera is, who it's for, and what
  // it does. Also carries an inline privacy-policy link so the home page has
  // one above the fold.
  hero_purpose_pre: {
    en: "Qorpera is an AI workforce platform for company operations. We connect to your Gmail, Drive, Calendar and other operational tools, and let AI handle day-to-day work â€” drafts, follow-ups, longer projects â€” under your supervision. See our ",
    da: "Qorpera er en AI-arbejdsstyrkeplatform til virksomheders drift. Vi forbinder til jeres Gmail, Drive, Kalender og andre driftsvÃ¦rktÃ¸jer og lader AI hÃ¥ndtere det daglige arbejde â€” udkast, opfÃ¸lgninger, lÃ¦ngere projekter â€” under jeres supervision. LÃ¦s vores ",
  },
  hero_purpose_privacy: {
    en: "Privacy Policy",
    da: "Privatlivspolitik",
  },
  hero_purpose_after: {
    en: " for how we handle your data.",
    da: " for at se hvordan vi hÃ¥ndterer jeres data.",
  },

  // â”€â”€ Section 1 â€” what it feels like â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // Product visuals
  visuals_cloud_label: {
    en: "Cloud",
    da: "Cloud",
  },
  visuals_cloud_title: {
    en: "The company context layer",
    da: "Virksomhedens kontekstlag",
  },
  visuals_cloud_body: {
    en: "Qorpera Cloud gives AI the company context it needs before it drafts, compares, or proposes work.",
    da: "Qorpera Cloud giver AI den virksomhedskontekst, den skal bruge, før den skriver, sammenligner eller foreslår arbejde.",
  },
  visuals_cloud_link: {
    en: "See Cloud",
    da: "Se Cloud",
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
    da: "Work omsÃƒÂ¦tter situationer til forberedte udkast, evidens og godkendelser, fÃƒÂ¸r noget nÃƒÂ¥r omverdenen.",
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
    da: "En kunde sender en vanskelig e-mail kl. 23. En kollega har brug for hjÃ¦lp med en rapport. En Ã¦ndring i kalenderen rykker fredagens mÃ¸de frem. Mens du sover, ser Qorpera det ske. Og fordi den ved, du ikke venter ved tastaturet, tager den sig god tid.",
  },
  sec2_p2: {
    en: "",
    da: "Den lÃ¦ser, hvordan du har skrevet til denne slags kunde fÃ¸r, hvordan de sÃ¦dvanlige succeskriterier for den slags rapport ser ud, og hvilken forberedelse fredagens mÃ¸de ville krÃ¦ve. Den overvejer flere mÃ¥der at svare pÃ¥, forkaster dem, der lyder forkert, og vÃ¦lger den, der passer til din tone og situationens nuance. Hvor den er i tvivl, siger den det.",
  },
  sec2_p3: {
    en: "In the morning, you open your workspace. The situations are laid out clearly â€” what happened, why it matters, what Qorpera thinks you should do, and why. A draft sits below it, waiting for review. You read, perhaps adjust a sentence, approve, and move on.",
    da: "Om morgenen Ã¥bner du dit arbejdsrum. Situationen er lagt tydeligt frem â€” hvad der skete, hvorfor det betyder noget, hvad Qorpera mener, du bÃ¸r gÃ¸re, og hvorfor. Et udkast ligger under det, klar til gennemgang. Du lÃ¦ser, justerer mÃ¥ske en sÃ¦tning, godkender, og gÃ¥r videre.",
  },
  sec2_close: {
    en: "You wake up to drafts, not tasks.",
    da: "Du vÃ¥gner op til udkast, ikke opgaver.",
  },
  sec2_link: {
    en: "See the platform",
    da: "Se platformen",
  },

  // â”€â”€ Section 2 â€” what you actually need â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  sec3_title: {
    en: "The AI you want takes its time.",
    da: "Den AI, du vil have, tager sig god tid.",
  },
  sec3_p1: {
    en: "The AI you want is the one that reads everything relevant before it writes. That considers several drafts and picks the best one. That flags where it's uncertain rather than papering over it. This kind of AI costs a little more to run per decision â€” and a lot less when you add up the mistakes it doesn't make.",
    da: "Den AI, du vil have, er den, der lÃ¦ser alt relevant, fÃ¸r den skriver. Der overvejer flere udkast og vÃ¦lger det bedste. Der markerer, hvor den er i tvivl i stedet for at skjule det. Den slags AI koster lidt mere at kÃ¸re pr. beslutning â€” og langt mindre, nÃ¥r du lÃ¦gger de fejl sammen, den undgÃ¥r.",
  },
  sec3_close: {
    en: "Thinking is cheaper than being wrong.",
    da: "At tÃ¦nke er billigere end at tage fejl.",
  },
  sec3_link: {
    en: "Read the architecture",
    da: "LÃ¦s arkitekturen",
  },

  // â”€â”€ AI-Tjek (rendered inline as a sub-hero) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  sec4_sub: {
    en: "We've built a *free* AI exposure analysis. Find out how much your work changes with AI. Five minutes, no sign-up. You'll get *real examples* of how AI handles your *actual work*.",
    da: "Vi har bygget en *gratis* AI-eksponeringsanalyse. Find ud af, hvor meget dit arbejde Ã¦ndrer sig med AI. Fem minutter, ingen oprettelse. Du fÃ¥r *konkrete eksempler* pÃ¥, hvordan AI hÃ¥ndterer dit *faktiske arbejde*.",
  },
  sec4_link: {
    en: "Run the check",
    da: "KÃ¸r analysen",
  },

  // â”€â”€ Closing â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  close_title: {
    en: "Qorpera is in private beta.",
    da: "Qorpera er i lukket beta.",
  },
  close_link: {
    en: "Get early access",
    da: "FÃ¥ tidlig adgang",
  },
};
