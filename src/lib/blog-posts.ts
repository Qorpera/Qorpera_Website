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
};

export const POSTS: BlogPost[] = [
  {
    slug: "llm-agent-architecture",
    title: "Harnesses for Business Applications",
    titleSeo: "Harnesses for Business Applications",
    kicker: "Engineering",
    deck: "Frontier models are the cortex. Qorpera is the body.",
    publishedOn: "Apr 22, 2026",
    publishedIso: "2026-04-22",
    readingTime: "12 min read",
    description:
      "How Qorpera wraps frontier LLMs in a business-grade harness — memory, skills, protocols, and the six cross-cutting capabilities that make an AI agent reliable.",
    keywords: [
      "LLM agent architecture",
      "AI agent memory",
      "context engineering",
      "agentic AI",
      "closed-world reasoning",
      "LLM harness",
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
