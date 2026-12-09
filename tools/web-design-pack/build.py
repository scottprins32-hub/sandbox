#!/usr/bin/env python3
"""Merge the web-design skills into one skill pack plus a Custom GPT knowledge set.
   python3 build.py SKILLS_DIR SRC_DIR OUT_DIR"""
import os, re, shutil, sys, zipfile

SK, SRC, OUT = sys.argv[1:4]
GROUPS = [
    ("01-ux-psychology-router.md", "UX psychology: diagnosis and router", ["ux-psychology"]),
    ("02-attention-and-hierarchy.md", "Attention and hierarchy", ["attention-and-hierarchy"]),
    ("03-friction-and-flow.md", "Friction and flow", ["friction-and-flow"]),
    ("04-lists-and-queues.md", "Lists, tables and work queues", ["list-and-queue-design"]),
    ("05-persuasive-copy.md", "Persuasive copy and prose cleanup", ["persuasive-copy", "humanizer-prose-editing", "slop-monster-copy-cleanup"]),
    ("06-onboarding-habits-metrics.md", "Onboarding, habits and metrics", ["onboarding-activation", "habit-loop-design", "behavioral-metrics"]),
    ("07-ethics-and-law.md", "Ethical persuasion and the law", ["ethical-persuasion-audit"]),
    ("08-decision-screens.md", "Decision screens: pricing, paywalls, checkout", ["decision-screen-design"]),
    ("09-ui-craft-and-states.md", "UI craft router, tokens and component states", ["ui-craft", "ui-signifiers-and-states"]),
    ("10-color.md", "Colour: golden palettes, theming and the 60/30/10 proportion", ["golden-palettes", "color-and-theming", "color-proportion-60-30-10"]),
    ("11-typography.md", "Typography system", ["typography-system"]),
    ("12-spacing-and-layout.md", "Spacing and layout", ["spacing-and-layout"]),
    ("13-depth-and-overlays.md", "Depth, elevation and overlays", ["depth-and-overlays"]),
    ("14-print-and-physical.md", "Print and physical artefacts", ["print-and-physical-artefacts"]),
    ("15-review-and-audit.md", "Launch check, design review loop and frontend audit", ["site-launch-check", "web-design-review-loop", "impeccable-frontend-audit"]),
    ("16-site-templates.md", "Site templates: point-cloud editorial site, scroll-told product story and portfolio hero patterns", ["point-cloud-editorial-site", "scroll-product-story", "portfolio-hero-patterns"]),
    ("17-components-systems-tools.md", "Component sources, design systems and design tools", ["ui-component-sources", "astryx-design-system", "power-design-skill", "diagram-design-skill", "gltf-web-asset-pipeline"]),
]
NOTE = ("> Part of the `web-design-system` pack. A skill mentioned by name in backticks (for example `typography-system`) "
        "is another section of this pack: see the map at the end of SKILL.md for its file. Paths such as `references/x.md` "
        "refer to the reference sections included under the same skill below; `scripts/` and `template(s)/` paths are in the pack's "
        "`scripts/` and `templates/` folders.\n\n")

