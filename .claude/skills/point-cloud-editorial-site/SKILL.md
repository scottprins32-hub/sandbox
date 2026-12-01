---
name: point-cloud-editorial-site
description: Builds a dark, editorial one-page website whose hero is a flickering point-cloud object that turns into a second object as you scroll (a block into a name, a ball into a person, a logo into a product), with thin lines to live readouts, large serif type and monospace labels, from a tested template with one CONFIG block and a shape library (sphere, ball with seams, ring, rounded block, text, image silhouette, skeleton from joints, GLB model). Use this whenever the user wants a studio, agency, brand, product or personal site that feels premium, "Awwwards-like", dark and minimal, a 3D or particle hero, a scroll-driven morph, an "Umbra Studio" or Framer-template look without Framer, or asks for a site in the style of an earlier one built with this skill - even if they never say "point cloud". Main caveat - it is one look, not a design system; the hero needs WebGL and a GPU, and the copy, contact details and images in the template are placeholders until replaced.
---

# Point-cloud editorial site

A one-page site in one specific look: near-black ground, warm off-white ink, one accent, big serif display type, small monospace labels, hairline rules. The hero is a cloud of 10,000 to 20,000 flickering points that forms object A, and on scroll dissolves and reforms as object B. Thin lines connect points on the object to readouts (live x y z coordinates, or a label and a value). The idea came from a Framer template ("Umbra Studio") seen in a reel; the template here is an independent build, with no code or assets from it.

A first site built this way (a baseball with 108 stitches that becomes a synthetic pitcher at foot strike, with attractor values as readouts) was kept out of the repo. For a ball-to-person pair, use `ball` and `skeleton`; the skeleton needs joint positions, for example from a motion-capture or pose-tracking export.

## When to use it, when not

- Use for portfolios, studios, agencies, product launches and personal sites where one striking object carries the brand, and the content fits five or six sections.
- Not for content-heavy sites, shops, dashboards or anything that must work well without WebGL. Not when the brand is light and colourful: the look depends on a dark ground and additive points.
- One object pair per page. Two morphing heroes on one page dilute it.

## Build a site

1. Copy `template/` into the new project (for example `site/`).
2. Edit `CONFIG` at the top of the module script; nothing else is needed for the hero:
   - `from` and `to`: `{type, ...}`. Types and options:
     - `sphere {r}`, `ball {r, stitches}` (seam curve with stitches in the accent colour), `ring {r, tube}`, `block {w, h, d, round}` (superellipsoid; `round` 0.2 sharp to 1 soft);
     - `text {text, font, weight}` (waits for the web font, then samples the glyphs);
     - `image {src, dark, threshold, width}` (a silhouette from dark or light pixels of a logo or photo; same origin or CORS);
     - `skeleton {joints, segments, trunk}` (points inside capsules between named joints; `segments` is `[a, b, radius]`; `trunk` is four joints: two hips, two shoulders);
     - `glb {src}` (samples the surface of every mesh with three.js MeshSurfaceSampler).
     Every shape is centred and scaled to the same height (`scale`, default 1.25) so A and B line up.
   - `notes.from` / `notes.to`: up to eight readouts per object. Anchor with `uv: [u, v]` on the shape's bounding box (best for text and images), `joint` (skeleton), `point: 0..1` (a point of the cloud; it moves with the object) or `at: [x, y, z]`. `label: 'xyz'` prints live coordinates; `value` is the accent line. Readouts beyond the third are hidden on phones.
   - `state`: the small kicker and line top-left for each object. `list`: the six-item grid. `points`, `size`, `flicker`, `spin`.
3. Replace the copy, navigation, sections, `<title>`, description, contact address and the placeholder project image. The hero has one slot each for name, role, proof and the scroll cue, marked `data-hero`; fill the proof line with something true (clients, numbers, awards), because the object alone does not say what you have done. Keep one italic word per headline; it is part of the look.
4. Change the tokens in `:root` only if the brand needs it: keep the ground below about 6 % lightness, the ink warm and off-white, and one accent.
5. Check it (below), then look at the screenshots yourself.

## Check it

```bash
node scripts/check_site.cjs SITE_ROOT index.html ./shots
```

It needs no web server: Playwright answers requests from the folder. Also run `node ../portfolio-hero-patterns/scripts/check_hero.cjs SITE_ROOT index.html` to check that name, role, proof and the scroll cue are readable on the first screen (it made the hero proof and cue 13 px instead of 11). It fails on console errors, images that did not load, horizontal overflow at 390 px, or a morph that does not run from 0 to 1 over the hero, and writes screenshots of the hero at three scroll points, every section, and two phone views. Tested here on the template (block to text), a ball-to-skeleton site, and variants for ball to ring, sphere to skeleton, and image to GLB.

## Design rules that keep the look

- Type: display in a high-contrast serif (Instrument Serif in the template), uppercase for the hero headline with one italic lower-case word; body in a system sans; every label in a monospace at 10 to 11 px, uppercase, tracked out.
- Layout: a 12-column feeling without a grid framework: hairline rules (`--line`), generous section padding (96 px), section kickers as `NN / Name` left and a short phrase right.
- Motion: only the hero moves. No scroll-jacking, no parallax on text, no entrance animations on sections. Reduced motion stops the flicker and the spin; the morph still follows the scroll because the reader drives it.
- Readouts must be true or clearly decorative. Live coordinates are real (they are the point's position); values are content you are responsible for. Do not invent metrics.
- Accent: seams, values and focus outlines only.

## Performance and robustness

- 14,000 points render as one draw call; the cost is fill rate. On weak phones lower `points` to 8,000 and `size` to 1.
- No WebGL: the canvas is removed and a soft radial backdrop shows; all text and sections still work.
- The template loads three.js 0.160.0 from jsDelivr (with an import map) and fonts from Google Fonts. For production, self-host both, and pin the versions you tested.
- `image` and `glb` sources must be same-origin or served with CORS.

## Before it goes live

- [ ] Every placeholder replaced: name, copy, navigation, contact address, project images and alt text.
- [ ] Readout values checked by whoever owns them.
- [ ] `check_site.cjs` passes; screenshots looked at on desktop and phone.
- [ ] Tested on a real phone and in Safari (not done here: only headless Chromium with software WebGL).
- [ ] three.js and fonts self-hosted or deliberately left on the CDN.
- [ ] No real person's likeness, photo or body data in the hero without their consent.

## Files

- `template/index.html`: the page, the shape library and the renderer in one file.
- `scripts/check_site.cjs`: the headless check.
