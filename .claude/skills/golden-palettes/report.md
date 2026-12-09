# Golden palettes: contrast report

Source: Carousel 'Most Expensive Colour Pallet in Figma (2026)' by @figma.tutors (figma.expert), read 2026-12-01. Hex values and role names as printed on the slides; tags and descriptions paraphrased. | One-accent trio: Reel by @lnunesdesigns, 'You don't need to keep adding colors, you just need one that makes the other work', read 2026-12-05. Names as on the reel's cards; three of its printed hex labels are wrong (copy-paste), so those values were measured from the video frames instead (+-2 per channel from compression). | Ember Dusk: reel by @marcelodesignxh, 'POV: You mastered color theory', read 2026-12-06; values measured from the cover image. | Golden Teal: reel by @niki.aroca, 'Golden color ratio', read from a screen recording on 2026-12-09; hex computed from the HSB values shown.


## Apple Modern

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#F5F5F7` | background | oklch(0.971 0.003 286.4) | 1.09 | 19.29 |
| `#1D1D1F` | primary | oklch(0.232 0.004 286.1) | 16.83 | 1.25 |
| `#AAAAAA` | secondary | oklch(0.738 0.000 89.9) | 2.32 | 9.04 |
| `#007AFF` | accent | oklch(0.603 0.218 257.4) | 4.02 | 5.23 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#F5F5F7` | `#1D1D1F` | `#AAAAAA` | `#007AFF` |
|---|---|---|---|---|
| `#F5F5F7` | – | 15.46 T | 2.13 | 3.69 U |
| `#1D1D1F` | 15.46 T | – | 7.24 T | 4.19 U |
| `#AAAAAA` | 2.13 | 7.24 T | – | 1.73 |
| `#007AFF` | 3.69 U | 4.19 U | 1.73 | – |

Light tokens:

- text `#1D1D1F` on bg `#F5F5F7`: 15.46 (needs 4.5) pass
- text `#1D1D1F` on surface `#FFFFFF`: 16.83 (needs 4.5) pass
- text-muted `#707072` on bg `#F5F5F7`: 4.54 (needs 4.5) pass
- on-action `#FFFFFF` on action `#0071F1`: 4.53 (needs 4.5) pass
- action `#0071F1` on bg `#F5F5F7`: 4.16 (needs 3) pass
- accent-text `#006BE7` on bg `#F5F5F7`: 4.53 (needs 4.5) pass
- border-strong `#8E8E8F` on bg `#F5F5F7`: 3.01 (needs 3) pass

Dark tokens:

- text `#F5F5F7` on bg `#1D1D1F`: 15.46 (needs 4.5) pass
- text `#F5F5F7` on surface `#29292B`: 13.33 (needs 4.5) pass
- text-muted `#AAAAAA` on bg `#1D1D1F`: 7.24 (needs 4.5) pass
- on-action `#1D1D1F` on action `#1781FF`: 4.50 (needs 4.5) pass
- action `#1781FF` on bg `#1D1D1F`: 4.50 (needs 3) pass
- accent-text `#1781FF` on bg `#1D1D1F`: 4.50 (needs 4.5) pass
- border-strong `#69696B` on bg `#1D1D1F`: 3.07 (needs 3) pass

Derived (not in the original palette): text-muted `#707072`, action `#0071F1 from #007AFF`, accent-text `#006BE7 from #007AFF`, action (dark) `#1781FF from #007AFF`, accent-text (dark) `#1781FF from #007AFF`

## Vibrant Sunset

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#4D3A4D` | primary | oklch(0.377 0.041 326.3) | 10.36 | 2.03 |
| `#BE5CA9` | secondary | oklch(0.619 0.157 336.1) | 3.97 | 5.29 |
| `#D59CC5` | tertiary | oklch(0.759 0.086 337.0) | 2.24 | 9.39 |
| `#EADADA` | background | oklch(0.901 0.018 17.5) | 1.35 | 15.54 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#4D3A4D` | `#BE5CA9` | `#D59CC5` | `#EADADA` |
|---|---|---|---|---|
| `#4D3A4D` | – | 2.61 | 4.63 T | 7.66 T |
| `#BE5CA9` | 2.61 | – | 1.77 | 2.94 |
| `#D59CC5` | 4.63 T | 1.77 | – | 1.65 |
| `#EADADA` | 7.66 T | 2.94 | 1.65 | – |

Light tokens:

