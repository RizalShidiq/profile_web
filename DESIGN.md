# DESIGN.md — Rizal Shidiq Freelance Web Developer Profile

## Design Read
Reading this as: Editorial freelance web developer portfolio for business owners, agencies, and technical leads, in a warm structured editorial style with working light and dark modes, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Identity & Personality
- **Owner:** Rizal Nur Afifuddin Shidiq (Freelance IT Programmer & Full-Stack Web Developer, Jakarta, Indonesia)
- **Voice:** Direct, grounded, evidence-first. Shows real shipped systems, live demos, and engineering discipline rather than marketing hype.
- **Identity Motif:** Numbered editorial ledger (`01`..`06`), crisp `1px` structural rules separating work and services, and asymmetric split columns pairing structured metadata with real product screenshots.

## Dials
- `ENERGY 2` (Balanced editorial presence: warm paper surface, confident serif headlines, single terracotta accent)
- `RHYTHM 3` (Varied section compositions: asymmetric hero ledger -> full-width flagship showcase -> 2-column paired case studies -> compact archive rows -> sticky-intro service ledger + 4-stage workflow -> split bio & technical matrix -> split contact & project brief builder)
- `MOTION 2` (Purposeful transitions: smooth tab/filter updates, crisp modal open/close, subtle IntersectionObserver section entrance respecting `prefers-reduced-motion`)

## Palette (WCAG AA Verified via `contrast-check.py`)
- **Core Neutrals (Light — Default):**
  - Canvas: `#F7F4EE` (warm archival paper, avoids sterile flat white)
  - Elevated Surface: `#FFFDF9`
  - Secondary Band: `#EFEAE0`
  - Primary Ink: `#181715` (16.32:1 on canvas)
  - Secondary Ink: `#4E4A44` (8.01:1 on canvas, 7.34:1 on band)
  - Structural Border: `#D8D1C5` | Input Border: `#7A7368` (4.61:1 on surface)
- **Core Neutrals (Dark — Toggleable):**
  - Canvas: `#141311` (warm charcoal-espresso)
  - Elevated Surface: `#1D1B18`
  - Secondary Band: `#24211D`
  - Primary Ink: `#F3EFE7` (16.19:1 on canvas)
  - Secondary Ink: `#B8B0A4` (8.65:1 on canvas) / `#C2BAB0` (8.35:1 on band)
  - Structural Border: `#35312B` | Input Border: `#857D71` (4.23:1 on surface)
- **Single Deliberate Accent:**
  - Light Accent: `#A63B14` (5.87:1 text on canvas; 6.45:1 white text on CTA; hover `#872E0E` at 8.65:1)
  - Dark Accent: `#F0855B` (7.26:1 text on dark canvas and `#141311` ink on dark CTA)
  - Usage rule: Primary CTA button, active filter indicator, and key editorial link hover only. Never sprayed across every heading or card.

## Typography
- **Display / Headings:** `Fraunces` (optical-size variable serif — warm editorial authority, distinct from default sans templates)
- **Body / UI:** `Plus Jakarta Sans` (clean geometric humanist sans designed in Indonesia with crisp Indonesian legibility)
- **Technical Metadata / Index:** `IBM Plex Mono` (restricted to small `0.75rem–0.85rem` index labels, stack tags, and repo paths — never large headings)
- **Scale:** Fluid `clamp()` headings (`h1`, `h2`, `h3`) so 200% zoom and 360px–1440px viewports stay balanced without clipping.

## Decision Log (R-31)
- **Palette:** Warm archival paper + deep terracotta separates the portfolio from generic dark/blue-purple developer templates while staying calm enough for real screenshots to stand out.
- **Layout:** Asymmetric editorial splits and varied section structures match `RHYTHM 3` and keep every project sized proportionally to its engineering weight (`ResponSIGAP` full-width flagship vs `Bookshelf App` compact archive row).
- **Typography:** Pairing `Fraunces` with Indonesian-designed `Plus Jakarta Sans` balances editorial craft with crisp UI scannability in both Bahasa Indonesia and English.
- **Borders & Radius:** Sharp-editorial radii (`4px` inputs/tags, `8px` cards/frames, `6px` buttons — never uniform pill shapes across every component) reinforce visual hierarchy.
- **Shadows:** Flat ground plane by default; soft shadow reserved strictly for floating dialog modals and screenshot frames to mark elevation.
- **Assets:** Uses authentic screenshots captured directly from Rizal's live repos (`ResponSIGAP`, `Laptop Advisor AI`, `Cozy Pastel Pegboard`), typographic wordmark `Rizal Shidiq` (no fabricated logo), and zero unverified stats or fake testimonials.
