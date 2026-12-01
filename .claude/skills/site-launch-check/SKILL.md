---
name: site-launch-check
description: Checks a website before launch - crawls a folder or a live URL with a headless browser and reports PASS, WARN or FAIL for what AI-built sites most often ship without - a real 404 page, title, description and Open Graph image per page, robots.txt, sitemap.xml, favicons, alt text, image weight, mobile viewport and overflow, form labels, broken links, console errors, mixed content, privacy and terms links, contact details, and tracking or cookies before consent - plus a manual checklist for what a script cannot judge (form delivery, thank-you page, loading and error states, real phones, legal text). Use this whenever the user is about to launch, publish or hand over a site, asks "is my site ready", "what am I missing", or for an SEO, social-sharing, cookie or GDPR check on a website - even if they never say "launch". Main caveat - a clean report is not a working site; submit the real form, read the legal pages, and open the site on a real phone.
---

# Site launch check

After a reel by @quentin_aimarketing (16 Nov 2026) listing 20 things an AI-built site often lacks ("looks finished on the homepage, then ships with no 404 page, no meta descriptions, and forms failing in silence"). This skill checks most of them automatically, adds what that list misses, and keeps the rest as a manual checklist.

## Run it

```bash
node scripts/launch_check.cjs ./site --domain https://your-domain.com --out ./launch
node scripts/launch_check.cjs https://your-domain.com --out ./launch
```

**Folder mode** (`./site`):
- No web server is needed: the script answers requests from the folder.
- A missing path gets the folder's `404.html` with status 404, as Netlify, Vercel and GitHub Pages do.
- `--domain` makes the site's own absolute URLs (canonical, `og:image`) come from the folder.
- Third-party requests are recorded and answered empty, never fetched.

**Live mode** (an http or https URL): checks the deployed site as visitors get it, including HTTPS.

**Options and output:**
- `--max` caps the crawl (default 25 pages); `--start` sets the first page in folder mode.
- The report sorts FAIL, then WARN, then PASS.
- `--out` adds `launch-report.json` and a phone screenshot per page.
- The exit code is 1 on any FAIL, so it can gate a deploy.

**Tested here:**
- A complete example site (`examples/good-site`, built on the Earthy Minimal golden palette with cookieless analytics): 21 pass, 0 fail.
- A broken one (`examples/bad-site`): 21 fail and 12 warn, exactly the planted faults, including tracking cookies before consent and a page that scrolls 730 px sideways on a phone.
- Live mode, on example.com.

## The 20 points, and what checks them

| # | Point | How |
|---|---|---|
| 1 | Custom 404 page | **Auto:** a missing URL must return 404 with a real page, not a bare server error |
| 2 | CTA above the fold | **Auto (warn):** a button-like action on the first screen, desktop and phone. For a portfolio use `portfolio-hero-patterns`' check |
| 3–4 | Meta title and description per page | **Auto:** present, length, unique across pages |
| 5 | Open Graph image | **Auto:** `og:image` present and loads; warns when relative. Also checks `og:title` and `og:description` |
| 6 | Favicon set | **Auto:** `rel=icon` on every page, files load, `apple-touch-icon` present |
| 7–8 | robots.txt, sitemap.xml | **Auto:** present; robots does not block everything and points to the sitemap; sitemap has URLs |
| 9 | Alt text on every image | **Auto:** missing `alt` fails; empty `alt` on a large image warns (fine only if decorative) |
| 10 | Mobile breakpoints | **Auto:** viewport meta, and no sideways scroll at 390 px. Look at the screenshots too |
| 11 | Sticky mobile CTA | **Manual:** useful on conversion pages, noise on a portfolio or docs |
| 12 | Loading states | **Manual:** see below |
| 13 | Form error states | **Auto:** every field has a label. **Manual:** the error messages |
| 14 | Thank-you page | **Manual:** submit the form |
| 15–16 | Privacy policy, terms | **Auto:** linked from the site. **Manual:** the content is real and fits the site |
| 17 | Cookie banner | **Auto:** fails when trackers or tracking cookies are present on first load before any click, and when trackers run with no consent controls. Cookieless analytics alone usually needs no banner |
| 18 | Analytics installed | **Auto (warn):** names what it finds, consent-based or cookieless |
| 19 | Real contact address | **Auto:** an email, phone or `<address>` present. **Manual:** it is real and answered |
| 20 | Compressed images | **Auto:** warns over 300 KB, fails over 1 MB, warns when served far larger than shown |

**Added beyond the 20 (auto):**
- `<html lang>`;
- one `<h1>` per page;
- a canonical URL;
- broken internal links;
- console errors;
- images that fail to load;
- form labels;
- mixed content on https;
- https itself, in live mode.

## Manual checklist

The script cannot know these. Do each one before launch.

- [ ] **Forms deliver.** Submit every form with real data. The message arrives where it should, a confirmation or thank-you page appears, and spam protection is on (honeypot or a privacy-friendly captcha). A form that shows success but sends nothing is the most common silent failure.
- [ ] **Error states.** Submit empty and invalid input. Each field says what is wrong, in words, next to the field, and keeps what the user typed (`friction-and-flow`, `ui-signifiers-and-states`).
- [ ] **Loading states.** Throttle the network to Slow 4G. Buttons show progress and cannot be double-submitted; slow sections show skeletons, not blank space.
- [ ] **Real phones.** One iPhone (Safari) and one Android, at normal and large text size. Tap every link in the menu and the footer.
- [ ] **Sharing preview.** Paste the URL into a chat app or a social post composer and look at the card.
- [ ] **Legal text.** Privacy policy and terms are written for this site: what is collected, why, how long, who processes it. Placeholders or another site's text are worse than none. In the EU a business site also needs its legal identity and address; check your country's rules.
- [ ] **Consent works.** If there is a banner: reject really blocks the trackers, and the choice can be changed later (`ethical-persuasion-audit`).
- [ ] **Accessibility.** Keyboard through the page; focus is visible. Contrast passes (use `golden-palettes` tokens or check with its script). Since June 2025 the European Accessibility Act applies to many commercial sites.
- [ ] **Search engines.** Submit the sitemap in Google Search Console and Bing Webmaster Tools after launch.
- [ ] **After launch.** Uptime monitoring, a backup or a redeployable repository, and redirects from any old URLs.

## Files

- `scripts/launch_check.cjs`: the crawler and checks. Needs Node and Playwright with its Chromium.
- `examples/good-site/`: a small complete site that passes. Use it as a reference for robots, sitemap, favicons, OG tags, 404, thank-you and footer links.
- `examples/bad-site/`: planted faults, to see what failures look like.
