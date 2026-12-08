# Migration Plan — Vite + TypeScript to Next.js 16 (App Router)

## 1. Approved Decisions

- **Root-Level Structure (No `src/` Folder):** Place `app/`, `components/`, `config/`, `data/`, `hooks/`, `lib/`, `styles/`, `public/`, `docs/`, and `proxy.ts` directly at the repository root.
- **Multi-Route App Router with Persistent vCard Shell:** Map the 5 SPA tabs to static App Router pages (`/`, `/resume`, `/portfolio`, `/insights`, `/contact`) inside a shared `app/layout.tsx` preserving the exact split-pane `Sidebar` + `Navbar` design and instant client navigation via `next/link`.
- **Cloudflare "Is It Agent Ready?" Compliance:** Implement applicable agent readiness standards (`robots.txt` AI bot rules + `Content-Signal`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, Markdown content negotiation via Next.js 16 `proxy.ts`, RFC 8288/9727 `Link` headers, `/api/profile`, `/api/openapi.json`, `/.well-known/api-catalog`, `/.well-known/agent-skills/index.json`, and `/.well-known/ai-catalog.json`).

## 2. Target Package & Tooling Versions

- `next@16.5.1`
- `react@19.3.1` & `react-dom@19.3.1`
- `eslint-config-next@16.5.1`, `eslint@^9.39.5`
- `typescript@5.9.3`, `@types/react`, `@types/react-dom`, `@types/node`
- `@playwright/test` for visual regression and E2E verification

## 3. Execution Phases

1. Install Next.js 16, React 19.3.1, ESLint flat config, and Playwright while capturing Vite baseline PNG screenshots.
2. Configure `next.config.ts` (security headers, image formats, `.well-known` rewrites), `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, and `.env.example`.
3. Migrate CSS tokens (`styles/tokens.css`), global styles (`app/globals.css`), and data modules (`data/*.ts`) with zero content changes.
4. Build Server Components by default (`app/layout.tsx`, all route `page.tsx`, `ResumeView`, static parts of `AboutView` and `InsightsView`) and isolate `'use client'` boundaries (`Sidebar`, `Navbar`, `AvatarModal`, drawers, `CredentialsCarousel`, `PortfolioView`, `InsightsListInteractive`, `ContactView`).
5. Optimize fonts (`next/font/google` Manrope) and images (`next/image` with exact intrinsic dimensions).
6. Implement SEO, AEO, GEO, JSON-LD, WCAG 2.2 AA dialog focus management, and Cloudflare Agent-Ready endpoints.
7. Run `typecheck`, `lint`, `build`, Web Vitals checks, E2E workflows, and Playwright pixel comparison against Vite baselines.
8. Remove obsolete Vite dependencies (`vite`, `@vitejs/plugin-react`) and files (`src/`, `index.html`, `vite.config.ts`, `dist/`) after parity verification.
