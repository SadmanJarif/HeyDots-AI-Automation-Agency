# HeyDots Design System (`design.md`)

> Single source of truth for the visual language, design tokens, typography, components, motion, and accessibility standards of **HeyDots — AI Automation Agency** (`heydots.com`).

---

## 1. Brand Identity & Aesthetic Direction

- **Brand Name:** HeyDots
- **Tagline:** *Shaping the future of work with autonomous AI*
- **Theme Mode:** Dark-mode native (`<html class="dark">`). Light mode is not used.
- **Visual Personality:** High-contrast **Obsidian-to-Cobalt & Electric Violet** editorial-tech aesthetic. It pairs calm, authoritative editorial serif headlines (`Instrument Serif`) and a playful script wordmark (`Pacifico`) with precision monospace technical metadata (`JetBrains Mono`), deep obsidian glass cards, luminous violet/cyan accents, and living procedural visuals (pixel skylines, WebGL gradient blinds, animated mosaics, and interactive globes).

### Core Principles
1. **Obsidian Depth over Flat Black:** Surfaces layer subtly from pure `#000000` canvas to deep navy-obsidian cards (`#0b0d14` → `#181c2a`), separated by `1px` translucent white borders and top inset hairline highlights.
2. **Editorial Meets Engineering:** Display headlines feel human and high-craft (serif + tight tracking), while kickers, metrics, and CTAs signal technical rigor (uppercase monospace + subtle glow).
3. **Living Surfaces, Restrained Noise:** Cards and hero canvases breathe with slow ambient drift, rotating border beams, and cursor-reactive WebGL light—always respecting `prefers-reduced-motion`.
4. **Clear Conversion Hierarchy:** Primary actions stand out with glossy violet pills, crisp white hero buttons, or iridescent rainbow-bordered frames, while secondary actions stay recessed in translucent dark glass.

---

## 2. Color System & Tokens

### 2.1 Base CSS Variables (`src/index.css`)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#0a0d14` | Primary dark surface / modal & button inner fill |
| `--bg-card` | `#161920` | Standard dark card / secondary button fill |
| `--bg-card-elevated` | `#1c1f26` | Elevated card surface & hover fills |
| `--text-primary` | `#edf0f5` | Primary body & UI copy |
| `--text-muted` | `#aeb5c0` | Secondary body copy, subtitles, kickers |
| `--text-dim` | `#858b94` | Tertiary captions, dividers, muted labels |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline dividers, resting borders |
| `--border-card` | `rgba(255, 255, 255, 0.10)` | Standard card & dock borders |

### 2.2 Global Canvas & Surfaces
- **Root Canvas:** `#000000`
- **Global Radial Backdrop** (`components/ui/tailwind-css-background-snippet.tsx`):
  ```css
  background: radial-gradient(125% 125% at 50% 10%, #000 40%, #0523cc 90%, #0c38ff 100%);
  ```
- **Cobalt Pixel Hero Canvas** (`src/components/AboutPixelHero.css`):
  - Linear base: `#0522c7` → `#0523cc` (52%) → `#041eb4` (82%) → `#03158a` (100%)
  - Fades seamlessly into `#000000` via a `98px` bottom scrim (`.aph-bottom-fade`).
- **Standard Card Surface (`.bg-clavion-card`):**
  ```css
  background-image: linear-gradient(180deg, rgba(24, 28, 42, 0.96) 0%, rgba(11, 14, 23, 0.98) 100%);
  ```
- **Footer Surface (`DriftbarFooter`):** `#0b0d14` with vertical gradient `#131622` → `#0c0e16` → `#08090e` and subtle top-white, bottom-left cyan, and bottom-right violet radial glows.
- **Floating Navigation & Modals:** `rgba(12, 16, 24, 0.80–0.92)` (`#0c1018`) or `#12151f` with `backdrop-blur-xl`.