- text `#4D3A4D` on bg `#EADADA`: 7.66 (needs 4.5) pass
- text `#4D3A4D` on surface `#EEE6E6`: 8.43 (needs 4.5) pass
- text-muted `#685E68` on bg `#EADADA`: 4.58 (needs 4.5) pass
- on-action `#FFFFFF` on action `#B1539D`: 4.57 (needs 4.5) pass
- action `#B1539D` on bg `#EADADA`: 3.38 (needs 3) pass
- accent-text `#4D3A4D` on bg `#EADADA`: 7.66 (needs 4.5) pass
- border-strong `#867A7A` on bg `#EADADA`: 3.06 (needs 3) pass

Dark tokens:

- text `#EADADA` on bg `#1D111D`: 13.51 (needs 4.5) pass
- text `#EADADA` on surface `#291C29`: 12.02 (needs 4.5) pass
- text-muted `#867E7E` on bg `#1D111D`: 4.61 (needs 4.5) pass
- on-action `#1D111D` on action `#BE5CA9`: 4.60 (needs 4.5) pass
- action `#BE5CA9` on bg `#1D111D`: 4.60 (needs 3) pass
- accent-text `#BE5CA9` on bg `#1D111D`: 4.60 (needs 4.5) pass
- border-strong `#6B5F6B` on bg `#1D111D`: 3.02 (needs 3) pass

Derived (not in the original palette): text-muted `#685E68`, action `#B1539D from #BE5CA9`, bg (dark) `#1D111D`, text-muted (dark) `#867E7E`

## Ocean Breeze

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#0B3D91` | primary | oklch(0.386 0.148 260.7) | 10.04 | 2.09 |
| `#3BA7F2` | secondary | oklch(0.701 0.146 243.5) | 2.63 | 8.00 |
| `#7FE7D6` | tertiary | oklch(0.860 0.101 182.0) | 1.47 | 14.30 |
| `#E8F6FF` | background | oklch(0.965 0.019 235.7) | 1.10 | 19.06 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#0B3D91` | `#3BA7F2` | `#7FE7D6` | `#E8F6FF` |
|---|---|---|---|---|
| `#0B3D91` | – | 3.82 U | 6.84 T | 9.12 T |
| `#3BA7F2` | 3.82 U | – | 1.79 | 2.38 |
| `#7FE7D6` | 6.84 T | 1.79 | – | 1.33 |
| `#E8F6FF` | 9.12 T | 2.38 | 1.33 | – |

Light tokens:

- text `#0B3D91` on bg `#E8F6FF`: 9.12 (needs 4.5) pass
- text `#0B3D91` on surface `#F8FFFF`: 9.92 (needs 4.5) pass
- text-muted `#54709C` on bg `#E8F6FF`: 4.56 (needs 4.5) pass
- on-action `#FFFFFF` on action `#0B3D91`: 10.04 (needs 4.5) pass
- action `#0B3D91` on bg `#E8F6FF`: 9.12 (needs 3) pass
- accent-text `#0B3D91` on bg `#E8F6FF`: 9.12 (needs 4.5) pass
- border-strong `#848E94` on bg `#E8F6FF`: 3.04 (needs 3) pass

Dark tokens:

- text `#E8F6FF` on bg `#0E1624`: 16.44 (needs 4.5) pass
- text `#E8F6FF` on surface `#192230`: 14.52 (needs 4.5) pass
- text-muted `#798085` on bg `#0E1624`: 4.52 (needs 4.5) pass
- on-action `#0E1624` on action `#5680C7`: 4.58 (needs 4.5) pass
- action `#5680C7` on bg `#0E1624`: 4.58 (needs 3) pass
- accent-text `#3BA7F2` on bg `#0E1624`: 6.90 (needs 4.5) pass
- border-strong `#5B6471` on bg `#0E1624`: 3.03 (needs 3) pass

Derived (not in the original palette): text-muted `#54709C`, bg (dark) `#0E1624`, text-muted (dark) `#798085`, action (dark) `#5680C7 from #0B3D91`

