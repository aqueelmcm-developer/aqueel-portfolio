# Reference Design Analysis

**Reference URL:** `https://aakashrajbanshi.com.np/`  
**Inspection Method:** Live Google Chrome rendering via Chrome DevTools MCP across `1440×900`, `1024×768`, `768×1024`, and `390×844` viewports, including interactive state testing (tab switching, sidebar accordion, portfolio category filtering, pagination, mobile dropdown, avatar lightbox modal, certificate detail drawer, and card hover states) and computed CSS inspection (`get_css_styles` and loaded stylesheet rules).

---

## 1. Overall Visual Identity & Design Language

- **Aesthetic & Mood:** Minimalist, high-contrast **dark-mode developer vCard / Bento split-pane SPA**. Rather than a traditional marketing landing page with full-bleed hero banners and scrolling sections, the entire experience sits inside two balanced, rounded dark charcoal panels floating over an obsidian canvas.
- **Visual Hierarchy:** Strong typographic contrast (`#fafafa` headings against `#1e1e1f` surfaces), subtle `1px` top-left-lit gradient borders (`--border-gradient-onyx`), and disciplined single-accent restraint—warm gold (`#ffdb70`) is reserved strictly for active navigation, heading underline bars, timeline dots, crisp stroke icons, dates, and hover states.
- **Theme Polarity:** Dark mode only; no light theme exists.

---

## 2. Complete Page Structure & Section Ordering

The site is a client-side single-page application (`<div id="app">`) structured as a persistent **Sidebar (`aside.sidebar`)** paired with a **Content Panel (`<article>`)** that swaps between five views in place while updating `document.title` (`About — ...`, `Resume — ...`, `Portfolio — ...`, `Blog — ...`, `Contact — ...`).

### Persistent Sidebar (`aside.sidebar`)
1. **Avatar Container (`.avatar-box`):** Rounded-square portrait button (`"View photo"`) that opens a centered blurred-backdrop lightbox modal.
2. **Identity Block:** Centered name (`<h1>`), subtle pill badge (`Software Developer`) below it.
3. **Separator:** `1px solid #383838` horizontal divider.
4. **Contact List (3 items):** Each item pairs a `26×26px` (or `48×48px` on tablet/desktop depending on breakpoint, computed `26×26` inside `li` on desktop) gold-icon gradient-border box with muted label/value text:
   - Email (`mailto:` link)
   - Geographic Location
   - Live local time (`HH:mm (UTC+XX:XX)`)
5. **Social Icon Row:** Centered horizontal row of 9 monochrome-white social links (`brightness(0) invert(1)` style) with subtle opacity hover.

### View 1: `About` (`About me`)
1. **Header & Bio:** `<h2>` `"About me"` with a `30×3px` gold underline bar (`::after`), followed by two readable intro paragraphs.
2. **`What i'm doing` (`<h3>`):** 2×2 grid of 4 service cards (`Mobile Apps`, `Web development`, `UI/UX Design`, `Backend Development`), each with a left-aligned gold outline SVG icon, bold title, and 2-line description.
3. **`Skills` (`<h3>`):** Wrapped horizontal flex list of 12 compact pill chips, each pairing a colored brand SVG logo with the technology name and linking externally to official docs.
4. **`Certificates` (`<h3>`):** Horizontal snap-scrolling card track (`.has-scrollbar`) displaying 14 certificates (white/clean thumbnail preview + truncated title + issuer/date metadata). Clicking any card opens a **right-side slide-over detail drawer** (`dialog` modal) showing the full preview, verified issuer badge, date, tech tags, description, and external credential CTA button.
5. **Closing AI Prompt CTA (`"Still curious? Ask AI about my work"`):** Centered bottom section featuring three AI assistant icon buttons (`ChatGPT`, `Claude`, `Grok`) pre-populated with prompt query strings.

### View 2: `Resume` (`Resume`)
1. **`Education` (`<h3>` + book icon box):** Vertical timeline with left connector rail and gold circular markers; 2 academic entries (Institution, Degree, Year range).
2. **`Experience` (`<h3>` + book icon box):** Vertical timeline of 5 chronological roles (Role title, Company, gold-tinted `Date Range • Duration`, italicized Location, and bulleted accomplishments).
3. **`Download CV` Action:** Right-aligned (`.btn.btn-primary`) button at the bottom of the panel on `>=768px` (full-width/stacked on mobile).

