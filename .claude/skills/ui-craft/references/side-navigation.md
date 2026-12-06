# Side navigation: eight styles and when each one fits

**Good-looking pattern for this library.** When a site or app needs a sidebar or menu, pick one of these eight on purpose, using the table below, and build it to the shared rules. Do not default to a hamburger drawer.

Source: a reel by @ale.uiux (Dec 2026), "Side navigation design: 8 sidebar menu styles". The names and one-line rules are theirs. The build rules, values and the demo are this library's own.

The demo is `side-navigation.html`: all eight styles working at phone size. It was tested in Chromium:
- **Modal drawers (1-3):** focus moves to the current page, Tab stays inside, Escape closes and returns focus to the button, and the page is `inert` while open.
- **Closed menus:** no hidden link can be tabbed to.
- **Size and console:** rail targets are 44 × 44, there is no sideways scroll at 375 px, and there are no console errors.

## The eight, and when to use which

| # | Style | What it does | Use it when | Avoid it when |
|---|---|---|---|---|
| 1 | **Overlay** | The menu slides over the page, with a scrim behind it | A simple phone app or site with few pages, where navigation is used now and then | People switch pages all the time: hidden navigation gets used less |
| 2 | **Push** | The page slides aside by the menu's width | The page should stay in view while choosing (a tablet, a reading app) | On a narrow phone, so little of the page is left that it is just an overlay with extra motion |
| 3 | **Reveal** | The menu sits behind; the page scales back and slides away | A brand or premium feel, a small app with few pages | Dense tools; it costs the most motion and the page is unusable while open |
| 4 | **Icon rail** | A 64 px strip of icons that is always visible | Desktop tools with 4 to 7 destinations that people use constantly | The icons are not obvious: an unlabelled icon gets guessed wrong, so keep a tooltip, and labels for anything ambiguous |
| 5 | **Expanding rail** | An icon rail that widens to show labels when asked | Desktop apps where people learn the icons over time | It opens on hover alone (accidental opens); open on click and remember the choice |
| 6 | **Accordion** | Sections that open in place inside the sidebar | 3 to 7 groups with 2 to 6 pages each | One level would do; every group is an extra click |
| 7 | **Two-level** | Sections in a narrow column, that section's pages beside it | Dashboards and SaaS tools with many sections and many pages each | Small sites; two columns cost about 240 px of width |
| 8 | **Floating** | An inset, rounded panel that floats over the content | Canvas tools, editors, content-led sites where the menu should feel light | It must always be open on desktop; a permanent sidebar wastes the inset gap |

**Before any of these on a phone:** with 5 or fewer top-level destinations that people switch between often, a bottom tab bar beats every drawer, because it keeps navigation visible. The drawer is for the pages people visit occasionally.

## Rules every style shares

**The toggle**
- It is a real `<button>` with `aria-expanded` and `aria-controls` pointing at the `<nav>`.
- An icon-only toggle needs a name: `aria-label="Menu"`.
- Its target is at least 44 × 44 px.

**Modal menus (overlay, reveal, and push on a phone)**
- **Focus:** opening moves focus into the menu, to the current page if there is one. Tab stays inside the menu.
- **Closing:** Escape closes, and so does a tap on the page or a visible close button. Focus then goes back to the toggle.
- **The page:** it is `inert` while the menu is open. Put the scrim outside the inert part, or the tap that should close the menu is blocked.

**Non-modal menus (floating panel, expanding rail)**
- Escape closes.
- Tabbing out of the menu, or clicking outside it, closes it.
- The page stays usable.

**Closed means closed**
- A hidden menu gets `visibility: hidden` after its exit animation. Moving it off-screen alone is not enough, because screen readers and the Tab key still reach its links.
- The demo does this in CSS: `transition: transform .2s, visibility 0s .2s`.

**The current page**
- Mark it with `aria-current="page"`.
- Show it with more than colour: a tint plus a 3 px bar plus a heavier weight.

**Labels**
- In rails, the label stays in the DOM (shown as a tooltip, or faded to 0 opacity), so the link keeps its accessible name.
- Never use an icon-only link without a name.

**Motion**
- Animate only `transform` and `opacity`. The expanding rail's width is the one small exception, and it overlays the page, so the page never reflows.
- The entrance takes about 280 ms with an ease-out curve. The exit is faster, about 200 ms with an ease-in curve.
- With `prefers-reduced-motion`, the menu appears without sliding.

**Sizes (this library's defaults)**

| Element | Size |
|---|---|
| Menu width | about 232 px, at most about 80% of a phone screen so a strip of the page stays visible to tap |
| Rail | 64 px |
| Two-level | 64 px + about 170 px |
| Rows | 44 px tall |

**Floating panel corners**
- The inner radius equals the outer radius minus the padding (22 px outside, 8 px padding, 14 px items), so the corners stay concentric. This is the same idea as the pill rule in `spacing-and-layout/references/pill-buttons.md`.

**Accordion**
- The group holding the current page starts open.
- Animate the group with `grid-template-rows: 0fr → 1fr`, not `height`.
- Closed groups are `visibility: hidden`, so their links are not tabbable.

**Remember the user's choice**
- Store an expanded rail or the open accordion groups (for example in `localStorage`, wrapped in try/catch).
- Do not store whether a phone drawer is open.

## Related

- `depth-and-overlays`: the elevation and scrim of a drawer (layer 4).
- `spacing-and-layout`: the sidebar layout primitive for a permanent sidebar beside fluid content.
- `list-and-queue-design`: a detail drawer for a row is a different thing from a navigation drawer.