## Earthy Minimal

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#2E3A2F` | primary | oklch(0.334 0.025 147.2) | 11.92 | 1.76 |
| `#6B7F5B` | secondary | oklch(0.570 0.058 131.7) | 4.36 | 4.81 |
| `#D9C9B2` | tertiary | oklch(0.843 0.036 77.0) | 1.62 | 12.95 |
| `#C96F4F` | accent | oklch(0.637 0.123 40.1) | 3.58 | 5.87 |
| `#F8F6EE` | background | oklch(0.972 0.011 95.2) | 1.08 | 19.41 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#2E3A2F` | `#6B7F5B` | `#D9C9B2` | `#C96F4F` | `#F8F6EE` |
|---|---|---|---|---|---|
| `#2E3A2F` | – | 2.73 | 7.35 T | 3.33 U | 11.01 T |
| `#6B7F5B` | 2.73 | – | 2.69 | 1.22 | 4.03 U |
| `#D9C9B2` | 7.35 T | 2.69 | – | 2.21 | 1.50 |
| `#C96F4F` | 3.33 U | 1.22 | 2.21 | – | 3.31 U |
| `#F8F6EE` | 11.01 T | 4.03 U | 1.50 | 3.31 U | – |

Light tokens:

- text `#2E3A2F` on bg `#F8F6EE`: 11.01 (needs 4.5) pass
- text `#2E3A2F` on surface `#FFFFFF`: 11.92 (needs 4.5) pass
- text-muted `#6A726B` on bg `#F8F6EE`: 4.59 (needs 4.5) pass
- on-action `#FFFFFF` on action `#B25F42`: 4.56 (needs 4.5) pass
- action `#B25F42` on bg `#F8F6EE`: 4.21 (needs 3) pass
- accent-text `#AA5A3D` on bg `#F8F6EE`: 4.58 (needs 4.5) pass
- border-strong `#8F8D88` on bg `#F8F6EE`: 3.06 (needs 3) pass

Dark tokens:

- text `#F8F6EE` on bg `#0E190F`: 16.66 (needs 4.5) pass
- text `#F8F6EE` on surface `#19251A`: 14.69 (needs 4.5) pass
- text-muted `#D9C9B2` on bg `#0E190F`: 11.12 (needs 4.5) pass
- on-action `#0E190F` on action `#C96F4F`: 5.04 (needs 4.5) pass
- action `#C96F4F` on bg `#0E190F`: 5.04 (needs 3) pass
- accent-text `#C96F4F` on bg `#0E190F`: 5.04 (needs 4.5) pass
- border-strong `#5B665C` on bg `#0E190F`: 3.01 (needs 3) pass

Derived (not in the original palette): text-muted `#6A726B`, action `#B25F42 from #C96F4F`, accent-text `#AA5A3D from #C96F4F`, bg (dark) `#0E190F`

## Midnight Neon

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#0F172A` | primary | oklch(0.208 0.040 265.8) | 17.85 | 1.18 |
| `#7C3AED` | secondary | oklch(0.541 0.247 293.0) | 5.70 | 3.69 |
| `#22D3EE` | accent | oklch(0.797 0.134 211.5) | 1.81 | 11.62 |
| `#A78BFA` | tertiary | oklch(0.709 0.159 293.5) | 2.72 | 7.72 |
| `#EDE9FE` | background | oklch(0.943 0.028 294.6) | 1.19 | 17.69 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#0F172A` | `#7C3AED` | `#22D3EE` | `#A78BFA` | `#EDE9FE` |
|---|---|---|---|---|---|
| `#0F172A` | – | 3.13 U | 9.88 T | 6.56 T | 15.04 T |
| `#7C3AED` | 3.13 U | – | 3.15 U | 2.09 | 4.80 T |
| `#22D3EE` | 9.88 T | 3.15 U | – | 1.51 | 1.52 |
| `#A78BFA` | 6.56 T | 2.09 | 1.51 | – | 2.29 |
| `#EDE9FE` | 15.04 T | 4.80 T | 1.52 | 2.29 | – |

Light tokens:

- text `#0F172A` on bg `#EDE9FE`: 15.04 (needs 4.5) pass
- text `#0F172A` on surface `#F7F5FF`: 16.54 (needs 4.5) pass
- text-muted `#646A78` on bg `#EDE9FE`: 4.56 (needs 4.5) pass
- on-action `#FFFFFF` on action `#7C3AED`: 5.70 (needs 4.5) pass
- action `#7C3AED` on bg `#EDE9FE`: 4.80 (needs 3) pass
- accent-text `#7C3AED` on bg `#EDE9FE`: 4.80 (needs 4.5) pass
- border-strong `#888593` on bg `#EDE9FE`: 3.04 (needs 3) pass

Dark tokens:

