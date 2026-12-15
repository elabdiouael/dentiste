# Design library — `src/components/ui`

Every visual element lives in **its own folder entry: one `.tsx` + one `.module.css`**.
To change how something looks or moves, open only its `.module.css`.

| Folder | Elements |
| --- | --- |
| `animations/` | `reveal` (scroll / load entrance), `split-text` (word-by-word titles), `marquee` (infinite loop), `scroll-progress` (top bar), `page-transition` (fade between pages), `pointer-effects` + `touch-effects` (global engines, see below) |
| `backgrounds/` | `aurora-background` (drifting colour blobs), `grid-background`, `noise-overlay` |
| `interactive-background/` | `interactive-background` — dot grid that lights up around the cursor (drifts by itself on phones) |
| `cursor/` | `cursor-follower` — ring that trails the mouse and changes shape on links / images / text fields (desktop only) |
| `buttons/` | `button` (CTA: colour wipe, light sweep, arrow swap, magnetic), `icon-button` (circle → square + brand fill), `menu-toggle` (burger → ✕), `back-to-top` (scroll-progress ring) |
| `badges/` | `eyebrow` (pill with pulsing dot + sheen), `rotating-badge` (circular rotating stamp) |
| `cards/` | `spotlight-card` (base surface: cursor glow, lit border, 3D tilt), `service-card`, `highlight-card`, `step-card`, `review-card`, `pillar-card`, `check-card`, `gallery-card`, `floating-chip`, `info-row`, `mini-service-card` |
| `media/` | `parallax-image` (scroll parallax + 3D tilt + glare) |
| `navigation/` | `nav-link` (text roll + pill), `footer-link` (arrow slide), `mobile-menu` (circular reveal + cascade) |
| `typography/` | `section-heading` |

## How hover effects work

`animations/pointer-effects.tsx` is mounted once in `app/[lang]/layout.tsx`. It listens to the mouse
and writes CSS variables on elements that opt in with a data attribute, so components stay server components:

- `data-spotlight` → `--mx` / `--my` (cursor position inside the element)
- `data-tilt="8"` → `--rx` / `--ry` (3D tilt, max degrees)
- `data-magnetic="0.3"` → `--tx` / `--ty` (element leans toward the cursor)
- `data-cursor="view"` → the cursor follower becomes a big “+” disc

## Phones (no hover)

`animations/touch-effects.tsx` gives touch screens the same effects. It sets `data-active` on elements with `data-fx`:

- `data-fx="touch"` → active while the finger is on it (buttons, chips, links)
- `data-fx="view"` → also active while it crosses the middle of the screen during scroll (cards, images)

Every `@media (hover: hover) { … :hover … }` block in a module has a twin `@media (hover: none) { … [data-active] … }`.
When you change a hover effect, change its twin too. The touch point is written to `--mx` / `--my`,
so glows and the button colour fill start under the finger.

## Performance rules

- Never animate a CSS custom property continuously (it re-styles the whole subtree every frame); move things with `translate` / `transform`.
- No `backdrop-filter` or `mix-blend-mode` on large or fixed elements on phones.
- The main above-the-fold image must not start at `opacity: 0` (use `Reveal effect="zoom"`) so the first paint stays fast.

## Rules

- Design tokens (colours, shadows, radii, easings `--ease-out-expo`, `--ease-spring`) come from `app/globals.css` (`@theme static`).
- Module CSS is wrapped in `@layer components`, so Tailwind classes passed through `className` always win.
- Hover-only effects sit in `@media (hover: hover)`; touch screens get `:active` press feedback and
  scroll-driven animations instead. `prefers-reduced-motion` is respected everywhere.
- Animate only `transform`/`translate`/`scale`/`rotate`, `opacity`, `clip-path`, colours — never layout properties.
