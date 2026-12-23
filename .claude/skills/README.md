# Design and UX skill set

Eighteen design and UX skills in three layers, plus a separate six-skill game-development set (below). They are project-agnostic — written to
be copied into any future website or app repo, not tied to this codebase.

The agent loads a skill automatically when a task matches its `description`. You can also invoke one by name.

## The three layers

Each layer answers a different question. Real work usually needs all three, and the most common failure is
using one where another was needed — a spacing tweak will not fix a screen that asks the user a question
they cannot answer.

| Layer | Question | Router |
|---|---|---|
| **Behaviour** | Why does this work on a human? | `ux-psychology` |
| **Commitment** | What question does each element make the user ask? | `decision-screen-design` |
| **Craft** | What are the actual values — px, ratios, states? | `ui-craft` |

### Behaviour — 9 skills

| Skill | Answers |
|---|---|
| **ux-psychology** | Router and 71-entry principle catalogue. **Start here.** Forces a product diagnosis before any technique is picked. |
| **attention-and-hierarchy** | Where does the eye land, and is that where it needs to be? Preattentive salience, Gestalt, whitespace, scan patterns, contrast. |
| **friction-and-flow** | Why do people abandon a task they meant to finish? Cognitive load, Hick's/Fitts's, forms, defaults, and perceived performance — waiting is friction. Includes ten fast-feel techniques with a working demo. |
| **list-and-queue-design** | The list, table or work queue someone works all day. Default sort as the product opinion, row actions, bulk operations, filter state in the URL, and queue mechanics — claiming, ageing, and emptying. |
| **persuasive-copy** | Does the wording move the decision? Framing, anchoring, social proof, CTA labels, errors, pricing language. |
| **onboarding-activation** | How fast does a new user reach the moment value becomes real? Time-to-value, deferred signup, endowed progress, empty states that teach. |
| **habit-loop-design** | Why would they come back tomorrow? B=MAP, the Hook model, variable reward, stored value, streaks, notification budgets — and when a habit loop is the wrong goal entirely. |
| **ethical-persuasion-audit** | Is this persuasion or manipulation, and is it lawful? Pattern taxonomy with fixes, plus the EU and US legal layer. |
| **behavioral-metrics** | Did it work, and what did it break? Activation, retention curve shape, guardrail metrics, honest A/B testing. |

### Commitment — 1 skill

| Skill | Answers |
|---|---|
| **decision-screen-design** | The moment someone decides to pay, book, subscribe or pick a plan. Its spine is an element-by-element question audit; it also owns pricing *display* and the mechanics of reference pricing and auto-renewal (Art. 6a and what it does not cover). Whether a specific claim on the screen is true and lawful is `ethical-persuasion-audit` move 4 — that split is stated here and nowhere else. |

### Craft — 8 skills

| Skill | Answers |
|---|---|
| **ui-craft** | Router, plus the design-token layer (primitive vs semantic) that makes the other five one system rather than five sets of preferences. Holds the density contract the five presets are named by, the field-and-outdoor modifier, and the degraded-case check. |
| **typography-system** | Typefaces, the size scale with tracking and line-height per step, measure, tabular figures, webfont loading. Start here on a new project — most of a UI is text. |
| **spacing-and-layout** | The spacing scale and why, space within a group vs between groups as numbers, grids and when they don't apply, container queries, reflow. Ground rule: pill buttons use the Ariakit method (`references/pill-buttons.md`). |
| **color-and-theming** | Brand hue to 50–950 ramps in OKLCH, semantic tokens, contrast as a generation constraint, dark mode as re-derivation not inversion. |
| **color-proportion-60-30-10** | How much of the screen each colour owns - dominant, secondary and accent as token roles, where the rule bends (dense apps, dark mode, status and data colour), and a Pillow script that measures the real proportions. Flags that the rule is a heuristic with no traced source. |
| **depth-and-overlays** | Elevation scale, layered shadows, dark-mode depth via lightness, and text over imagery with guaranteed contrast. |
| **ui-signifiers-and-states** | Affordances, and the full state matrix — rest, hover, active, focus-visible, disabled, loading, selected, expanded, error, empty. |
| **print-and-physical-artefacts** | What happens when the output stops being a screen: paper geometry, type sized from viewing distance, monochrome-first colour, QR module size and error correction, and forms people fill in with a pen. |

## How to use them

**Building something new** — read `ux-psychology` first. Its diagnosis (voluntary or assigned use? in fast or
out fast? how often? who pays? where does value become real?) decides which of the rest apply. Skipping it is
how consumer-app engagement mechanics end up in a tool someone's employer handed them. Then `ui-craft` for
the values, in its stated order.

