# Perceived performance

The implementation layer under move 5 of `friction-and-flow/SKILL.md`. Read it when a screen feels slow, or
when choosing between a spinner, a skeleton, an optimistic update and a progress bar.

The framing that keeps you honest: **perceived performance work is a complement to real performance work,
never a substitute.** Every technique here buys tens or hundreds of milliseconds of *feeling*. Deleting a
waterfall request buys seconds of *fact*. Do the second one first.

## The budgets

| Threshold | Source | Meaning | Design consequence |
|---|---|---|---|
| ~100ms | Miller (1968); Nielsen (1993) | Perceived as instantaneous — the system responded rather than "is responding" | No loading state. This is the target for anything the user does with their hands: typing, dragging, toggling, hovering |
| ~400ms | Doherty & Thadani, IBM (1982) | Below this, user think-time on the *next* action drops too | Round-trip target for any tool used repeatedly. Above it you slow the human down, not just the machine |
| ~1s | Miller (1968) | Flow of thought survives; the user notices but doesn't lose the thread | No spinner needed. Anything longer needs some feedback |
| ~10s | Miller (1968) | Limit of held attention on one task | Determinate progress, permission to leave, notification on completion |

Two things people get wrong about these. First, they are **per interaction**, not per page load: a 300ms
filter toggle inside an app that took 4s to boot is still a 300ms interaction. Second, they are **not
medians**. Budget at p75/p95 on the hardware and networks your users actually have; the difference between a
flagship phone on office wifi and a three-year-old mid-range device on cellular is routinely an order of
magnitude.

## Loading-state decision table

| Expected duration | Known result shape? | Treatment |
|---|---|---|
| < ~300ms | either | Nothing. Do not show a loader — the flash makes it feel worse |
| ~0.3–1s | either | Minimal in-place signal: button enters a busy state, region dims slightly. Delay the indicator 200–500ms so fast responses show nothing |
| ~1–10s | yes | Skeleton matching the real layout, in place. Reserve the exact final dimensions so nothing shifts |
| ~1–10s | no | In-place spinner or indeterminate bar, sized to the region it's loading, with a one-line label of what is happening |
| > ~10s, measurable | either | Determinate progress with step names or counts. Let the user navigate away; notify on completion |
| > ~10s, unmeasurable | either | Narrate real work ("Checking 140 airlines… found 62 fares"). Give an estimate if you have one. Offer cancel |

Two implementation details that fix most loading-state jank:

- **Delay before showing**, so short responses never render a loader. 200–500ms is the usual window.
- **Minimum display time once shown**, so a loader that did appear doesn't strobe out 40ms later. ~300ms.

```js
// Show a loader only if the work is still running after `delay`,
// and keep it up for at least `minVisible` once shown.
async function withLoader(work, { delay = 300, minVisible = 400, show, hide }) {
  let shownAt = null;
  const timer = setTimeout(() => { shownAt = Date.now(); show(); }, delay);
  try {
    return await work();
  } finally {
    clearTimeout(timer);
    if (shownAt) {
      const remaining = minVisible - (Date.now() - shownAt);
      if (remaining > 0) await new Promise(r => setTimeout(r, remaining));
      hide();
    }
  }
}
```

## Skeletons: what actually holds up

The comparative evidence is weaker than its popularity suggests. Viget's 2017 test (n=136, mobile, three
identical-length loading treatments) found skeleton screens performed *worst* on perceived duration against
both a spinner and a blank screen; other published comparisons report skeletons winning. There is no clean
replicated answer, and the "skeletons feel 20–30% faster" numbers that circulate have no traceable source.

What is defensible on mechanism rather than on a contested study:

- **A skeleton that matches the final layout prevents layout shift.** That is a measurable harm (Cumulative
  Layout Shift) with real consequences — mistaps on controls that moved. This alone justifies skeletons for
  content-shaped regions.
- **A skeleton that does *not* match the final layout is worse than nothing.** It predicts a shape, then
  breaks the prediction.
- **Shimmer animation spends attention on the wait.** Use it sparingly, keep it slow and low-contrast, and
  respect `prefers-reduced-motion`. On a sub-second load, drop it entirely.
- **Skeletons suit content; spinners suit actions.** A list, card grid or article body has a shape worth
  predicting. "Saving…" does not.

## Progress indicators

- Determinate whenever you can measure it. An indeterminate bar for a 40-second job tells the user nothing
  and invites them to reload.
