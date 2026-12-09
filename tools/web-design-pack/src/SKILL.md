---
name: web-design-system
description: One combined web and UI design skill - behavioural UX (attention, friction, copy, onboarding, habits, metrics, ethics and law, decision and pricing screens), the craft layer with real values (type scales, spacing tokens, OKLCH colour and dark mode, the 60/30/10 split, elevation, component states, print), a design review loop, ready site templates (a point-cloud editorial site and five portfolio hero patterns) and guidance on component libraries and design tools. Use it for any website, landing page, portfolio, app screen, form, checkout, pricing page, dashboard, design system or design review - even if the user only says "make it look better", "why does nobody click", "pick colours" or "build me a site".
---

# Web design system

Thirty-two design skills merged into one. This file routes; the `references/` files hold the detail and the actual values. When a reference mentions another skill by its old name (for example `typography-system`), look it up in the map at the bottom and open that file.

## How to work

1. **Diagnose before designing.** Per surface, answer: is use voluntary or assigned; does the user want to stay or get out fast; how often is it used; who pays and do they use it; what is the one moment value becomes real. The answers change everything downstream (`01-ux-psychology-router.md`).
2. **Pick the layer that owns the problem.**
   - *Behaviour* (why it works on a human): files 01 to 07.
   - *Commitment* (the screen where someone pays, books or subscribes): file 08.
   - *Craft* (the actual px, ratios and states): files 09 to 14.
3. **Build in this order:** typography, then spacing, then colour (then the 60/30/10 proportion), then depth, then states. Each stage depends on the one before.
   - **Ground rule:** every pill or rounded button uses the Ariakit method (`12-spacing-and-layout.md`, reference `pill-buttons.md`): a concentric `1lh` icon, the label compensated for the curve, and no hand-tuned padding.
4. **Before launch, run the launch check** (`scripts/launch_check.cjs`, file 15): 404, meta and OG tags, robots and sitemap, favicons, alt text, image weight, mobile overflow, form labels, broken links, tracking before consent; then its manual checklist (form delivery, states, real phones, legal text).
5. **Check with real renders, not opinions:** screenshots at phone and desktop width, a squint test, a machine audit and a fixed iteration budget (`15-review-and-audit.md`).
6. **Ethics gate before shipping** anything with consent, pricing, trials, urgency, social proof, cancellation or notifications (`07-ethics-and-law.md`).

## Symptom to file

| Symptom | Open |
|---|---|
| Cluttered, cramped, "unfinished" | `12-spacing-and-layout.md` |
| Looks like a Word document or a spreadsheet | `11-typography.md`, then `13-depth-and-overlays.md` |
| Muddy, garish, washed out, dark mode wrong, picking colours | `10-color.md` |
| Flat, shadows look cheap, text over a photo hard to read | `13-depth-and-overlays.md` |
| Feels dead, buttons don't look clickable, states missing | `09-ui-craft-and-states.md` |
| Sidebar, menu or side navigation: which of eight styles | `09-ui-craft-and-states.md` (reference `side-navigation.md`) |
| Nobody sees or clicks the important thing | `02-attention-and-hierarchy.md` |
| People drop off in a form, signup or checkout | `03-friction-and-flow.md` |
| The app feels slow; choosing loading states | `03-friction-and-flow.md` (perceived performance: ten fast-feel techniques) |
| Table, list or work queue | `04-lists-and-queues.md` |
| Wording, CTA labels, errors, sounds like AI | `05-persuasive-copy.md` |
| First-run, activation, coming back, what to measure | `06-onboarding-habits-metrics.md` |
| Paywall, pricing, plan picker, checkout summary | `08-decision-screens.md` |
| Is this manipulative or illegal | `07-ethics-and-law.md` |
| It gets printed or becomes a PDF | `14-print-and-physical.md` |
| About to launch; is the site ready | `15-review-and-audit.md` (launch check) |
| Build a site from a template; a portfolio hero | `16-site-templates.md` |
| Borrow a component, use a design system or design tool | `17-components-systems-tools.md` |

## Values to start from

These come from the craft files. The reference files are authoritative; if a number here disagrees, they win.

- **Density per surface.** Pick one per surface:
  - *Editorial* (marketing, docs): field / group / section gaps 24 / 48 / 96 px, 6 type steps from 14 to 64 px, controls 48 px.
  - *Product* (app screens, forms): gaps 24 / 48 / 64 px, 11 type steps from 11 to 60 px, controls 40 px.
  - *Dense tool* (ops tables, dashboards): gaps 12 / 24 / 32 px, 6 steps from 11 to 24 px, controls 28 px.

  A control below 44 px must grow to 44 px on touch (`@media (pointer: coarse)`).
- **Tokens.** Components use semantic tokens only (`--color-surface`, `--color-text-primary`, `--gap-*`), never raw values or primitives. Name tokens by role, never by appearance. Dark mode redefines the semantic layer; no component changes.
- **Accessibility floor**, which is law, not taste:
  - contrast 4.5:1 for body text, 3:1 for large text and for UI boundaries;
  - never colour alone;
  - a visible `:focus-visible` on everything focusable;
  - targets at least 24×24 px, and 44×44 on touch;
  - respect `prefers-reduced-motion` and `prefers-color-scheme`, and size text in rem;
  - reflow at 320 px, and no fixed-height text boxes.
