# Commercial SEO Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add three indexable commercial SEO landing pages for Qorpera's core market category, Atlas category, and Work category.

**Architecture:** Use one reusable server-rendered page component backed by typed content data, then expose three App Router pages with route-specific metadata. Add sitemap, live-check, footer/internal-link, and metadata test coverage so the pages are discoverable and monitored.

**Tech Stack:** Next.js App Router, TypeScript, Vitest, Vercel.

---

### Task 1: Test The SEO Contract

**Files:**
- Modify: `src/app/__tests__/crawl-metadata.test.ts`

- [ ] Add imports for metadata from `/ai-workforce-integration`, `/company-context-for-ai`, and `/supervised-ai-execution`.
- [ ] Add assertions that sitemap includes all three URLs.
- [ ] Add assertions that each page has a unique absolute title and self-canonical.
- [ ] Run `npm test` and confirm the suite fails because the pages are not implemented yet.

### Task 2: Implement Shared Landing Page System

**Files:**
- Create: `src/lib/commercial-seo-pages.ts`
- Create: `src/components/commercial-seo-page.tsx`
- Create: `src/app/ai-workforce-integration/page.tsx`
- Create: `src/app/company-context-for-ai/page.tsx`
- Create: `src/app/supervised-ai-execution/page.tsx`

- [ ] Add typed content for each page: slug, title, description, kicker, hero copy, sections, product links, FAQ, and JSON-LD name.
- [ ] Build a server component that renders the content with existing Qorpera typography, restrained layout, internal links, and CTA.
- [ ] Add route files that export metadata and render the shared component.

### Task 3: Wire Discovery And Monitoring

**Files:**
- Modify: `src/app/sitemap.ts`
- Modify: `src/components/marketing-footer.tsx`
- Modify: `scripts/seo-live-check.mjs`
- Modify: `docs/seo-roadmap.md`

- [ ] Add the three URLs to the sitemap with monthly frequency and commercial priority.
- [ ] Add footer links under Learn so crawlers and users can reach the pages.
- [ ] Add the URLs to `seo:live` indexable path checks.
- [ ] Mark these P0 pages as built in the roadmap.

### Task 4: Verify And Deploy

**Commands:**
- `npm test`
- `npm run lint`
- `npm run build`
- `npm run seo:live`
- `npx vercel@53.2.0 deploy --prod --yes --scope qorpera-production`
- `npm run seo:live`
- `npm run seo:gsc -- --submit-sitemap https://qorpera.com/sitemap.xml`

- [ ] Fix any failing verification output before deployment.
- [ ] Confirm live pages respond, are not noindexed, have self-canonicals, and appear in the sitemap.
