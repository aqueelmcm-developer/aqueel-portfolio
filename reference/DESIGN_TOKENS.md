# Design Tokens Specification

All tokens below were directly observed from the rendered styles and CSS custom properties of `https://aakashrajbanshi.com.np/` via Chrome DevTools (`get_css_styles` & loaded stylesheet).

---

## 1. Color Palette

### Core Surfaces
| Token | CSS Value | Hex / Computed RGB | Usage |
|---|---|---|---|
| `--smoky-black` | `hsl(0, 0%, 7%)` | `#121212` / `rgb(18, 18, 18)` | Page `body` background |
| `--eerie-black-2` | `hsl(240, 2%, 12%)` | `#1e1e1f` / `rgb(30, 30, 31)` | Main `.sidebar` & `<article>` panel background |
| `--eerie-black-1` | `hsl(240, 2%, 13%)` | `#202022` / `rgb(32, 32, 34)` | Inner card & icon box base surface |
| `--onyx` | `hsl(240, 1%, 17%)` | `#2b2b2c` / `rgb(43, 43, 44)` | Role badge, close buttons, hover surface |
| `--navbar-bg` | `hsla(240, 1%, 17%, 0.75)` | `rgba(43, 43, 44, 0.75)` | Frosted glass navbar (`backdrop-filter: blur(10px)`) |
| `--jet` | `hsl(0, 0%, 22%)` | `#383838` / `rgb(56, 56, 56)` | Borders, `.separator`, timeline rail, tech tag outlines |

### Typography Colors
| Token | CSS Value | Hex / Computed RGB | Usage |
|---|---|---|---|
| `--white-1` | `hsl(0, 0%, 100%)` | `#ffffff` / `rgb(255, 255, 255)` | Pure white emphasis / inverted social icons |
| `--white-2` | `hsl(0, 0%, 98%)` | `#fafafa` / `rgb(250, 250, 250)` | Headings (`h1`–`h4`), primary card titles |
| `--light-gray` | `hsl(0, 0%, 84%)` | `#d6d6d6` / `rgb(214, 214, 214)` | Body copy, inactive navbar links, values |
| `--light-gray-70` | `hsla(0, 0%, 84%, 0.7)` | `rgba(214, 214, 214, 0.7)` | Subtitles, captions, contact labels, nav hover |

### Accent & Semantic Colors
| Token | CSS Value | Hex / Computed RGB | Usage |
|---|---|---|---|
| `--orange-yellow-crayola` | `hsl(45, 100%, 72%)` | `#ffdb70` / `rgb(255, 219, 112)` | Active nav, timeline dots/dates, icons, focus & hover |
| `--vegas-gold` | `hsl(45, 54%, 58%)` | `#ceb15a` / `rgb(206, 177, 90)` | Subtle secondary gold border/accent state |
| `--bittersweet-shimmer` | `hsl(0, 43%, 51%)` | `#b84c4c` / `rgb(184, 76, 76)` | Form validation / error border & feedback |

---

## 2. Gradients

| Token | Value | Usage |
|---|---|---|
| `--bg-gradient-onyx` | `linear-gradient(to bottom right, hsl(240, 1%, 25%) 3%, hsl(0, 0%, 19%) 97%)` | `.avatar-box` & elevated badge backgrounds |
| `--bg-gradient-jet` | `linear-gradient(to bottom right, hsla(240, 1%, 18%, 0.251) 0%, hsla(240, 2%, 11%, 0) 100%), hsl(240, 2%, 13%)` | Card interior fill inside `::before` pseudo-elements |
| `--border-gradient-onyx` | `linear-gradient(to bottom right, hsl(0, 0%, 25%) 0%, hsla(0, 0%, 25%, 0) 50%)` | Outer `1px` top-left rim highlight for cards, chips, icon boxes, buttons |
| `--text-gradient-yellow` | `linear-gradient(to right, hsl(45, 100%, 72%), hsl(35, 100%, 68%))` | `h2.article-title::after` bar (`30×3px`), timeline accent |
| `--bg-gradient-yellow-1` | `linear-gradient(to bottom right, hsl(45, 100%, 71%) 0%, hsla(36, 100%, 69%, 0) 50%)` | Hover border glow on `.info_more-btn` & `.form-btn` |
| `--bg-gradient-yellow-2` | `linear-gradient(135deg, hsla(45, 100%, 71%, 0.251) 0%, hsla(35, 100%, 68%, 0) 59.86%), hsl(240, 2%, 13%)` | Hover fill tint on primary buttons & active triggers |