- **Colour.**
  - Start from a golden palette (file 10, `templates/golden-palettes/tokens/`) unless the brand dictates colours: Apple Modern (clean, premium), Vibrant Sunset (playful), Ocean Breeze (calm), Earthy Minimal (warm, natural), Midnight Neon (futuristic, dark-first); or a one-accent set (two quiet colours plus one accent): Navy Pear (sporty, dark), Frost Gray (minimal, light), Galactic Magenta (electric, dark); or Ember Dusk (warm plum to vermilion, dark-first); or build four colours from one with the golden-ratio method (`golden_ratio_palette.py`). Use their tested tokens, not the raw swatches; several swatches fail as text.
  - Generate ramps in OKLCH, and make contrast a generation constraint.
  - Dark mode is a re-derived palette, not an inversion.
  - Proportion: roughly 60% dominant neutral, 30% secondary, 10% accent. It bends for dense apps and dark mode.
- **Type.**
  - Body at least 16 px, and inputs at least 16 px (iOS zooms below that).
  - A tuned scale with tracking and line-height set per step; a single modular ratio usually loses.
  - A measure of 45 to 75 characters for body copy, 66 as the reference point.
- **Depth.**
  - A named elevation scale with layered shadows tinted from the surface.
  - Borders, shadows and surface shift are three different signals.
  - In dark mode, depth comes from lightness, not shadow.
  - Text over images needs a computed contrast guarantee.
- **States.** Default, hover, active, focus-visible, disabled and loading for every control, plus empty, error and partial states for every view that fetches data.
- **Rules.** A small closed set of values beats a good eye. Consistency beats optimality. Whitespace is the cheapest fix. If you notice the effect before the content, the effect is wrong.

## Templates and checks

- `templates/point-cloud/index.html`: a dark, editorial one-pager whose hero is a flickering point cloud that turns from one object into another on scroll. Edit one `CONFIG` block. Shapes: sphere, ball, ring, block, text, image, skeleton, GLB.
- `templates/scroll-story/index.html`: a scroll-told product story. The product is the main character and each chapter is one verb of using it (grind, pour, sip): sticky stage, a scene driven by one scroll-progress variable `--p`, ghost word, chapter colours, curved wipes. Built from layered photoreal cut-outs in `assets/` (AI-generated placeholders: replace with the real product). Grain, contact shadows and spotlights do the rest. Check with `check_story.cjs`.
- `templates/hero-patterns/`: five portfolio first screens (proof-first dashboard, cinematic identity, outcome-led authority, statement-led authority, minimal proof strip) plus a gallery. Every hero must answer *who, what, proof, why scroll* on the first screen.
- `scripts/`: Node and Python checks (`check_site.cjs`, `check_hero.cjs`, `shoot.mjs`, `measure_proportions.py`, `glb_inspect.py`, `palette_check.py`, `launch_check.cjs`, `check_story.cjs`). They need Node with Playwright, or Python with Pillow. If you cannot run them, give the user the command and read their output.

## Working rules

- Replace every placeholder (names, numbers, contact details, images) with true content. Never invent proof, metrics or testimonials.
- Use an existing design system if the project has one; do not build a parallel scale.
- Borrowed components must pass the adoption checklist in file 17 (licence, semantics, keyboard, reduced motion, tokens, scoped CSS).
- Mark what you could not verify (a real phone, Safari, a printer) instead of implying it was tested.

## Map: old skill name to file

| Old skill name | File |
|---|---|
| ux-psychology | 01-ux-psychology-router.md |
| attention-and-hierarchy | 02-attention-and-hierarchy.md |
| friction-and-flow | 03-friction-and-flow.md |
| list-and-queue-design | 04-lists-and-queues.md |
| persuasive-copy, humanizer-prose-editing, slop-monster-copy-cleanup | 05-persuasive-copy.md |
| onboarding-activation, habit-loop-design, behavioral-metrics | 06-onboarding-habits-metrics.md |
| ethical-persuasion-audit | 07-ethics-and-law.md |
| decision-screen-design | 08-decision-screens.md |
| ui-craft, ui-signifiers-and-states | 09-ui-craft-and-states.md |
| golden-palettes, color-and-theming, color-proportion-60-30-10 | 10-color.md |
| typography-system | 11-typography.md |
| spacing-and-layout | 12-spacing-and-layout.md |
| depth-and-overlays | 13-depth-and-overlays.md |
| print-and-physical-artefacts | 14-print-and-physical.md |
| site-launch-check, web-design-review-loop, impeccable-frontend-audit | 15-review-and-audit.md |
| point-cloud-editorial-site, scroll-product-story, portfolio-hero-patterns | 16-site-templates.md |
| ui-component-sources, astryx-design-system, power-design-skill, diagram-design-skill, gltf-web-asset-pipeline | 17-components-systems-tools.md |

Names not in this map (for example `design-motion-principles`, `taste-frontend-design`, `artifact-diagramming`, `dataviz`) were separate tools in the original environment and are not part of this pack; use general knowledge for them.
