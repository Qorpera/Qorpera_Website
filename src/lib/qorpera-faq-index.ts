export type FaqCategory =
  | "Products"
  | "AI adoption"
  | "Company context"
  | "Execution"
  | "Security"
  | "Use cases"
  | "Learn";

export interface QorperaFaqEntry {
  question: string;
  answer: string;
  href: string;
  linkLabel: string;
  category: FaqCategory;
  keywords: string[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  "Products",
  "AI adoption",
  "Company context",
  "Execution",
  "Security",
  "Use cases",
  "Learn",
];

export const QORPERA_FAQ_INDEX: QorperaFaqEntry[] = [
  {
    question: "What is Qorpera?",
    answer:
      "Qorpera helps companies integrate AI into daily work by combining company context, supervised execution, and practical workflows for employees.",
    href: "/",
    linkLabel: "Qorpera homepage",
    category: "Products",
    keywords: ["qorpera", "platform", "ai workforce", "business ai"],
  },
  {
    question: "What is Atlas?",
    answer:
      "Atlas is the company context layer. It gives AI access to the private business knowledge, documents, customers, people, and operating history it needs to be useful.",
    href: "/atlas",
    linkLabel: "Explore Atlas",
    category: "Products",
    keywords: ["atlas", "company memory", "knowledge", "context"],
  },
  {
    question: "What is Work?",
    answer:
      "Work is the supervised execution layer. It lets AI prepare drafts, proposals, follow-ups, and actions while keeping people in control of approval.",
    href: "/work",
    linkLabel: "Explore Work",
    category: "Products",
    keywords: ["work", "execution", "approval", "operations"],
  },
  {
    question: "How do Atlas and Work fit together?",
    answer:
      "Atlas gives AI company context. Work uses that context to propose and complete operational work with human approval.",
    href: "/ai-workforce-integration",
    linkLabel: "Read about AI workforce integration",
    category: "AI adoption",
    keywords: ["atlas", "work", "integration", "ai workforce"],
  },
  {
    question: "What is AI workforce integration?",
    answer:
      "AI workforce integration connects company memory, daily tools, permissions, and approval flows so AI can support real operational work instead of staying in a separate chat tool.",
    href: "/ai-workforce-integration",
    linkLabel: "AI workforce integration",
    category: "AI adoption",
    keywords: ["ai workforce integration", "ai adoption", "workflow", "operations"],
  },
  {
    question: "Where should a company start with AI adoption?",
    answer:
      "Start by identifying which roles and workflows are most exposed to AI, then build the context and supervision model needed for safe operational use.",
    href: "/ai-check",
    linkLabel: "Run the AI check",
    category: "AI adoption",
    keywords: ["ai analysis", "ai check", "roles", "adoption"],
  },
  {
    question: "Why does AI need company context?",
    answer:
      "Generic AI does not know your customers, documents, commitments, internal language, or recent decisions. Company context makes outputs specific and usable.",
    href: "/company-context-for-ai",
    linkLabel: "Company context for AI",
    category: "Company context",
    keywords: ["company context", "company memory", "private knowledge", "ai context"],
  },
  {
    question: "Is company context the same as document search?",
    answer:
      "Document search is one input. Company context is broader: it connects documents with customers, roles, operating history, system data, and how the company works.",
    href: "/company-context-for-ai",
    linkLabel: "Understand company context",
    category: "Company context",
    keywords: ["documents", "search", "context", "knowledge base"],
  },
  {
    question: "What is supervised AI execution?",
    answer:
      "Supervised AI execution means AI can draft, propose, and prepare actions, while humans approve, adjust, or reject before the work is completed.",
    href: "/supervised-ai-execution",
    linkLabel: "Supervised AI execution",
    category: "Execution",
    keywords: ["supervised ai", "human in the loop", "approval", "agents"],
  },
  {
    question: "How is supervised execution different from autonomous agents?",
    answer:
      "Autonomous agents prioritize independent action. Supervised execution prioritizes controlled action with evidence, approval, permissions, and a visible decision record.",
    href: "/supervised-ai-execution",
    linkLabel: "Compare execution models",
    category: "Execution",
    keywords: ["autonomous agents", "supervised agents", "approval", "control"],
  },
  {
    question: "Can Qorpera help sales, support, finance, and operations teams?",
    answer:
      "Yes. Qorpera is designed for repeated operational work such as follow-ups, account preparation, issue handling, reporting, and internal coordination.",
    href: "/use-cases",
    linkLabel: "See use cases",
    category: "Use cases",
    keywords: ["sales", "support", "finance", "operations", "use cases"],
  },
  {
    question: "What does an AI workflow look like in practice?",
    answer:
      "Qorpera detects a situation from connected systems, prepares the relevant context, drafts proposed actions, and asks the responsible person to approve or adjust.",
    href: "/use-cases",
    linkLabel: "Browse practical examples",
    category: "Use cases",
    keywords: ["workflow", "example", "proposal", "approval"],
  },
  {
    question: "Where is Qorpera data hosted?",
    answer:
      "The data and hosting page explains how Qorpera separates operational products from infrastructure services and handles customer data.",
    href: "/data-hosting",
    linkLabel: "Data and hosting",
    category: "Security",
    keywords: ["data hosting", "security", "privacy", "infrastructure"],
  },
  {
    question: "Should Work and Atlas app subdomains appear in Google?",
    answer:
      "No. App and login surfaces are intentionally kept out of search. Public marketing pages point users to Atlas and Work instead.",
    href: "/data-hosting",
    linkLabel: "Review trust and hosting",
    category: "Security",
    keywords: ["indexing", "robots", "app", "login", "security"],
  },
  {
    question: "How can I learn how Atlas works?",
    answer:
      "The tutorials walk through Atlas from prepared Danish company profiles to added knowledge and operational AI work.",
    href: "/learn/tutorials",
    linkLabel: "Open tutorials",
    category: "Learn",
    keywords: ["tutorials", "learn", "atlas", "guide"],
  },
  {
    question: "Where can I read Qorpera research and long-form thinking?",
    answer:
      "Research and blog pages cover Qorpera's thinking on AI work, company memory, supervised execution, and knowledge-work architecture.",
    href: "/research",
    linkLabel: "Read research",
    category: "Learn",
    keywords: ["research", "blog", "articles", "knowledge work"],
  },
  {
    question: "Where can I read the knowledge-work AI article?",
    answer:
      "The Harnesses for Knowledge Work article explains Qorpera's view of AI systems for real knowledge work.",
    href: "/blog/Harnesses-for-Knowledge-Work",
    linkLabel: "Read the article",
    category: "Learn",
    keywords: ["harnesses", "knowledge work", "article", "ai systems"],
  },
  {
    question: "How do I get access to Qorpera?",
    answer:
      "Qorpera is currently positioned around private beta access. The signup page lets you choose the product path that fits your needs.",
    href: "/signup",
    linkLabel: "Join private beta",
    category: "Products",
    keywords: ["signup", "beta", "access", "try qorpera"],
  },
];
