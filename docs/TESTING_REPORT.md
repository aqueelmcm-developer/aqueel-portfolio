# Testing & Visual Regression Report

## 1. Static & Build Validation

Executed against the migrated Next.js `16.5.1` workspace:
- `npm run typecheck` (`tsc --noEmit`): **Passed** (`0` errors)
- `npm run lint` (`eslint .` with `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`): **Passed** (`0` errors, `0` warnings)
- `npm run build` (`next build` with Turbopack): **Passed** (`19/19` static/dynamic routes compiled cleanly)

## 2. HTTP, SEO & Cloudflare Agent-Ready Verification

Verified against `next start -p 3001`:
- All 5 primary routes (`/`, `/resume`, `/portfolio`, `/insights`, `/contact`) return HTTP `200`, `text/html`, canonical `<link>`, Schema.org `application/ld+json`, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`), and RFC 8288/9727 `Link` discovery headers.
- Unmatched route (`/this-route-does-not-exist-404`) returns HTTP `404`.
- `Accept: text/markdown` content negotiation verified on all 5 routes:
  - `/` (`896` tokens), `/resume` (`644` tokens), `/portfolio` (`1263` tokens), `/insights` (`953` tokens), `/contact` (`177` tokens), with `Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`, and `x-markdown-tokens`.
- Discovery & API endpoints verified HTTP `200`: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/.well-known/api-catalog`, `/.well-known/ai-catalog.json`, `/api/profile`, `/api/health`, `/api/openapi.json`, and `/.well-known/agent-skills/index.json` (with SHA-256 digest matching `/.well-known/agent-skills/portfolio-overview/SKILL.md`).

## 3. Functional & Responsive Testing (Google Chrome via Playwright)

- **Responsive Breakpoints (`0` horizontal overflow, `0` console/page errors across all 5 routes):**
  - `320px`, `375px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`
- **Interactive Workflows Tested:**
  - `AvatarModal` open, `Escape` close, and focus restoration
  - `CertificateDrawer` open/close on About
  - `Navbar` navigation across `/`, `/resume`, `/portfolio`, `/insights`, `/contact`
  - `PortfolioView` category filtering (`All`, `Healthcare`, mobile `FinTech` dropdown), pagination (`1 / 2` → `2 / 2`), and `ProjectDrawer` screenshot gallery switching (`Show screen 2`)
  - `InsightsView` card click → `InsightDrawer` open/close
  - `ContactView` form empty-submission validation error feedback
  - `Sidebar` mobile `"Show Contacts"` / `"Hide Contacts"` accordion toggle

## 4. Visual Regression Comparison (Vite Baseline vs. Next.js)

Full-page screenshots captured in headless Google Chrome across `1440×900`, `768×1024`, and `390×844` (`deviceScaleFactor: 2`) for all 5 views (`15` pairs):

| Capture | Vite Dimensions | Next.js Dimensions | Height Delta | Pixel Diff |
|---|---|---|---:|---:|
| `desktop-1440-about.png` | `1440×1592` | `1440×1592` | `0px` | `2.08%` |
| `desktop-1440-resume.png` | `1440×1650` | `1440×1650` | `0px` | `1.762%` |
| `desktop-1440-portfolio.png` | `1440×1027` | `1440×1027` | `0px` | `2.902%` |
| `desktop-1440-insights.png` | `1440×1220` | `1440×1220` | `0px` | `2.119%` |
| `desktop-1440-contact.png` | `1440×960` | `1440×960` | `0px` | `0.14%` |
| `tablet-768-about.png` | `768×2255` | `768×2255` | `0px` | `1.206%` |
| `tablet-768-resume.png` | `768×2040` | `768×2040` | `0px` | `1.08%` |
| `tablet-768-portfolio.png` | `768×1678` | `768×1678` | `0px` | `4.353%` |
| `tablet-768-insights.png` | `768×1571` | `768×1571` | `0px` | `1.27%` |
| `tablet-768-contact.png` | `768×1206` | `768×1206` | `0px` | `0.662%` |
| `mobile-390-about.png` | `780×4784` | `780×4784` | `0px` | `1.678%` |
| `mobile-390-resume.png` | `780×4442` | `780×4442` | `0px` | `1.162%` |
| `mobile-390-portfolio.png` | `780×5266` | `780×5266` | `0px` | `4.105%` |
| `mobile-390-insights.png` | `780×5266` | `780×5266` | `0px` | `0.755%` |
| `mobile-390-contact.png` | `780×2104` | `780×2104` | `0px` | `5.815%` |

*(Minor pixel differences are due to `next/image` WebP/AVIF resampling on screenshots and translucent `backdrop-filter` navbar compositing over scrolled content; every viewport and page matched exact width and height with `Δh = 0px`.)*

## 5. Testing Scope & Limitations

- Automated browser checks ran in **Google Chrome** on macOS via Playwright. **Safari (WebKit)**, **Mozilla Firefox (Gecko)**, and **Microsoft Edge** were not separately executed in this local pass.
- In `Next.js` local build environments without internet access, `next build` requires network connectivity for `next/font/google` to fetch `Manrope`.
