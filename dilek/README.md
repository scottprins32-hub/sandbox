# Dilek Chicken: website redesign

A redesign of [dilek-chicken.nl](https://dilek-chicken.nl): static HTML, one CSS file and one small script, with no frameworks. The page URLs match the current site (`/menu/`, `/catering/`, `/vacatures/`, `/contact/`), so the switch-over needs no redirects.

**Idea:** *het spit staat nooit stil* (the spit never stops). The homepage opens in Dilek red: "Halal gegrilde kip bij **Dilek**", as wide as the column, on a rotisserie drum with a steel rod through it. The drum turns through the three locations, on its own and with scrolling, and drives a heat haze over the grill photo. The rest is type, prices and flat colour.

**House rules:** no small labels above headings, no beige, no rows of matching cards, no made-up stats or filler copy. No arrows on links, dots between words, pulsing status dots, pills, soft glows or sections that fade in on scroll. Three links in the menu, one button per screen that says what it does, prices up front, real reviews only (quoted word for word). Headings are in Alfa Slab One, a heavy slab like the logo.

Page changes reuse the idea: the old page tips away and the new one turns in, using the browser's native view transitions. Links are prefetched when you hover over them (Speculation Rules), so the page turn is instant.

## Preview

Online: **https://scottprins32-hub.github.io/sandbox/dilek/** (GitHub Pages, `gh-pages` branch). Every preview page is noindex, so it can't compete with the real site in search results.

Locally:

```bash
cd dilek && python3 -m http.server 8000   # open http://localhost:8000
```

To republish the online preview after a change, build it into a checkout of `gh-pages`, then commit and push that branch:

```bash
git worktree add ../ghp gh-pages
python3 dilek/tools/build.py --preview https://scottprins32-hub.github.io/sandbox/dilek/ --out ../ghp/dilek
```

## Editing

Page bodies live in `src/*.html`. Prices, opening hours, addresses and catering packages live only in `tools/build.py`. After any change:

```bash
python3 dilek/tools/build.py
```

This rewrites the HTML pages, `sitemap.xml` and the structured data Google reads (restaurants, opening hours, menu). Do not edit the generated `index.html` files by hand. To regenerate the share image, serve the folder and screenshot `tools/og.html` at 1200×630.

## What's in it

- **Live opening status** for each location (Amsterdam time), plus a summary line in the hero ("Nu open in Osdorp …").
- **"Welke is het dichtst bij mij?"** sorts the locations by distance. The browser only asks for location after a tap, and nothing leaves the device.
- **Catering "bon":** the form writes a live receipt as you fill it in. Submitting opens the visitor's mail app with the request filled in. No backend is needed, and nothing pretends to have been sent.
- Full menu with prices, each category with its own section and sticky category chips.
- Mobile action bar with the main action for each page (route, call, request, apply).
- Self-hosted fonts (Alfa Slab One + Archivo, OFL). No Google requests, no cookies, no trackers.
- AVIF images with WebP fallback, in two sizes each, with width and height set so nothing shifts.
- **Heat haze policy:** it only runs on desktops with a real GPU. Phones, Save-Data users and software WebGL (VMs, headless browsers) get the plain photo. It renders at about 30 fps while the spit is idle, and it stops when off-screen, paused or in a background tab. Add `?heat=1` to the URL to force it on for a demo.
- The Archivo font is subset to the glyphs and weight/width ranges the site uses (90 KB → 55 KB).
- Accessibility: skip link, visible focus, one `h1` per page, real links, alt text, reduced-motion substitutes, and a pause control for the turning spit and the heat. With reduced motion on, the drum, heat and page transitions all switch off. axe reports no violations on any page at 390px and 1440px.


## Before launch

- [ ] **Allergen information** (EU 1169/2011): replace the stub on `/menu/`.
- [ ] **Privacy statement**: replace the stub on `/privacy/` with approved wording (retention period, rights, contact).
- [ ] **Confirm facts** taken from the current site: all prices, opening hours, "gratis bezorging" (and the delivery area), "100% halal", "sinds 2014".
- [ ] **Reviews**: confirm the three reviewers agree to being quoted by name (they appear on the current site).
- [ ] **"Eerst proeven"** photo: based on customer reviews. Confirm with the owners that it is still common.
- [ ] **Westpoort postcode**: the site says 1046 BB, OpenStreetMap lists 1043. Confirm.
- [ ] **Photos and logo**: taken from the current site. Get the originals and usage rights from the client or photographer, plus a vector logo (the icons are upscaled from a 1024px PNG).
- [ ] **Catering form**: works through `mailto:`. For delivery without a mail app, connect a form service (e.g. Formspree or Basin) [confirm: price].
- [ ] Run Lighthouse on the live host (targets: LCP < 2.5 s, CLS < 0.05, INP < 200 ms). Not yet measured.