### 2.3 Brand & Accent Palette
| Role | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Electric Violet (Primary Accent)** | `#8b5cf6` / `#7c3aed` | Floating nav CTA, active badges, interactive hover borders, card glows |
| **Violet Highlight / Focus** | `#a78bfa` / `#c4b5fd` | Focus rings, icon accents, nav top hairline, scroll bar mid-stop |
| **Deep Violet** | `#5b3df5` / `#5d24ff` | Glossy AI button base, scroll progress bar start |
| **Cobalt Blue** | `#0523cc` / `#0c38ff` | Global radial glow, Pixel City hero backdrop |
| **Sky Cyan** | `#38bdf8` / `#66bcd3` / `#7dd3fc` | Text selection (`#66bcd3/30`), status dots, modal kickers, verified checkmarks |
| **Emerald (Live / Success)** | `#34d399` / `#10b981` | "Global Remote-First" status dot, automated workflow check discs |
| **Coral / Alert** | `#e06368` | Error states (e.g., 404 kicker), rainbow gradient stop |
| **Warm Gold** | `#ffc300` | Rainbow CTA border start stop |
| **Neon Pink / Magenta** | `#ff72e5` / `#e879f9` | Rainbow CTA border end stop, mosaic ambient orbs |

### 2.4 Process Step Multi-Color Semantic Palette (`ProcessStepCard.css`)
Each of the 4 delivery steps has its own HSL accent beam and bottom radial aura:
- **Step 01 (Cyan):** Primary `hsl(189, 92%, 58%)` · Beam `hsl(189, 100%, 52%)`
- **Step 02 (Violet):** Primary `hsl(265, 92%, 70%)` · Beam `hsl(265, 100%, 64%)`
- **Step 03 (Emerald):** Primary `hsl(156, 84%, 52%)` · Beam `hsl(156, 95%, 48%)`
- **Step 04 (Magenta):** Primary `hsl(324, 92%, 66%)` · Beam `hsl(324, 100%, 58%)`

### 2.5 Signature Gradients
- **Metallic Silver Headline (`.text-clavion-gradient`):** `linear-gradient(89deg, rgb(237, 240, 245) 0%, rgb(174, 181, 192) 100%)`
- **Iridescent Rainbow CTA Frame (`.bg-clavion-rainbow`):** `linear-gradient(90deg, #ffc300 0%, #66bcd3 28.83%, #e06368 60.81%, #ff72e5 100%)`
- **Glossy AI Pill (`.pb-ai-button`):** `linear-gradient(180deg, #a67dff 0%, #7a45ff 45%, #5d24ff 100%)`
- **Scroll Progress Bar (`.scroll-progress-bar`):** `linear-gradient(90deg, #5b3df5, #a78bfa, #3b82f6)`
- **Final CTA Banner WebGL Blinds:** `["#38bdf8", "#6366f1", "#8b5cf6", "#c084fc", "#231955", "#090d1a"]`

---

## 3. Typography

Five Google Fonts are loaded in `index.html`, each with a strict semantic role:

| Font Family | Utility / Class | Weights | Role |
| :--- | :--- | :--- | :--- |
| **Pacifico** | `.font-pacifico` | `400` | Exclusively for the `HeyDots` brand wordmark (header, floating nav, footer, 404). |
| **Instrument Serif** | `.aph-serif-title` | `400` (regular & italic) | Hero display `<h1>` headings on Home and About pages. |
| **Inter** | Default (`html`) | `400–700` | Primary body copy, UI controls, standard section headings, forms, navigation. |
| **Plus Jakarta Sans** | `.hm-shell`, `.fcb-heading` | `400–800` | Feature mosaic cards (`AutomationMosaicSection`) and Final CTA Banner headlines. |
| **JetBrains Mono** | `.font-mono-tech` | `400–600` | Section kickers, eyebrows, uppercase button labels, step tags, status strips, code snippets. |

