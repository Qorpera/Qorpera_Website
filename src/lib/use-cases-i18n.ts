type L = { da: string; en: string };

export const UC: Record<string, L> = {
  // Step names
  step_signal:       { da: "Signal",        en: "Signal" },
  step_situation:    { da: "Situation",      en: "Situation" },
  step_handling:     { da: "Handling",       en: "Action" },
  step_resultat:     { da: "Resultat",       en: "Result" },
  step_signaler:     { da: "Signaler",       en: "Signals" },
  step_raesonnement: { da: "R\u00e6sonnement", en: "Reasoning" },
  step_forslag:      { da: "Forslag",        en: "Proposal" },
  step_udfort:       { da: "Udf\u00f8rt",    en: "Executed" },
  step_laering:      { da: "L\u00e6ring",    en: "Learning" },

  // Action type labels
  action_email:    { da: "E-mail",     en: "Email" },
  action_slack:    { da: "Slack",      en: "Slack" },
  action_document: { da: "Dokument",   en: "Document" },
  action_calendar: { da: "Kalender",   en: "Calendar" },
  action_jira:     { da: "Jira",       en: "Jira" },
  action_order:    { da: "Bestilling", en: "Order" },

  // UI labels
  new_situation:   { da: "Ny situation",                        en: "New situation" },
  proposal_badge:  { da: "Forslag",                             en: "Proposal" },
  actions_via:     { da: "handlinger udf\u00f8rt via Qorpera",  en: "actions executed via Qorpera" },
  awaiting:        { da: "Afventer godkendelse",                en: "Awaiting approval" },
  approve_all:     { da: "Godkend alle",                        en: "Approve all" },
  approve:         { da: "Godkend",                             en: "Approve" },
  adjust:          { da: "Tilpas",                              en: "Adjust" },
  reject:          { da: "Afvis",                               en: "Reject" },

  // Trust gradient labels
  trust_observe:   { da: "Observ\u00e9r",  en: "Observe" },
  trust_propose:   { da: "Foresl\u00e5",   en: "Propose" },
  trust_execute:   { da: "Udf\u00f8r",     en: "Execute" },
  trust_dev:       { da: "Tillidsudvikling", en: "Trust development" },
};
