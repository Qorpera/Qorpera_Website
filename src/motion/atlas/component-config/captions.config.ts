export type AtlasScreenCaptionConfig = {
  detail: string;
  end: number;
  eyebrow: string;
  id: "customers" | "brief" | "changes";
  start: number;
  title: string;
};

export type AtlasWorkspaceCaptionConfig = {
  end: number;
  id:
    | "workspace-prompt"
    | "customer-data"
    | "strategy-brief"
    | "changelog"
    | "accepted-changes"
    | "linked-package"
    | "final-package";
  start: number;
  text: string;
};

export const atlasCaptionConfig = {
  screenCaptions: [
    {
      detail: "The prompt becomes a ranked customer sheet with triggers, contacts, scores, and outreach angles.",
      end: 548,
      eyebrow: "Generated tab",
      id: "customers",
      start: 504,
      title: "Customer spreadsheet",
    },
    {
      detail: "Atlas turns the same customer data into a structured document the team can edit.",
      end: 730,
      eyebrow: "Generated tab",
      id: "brief",
      start: 686,
      title: "Sales-strategy brief",
    },
    {
      detail: "A chat message creates an auditable changelog before touching the brief.",
      end: 930,
      eyebrow: "Sidepanel edit",
      id: "changes",
      start: 886,
      title: "Propose, review, apply",
    },
  ] satisfies AtlasScreenCaptionConfig[],
  screenTransition: {
    enterFrames: 10,
    exitFrames: 10,
    scaleAmount: 0.015,
  },
  text: {
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
  },
  workspaceCaptions: [
    {
      end: 500,
      id: "workspace-prompt",
      start: 426,
      text: "The prompt becomes a focused workspace, not a loose chat transcript.",
    },
    {
      end: 674,
      id: "customer-data",
      start: 552,
      text: "Customer data is a real spreadsheet tab with triggers, contacts, fit scores, and angles.",
    },
    {
      end: 858,
      id: "strategy-brief",
      start: 734,
      text: "The strategy brief is a document deliverable the sidepanel can edit.",
    },
    {
      end: 1038,
      id: "changelog",
      start: 932,
      text: "Atlas proposes changes in a changelog before applying them to the brief.",
    },
    {
      end: 1144,
      id: "accepted-changes",
      start: 1048,
      text: "Accepted changes land back in the document with an audit trail.",
    },
    {
      end: 1302,
      id: "linked-package",
      start: 1184,
      text: "The customer sheet stays linked to the approved strategy brief.",
    },
    {
      end: 1422,
      id: "final-package",
      start: 1322,
      text: "The workspace ends on the approved package, aligned to the soundtrack.",
    },
  ] satisfies AtlasWorkspaceCaptionConfig[],
  workspaceTransition: {
    enterFrames: 10,
    exitFrames: 12,
    yOffset: 12,
  },
} as const;