### View 3: `Portfolio` (`Portfolio`)
1. **Category Filter Bar:** Inline text tabs on `>=768px` (`All`, `Applications`, `Web development`, `UI/UX`, `Tools & utilities`); converts into a custom dropdown `<select>` menu on `<768px`.
2. **Project Grid:** 3 columns on desktop (`1440px`, `1024px`), 2 columns on tablet (`768px`), 1 column on mobile (`390px`), displaying 6 cards per page.
3. **Pagination Bar:** Centered/right-aligned `< Prev   1 / 6   Next >` controls below the grid.

### View 4: `Blog` (`Blog`)
- Vertical stack of 6 horizontal article cards (`border-radius: 16px`, subtle border/surface). Each card places a `16:10`-style rounded thumbnail on the left and the title, 2-line summary, and `"Blog • Date"` metadata on the right, linking externally.

### View 5: `Contact` (`Contact`)
1. **Interactive Location Map Banner:** Rounded map container (`#1e1e1f` dark-styled static preview) with top-right `"Open in Google Maps"` pill and bottom-center gold `"Load interactive map"` pill button; clicking swaps in a live OpenStreetMap `<iframe>` (lazy-loaded on demand for performance).
2. **`Contact Form` (`<h3>`):**
   - Row 1 (2 columns on desktop): `Full name`, `Email address`
   - Row 2 (full width): `Subject`
   - Row 3 (full width): `Your Message` (`<textarea>`)
   - Bottom-right action: `"Send Message"` primary dark/gold-text button with paper-plane icon.

---

## 3. Navigation Bar & Mobile Navigation

- **Desktop (`>=1024px`):** `nav.navbar` is **docked inside the top-right corner** of the main `<article>` (`position: absolute; top: 0; right: 0; width: max-content; border-radius: 0 20px; padding: 0 20px; height: 63px`).
- **Tablet & Mobile (`<1024px`):** `nav.navbar` detaches into a **fixed bottom navigation bar** (`position: fixed; bottom: 0; left: 0; width: 100%; border-radius: 20px 20px 0 0` from `580px–1023px`, `12px 12px 0 0` below `580px`).
- **Glassmorphism & Border:** `background: rgba(43, 43, 44, 0.75)` with `backdrop-filter: blur(10px)` and `1px solid #383838`.
- **Tab States:** 5 `<button>` tabs (`About`, `Resume`, `Portfolio`, `Blog`, `Contact`). Active text is `#ffdb70`; inactive is `#d6d6d6`; hover/focus shifts to `rgba(214, 214, 214, 0.7)`.
- **Mobile Contact Drawer Pattern (No Hamburger Nav):** Instead of a mobile hamburger menu, the sidebar collapses vertically below `1250px` into a compact top card with a corner `"Show Contacts"` accordion trigger (text + gold accent border at `580px–1249px`, compact corner chevron icon button below `580px`).

---

## 4. Hero Composition

- There is **no traditional full-width hero banner**. The hero identity lives inside the sticky left sidebar (`330px` wide on `>=1250px`, `position: sticky; top: 60px`):
  - `150×150px` rounded-square (`border-radius: 20px`) grayscale portrait inside `.avatar-box`.
  - Centered `h1` name (`26px` desktop) + `#2b2b2c` role pill (`12px`).
  - Paired immediately alongside the `About me` (`32px`) panel opening so the visitor sees identity, contacts, bio, and services simultaneously above the fold on desktop.

---

## 5. Typography System