- text `#EDE9FE` on bg `#0F172A`: 15.04 (needs 4.5) pass
- text `#EDE9FE` on surface `#1A2337`: 13.20 (needs 4.5) pass
- text-muted `#82808B` on bg `#0F172A`: 4.60 (needs 4.5) pass
- on-action `#FFFFFF` on action `#7C3AED`: 5.70 (needs 4.5) pass
- action `#7C3AED` on bg `#0F172A`: 3.13 (needs 3) pass
- accent-text `#A78BFA` on bg `#0F172A`: 6.56 (needs 4.5) pass
- border-strong `#5B6477` on bg `#0F172A`: 3.00 (needs 3) pass

Derived (not in the original palette): text-muted `#646A78`, text-muted (dark) `#82808B`

## Navy Pear

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#FEFFFA` | background | oklch(0.998 0.007 115.7) | 1.00 | 20.90 |
| `#092742` | primary | oklch(0.267 0.061 249.4) | 15.21 | 1.38 |
| `#D4F604` | accent | oklch(0.916 0.216 119.4) | 1.24 | 16.98 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#FEFFFA` | `#092742` | `#D4F604` |
|---|---|---|---|
| `#FEFFFA` | – | 15.14 T | 1.23 |
| `#092742` | 15.14 T | – | 12.30 T |
| `#D4F604` | 1.23 | 12.30 T | – |

Light tokens:

- text `#092742` on bg `#FEFFFA`: 15.14 (needs 4.5) pass
- text `#092742` on surface `#FFFFFF`: 15.21 (needs 4.5) pass
- text-muted `#667789` on bg `#FEFFFA`: 4.58 (needs 4.5) pass
- on-action `#FFFFFF` on action `#6A7E00`: 4.57 (needs 4.5) pass
- action `#6A7E00` on bg `#FEFFFA`: 4.55 (needs 3) pass
- accent-text `#092742` on bg `#FEFFFA`: 15.14 (needs 4.5) pass
- border-strong `#92938F` on bg `#FEFFFA`: 3.08 (needs 3) pass

Dark tokens:

- text `#FEFFFA` on bg `#0B1723`: 18.00 (needs 4.5) pass
- text `#FEFFFA` on surface `#16232F`: 15.89 (needs 4.5) pass
- text-muted `#80807D` on bg `#0B1723`: 4.57 (needs 4.5) pass
- on-action `#0B1723` on action `#D4F604`: 14.63 (needs 4.5) pass
- action `#D4F604` on bg `#0B1723`: 14.63 (needs 3) pass
- accent-text `#D4F604` on bg `#0B1723`: 14.63 (needs 4.5) pass
- border-strong `#596471` on bg `#0B1723`: 3.00 (needs 3) pass

Derived (not in the original palette): text-muted `#667789`, action `#6A7E00 from #D4F604`, bg (dark) `#0B1723`, text-muted (dark) `#80807D`

## Frost Gray

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#FEFFFA` | background | oklch(0.998 0.007 115.7) | 1.00 | 20.90 |
| `#3E4044` | primary | oklch(0.371 0.007 264.5) | 10.39 | 2.02 |
| `#074963` | accent | oklch(0.381 0.074 231.7) | 9.80 | 2.14 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#FEFFFA` | `#3E4044` | `#074963` |
|---|---|---|---|
| `#FEFFFA` | – | 10.34 T | 9.76 T |
| `#3E4044` | 10.34 T | – | 1.06 |
| `#074963` | 9.76 T | 1.06 | – |

Light tokens:

- text `#3E4044` on bg `#FEFFFA`: 10.34 (needs 4.5) pass
- text `#3E4044` on surface `#FFFFFF`: 10.39 (needs 4.5) pass
- text-muted `#747678` on bg `#FEFFFA`: 4.54 (needs 4.5) pass
- on-action `#FFFFFF` on action `#074963`: 9.80 (needs 4.5) pass
- action `#074963` on bg `#FEFFFA`: 9.76 (needs 3) pass
- accent-text `#074963` on bg `#FEFFFA`: 9.76 (needs 4.5) pass
- border-strong `#92938F` on bg `#FEFFFA`: 3.08 (needs 3) pass

Dark tokens:

