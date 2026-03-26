# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (localhost:3000)
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint (eslint-config-next with core-web-vitals + typescript)
```

No test runner is configured.

## Architecture

**Qorpera Website** — a bilingual (Danish/English) Next.js 16 marketing site built around an AI exposure calculator. Deployed on Vercel (standalone output mode).

### Stack

- Next.js 16 App Router, React 19, TypeScript (strict)
- Tailwind CSS 4 via PostCSS, Framer Motion for animations
- Resend for transactional email, jsPDF for PDF generation
- Anthropic Claude Haiku 4.5 for AI-generated narrative text
- JSON file storage (`/data/calculator-leads.json`) — no database

### Key Areas

**AI Exposure Calculator** (`src/app/ai-check/`): The core feature. Multi-step form where users configure company info, build a team with roles (72 roles, 14 industry templates), select AI tools, and get an exposure report. Calculator logic and all UI live in `calculator.tsx`. Role definitions, industry templates, countries, currencies, and all UI strings are in `src/lib/calculator-data.ts`. Reports can be exported as PDF (jsPDF) or emailed via Resend.

**API Routes** (`src/app/api/`):
- `contact/` — Contact form → sends notification email via Resend
- `calculator-lead/` — Stores lead data to JSON file + sends report email
- `generate-narrative/` — Calls Anthropic API (Claude Haiku) to produce a ~200-word AI exposure narrative

**Internationalization**: Custom React Context (`src/lib/lang-context.tsx`) with `LangProvider` and `useLang()` hook. No i18n library. All translatable strings use `type L = { da: string; en: string }`. Browser language auto-detected on first visit, persisted in localStorage (`qorpera-lang`). Translation data is co-located per page in `src/lib/*-i18n.ts` files, with shared strings in `shared-i18n.ts`.

**Page Pattern**: Each route has a `page.tsx` (server component with metadata) and a `client.tsx` ("use client" component with the actual UI). The calculator is an exception — it uses `page.tsx` + `calculator.tsx`.

**Shell Components**: `operator-shell.tsx` provides the header/nav with language toggle and CTAs. `marketing-shell.tsx` wraps nav + footer. `marketing-footer.tsx` is the site footer.

### Environment Variables

Required for full functionality:
- `RESEND_API_KEY` — Resend email service
- `EMAIL_FROM` — Sender address (e.g., `Qorpera <noreply@qorpera.com>`)
- `ANTHROPIC_API_KEY` — Claude API for narrative generation
- `NEXT_PUBLIC_APP_URL` — Public URL (e.g., `http://localhost:3000`)

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

### Security

Security headers are configured in `next.config.ts` (CSP, HSTS with preload, X-Frame-Options: DENY). `robots.ts` blocks `/api/` and admin routes from crawlers.
