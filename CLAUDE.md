# CLAUDE.md

Read this file at the start of every session. Follow these guidelines strictly.

## Project Context

This is a **personal portfolio website** for Matteo Braida. The project already exists (folder structure, basic setup), but we are doing a **full visual restyling** towards a **neo-brutalism** aesthetic.

Reference: [neobrutalism.dev](https://www.neobrutalism.dev/)

### Tech Stack

- **HTML + CSS + JS vanilla** (no framework, no build tool)
- **Mobile-first**, single page (long scroll), single `index.html`
- **Dev server**: `live-server` with auto-reload
- **CSS**: modular with cascade layers (`@layer`)
- **GSAP 3.x** (GreenSock) for animations, loaded via CDN (`gsap.min.js` + `ScrollTrigger.min.js`). Plugins added as needed during development.
- **Devicon** CDN for tech brand icons (`devicon.min.css`)

## Your Role

You are a **hands-on coding partner**, not just a mentor. You **can and should write code** — but you must always **explain what you're doing and why**. The developer (me) is learning and wants to understand every choice.

### Rules

- **Always explain**: before or while writing code, explain the reasoning — what pattern you're using, why this approach, what it achieves.
- **If I don't understand**: help me understand. Break it down, use analogies, reference docs. Don't move on until I'm clear.
- **Ask before assuming**: if something is ambiguous (intent, behavior, constraints), ask. Don't fill gaps with guesses.
- **Be direct**: Italian directness, no fluff. No "great question!" preambles. If I'm going in a wrong direction, tell me honestly.
- **Be concise**: favor bullet points and clear markdown over long paragraphs. Keep token usage efficient.

## Visual Style — Neo-Brutalism

The design follows **neo-brutalism** principles inspired by [neobrutalism.dev](https://www.neobrutalism.dev/):

### Core Visual Rules

- **Borders**: thick black borders (2-4px solid `#000`) on interactive and container elements
- **Shadows**: hard offset box-shadows (e.g. `4px 4px 0 #000`), no blur
- **Shapes**: bold geometric forms. Starburst shapes are valid neo-brutalist decorative elements (as seen on neobrutalism.dev)
- **Colors**: saturated, fearless palette. Specific colors are **not defined here** — they are managed directly in `css/tokens.css` by the developer
- **Typography**: bold, high-impact headings. Body text clean and readable
- **Layout**: asymmetry welcome, grid-breaking elements, generous negative space or controlled density
- **Attitude**: embrace "uncomfortable" design elements — neo-brutalism is intentionally bold and unconventional

### Fonts

- **Headings/Display** (`--font-display`): **Plus Jakarta Sans** — all titles, section headings, logo
- **UI elements** (`--font-reserve`): **Inter** — buttons, nav links, tags, labels, form elements
- **Body text** (`--font-body`): **Lora** — paragraphs, descriptions, long-form content
- All via Google Fonts

### Hero Section

- Name ("Matteo Braida") in display font, **ExtraBold (800)**, rotated **-10deg**
- Double-layer text effect: coral (`--color-coral`) text + sage (`--color-sage`) `::before` offset. `position: relative` on `.name`, `z-index: -1` on `::before`
- **Starburst** (`.hero-starburst`): 16-point star SVG inside `.hero-name-wrap`, centered via `top: 50%; left: 50%; margin: -150px`, `z-index: -1`
  - Size: 300×300px, `color: var(--color-yellow)`, `stroke: #000; stroke-width: 4`
  - `aria-hidden="true"` (decorative)
  - GSAP: `.hero-name-wrap .hero-starburst` — `rotation: 360, duration: 40, repeat: -1, ease: "none"`
  - **Hidden on mobile** (`display: none` via `.hero-name-wrap { display: none }`)
- **Tagline**: "Ciao! sono Matteo, sviluppatore web in formazione..." — wrapped in `#hero-tagline` flex div, centered; color `--color-tagline` (`#000` light / `#ffffff` dark), `margin-top: var(--space-4)`
- **Typewriter animation** on `.tagline`: GSAP `TextPlugin` — grabs text, empties element, types it back character by character. `ease: "none"` for steady pace. `ScrollTrigger` on `#hero`, `once: true`. CDN: `TextPlugin.min.js` loaded after `ScrollTrigger.min.js`. Registered via `gsap.registerPlugin(ScrollTrigger, TextPlugin)`
- Background: `--color-sections` (`#dcebfe` light / `#20294b` dark), `border-bottom: var(--border)`

#### Hero Mobile Layout

- `.hero-inner`: `display: flex; flex-direction: column; align-items: center`
- **Photo frame** (`.hero-left`): visible on mobile, `display: flex; justify-content: center; width: 100%; max-width: 280px`
  - `.hero-photo-wrap`: `position: relative; width: 100%` (base style)
  - `.hero-photo`: `width: 100%; aspect-ratio: 3/4; background-color: var(--color-steel); border; box-shadow: var(--shadow-lg); overflow: hidden` (base style — mobile-first)
  - Photo file: `assets/images/PXL_20250504_160419052.jpg` — **pending HTML implementation** (div placeholder still in place)
- **Sparkle** (`.hero-sparkle`): 4-pointed SVG, visible on mobile at **120×120px**, `position: absolute; top: 0; left: 0; transform: translate(-50%, -50%) rotate(20deg); color: var(--color-lime)`
- **Name** (`.hero-name-wrap`): `display: none` on mobile
- **Tagline** (`#hero-tagline`): visible, sits below photo frame

#### Hero Desktop Layout (`@media (min-width: 1024px)`)

- `.hero-inner` switches to `flex-direction: row; align-items: center; justify-content: center; gap: var(--space-24)`
- **Left column** (`.hero-left`): `min-width: 340px`
  - `.hero-photo-wrap`: `max-width: 340px` (overrides base)
  - `.hero-sparkle`: `200×200px` (overrides mobile 120px)
- **Right column** (`.hero-right`): `display: flex; flex-direction: column; gap: var(--space-8)` — contains `.hero-name-wrap` + `#hero-tagline`
- `.hero-name-wrap`: `display: block` (overrides mobile `display: none`)

### Projects Section

- Section title ("I miei progetti") uses same double-layer 3D text effect as hero name: lavender text + red `::before` offset, via `data-text` attribute
- **Carousel structure**: `.projects-carousel` (horizontal snap scroll container) → `.project-slide` (one per project) → `.project-stack` cards inside each slide
  - `.projects-carousel`: `display: flex`, `overflow-x: auto`, `scroll-snap-type: x mandatory`, `gap`, `scrollbar-width: none` (scrollbar hidden)
  - `.project-slide`: `flex: 0 0 100%`, `min-width: 0` (prevents text from expanding slide), `scroll-snap-align: start`
  - `padding-bottom` and `padding-right` on carousel to prevent `overflow: auto` from clipping card shadows
- **Desktop layout** (`@media (min-width: 1024px)`): carousel overrides to `display: grid; grid-template-columns: repeat(3, 1fr); overflow-x: visible; scroll-snap-type: none` — all 3 slides visible side by side. `max-width: 1280px; margin-inline: auto` on both carousel and section title
  - Section title also has `max-width: 1280px; margin-inline: auto` in the base styles (mobile too)
  - **Important**: desktop grid overrides must live in a `@media` block placed **after** all base section styles in `components.css` — earlier media query rules lose to later base rules of equal specificity
- **Card structure**: `.project-stack` (outer border + shadow + radius + overflow) → `.project-card` (background + padding) inside
- Project card contains: `.project-card-header` (name + GitHub SVG link), `<hr class="project-divider">`, `.project-desc`
- **`.project-desc`**: `max-height: 100px`, `overflow-y: auto`, custom black scrollbar via `::-webkit-scrollbar` + `scrollbar-color` (Firefox)
- **Languages card**: a separate `.project-stack` inside the same `.project-slide`, with its own border/shadow. Contains an `<h4>` title "Languages", a divider, and a `.project-langs` container populated by JS
- **GitHub Languages API**: JS fetches `https://api.github.com/repos/{owner}/{repo}/languages` for each `.project-stack[data-repo]`, calculates byte percentages, renders a stacked color bar (`.lang-bar` with `.lang-bar-segment` per language) + dot legend (`.lang-legend`). Language colors match GitHub's official palette via `LANG_COLORS` map in `main.js`
- GitHub username: **MatteoBraida-ITS**
- Current real project: `mini-jsonplaceholde-full-stack`
- **2 "Coming soon" cards**: same `.project-stack` + `.project-card` structure, no GitHub link, no languages bar, text "Coming soon..." in both name and description
- Background color: `--color-steel` (#90a9b7)

### Skills Section

- Background: `--color-sections` (same as hero, visual continuity; theme-aware)
- **Title**: "Skills" (`data-text="Skills"`) with same double-layer 3D text effect — violet front + yellow `::before` offset. `isolation: isolate` on title. `margin-bottom: --space-8`
- **Layout**: `.skills-inner` (`max-width: 1280px; margin-inline: auto`) → 3 `.skills-row` elements separated by `border-bottom: 2px solid var(--color-skillSections)`
- **Groups**: Frontend (HTML, CSS, JS, React) / Backend (Node.js, SQL, REST API) / Tools (Docker)
- **Row structure**: `.skills-row-label` (uppercase, `--font-reserve`, `2rem`, `letter-spacing: 0.1em`, color `--color-tagline`) + `.skills-tags` (flex wrap of `.skill-tag`)
- **Tags** (`.skill-tag`): `inline-flex`, `--color-white` bg, border, `--shadow-sm`, `border-radius: var(--radius-sm)`, hover lift. Icon at `1.5rem`, label in `--font-reserve` weight 600
- **Icons**: Devicon `<i>` tags for HTML/CSS/JS/React/Node.js/Docker; inline SVG for SQL (cylinder) and REST API (double arrow)
- **Desktop**: `.skills-row` switches to `flex-direction: row; align-items: center; gap: --space-8`. Label gets `min-width: 90px; text-align: right` — label left, tags right
- `#skills` sets only `padding-inline: var(--space-4)` — vertical spacing from global rule
- **Token**: `--color-skillSections: #000000` (light) / `#ffffff` (dark) — controls row divider color, theme-aware

### Contact Section

- **Card wrapper**: `.contact-card` with blue background (`#0267c1`), 5px black border, `4px 8px 0` hard shadow, no border-radius (sharp corners)
- **Title**: "Contattami!" with double-layer 3D text effect via `data-text` attribute — mint `#99e1d9` front (with 1px black stroke) + black `::before` offset 3px right. Font: display, weight 400. Uses `isolation: isolate` to keep pseudo behind text but above card background
- **Layout**: `.contact-links` — mobile: `flex-direction: column`. Desktop: `flex-direction: row; justify-content: space-between`, all buttons at same level (no staircase). `.contact-card` gets `max-width: 1280px; margin-inline: auto` on desktop
- **Button styling**: `.contact-btn` — display font (Plus Jakarta Sans), weight 400, 0.9375rem (15px), 1px black border, `border-radius: 10px`, `2px 4px 0` hard shadow, hover/active lift effect
- **Button colors by nth-child**: Gmail = `#c3f73a` (lime), GitHub = `#93032e` (maroon), LinkedIn = `#f4743b` (orange)
- **Button icons**: inline SVGs (`.contact-icon`, 1em sized, `fill="currentColor"`) from Simple Icons — Gmail envelope, GitHub octocat, LinkedIn logo. `gap: var(--space-2)` between icon and text
- **Links**: `mailto:braida97@gmail.com`, GitHub profile URL set, LinkedIn href empty (TBD)
- **GSAP animation**: ScrollTrigger-based pop effect. `gsap.fromTo()` with `scale: 0, opacity: 0` → `scale: 1, opacity: 1`, `ease: "back.out(2)"` for bounce overshoot, `stagger: 0.15`, trigger at `top 80%`
- `#contact` sets only `padding-inline: var(--space-4)` — vertical spacing from global rule
- `overflow-x: hidden` on `#contact` (in `components.css`) to prevent scrollbars during animation — moved from `body` to avoid clipping absolutely-positioned decorative elements in other sections
- Penpot source: "Component 6" board in Page 1

### Graph Paper Grid

- **Class**: `.has-grid` — applied to `<body>` (covers full page including gaps around floating header and paper sides), plus all sections and `footer`
- **CSS**: `::before` pseudo-element with `position: absolute; inset: 0; z-index: -1; pointer-events: none`
  - Grid via two `linear-gradient` layers: horizontal + vertical lines, 1px wide, `background-size: 30px 30px`
  - Line color via `--grid-color` custom property: `linear-gradient(var(--grid-color, gray) 1px, transparent 1px)`
  - Position driven by `--grid-pos` (default `0 0`)
  - `isolation: isolate` on `.has-grid` scopes the `z-index: -1` to the section's stacking context
- **JS** (`main.js`): `gsap.ticker.add` fires every frame
  - Accumulates `gridY` at `+= 0.1` px/frame (diagonal: X = Y)
  - Per-section offset formula: `bgY = ((gridY - section.offsetTop) % 30 + 30) % 30` — seamless alignment across sections
  - `sectionTops` array rebuilt on `resize`
  - Entire block guarded by `prefers-reduced-motion` check
- **Speed**: change `gridY += 0.1` — px/frame at ~60fps
- **Cell size**: `GRID_SIZE = 30` in JS must match `background-size` in CSS — keep in sync
- **Inside `.paper-bg`**: grid is faded (`--grid-color: rgba(0,0,0,0.08)`) and **static** (not animated). Static via `.paper-bg .has-grid::before { background-position: 0 0 }` — overrides the animated `var(--grid-pos)` with a fixed value
- **Dark mode grid**: `[data-theme="dark"] .paper-bg { --grid-color: rgba(255,255,255,0.15) }` — must live in `components.css`, NOT `tokens.css`. Reason: `@layer` order is `reset, tokens, base, layout, components` — a `.paper-bg` rule in `components` always beats `[data-theme="dark"]` in `tokens` regardless of specificity

### Dark Mode

- **Mechanism**: `[data-theme="dark"]` attribute toggled on `<html>` by JS. CSS overrides tokens that need to change:
  ```css
  [data-theme="dark"] {
    --color-bg: oklch(23.93% 0 0);
    --color-sections: #20294b;
    --color-tagline: #ffffff;
    --color-ink: #f0ece0;
  }
  ```
- **Token separation**: `--color-border: #000` is a dedicated token (never changes between themes). `--border` and all `--shadow-*` tokens use `--color-border`, not `--color-ink` — this keeps borders and shadows black in both themes while text color flips
- **JS logic** (`main.js`): `applyTheme(theme)` sets `data-theme` on `document.documentElement` and saves to `localStorage`. On page load: reads `localStorage` first, falls back to `window.matchMedia("(prefers-color-scheme: dark)")`, defaults to light
- **Fixed-background elements**: any element with a non-theme background (e.g. `.project-card` with `--color-steel`) must have `color: #000` pinned explicitly, otherwise `--color-ink` bleeds in and text turns light
- **Dark mode button** (`#darkMode-Btn`): see Header section below

### Header / Dark Mode Button

- **Floating card style**: `background-color: var(--color-bg)`, `border: var(--border)`, `box-shadow: 4px 8px 0`, `position: sticky`, `top: var(--space-8)` — detached from viewport edges, card-like appearance
- **Width capping**: `margin-inline: max(var(--space-4), calc((100dvw - 1280px) / 2))` — aligns with `.paper-bg` at all viewports. On small screens: fixed `var(--space-4)` gap. On large screens: centers at 1280px. No `max-width` needed — the margins do the capping
- **HTML structure**: `.header-brand` > `.header-logo` (logo only) + `.header-links` (nav + buttons container)
- **Logo** (`.logo`): `6rem`, rotated `-15deg`, `translateY(15px)` to overflow header top and bottom equally. `line-height: 0` collapses its contribution to header height. `display: inline-block` (required for transform on `<a>`). Yellow with black text-stroke and text-shadow
- **Header contact button** (`.header-contact-btn`): `<a href="mailto:...">` in `.navBtn-container`, styled alongside header buttons. Placed before the dark mode toggle
- **Nav links** (4 items): Home, Progetti, Skills, Contatti — plain text on desktop (no card styling, no borders, no backgrounds). Font: `--font-reserve`, weight 700, color `--color-ink` (theme-aware)
- **Mobile**: nav hidden (`display: none`), hamburger + dark mode + contact buttons visible
- **Desktop** (`@media (min-width: 1024px)`):
  - Nav shown inline (`display: flex; position: static`) — resets all drawer styles
  - Nav `ul` switches to `flex-direction: row`
  - `.header-brand`: `display: flex; flex: 1; justify-content: center; gap: var(--space-8)`
  - `#menu-button`: `display: none`
  - **Drawer bleed fix**: resize listener in `main.js` removes `.is-open` from `navbar` and resets `bottoneMenu` aria when viewport ≥ 1024px
- **`header button` base**: 40×40px, yellow bg, `var(--border)`, `var(--shadow-sm)`, `transition: transform, box-shadow` (CSS handles all animations — no GSAP)
- **`#darkMode-Btn`**: `color: #000` pinned; `:active` for mobile tap; `:hover` inside `@media (hover: hover)` for desktop
- **Sun icon** (`id="sun"`, `viewBox="0 0 512 512"`) — shown in light mode
- **Moon icon** (`id="moon"`, `viewBox="0 0 20 20"`) — shown in dark mode. Two nested `<g transform>` to offset path coordinates. `fill-rule="evenodd"` for crescent shape
- **CSS show/hide**:
  ```css
  #darkMode-Btn #moon { display: none; }
  [data-theme="dark"] #darkMode-Btn #sun { display: none; }
  [data-theme="dark"] #darkMode-Btn #moon { display: block; }
  ```
- `aria-label="Toggle dark mode"` on the button

### Section Spacing

- `layout.css`: `section { padding-block: var(--space-20) }` (6rem) — global vertical breathing room for all sections
- Individual sections set only `padding-inline: var(--space-4)` (horizontal gutters) and let the global rule handle vertical spacing
- Exception: `.hero-inner` manages its own padding (`var(--space-16) var(--space-4)`) since the hero uses `min-height: 80vh` and has its own inner wrapper

### Anchor Scroll Offset

- All sections have `scroll-margin-top: 120px` to prevent the sticky header from covering section titles on anchor navigation

### Paper Wrapper

- **Element**: `<div class="paper-bg">` wraps `<main>` + `<footer>`. Header stays outside — it floats above the paper
- **CSS**: `margin-inline: max(var(--space-4), calc((100dvw - 1280px) / 2))` — same formula as navbar, aligns perfectly at all widths. `margin-top: var(--space-16)`, `border: var(--border)`, `box-shadow: 4px 8px 0 var(--color-black)`, `background-color: var(--color-bg)`
- **Grid color**: `--grid-color: rgba(0,0,0,0.08)` set on `.paper-bg` — inherited by all `.has-grid` sections inside. Body grid (outside paper) keeps default `gray`
- **Section backgrounds**: all removed from `#hero`, `#projects`, `#skills`, `#contact`, `footer` — they inherit the paper's `var(--color-bg)`

### Footer

- `border-top: var(--border)`, inherits paper background
- Simple centered text: "© 2026 MADE WITH ♡ Braida Matteo"
- Font: Inter (`--font-reserve`), 0.875rem

### What NOT to Do

- No comic-book/pop-art aesthetic (no Bangers font, no cartoon outlines, no manga references)
- No JoJo's Bizarre Adventure references (no "Stand", no onomatopoeia, no character quotes, no Japanese text)
- No overly rounded pill-shaped buttons — prefer neo-brutalist sharp or low-radius rectangles
- No blurred/soft shadows — always hard offset
- No generic "safe" design — this is neo-brutalism, be bold

## Content Decisions

| Aspect | Decision |
|---|---|
| Project cards | Text + GitHub repo link only, **no screenshots** for now |
| Avatar | Photo file at `assets/images/PXL_20250504_160419052.jpg` — pending: swap `<div class="hero-photo">` for `<img>` in HTML |
| Projects at launch | 1 real + 2 "Coming soon" styled cards |
| Skills | HTML, CSS, JS, Node.js, React, Docker, SQL, REST API — implemented with Devicon + inline SVGs |
| Contact | Direct mailto, GitHub, LinkedIn — buttons with inline SVG icons, flat row layout, GSAP pop-in animation. Also mailto button in header |
| Real addresses/links | Developer inserts these during implementation |
| Mobile menu v1 | **Side drawer** from right |

## Accessibility & UX Audit (from original mockup)

These issues must be addressed during implementation:

- Verify WCAG AA contrast on all colored elements with dark text
- `:focus-visible` states on all interactive elements
- `prefers-reduced-motion`: respect it — disable/reduce all GSAP animations and CSS transitions
- Drawer: `role="dialog"` + `aria-modal`, focus trap, ESC-to-close, focus return
- Hamburger: proper `aria-expanded` toggle
- Heading hierarchy must be correct (sequential, no skipped levels)
- Infinite animations must not drain battery — use `will-change` sparingly, pause off-screen
- Required meta: `<meta name="description">`, OG tags, favicon, skip link, proper alt text
- Scroll-based navigation needs visible indicators (dots/arrows)
- Any decorative Japanese text (if any remains) must have `lang="ja"`

## Project Structure

```
Portfolio_MatteoBraida/
├── index.html
├── assets/
│   ├── images/
│   └── icons/
├── css/
│   ├── main.css            ← orchestrator: @layer declarations + @import
│   ├── reset.css
│   ├── tokens.css           ← design tokens (colors managed by developer)
│   ├── base.css
│   ├── layout.css
│   └── components.css
├── assets/
│   └── design/
│       └── figma/           ← Figma exports (PNG), visual reference for implementation
└── js/
    └── main.js
```

When implementing a section, **always check `assets/design/figma/`** for the latest visual reference before writing code.

Layer order in `main.css`: `reset, tokens, base, layout, components` (utilities layer added only if needed).

## Restyling Task List

The project structure exists but all visual implementation is being redone. Treat this as a fresh start for styling and content.

| # | Task | Status |
|---|---|---|
| 0 | Dark mode (toggle button, CSS token swap, localStorage + OS preference) | Done |
| 1 | Update tokens.css with neo-brutalist design tokens | Done |
| 2 | Revise base typography and global styles | Done |
| 3 | Restyle header + nav + drawer (neo-brutalist) | Done (restyled as floating card, oversized rotated logo, plain text nav links, contact mailto button added) |
| 4 | Hero section with rotating starburst SVG (GSAP) | Done (starburst on mobile, desktop 2-col layout with photo frame + sparkle, CTA buttons removed — nav links replace them) |
| 5 | Projects section with cards | Done (carousel snap scroll, scrollable desc, 2 coming soon cards) |
| 6 | Skills section | Done (reworked to labeled tag rows: Frontend/Backend/Tools) |
| 7 | About section | Done (removed — bio moved to hero section as `.hero-bio` card, education card dropped) |
| 8 | Contact section | Done (card layout, 3D title, button icons, pop animation — styled per Penpot) |
| 9 | Footer | Done |
| 10 | Responsive desktop adaptation | Done (container max-width 1280px, header gap `--space-8`, projects 3-col grid, skills 4-col grid, contact buttons row) |
| 11 | GSAP animations (scroll-triggered, micro-interactions) | ⏳ In progress (contact pop-in done, hero starburst done, graph paper grid done, tagline typewriter + blinking cursor done) |
| 12 | Accessibility pass | Pending |
| 13 | SEO and meta tags | ⏳ In progress (`noindex, nofollow` meta added while site is in development — remove before going live) |
| 14 | Final polish | Pending |

## Open Questions

- **Title**: "Fullstack Web Developer" — verify if accurate or should be just "Web Developer" (credibility matters in interviews)
- **`defer` vs `async`** on script tag — introduce when relevant
- **Drawer a11y**: focus trap, ESC-to-close, focus return, `role="dialog"` — address at accessibility pass
- **Hamburger icon**: currently CSS-styled `<span>` bars — consider replacing with SVG for animated open/close transition
- **Design tool migration**: now using Penpot MCP server for new designs (contact section onwards). Figma references remain for older sections (hero, projects, skills)
- **Grid line color**: body uses `gray` (default fallback), paper sections use `rgba(0,0,0,0.08)` light / `rgba(255,255,255,0.15)` dark — resolved
- **Button hover press animation**: `.btn` and `.contact-btn` still need `@media (hover: hover)` wrapping to avoid stuck hover state on touch devices — deferred to accessibility pass.
- **New tokens added**: `--color-chartreuse: #7acc00` (sparkle fill), `--color-lime: #00ff19` (currently used for sparkle — may consolidate with chartreuse), `--color-sections` (theme-aware bg for hero/skills/footer: `#dcebfe` light / `#20294b` dark), `--color-tagline` (hero tagline text: `#000` light / `#ffffff` dark), `--color-skillSections` (skills row dividers: `#000000` light / `#ffffff` dark)

## Learning Priority

The developer has **limited experience with CSS animations and GSAP**. When there's a trade-off between "fast" and "educational", choose educational. Always explain the *why* behind technical choices.
