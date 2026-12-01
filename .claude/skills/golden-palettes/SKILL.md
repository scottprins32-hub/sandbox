---
name: golden-palettes
description: The five golden-standard colour palettes for every new site or app - Apple Modern, Vibrant Sunset, Ocean Breeze, Earthy Minimal and Midnight Neon - each turned into tested semantic tokens (background, surface, text, muted text, action with its label colour, accent text, decoration, borders) for light and dark, where every text and UI pair is computed against WCAG, plus a script that does the same for any new palette and a preview page. Use this whenever a project needs colours and the brand does not dictate them, the user asks for "a nice palette", "premium colours", "which colours should I use", a mood (clean, playful, calm, natural, futuristic), or wants to check a palette's contrast - even if they never name a palette. Main caveat - several palette colours fail as text or as button colours as printed; use the generated tokens, not the raw swatches.
---

# Golden palettes

The default starting point for colour in this library. Source: a carousel by @figma.tutors (figma.expert), "Most Expensive Colour Pallet in Figma (2026)", read 2026-12-01. The hex values and roles are as printed on the slides. The "used by top companies" logos on those slides are marketing, not evidence: do not repeat them as fact.

## The five

| Palette | Mood | Swatches (as printed) | Good for |
|---|---|---|---|
| **Apple Modern** | Clean, premium, timeless | #F5F5F7 · #1D1D1F · #AAAAAA · #007AFF | Products, SaaS, anything that should feel quiet and expensive |
| **Vibrant Sunset** | Bold, playful | #4D3A4D · #BE5CA9 · #D59CC5 · #EADADA | Creative brands, lifestyle, consumer apps |
| **Ocean Breeze** | Calm, fresh | #0B3D91 · #3BA7F2 · #7FE7D6 · #E8F6FF | Finance, health, utilities, clean UIs |
| **Earthy Minimal** | Warm, natural, elegant | #2E3A2F · #6B7F5B · #D9C9B2 · #C96F4F · #F8F6EE | Hospitality, food, wellness, premium lifestyle |
| **Midnight Neon** | Bold, futuristic | #0F172A · #7C3AED · #22D3EE · #A78BFA · #EDE9FE | SaaS, developer tools, tech launches, dark-first products |

Two observations from the hex values:
- Apple Modern's swatches match Apple's own light grey, near-black and iOS system blue.
- Midnight Neon's five colours are Tailwind CSS default palette values: slate-900, violet-600, cyan-400, violet-400 and violet-100.

## Use the tokens, not the swatches

`tokens/<palette>.css` gives each palette semantic tokens for light, plus a dark set under `prefers-color-scheme` and `[data-theme="dark"]`:

| Token | Meaning |
|---|---|
| `--color-bg` | Page background |
| `--color-surface` | Raised areas such as cards |
| `--color-text` | Body text |
| `--color-text-muted` | Secondary text |
| `--color-action` | Button and link background |
| `--color-on-action` | The label on `--color-action` |
| `--color-accent-text` | Coloured words and links |
| `--color-decor` | Shapes and illustrations only |
| `--color-border-subtle` | Decorative dividers |
| `--color-border-strong` | Boundaries that must be seen |

Each value carries its OKLCH in a comment. Components reference only these tokens; see `color-and-theming` for the token rules and `color-proportion-60-30-10` for the split.

Every pair is checked by `scripts/palette_check.py`:
- text, muted text, label and accent text at 4.5:1;
- action and strong border against the background at 3:1.

All 70 checked pairs pass; `report.md` has the full matrix.

What the check changed, because the printed swatches fail as-is:

- **Apple Modern:**
  - White on #007AFF is 4.02:1, so the light action is #0071F1, accent text #006BE7, and the dark action #1781FF. Same hue, lightness shifted.
  - #AAAAAA on #F5F5F7 is 2.1:1: never text. The derived muted text is #707072.
- **Vibrant Sunset:**
  - The light action is #B1539D, darkened from #BE5CA9; the original only works as decoration or large text.
  - #D59CC5 is decoration only.
  - The palette has no dark background, so the dark set uses a derived #1D111D.
- **Ocean Breeze:** #3BA7F2 and #7FE7D6 are decoration on light (2.4:1 and 1.3:1). #0B3D91 carries text and actions (9.1:1). Dark mode uses a derived #0E1624 and a lighter action #5680C7.
- **Earthy Minimal:** #C96F4F becomes #B25F42 as the light action and #AA5A3D as accent text. The dark set uses a derived #0E190F; #2E3A2F is too light for a dark page under this rule.
- **Midnight Neon:**
  - #7C3AED works as is in both modes.
  - #22D3EE (cyan) is decoration on light (1.5:1 on #EDE9FE), but strong on dark.
  - Accent text on dark is #A78BFA (6.6:1).

## Pick a palette

1. The brand dictates colours? Then do not use these. Run `palette_check.py` on the brand colours instead.
2. Otherwise pick by mood and audience from the table above. One palette per product; do not mix.
3. Copy `tokens/<palette>.css` into the project and map components to the tokens.
4. Apply 60/30/10:
   - 60% background and surface;
   - 30% text and the secondary colour in large areas;
   - 10% action and accent.
5. Decide light, dark or both before building (`color-and-theming`). Midnight Neon is the natural dark-first choice; Apple Modern and Ocean Breeze light-first.
6. Open `preview.html` to see the palette on real UI, and keep the contrast numbers in the design review.

## Any other palette

Add it to `palettes.json` (hex and role per colour), then run:

```bash
python3 scripts/palette_check.py palettes.json .
```

It writes the tokens, report and preview. It exits with code 1 if any pair fails. Every colour it had to invent or shift is listed as "derived", with the source colour.

## Files

- `palettes.json`: the five palettes as printed.
- `scripts/palette_check.py`: contrast matrix, OKLCH, token derivation, preview; standard library only.
- `tokens/*.css`: tokens per palette, light and dark.
- `report.md`: all contrast numbers.
- `preview.html`: every palette on sample UI, light and dark.
