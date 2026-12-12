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
