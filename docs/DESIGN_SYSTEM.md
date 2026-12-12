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

- **GSAP + ScrollTrigger (`HeroReveal`, `ScrollReveal`, `ParallaxFrame`):** Reserved for scroll-triggered entrances and controlled parallax (`transform`/`opacity` only, `gsap.context()` cleanup via `ctx.revert()`, skipped when `prefers-reduced-motion: reduce)`).
- **Motion (`MotionConfig reducedMotion="user"`):** Reserved for UI state transitions (mobile navigation drawer, filter drawer, gallery lightbox, FAQ accordion, portal modal, favorite tap micro-interaction).
- **Scrolling Policy:** Native browser scrolling is preserved intentionally (Lenis omitted) to guarantee zero scroll-hijacking and clean keyboard/reduced-motion accessibility.
- **Icons & Visual Assets:** `lucide-react` UI icons paired with local architectural photography in `apps/web/public/images/` and bespoke SVG floor plans in `apps/web/public/images/floorplans/`.
