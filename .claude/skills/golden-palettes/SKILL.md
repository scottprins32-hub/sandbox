---
name: golden-palettes
description: The golden-standard colour palettes for every new site or app - five full palettes (Apple Modern, Vibrant Sunset, Ocean Breeze, Earthy Minimal, Midnight Neon), three one-accent palettes (Navy Pear, Frost Gray, Galactic Magenta: two quiet colours plus one accent that makes them work), one warm dark-first palette (Ember Dusk: plum, raspberry, crimson, ochre and vermilion over a near-black plum page) and a golden-ratio method that builds main, accent, light and dark from any one colour (with Golden Teal as its example) - each turned into tested semantic tokens (background, surface, text, muted text, action with its label colour, accent text, decoration, borders) for light and dark, where every text and UI pair is computed against WCAG, plus a script that does the same for any new palette and a preview page. Use this whenever a project needs colours and the brand does not dictate them, the user asks for "a nice palette", "premium colours", "which colours should I use", "one accent colour", a mood, or wants to check a palette's contrast - even if they never name a palette. Main caveat - several palette colours fail as text or as button colours as printed; use the generated tokens, not the raw swatches.
---

# Golden palettes

The default starting point for colour in this library. Five full palettes come from a carousel by @figma.tutors (figma.expert), "Most Expensive Colour Pallet in Figma (2026)", read 2026-12-01. The hex values and roles are as printed on the slides. The "used by top companies" logos on those slides are marketing, not evidence: do not repeat them as fact.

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

## The one-accent trio

From a reel by @lnunesdesigns (read 2026-12-05): "You don't need to keep adding colours, you just need one that makes the other work." Each set is two quiet colours and one accent, shown on a sports or coaching website. The accent goes on one thing per screen, such as the key word in the headline or the main button, and nowhere else. That is the 10% in 60/30/10, taken literally.

| Palette | Mood | Swatches | Mode | Good for |
|---|---|---|---|---|
| **Navy Pear** | Sporty, confident | #092742 · #FEFFFA · **#D4F604** | Dark-first | Sports, training, performance brands |
| **Frost Gray** | Minimal, cool, technical | #FEFFFA · #3E4044 · **#074963** | Light-first | Apps, data products, quiet premium |
| **Galactic Magenta** | Electric, memorable | #04183B · #2C92E5 · **#ED1F9E** | Dark-first | Coaching, events, anything that must stand out |

**The reel's own labels are partly wrong.** Three of its printed hex codes are copy-paste errors:
- Neon Pear's card says #D23A00, which is orange;
- Cool Gray's card says #092742, which is the navy;
- Freezing Blue's card says #D23A00.

