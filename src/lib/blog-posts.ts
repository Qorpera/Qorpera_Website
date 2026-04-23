export type BlogPost = {
  slug: string;
  /** Display headline (h1 on the post page) */
  title: string;
  /** SEO <title> — can differ from the h1 to front-load keywords */
  titleSeo: string;
  kicker: string;
  deck: string;
  /** Human-readable date shown on the page, e.g. "Apr 22, 2026" */
  publishedOn: string;
  /** ISO date for <time datetime> and sitemap lastModified */
  publishedIso: string;
  readingTime: string;
  /** Meta description — 150–160 chars */
  description: string;
  keywords: string[];
  /** True when the post is an unpublished placeholder. Listed below
   *  published posts in the index, shows "Coming soon" as the date. */
  comingSoon?: boolean;
};

export const POSTS: BlogPost[] = [
  {
    slug: "the-language-tax",
    title: "The Language Tax",
    titleSeo: "The Language Tax — Why English Prompts Produce Smarter AI Outputs",
    kicker: "Research",
    deck: "Every frontier model is measurably smarter in English. The teams who default to different languages pay a tax. This article explores why that is, and how you can minimize the intelligence loss on important tasks.",
    publishedOn: "Apr 23, 2026",
    publishedIso: "2026-04-23",
    readingTime: "9 min read",
    description:
      "Frontier AI models reason more sharply in English than in any other language. Why the gap exists, what it costs non-English teams, and how to close it.",
    keywords: [
      "multilingual LLM",
      "English bias in AI",
      "AI for non-English teams",
      "LLM language performance",
      "prompting in English",
      "language gap AI",
      "AI translation quality",
    ],
    comingSoon: true,
  },
  {
    slug: "Harnesses-for-Knowledge-Work",
    title: "Harnesses for Knowledge Work",
    titleSeo: "Harnesses for Knowledge Work — Architecture Beyond Chat and Code",
    kicker: "Engineering",
    deck: "The harness conversation of 2026 has been all about coding. Knowledge Work is next.",
    publishedOn: "Apr 22, 2026",
    publishedIso: "2026-04-22",
    readingTime: "11 min read",
    description:
      "The first principle of a knowledge-work harness: the user isn’t watching. Here’s what that permission unlocks — and what it demands of the architecture.",
    keywords: [
      "AI agent architecture",
      "knowledge work AI",
      "async AI agents",
      "AI agent memory",
      "LLM harness",
      "agentic AI",
      "context engineering",
    ],
  },
  {
    slug: "working-with-ai",
    title: "Working With AI",
    titleSeo: "Working With AI — How Knowledge Workers Actually Spend Their Day",
    kicker: "Employee Impact",
    deck: "What changes for the knowledge worker when an AI harness handles detection, context, and first drafts.",
    publishedOn: "Mar 18, 2026",
    publishedIso: "2026-03-18",
    readingTime: "9 min read",
    description:
      "A day in the life with an AI harness in the loop — what gets delegated, what stays human, and how the role of the operator shifts.",
    keywords: [
      "AI and employees",
      "human-AI collaboration",
      "knowledge worker AI",
      "AI operator",
      "future of work",
    ],
    comingSoon: true,
  },
  {
    slug: "economics-of-ai-supervised-enterprises",
    title: "Economics of AI-supervised enterprises",
    titleSeo: "Economics of AI-supervised enterprises — Unit Economics of an AI Harness",
    kicker: "Economic Research",
    deck: "Where the marginal cost of a decision goes when the model drafts and a human approves.",
    publishedOn: "Feb 11, 2026",
    publishedIso: "2026-02-11",
    readingTime: "13 min read",
    description:
      "An accounting of where time and money go in AI-supervised knowledge work — compute, review, escalation, and the curves that shape when delegation pays off.",
    keywords: [
      "AI unit economics",
      "cost of AI agents",
      "human-in-the-loop economics",
      "AI supervision",
      "AI ROI",
    ],
    comingSoon: true,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
