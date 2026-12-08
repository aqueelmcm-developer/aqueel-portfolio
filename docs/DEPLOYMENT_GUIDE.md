# Vercel Deployment, SEO Verification & Rollback Guide

## 1. Local Development & Production Verification

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Validate TypeScript, ESLint, and production build
npm run typecheck
npm run lint
npm run build
npm run start
```

## 2. Deploying to Vercel (Private GitHub Repository)

1. Push the `feature/migrate-nextjs` branch (or merge it into `main` once reviewed) to your private GitHub repository:
   ```bash
   git push -u origin feature/migrate-nextjs
   ```
2. Sign in to [vercel.com](https://vercel.com), click **Add New → Project**, and import your private GitHub repository (`Portfolio`).
3. Keep Vercel's native Next.js defaults:
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `.next` (default)
   - **Node.js Version:** `22.x` or `24.x` (supported LTS in Project Settings → General)
4. Configure **Environment Variables** in Vercel Project Settings → Environment Variables (for Production & Preview):
   - `NEXT_PUBLIC_SITE_URL` = `https://your-production-domain.com` (do not include a trailing slash)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = *(optional Google Search Console verification token)*
   - `NEXT_PUBLIC_BING_SITE_VERIFICATION` = *(optional Bing Webmaster Tools verification token)*
5. Deploy and verify the Preview Deployment before promoting or merging to `main`.

## 3. Connecting a Custom Domain

1. In Vercel Project Settings → **Domains**, add your custom domain (e.g., `aqueelahmed.dev` and `www.aqueelahmed.dev`).
2. Update DNS records at your registrar as instructed by Vercel (`A` record or `CNAME`).
3. Set `NEXT_PUBLIC_SITE_URL` to your canonical domain (e.g., `https://aqueelahmed.dev`) and trigger a **Redeploy** so `sitemap.xml`, `robots.txt`, `llms.txt`, JSON-LD, and canonical tags use your custom domain.

## 4. Google Search Console & Production SEO Verification

1. Open [Google Search Console](https://search.google.com/search-console) and add your domain property.
2. Verify ownership via DNS TXT record or via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
3. Submit your sitemap URL: `https://your-production-domain.com/sitemap.xml`.
4. Verify live endpoints after deployment:
   - `curl -I https://your-production-domain.com/` (confirm `200`, `Link` headers, CSP, and security headers)
   - `curl -H "Accept: text/markdown" https://your-production-domain.com/` (confirm `Content-Type: text/markdown` and `x-markdown-tokens`)
   - `https://your-production-domain.com/robots.txt`
   - `https://your-production-domain.com/sitemap.xml`
   - `https://your-production-domain.com/llms.txt`
   - `https://your-production-domain.com/.well-known/agent-skills/index.json`
   - Scan your production URL at [https://isitagentready.com/](https://isitagentready.com/).

## 5. Rollback Instructions

The original Vite implementation remains intact on the `main` branch (`2b24482`):
- To roll back locally before merging:
  ```bash
  git checkout main
  ```
- To roll back a Vercel deployment after merging, use **Vercel Dashboard → Deployments → Promote Previous Deployment** (or revert the merge commit on `main`).