- If the underlying work has discrete stages, name the stage. "Uploading (2 of 7)" is more informative than
  a percentage and degrades gracefully when your percentage estimate is bad.
- Never let a progress bar go backwards, and never let it sit at 99%. Both destroy trust in the indicator
  and, by extension, in the system.
- Harrison, Amento, Kuznetsov & Bell (*Rethinking the Progress Bar*, UIST 2007) showed that the animation
  behaviour of a bar measurably changes its perceived duration — bars that appear to accelerate toward the
  end are perceived as faster than linear ones of the same length. Treat this as a tiebreaker on how to
  animate, not as a licence to misrepresent progress.
- For uploads, show per-file progress and let the rest of the form stay usable. The upload should not block
  the work the user could be doing meanwhile.

## Optimistic UI safety checklist

Ship optimistically only when **all** of these hold:

- [ ] Success rate is very high — no server-side business rule can plausibly reject it, no contention with
      other users, no external authorisation involved.
- [ ] The client can reliably detect failure (a real error response, not a silent no-op).
- [ ] The action is reversible or safely replayable, so rollback restores a genuinely correct state — not a
      guess at one.
- [ ] The user can understand the rollback when it happens, from the UI alone.
- [ ] Nothing being rendered is a **server-assigned value**: final price, tax, discount eligibility, stock
      availability, invoice or order number, generated ID, permission result.

Typical safe set: like/unlike, star, mark read/unread, reorder, rename, add/remove tag, toggle a preference,
send a chat message (with a pending state and retry), add to cart.

Typical unsafe set: payment and authorisation, irreversible delete, publish to a public audience, anything
where the user might navigate away believing it succeeded, any write another user's state depends on,
anything with a legal or financial confirmation.

Rollback etiquette: restore the exact prior state, tell the user plainly what didn't save, and give them a
retry. A silent revert is worse than a spinner, because the user believes the wrong thing until they notice.

## Making the wait do work

Ordered by value:

1. **Start early.** Prefetch on hover or focus, on route intent, on scroll proximity. By the time the user
   commits, the data is there.
2. **Stream.** Render what has arrived instead of waiting for everything. Server-side streaming, progressive
   image loading, partial result lists — first meaningful content beats complete content.
3. **Overlap.** Upload in the background while the user fills in metadata. Validate step 1 while they read
   step 2. Commit the previous step while they start the next.
4. **Preview.** Low-resolution image, cached previous version, extracted first page. Something true and
   immediately useful, clearly marked as preliminary.
5. **Narrate real work.** The operational-transparency effect (Buell & Norton, 2011, *Management Science*):
   in travel-search experiments, showing the work in progress raised perceived value versus a faster opaque
   wait. Their own findings also show it reverses when waits get long enough. And the hard line: **never
   manufacture or extend a delay to look thorough.** A fabricated "analysing…" over an instant lookup is a
   deception pattern — see `ethical-persuasion-audit`.
6. **Land the ending cleanly.** The peak-end rule (Kahneman, Fredrickson, Schreiber & Redelmeier, 1993) says
   the ending disproportionately shapes the remembered experience. Finish into a complete, usable, correctly
   scrolled result rather than dumping the user into a half-populated page they have to wait through again.

## Ten techniques that make an app feel fast

From a reel by @lnunesdesigns (Dec 2026), "10/10 aspects of a disgustingly fast app (niche edition)". The list is good; three of its claims need a correction, marked below.

`fast-feel-demo.html` (next to this file) has all ten working, with simulated servers on fixed delays. Measured in Chromium:
- **Skeleton:** layout shift 0 px, against 31 px for the spinner.
- **Optimistic like:** on screen in 0 to 3 ms; when the server rejects it, it rolls back with a message.
- **Cached inbox:** shown in 0 to 2 ms, then refreshed.
- **Blur placeholders:** 0 px shift as the images arrive.
- **Search:** typing cancels older requests, and only the latest answer is shown.
- **Long list:** 13 rows in the DOM for a list of 10,000.
- **Prefetch:** 0 ms wait after a hover, against 350 ms cold.
- **Font fallback:** a matched fallback cut the line-width jump from 45 px to 0.1 px.
- **Pointerdown:** gave a 143 ms head start on a 140 ms press.

