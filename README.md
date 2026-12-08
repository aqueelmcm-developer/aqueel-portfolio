# Aqueel Ahmed — Personal Portfolio

Production Next.js (App Router, React 19, TypeScript) portfolio for **Aqueel Ahmed**, Senior Mobile Application Developer specializing in Flutter, Native iOS (Swift/SwiftUI/UIKit), Native Android, Generative AI, and On-Device ML.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, Static Site Generation + Proxy)
- **UI Library:** React `19.3.1` with TypeScript `5.9.3` (`strict: true`)
- **Icons:** `lucide-react`
- **Typography:** `Manrope` via `next/font/google`
- **Media:** `next/image` (AVIF/WebP optimization for raster assets)
- **SEO & Agent Readiness:** Native Next.js Metadata API, Schema.org JSON-LD, `sitemap.xml`, `robots.txt` (AI rules + Content Signals), `/llms.txt`, `/llms-full.txt`, Markdown content negotiation (`Accept: text/markdown`), RFC 8288/9727 `Link` headers & API Catalog, Agent Skills Discovery (`/.well-known/agent-skills/index.json`), and ARD manifest (`/.well-known/ai-catalog.json`).

## Project Structure (Root-Level, No `src/`)

```text
Portfolio/
├── app/                   # Next.js App Router pages, layouts, API & well-known routes
├── components/            # Layout, slide-over drawers, and page section components
├── config/                # Site URL and route metadata configuration
├── data/                  # Portfolio content modules (profile, about, resume, projects, insights)
├── docs/                  # Migration audit, plan, SEO/AEO/GEO, performance, testing & deployment docs
├── hooks/                 # Custom React hooks (WCAG 2.2 AA dialog focus & keyboard handling)
├── lib/                   # Structured data, Markdown generator, image metadata & agent-skills helpers
├── public/                # Static images, credentials SVGs, insights SVGs, resume PDFs & favicon
├── styles/                # Design tokens (CSS custom properties)
├── proxy.ts               # Next.js 16 Proxy for Markdown negotiation & Agent discovery Link headers
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── .env.example
```

## Local Development

1. Copy `.env.example` to `.env.local` if you want to override the canonical site URL or search verification codes:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Validation & Production Build

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # next build
npm run start       # next start
```

## Documentation

- [docs/PROJECT_AUDIT.md](./docs/PROJECT_AUDIT.md)
- [docs/MIGRATION_PLAN.md](./docs/MIGRATION_PLAN.md)
- [docs/MIGRATION_REPORT.md](./docs/MIGRATION_REPORT.md)
- [docs/SEO_AEO_GEO.md](./docs/SEO_AEO_GEO.md)
- [docs/PERFORMANCE_REPORT.md](./docs/PERFORMANCE_REPORT.md)
- [docs/TESTING_REPORT.md](./docs/TESTING_REPORT.md)
- [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md)
