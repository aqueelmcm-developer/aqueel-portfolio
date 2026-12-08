# Performance Optimization Report

## 1. Implemented Optimizations

- **Static Site Generation (SSG):** Every portfolio page (`/`, `/resume`, `/portfolio`, `/insights`, `/contact`, `/_not-found`) and static discovery endpoint (`/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/api/profile`, `/api/openapi.json`, `/.well-known/*`) compiles at build time as static output (`○ (Static)`).
- **Minimal Client JavaScript Boundaries:** `app/layout.tsx`, all route `page.tsx` files, `ResumeView`, and static sections of `AboutView` and `InsightsView` remain Server Components; `'use client'` is scoped to interactive leaves (`Sidebar`, `Navbar`, `AvatarModal`, drawers, `CredentialsCarousel`, `PortfolioView`, `InsightsListInteractive`, `ContactView`).
- **Font Self-Hosting (`next/font/google`):** `Manrope` (`300–800`) is fetched at build time, self-hosted from `'self'`, and bound via `--font-manrope` with `display: 'swap'`, eliminating third-party font stylesheet round-trips and layout shifts.
- **Image Optimization (`next/image`):**
  - Raster PNG/JPG assets use `next/image` with AVIF/WebP negotiation (`next.config.ts`), exact intrinsic dimensions (`lib/image-meta.ts`), and responsive `sizes`.
  - Above-the-fold portrait (`aqueel-avatar.jpg`) and top portfolio cards use `priority` for fast LCP.
  - Tiny local `.svg` illustrations use `unoptimized` and `loading="eager"` to avoid SVG proxy overhead and prevent off-screen blanking on mobile captures.
- **On-Demand Map Embed:** The OpenStreetMap `iframe` in `ContactView` stays deferred until the user clicks `"Load interactive map"`.

## 2. Measured Local Production Web Vitals (`http://localhost:3001`)

Measured via headless Chrome + Playwright `PerformanceObserver` at `1440×900` against `next start -p 3001`:

| Route | TTFB | FCP | LCP | CLS | Modal Click Latency | Requests | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | 3 ms | 60 ms | 556 ms | 0 | 53 ms | 32 | 29 KB |
| `/resume` | 2 ms | 32 ms | 548 ms | 0 | 64 ms | 28 | 29 KB |
| `/portfolio` | 2 ms | 56 ms | 560 ms | 0 | 64 ms | 44 | 63 KB |
| `/insights` | 2 ms | 36 ms | 552 ms | 0 | 52 ms | 34 | 29 KB |
| `/contact` | 2 ms | 28 ms | 44 ms | 0 | 47 ms | 29 | 29 KB |

- **Measurement Limitations:** Lighthouse CLI (`lighthouse`) was not installed locally, so Lighthouse 0–100 composite scores were not run and are not claimed; real Chrome `PerformanceObserver` Core Web Vitals (TTFB, FCP, LCP, CLS) and interaction latency were measured directly instead. Production CDN latency on Vercel will reflect real edge network timing.
