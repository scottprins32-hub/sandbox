"""Generate the baseball's seam and 108 double stitches as Forma-Pipe.

Forma-Pipe has no loops over geometry with per-item orientation, so the
stitches are computed here and written out as literal tube() calls. Paste the
output into a .forma file (baseball_kit.forma was made this way).

The seam is the "tennis-ball curve", which lies exactly on a unit sphere:
    x = (1-k) cos t + k cos 3t
    y = (1-k) sin t - k sin 3t
    z = 2 sqrt(k(1-k)) sin 2t
Stitches are spaced evenly by arc length; each is a chevron across the seam.

Usage: python3 make_baseball_stitches.py [cx cy cz] > ball.forma
"""
import bisect
import math
import sys

R = 36.5          # ball radius in mm (73 mm ball)
K = 0.22          # seam shape
STITCHES = 108    # a regulation ball has 108 double stitches
SUBSURF_FIX = 36.95  # sphere radius before subsurf(2), which shrinks it to about 36.5


def seam(t):
    return ((1 - K) * math.cos(t) + K * math.cos(3 * t),
            (1 - K) * math.sin(t) - K * math.sin(3 * t),
            2 * math.sqrt(K * (1 - K)) * math.sin(2 * t))


def unit(v):
    n = math.sqrt(sum(c * c for c in v))
    return tuple(c / n for c in v)


def cross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def main():
    cx, cy, cz = (float(a) for a in sys.argv[1:4]) if len(sys.argv) >= 4 else (0.0, 0.0, R)
    fmt = lambda p: "(%.2f, %.2f, %.2f)" % (p[0] + cx, p[1] + cy, p[2] + cz)
    on = lambda v, r: tuple(r * c for c in unit(v))

    n = 4000
    pts = [seam(2 * math.pi * i / n) for i in range(n + 1)]
    length = [0.0]
    for i in range(1, n + 1):
        length.append(length[-1] + math.dist(pts[i], pts[i - 1]))

    stitches = []
    for m in range(STITCHES):
        j = bisect.bisect_left(length, length[-1] * (m + 0.5) / STITCHES)
        t = 2 * math.pi * j / n
        p = unit(seam(t))
        tan = unit(tuple(a - b for a, b in zip(seam(t + 1e-3), seam(t - 1e-3))))
        side = unit(cross(p, tan))
        w, s = 3.3 / R, 1.4 / R
        a = on(tuple(p[i] + w * side[i] - s * tan[i] for i in range(3)), R + 0.45)
        c = on(tuple(p[i] + 0.6 * s * tan[i] for i in range(3)), R + 0.6)
        b = on(tuple(p[i] - w * side[i] - s * tan[i] for i in range(3)), R + 0.45)
        stitches.append("tube([%s, %s, %s], r=0.55)" % (fmt(a), fmt(c), fmt(b)))

    line = ", ".join(fmt(on(seam(2 * math.pi * i / 240), R + 0.05)) for i in range(241))
    print('units("mm")')
    print('ball = sphere(%.2f, at=(%.1f, %.1f, %.1f)) | subsurf(2)' % (SUBSURF_FIX, cx, cy, cz))
    print('  | mat("cowhide", color=(0.96, 0.95, 0.90), roughness=0.65)')
    print('seam = tube([%s], r=0.35) | mat("seam", color=(0.62, 0.60, 0.56), roughness=0.7)' % line)
    print("stitches = " + stitches[0])
    for st in stitches[1:]:
        print("  | add(%s)" % st)
    print('  | mat("red_stitch", color=(0.80, 0.08, 0.12), roughness=0.55)')


if __name__ == "__main__":
    main()
