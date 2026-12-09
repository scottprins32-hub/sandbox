#!/usr/bin/env python3
"""Four-colour palette from one main colour, by the golden ratio (method from a reel by @niki.aroca).

    python3 golden_ratio_palette.py "#24B2A7"            # main colour as hex
    python3 golden_ratio_palette.py --hsb 175 80 70     # or as hue, saturation %, brightness % (HSB/HSV)

In HSB (the colour picker in Figma and most design tools):
    main    H,          S,          B
    accent  H - 137.5,  S,          raised brightness (the reel uses 95%)
    light   H,          S x 0.382,  raised brightness (the reel uses 81%)
    dark    H,          S,          B x 0.382
137.5 degrees is the golden angle (360 x 0.382). The two raised brightness values are the reel's own
choices, not golden-ratio results; pass --accent-b and --light-b to change them.
Prints hex values and a JSON entry for palettes.json; run palette_check.py afterwards for contrast.
Standard library only.
"""
import argparse, colorsys, json

def hsb_hex(h, s, b):
    r, g, bl = colorsys.hsv_to_rgb((h % 360) / 360, s / 100, b / 100)
    return '#' + ''.join(f'{round(v * 255):02X}' for v in (r, g, bl))

def hex_hsb(x):
    x = x.lstrip('#'); r, g, b = (int(x[i:i + 2], 16) / 255 for i in (0, 2, 4))
    h, s, v = colorsys.rgb_to_hsv(r, g, b); return h * 360, s * 100, v * 100

ap = argparse.ArgumentParser()
ap.add_argument('hex', nargs='?')
ap.add_argument('--hsb', nargs=3, type=float, metavar=('H', 'S', 'B'))
ap.add_argument('--accent-b', type=float, default=95)
ap.add_argument('--light-b', type=float, default=81)
ap.add_argument('--name', default='Golden Ratio')
a = ap.parse_args()
h, s, b = a.hsb if a.hsb else hex_hsb(a.hex)
out = {
    'main':   (hsb_hex(h, s, b),                    f'H {h:.1f}  S {s:.0f}  B {b:.0f}'),
    'accent': (hsb_hex(h - 137.5, s, a.accent_b),   f'H {(h - 137.5) % 360:.1f}  S {s:.0f}  B {a.accent_b:.0f}'),
    'light':  (hsb_hex(h, s * .382, a.light_b),     f'H {h:.1f}  S {s * .382:.0f}  B {a.light_b:.0f}'),
    'dark':   (hsb_hex(h, s, b * .382),             f'H {h:.1f}  S {s:.0f}  B {b * .382:.0f}'),
}
for k, (hx, desc) in out.items(): print(f'{k:7} {hx}   {desc}')
role = {'main': 'primary', 'accent': 'accent', 'light': 'background', 'dark': 'secondary'}
print(json.dumps({'key': a.name.lower().replace(' ', '-'), 'name': a.name,
                  'colors': [{'hex': hx, 'role': role[k]} for k, (hx, _) in out.items()]}, indent=2))