**Fixing something broken** — go to `behavioral-metrics` first to find where the funnel actually leaks. The
most common failure in this field is optimising a step that wasn't the problem. If your whole user base fits
on one screen of a spreadsheet there is no funnel to read, so skip to its moves 7 and 8 — *when you don't
have the traffic* and *qualitative methods that beat weak quantitative ones at small scale*. At n=2 the
instruction is to go and watch them, and reading the whole metrics skill front to back instead will convince
you the set doesn't fit you.

**A screen with a price on it** — `decision-screen-design`, then `ethical-persuasion-audit` as a gate.

**A surface nobody's design blog covers** — a phone used outdoors or with gloves, a tool someone's employer
handed them, a public page reached from a QR code, an interface in two languages, a screen that gets printed
(`print-and-physical-artefacts` owns that one outright).
The vocabulary these arrive in is missing from most of the eighteen `description` fields, which were written
from consumer and SaaS symptoms, so auto-triggering on a term like *offline*, *field worker* or *no-account
page* lands on the two routers rather than the specialist. That is the intended path: name the surface to
`ux-psychology` for the posture and `ui-craft` for the values, and let them route. Invoke a specialist by
name if you already know which layer owns it.

**Reviewing a PR** — each of the sixteen specialist skills ends with a ship checklist written to run against
a screen or a diff. The two routers end with a checklist of a different kind: `ux-psychology`'s diagnosis
checklist, run before you open anything, and `ui-craft`'s system checklist, run against the token file and
the seams between layers rather than any one screen.

## Evidence quality

These skills cite named researchers and studies, and deliberately flag findings that are contested or failed
replication rather than repeating them as fact. `ux-psychology/references/principles.md` grades all 71
entries Robust / Mixed / Contested / Folklore, and closes with commonly repeated claims that don't hold up —
useful when someone cites folklore in a design review. The grading applies to *the claim as designers usually
state it*, not the underlying science: Miller's 7±2 is excellent research about digit span and folklore about
menu length, and appears as the latter.

Where a claim could not be attributed to a source, it is stated qualitatively rather than with an invented
number. Several skills close by naming the statistics they deliberately refused to quote.

## Source material and corrections

Three of the reference files exist to fact-check advice that circulates widely and is usually cited wrongly.
Each keeps the advice, which is mostly sound, and corrects the attribution — so you can use the principle
without repeating a number that does not survive checking.

- `ux-psychology/references/six-principles.md` — six conversion principles (smart defaults, endowed
  progress, reciprocity, the IKEA effect, loss framing, anchoring). Four commonly quoted statistics fail:
  the car-wash loyalty study is Nunes & Drèze (USC/UCLA), not Columbia; the jam study's choice-overload
  effect averages near zero across 50 replications; and the "70–90% never change defaults" and "free samples
  +2,000%" figures have no locatable source at all.
- `ui-craft/references/side-navigation.md`: the eight side-navigation styles (overlay, push, reveal, icon rail, expanding, accordion, two-level, floating), when each fits, the shared focus and motion rules, and a working demo.
- `ui-craft/references/source-mapping.md` — the craft rules that circulate most widely, and the ones that are
  wrong. Covers semantic colour presented as universal when it is a Western convention (and the red/green
  axis it depends on is the most common colour-vision deficiency), the 8pt grid's real justification — the
  device-pixel-ratio argument only supports a 4pt base — and button padding.
- `decision-screen-design/references/three-redesigns.md` — three worked conversion redesigns, marked as
  reasoning rather than evidence: they carry no published data and each changes a dozen variables at once,
  so nothing can be attributed to any single change.

## Accessibility

Not an appendix. WCAG floors are enforced inline throughout the craft skills — contrast (1.4.3, 1.4.11),
never colour alone (1.4.1), visible keyboard focus (2.4.7), target size (2.5.8), reflow (1.4.10), text
spacing (1.4.12), and `prefers-reduced-motion`. This is the largest gap in the source material: a UI built
exactly to the standard craft advice can look polished and still be unusable by keyboard.

## Portability

Nothing here depends on this project's stack — code examples use CSS, Tailwind v4 and React for illustration
only — so `.claude/skills/` copies into another repo as a unit. What does not copy: three skills the set
*points at* are not in this directory and resolve here only because they are installed globally in this
environment. In a repo without them those pointers are dead ends, on exactly the three questions the craft
skills deliberately refuse to answer themselves.

- **`design-motion-principles`** — cited from most of the craft set and from `attention-and-hierarchy` for
  easing, duration and choreography. Without it you lose every "how to spend motion well" answer. Working
  fallback: 150–250ms with `ease-out` for hover and enter, ~90ms for press, and `attention-and-hierarchy`
  move 7 to decide whether to spend motion at all.
