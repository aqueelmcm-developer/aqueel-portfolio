# Portfolio Implementation Plan

## 1. Objective & Fidelity Strategy

Build **Aqueel Ahmed's** personal developer portfolio matching the exact visual language, split-pane vCard SPA layout, responsive breakpoints, typography (`Manrope`), color/gradient token system (`#121212` / `#1e1e1f` / `#ffdb70`), card patterns, modals/drawers, and micro-interactions of the reference design—populated exclusively with Aqueel's verified resume content, photograph, credentials, and mobile/AI projects.

---

## 2. Tech Stack & Tooling

- **Framework:** Vite + React + TypeScript (clean, fast SPA matching the single-page tab-switching architecture without SSR overhead)
- **Styling:** Custom CSS with CSS Custom Properties mirroring `reference/DESIGN_TOKENS.md` (`src/styles/tokens.css`, `src/styles/global.css`, modular component CSS) + Google Fonts `Manrope` (`300..800`)
- **Icons:** `lucide-react` for clean line UI icons + custom inline brand SVGs for technical stack chips and AI assistant links
- **Runtime Available:** Node `v26.13.0`, npm `11.20.0` (verified in workspace)

---

## 3. Content Mapping (From `reference/Aqueel_Ahmed_Modern_Resume.pdf`)

### Identity & Sidebar (`src/data/profile.ts`)
- **Name:** `Aqueel Ahmed`
- **Role Badge:** `Senior Mobile & AI Developer` (or `Senior Mobile Application Developer`)
- **Portrait:** `reference/aqueel_mcm.jpg` -> copied to `public/images/aqueel-avatar.jpg` (styled in `.avatar-box` with monochrome/neutral contrast treatment matching the reference, clickable for lightbox modal)
- **Contact Items:**
  - **Email:** `aqueelmcm@gmail.com` (`mailto:aqueelmcm@gmail.com`)
  - **Phone:** `+91 8149399138` (`tel:+918149399138`)
  - **Location:** `Pune / Malegaon, India`
  - **Local Time:** Live `Asia/Kolkata` clock (`HH:mm (UTC+05:30)`)
- **Social Links:** Configured via `src/data/profile.ts` (GitHub, LinkedIn, Email, etc. — placeholders clearly flagged until user supplies exact profile URLs)

### Tab 1: `About` (`src/components/tabs/AboutTab.tsx`)
- **Bio (2 paragraphs):** 10+ years of experience (since April 2016) architecting, developing, and deploying 9+ live commercial iOS, Android, and Cross-Platform Flutter applications plus Generative AI / On-Device ML mobile solutions across Healthcare, FinTech, E-Commerce, Travel/OTA, and Social domains.
- **`What I'm Doing` (2×2 Service Grid):**
  1. `Cross-Platform Mobile Apps` — Flutter & Dart apps with Clean Architecture, BLoC, Provider, and MVVM.
  2. `Native iOS & Android` — Production Swift, SwiftUI, UIKit, Objective-C, and Java / Android SDK engineering.
  3. `AI & On-Device ML` — OpenAI & Gemini LLM workflows, chatbots, Core ML, Google ML Kit, and TensorFlow Lite.
  4. `Payments, Cloud & QA` — Stripe SDK, Google Play Services Wallet, REST APIs, Firebase, APNs/FCM, and ISTQB QA.
- **`Skills` (Pill Chips):**
  - `Flutter`, `Dart`, `Swift`, `SwiftUI`, `Objective-C`, `Java`, `Android SDK`, `OpenAI / Gemini`, `Core ML`, `ML Kit`, `Firebase`, `Stripe`, `Xcode`, `Android Studio`, `Git`
- **`Certifications & Credentials` (Horizontal Carousel + Slide-Over Detail Drawer):**
  - Generated crisp bespoke SVG credential cards (no third-party copyrighted images) for Aqueel's verified credentials and degrees:
    1. `ISTQB Certified Tester – Foundation Level` (Indian Testing Board, Pune • 2010)
    2. `Diploma in Software Quality Assurance` (C-DAC ACT, Pune • 2010)
    3. `Master of Computer Management (MCM)` (Pune University • 2010 — 67.84%)
    4. `Bachelor of Commerce (B.Com)` (Pune University • 2008 — 62.33%)
  - Clicking any card opens the right-side slide-over detail drawer matching the reference interaction.