- text `#FEFFFA` on bg `#141619`: 18.04 (needs 4.5) pass
- text `#FEFFFA` on surface `#1F2225`: 15.91 (needs 4.5) pass
- text-muted `#7F807D` on bg `#141619`: 4.56 (needs 4.5) pass
- on-action `#141619` on action `#5A869D`: 4.60 (needs 4.5) pass
- action `#5A869D` on bg `#141619`: 4.60 (needs 3) pass
- accent-text `#5A869D` on bg `#141619`: 4.60 (needs 4.5) pass
- border-strong `#616366` on bg `#141619`: 3.01 (needs 3) pass

Derived (not in the original palette): text-muted `#747678`, bg (dark) `#141619`, text-muted (dark) `#7F807D`, action (dark) `#5A869D from #074963`, accent-text (dark) `#5A869D from #074963`

## Galactic Magenta

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#FEFFFA` | background | oklch(0.998 0.007 115.7) | 1.00 | 20.90 |
| `#04183B` | primary | oklch(0.218 0.073 259.9) | 17.52 | 1.20 |
| `#2C92E5` | secondary | oklch(0.643 0.154 248.1) | 3.31 | 6.35 |
| `#ED1F9E` | accent | oklch(0.632 0.250 350.2) | 3.97 | 5.29 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#FEFFFA` | `#04183B` | `#2C92E5` | `#ED1F9E` |
|---|---|---|---|---|
| `#FEFFFA` | – | 17.43 T | 3.29 U | 3.95 U |
| `#04183B` | 17.43 T | – | 5.30 T | 4.41 U |
| `#2C92E5` | 3.29 U | 5.30 T | – | 1.20 |
| `#ED1F9E` | 3.95 U | 4.41 U | 1.20 | – |

Light tokens:

- text `#04183B` on bg `#FEFFFA`: 17.43 (needs 4.5) pass
- text `#04183B` on surface `#FFFFFF`: 17.52 (needs 4.5) pass
- text-muted `#687790` on bg `#FEFFFA`: 4.51 (needs 4.5) pass
- on-action `#FFFFFF` on action `#DD1393`: 4.58 (needs 4.5) pass
- action `#DD1393` on bg `#FEFFFA`: 4.55 (needs 3) pass
- accent-text `#04183B` on bg `#FEFFFA`: 17.43 (needs 4.5) pass
- border-strong `#92938F` on bg `#FEFFFA`: 3.08 (needs 3) pass

Dark tokens:

- text `#FEFFFA` on bg `#0E1624`: 18.03 (needs 4.5) pass
- text `#FEFFFA` on surface `#192230`: 15.92 (needs 4.5) pass
- text-muted `#80807D` on bg `#0E1624`: 4.57 (needs 4.5) pass
- on-action `#0E1624` on action `#ED1F9E`: 4.57 (needs 4.5) pass
- action `#ED1F9E` on bg `#0E1624`: 4.57 (needs 3) pass
- accent-text `#ED1F9E` on bg `#0E1624`: 4.57 (needs 4.5) pass
- border-strong `#5B6471` on bg `#0E1624`: 3.03 (needs 3) pass

Derived (not in the original palette): text-muted `#687790`, action `#DD1393 from #ED1F9E`, bg (dark) `#0E1624`, text-muted (dark) `#80807D`

## Ember Dusk

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#EDEAEB` | background | oklch(0.940 0.003 354.7) | 1.20 | 17.57 |
| `#16061C` | page (dark) | oklch(0.163 0.050 316.2) | 19.50 | 1.08 |
| `#5A1041` | primary | oklch(0.324 0.118 345.2) | 13.25 | 1.59 |
| `#B5305B` | secondary | oklch(0.525 0.171 6.0) | 5.93 | 3.54 |
| `#D9313C` | tertiary | oklch(0.582 0.203 23.2) | 4.71 | 4.45 |
| `#C37D3A` | warm highlight | oklch(0.651 0.119 61.6) | 3.33 | 6.31 |
| `#ED481E` | accent | oklch(0.634 0.208 34.6) | 3.79 | 5.55 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#EDEAEB` | `#16061C` | `#5A1041` | `#B5305B` | `#D9313C` | `#C37D3A` | `#ED481E` |
|---|---|---|---|---|---|---|---|
| `#EDEAEB` | – | 16.31 T | 11.08 T | 4.97 T | 3.94 U | 2.78 | 3.17 U |
| `#16061C` | 16.31 T | – | 1.47 | 3.29 U | 4.14 U | 5.86 T | 5.15 T |
| `#5A1041` | 11.08 T | 1.47 | – | 2.23 | 2.81 | 3.98 U | 3.50 U |
| `#B5305B` | 4.97 T | 3.29 U | 2.23 | – | 1.26 | 1.78 | 1.57 |
| `#D9313C` | 3.94 U | 4.14 U | 2.81 | 1.26 | – | 1.42 | 1.25 |
| `#C37D3A` | 2.78 | 5.86 T | 3.98 U | 1.78 | 1.42 | – | 1.14 |
| `#ED481E` | 3.17 U | 5.15 T | 3.50 U | 1.57 | 1.25 | 1.14 | – |

