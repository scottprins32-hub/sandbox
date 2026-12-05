---
name: forma-3d-modeling
description: Models 3D parts and props with Forma (leanhthang70/forma3D, npm forma-3d, GPL-3.0), a small pure-Rust headless modeling engine built for AI agents - a short pipe language (Forma-Pipe) with primitives, booleans, bevel, shell, patterns, gears, threads and text, strict watertight checks, a built-in PNG renderer and SVG drawings, and export to GLB, STEP, 3MF, STL and OBJ - used through its CLI, its 4-tool MCP server or WASM in JS. Use this whenever the user wants Claude to model a hard-surface 3D object, printable part, enclosure, bracket, product mock-up or prop as code, needs STEP or 3MF out, wants 3D modeling without installing Blender, or mentions Forma, forma-3d, Forma-Pipe or "the 1 MB Blender in Rust" - even if they never name it. Main caveat - it is days old and its speed and token numbers are the author's own; pin the version, and it does no animation, sculpting or rigging.
---

# Forma (3D modeling for agents, no Blender)

From a reel by @rammcodes_ (Dec 2026: "a Blender alternative in Rust, 1.1 MB, 77x faster, 100x less RAM, 15.5x fewer tokens"). Read here on 2026-12-05: the repo at commit `afa9ca5` (version 0.4.5), its README, `SKILL.md`, `docs/reference/cli.md`, `docs/reference/apis.md`, the units guide and the first-part tutorial.

**Not run here.** Installing the npm package was refused by this environment's safety check, so nothing below was executed. The example in `examples/` is written to the documented language and is unverified until someone runs it.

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

- **npm (WASM, needs Node 18+):** `npm install forma-3d@0.4.5`, then `npx forma-3d eval part.forma`. Pin the version: `npx -y forma-3d` always fetches the newest release of a brand-new package.
- **Native:** clone the repo, read it, `cargo build --release` (about 1.7 MB binary `forma`).
- **MCP for Claude Code**, pinned: `claude mcp add forma -- npx -y -p forma-3d@0.4.5 forma-3d-mcp`.
  - Tools: `eval`, `inspect`, `tx` (checkpoint, rollback, undo, reset) and `export`.
  - The README claims the four tool schemas cost about 900 tokens.
- **Without MCP:** the CLI plus this skill is enough; `forma spec` prints the about-485-token language reference, and `forma spec --topic deform|curves|uv|remesh|scene` loads the rest.

**Before installing on a machine with anything private on it:**
- Check that the npm package's repository field points at `leanhthang70/forma3D`.
- The package defines no install scripts in 0.4.5. Install with `--ignore-scripts` anyway.
- `load("path")` reads mesh files from disk, and `.blend` export runs your local Blender (`BLENDER_BIN`).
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

## Files

- `examples/baseball_kit.forma`: a bat, a ball with raised seam and a home plate in millimetres. Written to the documented language, not yet run.
