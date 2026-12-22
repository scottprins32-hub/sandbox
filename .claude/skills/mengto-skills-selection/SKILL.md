---
name: mengto-skills-selection
description: Picks the few skills worth taking from Meng To's collection (MengTo/Skills, MIT, 310 skills from the founder of DesignCode) and says which to leave - anti-slop checks, scroll-driven and Three.js web techniques, live HTML product demos, animation performance, originality audits, plus games, 3D and video sets. Use this whenever the user mentions Meng To, DesignCode, ThreeUI skills, MengTo/Skills or "the design skills repo with 160 demos", wants to install design skills from it, or asks for a repo that stops AI-looking design. Main caveat - do not install all 310; their descriptions alone cost roughly 30,000 tokens and about two dozen are ready-made visual styles that make sites look alike.
---

# Meng To's skills

Read 2026-12-22 at commit `e822e1e` (21 Dec 2026), after a reel by @justinmendez.ai recommending it; he had not tried it yet. Read in full: LICENSE, CLAUDE.md, `no-ai-design-slop` (with ARTICLE.md) and `audit-ai-design-slop`. Read in part: the README and the other skills in the table below, whose references and demos were not opened. The remaining skills were judged by name and description only. **Nothing was installed or run**, and the bundled scripts were not reviewed.

## What it is

310 `SKILL.md` files under `agent-skills/<category>/`: web-design 117, game-development 52, 3d 51, codex 20, illustration 15, video-editing 14, ui 9, procedural-film 9, game-combat 7, media 7, workflow 6, mac-development 3. Many have a `demo/` folder. MIT, copyright 2026 Meng To; some demos bundle Three.js and fonts under their own licence files, so check the folder before shipping an asset. The README gives no install command for the whole set.

## Take these

| Job | Skill (path under `agent-skills/`) | Why, and what we already have |
|---|---|---|
| Keep or strip generic design | `ui/no-ai-design-slop`, `ui/audit-ai-design-slop` | **Already copied into this set** under the same names. Start there |
| Show an app working on a page without a video | `web-design/html-demo` | A scripted app window where every frame is a function of one clock. Same idea as `deterministic-frame-rendering`, aimed at live pages |
| Scroll-driven transformation | `web-design/scroll-scrubbed-visual-sequence` | Renderer choice and reduced-motion frame. `scroll-product-story` is our ready template; take this one for a custom sequence |
| SaaS or tool landing page | `web-design/product-proof-saas` | Real workflow as the proof, never faked output |
| Salon, clinic, studio with appointments | `web-design/editorial-service-booking` | Booking flow with stale-slot, failure and reschedule states. Pairs with `local-business-website-offer` |
| Page gets slow or hot over time | `codex/optimize-web-animations` | Stops offscreen work and leaks; measures before editing |
| Too close to a reference | `codex/audit-reference-originality` | Compares a build with its references, evidence for each overlap |
| Blank full-page screenshots | `codex/stitched-full-page-capture` | Stitches settled viewports; helps `web-design-review-loop` |
| "Get this to an 8" | `workflow/workflow-score-to-target` | Anchored rubric per item. The no-slop pair refuses numeric taste scores on purpose, so do not run both on one review |

For Three.js landscapes, weather, games or combat, open the matching category and take **one** skill for the effect in hand. Check `gltf-web-asset-pipeline`, `motion-and-3d-toolkit` and `ai-game-dev-stack` first.

## Leave these

- **Ready-made looks**: about two dozen with names such as `blue-laser-clean-glass-layout`, `funky-purple-container-tech`, `dark-glass-clean-layout`. Applied as they are, they are the template look the no-slop pair removes. Colour comes from the brand (`color-and-theming`) or `golden-palettes`.
- **Personal to the author**: `write-like-meng-on-x`, `genjutsu-scene`, `making-of-film`, `short-twin-camera`, `digital-twin`.
- **Posts or publishes to outside accounts**: `tiktok-post`, `short-release`, `release-threeui-demo`, `publish-project-to-github`, `workflow-ship-change`. Never run these without the user's explicit go-ahead for that post.
- **Needs paid keys or credits**: skills built on ElevenLabs or HeyGen, and those that generate with Seedream or other image models.

## Install one skill

There is no hook, plugin or background process to install: a skill is a folder.

1. Clone to a scratch folder, not into the project: `git clone --depth 1 https://github.com/MengTo/Skills`. The checkout is about 230 MB because of the demo media.
2. Read the whole `SKILL.md`, everything it links to, and every file in `scripts/` before running any of it.
3. Copy that one folder to `.claude/skills/<name>/`, without `demo/` and `agents/` unless you need them. Add the repo's `LICENSE` and note the commit.
4. Check that its description does not fire on work one of our skills owns. If it does, narrow the description.

## Gaps to close yourself

- Only 59 of the 117 web-design skills mention reduced motion. Add a `prefers-reduced-motion` path with a complete still frame to anything taken from the rest.
- Several were written for Codex and name its browser or image tools; swap in what is available here.
- The figures in the README ("20 hours of agent time") and in the reel are the author's own. No skill here comes with a measured before and after.

## Checklist

- [ ] Took one to three skills for this job, not a category.
- [ ] Read the skill and its scripts first; ran nothing unread.
- [ ] Licence copied and commit noted; bundled fonts and assets checked separately.
- [ ] Reduced motion, contrast and keyboard use checked in the result, not assumed.
- [ ] Nothing posted, published or generated for credits without the user saying so.
