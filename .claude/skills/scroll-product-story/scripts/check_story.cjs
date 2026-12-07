#!/usr/bin/env node
/* Checks a scroll-told product story page and shoots every chapter.

   node check_story.cjs path/to/index.html OUTDIR

   For desktop (1440x900) and phone (390x844):
   - scrolls each .chapter to 15%, 55% and 95% of its run and shoots the stage;
   - checks --p follows the scroll, no sideways overflow, no console errors;
   - checks every chapter has a real heading and each scene reaches its end state.
   Then with prefers-reduced-motion: every --p is 1 and the page is not scroll-scrubbed.
   Exits 1 on any failure. Needs Playwright with Chromium. */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [file, out = 'story-shots'] = process.argv.slice(2);
if (!file) { console.error('usage: check_story.cjs index.html OUTDIR'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.resolve(file);
const fails = [];
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };

(async () => {
  const browser = await chromium.launch();
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport: vp });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const ids = await page.$$eval('.chapter', (els) => els.map((e) => e.id));
    check(ids.length >= 2, `${name}: ${ids.length} chapters`);
    for (const id of ids) {
      const heading = await page.$eval(`#${id}`, (el) => (el.querySelector('h2,h1')?.textContent || '').trim());
      check(!!heading, `${name} #${id}: heading "${heading}"`);
      for (const target of [0.15, 0.55, 0.95]) {
        await page.evaluate(([id, t]) => {
          const el = document.getElementById(id);
          const top = el.getBoundingClientRect().top + scrollY;
          scrollTo(0, top + (el.offsetHeight - innerHeight) * t);
          window.setProgress && window.setProgress();
        }, [id, target]);
        await page.waitForTimeout(120);
        const p = await page.$eval(`#${id}`, (el) => parseFloat(getComputedStyle(el).getPropertyValue('--p')));
        check(Math.abs(p - target) < 0.03, `${name} #${id}: --p ${p.toFixed(2)} at ${target}`);
        await page.screenshot({ path: path.join(out, `${name}-${id}-${Math.round(target * 100)}.png`) });
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      check(overflow <= 0, `${name} #${id}: no sideways scroll (${overflow}px)`);
    }
    check(errors.length === 0, `${name}: console errors ${errors.length ? errors.join(' | ') : 'none'}`);
    await page.close();
  }
  const still = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await still.goto(url);
  const ps = await still.$$eval('.chapter', (els) => els.map((e) => getComputedStyle(e).getPropertyValue('--p').trim()));
  check(ps.every((v) => parseFloat(v) === 1), `reduced motion: every --p is 1 (${ps.join(', ')})`);
  const sticky = await still.$eval('.stage', (e) => getComputedStyle(e).position);
  check(sticky !== 'sticky', `reduced motion: stages are not sticky (${sticky})`);
  await still.screenshot({ path: path.join(out, 'reduced-motion-full.png'), fullPage: true });
  await browser.close();
  console.log(fails.length ? `\n${fails.length} failed` : '\nall checks passed');
  process.exit(fails.length ? 1 : 0);
})();
