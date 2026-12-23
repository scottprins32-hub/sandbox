# Additions to the pattern library

Ours, not Meng To's. Collected on 2026-12-23 from three reels: Kai Tran (@kaii_tran1, "20 Signs a Design Is AI Slop"), Alex Yates (@yatesvids, fifteen fixes on a beer site) and Aidan Murphy (@murphmaxxing, eighteen fixes on a travel site). Everything else in those reels was already in `ARTICLE.md`. Kai Tran shows percentages ("on 93% of AI pages") without a visible source, so they are not repeated here.

**The pile-up is the signal.** One arrow is a choice; an arrow, a dot, a pill and a glow in one hero is a reflex. Run the Removal Test from `SKILL.md` on each.

| Sign | Keep it when | Otherwise |
|---|---|---|
| An arrow on every button | It shows direction: next step, external link | Let the label say what happens |
| Little dots between words (a · b · c) | One short line of metadata, once on the page | A comma, brackets, or two lines |
| Sparkle icons, also on buttons without AI | Never as a generic "special" mark | Name the action |
| Instrument Serif, or one slanted word in a grotesk headline | The brand has that voice in its own material | One upright family with a clear size step |
| Dithering or grain as atmosphere | The subject is print, pixels or old screens | Flat colour or the photo itself |
| "Quiet", "real", "unhurried", "thoughtfully crafted" | The word separates you from something the reader knows | Say the fact: price, place, time |
| Paired two-word sentences ("One gateway. Every agent.") | Almost never | One sentence that says what you get |
| Prices behind a click or "on request" | The price really depends on a visit; then give a range | Put them on the page |

## The same signs in an app

Tools collect them too: a small tracked capital label above every panel, a bordered card around every widget, monospaced numerals as decoration, a coloured glow behind the page. In a tool, fix them like this:

- Panel labels become ordinary headings in the text colour. The accent is for state and action only.
- Drop the box. A rule above and more space between is enough; keep a filled panel for the one or two things people open the tool for.
- Use the normal face with `font-variant-numeric: tabular-nums` where figures must line up.
- Keep the class names and `aria` labels, so behaviour and tests stay as they were.
