---
name: portfolio-hero-patterns
description: Picks and builds the first screen of a portfolio or personal site from five tested hero patterns - proof-first dashboard, cinematic identity, outcome-led authority, statement-led authority and minimal proof strip - each a ready template, and checks with a headless script that the first screen answers a recruiter's four questions (who are you, what do you do, what have you done, why keep scrolling) on desktop and phone. Use this whenever the user is making or redesigning a portfolio, personal site, freelancer or job-seeker site, "about me" landing page or hero section, asks which hero layout to use, why their portfolio gets no replies, or how to get interviews from their site - even if they never say "hero". Main caveat - no layout gets interviews by itself; the words (a specific role, real proof) do the work, and the templates hold placeholders until they are replaced with true ones.
---

# Portfolio hero patterns

From a reel by @louyi.ux (27 Oct 2026) showing five hero layouts with wireframes and real portfolios. The useful part is in its caption, not the animations: a recruiter decides in seconds, so the first screen must answer **who are you, what do you do, what have you done, why keep scrolling**. The templates here are original builds of the five structures with placeholder content; the example portfolios in the reel belong to real people and are not copied.

## Pick a pattern

| # | Pattern | First screen | Best for | Risk |
|---|---|---|---|---|
| 1 | Proof-first dashboard | Intro card inside a bento of metrics, logos and product shots | Product, UX and growth designers; anyone with numbers | Looks generic if the cards hold no real numbers |
| 2 | Cinematic identity | Huge greeting, one object or video, two short lines | Creative directors, motion and brand people, studios | Mood without proof; keep a proof line on screen |
| 3 | Outcome-led authority | Full name, role written as an outcome, a fan of result cards | PMs, engineers, consultants with measurable results | Cards cut off at the fold hide the proof |
| 4 | Statement-led authority | First and last name set huge with media between them | Brand designers, photographers, people whose name is the brand | Name dominates; role and proof must still be readable |
| 5 | Minimal proof strip | One sentence (name, role, result), a portrait, logos and numbers along the bottom | Generalists, career changers, senior hires who want calm | Easy to under-design; the sentence has to be sharp |

Rule of thumb: job-seekers in product and tech pick 1, 3 or 5; creatives with a strong visual pick 2 or 4. For a 3D or particle version of pattern 2, use `point-cloud-editorial-site` (its template now has the same proof slot and markers).

## Write the four answers first

Write these before touching layout; every template has one place for each, marked with `data-hero`:

- `data-hero="name"`: who. Name, and in patterns 1 and 5 a one-line value proposition.
- `data-hero="role"`: what. A specific role and domain ("product designer for B2B onboarding"), not "creative" or "designer".
- `data-hero="proof"`: what you have done. Numbers with context, client or employer names, awards. Only true ones; leave a number out rather than round it up.
- `data-hero="next"`: why scroll. A link or cue that names what comes next ("Read three case studies"), pointing at a section that delivers it.

`persuasive-copy` helps with the wording; `attention-and-hierarchy` with what the eye lands on first.

## Build

1. Open `templates/index.html` in a browser (it shows all five live, scaled down) and pick one.
2. Copy that file. Replace every placeholder: name, role, proof, links, `mailto:`, the striped image placeholders (with real images and alt text), and the `<title>`.
3. Adjust the tokens in `:root`. Each template has its own palette and a dark variant; keep contrast at 4.5:1 for body text.
4. Keep the `data-hero` attributes; they cost nothing and let the check run.

## Check

```bash
node scripts/check_hero.cjs FOLDER page.html ./shots
```

No web server needed. On a 1440x900 desktop and a 390x844 phone, each of the four marked elements must exist, be visible, start on the first screen with at least 60% of its text fully on it, not be covered, and be readable (name at least 28 px on desktop and 24 px on phone, the rest at least 13 px). It also fails on console errors and horizontal overflow, and writes screenshots. All five templates pass. It caught three real faults while they were built: a card fan with no box (invisible to the check and to screen readers), result numbers cut off at the fold, and 11 px proof and scroll labels in the point-cloud template.

What it cannot judge: whether the role is specific, the proof true or the sentence good. Read the first screen out loud; if a stranger cannot repeat what you do and one result, rewrite it.

## Ship checklist

- [ ] Four answers written in plain words, proof checked against reality.
- [ ] Placeholders gone: text, images, links, contact address.
- [ ] `check_hero.cjs` passes; screenshots looked at.
- [ ] Tested on a real phone.
- [ ] The section the "next" cue points to exists and opens with the strongest work.

## Files

- `templates/1-proof-first-dashboard.html` … `templates/5-minimal-proof-strip.html`: the five patterns, one self-contained file each, with a short "Selected work" section below the hero.
- `templates/index.html`: gallery of all five.
- `scripts/check_hero.cjs`: the four-question check.