- **`Still curious? Ask AI about my work`:**
  - Pre-filled ChatGPT, Claude, and Grok prompt links summarizing Aqueel's 10+ years in Flutter, native mobile, and AI solutions.

### Tab 2: `Resume` (`src/components/tabs/ResumeTab.tsx`)
- **`Education` Timeline:**
  1. `Master of Computer Management (MCM)` — `Pune University` (`2010 • 67.84%`)
  2. `Bachelor of Commerce (B.Com)` — `Pune University` (`2008 • 62.33%`)
- **`Certifications` or Integrated Milestones:**
  - `ISTQB Certified Tester – Foundation Level` — `Indian Testing Board, Pune` (`2010`)
  - `Diploma in Software Quality Assurance` — `C-DAC ACT, Pune` (`2010`)
- **`Experience` Timeline (`Noorisys Technologies Pvt. Ltd.` — Malegaon, Maharashtra, India):**
  1. `Lead Mobile & AI Solutions Developer` (`2025 – Present`, dynamically calculated duration) — 3 resume bullets
  2. `Senior Mobile Application Developer (Flutter, iOS & Android)` (`2018 – 2025 • 7 yrs`) — 3 resume bullets
  3. `Junior Mobile Application Developer (Native Android & iOS)` (`April 2016 – 2018 • 2 yrs`) — 2 resume bullets
- **`Download CV` Button:** Right-aligned `.btn.btn-primary` linking to `/resume/Aqueel_Ahmed_Modern_Resume.pdf` (copied from `reference/Aqueel_Ahmed_Modern_Resume.pdf`).

### Tab 3: `Portfolio` (`src/components/tabs/PortfolioTab.tsx`)
- **Categories (Desktop inline tabs / `<768px` dropdown select):**
  - `All`, `Healthcare`, `E-Commerce & Travel`, `FinTech`, `Social & Mobility`
- **11 Projects from Resume (6 per page with `< Prev  1 / 2  Next >` pagination):**
  1. `Allodocta / Izikare` — Healthcare & Medical Consultation App (`Apple App Store` • `Flutter`, `iOS`, `REST API`)
  2. `LPC Federate / Hanadoc` — Healthcare Practitioner & Clinic Management Platform (`Apple App Store` • `Flutter`, `Clean Architecture`, `BLoC`)
  3. `JanamApp` — Maternal & Healthcare Companion App (`Apple App Store` • `iOS`, `Android`, `FCM`)
  4. `Annachi` — Online Grocery & Retail E-Commerce Platform, France (`Apple App Store` • `Flutter`, `Stripe`, `E-Commerce`)
  5. `Zowar` — Umrah OTA & B2B Travel Booking Platform, Saudi Arabia (`Apple App Store` • `Flutter`, `Geolocation`, `OTA`)
  6. `NMDFC` — National Minorities Development & Finance Corporation Portal (`Apple App Store` • `Mobile`, `FinTech`, `REST API`)
  7. `PayChap` — Digital Payments & FinTech Application (`In Progress` • `Flutter`, `Wallet`, `Payments`)
  8. `NOUMI` — Consumer Lifestyle & Social App (`Apple App Store` • `Flutter`, `Social`, `Push Notifications`)
  9. `PetsInsta` — Pet Community & Social Networking Platform (`Apple App Store` • `iOS`, `Android`, `Firebase`)
  10. `TheSmiles` — Consumer Engagement & Loyalty Rewards App (`Apple App Store` • `Flutter`, `Loyalty`, `REST API`)
  11. `Flexivols & CarWo` — Next-Gen Mobility & On-Demand Service Applications (`In Progress` • `Flutter`, `Geolocation`, `On-Demand`)
- **Thumbnails & Project Detail Action:** Custom high-contrast dark device/app preview graphics (`public/images/projects/*.svg` or rendered artwork cards) with hover `"View Project"` badge; clicking opens a clean Project Detail modal/drawer (or external App Store link once provided).

### Tab 4: `Insights` / `Blog` (`src/components/tabs/BlogTab.tsx`) — *Optional / Subject to Confirmation*
- Matches the reference's horizontal-thumbnail 6-card `Blog` layout with architecture & mobile-AI articles authored around Aqueel's actual stack (Flutter Clean Architecture, On-Device Core ML/ML Kit, Stripe & Wallet Integrations, ISTQB Mobile QA) — or omit if user prefers 4 tabs (`About`, `Resume`, `Portfolio`, `Contact`).