### Type Scale & Rhythm
- **Hero Display (`H1`):** `Instrument Serif`, `font-weight: 400`, `line-height: 0.98`, `letter-spacing: -0.024em`, fluid size `clamp(2.08rem, min(6.2vw, 8.4vh), 4.75rem)`.
- **Section Headings (`H2`):** `Inter` (`.text-clavion-gradient`), `font-weight: 500`, `line-height: 1.15–1.16`, `letter-spacing: -0.03em`, fluid size `clamp(1.7rem, 3.5vw, 2.75rem)`.
- **Card Titles (`H3`):** `20px–22px` (`1.25rem–1.375rem`), `font-weight: 500–600`, `letter-spacing: -0.02em`.
- **Body Copy:** `14px–16px`, `line-height: 1.58–1.65`, `#aeb5c0` on obsidian cards or `#dce8ff/90` on cobalt hero.
- **Section Kickers & Eyebrows:** `JetBrains Mono`, `10.5px–12px`, `uppercase`, `letter-spacing: 0.12em–0.16em`, `#aeb5c0`.
- **Wordmark Scale:**
  - Hero topbar: `clamp(1.85rem, 3.8vh, 2.3rem)`
  - Floating bottom nav: `18px`
  - Footer header: `30px–34px`
  - Footer oversized watermark: `clamp(3.2rem, 13.5vw, 8.25rem)`

---

## 4. Layout, Grid & Spacing

- **Max Content Width:** `1200px` (`max-w-[1200px] mx-auto`), centered.
- **Horizontal Page Gutter:** `px-4 sm:px-5` (`16px` mobile, `20px` tablet/desktop).
- **Section Vertical Rhythm:** `py-12` to `py-24` depending on density; `scroll-mt-20` on anchor targets (`#home`, `#service`, `#process`, `#contact`).
- **Bottom Dock Clearance:** Footer wrapper uses `pb-24 md:pb-28` so the fixed bottom floating navigation never obscures footer copyright/links.
- **Responsive Breakpoints:** Standard Tailwind v4 (`sm: 640px`, `md: 768px`, `lg: 1024px`).
- **Proportional Container-Query Stages:**
  - `AutomationMosaicSection` uses `container-type: inline-size` with `--u: calc(100cqi / 1374)` so the 3-column bento composition scales proportionally on desktop (`1374×666`) and adapts cleanly on tablet/mobile.
  - `FinalCtaBanner` uses `container-type: size` (`aspect-ratio: 2.4 / 1`, `min-height: 23rem`) with `cqw`/`cqh` fluid typography and spacing.

---

## 5. Elevation, Borders & Radii

### Border Radius Scale
| Element | Radius |
| :--- | :--- |
| Small icon badges / chips | `6px` – `9.5px` |
| Standard buttons & inputs | `11px` – `12px` |
| Standard cards & modals | `18px` – `20px` |
| Mosaic cards & mobile nav drawer | `22px` – `24px` |
| Footer container & CTA banner | `24px` – `28px` |
| Pills, floating nav dock, avatars | `9999px` (`rounded-full`) |

### Shadow & Highlight Recipes
- **Resting Card (`.bg-clavion-card`):**
  ```css
  box-shadow:
    inset 0 1px 0 0 rgba(255, 255, 255, 0.08),
    0 14px 36px -8px rgba(0, 0, 0, 0.65);
  ```
- **Hovered Interactive Card (`.bg-clavion-card:hover`):**
  - Border shifts to `rgba(139, 92, 246, 0.52)`
  ```css
  box-shadow:
    inset 0 1px 0 0 rgba(167, 139, 250, 0.22),
    0 22px 55px -10px rgba(124, 58, 237, 0.24),
    0 12px 30px -8px rgba(0, 0, 0, 0.78);
  ```
- **Floating Glass Dock:** `border-white/10`, `backdrop-blur-xl`, top centered `1px` violet sheen (`via-[#a78bfa]/80`), deep drop shadow `0 18px 50px -22px rgba(0,0,0,0.9)`.

---

## 6. Core Components

### 6.1 Buttons & CTAs
All interactive buttons enforce a minimum `44px` touch target (`min-h-[44px]`).

1. **`GlossyAiButton` (`.pb-ai-button` — `src/components/PillButtons.tsx`)**
   - **Use for:** Primary mid-page conversion CTAs (*Talk to an Expert*, *Schedule a Consultation*).
   - **Style:** Pill-shaped (`999px`), vertical purple gloss gradient (`#a67dff` → `#7a45ff` → `#5d24ff`), subtle halo ring (`6px` → `10px` on hover), internal top sheen + stippled noise overlay, trailing `✦` sparkle.
