# SEO, AEO, GEO & Cloudflare Agent-Ready Implementation

## 1. Technical & On-Page SEO

- **Metadata API (`app/layout.tsx` & route `page.tsx`):**
  - Configured `metadataBase` via `NEXT_PUBLIC_SITE_URL` (`config/site.ts`), route-specific `<title>` and `<meta name="description">`, canonical URLs (`alternates.canonical`), Open Graph metadata, Twitter/X `summary_large_image` cards, `robots` directives, and optional `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
- **Static Site Generation (SSG):** All 5 primary routes (`/`, `/resume`, `/portfolio`, `/insights`, `/contact`) and `/_not-found` pre-render to static HTML at build time, ensuring all bio, experience, project, and contact copy is readable without JavaScript execution.
- **Sitemap & Robots:** `app/sitemap.ts` outputs `/sitemap.xml` for all 5 routes; `app/robots.txt/route.ts` outputs RFC 9309 directives.

## 2. Schema.org Structured Data (AEO & GEO)

Implemented in `lib/structured-data.ts` and injected safely via `components/layout/JsonLd.tsx`:
- **Global (`app/layout.tsx`):** `WebSite` + `Person` (with `jobTitle`, `worksFor`, `alumniOf`, `hasCredential`, `knowsAbout`, `sameAs`, `address`).
- **About (`/`):** `ProfilePage` + `BreadcrumbList`.
- **Resume (`/resume`):** `WebPage` + `Role` / `EducationalOccupationalCredential` list + `BreadcrumbList`.
- **Portfolio (`/portfolio`):** `CollectionPage` + `ItemList` of `SoftwareApplication` entries for all 11 projects + `BreadcrumbList`.
- **Insights (`/insights`):** `CollectionPage` + `ItemList` of `TechArticle` entries for all 6 notes + `BreadcrumbList`.
- **Contact (`/contact`):** `ContactPage` + `BreadcrumbList`.

## 3. Cloudflare "Is It Agent Ready?" Standards

Implemented across `proxy.ts`, `app/robots.txt/route.ts`, `app/llms*.txt`, `app/api/*`, and `next.config.ts` rewrites:

| Category | Standard / Endpoint | Implementation |
|---|---|---|
| Discoverability | `/robots.txt` | RFC 9309 + Sitemap reference (`app/robots.txt/route.ts`) |
| Discoverability | `/sitemap.xml` | Dynamic XML sitemap (`app/sitemap.ts`) |
| Discoverability | `Link` Response Headers | RFC 8288 / RFC 9727 `Link` headers on HTML routes (`proxy.ts`) |
| Bot Access Control | AI Bot Rules | Explicit `Allow: /` blocks for `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`, `Amazonbot` |
| Bot Access Control | Content Signals | `Content-Signal: ai-train=yes, search=yes, ai-input=yes` in `robots.txt` |
| Content Accessibility | `/llms.txt` & `/llms-full.txt` | UTF-8 `text/plain` llmstxt.org summaries generated directly from `data/*.ts` |
| Content Accessibility | Markdown Content Negotiation | `proxy.ts` inspects `Accept: text/markdown` q-values and returns `Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`, `x-markdown-tokens`, and `agent:` YAML front-matter |
| Content Accessibility | Search for Agents | `GET /.well-known/search?q={query}` returns ranked `text/markdown` results with `Accept-Query: q` and `# Search results for: "<query>"`, advertised in HTML `<meta name="agent:*">` tags and Markdown front-matter |
| Protocol Discovery | `/.well-known/mcp/server-card.json` | SEP-1649 MCP Server Card pointing to live Streamable HTTP server at `POST /mcp` (`search_portfolio`, `get_profile`, `get_projects`, `get_resume`, `get_insights`, plus `portfolio://*` resources) |
| Protocol Discovery | `/.well-known/api-catalog` | RFC 9727 `application/linkset+json` catalog linking `/api/profile`, `/api/markdown`, `/.well-known/search`, `/mcp`, `/api/openapi.json`, and `/api/health` |
| Protocol Discovery | `/.well-known/agent-skills/index.json` | Agent Skills Discovery RFC v0.2.0 manifest with verified SHA-256 `digest` for `/.well-known/agent-skills/portfolio-overview/SKILL.md` |
| Protocol Discovery | `/.well-known/ai-catalog.json` | ARD v1.0 capability manifest with `Access-Control-Allow-Origin: *` |
| Protocol Discovery | WebMCP (`document.modelContext`) | [WebMcpProvider.tsx](file:///Users/macmini/Desktop/Aqueel/Portfolio/components/layout/WebMcpProvider.tsx) registers `search_portfolio`, `navigate_section`, `get_profile`, and `get_projects` with `AbortSignal` cleanup; [ContactView.tsx](file:///Users/macmini/Desktop/Aqueel/Portfolio/components/sections/ContactView.tsx) exposes `toolname`, `tooldescription`, and `toolparamdescription` declaratively |
| Protocol Discovery | `/.well-known/poppy.json` | Personal Agent Protocol (draft `0.1`) website-only discovery manifest (`protocol_version`, `organization`, `web: {}`) dynamically matching the requested domain without unbacked `auth` stubs |

> **Scope Note:** OAuth/Auth discovery (`oauth-discovery`, `auth.md`) and commerce protocols (`x402`, `ucp`, `mpp`, `acp`) were intentionally omitted because this portfolio has no authenticated endpoints or payment checkout APIs.
