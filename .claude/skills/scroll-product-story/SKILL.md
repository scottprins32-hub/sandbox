---
name: scroll-product-story
description: Builds a scroll-told product story - a landing page where the product is the main character and each scroll chapter is one verb of using it (grind, pour, sip), with a sticky stage per chapter, a product scene that moves with the scroll, a giant ghost word behind it, a scene colour that changes as the story goes, curved edges where one chapter wipes over the last, and detail cards that fly in at the end. Ships a tested template built from photoreal product cut-outs (a grinder that opens into an exploded view, a kettle that tilts in and pours, a splash, a cup with flying detail cards; pure CSS driven by one scroll-progress variable, no library) and a headless check that shoots every chapter on desktop and phone and checks progress, overflow, headings and reduced motion. Use this whenever the user wants a premium product, food, drink, gadget or brand landing page, a "how it works" told by scrolling, scrollytelling, a scroll-driven or Apple-style product page, or says a site should "feel like the brand" - even if they never say scroll. Main caveat - it is only as good as the product imagery; the template's images are AI-generated placeholders, to be replaced with the real product before launch.
---

# Scroll-told product story

From a reel by @cyriaczeh (Dec 2026), a designer's ad for premium websites: "Clear design. Thoughtful motion. A website that feels like your brand." It shows a concept coffee site, "POUR / PLAY":
- **1 GRIND:** beans fall into a grinder, which then splits into an exploded view.
- **2 POUR:** a gooseneck kettle pours over a dripper.
- **3 SIP:** a splash carries the story into a cup with floating "Origin" and "Flavour" cards.

The template here is an original build: its own layout, copy and images. The reel's brand, images and text are not copied.

**Quality comes from the imagery, not the code.** A first version with drawn SVG objects had the same structure and motion and still looked cheap next to the reel. What closed the gap:
- photoreal product cut-outs on transparent backgrounds, layered so parts can move separately;
- a contact shadow under every object, so cut-outs sit on something instead of floating;
- light: a warm radial spotlight behind each product, and a soft sun disc on the light chapter;
- film grain over the whole page (an SVG noise layer at about 9% opacity);
- type with character: a wide, heavy grotesk for the verbs (Archivo, stretched) and a serif italic for numbers and the last chapter (Instrument Serif).

## The pattern

| Part | What it does | Why it works |
|---|---|---|
| **Chapters named by verbs** | Numbered 01, 02, 03, each one action: grind, pour, sip | The page explains the product by using it. Three or four chapters; more and the story drags |
| **Sticky stage** | Each chapter is a tall section (about 3 screens) with a 100svh stage that stays put while you scroll through it | Scrolling becomes the timeline; the reader controls the speed |
| **Product as protagonist** | One object per chapter, big, moving with the scroll: beans falling, a kettle tilting, a cup arriving | The motion shows the product doing its job, not decoration |
| **Ghost word** | A huge, faint italic word behind the object, drifting sideways | Depth and brand voice at almost no visual cost |
| **Colour follows the story** | Cream → dark roast → coffee brown | The page changes like the product does; each chapter is recognisable at a glance |
| **Curved edges** | The next chapter's top edge is a curve that wipes over the last | Softer than a hard cut, and it marks the chapter change |
| **Detail cards at the end** | Two small cards (origin, flavour) fly in around the final object | Proof and specifics arrive after the desire, not before |
| **Quiet chrome** | One floating header bar and one pill button per chapter | Nothing competes with the object |

**Use it for:** physical products with a ritual or a process (coffee, tea, skincare, bikes, audio, tools, food), brand launches, and "how it works" pages for something tangible.

**Do not use it for:**
- Software dashboards, documentation and pricing pages: people come to find something, not to be told a story.
- Anything people revisit daily: the story is great once and slow the tenth time.
- Pages without strong product imagery: the pattern makes weak images look weaker.

## Build a page

1. Copy `template/index.html`.
2. Write the chapters first:
   - one verb, one sentence and one button each;
   - the h1 says what the product is.
3. Replace the images in `template/assets/` with the real product, same names and roughly the same framing:
   - **Best: layered cut-outs.** Transparent WebP or AVIF of the product and its parts, trimmed to the object, moved by the template's CSS (the beans, the grinder and its exploded view, the kettle).
   - **A short clip scrubbed by scroll** (`video.currentTime = p * duration`). Encode it with a keyframe on every frame, or seeking stutters. It is heavy: keep it under about 2 MB per chapter, and give it a poster.
   - **An image sequence** (frames drawn on a canvas): the smoothest exploded views, but the heaviest download. Use it only for the one chapter that needs it.
   - **AI cut-outs** work for concept sites and pitches. The template's eight images came from Higgsfield (GPT Image 2.6, high quality, 2k, `background: transparent`, 2 credits each). The exploded view was generated with the grinder as its reference image, so the two match. Label them as generated if they stand in for a real product, and never ship them as photos of a product that looks different.
