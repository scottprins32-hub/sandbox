# Pill and rounded buttons: the Ariakit method

**Ground rule for this library:** every rounded or pill-shaped control with text, an icon, or both uses this spacing. Do not hand-tune `padding` and `gap` on a pill.

Source: a reel by Ariakit (@ariakitjs, Dec 2026), "You (and Claude) have been styling pill buttons wrong all along". Code read from the video. Verified here in Chromium with `pill-buttons.html`, a naive-vs-method demo that measures itself.

## The two problems with the usual pill

1. **The icon sits off-centre.** With `padding: .5em 1em` the icon is 1em from the side but only 0.5em from the top. In a fully round end it does not share the curve's centre. Measured on an 18 px button: 18 px at the side, 11.25 px at the top, 6.75 px off the cap's centre.
2. **The label looks cramped at a round end.** The curve cuts away part of the padding box, so the text gets less space than the padding says. The average space lost is `r × (1 − π/4) × r / pill`: 4.8 px on the same button.

## The CSS

```css
button {
  --py: 0.5em;                         /* block padding */
  --px: 1em;                           /* inline padding */
  --pill: calc(var(--py) + 0.5lh);     /* radius of a fully round end = half the height */
  --r: var(--pill);                    /* or any smaller radius, e.g. 15px */
  padding: var(--py) var(--px);
  gap: max(var(--py), var(--px) - (1lh - 1cap) / 2);
  border-radius: var(--r);
}
button > :first-child { margin-inline-start: var(--edge); }
button > :last-child  { margin-inline-end:   var(--edge); }

.icon  {                               /* icon next to an end: concentric with the curve */
  width: 1lh; height: 1lh;
  --edge: calc(var(--py) - var(--px)); /* negative: pulls the icon out so it sits --py from every edge */
}
.label {                               /* text next to an end: give back what the curve took */
  --edge: calc(var(--r) * (1 - pi / 4) * var(--r) / var(--pill));
}
```

Mark up the parts: `<button><span class="icon" aria-hidden="true">…</span><span class="label">Approve</span></button>`. The order decides which end each rule applies to; an icon-only button is just `.icon`.

## What it does (measured)

| | Usual pill | Ariakit method |
|---|---|---|
| Space around the icon | 18 px side, 11.25 px top | 9 px on every side |
| Icon centre vs the end cap's centre | 6.75 px off | 0 px: concentric |
| Space beside the label at a round end | 18 px, looks tighter | 22.8 px (18 + 4.8 for the curve) |

(18 px system font, `line-height: 1.5`, Chromium, from `pill-buttons.html`.)

## Rules

- **The gap** subtracts half the leading (`1lh − 1cap`), because the empty space above and below the capitals already reads as space. It never drops below `--py`.
- **Icons are `1lh` square**, so they sit on the text's line box and the height stays `2 × py + 1lh`.
- **Concentric only for a full pill.** With a smaller `--r` the icon still gets `--py` on every side, and the label's compensation shrinks with `r²`. That is correct; do not force concentricity.
- **Touch target:** keep 44 px on touch. Derive the padding from it instead of adding `min-height`: `--py: max(.5em, calc((44px - 1lh) / 2))`. `portfolio-hero-patterns` template 1 does this.
- **Square buttons** (`--r: 0`) make both corrections zero, so the same CSS is safe everywhere.

## Support

`lh`, `cap` and `pi` in `calc()` are in current Chromium, Safari and Firefox. They were all reported as supported in the Chromium used here. For older browsers, put a plain `padding` and `gap` before the custom-property block: unsupported values are dropped and the fallback stays.
