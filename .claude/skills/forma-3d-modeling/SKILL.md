---
name: forma-3d-modeling
description: Models 3D parts and props with Forma (wrong-nebula/forma, npm forma-3d, GPL-3.0), a small pure-Rust headless modeling engine built for AI agents - a short pipe language (Forma-Pipe) with primitives, booleans, bevel, shell, patterns, gears, threads and text, strict watertight checks, a built-in PNG renderer and SVG drawings, and export to GLB, STEP, 3MF, STL and OBJ - used through its CLI, its 4-tool MCP server or WASM in JS. Use this whenever the user wants Claude to model a hard-surface 3D object, printable part, enclosure, bracket, product mock-up or prop as code, needs STEP or 3MF out, wants 3D modeling without installing Blender, or mentions Forma, forma-3d, Forma-Pipe or "the 1 MB Blender in Rust" - even if they never name it. Main caveat - it is days old and its speed and token numbers are the author's own; pin the version, and it does no animation, sculpting or rigging.
---

# Forma (3D modeling for agents, no Blender)

From a reel by @rammcodes_ (Dec 2026: "a Blender alternative in Rust, 1.1 MB, 77x faster, 100x less RAM, 15.5x fewer tokens").

**Sources, read on 2026-12-05:**
- **Upstream:** `wrong-nebula/forma`, tag `v0.4.5` (commit `afa9ca5`). `leanhthang70/forma3D`, which search results surface first, is a copy of that tag.
- **Docs:** the README, `SKILL.md`, `docs/reference/cli.md`, `docs/reference/apis.md`, the units guide and the first-part tutorial.

**Tested here** with `forma-3d@0.4.5` from npm, installed with `--ignore-scripts`:
- **The npm package matches upstream:** its JS files are byte-identical to the upstream tag `v0.4.5`, and its WASM module has zero imports.
- **The example:** a first simple version ran first time (3 watertight parts, 71 ms). The current `examples/baseball_kit.forma` has 6 parts, including a ball with 108 generated stitches; it is all watertight (`WT=ok NM=0`) and evaluates in about 1.7 s, almost all of it the 108 stitch unions.
- **The GLB is valid:** glTF 2, named nodes and materials, written in metres.
- **Exit codes:** a boolean that leaves nothing exits 3 and rolls back; a syntax error exits 1.
- **The MCP server:** answers over stdio with the 4 tools, whose schemas are about 690 tokens. An `eval` through it returned a watertight hollow cup.
- **Memory:** peak RSS was 66 MB through Node, because the 6-14 MB claim is for the native binary. The native binary was not built here.

## Decide first

| Job | Use |
|---|---|
| A hard-surface part described by how it is made (plate, bracket, enclosure, bolt, gear, mug, simple prop) | **Forma** |
| Need STEP for CAD, or 3MF with real units for a slicer | **Forma** |
| Machine without Blender, an edge function, a browser, a no-network sandbox | **Forma** (0.8 MB WASM, static binary) |
| Articulated mechanisms, robots, URDF or USD, joints | `sand3d-modeling` (Python over Blender) |
| Animation, rigging, sculpting, cloth, organic characters | Neither: real Blender, or a generative 3D model (`motion-and-3d-toolkit`, `gltf-web-asset-pipeline` for the web side) |

Forma is not a Blender replacement. It covers procedural polyhedral modeling, booleans and a studio preview, and nothing else.

## What the numbers really are

| The reel | The repo itself |
|---|---|
| 1.1 MB, 800x smaller | README: about 1.7 MB native, about 0.8 MB WASM, against 953 MB of Blender (about 530x). The figure differs across the author's own posts |
| 77x faster, 100x less RAM | README: 6-14 MB peak memory against 223 MB (16-36x). "77x" is not in the README |
| 15.5x fewer tokens | README: 3.49x fewer completion tokens averaged over 12 models on 6 tasks; 15.5x is the best case |

All benchmarks are the author's. The project was days old when read; expect breaking changes.

## Install

- **npm (WASM, needs Node 18+):** `npm install --ignore-scripts forma-3d@0.4.5`, then `npx forma-3d eval part.forma`. Pin the version: `npx -y forma-3d` always fetches the newest release of a brand-new package, and upstream ships several releases a day.
- **Native:** clone the repo, read it, `cargo build --release` (about 1.7 MB binary `forma`).
- **MCP for Claude Code**, pinned: `claude mcp add forma -- npx -y -p forma-3d@0.4.5 forma-3d-mcp`.
  - Tools: `eval`, `inspect`, `tx` (checkpoint, rollback, undo, reset) and `export`.
  - The README claims the four tool schemas cost about 900 tokens.
- **Without MCP:** the CLI plus this skill is enough; `forma spec` prints the about-485-token language reference, and `forma spec --topic deform|curves|uv|remesh|scene` loads the rest.