### Tab 5: `Contact` (`src/components/tabs/ContactTab.tsx`)
- **Interactive Location Map:** Styled dark map preview of **Pune / Malegaon, Maharashtra, India** with `"Open in Google Maps"` pill and `"Load interactive map"` gold button swapping in an OpenStreetMap `<iframe>`.
- **Contact Form:** 2-column top row (`Full name`, `Email address`), `Subject`, `Your Message`, right-aligned `"Send Message"` button with client-side validation + `mailto:` fallback (or Formspree endpoint if configured).

---

## 4. Directory & File Structure

```text
Portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── images/
│   │   ├── aqueel-avatar.jpg
│   │   ├── map-preview.svg
│   │   └── projects/                # Clean bespoke SVG/visual thumbnails per project
│   └── resume/
│       └── Aqueel_Ahmed_Modern_Resume.pdf
├── reference/
│   ├── DESIGN_ANALYSIS.md
│   ├── DESIGN_TOKENS.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── Aqueel_Ahmed_Modern_Resume.pdf
│   └── aqueel_mcm.jpg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   ├── tokens.css
    │   └── global.css
    ├── data/
    │   ├── profile.ts
    │   ├── about.ts
    │   ├── resume.ts
    │   ├── projects.ts
    │   └── insights.ts
    └── components/
        ├── Sidebar.tsx
        ├── Navbar.tsx
        ├── AvatarModal.tsx
        ├── CertificateDrawer.tsx
        ├── ProjectDrawer.tsx
        └── tabs/
            ├── AboutTab.tsx
            ├── ResumeTab.tsx
            ├── PortfolioTab.tsx
            ├── BlogTab.tsx
            └── ContactTab.tsx
```

---

## 5. Phased Execution Plan

1. **Phase 1 — Project Scaffold & Asset Prep:** Initialize Vite + React + TypeScript (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`), install `lucide-react`, copy `aqueel_mcm.jpg` and `Aqueel_Ahmed_Modern_Resume.pdf` into `public/`.
2. **Phase 2 — Design System & Tokens:** Implement `src/styles/tokens.css` and `src/styles/global.css` matching all breakpoints (`1250px`, `1024px`, `768px`, `580px`), `::before` gradient-border cards, frosted bottom/top-right navbar, timeline rail, and reduced-motion rules.
3. **Phase 3 — Structured Data & Custom Artwork:** Populate `src/data/*` from Aqueel's resume and generate crisp dark-mode project/credential/map SVG visuals in `public/images/`.
4. **Phase 4 — Core Layout & Interactive Tabs:** Implement `Sidebar` (live IST clock, `"Show Contacts"` accordion, avatar lightbox), `Navbar`, `AboutTab` (services, skills, certificates carousel + slide-over drawer, AI CTA), `ResumeTab` (education, experience, Download CV), `PortfolioTab` (filters, mobile select, pagination, project detail drawer), `BlogTab` (if included), and `ContactTab` (lazy interactive map + validated form).
5. **Phase 5 — Build & Browser Verification:** Run `npm run build` / typecheck, start Vite dev server, inspect in Chrome via the browser agent across `1440px`, `1024px`, `768px`, and `390px`, verify all interactions and console cleanliness, and fix any issues.

---

## 6. Decisions / Inputs Needed Before Starting (or Defaults to Use)

1. **Social Profile URLs:** The resume provides email (`aqueelmcm@gmail.com`) and phone (`+91 8149399138`) but no GitHub/LinkedIn/X URLs. Please share any links you want in the sidebar, or confirm using Email + LinkedIn/GitHub placeholders marked for quick editing in `src/data/profile.ts`.
2. **5-Tab (`Blog`/`Insights`) vs. 4-Tab Navigation:** Keep 5 tabs like the reference (using technical insights on Flutter/AI/Mobile QA, or a dedicated `Certifications & QA` tab) or use 4 tabs (`About`, `Resume`, `Portfolio`, `Contact`)?
3. **App Store Links / Project Screenshots:** Resume lists 9 Apple App Store apps and 2 in-progress apps without URLs/screenshots. Unless you supply App Store links or screenshots now, we will generate custom high-contrast mobile showcase graphics and wire each card to a clean Project Detail drawer.