2. **`RainbowButton` (`src/components/RainbowButton.tsx`)**
   - **`variant="rainbow"`:** `1.5px` iridescent rainbow border (`.bg-clavion-rainbow`) wrapping a `#0a0d14` inner surface, monospace uppercase `12px` label, leading icon badge (transitions to `#8b5cf6` on hover), dual-sliding text animation, and diagonal arrow swap.
   - **`variant="dark"`:** Secondary metallic-border dark button (`.bg-clavion-dark-btn-border`, `#161920` inner surface) for *Book an Intro Call*, *Read Full Story*, etc.
3. **Hero CTA Pair (`.aph-btn-primary` / `.aph-btn-secondary` — `AboutPixelHero.css`)**
   - **Primary:** Crisp solid `#ffffff` background, `#09132e` text, `12px` radius, soft blue hover glow.
   - **Secondary:** Obsidian `#10131c` background, `#ffffff` text, `1px` translucent border.
4. **`BookCallButton` (`src/components/PillButtons.tsx`)**
   - Outlined translucent pill (`border-white/25 bg-white/[0.04]`) with phone and northeast arrow icons, linking directly to Cal.com (`INTRO_CALL_URL`).
5. **Final CTA Banner Buttons (`components/ui/final-cta-banner.tsx`)**
   - Primary: Cyan-to-violet pill (`linear-gradient(135deg, #38bdf8 0%, #6366f1 48%, #a855f7 100%)`).
   - Secondary: Underlined text link with soft violet underline (`rgba(196, 181, 253, 0.42)`).

### 6.2 Section Kicker (`SectionKicker` in `RainbowButton.tsx`)
Centered monospace uppercase label flanked by two `32px–56px` horizontal `1px` lines fading outward to transparent (`rgba(133, 139, 148, 0.45)` → `rgba(10, 13, 20, 0)`).

### 6.3 Floating Bottom Navigation (`FooterAndNav.tsx`)
- Centered, `z-40`. At the bottom from `md` up; at the **top** on phones, because phone browsers draw their own toolbar over anything pinned to the bottom.
- **Desktop (`md+`):** Single pill dock containing the `HeyDots` script logo, 5 nav links (`Services`, `Process`, `Blog`, `About`, `Contact`) with pill active state (`bg-white/[0.08]`), and a `#8b5cf6` *Book a call* pill.
- **Mobile (`< md`):** Compact pill bar with wordmark, *Book a call* pill, and hamburger/close toggle that opens a sheet that drops from the top. Groups of similar cards use the `.swipe` class (`src/index.css`) to become a sideways swipe row.

### 6.4 Cards & Containers
- **Standard Bento / Feature Card:** `rounded-[18px]`, `border border-[#858b94]/20`, `.bg-clavion-card` + `.premium-interactive-card`.
- **Process Step Card (`.process-uiverse-card`):** `1.5px` outer frame housing an 8s rotating colored beam (`.process-uiverse-border`), obsidian mesh inner surface with bottom colored aura, inset top glass shadow, checklist bullets with glowing colored check discs, and expandable workflow chips.
- **Testimonials Stack (`TestimonialsFaqBlog.tsx`):** 3-card overlapping deck (`0°`, `+3°`, `-3°`) that auto-cycles every `5.2s` and pauses on hover.
- **Consultation Modal (`FooterAndNav.tsx`):** `max-w-[480px]`, `rounded-[20px]`, `#12151f` surface, `bg-black/75 backdrop-blur-sm` scrim, full keyboard focus trap, Escape-to-close, and body scroll lock.

### 6.5 Footer (`DriftbarFooter.tsx`)
- Contained `rounded-[24px] sm:rounded-[28px]` dark graphite-obsidian card with a top silver-ice `1px` hairline highlight and subtle bottom dot-grid texture.
- 12-column grid: 5 cols brand + "Global Remote-First" emerald status pill + email/call pills; 7 cols split into `Explore`, `Connect`, and `Legal` link columns.
- Anchored by an oversized platinum-glass `HeyDots` script wordmark and a bottom copyright + `HEYDOTS.COM` + `Top ↑` bar.

---

## 7. Signature Visual Motifs