| # | Technique | Do this | Watch out |
|---|---|---|---|
| 1 | **Skeleton instead of a spinner** | For content-shaped regions, draw the skeleton at the final layout. Text lines are inline blocks inside a real line box, so they keep the real line height | A skeleton that does not match the final layout is worse than a spinner. The demo's first skeleton was off by 103 px, until its text lines kept their line height. "Feels instant" is not established; see "Skeletons" above |
| 2 | **Optimistic updates** | Show the result at once and sync in the background | Only for the safe set in the checklist above. Roll back visibly, with a message and a retry |
| 3 | **Show cached data first** | Render the last session's data at once, then refresh in the background, and say so ("refreshing…", "updated just now"). This is stale-while-revalidate | Never for prices, stock, balances, permissions or anything the user acts on as current. Show the data's age if it can be old |
| 4 | **Blur placeholders** | Reserve the box (`width`/`height` attributes or `aspect-ratio`), fill it with the image's average colour or a tiny blurred preview, and fade the real image in | Do not fade in the LCP image: that delays the largest paint. The space reservation does the real work (0 px shift); the blur is polish |
| 5 | **Debounce and cancel old requests** | About 150-300 ms of debounce on search. Abort the previous request (`AbortController`), and ignore any answer that is not the latest | Without the "latest only" check, a slow old answer can overwrite a newer one. For filtering a local list, skip the debounce: just filter |
| 6 | **Virtualise long lists** | Render only the visible rows plus a few extra; a 10,000-row list keeps about a dozen in the DOM | It breaks find-in-page, printing and some screen-reader navigation. Use it from a few hundred complex rows up. Try `content-visibility: auto` first. Details in `list-and-queue-design` |
| 7 | **Modern formats, right-sized files** | `<picture>` with AVIF and WebP, `srcset` plus `sizes`, `width`/`height` attributes, `loading="lazy"` below the fold, `fetchpriority="high"` on the hero | Measured here on one product cut-out: a 1792 px JPEG was 368 KB, an 800 px AVIF 12 KB (31× smaller). **Correction:** the reel's "4.2 MB → 90 KB" is its own example, not a rule; detailed photos compress less |
| 8 | **Prefetch on intent** | On hover (after about 80 ms, so passing over does not count), focus or `touchstart`, fetch the next screen's data or route. In Chromium, Speculation Rules with `eagerness: "moderate"` do this for whole pages | Never prefetch a URL with side effects (log out, mark as read, a GET that writes). Skip it on Save-Data and slow connections. Keep prefetches out of page-view analytics |
| 9 | **Preload fonts, match the fallback** | Preload only the one or two fonts used above the fold: `<link rel="preload" as="font" type="font/woff2" crossorigin>`, where `crossorigin` is required even for your own domain. Give the fallback `@font-face` a `size-adjust` (plus `ascent-override` and `descent-override`) so the swap does not move text | The size-adjust value depends on the font pair: it was 86.1% for the demo's stand-in pair, and the reel shows 107% for its own. Compute it per pair. Details in `typography-system/references/webfont-loading.md` |
| 10 | **Pointerdown** | Start work on `pointerdown`: the pressed look, a prefetch, a preconnect | **Correction:** the reel says to act on pointerdown instead of click. Committing on the down event breaks scroll gestures (a scroll that starts on a button fires it) and cancellation by sliding off. It also misses keyboard and assistive-technology activation, which send no pointer events. WCAG 2.5.2 (Pointer Cancellation) requires a way to abort. Warm up on down, commit on click |

**Also corrected: "Spinner feels slow, skeleton feels instant."** The comparative evidence is mixed (see "Skeletons" above). What holds is the layout argument: a matching skeleton keeps the page still, and the demo measures that.

## What to measure

- **Interaction latency, not just page load.** Instrument the actions people repeat most: the search
  keystroke-to-results, the save, the filter toggle. Page-load metrics miss the interactions that dominate a
  daily-use tool.
- **Report percentiles**, at minimum p50/p75/p95. A good median with a bad p95 means a minority of your users
  are having a bad time consistently — often the same ones every time, on the same devices.
- **Segment by device class and connection.** An average that mixes desktop and mid-range mobile is
  uninformative about both.
- **Watch the field, not just the lab.** Real-user monitoring catches the network conditions and device mix
  a synthetic test never will.
- **Correlate latency with completion**, not just with bounce. The honest question for this skill is whether
  the slow step is where people stop; `behavioral-metrics` covers how to establish that without fooling
  yourself.
- **Test on a throttled mid-range device as a habit.** Most latency bugs are invisible on the machine that
  built them.
