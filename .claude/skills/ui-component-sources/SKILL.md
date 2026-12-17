---
name: ui-component-sources
description: Decides where to get a ready-made UI piece and how to bring it in safely - free MIT sources (Uiverse HTML/CSS snippets; Watermelon UI, Animata and Audiocn React components via copy-paste or the shadcn registry), 21st.dev (a community marketplace of 12,000+ React and Tailwind components with a 21st MCP server and CLI; 2 free code retrievals a day, licence per component), Fancy Components (MIT animated and physics React components), ThreeUI (Three.js components, sections and whole landing pages; MIT Community, paid Pro), FeralUI (playful physics React elements, only five MIT npm packages; the other demos may not be copied), paid licensed libraries (Snapblocks scroll and cinematic React components, Scroll Shaders WebGL backgrounds, Scrolltide site prompts and templates) and 60fps, a library of recorded iOS interactions to study only - plus the checks every borrowed component must pass (licence, accessibility, reduced motion, tokens, scoped CSS). Use this whenever the user wants a button, loader, toggle, card, animated or scroll-driven component, shader background, audio player or mixer UI, page block or dashboard instead of building one, asks for "nice UI components" or "references so my AI site doesn't look generic", or names any of these sources - even if they never name a library. Main caveat - the paid ones and 21st forbid redistribution, scraping and AI training, the paid ones have no refunds, and 60fps may be studied but never scraped.
---

# UI component sources

Eight sources from two reels: @louis_rlee (Nov 2026: Uiverse, Watermelon UI, 60fps) and @techinsixty (Animata, Audiocn, Snapblocks, Scroll Shaders, Scrolltide). Checked here on 2026-12-01:
- the four open-source repositories (Uiverse, Watermelon, Animata, Audiocn) were cloned and read;
- the pricing, licence and terms pages of 60fps, Snapblocks, Scroll Shaders and Scrolltide were read.

A ninth source, **21st.dev**, came from its own promo post (@21st_dev); its pricing, MCP, terms and `llms.txt` pages were read on 2026-12-09.

Three more came from a reel by @anaav.y (Dec 2026, "three sites with ready-made animated stuff"), read from its cover image: **Fancy Components**, **ThreeUI** and **FeralUI**. Their sites, terms and pricing were read on 2026-12-11, the Fancy repository was cloned and read, and the FeralUI npm packages were checked.

Nothing was installed or bought, and no component was tested in a browser.

## Pick by job

| Job | Source | Form | Licence and cost |
|---|---|---|---|
| A single button, loader, toggle, checkbox, input, tooltip or card for a plain HTML/CSS page | **Uiverse** (uiverse.io) | HTML + CSS (some Tailwind) to copy | MIT; attribution optional, appreciated |
| React components, animated pieces, page blocks or dashboards for a React + Tailwind project | **Watermelon UI** (ui.watermelon.sh) | shadcn registry items copied into your project | MIT; free |
| Animated React pieces: backgrounds, bento grids, cards, heroes, text effects, skeletons | **Animata** (animata.design) | `.tsx` files to copy into a React + Tailwind project | MIT; free |
| Audio UI: player, waveform, level meters, faders, knobs, a full mixer, sound pads | **Audiocn** (audiocn.dev) | shadcn registry (`@audiocn/...`), Base UI + Tailwind | MIT; free |
| Search one huge catalogue of community React pieces (heroes, carousels, glass cards, charts, footers), or let an agent search and install them | **21st.dev** | `.tsx` to copy, `npx shadcn add`, or the 21st MCP and CLI | Licence per component (set by its author). Free: browse all, 2 code retrievals a day across web, MCP and CLI; Builder $6/month (yearly) or $8 (quarterly) for unlimited |
| Playful animated React pieces: text effects, physics (drag, gravity), image and carousel effects, backgrounds | **Fancy Components** (fancycomponents.dev) | `.tsx` to copy, shadcn-style registry | MIT (Daniel Petho); free |
| Three.js and WebGL: shader buttons, 3D backgrounds, product heroes, whole 3D landing pages | **ThreeUI** (threeui.com) | Copy-ready source, React or plain Three.js; an MCP server | Community: MIT, free. Pro: $199/year or $299 lifetime (launch prices); commercial and client use allowed |
| One-off physics toys: a pull-cord light switch, a claw-machine captcha, a jelly blob, pettable fur, animated route maps | **FeralUI** (feralui.dev) | Five npm packages | Those five: MIT. Every other demo on the site is shown, not licensed: do not copy it |
| How a real app's interaction feels and moves (onboarding swipe, picker, toast, Liquid Glass) | **60fps** (60fps.design) | Screen recordings of iOS apps with motion breakdowns | Free to browse; PRO $15/month or $150/year per seat; MCP a separate plan |
| Scroll-driven and cinematic React components (3D, cards, drag, hover) | **Snapblocks** (snapblocks.site) | A rebuild prompt for an AI agent; source and a Vite project for the 41 with a live demo | Paid: $79 per 3 months, $139/year, $249 lifetime; 3 free with an account |
| A moving shader background or a shader-filled button or card | **Scroll Shaders** (scrollshaders.com) | One self-contained WebGL2 file (React or plain JS), or MP4 | Browse free; code paid: $29/month, $129/year, $239 lifetime |
| A whole scroll-driven landing page or hero to start from | **Scrolltide** (scrolltide.co) | Prompts to paste into an AI tool, with source | Paid: $39/month, $144/year, $299 lifetime; some free templates |