def split_front(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m: return {}, text
    meta = {}
    for line in m.group(1).splitlines():
        if ':' in line:
            k, v = line.split(':', 1); meta[k.strip()] = v.strip()
    return meta, text[m.end():]

def demote(md, levels=1):
    out, fence = [], False
    for line in md.splitlines():
        if line.lstrip().startswith("```"): fence = not fence
        if not fence and re.match(r"^#{1,5} ", line): line = "#" * levels + line
        out.append(line)
    return "\n".join(out)

shutil.rmtree(OUT, ignore_errors=True)
pack = os.path.join(OUT, "web-design-system"); refdir = os.path.join(pack, "references")
os.makedirs(refdir); os.makedirs(os.path.join(pack, "scripts")); os.makedirs(os.path.join(pack, "templates"))
shutil.copy(os.path.join(SRC, "SKILL.md"), pack)
stats = []
for fname, title, skills in GROUPS:
    parts = [f"# {title}\n\n", NOTE]
    for s in skills:
        meta, body = split_front(open(os.path.join(SK, s, "SKILL.md"), encoding="utf8").read())
        parts.append(f"\n---\n\n# Skill: {s}\n\n*When to use:* {meta.get('description', '')}\n\n")
        parts.append(demote(body.strip()) + "\n")
        rd = os.path.join(SK, s, "references")
        if os.path.isdir(rd):
            for r in sorted(os.listdir(rd)):
                if r.endswith(".md"):
                    parts.append(f"\n## Reference ({s}): {r}\n\n" + demote(open(os.path.join(rd, r), encoding="utf8").read().strip(), 2) + "\n")
    text = "".join(parts)
    open(os.path.join(refdir, fname), "w", encoding="utf8").write(text)
    stats.append((fname, len(text)))

# scripts and templates
SCRIPTS = {"check_site.cjs": "point-cloud-editorial-site/scripts/check_site.cjs", "check_hero.cjs": "portfolio-hero-patterns/scripts/check_hero.cjs",
           "shoot.mjs": "web-design-review-loop/scripts/shoot.mjs", "measure_proportions.py": "color-proportion-60-30-10/scripts/measure_proportions.py",
           "glb_inspect.py": "gltf-web-asset-pipeline/scripts/glb_inspect.py", "palette_check.py": "golden-palettes/scripts/palette_check.py", "golden_ratio_palette.py": "golden-palettes/scripts/golden_ratio_palette.py", "launch_check.cjs": "site-launch-check/scripts/launch_check.cjs", "check_story.cjs": "scroll-product-story/scripts/check_story.cjs"}
for dst, src in SCRIPTS.items(): shutil.copy(os.path.join(SK, src), os.path.join(pack, "scripts", dst))
shutil.copytree(os.path.join(SK, "point-cloud-editorial-site/template"), os.path.join(pack, "templates/point-cloud"))
shutil.copytree(os.path.join(SK, "scroll-product-story/template"), os.path.join(pack, "templates/scroll-story"))
shutil.copytree(os.path.join(SK, "portfolio-hero-patterns/templates"), os.path.join(pack, "templates/hero-patterns"))
os.makedirs(os.path.join(pack, "templates/golden-palettes"))
for f in ["palettes.json", "preview.html", "report.md"]: shutil.copy(os.path.join(SK, "golden-palettes", f), os.path.join(pack, "templates/golden-palettes", f))
shutil.copytree(os.path.join(SK, "golden-palettes/tokens"), os.path.join(pack, "templates/golden-palettes/tokens"))
shutil.copytree(os.path.join(SK, "site-launch-check/examples/good-site"), os.path.join(pack, "templates/launch-example-site"))

# Custom GPT knowledge set: 17 references + one templates file + one scripts file + SKILL.md = 20 files
kn = os.path.join(OUT, "gpt-knowledge"); os.makedirs(kn)
for fname, _, _ in GROUPS: shutil.copy(os.path.join(refdir, fname), kn)
shutil.copy(os.path.join(pack, "SKILL.md"), os.path.join(kn, "00-SKILL-router.md"))
def bundle(folder, name, title):
    parts = [f"# {title}\n\nEach file below is complete; copy it out of its code block to use it.\n"]
    for root, _, files in sorted(os.walk(folder)):
        for f in sorted(files):
            p = os.path.join(root, f); rel = os.path.relpath(p, pack); ext = os.path.splitext(f)[1][1:]
            if f in ("preview.html", "report.md"): parts.append(f"\n## {rel}\n\n(in the skill zip only; the key numbers are in 10-color.md)\n"); continue
            if ext.lower() in ("png", "jpg", "jpeg", "webp", "avif", "gif", "ico", "mp4", "webm", "glb", "woff2"): parts.append(f"\n## {rel}\n\n(binary file, in the skill zip only)\n"); continue
            lang = {"cjs": "javascript", "mjs": "javascript", "py": "python", "html": "html", "css": "css", "json": "json", "md": "markdown"}.get(ext, "")
            parts.append(f"\n## {rel}\n\n````{lang}\n" + open(p, encoding="utf8").read().rstrip() + "\n````\n")
    open(os.path.join(kn, name), "w", encoding="utf8").write("".join(parts))
bundle(os.path.join(pack, "templates"), "18-templates-code.md", "Templates (HTML)")
bundle(os.path.join(pack, "scripts"), "19-scripts-code.md", "Check scripts")
shutil.copy(os.path.join(SRC, "GPT-INSTRUCTIONS.txt"), OUT)
shutil.copy(os.path.join(SRC, "README.md"), OUT)

# Claude Projects version: project instructions, a core knowledge set that fits in context, the full set, and the skill zip
CORE = ["00-SKILL-router.md","02-attention-and-hierarchy.md","09-ui-craft-and-states.md","10-color.md","11-typography.md","12-spacing-and-layout.md",
        "13-depth-and-overlays.md","15-review-and-audit.md","16-site-templates.md","18-templates-code.md"]
cl = os.path.join(OUT, "claude-projects"); os.makedirs(os.path.join(cl, "project-knowledge-core")); os.makedirs(os.path.join(cl, "project-knowledge-full"))
for f in os.listdir(kn):
    shutil.copy(os.path.join(kn, f), os.path.join(cl, "project-knowledge-full"))
    if f in CORE: shutil.copy(os.path.join(kn, f), os.path.join(cl, "project-knowledge-core"))
shutil.copy(os.path.join(SRC, "CLAUDE-PROJECT-INSTRUCTIONS.md"), os.path.join(cl, "PROJECT-INSTRUCTIONS.md"))
shutil.copy(os.path.join(SRC, "README-CLAUDE.md"), os.path.join(cl, "README.md"))
core_chars = sum(os.path.getsize(os.path.join(cl, "project-knowledge-core", f)) for f in CORE)
full_chars = sum(os.path.getsize(os.path.join(kn, f)) for f in os.listdir(kn))
print(f"claude core set: {len(CORE)} files, ~{core_chars//4} tokens; full set ~{full_chars//4} tokens")

# zips
def zipdir(src, zpath, base):
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for root, _, files in os.walk(src):
            for f in files:
                p = os.path.join(root, f); z.write(p, os.path.relpath(p, base))
zipdir(pack, os.path.join(OUT, "web-design-system-skill.zip"), OUT)
shutil.copy(os.path.join(OUT, "web-design-system-skill.zip"), os.path.join(cl, "web-design-system-skill.zip"))
zipdir(cl, os.path.join(OUT, "web-design-system-claude.zip"), OUT)
with zipfile.ZipFile(os.path.join(OUT, "web-design-system-complete.zip"), "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(OUT):
        for f in files:
            if f.endswith(".zip") or "claude-projects" in root: continue
            p = os.path.join(root, f); z.write(p, os.path.relpath(p, OUT))
for f, n in stats: print(f"{f:40s} {n:8d} chars")
print("knowledge files:", len(os.listdir(kn)))
