# Qorpera SEO Roadmap

## Current Indexing Priorities

These pages are the core search entry points and should stay indexable:

| Page | Primary query target | Role |
| --- | --- | --- |
| `/` | Qorpera, AI workforce integration | Brand and category homepage |
| `/atlas` | Atlas, Atlas by Qorpera, Qorpera Atlas | Product page for company context |
| `/work` | Work, Work by Qorpera, Qorpera Work | Product page for supervised execution |
| `/ai-workforce-integration` | AI workforce integration | Commercial category page |
| `/company-context-for-ai` | company context for AI, AI company memory | Atlas category page |
| `/supervised-ai-execution` | supervised AI agents, human-in-the-loop AI | Work category page |
| `/ai-check` | AI role analysis, AI transformation calculator | Interactive acquisition page |
| `/use-cases` | AI business operations use cases | Use-case hub |
| `/data-hosting` | AI data hosting, EU AI data hosting | Trust and infrastructure page |
| `/learn/faq` | Qorpera FAQ, Qorpera search | Learn hub and internal-link directory |
| `/blog/Harnesses-for-Knowledge-Work` | AI agent architecture, knowledge work AI | Thought-leadership article |

App subdomains should stay out of search:

| Host | Reason |
| --- | --- |
| `work.qorpera.com` | App/login surface, not a search landing page |
| `atlas.qorpera.com` | App/product surface, not a search landing page |

## Naming Strategy

Use short product names in UI and marketing:

- Atlas
- Work

Use branded disambiguation in SEO metadata and structured data:

- Atlas by Qorpera
- Work by Qorpera
- Qorpera Atlas
- Qorpera Work

This keeps product names marketable while giving Google clear entity context.

## Page Backlog

Build commercial pages before broad blog volume.

| Priority | Page | Search cluster | Intent | Notes |
| --- | --- | --- | --- | --- |
| Done | `/ai-workforce-integration` | AI workforce integration | Category education | Defines the category Qorpera wants to own. |
| P0 | `/ai-business-operations` | AI for business operations, AI operations platform | Commercial category | Bridge homepage messaging into operational examples. |
| Done | `/company-context-for-ai` | company context for AI, AI company memory | Atlas category | Explains why generic AI fails without company context. |
| Done | `/supervised-ai-execution` | supervised AI agents, human-in-the-loop AI | Work category | Explains Work's approval and evidence model. |
| P1 | `/use-cases/sales-operations` | AI for sales operations | Use case | Focus on follow-ups, account prep, drafts. |
| P1 | `/use-cases/customer-operations` | AI customer operations | Use case | Support, account management, customer memory. |
| P1 | `/use-cases/leadership` | AI for management, executive AI assistant | Use case | Decision prep, weekly briefs, operating rhythm. |
| P1 | `/compare/ai-chat-vs-company-ai` | ChatGPT for business vs company AI | Comparison | Position Qorpera against generic chat. |
| P2 | `/security` | secure AI for business | Trust | Consolidate privacy, hosting, approval controls. |
| P2 | `/integrations` | AI integrations for Google Workspace, Microsoft 365 | Feature/category | Create a search home for connectors. |

## Content Rules

- Do not index placeholder articles.
- Do not publish pages without a clear query target and internal link path.
- Every indexable page should have one primary intent, a unique title, a canonical URL, and links to either Atlas, Work, AI Check, or signup.
- Product/app subdomains should send `X-Robots-Tag: noindex, nofollow`.

## Monitoring Cadence

Weekly:

- Run `npm run seo:live`.
- Run `npm run seo:gsc`.
- Check whether priority pages are indexed.
- Pull Search Console impressions, CTR, and average position.
- Add one content or metadata action based on the highest-impression low-CTR query.

Monthly:

- Review page backlog.
- Promote completed articles from `noindex` to indexable.
- Remove stale or thin pages from the sitemap.