**Which to reach for:**
- For the plain-HTML site templates in this library (`point-cloud-editorial-site`, `portfolio-hero-patterns`), Uiverse fits, and a Scroll Shaders background drops in as plain JS. Watermelon, Animata and Audiocn need a React and Tailwind build; Snapblocks is plain React 19 and CSS.
- Free first: try the MIT sources before paying.
- 21st.dev is the widest search: use it to find a piece, then check that component's own licence. On the free tier, pick carefully: 2 retrievals a day.
- 60fps is reference, never a source of code or assets.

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

## Animata

- **What it is:** `codse/animata` (MIT, "Copyright (c) Animata"; last commit 2026-12-02). The site says 157+ components in 19 categories; the repo holds about 228 component files under `animata/`, in folders such as background, bento-grid, button, card, carousel, cursor, hero, list, scroll, skeleton, text and widget.
- **Stack:** React, Tailwind CSS, some with Framer Motion. Works in Next.js, Vite, Remix and Astro islands.
- **Install:** no package. Copy the component file from the site or the repo, plus any helper or dependency it names, and own it from there.
- **Accessibility:** the site claims keyboard focus, labels and reduced-motion fallbacks are built in. Not verified here; run the checklist below anyway.

## Audiocn

- **What it is:** `audiocn/ui` (MIT, "Copyright (c) 2026 OrcDev"; last commit 2026-11-02). 26 components and 6 blocks: level meters, waveforms, spectrum, faders, knobs, pan, channel strip, mixer, audio player, track list, sound pads, plus Web Audio hooks (`useAudioPlayer`, `useMicrophone`, `useWebAudioMixer`).
- **Stack:** Base UI, Tailwind, shadcn theme variables, so any shadcn theme restyles it. Meters paint on the animation frame without re-rendering React.
- **Install:** add the registry to `components.json` (`"registries": { "@audiocn": "https://audiocn.dev/r/{name}.json" }`), then `npx shadcn@latest add @audiocn/audio-player`. Open the registry JSON first, as with Watermelon.
- **Privacy:** components never open the microphone themselves; only the hooks you call do. Ask for the microphone only after a click, and say why.
- **Use it for** a podcast or music player, a voice-note recorder, or any settings screen with volume or device selection. A plain `<audio controls>` is often enough for one track.

## 21st.dev

- **What it is:** a community marketplace by 21st Labs Inc. Its `llms.txt` says 12,000+ React and Tailwind CSS components, templates, themes and whole libraries. It also hosts known libraries (Aceternity UI among them) on their own pages. Every component page has a live preview and its TSX.
- **Stack:** React plus Tailwind, shadcn style. For the plain-HTML templates in this library, a component has to be ported by hand. In a React project with shadcn set up, it drops in.
- **Plans (read 2026-12-09):**

  | Plan | Price | What you get |
  |---|---|---|
  | Free (Hobby) | $0 | Browse everything; 2 code retrievals, copies or installs per day in total, across the web, MCP and CLI |
  | Builder | $6/month billed yearly, $8 billed quarterly | Unlimited installs and MCP retrievals; no AI credits |
  | Builder + AI | from $15/month (500 credits) | Adds the 21st AI component generator |

- **Agent access: the 21st MCP** (formerly Magic MCP; `@21st-dev/magic` still works as an alias).
  - **Set it up:** `npx @21st-dev/cli@latest init --client claude` prints the config; `--write` writes it. Create the API key at 21st.dev/mcp and store it as a secret, never in a repository.
  - **Tools:** `search` (free, metadata only), `get_component` (code; counts against the daily limit), `get_inspiration`, `search_logo` (free) and `generate` (21st AI, paid).
  - **For reading only,** most pages have a markdown twin: add `.md` to the page URL.
  - **Tested 2026-12-09 in a cloud session:**
    - **Connection:** the server ("21st" 0.1.1, streamable HTTP) answered `initialize` once the key was saved as a network secret for `21st.dev` (Bearer), and listed 57 tools. Beyond the ones above, they include `get_usage` (the daily quota, free), `get_theme`, bookmarks, team libraries, 21st AI takes, video projects and tools for managing your own published components.
    - **Project config:** `.mcp.json` holds `Authorization: Bearer ${TWENTYFIRST_API_KEY:-proxy-injected}`. In the cloud the proxy replaces the placeholder; locally, set the variable. Claude Code then asks for approval before using the project server.
    - **Write tools:** `delete_template` is a hard delete. Run the write tools (edit, delete, submit, profile) only when the user asks.