- **`taste-frontend-design`** — cited wherever a skill declines to legislate visual taste or generic
  AI-looking design. Without it, the nearest substitutes in this set are `attention-and-hierarchy`'s squint,
  greyscale and count audits, and `ui-craft`'s rule that if you notice the effect before the content, the
  effect is wrong.
- **`dataviz`** — cited by `color-and-theming` for chart and categorical palettes. Without it,
  `attention-and-hierarchy/references/contrast-and-color.md` still carries the fallback that matters:
  sequential ramps monotonic in lightness (viridis, cividis), direct labels at line ends, and a non-hue
  encoding on every series.

Everything else — all eighteen design and UX skills and their references — resolves inside this directory.

## AI game-development stack — 6 skills

A separate set, built from a short-form video that lists five open-source repos for making a game with Claude
Code. Each skill was written from the repo's own README (read 2026-10-26), not from the video, and
`ai-game-dev-stack/references/source-reel.md` records where the video and the READMEs differ.

| Skill | Answers |
|---|---|
| **ai-game-dev-stack** | Router. Which of the five tools to use for which job, in what order, and what to verify first. Names the UE 5.7 vs 5.6 version trap and the licence gaps. |
| **claude-code-game-studios** | Setting up and driving the 49-agent, 74-skill studio template, and when its process weight is not worth it. |
| **godot-mcp-workflow** | The run → read error → fix loop through the Godot MCP server. |
| **unrealclaude-editor-workflow** | Claude inside the Unreal 5.7 editor, including the permissive security defaults to change. |
| **ace-step-game-music** | Local music generation: model tier by VRAM, writing a track, and the unstated weights licence. |
| **audio2face-character-lip-sync** | Choosing SDK, Maya, Unreal plugin or NIM for face animation, and the component-by-component licences. |

Separately, `raea-render-engine` covers shinyobjectz/raea, a code-first renderer for videos, motion graphics and small 3D scenes that an agent can render and check itself. It is pre-release (canary) and under the FSL licence, and the skill says how to install it without piping a script to a shell.

Also separate, `sand3d-modeling` covers Sandflow-ai/sand3d, a Python library over Blender's `bpy` for writing 3D objects as short programs with named parts and joints, exported to GLB, URDF, USD, OBJ or STL. It was installed and run for the skill, which ships a CPU-only preview renderer and a worked baseball example with renders.

Next to it, `forma-3d-modeling` models hard-surface parts as code with Forma, a days-old ~1 MB Rust engine for agents (CLI, MCP, WASM; installed and tested), with watertight checks, a built-in preview and STEP, 3MF and GLB export; it says when to pick it over `sand3d-modeling`, and that its speed and token claims are the author's own.

One more separate set covers free and self-hosted replacements for paid apps, from a reel listing nine. `self-hosted-app-alternatives` is the router; it points to `cal-diy-scheduling` (Calendly), `chatwoot-support-desk` (Intercom), `appflowy-workspace` (Notion), `cap-screen-recording` (Loom) and `openproject-project-management` (Asana). The other four are `openwhispr-dictation` (Wispr Flow), `open-generative-ai-studio` (Higgsfield), `openseo-self-hosted-seo` (Semrush) and `voicestudio-local-voice` (ElevenLabs). Each skill states what was read and what was not; none of the nine apps was installed or run.

Another separate set covers a creator's video toolchain, from a reel of five GitHub tools. `creator-video-toolkit` is the router and the pipeline; it points to `yt-dlp-media-download`, `whisper-cpp-transcription`, `auto-editor-silence-cutting`, `remotion-react-video` (with the licence terms that apply to Claude Code users) and `postiz-social-scheduling`. Each skill says what was read and what was not; none of the tools was installed or run.

A motion-and-3D set grew from a survey of new repos in biomechanics, voice, 3D clothing, web design and motion. `motion-and-3d-toolkit` is the router and holds a worked example (`examples/pitch-lab`, synthetic data, clearly labelled). It points to `estimated-motion-validation` (agreement, equivalence, timing and no-model controls, with a tested stdlib script), `deterministic-frame-rendering` (render frame i from i alone, prove it, QA the video), `web-design-review-loop` (screenshots, a machine audit, a squint test, an iteration budget) and `gltf-web-asset-pipeline` (a tested GLB inspector, compression, units, configurator and garment patterns, asset licences). All four scripts were run; the compression tools the last one names were not, because an `npx` download was blocked. `examples/geometry-lab/` runs the four global multi-camera skills together with `estimated-motion-validation` on a synthetic rig.

