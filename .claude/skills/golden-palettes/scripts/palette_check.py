#!/usr/bin/env python3
"""Turn a palette (hex colours with roles) into tested semantic tokens.

    python3 palette_check.py palettes.json OUTDIR

For every palette: a WCAG contrast matrix of all pairs, OKLCH values, and semantic tokens for light and dark that
only pair colours where the contrast passes (text 4.5:1, UI boundaries and large text 3:1). When no palette colour
passes for a role, one is derived in OKLCH from the palette's own hue and marked "derived". Writes
OUTDIR/tokens/<key>.css, OUTDIR/report.md and OUTDIR/preview.html. Standard library only.
"""
import json, math, os, sys

# ---------- colour maths ----------
def hex_rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
def rgb_hex(c):
    return '#' + ''.join(f'{max(0, min(255, round(v * 255))):02X}' for v in c)
def lin(v): return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
def delin(v): return 12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055
def lum(h):
    r, g, b = (lin(v) for v in hex_rgb(h)); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + 0.05) / (lb + 0.05)
def to_oklch(h):
    r, g, b = (lin(v) for v in hex_rgb(h))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (math.copysign(abs(x) ** (1 / 3), x) for x in (l, m, s))
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    C = math.hypot(A, B); H = math.degrees(math.atan2(B, A)) % 360
    return L, C, H
def from_oklch(L, C, H):
    A, B = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
    m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
    s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return rgb_hex([delin(max(0, min(1, v))) for v in (r, g, b)])
def oklch_str(h):
    L, C, H = to_oklch(h); return f'oklch({L:.3f} {C:.3f} {H:.1f})'
def shift_to(h, other, target, darker):
    """Move h's lightness (keeping hue, easing chroma) until contrast with `other` reaches target."""
    L, C, H = to_oklch(h); step = -0.005 if darker else 0.005; c = h
    for _ in range(200):
        L += step; C *= 0.995
        if not 0 <= L <= 1: break
        c = from_oklch(L, C, H)
        if contrast(c, other) >= target: return c
    return c

# ---------- token derivation ----------
def build(p):
    cols = [c['hex'].upper() for c in p['colors']]; roles = {c['role']: c['hex'].upper() for c in p['colors']}
    derived = []
    def pick_text(bg, pool, target):
        ok = sorted([c for c in pool if contrast(c, bg) >= target], key=lambda c: -contrast(c, bg))
        return ok[0] if ok else None
    def theme(bg, dark):
        t = {}; t['bg'] = bg
        L, C, H = to_oklch(bg)
        t['surface'] = from_oklch(min(1, L + 0.03), C * 0.5, H) if not dark else from_oklch(L + 0.05, C, H)
        if not dark and L >= 0.97: t['surface'] = '#FFFFFF'
        pool = [c for c in cols if c != bg]
        txt = pick_text(bg, pool, 7) or pick_text(bg, pool, 4.5)
        if not txt:
            base = min(cols, key=lum) if not dark else max(cols, key=lum)
            txt = shift_to(base, bg, 7, darker=not dark); derived.append(('text' + (' (dark)' if dark else ''), txt))
        t['text'] = txt
        # muted text: the calmest palette colour that still reads (4.5:1). Never the accent: the most colourful colour is
        # the brand's voice and belongs on the action only (one accent, one place).
        loudest = max(pool, key=lambda c: to_oklch(c)[1]) if pool else None
        muted = [c for c in pool if c not in (txt, loudest) and to_oklch(c)[1] <= 0.08 and 4.5 <= contrast(c, bg) < contrast(txt, bg)]
        if muted: t['text-muted'] = min(muted, key=lambda c: to_oklch(c)[1])
        else:
            Lt = to_oklch(txt)[0]; mid = from_oklch((Lt + L) / 2, to_oklch(txt)[1] * 0.6, to_oklch(txt)[2])
            t['text-muted'] = mid if contrast(mid, bg) >= 4.5 else shift_to(mid, bg, 4.5, darker=not dark)
            derived.append(('text-muted' + (' (dark)' if dark else ''), t['text-muted']))
        # action: the palette's most colourful colour is the brand's voice. Use it as is when it stands out from bg (3:1)
        # and carries a readable label (4.5:1); otherwise keep its hue and shift lightness until a label passes.
        chroma = [c for c in pool if to_oklch(c)[1] > 0.04]
        src = max(chroma, key=lambda c: to_oklch(c)[1]) if chroma else (min(pool, key=lum) if not dark else max(pool, key=lum))
        on = max(['#FFFFFF', t['text'], bg], key=lambda o: contrast(o, src))
        if contrast(src, bg) >= 3 and contrast(on, src) >= 4.5:
            t['action'], t['on-action'] = src, on
        else:
            if not dark:
                # dark enough for a white label AND to stand out from the background (3:1), whichever needs darker
                a = min(shift_to(src, '#FFFFFF', 4.5, darker=True), shift_to(src, bg, 3, darker=True), key=lum); on = '#FFFFFF'
            else: a = shift_to(src, bg, 4.5, darker=False); on = bg
            t['action'], t['on-action'] = a, on; derived.append(('action' + (' (dark)' if dark else ''), f'{a} from {src}'))
        # accent for text and links: a colourful palette colour with 4.5:1 on bg, else the action source shifted until it passes
        acc = [c for c in chroma if contrast(c, bg) >= 4.5]
        if acc: t['accent-text'] = max(acc, key=lambda c: to_oklch(c)[1])
        else:
            t['accent-text'] = shift_to(src, bg, 4.5, darker=not dark); derived.append(('accent-text' + (' (dark)' if dark else ''), f"{t['accent-text']} from {src}"))
        # decoration: the most colourful palette colour, for shapes and illustrations only (no contrast promise)
        t['decor'] = max(cols, key=lambda c: to_oklch(c)[1])
        t['border-subtle'] = from_oklch(L - 0.08 if not dark else L + 0.08, C, H)
        t['border-strong'] = shift_to(t['border-subtle'], bg, 3, darker=not dark)
        return t
    light_bg = roles.get('background') or max(cols, key=lum)
    light = theme(light_bg, False)
    dark_cands = [c for c in cols if to_oklch(c)[0] <= 0.32 and to_oklch(c)[1] <= 0.06]
    if dark_cands: dark_bg = min(dark_cands, key=lambda c: to_oklch(c)[0])
    else:
        L, C, H = to_oklch(roles.get('primary', min(cols, key=lum))); dark_bg = from_oklch(0.2, min(C, 0.03), H); derived.append(('bg (dark)', dark_bg))
    dark = theme(dark_bg, True)
    return light, dark, derived