- **Font Family:** `Manrope, Arial, sans-serif` (Google Fonts weights `300, 400, 500, 600, 700, 800`).
- **Scale & Hierarchy:**
  - Page Title (`h2.article-title`): `32px` desktop / `24px` mobile, weight `600`.
  - Sidebar Name (`h1.name`): `26px` desktop / `17px` mobile, weight `500`, `letter-spacing: -0.25px`.
  - Section Headings (`h3`): `24px` desktop / `18px` mobile, weight `700`.
  - Service Card Titles (`h4`): `18px` desktop / `16px` mobile, weight `700`.
  - Body Copy (`.about-text`): `15px` desktop / `14px` mobile, weight `300`, `line-height: 1.6`.
  - Project Card Titles: `15px`, weight `400`, `line-height: 1.3`.
  - Nav Tabs: `15px` (`>=768px`), `14px` (`580–767px`), `11px` (`<580px`), weight `500` on desktop / `400` on mobile.
  - Micro Badges / Tech Tags / Role Pill: `12px` desktop / `11px` mobile, weight `300–400`.

---

## 6. Colors, Gradients & Borders

- **Canvas:** `#121212` (`--smoky-black`).
- **Primary Cards (`sidebar`, `article`):** `#1e1e1f` (`--eerie-black-2`) with `1px solid #383838` (`--jet`).
- **Elevated Sub-cards & Inputs:** `#202022` (`--eerie-black-1`) and `#2b2b2c` (`--onyx`).
- **Signature 1px Gradient Border Technique:** Service cards, skill chips, project cards, icon boxes, and primary buttons apply `--border-gradient-onyx` (`linear-gradient(to bottom right, hsl(0, 0%, 25%) 0%, hsla(0, 0%, 25%, 0) 50%)`) on the outer wrapper, with a `::before` pseudo-element (`inset: 1px`, `background: var(--bg-gradient-jet)`) creating a crisp top-left directional highlight rim.
- **Accent Gold:** `#ffdb70` (`hsl(45, 100%, 72%)`), paired with `--text-gradient-yellow` (`linear-gradient(to right, hsl(45, 100%, 72%), hsl(35, 100%, 68%))`) for the `30×3px` heading bar and hover tints.

---

## 7. Container Widths & Spacing

- **Desktop (`>=1250px`):** `main` centered at `max-width: 1280px`, `margin: 60px auto`, `display: flex`, `gap: 25px`.
  - Sidebar: `flex: 0 0 330px`, `padding: 60px 30px 30px`.
  - Main `<article>`: remaining `~925px` width, `padding: 30px`.
- **Breakpoints:**
  - `1024px–1249px`: stacked column, `950px` centered width, `padding: 30px`.
  - `768px–1023px`: `700px` centered width, `padding: 30px`, fixed bottom navbar.
  - `580px–767px`: `520px` centered width, `margin: 60px auto 100px`.
  - `<580px`: `margin: 15px 12px 75px`, `padding: 15px`.

---

## 8. Cards, Buttons, Badges & Icons

- **Cards:** Generous corner rounding (`20px` panels, `16px` project/certificate/blog cards, `14px` service cards & inputs).
- **Buttons:** `.btn-primary` (`padding: 16px 20px`, `border-radius: 12px`, `font-weight: 600`, `#ffdb70` label, gradient border + warm hover tint).
- **Badges & Pills:**
  - Skill chips: `border-radius: 999px`, brand SVG + text, gradient border.
  - Project tech tags: `border-radius: 16px`, `padding: 4px 8px`, `1px solid #383838`, `12px` muted text.
- **Icons:** Crisp thin-stroke `#ffdb70` icons for services and sidebar contact boxes; full-color brand SVGs for Skills; monochrome white-inverted SVGs for footer/sidebar social links.

---

## 9. Project Showcase Layout

- **3-column grid** (`>=1024px`) -> **2-column** (`768px–1023px`) -> **1-column** (`<768px`), 6 items per page.
- **Card Anatomy:**
  1. Rounded thumbnail (`16:10`) that darkens slightly on hover and reveals a golden `"👁 View Project"` pill badge in the bottom-left.
  2. Single-line title (`15px`) that transitions to `#ffdb70` on hover.
  3. Category subtitle (`12px` muted).
  4. 2-line concise description (`12px`, `rgba(214, 214, 214, 0.7)`).
  5. Wrapping row of tech stack pill tags.
- Clicking a card navigates directly to the external live/store/repo URL (no detail modal for projects).

---