The values above were measured from the video frames, plus or minus 2 per channel from compression. The correct printed ones (#092742, #FEFFFA, #04183B, #2C92E5, #ED1F9E) match the measurements.

**The reel gives no light colour for Galactic Magenta,** so Ghost White #FEFFFA from the other two sets is added as its light background.

What the check does with them:
- **Navy Pear:**
  - The lime is 1.2:1 on white, so on light it is decoration only and the action becomes olive #6A7E00. That loses the look: use this palette dark.
  - On dark the lime is the action, with a dark label.
  - The reel's own navy #092742 also works as the dark page (white text about 15:1, lime about 12:1); the generated dark set uses a deeper #0B1723.
- **Frost Gray:** works as printed on light (petrol #074963 as action and accent text). On dark the action lightens to #5A869D.
- **Galactic Magenta:** light action #DD1393, a hair darker; on dark the original #ED1F9E carries the action. True Blue #2C92E5 is for imagery and large shapes, not text on light.

## Ember Dusk (warm, dark-first)

From a reel by @marcelodesignxh, "POV: You mastered color theory" (read 2026-12-06). It shows five swatches over a dark fintech hero: a credit card in front of a sunset sea. The name is this library's own; the reel prints no names or hex codes.

| Palette | Mood | Swatches | Mode | Good for |
|---|---|---|---|---|
| **Ember Dusk** | Warm, dramatic, premium | #5A1041 · #B5305B · #D9313C · #C37D3A · **#ED481E** | Dark-first | Fintech and cards, nightlife, music, premium consumer launches |

- **Where the values come from:** only the reel's cover image could be read (the video needs a login), so the swatches were measured from that JPEG, about plus or minus 3 per channel.
- **Page colours from the hero itself:** the reel gives none, so the near-black plum page #16061C and the off-white headline #EDEAEB were measured from the hero and added as the dark page and the light background.
- **Why it looks expensive:** five hues all sit in one warm band, from plum to orange (OKLCH hue about 345° round to 62°). The page is almost black with a plum tint instead of neutral black. Only the glow and the card carry saturated colour, so the colour reads as light, not paint.
- **What the check does with it:**
  - Vermilion #ED481E is the action in both modes, with a dark #16061C label (5.2:1); white on it is only 3.8:1.
  - On light, raspberry #B5305B is the accent text (5.0:1) and vermilion is not text.
  - Ochre and crimson fail as text on light (2.8:1 and 3.9:1): use them for glows, gradients and imagery.
  - Plum #5A1041 is a surface or gradient stop on dark, never text there (1.5:1).
- **The 60/30/10 split as the hero uses it:**
  - 60%: plum-black page;
  - 30%: the plum-to-crimson glow and imagery;
  - 10%: vermilion on the one call to action.
  The headline stays off-white, not coloured.

## Golden-ratio palette from one colour

From a reel by @niki.aroca, "Golden color ratio" (read from a screen recording on 2026-12-09). You pick one main colour, and the other three follow from the golden ratio, in HSB (the colour picker in Figma and most tools):

| Role | Hue | Saturation | Brightness | Example (main teal) |
|---|---|---|---|---|
| **Main** | H | S | B | 175° 80% 70% = **#24B2A7** |
| **Accent** | H − 137.5° (the golden angle) | S | raised, 95% | 37.5° 80% 95% = **#F2AA30** |
| **Light** | H | S × 0.382 | raised, 81% | 175° 31% 81% = **#8FCFC9** |
| **Dark** | H | S | B × 0.382 | 175° 80% 27% = **#0E4540** |

- **Generate it for any colour:** `python3 scripts/golden_ratio_palette.py "#24B2A7"` (or `--hsb 175 80 70`). It prints the four hex values and a `palettes.json` entry; then run `palette_check.py` for the tokens.
- **Why it works:** 137.5° is the golden angle, 360° × 0.382. It lands the accent far from the main hue, but not on the exact complement, so the pair contrasts without looking like a textbook opposite. The light and dark keep the main hue, so the four read as one family.
- **Two corrections to the reel:**
  - It writes the light's saturation as "80% − 61.8% = 31%". The 31% is right, but the sum is S × 0.382; 80 − 61.8 would be 18%.
  - The accent's 95% and the light's 81% brightness are the reel's own choices, not golden-ratio results. The script lets you change them (`--accent-b`, `--light-b`).
- **What the check did with Golden Teal:**
  - On dark (#041A18) everything works as made. The orange is the action, with a dark label (9.1:1), and the light teal is the text (10.2:1).
  - On the light teal page, the orange is nearly invisible (1.1:1). The action becomes bronze #946100 with a white label (5.3:1, and 3.0:1 against the page).
  - The main teal is never text on light (1.5:1). Use it for shapes, illustration and large areas.
  - Conclusion: this palette works best dark-first, or on white with the dark teal as text.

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

All checked pairs pass for all ten palettes; `report.md` has the full matrix.

**One accent, one place:** the script never uses the palette's loudest colour, or any colour with OKLCH chroma above 0.08, for muted text. If no calm palette colour reads at 4.5:1, it derives a neutral between text and background. Before this rule, the accent leaked into secondary text in several dark sets (lime in Navy Pear, magenta in Galactic Magenta, cyan in Midnight Neon).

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
5. Decide light, dark or both before building (`color-and-theming`). Midnight Neon, Navy Pear, Galactic Magenta, Ember Dusk and Golden Teal are dark-first; Apple Modern, Ocean Breeze and Frost Gray light-first.
6. Open `preview.html` to see the palette on real UI, and keep the contrast numbers in the design review.

## Any other palette

Add it to `palettes.json` (hex and role per colour), then run:

```bash
python3 scripts/palette_check.py palettes.json .
```

It writes the tokens, report and preview. It exits with code 1 if any pair fails. Every colour it had to invent or shift is listed as "derived", with the source colour. A light-mode action that has to be shifted is darkened until it carries a white label (4.5:1) and also stands out from the page (3:1). Before 2026-12-09 it only checked the label, and Golden Teal's first run caught that.

## Files

- `palettes.json`: the ten palettes, with source notes; the one-accent trio's corrected values are explained per palette.
- `scripts/golden_ratio_palette.py`: four colours from one main colour by the golden ratio (standard library only).
- `scripts/palette_check.py`: contrast matrix, OKLCH, token derivation, preview; standard library only.
- `tokens/*.css`: tokens per palette, light and dark.
- `report.md`: all contrast numbers.
- `preview.html`: every palette on sample UI, light and dark.
