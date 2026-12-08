# Phase 1 — Existing Project Audit

## 1. Repository & Toolchain Baseline

- **Branch at audit:** `feature/migrate-nextjs` (clean working tree branched from `main` at `2b24482`)
- **Runtime:** Node `v26.13.0`, npm `11.20.0`
- **Original Stack:** Vite `^6.3.5` (v6.4.6), `@vitejs/plugin-react` `^4.4.1`, React `^19.1.0`, React DOM `^19.1.0`, TypeScript `^5.8.3`, `lucide-react` `^0.511.0`
- **Original Vite Build (`tsc -b && vite build`):** Passed in `648ms` producing `dist/index.html` (`1.02 kB`), `dist/assets/index-DoJaIhMZ.css` (`26.51 kB`), and `dist/assets/index-BdPzDxNw.js` (`282.77 kB`, gzip `85.68 kB`).

## 2. Original Architecture & Content Inventory

- **Entry & Shell:** `index.html` loaded `Manrope` from Google Fonts and mounted `src/main.tsx` → `src/App.tsx`.
- **Navigation Model:** Client-only `useState<TabId>('about')` tab switching across 5 sections (`About`, `Resume`, `Portfolio`, `Insights`, `Contact`), updating `document.title` in `useEffect`. No `react-router`, no `import.meta.env`, and no backend API calls.
- **Persistent Sidebar (`src/components/Sidebar.tsx`):** Sticky `330px` left card on `>=1250px`, collapsible accordion `<1250px`, grayscale portrait (`1080×1440` `aqueel-avatar.jpg`) opening `AvatarModal`, email, phone, location, and 4 social links.
- **5 Content Tabs:**
  - `AboutTab.tsx`: 2 bio paragraphs, 4 service cards (`2×2` grid), 16 skill chips, 4 credential cards carousel opening `CertificateDrawer`, and 3 AI assistant prompt links (`ChatGPT`, `Claude`, `Grok`).
  - `ResumeTab.tsx`: 4 education/certification timeline entries, 3 experience timeline entries (`Noorisys Technologies Pvt. Ltd.`), and Download CV PDF link (`/resume/Aqueel_Ahmed_Modern_Resume.pdf`).
  - `PortfolioTab.tsx`: 5 category filters (inline tabs `>=768px`, dropdown `<768px`), 11 projects paginated 6 per page, 3-phone-slot gallery strips, opening `ProjectDrawer`.
  - `InsightsTab.tsx`: 6 engineering articles with SVG covers opening `InsightDrawer`.
  - `ContactTab.tsx`: Static `map-preview.svg` with lazy OpenStreetMap `iframe` toggle, Google Maps link, and validated `mailto:` contact form.
- **Styling:** `src/styles/tokens.css` and `src/styles/global.css` (1,775 lines of custom CSS; dark-only theme; CSS transitions and `@keyframes fadeIn`; `@media (prefers-reduced-motion: reduce)`).

## 3. Baseline Browser Verification & Identified Gaps

Live Chrome inspection across `1440×900`, `768×1024`, and `390×844` confirmed `0` console errors and `106` HTTP `200`/`304` requests, while identifying the following gaps to address during migration:

1. **SEO / Crawlability:** Single-URL SPA (`/` only) rendered only the active tab in HTML; missing route URLs, canonical tags, Open Graph/Twitter metadata, `sitemap.xml`, `robots.txt`, `not-found` handling, and Schema.org JSON-LD.
2. **Agent Readiness:** No `llms.txt`, `llms-full.txt`, Markdown content negotiation (`Accept: text/markdown`), AI bot rules / Content Signals, RFC 8288 `Link` headers, API catalog, Agent Skills discovery, or ARD manifest.
3. **Accessibility:** Modal/drawer dialogs handled `Escape` and backdrop clicks, but lacked focus entry, Tab focus trapping, focus restoration on close, body scroll lock, and `aria-live` status updates; `AboutTab` also used `<h2>` after `<h3>` sections for `"Still curious? Ask AI about my work"`.
4. **Repository Hygiene:** Missing `.gitignore` and `.env.example`.
