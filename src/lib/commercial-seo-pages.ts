export type CommercialSeoPageSlug =
  | "ai-workforce-integration"
  | "company-context-for-ai"
  | "supervised-ai-execution";

export interface CommercialSeoPageContent {
  slug: CommercialSeoPageSlug;
  title: string;
  metaTitle: string;
  description: string;
  kicker: string;
  eyebrow: string;
  hero: string;
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  proofPoints: Array<{ label: string; value: string }>;
  sections: Array<{
    kicker: string;
    title: string;
    body: string;
    points: string[];
  }>;
  productLinks: Array<{
    href: string;
    label: string;
    title: string;
    body: string;
  }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const COMMERCIAL_SEO_PAGES: Record<CommercialSeoPageSlug, CommercialSeoPageContent> = {
  "ai-workforce-integration": {
    slug: "ai-workforce-integration",
    title: "AI workforce integration",
    metaTitle: "AI workforce integration | Qorpera",
    description:
      "AI workforce integration connects company context, human approval, and daily operations so AI can work inside the business instead of sitting beside it.",
    kicker: "Category",
    eyebrow: "AI should become part of work, not another tool to manage.",
    hero:
      "Most companies already have access to capable AI. The missing layer is integration: company memory, operating context, permissions, approvals, and a practical way for employees to delegate real work.",
    primaryCta: { href: "/ai-check", label: "Run the AI check" },
    secondaryCta: { href: "/signup", label: "Join private beta" },
    proofPoints: [
      { label: "Context", value: "Company knowledge before generic answers" },
      { label: "Control", value: "Human approval before execution" },
      { label: "Adoption", value: "AI embedded in daily workflows" },
    ],
    sections: [
      {
        kicker: "Problem",
        title: "AI adoption stalls when tools stay outside the workflow",
        body:
          "Chatbots are useful, but they usually do not know the company's customers, files, policies, systems, or current priorities. Employees still have to translate business context into prompts and then move the output back into the work.",
        points: [
          "Knowledge remains scattered across documents, meetings, systems, and people.",
          "AI output still has to be checked, rewritten, copied, and routed manually.",
          "Leaders get activity, but not a reliable operating model for AI inside teams.",
        ],
      },
      {
        kicker: "Model",
        title: "Integration means memory plus supervised execution",
        body:
          "Qorpera treats AI workforce integration as two connected layers. Atlas gives AI the company context it needs. Work lets AI propose and execute operational tasks with evidence, approval, and clear ownership.",
        points: [
          "Build a private company context layer that AI can reference.",
          "Turn signals from business systems into proposed work.",
          "Keep people in control of approvals, edits, and final decisions.",
        ],
      },
      {
        kicker: "Outcome",
        title: "The goal is not more AI usage. It is less manual coordination.",
        body:
          "A useful AI workforce removes the repetitive coordination work around decisions: preparing context, drafting follow-ups, checking dependencies, and turning approved decisions into action.",
        points: [
          "Employees spend less time preparing AI and more time making judgment calls.",
          "Managers can see what AI proposed, what changed, and who approved it.",
          "Operations become easier to scale without losing control.",
        ],
      },
    ],
    productLinks: [
      {
        href: "/atlas",
        label: "Atlas",
        title: "Company context for AI",
        body: "Create the private company memory layer that makes AI specific to your business.",
      },
      {
        href: "/work",
        label: "Work",
        title: "Supervised execution",
        body: "Let AI draft, propose, and act with human approval and evidence.",
      },
    ],
    faqs: [
      {
        question: "What is AI workforce integration?",
        answer:
          "AI workforce integration is the process of connecting AI to company context, people, tools, and approval flows so it can support real operational work instead of acting as a separate chat tool.",
      },
      {
        question: "How is this different from buying an AI chatbot?",
        answer:
          "A chatbot answers prompts. An integrated AI workforce understands company context, detects work from business signals, prepares outputs, and routes actions through human approval.",
      },
      {
        question: "Where should a company start?",
        answer:
          "Start by mapping which roles and workflows are most exposed to AI, then build the context and approval model needed before letting AI handle operational work.",
      },
    ],
  },
  "company-context-for-ai": {
    slug: "company-context-for-ai",
    title: "Company context for AI",
    metaTitle: "Company context for AI | Atlas by Qorpera",
    description:
      "Company context for AI gives models the private business knowledge, documents, customer history, and operating memory they need to produce useful work.",
    kicker: "Atlas category",
    eyebrow: "Generic AI becomes useful only when it understands the business.",
    hero:
      "A model can be intelligent and still be useless inside a company if it does not know the company's customers, language, documents, processes, commitments, and recent decisions.",
    primaryCta: { href: "/atlas", label: "Explore Atlas" },
    secondaryCta: { href: "/ai-check", label: "Run the AI check" },
    proofPoints: [
      { label: "Memory", value: "Documents, decisions, customers, and history" },
      { label: "Specificity", value: "Company language instead of generic advice" },
      { label: "Foundation", value: "The context layer for operational AI" },
    ],
    sections: [
      {
        kicker: "Problem",
        title: "AI without company memory creates generic work",
        body:
          "Employees can paste context into a prompt, but that does not scale. The important knowledge is distributed across systems, customer threads, internal documents, and people's heads.",
        points: [
          "Answers are detached from the company's real operating history.",
          "Employees repeat context in every prompt and every handoff.",
          "Sensitive context is hard to manage when work happens in scattered tools.",
        ],
      },
      {
        kicker: "Layer",
        title: "A company context layer makes AI business-specific",
        body:
          "Atlas is built to organize the company knowledge AI needs before it can help with real work. It gives AI a grounded view of the business instead of relying on generic model knowledge.",
        points: [
          "Connect documents, customers, people, policies, and operating history.",
          "Create a stable memory layer that can support multiple AI workflows.",
          "Keep context private and structured enough to be useful.",
        ],
      },
      {
        kicker: "Use",
        title: "Context turns AI from assistant into operator support",
        body:
          "Once AI understands the company, it can prepare better briefs, drafts, follow-ups, comparisons, and recommendations. That context then becomes the foundation for supervised execution in Work.",
        points: [
          "Customer and account work starts with relevant history already available.",
          "Operations teams get drafts that match company language and process.",
          "Leaders can use AI against internal reality, not generic benchmarks.",
        ],
      },
    ],
    productLinks: [
      {
        href: "/atlas",
        label: "Atlas",
        title: "Build company memory",
        body: "Give AI the private company context it needs before it acts.",
      },
      {
        href: "/supervised-ai-execution",
        label: "Next layer",
        title: "Move from context to execution",
        body: "Use company context to support controlled AI action in operations.",
      },
    ],
    faqs: [
      {
        question: "What is company context for AI?",
        answer:
          "Company context for AI is the private operating knowledge a model needs to produce business-specific work, including documents, customer history, policies, people, tools, and decisions.",
      },
      {
        question: "Why is company context important?",
        answer:
          "Without company context, AI tends to produce generic recommendations. Context makes AI outputs specific, auditable, and easier for employees to trust.",
      },
      {
        question: "Is company context the same as file search?",
        answer:
          "File search is one input. Company context is broader: it connects documents with customers, roles, operating history, system data, and the way the company actually works.",
      },
    ],
  },
  "supervised-ai-execution": {
    slug: "supervised-ai-execution",
    title: "Supervised AI execution",
    metaTitle: "Supervised AI execution | Work by Qorpera",
    description:
      "Supervised AI execution lets AI draft, propose, and complete operational work with evidence, approval, and human control built into the workflow.",
    kicker: "Work category",
    eyebrow: "AI should act only when the business can see, edit, and approve it.",
    hero:
      "The next step after AI assistance is AI execution. But execution inside a company needs supervision: clear proposals, evidence, permissions, approval flows, and a record of what changed.",
    primaryCta: { href: "/work", label: "Explore Work" },
    secondaryCta: { href: "/signup", label: "Join private beta" },
    proofPoints: [
      { label: "Proposal", value: "AI prepares the work before action" },
      { label: "Approval", value: "Humans decide what gets sent or changed" },
      { label: "Record", value: "Evidence and audit trail stay visible" },
    ],
    sections: [
      {
        kicker: "Risk",
        title: "Autonomous action is not the first operating model most teams need",
        body:
          "Business work contains judgment, exceptions, customer nuance, and accountability. Letting AI act without supervision creates risk. Keeping AI trapped in chat leaves value on the table.",
        points: [
          "Teams need speed without losing control over customer-facing actions.",
          "Managers need to know why AI suggested a task or draft.",
          "Sensitive operations need a record of approvals and changes.",
        ],
      },
      {
        kicker: "Workflow",
        title: "Supervised execution creates a practical middle layer",
        body:
          "Work lets AI prepare operational outputs and proposed actions, then gives people the controls to approve, adjust, reject, and understand the source evidence.",
        points: [
          "AI detects work from signals across connected tools.",
          "Drafts and actions are presented with context before anything is finalized.",
          "Approvals keep ownership with the responsible person or team.",
        ],
      },
      {
        kicker: "Result",
        title: "The business gets leverage without pretending judgment disappeared",
        body:
          "Supervised AI execution is designed for companies that want AI to do more than advise, but still need accountability, auditability, and human judgment in the loop.",
        points: [
          "Repetitive drafts, follow-ups, and updates move faster.",
          "Employees review decisions instead of starting every task from scratch.",
          "Leaders can introduce AI execution gradually, workflow by workflow.",
        ],
      },
    ],
    productLinks: [
      {
        href: "/work",
        label: "Work",
        title: "Execute with approval",
        body: "Turn business signals into proposed work that people can review and approve.",
      },
      {
        href: "/company-context-for-ai",
        label: "Foundation",
        title: "Start with company context",
        body: "Supervised execution works best when AI understands the business first.",
      },
    ],
    faqs: [
      {
        question: "What is supervised AI execution?",
        answer:
          "Supervised AI execution is an operating model where AI drafts, proposes, and prepares actions, while people approve, edit, or reject before the work is completed.",
      },
      {
        question: "How is it different from autonomous agents?",
        answer:
          "Autonomous agents prioritize independent action. Supervised execution prioritizes controlled action: evidence, approval, permissions, and a visible record of decisions.",
      },
      {
        question: "Which teams benefit from supervised execution?",
        answer:
          "Teams with repeatable operational work benefit first, especially sales operations, customer operations, leadership support, finance coordination, and internal project work.",
      },
    ],
  },
};

export function getCommercialSeoPage(slug: CommercialSeoPageSlug) {
  return COMMERCIAL_SEO_PAGES[slug];
}
