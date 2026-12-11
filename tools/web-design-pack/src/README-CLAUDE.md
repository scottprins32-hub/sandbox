# Web Design System for Claude

The same 31 merged web and UI design skills as the ChatGPT pack, set up for Claude.ai: a Project, a Skill, or both.

## What is in this folder

- `PROJECT-INSTRUCTIONS.md`: paste into the Project's instructions.
- `project-knowledge-core/`: 10 files, about 145,000 tokens. They fit in Claude's context in full:
  - the router;
  - attention and hierarchy;
  - UI craft and states;
  - colour, typography, spacing and depth;
  - the review loop;
  - the site templates, with their HTML, the golden palettes' tokens and the launch-check example site.
- `project-knowledge-full/`: all 20 files, about 380,000 tokens. They add components and tools, the behaviour files (UX psychology, friction and forms, lists, copy, onboarding and metrics, ethics and law, pricing screens), print, and the scripts.
- `web-design-system-skill.zip`: the skill for Claude's Skills feature.

## Option A: a Project

1. Claude.ai, Projects, Create project (for example "Web design").
2. Open the project's instructions and paste the whole of `PROJECT-INSTRUCTIONS.md`.
3. Under project knowledge, add files:
   - **Core set**, if you mostly build and polish screens and sites. Claude then always reads all of it.
   - **Full set**, if you also want the behaviour, pricing, ethics and print material. It is larger than Claude's context window. On paid plans Claude then searches the project knowledge instead of reading everything at once, so it can miss a passage. If answers seem to miss things, switch to the core set and add single behaviour files only when you need them.
4. Start chats inside the project.

## Option B: a Skill

1. Claude.ai, Settings, Capabilities: make sure code execution and Skills are on. Skills depend on code execution; availability depends on your plan.
2. Under Skills, upload `web-design-system-skill.zip`.
3. Claude loads it by itself when a request matches the description (websites, landing pages, portfolios, app screens, forms, pricing pages, design systems, design reviews). Only the short description sits in context until then, and the reference files are opened on demand. That makes it the lightest option, and it works in every chat, not only inside one project.

You can use both: the Skill for everyday chats and a Project for one specific site.

## Notes

- **Templates:** they hold placeholders (names, numbers, contact details, images); replace them before publishing.
- **Scripts:** the Python checks can run in Claude's code execution. The Node checks (Playwright) need your own computer: Claude gives you the command.
- **Third-party facts:** licences and prices (Uiverse, Watermelon UI, Animata, Audiocn, 60fps, Snapblocks, Scroll Shaders, Scrolltide; 21st.dev on 2026-12-09; Fancy, ThreeUI and FeralUI on 2026-12-11) were checked on 2026-12-01. Check them again before relying on them.
- **Not tested:** uploading to Claude.ai was not done here. If a step or menu name has moved, follow what the app shows.