**Before installing on a machine with anything private on it:**
- **Provenance:** check that the npm package's repository field points at `wrong-nebula/forma`, and compare `bin/` with the matching upstream tag.
- **Install scripts:** 0.4.5 defines none. Install with `--ignore-scripts` anyway.
- **What touches your system:** the only code that starts a process is `bin/blend-bridge.mjs`, which runs your local Blender (`BLENDER_BIN`) for `.blend` export. `load("path")` reads mesh files from disk. No network calls were found in the CLI or MCP entry points.
- **Licence:** GPL-3.0-or-later. Use is free; shipping it inside your own distributed product makes that product GPL too.

## Workflow

1. **Units first:** `units("mm")` (or `cm`, `m`, `in`). Numbers default to metres; Z is up.
2. **Write the whole part in one script**, with parameters as scalars and `def` macros, rather than one primitive per call.
3. **Evaluate strictly:** `forma eval --strict --critique part.forma` (strict is the default). Exit code `3` means the result is not watertight (`WT!=ok` or `NM>0`) and was rolled back. Fix it, do not pass `--no-strict` to make it go away.
4. **Read the observation, then look once:** check `WT=ok NM=0`, `bbox`, `size`, `vol`; then `--render part.png --view iso` (or `quad`) and look at the picture before claiming the shape is right.
5. **Export:** `--out part.glb` (or `.step`, `.3mf`, `.stl`, `.obj`), `--draw part.svg` for a 3-view drawing. With more than one named part always add `--scene`, or only the last part is exported.

```bash
forma eval --strict --critique --scene --unit mm \
  --out kit.glb --render kit.png --view iso --draw kit.svg examples/baseball_kit.forma
```

## Forma-Pipe in one screen

- **Syntax:** `name = expr | op | op`. Names starting with `_` are helpers and stay out of the exported scene. `def name(a, b=1) = expr`; `[expr for i in range(n)]`; math `sin cos sqrt pi ...`.
- **Primitives:** `box(sx,sy,sz)`, `cyl(r,h,segs=32,axis=z)`, `cone(r0,r1,h)`, `sphere(r)`, `torus(R,r)`, `pipe(ro,ri,h)`, `gear(teeth,module=,h=,bore=)`, `thread(r0,r1,pitch,turns)`, `extrude2d([(x,y)...],z0,z1,holes=)`, `revolve([(r,z)...])`, `loft(...)`, `tube([(x,y,z)...],r=)`, `arc_tube(...)`, `text3d("TXT",height=,depth=)`, `load("file.glb|obj|stl")`. Common keywords `at=(x,y,z)` (or a list for batches), `z0=`, `rot=`.
- **Booleans:** `add(b, at=)`, `cut(b, at=[...])`, `intersect(b)`.
- **Features:** `bevel(vertical|top_rim|bottom_rim|outer_rim|sharp|all, w, segs=)`, `shell(t, open_top=true)`, `subsurf(levels, crease=)`, `extrude(top|bottom|sides|all, d)`, `inset(...)`, `mirror(x)`, `pattern_linear(n, step=)`, `pattern_radial(n, r=)`, `decimate(ratio=)`.
- **Place:** `move`, `rot` (degrees), `scale`, `on(base)`, `align(z, min, 0)`, `align_z0(z)`.
- **Look and measure:** `mat("name", color=(r,g,b), metallic=, roughness=)`, `color(...)`, `del("name")`, `section(part, z)`, `clearance(a, b)`.

## Rules that save retries (from the project's own guide)

- **Through-cuts:** make cutters taller than the part (cut a 4 mm plate with a 10 mm cylinder); coplanar grazing cuts fail.
- **Joins:** overlap joined solids slightly (about 0.02 units) instead of touching at a face.
- **Bevel, then shell:** `bevel(vertical, w)` before `shell(t)`.
- **Holes in one call:** `cut(cyl(...), at=[...])`, not a chain of cuts.
- **Selectors, not indices:** use the named edge and face selectors; never guess integer edge indices.
- **GLB:** is written in metres and Y-up whatever the script's units. STL and OBJ carry no units; 3MF does.
- **Repeated details with their own orientation** (stitches, rivets along a curve, knurling): compute them in a small script and write literal `tube()`/`cyl()` calls; the language has comprehensions but no per-item frames. See `examples/make_baseball_stitches.py`.
- **`subsurf` shrinks curved solids** (a 36.5 mm sphere ends at about 36.06 mm after `subsurf(2)`). Enlarge first, or detail placed on the surface will float.

## Files

- `examples/baseball_kit.forma`: a scene in millimetres. Tested: 6 parts, all watertight.
  - an 840 mm ash bat (lathe profile) with black grip tape;
  - a 73 mm ball with the figure-eight seam and 108 red double stitches;
  - a 17-inch home plate with a bevelled top edge.
- `examples/make_baseball_stitches.py`: generates the ball, seam and stitches as Forma-Pipe (pass a centre to move the ball).
- `examples/baseball_kit.png`, `examples/baseball_closeup.png`: Forma's own renders of the scene and the ball.