4. Choose one scene colour per chapter from the brand palette (`golden-palettes`; Ember Dusk and Earthy Minimal suit this look). Check the text contrast on each.
5. Tune each animation's timing with its start delay (`--d`) and the divisor in its `clamp()`. Keep every chapter's motion finished by `--p` = 0.95, so the end state is held for a moment before the next chapter wipes in.
6. Run the check (below). Then look at the screenshots, not just the pass lines.

## How the template works

- **One variable drives everything.** A 20-line script writes `--p` (0 to 1) on each `.chapter` from its scroll position, once per animation frame. All motion is CSS reading `--p`:
  ```css
  .bean { --t: clamp(0, calc((var(--p) - var(--d)) / .3), 1);
          --e: calc(1 - (1 - var(--t)) * (1 - var(--t)));   /* ease-out */
          translate: 0 calc((1 - var(--e)) * -560px); }
  ```
  This works in every current browser. CSS `animation-timeline: view()` would do the same without script; use it instead once its support covers your audience.
- **Without JavaScript** `--p` defaults to 1: every scene shows its finished state and the page reads as a normal long page.
- **Reduced motion** (`prefers-reduced-motion`):
  - `--p` is fixed at 1;
  - the stages stop being sticky, and chapters shrink to one screen each;
  - the steam stops.
- **Anchor points are measured, not guessed.** After trimming each cut-out to its opaque box, the spout tip of `kettle.webp` sits at 0% × 51.16% of the image, the filter centre at 44% of `pour-over.webp`'s width and the hopper centre at 53% of `grinder.webp`'s width. The kettle rotates around its spout tip (`transform-origin: 0 51.16%`), so the stream never jumps. Re-measure when you swap an image.
- **Image size with `width` and `height` attributes:** an image sized by CSS width only must also get `height: auto`, or it keeps the attribute's pixel height. That bug put the kettle's pivot in the wrong place and the stream came out of thin air.
- **Grinder to exploded view:** a fast crossfade with blur (8% of the chapter), then the exploded parts keep opening vertically. A slow crossfade reads as a double exposure.
- **The header follows the chapter:** the script sets `data-tone` from the chapter under the header, so its text and button switch between dark and light.
- **Native scroll.** No scroll-jacking, no smooth-scroll library, no snapping. The reader's scroll speed is the animation speed.
- **Buttons** use the Ariakit pill method (`spacing-and-layout/references/pill-buttons.md`).

## Check it

```bash
node scripts/check_story.cjs template/index.html OUTDIR
```

It does the following, then exits 1 on any failure:
- **Desktop (1440 × 900) and phone (390 × 844):** scrolls every chapter to 15%, 55% and 95% and shoots each.
- **Checks:** that `--p` follows the scroll, that every chapter has a heading, that nothing scrolls sideways, and that there are no console errors.
- **Reduced motion:** loads the page again with reduced motion, checks that every `--p` is 1 and no stage is sticky, and shoots the full page.

Tested here: all checks pass. The checks cannot judge looks; every one of these was found by reading the screenshots:
- the kettle pivot (see above);
- beans that spent their whole fall above the viewport;
- the double-exposure crossfade;
- a splash and a ghost word that fought the title;
- detail cards cut off at the phone's edge.

## Before it goes live

- **Performance:**
  - The first chapter's image is the LCP: load it eagerly at the right size, and lazy-load the rest.
  - Animate only `transform` (`translate`, `rotate`, `scale`) and `opacity`.
  - Test on a mid-range phone, not only a laptop.
- **Content without motion:** the headings, body text and buttons are real HTML, in order, and readable with the motion off. The objects are `aria-hidden`. The detail cards carry their text as labels.
- **Length:** 3 chapters at 300vh is about 9 screens of scrolling on desktop (240vh on phone). Put a skip link or a visible header link to the shop if the goal is buying.
- **Launch check:** run `site-launch-check` (meta, OG image, favicon, 404, forms).

## Files

- `template/index.html`: the three-chapter coffee story, plus a closing section. No libraries. It loads Archivo and Instrument Serif from Google Fonts and falls back to system fonts.
- `template/assets/`: nine trimmed WebP cut-outs with transparency, about 0.9 MB in all: `grinder`, `grinder-exploded`, `bean-front`, `bean-back`, `kettle`, `pour-over`, `splash`, `cup`, `bag`. All AI-generated placeholders.
- `scripts/check_story.cjs`: the headless check and screenshots (needs Playwright with Chromium).

Related:
- `point-cloud-editorial-site`: the other scroll-driven site look in this library, dark and editorial, with a morphing point cloud.
- `portfolio-hero-patterns`: first screens for personal sites.
- `motion-and-3d-toolkit`: product renders and cut-outs.
- `ui-component-sources`: Scrolltide, a paid source of whole scroll-driven pages.