def css(p, light, dark):
    def block(t):
        return '\n'.join(f'  --color-{k}: {v}; /* {oklch_str(v)} */' for k, v in t.items())
    return (f"/* {p['name']} - golden palette tokens. Generated by palette_check.py; every text pair checked against WCAG. */\n"
            f":root {{\n{block(light)}\n}}\n"
            f"@media (prefers-color-scheme: dark) {{ :root:not([data-theme=\"light\"]) {{\n{block(dark)}\n}} }}\n"
            f":root[data-theme=\"dark\"] {{\n{block(dark)}\n}}\n")

PAIRS = [('text', 'bg', 4.5), ('text', 'surface', 4.5), ('text-muted', 'bg', 4.5), ('on-action', 'action', 4.5), ('action', 'bg', 3),
         ('accent-text', 'bg', 4.5), ('border-strong', 'bg', 3)]

def main():
    src, out = sys.argv[1], sys.argv[2]; data = json.load(open(src)); os.makedirs(os.path.join(out, 'tokens'), exist_ok=True)
    rep = ['# Golden palettes: contrast report\n', f"Source: {data['source']}\n"]; prev = []; fails = 0
    for p in data['palettes']:
        light, dark, derived = build(p); open(os.path.join(out, 'tokens', p['key'] + '.css'), 'w').write(css(p, light, dark))
        cols = [c['hex'].upper() for c in p['colors']]
        rep.append(f"\n## {p['name']}\n\n| Colour | Role | OKLCH | on white | on black |\n|---|---|---|---|---|")
        for c in p['colors']:
            h = c['hex'].upper(); rep.append(f"| `{h}` | {c['role']} | {oklch_str(h)} | {contrast(h, '#FFFFFF'):.2f} | {contrast(h, '#000000'):.2f} |")
        rep.append('\nPairs inside the palette (ratio; T = text 4.5, U = UI and large text 3):\n')
        rep.append('| | ' + ' | '.join(f'`{c}`' for c in cols) + ' |'); rep.append('|---' * (len(cols) + 1) + '|')
        for a in cols:
            row = []
            for b in cols:
                if a == b: row.append('–'); continue
                r = contrast(a, b); row.append(f"{r:.2f} {'T' if r >= 4.5 else 'U' if r >= 3 else ''}".strip())
            rep.append(f'| `{a}` | ' + ' | '.join(row) + ' |')
        for name, t in (('Light', light), ('Dark', dark)):
            rep.append(f'\n{name} tokens:\n')
            for f, b, need in PAIRS:
                r = contrast(t[f], t[b]); ok = r >= need; fails += 0 if ok else 1
                rep.append(f"- {f} `{t[f]}` on {b} `{t[b]}`: {r:.2f} (needs {need}) {'pass' if ok else 'FAIL'}")
        if derived: rep.append('\nDerived (not in the original palette): ' + ', '.join(f'{k} `{v}`' for k, v in derived))
        prev.append((p, light, dark, derived))
    open(os.path.join(out, 'report.md'), 'w').write('\n'.join(rep) + '\n')
    open(os.path.join(out, 'preview.html'), 'w').write(preview(prev))
    print(f'{len(data["palettes"])} palettes; token pairs failing: {fails}; wrote {out}/tokens, report.md, preview.html')
    sys.exit(1 if fails else 0)