A further set covers nine free repos from a video pitched as making Claude "feel like cheating" (Jack Roberts, 20 Nov 2026). `claude-repo-boosters` is the router; it points to `free-llm-api-router`, `agent-desktop-control`, `firecrawl-web-extraction`, `lemo-opuscar-film-styles`, `agent-skills-engineering-lifecycle`, `everything-claude-code-selection`, `slop-monster-copy-cleanup`, `astryx-design-system` and `power-design-skill`, and to the existing `claude-code-game-studios`. Heretic (removing safety refusals from models) was left out on purpose. Every repo was read; none was installed or run.

`visual-qr-art` makes picture QR codes that still scan (after a reel showing a QR-art web tool): a Python generator that corrects only the modules a reader would misjudge and tests every export on ZXing and OpenCV across nine degraded copies, plus a local browser tool with sliders. Both were built and run here; seven unit tests pass. It complements the global `artistic-qr-validation` skill.

A ranked list from skillleaderboard.com ("Top 10 Fastest Growing Claude Skills", Sept 2026) is the next set. `skill-leaderboard-top10` is the router; it points to `ponytail-minimal-code`, `mattpocock-skills-selection`, `adhd-response-style`, `cloudflare-security-audit`, `superpowers-workflow`, `diagram-design-skill`, `humanizer-prose-editing`, `graphify-knowledge-graph` and `impeccable-frontend-audit`, plus the existing `agent-skills-engineering-lifecycle`, and says which packs not to combine. Every repo was read; none was installed or run.

`point-cloud-editorial-site` is a reusable website look: a dark, editorial one-pager whose hero is a flickering point cloud that turns from one object into another on scroll, with a tested template (one CONFIG block, eight shape types) and a headless check script.

`scroll-product-story` is a second reusable website look: a landing page where the product is the main character and each scroll chapter is one verb of using it (grind, pour, sip), with a sticky stage, photoreal product cut-outs (AI placeholders) driven by one scroll-progress variable, a ghost word, chapter colours, curved wipes and film grain. It has a tested template and a check that shoots every chapter on desktop and phone.

`portfolio-hero-patterns` holds five first-screen layouts for portfolios and personal sites (proof-first dashboard, cinematic identity, outcome-led authority, statement-led authority, minimal proof strip) as templates with a gallery, plus a check that the first screen answers who, what, proof and why-scroll on desktop and phone. Pattern 2 in 3D is `point-cloud-editorial-site`, which now carries the same markers.

`ui-component-sources` says where to get a ready-made UI piece and the checks a borrowed component must pass before it ships:
- free MIT sources: Uiverse for HTML/CSS; Watermelon UI, Animata and Audiocn (audio players, meters, mixers) for React and Tailwind;
- 21st.dev, a marketplace of 12,000+ community React components with an MCP server (2 free retrievals a day, licence per component);
- Fancy Components (MIT animated and physics React pieces), ThreeUI (Three.js components and 3D landing pages; MIT Community, paid Pro) and FeralUI (only five MIT npm packages; its other demos may not be copied);
- paid licences: Snapblocks (scroll and cinematic React components), Scroll Shaders (WebGL backgrounds) and Scrolltide (site prompts), whose terms forbid redistribution and AI training and give no refunds;
- 60fps for studying real app interactions, never scraping them.

`golden-palettes` holds the default palettes, five full ones (Apple Modern, Vibrant Sunset, Ocean Breeze, Earthy Minimal, Midnight Neon) three one-accent ones (Navy Pear, Frost Gray, Galactic Magenta) the warm dark-first Ember Dusk, and a golden-ratio generator that builds main, accent, light and dark from one colour (Golden Teal), as tested semantic tokens for light and dark, with a contrast script for any palette and a preview page. `color-and-theming` points to it as the starting point.

`no-ai-design-slop` and `audit-ai-design-slop` keep generic, reflex design choices out of a build and review an existing one, removal first. Both are copied from Meng To's MIT repo with a source note, plus our own `ADDITIONS.md`; `mengto-skills-selection` says which few of the other 308 skills there are worth taking, and which to leave.

`local-business-website-offer` turns website work for local service businesses into a monthly package (site, missed-call sms, review requests, quote alerts, Google profile), with the Dutch and platform rules, build order, a fill-in Dutch offer and cost sheet, and a fix list for an existing site. Its homepage order is `persuasive-copy/references/story-homepage.md`.

`site-launch-check` crawls a site folder or live URL before launch and fails on what AI-built sites often lack (404, meta and OG tags, robots and sitemap, favicons, alt text, image weight, mobile overflow, form labels, broken links, tracking before consent), with a manual checklist for form delivery, states, real phones and legal text. Tested on a passing and a planted-faults example site.

These describe third-party tools that change; re-read the repo README before relying on a version, flag or
requirement stated here.
