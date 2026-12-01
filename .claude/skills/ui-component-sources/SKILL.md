---
name: ui-component-sources
description: Decides where to get a ready-made UI piece and how to bring it in safely - Uiverse (MIT, community HTML/CSS buttons, loaders, toggles, cards), Watermelon UI (MIT React 19 + Tailwind 4 + Motion components, blocks and dashboards via the shadcn registry, with a free MCP server) and 60fps (a library of recorded iOS app interactions to study, free to browse, paid PRO and MCP, with terms that forbid scraping and model training) - plus the checks every borrowed component must pass (licence, accessibility, reduced motion, tokens, scoped CSS). Use this whenever the user wants a button, loader, toggle, card, animated component, page block or dashboard instead of building one, asks for "nice UI components", "a cool loader", "an interaction like app X", shadcn or Tailwind components, or names Uiverse, Watermelon UI or 60fps - even if they never name a library. Main caveat - community components often fail keyboard and screen-reader use and ignore reduced motion, and 60fps content may be studied and recreated but never scraped, mirrored or used to train models.
---

# UI component sources

Three sources from a reel by @louis_rlee (Nov 2026), checked here on 2026-12-01: both GitHub repositories were cloned and read, 60fps's pricing and terms pages were read. Nothing was installed or run, and no component was tested in a browser.

## Pick by job

| Job | Source | Form | Licence and cost |
|---|---|---|---|
| A single button, loader, toggle, checkbox, input, tooltip or card for a plain HTML/CSS page | **Uiverse** (uiverse.io) | HTML + CSS (some Tailwind) to copy | MIT; attribution optional, appreciated |
| React components, animated pieces, page blocks or dashboards for a React + Tailwind project | **Watermelon UI** (ui.watermelon.sh) | shadcn registry items copied into your project | MIT; free |
| How a real app's interaction feels and moves (onboarding swipe, picker, toast, Liquid Glass) | **60fps** (60fps.design) | Screen recordings of iOS apps with motion breakdowns | Free to browse; PRO $15/month or $150/year per seat; MCP a separate plan |

For the plain-HTML site templates in this library (`point-cloud-editorial-site`, `portfolio-hero-patterns`) Uiverse fits; Watermelon needs a React and Tailwind 4 build. 60fps is reference, never a source of code or assets.

## Uiverse

- **What it is:** community-made UI elements, each a small HTML and CSS snippet. The site is the place to search and copy.
- **The repo is behind the site:** `uiverse-io/galaxy` (MIT, "Copyright (c) 2023 Uiverse.io") is an automated archive with about 3,800 files: Buttons 1,231, Cards 726, loaders 718, Toggle-switches 260, Inputs 226, Forms 180, Checkboxes 171, Patterns 103, Radio-buttons 102, Tooltips 62, Notifications 23. Its last commit was 2024-09-02, so newer elements on the site are not in it. Pull requests to it are ignored.
- **Credit:** put the creator's name and the uiverse.io link in a comment above the CSS.
- **Typical problems, fix before use:**
  - clickable `div`s instead of `button`, and checkboxes or toggles with no label or focus style;
  - global selectors (`button {}`, `*`) and generic class names that clash;
  - fixed colours and pixel sizes;
  - infinite animations with no reduced-motion fallback.

## Watermelon UI

- **What it is:** `WatermelonCorp/watermelon-platform` (MIT, active: last commit 2026-11-30) is the site and the source. Counted in the repo:
  - 516 base component files in 30 categories;
  - 131 animated components;
  - 22 blocks and 12 dashboards.

  The reel's "600+, 100+ animated" is about right; the site's "800+" counts examples.
- **Stack:** React 19, Tailwind CSS 4, Motion. Components land in your project as editable source, shadcn style.
- **Install one component:** `npx shadcn@latest add https://registry.watermelon.sh/r/<slug>.json`.
  - The project needs shadcn set up (`components.json`) and Tailwind 4.
  - Before running it, open the registry JSON: it lists the files it will write and the packages it will add. `npx` downloads the shadcn CLI from npm.
- **MCP server:** `claude mcp add --transport http watermelon https://mcp.watermelon.sh/mcp`.
  - No API key needed; it is read-only.
  - Tools: search, get_inspiration, get_component, compose_page.
  - The README says the hosted server counts calls in aggregate and keeps no IPs, session IDs, prompts or arguments. That was not verified.
- **Their own skill:** the repo ships `skills/watermelon-ui/SKILL.md`. Its rule is the right one: search first, then adapt the piece to the project's existing design system instead of forcing Watermelon styling on it.

## 60fps

- **What it is:** a curated library of real iOS app interactions, recorded from shipping apps, with motion breakdowns.
  - Counts on the site today: 2,150 shots from 499 apps, 67 storyboards, 98 motion bentos, 32 snippets.
  - A separate Community collection credits public posts on X or Threads to their makers.
- **Price:** browsing is free. PRO is $15 a month or $150 a year per seat, via Gumroad; there are no refunds except where the law requires one. The MCP server is a separate plan.
- **What the terms (updated 21 Nov 2026) allow:** use for your own work, for your employer's internal work and to build your own products. That covers studying interactions, pulling references into your own projects, and asking an AI tool to help you understand or recreate an interaction.
- **What they forbid:**
  - bulk downloading or systematically copying the library;
  - reading it with scripts, crawlers or command-line tools outside an AI tool used for your own work;
  - mirroring, caching or re-hosting it;
  - building a reference library or a product that competes with it;
  - training, fine-tuning, testing, benchmarking or evaluating a machine-learning model on it;
  - sharing a licence key.
- **So, for Claude:**
  - Never scrape or download 60fps.
  - Use it through the user's own browser or their own MCP key.
  - Rebuild an interaction from its motion (timing, easing, what moves and why), in the project's own visual language.
  - Never copy the app's icons, illustrations, brand colours or names.

## Bringing any borrowed component in

1. **Licence:** MIT for Uiverse and Watermelon. Keep the notice or a credit comment. 60fps gives no code licence; it is reference only.
2. **Semantics:** a real `button`, `a`, `input` or `label`; a name for every control; state exposed (`aria-pressed`, `aria-checked`, `aria-expanded`). See `ui-signifiers-and-states`.
3. **Keyboard:** reachable with Tab, works with Enter or Space, with a visible `:focus-visible` style.
4. **Motion:** a `prefers-reduced-motion` path. No infinite loops on things people read; loaders stop when the work is done.
5. **Tokens:** replace hard-coded colours, radii and sizes with the project's tokens. Check contrast in light and dark (`color-and-theming`).
6. **Scope:** prefix classes or use CSS Modules or `@scope`, and remove global selectors.
7. **Fit:** one borrowed flourish per screen at most. Check it against the page's hierarchy (`attention-and-hierarchy`), and run `web-design-review-loop` after adding it.

## Not verified

- Component quality in a browser.
- The Watermelon MCP's analytics claim, and its registry contents at install time.
- Uiverse elements newer than the 2024 archive.
- 60fps content behind PRO.
