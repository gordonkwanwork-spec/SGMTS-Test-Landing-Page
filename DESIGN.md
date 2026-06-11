# DESIGN.md — SGMTS Landing Page

## Color (OKLCH, Committed strategy)

Deep teal ink carries hero, route map, footer (~45% of surface). Warm green-tinted paper between. Orange (vehicle livery) is the kinetic accent: moving dot, interchange rings, hovers, indices. Brand blue→green gradient lives only in route strokes.

- `--paper: oklch(97% 0.012 150)` warm paper
- `--paper-dim: oklch(94% 0.02 155)` tinted band
- `--ink: oklch(24% 0.04 215)` text on paper
- `--deep: oklch(29% 0.052 210)` drench surface
- `--deeper: oklch(20% 0.04 215)` footer / depth
- `--mist: oklch(88% 0.02 190)` text on deep
- `--green: oklch(66% 0.13 163)` brand green
- `--teal: oklch(75% 0.1 192)` brand teal
- `--blue: oklch(60% 0.1 235)` brand blue
- `--orange: oklch(71% 0.17 48)` accent

## Typography

- Single committed family: **Archivo** variable (wdth 62–125, wght 100–900).
  - Display: width 125 (expanded), weight 800–900, tracking -0.015em. Signage voice.
  - Body: width 100, weight 400–500. 65ch cap.
  - Eyebrows: 0.72–0.8rem caps, letter-spacing 0.16em, weight 600.
- Chinese accents: **Noto Sans HK** (project name, vertical-rl in hero).
- Numerals: tabular-nums for stats ledger.
- Scale: fluid clamp, ratio ≥1.3 between steps.

## Motion

GSAP 3 + ScrollTrigger + SplitText (CDN). Ease: expo.out / power4.out only. Hero load choreography (masked line reveals, circuit trace draw, looping dot via MotionPathPlugin). Route schematic scrub-drawn through section scroll, orange dot rides the path. Render images parallax inside overflow-hidden frames. Counters on enter. All gated behind `prefers-reduced-motion`.

## Layout

- Container 1320px, padding-inline clamp(1.25rem, 4vw, 4rem).
- Asymmetric: hero type column + tall image panel; route section sticky-left text / tall schematic right; feature chapters alternate.
- Stats as a typographic ledger (hairline rows, giant right-aligned numerals), never stat cards.
- Marquee strip of feature labels as a section divider (signage vibe).

## Components

- `.eyebrow`, `.display`, `.ledger-row`, `.chapter`, `.news-row` (date / title / arrow), `.pill` external-link buttons, route SVG schematic (solid Phase 1, dashed remaining phase, orange interchange rings, depot square).
