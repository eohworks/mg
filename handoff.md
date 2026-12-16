# MERA GAAR site — notes for working in this repo

Static HTML/CSS/JS site, no build step except the token generator. Pages: `index.html` (home), `plp.html`
(product listing). `components.html` is a style-guide page — every reusable component rendered with its
real production CSS, each labeled with its class names. Check it before adding new markup; reuse what's
there instead of inventing a parallel pattern.

## Design tokens

- `tokens.json` is the source of truth, in W3C DTCG format (`$value`/`$type`/`$description`,
  `{group.path}` aliases). `css/tokens.css` is **generated** from it — never hand-edit `tokens.css`.
- Regenerate after any `tokens.json` change: `python3 scripts/build-tokens.py`.
- `scripts/build-tokens.py` resolves aliases by looking up the referenced token's
  `$extensions.com.meragaar.cssVar` — that extension is the exact CSS custom property name the generator
  emits, so every new token needs one. Adding a new top-level group needs a `walk_tokens(...)` call and an
  `out.append`/`out.extend` in `main()`; adding a leaf under an existing group needs nothing extra (the
  walker is recursive).
- Breakpoints are tokenized in a standalone `breakpoint` group (`sm-max`, `md-min`, `md-max`, `lg-min`) and
  `grid.{sm,md,lg}` aliases them. **These are reference/documentation values only** — CSS media queries
  can't consume custom properties (`var()` doesn't work in an `@media` condition), so the real breakpoints
  in `css/site.css` (`@media (max-width: 767px)` etc.) are hardcoded literals that must be kept in sync
  with the tokens **by hand** if they ever change.
- Tier naming is `sm`/`md`/`lg` (not `mobile`/`tablet`/`desktop`) — chosen deliberately to leave room for a
  future `xl` tier without a device-name mismatch.

## Naming conventions

- BEM: `block__element`, `block--modifier` (lasting variant). Breakpoint variants that differ
  *structurally*, not just in CSS, are separate blocks rather than modifiers — e.g.
  `.site__navbar` / `.site__navbar-tablet` / `.site__navbar-mobile` are three different DOM shapes, not one
  shape with a modifier class.
- State is `is-*` classes toggled by JS (`is-open`, `is-search`, `is-scrolled`, `is-footer-visible`,
  `is-icons-hidden`) — never a BEM modifier. The `hidden` attribute is for content that's structurally
  absent in a state (e.g. the bag icon and wordmark are `hidden` while the nav is open — JS sets this, see
  `js/site.js`); `is-*` classes are for restyling content that's still there.
- `site.css`/`site.js`/`assets/site/` are named for being sitewide (loaded on every page — hero sections,
  global nav, bag drawer), not for any content reason. They used to be `hero2.*` — a leftover version label
  from an earlier rebuild (there was a `hero.css` before it, archived under `archive/`) — renamed for
  clarity. If you see `hero2` anywhere outside `archive/`, that's stale and should be fixed.
- Nav markup/JS originally said `menu-wide`; renamed to `navbar` for clarity. Same idea: if `menu-wide`
  or `MenuWide` turns up outside `archive/`, it's stale.

## Gotchas

- **The Claude Browser pane's own HTTP cache can serve a stale script across reloads and even brand-new
  tabs**, independent of the dev server (which serves fresh content live, confirmed via `curl`). If a
  change to `js/site.js` doesn't seem to take effect in the browser pane — a click handler not firing, old
  ids showing up in a fetched response — suspect this before suspecting the code. Verify with
  `fetch(url + '?bust=' + Date.now(), {cache: 'no-store'})` re-`eval`'d in the page, or open a genuinely
  new tab and check `read_network_requests` for the actual bytes served.
- **Containing a `position: fixed` production component inside `components.html`'s gallery**: use a
  compound selector on the *same element's own class* (`.navbar-demo .hero2__navbar { position: static }`
  works via descendant combinator because the demo wrapper is a separate ancestor div in the current
  layout — but when the demo class and the component class land on the *same* element, you need a
  compound selector with no space, e.g. `.bag-demo.hero2__bag-panel`, not `.bag-demo .hero2__bag-panel`).
  Verify by checking computed `position` in the browser, not just by reading the CSS.
- When showing an "open" component state statically in `components.html` (no JS wired up there), match
  what the real JS actually does to the DOM in that state — don't just eyeball what "open" should look
  like. E.g. the nav's open state hides the bag icon and wordmark (`js/site.js` sets `.hidden` on them);
  the gallery markup must set the same `hidden` attributes, or it'll show a layout that never occurs live.
- Dev server for local preview: `python3 -m http.server 8743 --bind 127.0.0.1 --directory <repo>`. No
  server-side caching — if something looks wrong, it's very unlikely to be the server itself.
