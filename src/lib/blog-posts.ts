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
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
