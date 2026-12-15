# Luxenlo — Design System

## 1. Brand & Aesthetic Philosophy

- **Brand:** Luxenlo
- **Tagline:** _Beyond Ordinary Living_
- **Direction:** Ultra-luxury architectural editorial aesthetic prioritizing generous whitespace, crisp hairline borders, restrained contrast, asymmetric gallery compositions, and timeless serif/sans typography over generic SaaS templates or flashy gradients.

---

## 2. Semantic Design Tokens (`apps/web/src/app/globals.css`)

| Token                                        | Value                            | Role                                                               |
| :------------------------------------------- | :------------------------------- | :----------------------------------------------------------------- |
| `--lux-primary` / `--color-lux-primary`      | `#14251E`                        | Deep Emerald — hero surfaces, primary actions, headings            |
| `--lux-primary-hover`                        | `#1D352B`                        | Deep Emerald hover state                                           |
| `--lux-accent` / `--color-lux-accent`        | `#D6BF8B`                        | Champagne Gold — hairline borders, eyebrows, luxury badges         |
| `--lux-accent-strong`                        | `#C2A66B`                        | Muted Gold for high-legibility light-surface accents & focus rings |
| `--lux-bg` / `--color-lux-bg`                | `#F7F5EF`                        | Warm Ivory — primary editorial canvas                              |
| `--lux-surface`                              | `#FFFFFF`                        | Crisp architectural card surface                                   |
| `--lux-surface-muted`                        | `#EFECE3`                        | Warm stone alternating section background                          |
| `--lux-dark` / `--color-lux-dark`            | `#101512`                        | Charcoal Black — body ink, dark editorial panels, footer           |
| `--lux-radius-xs` / `--lux-radius-sm`        | `2px` / `4px`                    | Architectural square-leaning corners                               |
| `--lux-duration-fast` / `base` / `editorial` | `180ms` / `320ms` / `700ms`      | Controlled motion pacing                                           |
| `--lux-ease-editorial`                       | `cubic-bezier(0.22, 1, 0.36, 1)` | Decelerated architectural easing curve                             |
| `--lux-z-sticky` / `drawer` / `modal`        | `40` / `50` / `60`               | Predictable overlay layering                                       |

---

## 3. Typography

- **Heading Font (`--font-serif`):** `Cormorant Garamond` (weights `400`, `500`, `600`, `700`)
- **Body Font (`--font-sans`):** `Manrope` (weights `400`, `500`, `600`, `700`)
- **Delivery:** Self-hosted via `@fontsource/cormorant-garamond` and `@fontsource/manrope` in `apps/web/src/app/layout.tsx` so typography builds deterministically offline and in CI.

---

## 4. Shared UI Primitives (`@luxenlo/ui`)

- `Container`, `SectionHeading`, `SurfaceCard`, `Badge`, `Button` + `buttonVariants` (`primary`, `secondary`, `gold`, `ghost`, `subtle`)
- `Divider` (`light`, `dark`, `gold`)
- `Breadcrumb` (accessible semantic `<nav aria-label="Breadcrumb">`)
- `EmptyState`
- `DemoNotice` (transparent indicator for demonstration catalog & pre-backend workflows)
- `cn()` class merge utility (`clsx` + `tailwind-merge`)

---

## 5. Motion, Accessibility & Visual Assets

- **GSAP + ScrollTrigger (`HeroSlider`, `Reveal`, `ImageReveal`, `WordReveal`, `ParallaxFrame`):** Reserved for cinematic hero sequencing, masked word entrances, clip-path curtain reveals, and scrubbed parallax (`gsap.context()` cleanup via `ctx.revert()`, skipped when `prefers-reduced-motion: reduce)`, backed by a pre-paint `.js` motion gate with 3.5s CSS fallback so content is never permanently hidden).
- **Motion (`MotionConfig reducedMotion="user"`):** Reserved for UI state transitions (mobile navigation drawer, filter drawer, gallery lightbox, FAQ accordion, portal modal, favorite tap micro-interaction).
- **Scrolling Policy:** Native browser scrolling is preserved intentionally (Lenis omitted) to guarantee zero scroll-hijacking and clean keyboard/reduced-motion accessibility.
- **Icons & Visual Assets:** `lucide-react` + custom directional SVG arrows (`@luxenlo/ui`) paired with self-hosted original architectural `.jpg` assets in `apps/web/public/images/` (generated exclusively for Luxenlo; optimized at runtime to AVIF/WebP via `next/image`), 2 bespoke monogram SVGs (`agent-2.svg`, `agent-3.svg`), and 3 architectural floor plan SVGs (`apps/web/public/images/floorplans/`).

---

## Phase 02.2 Creative Transformation Addendum

### Coordinated Multi-Theme Palette

- **Midnight Navy:** `#101820` — Dark cinematic showcases, scrolled sticky navigation, night hero base, monumental footer, primary ink on light surfaces.
- **Mediterranean Blue:** `#183F76` — Exclusive Destinations showcase and editorial italic emphasis.
- **Coastal Blue:** `#B5CEDB` (and soft tint `#D9E6EE`) — Brand Manifesto band, Featured Advisors surface, and property detail header band.
- **Warm Ivory:** `#F4F1E8` — Primary editorial light surface and reading canvas.
- **Champagne Gold:** `#C5A87C` (dark-surface accents, hairlines, primary hero/header CTAs; `#785F36` on light surfaces for WCAG AA contrast).
- **Heritage Emerald:** `#14251E` — Preserved signature heritage tone used inside advisor monogram cards and brand continuity moments.

### Editorial Typography System (Self-Hosted `@fontsource/*`)

- **Display Serif:** `Bodoni Moda` (`400`, `400-italic`, `500`) — Monumental high-contrast Didone headlines (`type-monument`, `type-display`, `type-title-xl`, `type-title-lg`).
- **Editorial Serif:** `Cormorant Garamond` (`300`–`600`, italic) — Refined subtitles, card titles, and italic emphasis.
- **Calligraphic Script Accent:** `Pinyon Script` (`400`) — Signature editorial accents (`type-script`, e.g., _"Beyond Ordinary Living"_).
- **Body & UI Sans:** `Manrope` (`400`–`700`) — Clean, legible body copy, navigation, and form controls.

### Motion Architecture & Hero Day/Night System

- **GSAP + ScrollTrigger:** `BrandIntro` (session-once, interruptible curtain), `ScrollProgress` (hairline top indicator), `HeroSlider` (matched 4K `BY DAY` / `BY NIGHT` crossfade, smooth `1.08 → 1.0` zoom, staggered word/CTA reveals, progress bar), `WordReveal`, `ImageReveal`, `ParallaxFrame`, and `Reveal`.
- **Motion (`motion/react`):** `PageTransition` (route transitions + `ScrollTrigger.refresh()`), `layoutId` hero ambiance pill indicator, mobile drawer, and modal transitions.
- **Reduced Motion:** All animations honor `prefers-reduced-motion: reduce`; `BrandIntro` and `ScrollProgress` disable automatically.
- **Matched 4K Day/Night Hero Assets:** `hero-estate-day.jpg` and `hero-estate-night.jpg` (`3840×2561`, Pexels License Photo 28054849, pixel-locked color-graded pair of the same Mediterranean villa), supplemented by `hero-twilight-1.jpg` (`3840×2560`, Unsplash License) and `hero-twilight-3.jpg` (`3840×2560`, Unsplash License).
- **Advisor Identity:** All demonstration advisors use the dynamic `AdvisorMonogram` SVG card component (deep emerald gradient, champagne-gold decorative framing, dynamic initials and location) rather than stock or AI-generated human portraits.