| Motif | Component | Visual Role |
| :--- | :--- | :--- |
| **Cobalt Pixel City Hero** | `PixelCityBackdrop.tsx`, `AboutPixelHero.css` | Procedural `<canvas>` pixel rain, twinkling skyline, and floating pixel icons on Home & About heroes. |
| **Automation Feature Mosaic** | `AutomationMosaicSection.tsx` | Multi-card animated bento with live notification toasts, floating tool chips, patrolling cursor, and drifting color orbs. |
| **WebGL Gradient Blinds** | `components/ui/final-cta-banner.tsx` | Interactive WebGL2 shader slats with cursor-tracking spotlight, hover tilt, and click ripple. |
| **Interactive 3D Globe** | `components/ui/contact-with-globe.tsx` | D3 + TopoJSON globe integrated into the Contact page. |
| **ASCII Wave / Gradient** | `AsciiWaveBackground.tsx`, `GradientASCII.tsx` | Subtle monospace technical texture for dark sections. |

---

## 8. Motion & Interaction Guidelines

- **Primary Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (`HERO_EASE` / `SMOOTH_EASE`) — snappy deceleration with zero bounce for reveals, button transitions, and card hovers.
- **Entrance Reveals:** Scroll-triggered `motion` reveals use `opacity: 0 → 1`, `y: 12–20 → 0`, `viewport={{ once: true, amount: 0.2–0.25 }}`, duration `0.5s–0.7s`.
- **Hover Micro-Interactions:**
  - Buttons & cards lift `-2px` to `-4px` (`hover:-translate-y-0.5` / `whileHover={{ y: -4 }}`).
  - Active presses compress slightly (`active:scale-[0.98–0.99]`).
  - Infinite marquees (`animate-marquee-left`, `animate-marquee-right`, `animate-code-scroll`) always pause on hover.
- **Scroll Indicator:** Fixed `3px` top `.scroll-progress-bar` bound to `useScroll().scrollYProgress`.
- **Reduced Motion:** All CSS keyframe animations (marquees, pulses, rotating beams, floating pixel icons) and WebGL idle motion explicitly disable or simplify under `@media (prefers-reduced-motion: reduce)`.

---

## 9. Accessibility Standards

- **Skip Link:** Visually hidden `Skip to main content` link at top of `App.tsx`, revealed on keyboard focus (`bg-[#66bcd3] text-black`).
- **Focus Indicators:** High-contrast `2px` `focus-visible` outlines (`#c4b5fd` on dark/violet surfaces, `#93c5fd` on cobalt hero).
- **Touch Targets:** Minimum `44×44px` on all buttons, modal close controls, and primary links.
- **Dialog & Drawer Semantics:** Modals and the mobile navigation drawer implement `role="dialog"`, `aria-modal="true"`, `aria-labelledby`/`aria-label`, Tab focus trapping, Escape dismissal, and focus restoration on close.
- **Live Regions:** Form confirmation states use `role="status"` and `aria-live="polite"`.

---

## 10. File Reference Map

| Concern | Source File(s) |
| :--- | :--- |
| Fonts, Meta, Theme Color | `index.html` |
| Design Tokens, Card & Button CSS, Animations | `src/index.css` |
| App Shell, Routing, Scroll Progress | `src/App.tsx` |
| Global Obsidian-to-Cobalt Backdrop | `components/ui/tailwind-css-background-snippet.tsx` |
| Home & About Pixel Hero | `src/components/HeroSection.tsx`, `src/components/AboutPixelHero.css`, `src/components/PixelCityBackdrop.tsx` |
| Primary & Secondary Buttons, Section Kicker | `src/components/PillButtons.tsx`, `src/components/RainbowButton.tsx` |
| Feature Mosaic Bento | `src/components/AutomationMosaicSection.tsx`, `src/components/AutomationMosaicSection.css` |
| Process Step Beam Cards | `src/components/ProcessStepCard.css`, `src/components/WhyChooseUsAndProcess.tsx` |
| Final WebGL CTA Banner | `components/ui/final-cta-banner.tsx` |
| Floating Bottom Nav & Modals | `src/components/FooterAndNav.tsx` |
| Footer | `src/components/DriftbarFooter.tsx` |