## 10. Experience & Education Sections

- Housed cleanly in the **Resume** tab.
- Both sections open with a `30×30px` / `48×48px` `.icon-box` book icon next to the `24px` `<h3>` title, flowing into a left-aligned vertical timeline rail (`1px` line) with subtle glowing gold dots (`box-shadow: 0 0 0 4px #383838`) at every milestone.
- Experience items highlight `date range • calculated duration` in `#ffdb70` and render concise bullet lists underneath italicized location text.

---

## 11. Scroll Animations, Hover Effects & Transitions

- **Tab Transition:** Smooth `@keyframes fade` opacity fade-in (`0.5s ease`) on switching tabs.
- **Service Cards:** Hover lifts card (`translateY(-5px)`) with deeper shadow (`0 12px 24px #00000038`) and scales the service icon (`translateY(-2px) scale(1.08)`), respecting `prefers-reduced-motion`.
- **Project Cards:** Hover overlays gradient scrim on thumbnail, fades in golden `"View Project"` pill, and highlights title in `#ffdb70`.
- **Sidebar Accordion (`<1250px`):** `0.5s ease-in-out` height/opacity expansion when toggling `"Show Contacts"`.
- **Certificate Carousel:** Horizontal `scroll-snap-type: inline mandatory` container with custom `5px` gold-thumb scrollbar.
- **No hidden scroll-reveal elements:** Sections below the fold render immediately without waiting for `IntersectionObserver`.

---

## 12. Background Effects & Decorative Elements

- Strictly clean, distraction-free surface (`#121212` canvas, `#1e1e1f` cards).
- **Zero** particles, animated blobs, grid overlays, noise grain, or custom cursor trails. Depth is achieved purely through surface luminance stepping, soft elevation shadows, and `1px` directional gradient borders.

---

## 13. Dark/Light Theme Behavior

- Single dark theme only; no theme toggle button or light palette exists.

---

## 14. Footer & Contact Section

- **Footer:** No traditional `<footer>` exists. The About view ends with the centered `"Still curious? Ask AI about my work"` icon strip.
- **Contact:** Pairs the lazy-loaded dark map preview (with `"Open in Google Maps"` and `"Load interactive map"` toggle) above a clean 4-field contact form (`Full name`, `Email address`, `Subject`, `Your Message`, right-aligned `"Send Message"` button).

---

## 15. Responsiveness Matrix

| Breakpoint / Viewport | Layout Structure | Navbar Position | Sidebar Behavior | Grids (Services / Portfolio / Blog) |
|---|---|---|---|---|
| `1440×900` (Desktop) | Two-column (`330px` + `~925px`), `max-width: 1280px` | Top-right inside `<article>` | Sticky full card, all contacts & socials visible | Services 2-col, Portfolio 3-col, Blog horizontal rows |
| `1024×768` (Small Desktop) | Single-column (`950px` wide) | Top-right inside `<article>` | Horizontal header card + `"Show Contacts"` button | Services 2-col, Portfolio 3-col |
| `768×1024` (Tablet) | Single-column (`700px` wide) | **Fixed bottom frosted bar** | Horizontal header card + `"Show Contacts"` button | Services 1-col, Portfolio 2-col |
| `390×844` (Mobile) | Single-column (`12px` side margin, `15px` padding) | **Fixed bottom frosted bar** (`11px` labels) | Compact header + corner chevron toggle | Services 1-col, Portfolio 1-col + dropdown filter |

---

## Items That Could Not Be Inspected / Tool Constraints

1. **Inline JS Execution (`evaluate_script`):** Blocked by environment configuration (`deny` rule), so arbitrary DOM measurements were gathered instead via `get_css_styles`, stylesheet inspection, and live DOM/accessibility snapshots across viewports.
2. **Contact Form Live Submission:** Form validation and layout were inspected visually, but the form was not submitted to avoid sending test/spam messages to the reference owner's inbox.
3. **External Destinations:** Outbound links (Udemy credentials, Medium/Hashnode posts, live project deployments, ChatGPT/Claude/Grok deep links) were verified for structure and URL targets without leaving the reference domain except where tested interactively on-page.
