# Build the web-design pack for ChatGPT

Merges the web and UI design skills in `.claude/skills/` into one skill (`web-design-system/`) plus a 20-file Custom GPT knowledge set and instructions.

```bash
python3 tools/web-design-pack/build.py .claude/skills tools/web-design-pack/src /tmp/web-design-pack
```

Output: `web-design-system-complete.zip` (ChatGPT: skill, Custom GPT knowledge and instructions), `web-design-system-claude.zip` (Claude: project instructions, a core and a full knowledge set, the skill zip) and `web-design-system-skill.zip` (only the skill folder). `src/` holds the hand-written `SKILL.md` router, `GPT-INSTRUCTIONS.txt` (keep it under 8,000 characters) and the `README.md` that ships in the zip. Edit `GROUPS` in `build.py` to add or regroup skills, and keep the map at the end of `src/SKILL.md` in step.