def preview(items):
    cards = []
    for p, light, dark, derived in items:
        for mode, t in (('light', light), ('dark', dark)):
            sw = ''.join(f'<span style="background:{c["hex"]}" title="{c["hex"]} {c["role"]}"></span>' for c in p['colors'])
            badges = ''.join(f'<li>{f} on {b}: <b>{contrast(t[f], t[b]):.1f}:1</b></li>' for f, b, _ in PAIRS[:5])
            cards.append(f'''<article style="--bg:{t['bg']};--surface:{t['surface']};--text:{t['text']};--muted:{t['text-muted']};--action:{t['action']};--on:{t['on-action']};--accent:{t['accent-text']};--decor:{t['decor']};--bs:{t['border-subtle']};--bstrong:{t['border-strong']}">
<header><span class="k">{p['name']} · {mode}</span><span class="sw">{sw}</span></header>
<h2>Read the pitch in <em>three</em> dimensions.</h2><p>Body copy in the text colour, with a <a href="#">link in the accent</a>. Muted line below.</p><p class="m">Muted text · 13 px · secondary details</p>
<div class="row"><button>Primary action</button><button class="ghost">Secondary</button><span class="chip">Tag</span></div>
<div class="card"><i></i><div><b>Surface card</b><span>Raised on the surface token, subtle border.</span></div></div>
<ul>{badges}</ul></article>''')
    return '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Golden Palettes</title>
<style>:root{--page:#f4f3f0;--ink:#151515}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--page:#111;--ink:#eee}}:root[data-theme="dark"]{--page:#111;--ink:#eee}
*{box-sizing:border-box}body{margin:0;background:var(--page);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:24px 16px}
h1{max-width:1200px;margin:0 auto 6px;font-size:26px}p.lead{max-width:1200px;margin:0 auto 22px;opacity:.75}
.grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:18px}
article{background:var(--bg);color:var(--text);border-radius:16px;padding:20px;border:1px solid var(--bs)}
header{display:flex;justify-content:space-between;align-items:center;gap:10px}.k{font:12px ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.sw{display:flex;gap:4px}.sw span{width:18px;height:18px;border-radius:5px;border:1px solid var(--bs)}
h2{font-size:24px;line-height:1.15;margin:14px 0 8px}h2 em{color:var(--accent)}p{margin:0 0 8px}a{color:var(--accent)}.m{color:var(--muted);font-size:13px}
.row{display:flex;gap:8px;align-items:center;margin:12px 0}button{font:600 14px system-ui;padding:10px 14px;border-radius:10px;border:0;background:var(--action);color:var(--on);min-height:44px}
button.ghost{background:transparent;color:var(--text);border:1px solid var(--bstrong)}.chip{font-size:12px;padding:4px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--bs)}
.card{display:flex;gap:12px;align-items:center;background:var(--surface);border:1px solid var(--bs);border-radius:12px;padding:12px}.card i{width:40px;height:40px;border-radius:10px;background:var(--decor);flex:none}.card b{display:block}.card span{color:var(--muted);font-size:13px}
ul{margin:12px 0 0;padding:0;list-style:none;font:12px ui-monospace,Menlo,monospace;color:var(--muted);display:grid;grid-template-columns:1fr 1fr;gap:2px 10px}ul b{color:var(--text)}</style></head><body>
<h1>Golden palettes</h1><p class="lead">''' + str(len(cards) // 2) + ''' palettes turned into semantic tokens; every text pair is computed against WCAG (text 4.5:1, UI 3:1). Light and dark per palette.</p>
<div class="grid">''' + '\n'.join(cards) + '</div></body></html>'

if __name__ == '__main__':
    main()