Light tokens:

- text `#16061C` on bg `#EDEAEB`: 16.31 (needs 4.5) pass
- text `#16061C` on surface `#F6F4F5`: 17.81 (needs 4.5) pass
- text-muted `#726676` on bg `#EDEAEB`: 4.53 (needs 4.5) pass
- on-action `#16061C` on action `#ED481E`: 5.15 (needs 4.5) pass
- action `#ED481E` on bg `#EDEAEB`: 3.17 (needs 3) pass
- accent-text `#B5305B` on bg `#EDEAEB`: 4.97 (needs 4.5) pass
- border-strong `#888586` on bg `#EDEAEB`: 3.06 (needs 3) pass

Dark tokens:

- text `#EDEAEB` on bg `#16061C`: 16.31 (needs 4.5) pass
- text `#EDEAEB` on surface `#221128`: 14.90 (needs 4.5) pass
- text-muted `#7C7A7B` on bg `#16061C`: 4.57 (needs 4.5) pass
- on-action `#16061C` on action `#ED481E`: 5.15 (needs 4.5) pass
- action `#ED481E` on bg `#16061C`: 5.15 (needs 3) pass
- accent-text `#ED481E` on bg `#16061C`: 5.15 (needs 4.5) pass
- border-strong `#69596F` on bg `#16061C`: 3.03 (needs 3) pass

Derived (not in the original palette): text-muted `#726676`, text-muted (dark) `#7C7A7B`

## Golden Teal

| Colour | Role | OKLCH | on white | on black |
|---|---|---|---|---|
| `#8FCFC9` | background | oklch(0.810 0.066 188.6) | 1.76 | 11.94 |
| `#24B2A7` | primary | oklch(0.691 0.114 186.7) | 2.62 | 8.00 |
| `#0E4540` | secondary | oklch(0.355 0.056 186.0) | 10.80 | 1.94 |
| `#F2AA30` | accent | oklch(0.788 0.152 75.1) | 1.99 | 10.57 |

Pairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):

| | `#8FCFC9` | `#24B2A7` | `#0E4540` | `#F2AA30` |
|---|---|---|---|---|
| `#8FCFC9` | – | 1.49 | 6.14 T | 1.13 |
| `#24B2A7` | 1.49 | – | 4.12 U | 1.32 |
| `#0E4540` | 6.14 T | 4.12 U | – | 5.44 T |
| `#F2AA30` | 1.13 | 1.32 | 5.44 T | – |

Light tokens:

- text `#0E4540` on bg `#8FCFC9`: 6.14 (needs 4.5) pass
- text `#0E4540` on surface `#B3D2CE`: 6.70 (needs 4.5) pass
- text-muted `#3D5551` on bg `#8FCFC9`: 4.56 (needs 4.5) pass
- on-action `#FFFFFF` on action `#946100`: 5.29 (needs 4.5) pass
- action `#946100` on bg `#8FCFC9`: 3.01 (needs 3) pass
- accent-text `#0E4540` on bg `#8FCFC9`: 6.14 (needs 4.5) pass
- border-strong `#43736F` on bg `#8FCFC9`: 3.04 (needs 3) pass

Dark tokens:

- text `#8FCFC9` on bg `#041A18`: 10.24 (needs 4.5) pass
- text `#8FCFC9` on surface `#0F2624`: 9.02 (needs 4.5) pass
- text-muted `#668683` on bg `#041A18`: 4.55 (needs 4.5) pass
- on-action `#041A18` on action `#F2AA30`: 9.06 (needs 4.5) pass
- action `#F2AA30` on bg `#041A18`: 9.06 (needs 3) pass
- accent-text `#F2AA30` on bg `#041A18`: 9.06 (needs 4.5) pass
- border-strong `#546765` on bg `#041A18`: 3.01 (needs 3) pass

Derived (not in the original palette): text-muted `#3D5551`, action `#946100 from #F2AA30`, bg (dark) `#041A18`, text-muted (dark) `#668683`
