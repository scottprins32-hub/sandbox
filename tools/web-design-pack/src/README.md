# Web Design System: one skill for ChatGPT

Thirty-two web and UI design skills merged into one pack: the behavioural UX set, the craft set (typography, spacing, colour and 60/30/10, depth, states, print), the review loop, two site templates (point-cloud editorial site, five portfolio hero patterns) and guidance on component libraries and design tools.

## What is in the zip

- `web-design-system/`: the skill itself, in the standard skill layout:
  - `SKILL.md` (router, starting values, map from old skill names to files);
  - `references/` (17 topic files with the full content);
  - `templates/` (HTML);
  - `scripts/` (checks).
- `gpt-knowledge/`: the same content flattened into 20 files, the Custom GPT maximum. That is the router, the 17 topic files, all templates in one file and all scripts in one file.
- `GPT-INSTRUCTIONS.txt`: instructions for a Custom GPT, under 8,000 characters.
- `web-design-system-skill.zip`: only the skill folder, for uploading as a skill.

## Add it to ChatGPT

**As a Custom GPT (works on any paid plan)**
1. ChatGPT, Explore GPTs, Create, then the Configure tab.
2. Paste the whole of `GPT-INSTRUCTIONS.txt` into Instructions.
3. Under Knowledge, upload all 20 files from `gpt-knowledge/`.
4. Turn on Code Interpreter if you want it to run the Python checks. The Node checks need your own computer.
5. Save. Keep it private unless you mean to share it.

**As a skill**, if your ChatGPT or Codex shows a Skills option: upload `web-design-system-skill.zip`, or the `web-design-system/` folder. It uses the common `SKILL.md` format, with name and description at the top. Not tested in ChatGPT here; check that the upload accepts it.

## Notes

- The content is copied from the source skills on 2026-12-01; the source skills remain the master copy.
- The templates hold placeholders: names, numbers, contact addresses, images. Replace them before publishing.
- Third-party facts (licences and prices of Uiverse, Watermelon, Animata, Audiocn, 60fps, Snapblocks, Scroll Shaders and Scrolltide) were checked on 2026-12-01, 21st.dev on 2026-12-09, and Fancy Components, ThreeUI and FeralUI on 2026-12-11 and change; check again before relying on them.
