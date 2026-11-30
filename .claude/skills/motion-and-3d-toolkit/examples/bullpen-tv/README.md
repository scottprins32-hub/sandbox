# Bullpen TV

A wall of television sets in a home-plate silhouette; each screen plays one view of the motion work. Point at a set to power it up, click to step in, Escape to go back; arrow keys and Enter work too. Open channels (07 to 10) take your own clip by drag-and-drop or "Choose a clip": it plays from a blob URL in your browser and is never uploaded.

Serve the folder (videos do not load from `file://`):

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

- `index.html`: three.js 0.160.0 (jsDelivr), RoundedBoxGeometry, EffectComposer with UnrealBloom. Procedural sets, CRT shader on a VideoTexture, seeded layout.
- `clips/`: 480x360 loops in MP4 (H.264) and WebM (VP9), cut from `pitch-lab`, `pitch-score`, `pitch-score-3d` (two renders of its page), `raea-render-engine` and `sand3d-modeling`. All synthetic or sample data; no real athlete is shown.

Design: an original take on a reel of a TV-pyramid portfolio (an UberDesigner template); no code or assets from it.