---

## 3. Typography Tokens

- **Font Family (`--ff-manrope`):** `'Manrope', Arial, sans-serif` (Google Fonts: `300;400;500;600;700;800`)

### Font Sizes
| Role / Token | Mobile (`<580px`) | Tablet/Desktop (`>=580px`) | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| `h2.article-title` (`--fs-1`) | `24px` | `32px` | `600` | `normal` (`~1.3`) | `normal` |
| Sidebar `h1.name` | `17px` | `26px` | `500` | `normal` | `-0.25px` |
| Section `h3` (`--fs-2`) | `18px` | `24px` | `700` | `normal` | `normal` |
| Service `h4` (`--fs-4`) | `16px` | `18px` | `700` | `normal` | `normal` |
| Body `.about-text` (`--fs-6`) | `14px` | `15px` | `300` | `1.6` (`24px`) | `normal` |
| Project Title | `15px` | `15px` | `400` | `1.3` (`19.5px`) | `normal` |
| Navbar Tab | `11px` | `14px` (`>=580px`) / `15px` (`>=768px`) | `400` / `500` (`>=1024px`) | `normal` | `normal` |
| Role Badge / Captions (`--fs-8`) | `11px` | `12px` | `300` | `normal` | `normal` |
| Project Description | `11px` | `12px` | `400` | `1.4` (`16.8px`) | `normal` |
| AI CTA Heading | `14px` | `15px` | `600` | `normal` | `-0.3px` |

---

## 4. Layout, Radii & Spacing

### Breakpoints & Container Dimensions
| Breakpoint | Layout Mode | Container Width | Outer Margin | Panel Padding |
|---|---|---|---|---|
| `<580px` | Stacked + fixed bottom nav | Fluid (`100% - 24px`) | `15px 12px 75px` | `15px` |
| `580px–767px` | Stacked + fixed bottom nav | `520px` centered | `60px auto 100px` | `30px` |
| `768px–1023px` | Stacked + fixed bottom nav | `700px` centered | `60px auto 100px` | `30px` |
| `1024px–1249px` | Stacked + top-right docked nav | `950px` centered | `60px auto` | `30px` |
| `>=1250px` | Split-pane (`330px` sidebar + flex `<article>`, `gap: 25px`) | `max-width: 1280px` | `60px auto` | Sidebar `60px 30px 30px`; Article `30px` |

### Border Radii
| Element | Radius |
|---|---|
| `.sidebar`, `article`, `.avatar-box` (desktop) | `20px` |
| Project cards, certificate cards, blog cards, tech tags | `16px` |
| Service cards (`.service-item`), `.form-input`, map frame | `14px` |
| Primary buttons (`.btn-primary`) | `12px` |
| Role pill (`.title`), contact `.icon-box` | `8px` (`7px` on compact mobile icon box) |
| Skill chips (`.skill-chip`) | `999px` |

### Shadows
| Token | Value | Usage |
|---|---|---|
| `--shadow-1` | `-4px 8px 24px hsla(0, 0%, 0%, 0.25)` | Icon boxes, compact buttons |
| `--shadow-2` | `0 16px 30px hsla(0, 0%, 0%, 0.125)` | Service cards |
| `--shadow-3` | `0 16px 40px hsla(0, 0%, 0%, 0.125)` | Filter dropdowns / popovers |
| `--shadow-4` | `0 25px 50px hsla(0, 0%, 0%, 0.15)` | Project & certificate cards |
| `--shadow-5` | `0 24px 80px hsla(0, 0%, 0%, 0.25)` | Main `.sidebar` & `<article>` panels (`>=1250px`) |
| Hover Lift Shadow | `0 12px 24px rgba(0, 0, 0, 0.22)` | Service card hover elevation |

---

## 5. Motion & Transitions

| Token / Interaction | Timing | Behavior |
|---|---|---|
| `--transition-1` | `0.25s ease` | Color, opacity, border, and button hover transitions |
| `--transition-2` | `0.5s ease-in-out` | Sidebar contact accordion expand/collapse |
| `@keyframes fade` | `0.5s ease` (`opacity: 0 -> 1`) | Tab panel switch entrance |
| Service Card Hover | `0.22s ease` | `translateY(-5px)` + icon `translateY(-2px) scale(1.08)` |
| Project Thumbnail Hover | `0.25s ease` | Subtle dark scrim + `"View Project"` badge fade-in + title color `#ffdb70` |
| Reduced Motion | `@media (prefers-reduced-motion: reduce)` | Disables hover transforms and fade animations |