- **Licence: check it per component.** The code belongs to its author and carries the author's licence, which differs from piece to piece. The terms (last updated 20 July 2026) add rules on top of that, whatever the component's licence says:
  - no scraping or automated collection without written consent;
  - no training AI models on anything from the marketplace;
  - no redistributing, selling or licensing marketplace content without permission;
  - no reusing 21st's demos, previews, GIFs, videos or metadata;
  - republishing a component elsewhere needs a visible link back to its 21st page.
- **So, for Claude:**
  - Search with the MCP's free `search`, or in the user's browser.
  - Fetch code only for components the user picked, through their own account or key, and count against their daily limit.
  - Never crawl the catalogue, and never put fetched component code into a skill, a knowledge pack or a template in this library: link to the component page instead.
- **Typical promo picks** (from the post, Dec 2026): glassmorphism folder cards, a warp carousel, a tilted grid hero, a liquid-glass logo reveal, glowing chart cards and a big-type footer. Showy pieces: one per page at most, and check them against the list below.

## Fancy Components

- **What it is:** `danielpetho/fancy` (MIT, "Copyright (c) 2024 Daniel Petho"; last commit 2026-11-22). About 88 component files in seven folders: background, blocks, carousel, filter, image, physics and text.
- **Stack:** React 19, Motion, and matter-js for the physics pieces (gravity, drag, collisions). Built on shadcn's registry and docs structure, so pieces copy into a shadcn project the same way as Watermelon or Animata.
- **Use it for:** a hero headline that types, scrambles or breaks apart, a physics "drop the tags" section, an image trail, a marquee. Showy: one per page, with a `prefers-reduced-motion` path (the checklist below).

## ThreeUI

- **What it is:** a catalogue of Three.js and WebGL work: shader and glass buttons, 3D backgrounds, text animations, product 3D assets, landing-page sections, and over a hundred complete 3D landing pages (product launches, studios, showrooms). It has an MCP server.
- **Two tiers (read 2026-12-11):**
  - **Community:** free, MIT; keep any attribution noted on an item.
  - **Pro:** $199 a year or $299 lifetime, shown as launch prices against $399 and $599. Commercial use, client projects and the finished site for a client are allowed.
- **Pro terms forbid:**
  - reselling or redistributing Pro source as an asset, template, library, generator or competing product;
  - making Pro source extractable by others;
  - scraping protected Pro source.

  A client who wants to reuse the pieces elsewhere needs their own licence. Refunds only where checkout says so or the law requires.
- **Fit:** the closest match in this library for `scroll-product-story` and `point-cloud-editorial-site` when the product should be real 3D instead of photos. Three.js is heavy: test on a mid-range phone, lazy-load below the fold, and give a still image under reduced motion (the checklist below; `gltf-web-asset-pipeline` for models).

## FeralUI

- **What it is:** "playful, physics-driven React elements" by Sarthak Navalekar (v0.1.1): pull cords, a claw-machine captcha, fur, crumple, blobs, a gradient builder and more, including the Imgrain iPod demo the reel shows.
- **What you may actually use:** only five pieces are published on npm under MIT:
  - `pullcord`: pull-cord light switch;
  - `playcaptcha`: claw-machine captcha;
  - `feral-blob`: jelly blob mascot;
  - `feral-fur`: pettable fur;
  - `animaps-react`: animated route maps.

  None has install scripts; they need React and, mostly, Motion. The site's own terms (reviewed 27 November 2026) say every other demo is "shown as work", is not licensed, and may not be copied or redistributed. Rebuild an idea in your own code if you like it; never lift a demo's source.
- **Use it for:** a single delightful moment (an easter egg, a 404 page, an empty state). A claw-machine captcha is a joke, not a security or accessibility control: never use it as a real captcha.

## Paid libraries: Snapblocks, Scroll Shaders, Scrolltide

All three are licences, not open source. They share the same shape of terms, read on 2026-12-01:

- **Allowed:** unlimited personal and client projects; hand the finished site to the client; change everything. A site whose browser code shows the component is fine.
- **Forbidden:** reselling, sharing or publishing the components, prompts or shaders themselves (as files, a kit, a template, a public repository or a library); claiming you made them; and, for Snapblocks and Scroll Shaders, training, fine-tuning or evaluating AI models on them. Scrolltide also forbids using its preview videos and screenshots to promote your own work.
- **One licence per person:** each team member needs their own plan.
- **No refunds:** all sales are final on all three. Watch the live demo on the item's page before paying.
- **When a plan ends:** what you already shipped stays licensed (Snapblocks, Scroll Shaders); you cannot start new projects with the items.

**Consequences for this library and for Claude:**
- Never commit paid source or prompts to a public repository, and never put them into a skill, a knowledge pack or a template here. Reference the item by name and link instead.
- Only use paid code the user has bought on their own account; never fetch it from somewhere else.
- A monthly plan opens 10 new items a week (all three); decide what you need before subscribing.

**Per library:**
- **Snapblocks:** 136 components on 11 shelves (Cards 48, 3D 19, Buttons 18, Logos 14, Backgrounds 12, Text 10 and smaller ones). Plain React 19 and CSS, no other runtime dependency, prefixed class names, marked `"use client"`. The site says every component honours `prefers-reduced-motion` and lists its keyboard and screen-reader support per page. The rebuild prompt has the agent write a whole Vite project; read it before running it, like any script.
- **Scroll Shaders:** 117 shaders on 11 shelves (mesh and grain gradients, dither, liquid metal, light and rays, fluted glass, halftone, waves, 3D, retro and ASCII, patterns), shader components, and 6K stills. Each shader is one WebGL2 file with no three.js; it pauses off-screen and in background tabs, caps the pixel ratio at 2, and shows a still frame under reduced motion (all per the site). Always give a solid background colour behind it, check text contrast over its brightest frame (`depth-and-overlays`), and run `site-launch-check` for page weight. The MP4 route is lighter on low-end phones.
- **Scrolltide:** about 170 prompt templates (heroes, landing pages, portfolios, 3D sites) for Claude, Cursor and v0; output is usually Next.js with Tailwind, Framer Motion, GSAP, Lenis or three.js. The 3D collection, shaders, UI screens and its MCP are Yearly and Lifetime only. A prompt is a starting point: replace its copy, imagery and brand, then run `web-design-review-loop`. Its own terms forbid showing an unmodified template as your original design.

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

1. **Licence:** MIT for Uiverse, Watermelon, Animata and Audiocn: keep the notice or a credit comment. 21st.dev: the licence on that component's page, plus 21st's terms (a link back if you republish it). Fancy Components and ThreeUI Community: MIT. ThreeUI Pro: a paid licence, nothing redistributed. FeralUI: only its five npm packages; the rest is not licensed. Snapblocks, Scroll Shaders and Scrolltide: a paid per-person licence, nothing redistributed. 60fps gives no code licence; it is reference only.
   Code offered through a "comment CODE to get the source" reel (for example a dashboard showcase by @code.xr, reviewed 17 December 2026) comes with no repository and no licence up front: treat it as unlicensed until a source with a licence file is in hand, and prefer the sources above. The snippet such a reel shows is often decoration and need not match the interface in the video.
2. **Semantics:** a real `button`, `a`, `input` or `label`; a name for every control; state exposed (`aria-pressed`, `aria-checked`, `aria-expanded`). See `ui-signifiers-and-states`.
3. **Keyboard:** reachable with Tab, works with Enter or Space, with a visible `:focus-visible` style.
4. **Motion:** a `prefers-reduced-motion` path. No infinite loops on things people read; loaders stop when the work is done. Scroll-jacking (smooth-scroll libraries, pinned sections) must not break keyboard scrolling, anchor links or the browser's back button.
5. **Weight:** WebGL backgrounds, 3D and smooth-scroll libraries cost battery and load time. Test on a mid-range phone, lazy-load below the fold, and keep one heavy effect per page.
6. **Tokens:** replace hard-coded colours, radii and sizes with the project's tokens. Check contrast in light and dark (`color-and-theming`).
7. **Scope:** prefix classes or use CSS Modules or `@scope`, and remove global selectors.
8. **Fit:** one borrowed flourish per screen at most. Check it against the page's hierarchy (`attention-and-hierarchy`), and run `web-design-review-loop` after adding it.

## Not verified

- Component quality in a browser.
- The Watermelon MCP's analytics claim, and its registry contents at install time.
- Uiverse elements newer than the 2024 archive.
- 60fps, Snapblocks, Scroll Shaders and Scrolltide content behind their paywalls, and their accessibility and performance claims.
- Fancy, ThreeUI and FeralUI components in a browser; ThreeUI Pro content and what FeralUI's "Premium" offers.
- 21st.dev components in a browser, the licence of any particular component, and the MCP's full tool list (the server's `tools/list` is authoritative).
- Animata's and Audiocn's components in a browser, and Audiocn's slug for each component (check the docs page).
