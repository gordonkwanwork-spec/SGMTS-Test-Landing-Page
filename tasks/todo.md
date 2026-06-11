# SGMTS Landing Page — Plan

## Todo

- [x] Read content brief, load impeccable skill, brand register
- [x] Gather brand assets from local wp-content (logo, renders, alignment map)
- [x] Fetch information-centre page for real news/library links
- [x] Write PRODUCT.md / DESIGN.md
- [x] Build index.html (hero, statement, ledger, route schematic, 3 feature chapters, news & library, footer)
- [x] Build css/style.css (tokens, type scale, sections, responsive)
- [x] Build js/app.js (GSAP load choreography, scrubbed route draw, counters, parallax, reduced-motion gating)
- [x] Serve locally, verify in Chrome: desktop 1440, mobile 390, console clean
- [x] Fix issues found, polish pass

## Review

Built a single-page static site (index.html + css/style.css + js/app.js + assets/) for the
HSK/HT SGMTS, content sourced strictly from the user's brief and the official
information-centre page (real news links, library PDFs, related sites).

Design: committed teal-ink drench bookending warm paper sections; circuit-trace motif from
the official logo drives the hero background and the scroll-scrubbed route schematic
(Phase 1 solid with 7 stops, dashed future extension, real interchanges from the official
alignment map). Archivo variable (expanded display) + Noto Sans HK accents; vehicle-livery
orange as kinetic accent. GSAP + ScrollTrigger + SplitText + MotionPathPlugin via CDN, all
gated behind prefers-reduced-motion and a `?static=1` test hook.

Issues found and fixed during browser verification:
- Hero display wrapped badly in a 7-col grid → restructured to full-width title.
- Ledger counters showed 0 without JS → final values in HTML, JS zeroes then counts.
- Route SVG labels clipped at viewBox edges (worse on mobile) → wider viewBox, wrapped
  label lines, smaller mobile label fonts.
- Vertical Chinese hero caption wrapped to two columns → sized per breakpoint.
- Chapter 02 dual-image overlay too cluttered on mobile → overlay hidden under 860px.
- SplitText ran before webfonts → init deferred to document.fonts.ready.

Verified with headless Chrome + Playwright (the IDE preview panel renders a hidden tab:
rAF frozen, stale frames — unusable for this): desktop 1440 and mobile 390 full-page
screenshots of every section, zero console errors, zero failed requests, no horizontal
overflow, animation end-states correct.
