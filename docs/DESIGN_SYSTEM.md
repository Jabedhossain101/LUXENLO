# Luxenlo — Design System

## 1. Brand & Aesthetic Philosophy

- **Brand:** Luxenlo
- **Tagline:** _Beyond Ordinary Living_
- **Direction:** Ultra-luxury architectural editorial aesthetic inspired by high-craft international residences—prioritizing generous whitespace, crisp hairline borders, restrained contrast, and timeless typography over flashy gradients or generic SaaS templates.

---

## 2. Color Palette

| Token                 | Hex       | Role                                                                                 |
| :-------------------- | :-------- | :----------------------------------------------------------------------------------- |
| `--color-lux-primary` | `#14251E` | Deep Architectural Forest Green — hero surfaces, primary buttons, editorial headings |
| `--color-lux-accent`  | `#D6BF8B` | Warm Champagne Gold — hairline borders, eyebrows, luxury badges, active highlights   |
| `--color-lux-bg`      | `#F7F5EF` | Warm Alabaster Canvas — primary light background                                     |
| `--color-lux-dark`    | `#101512` | Obsidian Charcoal — body typography, dark editorial sections, footer                 |

---

## 3. Typography

- **Heading Font (`--font-serif`):** `Cormorant Garamond` (weights `400`, `500`, `600`, `700`)
- **Body Font (`--font-sans`):** `Manrope` (weights `400`, `500`, `600`, `700`)
- **Delivery:** Self-hosted via `@fontsource/cormorant-garamond` and `@fontsource/manrope` in `apps/web/src/app/layout.tsx` so typography renders reliably offline and in deterministic CI builds.

---

## 4. Shared UI Primitives (`@luxenlo/ui`)

Implemented in Phase 01:

- `Container` — Responsive horizontal rhythm (`narrow`, `default`, `wide`)
- `SectionHeading` — Editorial eyebrow + serif display heading + restrained subtitle (`light` / `dark` tones)
- `SurfaceCard` — Crisp hairline-bordered container (`light` / `dark` tones)
- `Badge` — `gold`, `forest`, `subtle`, and `status` pill variants
- `Button` — `primary`, `secondary`, and `ghost` variants with visible keyboard focus outlines
- `cn()` — Class merging utility (`clsx` + `tailwind-merge`)

---

## 5. Accessibility & Motion Standards

- **Contrast:** Light and dark combinations maintain WCAG AA readability.
- **Keyboard Navigation:** Semantic landmarks (`header`, `nav`, `main`, `footer`), skip-to-content link, and high-visibility focus rings.
- **Reduced Motion:** `globals.css` enforces `@media (prefers-reduced-motion: reduce)` globally, disabling non-essential transitions and smooth scrolling when requested by the user's OS.

---

## 6. Planned Design System Additions (Phase 03+)

- **shadcn/ui** interactive primitives (dialogs, drawers, command search, data tables, tabs) built atop Tailwind v4 and Luxenlo tokens
- **GSAP + Motion + Lenis** smooth editorial scrolling and restrained architectural reveal choreography (all strictly gated behind reduced-motion checks)
